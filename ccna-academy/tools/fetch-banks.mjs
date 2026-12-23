// 外部の問題集を読み取り、共通形式にして data/banks/ に保存する（個人学習用。Gitには入れない）。
// 使い方: node tools/fetch-banks.mjs [取得済みリポジトリを置くフォルダ]
// 相手のJavaScriptは実行せず、配列リテラルだけを読み取る。
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// JSのオブジェクト/配列リテラルだけを解釈する小さなパーサー
export function parseLiteral(src, start) {
  let i = start;
  const fail = () => { throw new Error(`読み取れない記述: ${src.slice(i, i + 60)}`); };
  const ws = () => {
    for (;;) {
      while (/[\s\u200b\ufeff]/.test(src[i])) i++;
      if (src.startsWith('//', i)) { while (i < src.length && src[i] !== '\n') i++; } else if (src.startsWith('/*', i)) i = src.indexOf('*/', i + 2) + 2;
      else return;
    }
  };
  const str = () => {
    const q = src[i++]; let out = '';
    while (i < src.length && src[i] !== q) {
      if (src[i] === '\\') {
        const c = src[++i];
        if (c === 'u') { out += String.fromCharCode(parseInt(src.slice(i + 1, i + 5), 16)); i += 4; } else if (c !== '\n') out += { n: '\n', t: '\t', r: '' }[c] ?? c;
        i++;
      } else out += src[i++];
    }
    i++;
    return out;
  };
  const value = () => {
    ws();
    const c = src[i];
    if (c === '"' || c === "'" || c === '`') return str();
    if (c === '[') { i++; const a = []; for (;;) { ws(); if (src[i] === ']') { i++; return a; } a.push(value()); ws(); if (src[i] === ',') i++; else if (src[i] !== ']') fail(); } }
    if (c === '{') {
      i++; const o = {};
      for (;;) {
        ws();
        if (src[i] === '}') { i++; return o; }
        let k;
        if (src[i] === '"' || src[i] === "'") k = str(); else { const m = /^[\w$]+/.exec(src.slice(i, i + 80)); if (!m) fail(); k = m[0]; i += k.length; }
        ws(); if (src[i++] !== ':') fail();
        const v = value();
        if (k !== '__proto__') o[k] = v;
        ws(); if (src[i] === ',') i++; else if (src[i] !== '}') fail();
      }
    }
    const m = /^(true|false|null|-?\d+(\.\d+)?)/.exec(src.slice(i, i + 30));
    if (!m) fail();
    i += m[0].length;
    return JSON.parse(m[0]);
  };
  return { value: value(), end: i };
}

const clean = (s) => String(s ?? '').replace(/<\/?(pre|br|p|div|span|code|b|i|strong|em)[^>]*>/gi, '\n').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/[\u200b\ufeff]/g, '').replace(/\n{3,}/g, '\n\n').trim();
const DOMAIN = { 'Network Fundamentals': 1, 'Network Access': 2, 'IP Connectivity': 3, 'IP Services': 4, 'Security Fundamentals': 5, 'Automation and Programmability': 6 };

export function convertVardanyan(src) {
  const list = parseLiteral(src, src.indexOf('[', src.indexOf('const questions'))).value;
  const out = [], skipped = [], seen = {};
  for (const q of list) {
    seen[q.id] = (seen[q.id] || 0) + 1; // 元データに同じ番号の別問題がある
    const base = { id: `mv-${q.id}${seen[q.id] > 1 ? `-${seen[q.id]}` : ''}`, d: DOMAIN[q.category] || null, difficulty: { easy: 1, medium: 2, hard: 3 }[q.difficulty] || 2, q: clean(q.question), explanation: clean(q.explanation) };
    // 図を参照するのに図が収録されていない問題は解けないので除く
    if ((q.hasImage || /exhibit/i.test(q.question)) && !q.imagePath) { skipped.push([q.id, '図がない']); continue; }
    if (q.pairs?.length) { out.push({ ...base, type: 'match', left: q.pairs.map((p) => clean(p.left)), options: q.pairs.map((p) => clean(p.right)), answer: q.pairs.map((_, i) => i) }); continue; }
    const keys = Object.keys(q.options || {});
    const answer = (q.correctAnswer || []).map((k) => keys.indexOf(k));
    if (keys.length < 2 || !answer.length || answer.includes(-1)) { skipped.push([q.id, '選択肢か正解がない']); continue; }
    out.push({ ...base, type: answer.length > 1 ? 'multi' : 'single', options: keys.map((k) => clean(q.options[k])), answer });
  }
  return { out, skipped, total: list.length };
}

// LorenKociko版: 章ごとの配列。answers は "1.  本文"、correct は0始まりの位置
export async function convertLorenKociko(src, image) {
  const out = [], skipped = [];
  let total = 0;
  for (const m of src.matchAll(/^const (m(\d)c\w+)\s*=\s*\[/gm)) {
    for (const q of parseLiteral(src, m.index + m[0].length - 1).value) {
      total++;
      const id = `lk-${m[1]}-${q.uid}`;
      const options = (q.answers || []).map((a) => clean(a).replace(/^\d+\.\s*/, ''));
      const answer = q.correct || [];
      if (options.length < 2 || !answer.length || answer.some((n) => !options[n])) { skipped.push([id, '選択肢か正解がない']); continue; }
      const item = { id, d: null, difficulty: 2, course: Number(m[2]), type: answer.length > 1 ? 'multi' : 'single', q: clean(q.question), options, answer, explanation: '' };
      if (q.img) { item.image = await image(q.uid, m[1]); if (!item.image) { skipped.push([id, '図がない']); continue; } }
      out.push(item);
    }
  }
  return { out, skipped, total };
}

async function main() {
  const work = resolve(process.argv[2] || join(tmpdir(), 'ccna-banks'));
  await mkdir(work, { recursive: true });
  const repo = (name) => {
    const dir = join(work, name.replace('/', '__'));
    if (!existsSync(dir)) execFileSync('git', ['clone', '-q', '--depth', '1', `https://github.com/${name}.git`, dir], { stdio: 'inherit' });
    return dir;
  };
  const dest = join(ROOT, 'data', 'banks');
  await mkdir(dest, { recursive: true });
  const save = async (id, name, url, note, r) => {
    await writeFile(join(dest, `${id}.json`), JSON.stringify({ source: { id, name, url, license: 'ライセンス表記なし', note }, updated: Date.now(), questions: r.out }));
    console.log(`${id}: ${r.out.length}問を保存（元 ${r.total}問、除外 ${r.skipped.length}問）`);
  };

  const mv = repo('MrVardanyan777/CCNA-Exam-Simulator');
  await save('vardanyan', 'CCNA Exam Simulator (MrVardanyan777)', 'https://github.com/MrVardanyan777/CCNA-Exam-Simulator', '出典が不明。個人学習用にのみ使う。', convertVardanyan(await readFile(join(mv, 'src/data/questions.js'), 'utf8')));

  const lk = repo('LorenKociko/CCNA-Practice');
  const src = await readFile(join(lk, 'scripts/questions.js'), 'utf8');
  // 画像の置き場所の規則: Images/<uid>.jpg
  const image = async (uid) => {
    const p = resolve(lk, 'Images', `${Number(uid)}.jpg`);
    if (!p.startsWith(resolve(lk) + sep) || !existsSync(p)) return null;
    return `data:image/jpeg;base64,${(await readFile(p)).toString('base64')}`;
  };
  await save('kociko', 'CCNA Practice (LorenKociko)', 'https://github.com/LorenKociko/CCNA-Practice', '章ごとの確認問題。解説なし。', await convertLorenKociko(src, image));
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) await main();
