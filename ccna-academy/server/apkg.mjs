// Anki の .apkg（zip + SQLite）から暗記カードを取り出す
import zlib from 'node:zlib';
import { writeFile, rm, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const LIMIT = 300e6;

export function unzip(buf, wanted) {
  let end = buf.length - 22;
  while (end >= 0 && buf.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error('zip形式ではありません');
  let p = buf.readUInt32LE(end + 16);
  const out = {};
  for (let i = 0; i < buf.readUInt16LE(end + 10); i++) {
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20), nlen = buf.readUInt16LE(p + 28);
    const name = buf.toString('utf8', p + 46, p + 46 + nlen), local = buf.readUInt32LE(p + 42);
    if (wanted.includes(name)) {
      const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
      const raw = buf.subarray(start, start + csize);
      out[name] = method === 0 ? raw : zlib.inflateRawSync(raw, { maxOutputLength: LIMIT });
    }
    p += 46 + nlen + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  return out;
}

const text = (html) => html.replace(/<(br|\/div|\/p|\/li)[^>]*>/gi, '\n').replace(/\[sound:[^\]]*\]/g, '').replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();

export function noteToCards(guid, flds) {
  const [front = '', back = ''] = flds.split('\x1f');
  const image = /<img/i.test(flds);
  const holes = [...front.matchAll(/\{\{c(\d+)::/g)].map((m) => m[1]);
  if (!holes.length) return [{ id: `apkg-${guid}`, q: text(front), a: text(back), image }];
  return [...new Set(holes)].map((n) => ({
    id: `apkg-${guid}-${n}`, image,
    q: text(front.replace(/\{\{c(\d+)::(.*?)(::(.*?))?\}\}/gs, (_, k, v, __, hint) => (k === n ? `[${hint || '…'}]` : v))),
    a: text([...front.matchAll(new RegExp(`\\{\\{c${n}::(.*?)(::.*?)?\\}\\}`, 'gs'))].map((m) => m[1]).join(' / ') + (back ? `\n${back}` : '')),
  }));
}

export async function parseApkg(buf) {
  const files = unzip(buf, ['collection.anki21b', 'collection.anki21', 'collection.anki2']);
  let db = files['collection.anki21b'] ? zlib.zstdDecompressSync(files['collection.anki21b'], { maxOutputLength: LIMIT }) : files['collection.anki21'] || files['collection.anki2'];
  if (!db) throw new Error('Ankiのコレクションが見つかりません');
  const dir = await mkdtemp(join(tmpdir(), 'apkg-'));
  try {
    const file = join(dir, 'c.db');
    await writeFile(file, db);
    const sql = new DatabaseSync(file, { readOnly: true });
    const cards = sql.prepare('SELECT guid, flds FROM notes').all().flatMap((r) => noteToCards(r.guid, r.flds));
    sql.close();
    const kept = cards.filter((c) => c.q && c.a);
    return { cards: kept, skipped: cards.length - kept.length, withImages: kept.filter((c) => c.image).length };
  } finally { await rm(dir, { recursive: true, force: true }); }
}
