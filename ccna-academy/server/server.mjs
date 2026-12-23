// CCNA Visual Academy のローカルサーバー（追加パッケージ不要・Node 22.15以上）
// 127.0.0.1 だけで待ち受ける。外出先からは Tailscale Serve 経由で使う。
import http from 'node:http';
import { readFile, mkdir, readdir, unlink, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { join, normalize, extname, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { parseApkg } from './apkg.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const MAX_JSON = 20e6, MAX_APKG = 200e6;

export function createApp({ dataDir = process.env.DATA_DIR || join(ROOT, 'data') } = {}) {
  let db;
  const ready = mkdir(join(dataDir, 'backups'), { recursive: true }).then(() => {
    db = new DatabaseSync(join(dataDir, 'academy.db'));
    db.exec(`PRAGMA journal_mode=WAL;
      CREATE TABLE IF NOT EXISTS events(seq INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT UNIQUE NOT NULL, body TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS packs(id TEXT PRIMARY KEY, updated INTEGER NOT NULL, body TEXT NOT NULL);`);
  });

  async function backup() {
    await ready;
    const dir = join(dataDir, 'backups');
    const file = join(dir, `academy-${new Date().toISOString().slice(0, 10)}.db`);
    if (await stat(file).catch(() => null)) return file;
    db.exec(`VACUUM INTO '${file.replaceAll("'", "''")}'`);
    const all = (await readdir(dir)).filter((f) => /^academy-.*\.db$/.test(f)).sort();
    for (const f of all.slice(0, -14)) await unlink(join(dir, f));
    return file;
  }

  // 同じ id の記録は一度だけ保存するので、何度再送しても重複も消失も起きない
  function sync({ since = 0, events = [] }) {
    const ins = db.prepare('INSERT OR IGNORE INTO events(id, body) VALUES(?, ?)');
    db.exec('BEGIN');
    try {
      for (const e of events) if (e && typeof e.id === 'string' && typeof e.type === 'string') ins.run(e.id, JSON.stringify(e));
      db.exec('COMMIT');
    } catch (err) { db.exec('ROLLBACK'); throw err; }
    const max = db.prepare('SELECT COALESCE(MAX(seq),0) m FROM events').get().m;
    const from = since > max ? 0 : since; // サーバーのDBを作り直した場合は全件返す
    const rows = db.prepare('SELECT seq, body FROM events WHERE seq > ? ORDER BY seq LIMIT 5000').all(from);
    const seq = rows.length ? rows.at(-1).seq : from;
    return { events: rows.map((r) => JSON.parse(r.body)), seq, more: seq < max, reset: since > max };
  }

  // data/banks/*.json（外部の問題集。Git管理外）に、data/banks/ja/<id>*.json の日本語訳を重ねて返す
  async function fileBanks() {
    const dir = join(dataDir, 'banks');
    const names = await readdir(dir).catch(() => []);
    const trNames = await readdir(join(dir, 'ja')).catch(() => []);
    const load = (f) => readFile(f, 'utf8').then(JSON.parse).catch((e) => { console.error('読み込めません', f, e.message); return null; });
    const out = [];
    for (const n of names.filter((x) => x.endsWith('.json'))) {
      const pack = await load(join(dir, n));
      if (!pack?.source?.id) continue;
      const ja = {};
      for (const t of trNames.filter((x) => x.startsWith(pack.source.id) && x.endsWith('.json'))) Object.assign(ja, await load(join(dir, 'ja', t)));
      pack.questions = (pack.questions || []).map((q) => (ja[q.id] ? { ...q, ...ja[q.id], explanation: ja[q.id].explanation ?? q.explanation, en: { q: q.q, options: q.options, left: q.left, explanation: q.explanation } } : q));
      out.push(pack);
    }
    return out;
  }

  const send = (res, code, body, type = 'application/json; charset=utf-8') => {
    res.writeHead(code, { 'content-type': type, 'x-content-type-options': 'nosniff', 'cache-control': 'no-cache' });
    res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
  };
  const readBody = (req, max) => new Promise((ok, ng) => {
    const chunks = []; let n = 0;
    req.on('data', (c) => { n += c.length; if (n > max) { ng(Object.assign(new Error('大きすぎます'), { code: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => ok(Buffer.concat(chunks)));
    req.on('error', ng);
  });

  // DNSリバインディングと他サイトからの書き込みを防ぐ
  const hostOk = (h = '') => /^(localhost|127\.0\.0\.1|\[::1\]|[a-z0-9-]+(\.[a-z0-9-]+)*\.ts\.net)(:\d+)?$/i.test(h) || (process.env.ALLOWED_HOSTS || '').split(',').includes(h);

  const server = http.createServer(async (req, res) => {
    try {
      await ready;
      if (!hostOk(req.headers.host)) return send(res, 403, { error: 'host not allowed' });
      const url = new URL(req.url, 'http://x');
      const origin = req.headers.origin;
      if (req.method !== 'GET' && origin && new URL(origin).host !== req.headers.host) return send(res, 403, { error: 'origin not allowed' });

      if (url.pathname === '/api/health') return send(res, 200, { ok: true });
      if (url.pathname === '/api/sync' && req.method === 'POST') {
        if (!String(req.headers['content-type']).startsWith('application/json')) return send(res, 415, { error: 'json only' });
        return send(res, 200, sync(JSON.parse(await readBody(req, MAX_JSON))));
      }
      if (url.pathname === '/api/packs' && req.method === 'GET') return send(res, 200, [...await fileBanks(), ...db.prepare('SELECT body FROM packs').all().map((r) => JSON.parse(r.body))]);
      if (url.pathname === '/api/packs' && req.method === 'POST') {
        if (!String(req.headers['content-type']).startsWith('application/json')) return send(res, 415, { error: 'json only' });
        const pack = JSON.parse(await readBody(req, MAX_JSON));
        if (!pack?.source?.id) return send(res, 400, { error: 'source.id がありません' });
        db.prepare('INSERT INTO packs(id, updated, body) VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET updated=excluded.updated, body=excluded.body WHERE excluded.updated >= packs.updated')
          .run(pack.source.id, Number(pack.updated) || Date.now(), JSON.stringify(pack));
        return send(res, 200, { ok: true });
      }
      if (url.pathname === '/api/apkg' && req.method === 'POST') {
        if (req.headers['content-type'] !== 'application/octet-stream') return send(res, 415, { error: 'octet-stream only' });
        return send(res, 200, await parseApkg(await readBody(req, MAX_APKG)));
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'method' });

      const rel = normalize(decodeURIComponent(url.pathname)).replace(/^[/\\]+/, '') || 'index.html';
      if (rel.split(/[/\\]/).includes('..')) return send(res, 400, { error: 'path' });
      const file = join(ROOT, 'public', rel);
      const info = await stat(file).catch(() => null);
      if (!info?.isFile()) return send(res, 404, { error: 'not found' });
      res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'x-content-type-options': 'nosniff', 'cache-control': 'no-cache' });
      createReadStream(file).pipe(res);
    } catch (err) {
      if (!res.headersSent) send(res, err.code === 413 ? 413 : 400, { error: String(err.message || err) });
    }
  });
  return { server, backup, ready, close: () => new Promise((r) => { server.close(() => { db?.close(); r(); }); server.closeAllConnections(); }) };
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const port = Number(process.env.PORT) || 8787;
  const app = createApp();
  app.server.listen(port, '127.0.0.1', () => console.log(`CCNA Visual Academy: http://127.0.0.1:${port}`));
  app.backup().catch((e) => console.error('backup failed', e));
  setInterval(() => app.backup().catch((e) => console.error('backup failed', e)), 3600e3).unref();
}
