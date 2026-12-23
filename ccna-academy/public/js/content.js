// 教材の読み込み（オフライン時は Service Worker のキャッシュから）
import { dedupe } from './logic.js';
import { DOMAINS } from '../content/blueprint.js';
import { kvGet, kvSet } from './db.js';

const json = async (url, fallback) => { try { const r = await fetch(url); if (r.ok) return await r.json(); } catch { /* オフライン */ } return fallback; };
export const C = { lessons: [], packs: [], questions: [], cards: [], decks: [], dup: [], imported: [] };

const overlay = (q, ja) => (ja ? { ...q, ...ja, explanation: ja.explanation ?? q.explanation, en: { q: q.q, options: q.options, left: q.left, explanation: q.explanation } } : q);

export async function loadContent() {
  const mods = await Promise.all(['basics', 'switching-routing', 'services-security-automation'].map((n) => import(`../content/lessons/${n}.js`).catch((e) => { console.error(n, e); return { default: [] }; })));
  C.lessons = mods.flatMap((m) => m.default).sort((a, b) => a.day - b.day);

  const [pontis, pontisJa, mit, cards, c1, c2, decksJa] = await Promise.all(['content/questions/pontis.json', 'content/ja/pontis.json', 'content/questions/ccna-practice-mit.json', 'content/cards.json', 'content/ja/cards-1.json', 'content/ja/cards-2.json', 'content/ja/decks.json'].map((u) => json(u, null)));
  let server = await json('api/packs', null);
  if (server) await kvSet('packs', server).catch(() => {}); else server = (await kvGet('packs')) || [];
  const local = (await kvGet('localPacks')) || [];
  if (pontis) pontis.questions = pontis.questions.map((q) => overlay(q, pontisJa?.[q.id]));
  C.packs = [pontis, mit, ...server, ...local.filter((l) => !server.some((s) => s.source.id === l.source.id))].filter(Boolean);

  const ja = { ...c1, ...c2 };
  C.decks = [
    ...(cards?.decks || []).map((d) => ({ id: d.id, title: decksJa?.[d.id]?.title || decksJa?.[d.id] || d.title, d: null, source: 'Pontis Labs' })),
    ...C.lessons.map((l) => ({ id: `l-${l.id}`, title: `${l.icon} ${l.title}`, source: '参考書' })),
    ...C.packs.filter((p) => p.cards?.length).map((p) => ({ id: p.source.id, title: p.source.name, source: '取り込み' })),
  ];
  C.cards = [
    ...C.lessons.flatMap((l) => (l.cards || []).map(([q, a], i) => ({ id: `l-${l.id}-${i}`, deck: `l-${l.id}`, d: Number(l.obj[0][0]), q, a }))),
    ...(cards?.cards || []).map((c) => ({ ...c, ...(ja[c.id] ? { q: ja[c.id].q, a: ja[c.id].a, en: { q: c.q, a: c.a } } : {}) })),
    ...C.packs.flatMap((p) => (p.cards || []).map((c) => ({ ...c, deck: p.source.id, d: null }))),
  ];
  for (const d of C.decks) d.d ??= C.cards.find((c) => c.deck === d.id)?.d ?? null;
}

// 有効な取得元だけをまとめ、重複を除く
export function selectQuestions(disabled = {}) {
  const all = C.packs.filter((p) => !disabled[p.source.id]).flatMap((p) => (p.questions || []).map((q) => {
    const d = q.d || (q.obj ? Number(String(q.obj).split('.')[0]) : null) || null;
    return { ...q, d: DOMAINS[d] ? d : null, source: p.source };
  }));
  const r = dedupe(all);
  C.questions = r.out; C.dup = r.dup;
  return r.out;
}
