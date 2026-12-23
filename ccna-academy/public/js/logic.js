// 画面に依存しない学習ロジック（テスト対象）
export const DAY = 86400000;
export const dayKey = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const daysUntil = (date, now = Date.now()) => Math.round((new Date(`${date}T00:00`) - new Date(`${dayKey(now)}T00:00`)) / DAY);

// SM-2 を簡略化した反復間隔。grade: 0=忘れた 1=難しい 2=できた 3=簡単
export function review(card = { ease: 2.5, interval: 0, reps: 0, lapses: 0 }, grade, ts) {
  let { ease, interval, reps, lapses } = card;
  if (grade === 0) { reps = 0; interval = 0; lapses++; ease = Math.max(1.3, ease - 0.2); } else {
    ease = Math.max(1.3, ease + (grade === 1 ? -0.15 : grade === 3 ? 0.15 : 0));
    interval = reps === 0 ? (grade === 3 ? 3 : 1) : reps === 1 ? (grade === 1 ? 2 : grade === 3 ? 6 : 4) : Math.round(interval * (grade === 1 ? 1.2 : grade === 3 ? ease * 1.3 : ease));
    interval = Math.min(interval, 21); // 1か月の短期決戦なので間隔を抑える
    reps++;
  }
  return { ease, interval, reps, lapses, due: ts + (interval ? interval * DAY - 6 * 3600e3 : 10 * 60e3), last: ts };
}

// 学習記録（追記のみのイベント）から現在の状態を作る
export function derive(events) {
  const s = { q: {}, cards: {}, lessons: {}, labs: {}, mocks: [], settings: {}, days: {}, subnet: { total: 0, correct: 0, best: 0, streak: 0, fastest: null }, xp: 0, combo: 0, bestCombo: 0, flagged: {} };
  const day = (ts) => (s.days[dayKey(ts)] ||= { sec: 0, answers: 0, correct: 0, cards: 0, lessons: 0 });
  for (const e of [...events].sort((a, b) => a.ts - b.ts || (a.id < b.id ? -1 : 1))) {
    const d = e.data || {};
    if (e.type === 'answer') {
      const q = (s.q[d.qid] ||= { n: 0, ok: 0, wrong: 0, streak: 0, ms: 0, history: [] });
      q.n++; q.ms += d.ms || 0; q.last = e.ts; q.lastOk = d.ok; q.history.push({ ts: e.ts, ok: d.ok, ms: d.ms });
      if (d.ok) { q.ok++; q.streak++; s.combo++; s.xp += 10 + Math.min(s.combo, 10); } else { q.wrong++; q.streak = 0; s.combo = 0; s.xp += 2; }
      s.bestCombo = Math.max(s.bestCombo, s.combo);
      q.due = e.ts + (d.ok ? [1, 3, 7, 14][Math.min(q.streak - 1, 3)] : 1) * DAY - 6 * 3600e3;
      day(e.ts).answers++; if (d.ok) day(e.ts).correct++;
    } else if (e.type === 'card') { s.cards[d.cid] = review(s.cards[d.cid], d.grade, e.ts); s.xp += d.grade ? 4 : 1; day(e.ts).cards++; } else if (e.type === 'lesson') {
      if (!s.lessons[d.id]) { s.lessons[d.id] = e.ts; s.xp += 50; day(e.ts).lessons++; }
    } else if (e.type === 'lab') { if (!s.labs[d.id]) s.xp += 80; s.labs[d.id] = e.ts; } else if (e.type === 'subnet') {
      const n = s.subnet; n.total++;
      if (d.ok) { n.correct++; n.streak++; s.xp += 5; n.best = Math.max(n.best, n.streak); if (d.ms && (!n.fastest || d.ms < n.fastest)) n.fastest = d.ms; } else n.streak = 0;
    } else if (e.type === 'study') day(e.ts).sec += d.sec || 0;
    else if (e.type === 'mock') s.mocks.push({ ...d, ts: e.ts });
    else if (e.type === 'setting') s.settings[d.key] = d.value; // 後の時刻が勝つ
    else if (e.type === 'flag') s.flagged[d.qid] = d.on;
  }
  return s;
}

export function streakDays(days, now = Date.now()) {
  let n = 0, t = now;
  const active = (k) => days[k] && (days[k].answers + days[k].cards + days[k].lessons > 0 || days[k].sec >= 60);
  if (!active(dayKey(t))) t -= DAY;
  while (active(dayKey(t))) { n++; t -= DAY; }
  return n;
}

// 分野ごとの正答率・習熟度。習熟度 = 参考書40% + 問題40% + 演習(カード)20%
export function mastery(domains, lessons, questions, cards, s) {
  const pct = (a, b) => (b ? a / b : 0);
  return Object.keys(domains).map(Number).map((d) => {
    const ls = lessons.filter((l) => Number(l.obj[0].split('.')[0]) === d);
    const qs = questions.filter((q) => q.d === d);
    const answered = qs.filter((q) => s.q[q.id]);
    const tries = answered.reduce((n, q) => n + s.q[q.id].n, 0), ok = answered.reduce((n, q) => n + s.q[q.id].ok, 0);
    const cs = cards.filter((c) => c.d === d);
    const read = pct(ls.filter((l) => s.lessons[l.id]).length, ls.length);
    const quiz = pct(answered.filter((q) => s.q[q.id].lastOk).length, Math.min(qs.length, 40));
    const memo = pct(cs.filter((c) => s.cards[c.id]?.reps > 0).length, Math.min(cs.length, 80));
    return { d, read, accuracy: tries ? ok / tries : null, tries, score: Math.round(100 * (0.4 * read + 0.4 * Math.min(1, quiz) + 0.2 * Math.min(1, memo))) };
  });
}

// 残り日数から今日の学習内容を組み直す。最後の9日は総合演習と本番対策に残す
export function plan(lessons, s, examDate, now = Date.now()) {
  const left = daysUntil(examDate, now);
  const today = dayKey(now);
  const todo = lessons.filter((l) => !s.lessons[l.id] || dayKey(s.lessons[l.id]) === today).sort((a, b) => a.day - b.day);
  const learnDays = Math.max(1, left - 9);
  const count = todo.length ? Math.ceil(todo.length / learnDays) : 0;
  const phase = left <= 4 ? '本番対策' : left <= 9 ? '総合演習' : '基礎インプット';
  return { left, phase, lessons: todo.slice(0, count), remaining: lessons.filter((l) => !s.lessons[l.id]).length, mock: left <= 4 };
}

export function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function shuffle(a, rnd = Math.random) { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
export const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

// サブネット計算（答えは計算で確定する）
export const ip2n = (s) => s.split('.').reduce((n, o) => n * 256 + Number(o), 0);
export const n2ip = (n) => [24, 16, 8, 0].map((b) => Math.floor(n / 2 ** b) % 256).join('.');
export const maskOf = (p) => n2ip(2 ** 32 - 2 ** (32 - p));
export function subnetInfo(ip, p) {
  const size = 2 ** (32 - p), net = Math.floor(ip2n(ip) / size) * size;
  return { network: n2ip(net), broadcast: n2ip(net + size - 1), first: n2ip(net + 1), last: n2ip(net + size - 2), hosts: Math.max(0, size - 2), mask: maskOf(p), wildcard: n2ip(size - 1), size };
}
export const prefixForHosts = (n) => 32 - Math.ceil(Math.log2(n + 2));
export const SUBNET_KINDS = { net: 'ネットワークアドレス', bcast: 'ブロードキャスト', hosts: 'ホスト数', range: '利用可能な範囲', mask: 'CIDR⇔マスク', wildcard: 'ワイルドカード', bin: '2進⇔10進', vlsm: 'VLSM' };
export function subnetProblem(kind, rnd = Math.random) {
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const p = int(18, 30), ip = `${[10, 172, 192][int(0, 2)]}.${int(16, 31)}.${int(0, 255)}.${int(1, 254)}`;
  const i = subnetInfo(ip, p);
  const why = `/${p} は ${i.size} 個ずつの区切り。このアドレスの区画は ${i.network} 〜 ${i.broadcast}。`;
  if (kind === 'net') return { q: `${ip}/${p} のネットワークアドレスは？`, a: i.network, why };
  if (kind === 'bcast') return { q: `${ip}/${p} のブロードキャストアドレスは？`, a: i.broadcast, why };
  if (kind === 'hosts') return { q: `/${p} で使えるホスト数は？`, a: String(i.hosts), why: `2^${32 - p} − 2 = ${i.hosts}` };
  if (kind === 'range') return { q: `${ip}/${p} で使える最初と最後のアドレスは？（例: 10.0.0.1-10.0.0.14）`, a: `${i.first}-${i.last}`, why };
  if (kind === 'mask') return rnd() < 0.5 ? { q: `/${p} のサブネットマスクは？`, a: i.mask, why: `左から ${p} ビットが1` } : { q: `${i.mask} は /いくつ？（数字）`, a: String(p), why: `1のビットは ${p} 個` };
  if (kind === 'wildcard') return { q: `/${p}（${i.mask}）のワイルドカードマスクは？`, a: i.wildcard, why: '255.255.255.255 からマスクを引く' };
  if (kind === 'bin') { const v = int(1, 255), b = v.toString(2).padStart(8, '0'); return rnd() < 0.5 ? { q: `2進数 ${b} を10進数にすると？`, a: String(v), why: '各桁は 128 64 32 16 8 4 2 1' } : { q: `${v} を8桁の2進数にすると？`, a: b, why: '128 64 32 16 8 4 2 1 の大きい順に引く' }; }
  const n = int(3, 500), m = prefixForHosts(n);
  return { q: `${n} 台のホストが必要。無駄が最も少ないプレフィックスは /いくつ？（数字）`, a: String(m), why: `/${m} は ${2 ** (32 - m) - 2} 台まで使える` };
}
export const sameAnswer = (input, a) => { const n = (x) => String(x).replace(/[\s／/]/g, '').replace(/[〜~]/g, '-').replace(/[０-９．]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)); return n(input) === n(a); };

// 解答の正誤。picked は選んだ番号（order は並べた順、match は各左項目に選んだ番号）
export function grade(q, picked) {
  if (q.type === 'order') return picked.length === q.answer.length && picked.every((v, i) => q.options[v] === q.options[q.answer[i]]);
  if (q.type === 'match') return q.answer.every((a, i) => picked[i] != null && q.options[picked[i]] === q.options[a]);
  return picked.length === q.answer.length && [...picked].sort().join() === [...q.answer].sort().join();
}

// 模擬試験: 公式の配点比で抽出し、足りない分野は他から補う
export function buildMock(questions, domains, count, rnd = Math.random) {
  const pool = shuffle(questions, rnd), picked = new Set();
  for (const [d, x] of Object.entries(domains)) for (const q of pool.filter((q) => q.d === Number(d)).slice(0, Math.round((count * x.weight) / 100))) picked.add(q);
  for (const q of pool) { if (picked.size >= count) break; picked.add(q); }
  return shuffle([...picked].slice(0, count), rnd);
}
export const normalizeText = (s) => String(s).toLowerCase().replace(/[\s\p{P}]/gu, '');
export function dedupe(questions) {
  const seen = new Map(), out = [], dup = [];
  for (const q of questions) {
    const k = `${normalizeText(q.en?.q || q.q)}|${(q.en?.options || q.options).map(normalizeText).sort().join('|')}|${q.image ? hash(q.image) : ''}`;
    if (seen.has(k)) dup.push({ id: q.id, of: seen.get(k), conflict: false }); else { seen.set(k, q.id); out.push(q); }
  }
  return { out, dup };
}

// 取り込み: JSON / CSV / Markdown
export function parseCsv(text) {
  const rows = [[]]; let f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true;
    else if (c === ',') { rows.at(-1).push(f); f = ''; } else if (c === '\n') { rows.at(-1).push(f); f = ''; rows.push([]); } else if (c !== '\r') f += c;
  }
  rows.at(-1).push(f);
  return rows.filter((r) => r.some((x) => x.trim()));
}
export function importQuestions(name, text, id) {
  let list = [];
  if (/\.json$/i.test(name)) { const j = JSON.parse(text); list = Array.isArray(j) ? j : j.questions; } else if (/\.csv$/i.test(name)) {
    const [head, ...rows] = parseCsv(text.replace(/^\ufeff/, ''));
    const col = (k) => head.findIndex((h) => h.trim().toLowerCase() === k);
    const opts = head.map((h, i) => [h, i]).filter(([h]) => /^option\d+$/i.test(h.trim())).map(([, i]) => i);
    list = rows.map((r) => ({ q: r[col('q')], options: opts.map((i) => r[i]).filter(Boolean), answer: (r[col('answer')] || '').split(/[;|, ]+/).filter(Boolean).map((a) => (/^\d+$/.test(a) ? Number(a) - 1 : a.toUpperCase().charCodeAt(0) - 65)), explanation: r[col('explanation')] || '', obj: r[col('obj')] || '' }));
  } else if (/\.(md|markdown)$/i.test(name)) {
    for (const block of text.split(/^#{2,3}\s+/m).slice(1)) {
      const lines = block.split('\n'), options = [], answer = [], q = [], ex = [];
      for (const l of lines) { const m = /^\s*[-*]\s*\[([ xX])\]\s*(.+)$/.exec(l); if (m) { if (m[1] !== ' ') answer.push(options.length); options.push(m[2].trim()); } else (options.length ? ex : q).push(l); }
      list.push({ q: q.join('\n').trim(), options, answer, explanation: ex.join('\n').trim() });
    }
  } else throw new Error('対応形式は JSON / CSV / Markdown / APKG です');
  const out = [];
  (list || []).forEach((x, i) => {
    const answer = [].concat(x.answer ?? []);
    if (!x.q || !Array.isArray(x.options) || x.options.length < 2 || !answer.length || !answer.every((a) => Number.isInteger(a) && a >= 0 && a < x.options.length)) return;
    out.push({ difficulty: 2, explanation: '', ...x, id: `${id}-${i}`, answer, type: x.type || (answer.length > 1 ? 'multi' : 'single'), d: Number(String(x.obj || x.d || '').split('.')[0]) || null });
  });
  if (!out.length) throw new Error('読み取れる問題がありませんでした');
  return { questions: out, skipped: (list || []).length - out.length };
}
