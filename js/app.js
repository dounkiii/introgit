import { h, esc, rich, toast, bar } from './ui.js';
import { EXAM, DOMAINS, OBJECTIVES, OBJ } from '../content/blueprint.js';
import * as L from './logic.js';
import * as db from './db.js';
import { C, loadContent, selectQuestions } from './content.js';
import { manga, player, icon } from './anim.js';

const view = document.getElementById('view');
let events = [], S = L.derive([]), device, syncState = '未同期';
// 公開ページ版はサーバーがないので、記録は端末内にだけ保存する
const STATIC = location.hostname.endsWith('.github.io') || new URLSearchParams(location.search).has('static');

const set = (k) => S.settings[k];
// 未設定なら、学習を始めた日の30日後（現行試験の最終日まで）
const examDate = () => {
  if (set('examDate')) return set('examDate');
  const first = events.reduce((m, e) => Math.min(m, e.ts), Date.now());
  const d = L.dayKey(first + 30 * L.DAY);
  return d < EXAM.lastDay ? d : EXAM.lastDay;
};
const minutes = () => set('minutes') || 180;
async function record(type, data) {
  const e = { id: db.uid(), ts: Date.now(), device, type, data, synced: 0 };
  events.push(e); S = L.derive(events);
  await db.putEvents([e]);
  scheduleSync();
}
let syncTimer;
const scheduleSync = () => { clearTimeout(syncTimer); syncTimer = setTimeout(doSync, 1500); };
async function doSync() {
  if (STATIC) { syncState = '学習記録はこの端末に保存しています'; return; }
  try {
    const got = await db.sync();
    events = await db.allEvents(); S = L.derive(events);
    syncState = `同期済み ${new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}`;
    if (got) { applyPrefs(); selectQuestions(set('disabled')); if (['', '#home', '#stats'].includes(location.hash)) route(); }
  } catch { syncState = 'オフライン（端末に保存中）'; }
}
function applyPrefs() {
  document.documentElement.dataset.theme = set('theme') || 'auto';
  document.documentElement.classList.toggle('still', !!set('still'));
}
const still = () => !!set('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const title = (t, sub) => h('header', { class: 'pt' }, h('h1', {}, t), sub ? h('p', {}, sub) : null);
const card = (...k) => h('section', { class: 'card' }, ...k);
const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };
const btn = (label, onclick, cls = '') => h('button', { class: `btn ${cls}`, onclick }, label);
const link = (label, href, cls = '') => h('a', { class: `btn ${cls}`, href }, label);
const dchip = (d) => (d ? h('span', { class: 'tag', style: `--c:${DOMAINS[d].color}` }, DOMAINS[d].name) : null);

const dueCards = () => C.cards.filter((c) => S.cards[c.id]?.due <= Date.now());
const newCards = (limit) => C.cards.filter((c) => !S.cards[c.id] && (c.deck.startsWith('l-') ? S.lessons[c.deck.slice(2)] : C.decks.find((d) => d.id === c.deck)?.source === '取り込み')).slice(0, limit);
const reserved = (q) => set('reserve') !== false && L.hash(q.id) % 4 === 0;
const practice = () => C.questions.filter((q) => !reserved(q));
const dueQuestions = () => C.questions.filter((q) => S.q[q.id]?.due <= Date.now());
const weakQuestions = () => C.questions.filter((q) => S.q[q.id] && (S.q[q.id].wrong >= 2 || !S.q[q.id].lastOk)).sort((a, b) => S.q[b.id].wrong - S.q[a.id].wrong);
const mast = () => L.mastery(DOMAINS, C.lessons, C.questions, C.cards, S);

// ---------- ホーム ----------
function home() {
  const p = L.plan(C.lessons, S, examDate()), m = mast(), due = dueCards().length, dq = dueQuestions().length;
  const today = S.days[L.dayKey(Date.now())] || { sec: 0, answers: 0, correct: 0, cards: 0 };
  const overall = Math.round(m.reduce((n, x) => n + x.score * DOMAINS[x.d].weight, 0) / 100);
  const next = p.lessons.find((l) => !S.lessons[l.id]);
  const weak = [...m].filter((x) => x.tries >= 5).sort((a, b) => a.accuracy - b.accuracy)[0];
  const level = Math.floor(Math.sqrt(S.xp / 100)) + 1;
  const primary = due + dq > 30 ? { t: `復習 ${due + dq}件を片づける`, href: due ? '#cards/review' : '#quiz/due' }
    : next ? { t: `${next.icon} ${next.title} を学ぶ`, href: `#lesson/${next.id}` }
      : p.mock ? { t: '模擬試験を受ける', href: '#mock' } : { t: '苦手と未回答を解く', href: '#quiz/weak' };
  const mission = (t, v, goal) => h('li', { class: v >= goal ? 'done' : '' }, h('span', {}, `${v >= goal ? '✅' : '⬜'} ${t}`), h('b', {}, `${Math.min(v, goal)}/${goal}`));
  const resume = localStorage.getItem('last');
  return [
    h('div', { class: 'hero' },
      h('div', { class: 'mascot', html: icon('packet', overall > 50 ? '🎉' : '😊', 84) }),
      h('div', {}, h('small', {}, `試験日 ${examDate()}`), h('div', { class: 'big' }, p.left >= 0 ? `あと ${p.left} 日` : '試験日を設定してください'), h('small', {}, `${p.phase}・Lv.${level}・XP ${S.xp}・🔥${L.streakDays(S.days)}日連続`))),
    examDate() > EXAM.lastDay ? card(h('p', { class: 'warn' }, `試験日が ${EXAM.lastDay} より後です。2027-02-03 からは v2.0 になり、この教材の範囲と変わります。`)) : null,
    link(primary.t, primary.href, 'primary xl'),
    resume && resume !== '#home' ? link('⏯ 前回の続き', resume, 'xl') : null,
    card(h('h2', {}, '今日のメニュー'), h('ul', { class: 'list' },
      p.lessons.map((l) => h('li', {}, h('a', { href: `#lesson/${l.id}` }, `${S.lessons[l.id] ? '✅' : '📖'} ${l.icon} ${l.title}`))),
      h('li', {}, h('a', { href: '#cards/review' }, `🃏 復習カード ${due}枚 ＋ 新規 ${newCards(30).length}枚`)),
      h('li', {}, h('a', { href: '#quiz/due' }, `🔁 復習期限の問題 ${dq}問`)),
      h('li', {}, h('a', { href: '#quiz/one' }, '⚡ 1問だけ解く'))),
    h('p', { class: 'sub' }, `目安 ${minutes()}分／今日の学習 ${Math.round(today.sec / 60)}分・参考書は残り ${p.remaining} テーマ`)),
    card(h('h2', {}, 'デイリーミッション'), h('ul', { class: 'mission' }, mission('問題を解く', today.answers, 30), mission('カードをめくる', today.cards, 40), mission('正解する', today.correct, 20))),
    !Object.keys(S.q).length && C.questions.length ? card(h('h2', {}, 'まず理解度チェック'), h('p', {}, '24問で今の実力を測ります。分からなくて当然です。'), link('24問に挑戦', '#quiz/diag', 'primary')) : null,
    card(h('h2', {}, `全体の進み具合 ${overall}%`), bar(overall), m.map((x) => h('div', { class: 'dm' }, h('span', {}, `${DOMAINS[x.d].name}（配点${DOMAINS[x.d].weight}%）`), h('b', {}, `${x.score}%`), bar(x.score, DOMAINS[x.d].color))),
      h('p', { class: 'sub' }, weak ? `苦手: ${DOMAINS[weak.d].name}（正答率 ${Math.round(weak.accuracy * 100)}%）` : '苦手分野は各分野5回以上解くと表示します')),
    h('p', { class: 'sub center' }, syncState),
  ];
}

// ---------- 参考書 ----------
function learn() {
  const days = [...new Set(C.lessons.map((l) => l.day))];
  return [title('参考書', '1日目から順に。丸が緑になったら読了です'),
    days.map((d) => card(h('h2', {}, `${d}日目`), h('div', { class: 'tiles' }, C.lessons.filter((l) => l.day === d).map((l) => h('a', { class: `tile${S.lessons[l.id] ? ' done' : ''}`, href: `#lesson/${l.id}`, style: `--c:${DOMAINS[Number(l.obj[0][0])].color}` }, h('b', {}, l.icon), h('span', {}, l.title))))))];
}
const MODES = [['s', '30秒'], ['i', 'マンガ'], ['a', '動く図解'], ['d', 'くわしく'], ['e', '直前確認'], ['w', '実務']];
function lesson(id, mode = 'i') {
  const l = C.lessons.find((x) => x.id === id);
  if (!l) return learn();
  const idx = C.lessons.indexOf(l), nx = C.lessons[idx + 1];
  const table = (t) => h('div', { class: 'scroll' }, h('table', {}, t.map((r, i) => h('tr', {}, r.map((c) => rich(i ? 'td' : 'th', c))))));
  const li = (a) => h('ul', {}, a.map((x) => rich('li', x)));
  const body = {
    s: () => [card(h('h2', {}, '30秒で分かる'), li(l.summary))],
    i: () => [card(h('h2', {}, '何のため？'), rich('p', l.why)), card(h('h2', {}, '身近な例え'), rich('p', l.analogy.text), rich('p', `⚠️ ${l.analogy.limit}`, { class: 'sub' })), manga(l.manga)],
    a: () => [card(player(l.anim, { still: still() }))],
    d: () => [...l.detail.map((x) => card(h('h2', {}, x.h), x.p ? rich('p', x.p) : null, x.list ? li(x.list) : null, x.table ? table(x.table) : null)),
      l.config ? card(h('h2', {}, '設定例'), rich('p', l.config.text), h('pre', {}, l.config.code), rich('p', `確認: ${l.config.verify}`)) : null],
    e: () => [card(h('h2', {}, '試験で問われやすい点'), li(l.exam)), card(h('h2', {}, '間違えやすい点'), li(l.pitfalls))],
    w: () => [card(h('h2', {}, '実務での使いどころ'), rich('p', l.work))],
  };
  const related = C.questions.filter((q) => q.obj && l.obj.includes(q.obj));
  return [title(`${l.icon} ${l.title}`, l.obj.map((o) => `${o} ${OBJ[o]?.t || ''}`).join('／')),
    h('nav', { class: 'chips sticky' }, MODES.map(([k, t]) => h('button', { class: `chip${k === mode ? ' on' : ''}`, onclick: () => { history.replaceState(null, '', `#lesson/${id}/${k}`); route(); } }, t))),
    (body[mode] || body.i)(),
    card(S.lessons[l.id] ? h('p', {}, '✅ 読了') : btn('読み終えた（+50XP）', async () => { await record('lesson', { id: l.id }); toast('🎉 読了！暗記カードが追加されました'); route(); }, 'primary xl'),
      related.length ? link(`関連する問題 ${related.length}問`, `#quiz/obj/${l.obj.join(',')}`) : link(`${DOMAINS[Number(l.obj[0][0])].name}の問題`, `#quiz/domain/${l.obj[0][0]}`),
      link('このテーマのカード', `#cards/l-${l.id}`), nx ? link(`次へ: ${nx.title}`, `#lesson/${nx.id}`) : null)];
}

// ---------- 問題 ----------
function quizMenu() {
  const pr = practice(), un = pr.filter((q) => !S.q[q.id]).length;
  const item = (label, href, n) => h('a', { class: 'row', href }, h('span', {}, label), h('b', {}, n != null ? `${n}問` : '›'));
  return [title('問題演習', `全 ${C.questions.length}問（重複 ${C.dup.length}問を除外）`),
    !C.questions.length ? card(h('p', {}, '問題がありません。設定で問題データを取り込んでください。')) : null,
    card(item('⚡ 1問だけ', '#quiz/one'), item('🎲 ランダム20問', '#quiz/random', pr.length), item('🆕 未回答', '#quiz/unseen', un), item('🔁 復習期限', '#quiz/due', dueQuestions().length), item('❌ 間違えた・苦手', '#quiz/weak', weakQuestions().length), item('🖼 図を読む問題', '#quiz/figure', pr.filter((q) => q.image || q.exhibit).length), item('⌨️ コマンド問題', '#quiz/cli', pr.filter(isCli).length), item('📝 模擬試験', '#mock')),
    card(h('h2', {}, '分野別'), Object.entries(DOMAINS).map(([d, x]) => item(x.name, `#quiz/domain/${d}`, pr.filter((q) => q.d === Number(d)).length)), item('分野未分類（NetAcad系の章末問題など）', '#quiz/domain/0', pr.filter((q) => !q.d).length)),
    card(h('h2', {}, '難易度別'), [['1', 'やさしい'], ['2', 'ふつう'], ['3', 'むずかしい']].map(([v, t]) => item(t, `#quiz/level/${v}`, pr.filter((q) => (q.difficulty || 2) === Number(v)).length))),
    card(h('h2', {}, '取得元別'), C.packs.filter((p) => p.questions?.length && !set('disabled')?.[p.source.id]).map((p) => item(p.source.name, `#quiz/source/${p.source.id}`, pr.filter((q) => q.source.id === p.source.id).length)))];
}
const isCli = (q) => /(config[^ ]*\)#|[A-Za-z0-9]+[#>] ?(show|ip|interface|switchport)|\bshow [a-z]+|\bip route\b|switchport )/.test(`${q.en?.q || q.q} ${(q.en?.options || q.options).join(' ')}`);
function pick(kind, arg) {
  const pr = practice(), sh = (a, n = 20) => L.shuffle(a).slice(0, n);
  if (kind === 'one') return sh(dueQuestions().length ? dueQuestions() : pr, 1);
  if (kind === 'diag') return L.buildMock(pr.filter((q) => q.d), DOMAINS, 24);
  if (kind === 'due') return sh(dueQuestions());
  if (kind === 'weak') return weakQuestions().slice(0, 20);
  if (kind === 'unseen') return sh(pr.filter((q) => !S.q[q.id]));
  if (kind === 'figure') return sh(pr.filter((q) => q.image || q.exhibit));
  if (kind === 'cli') return sh(pr.filter(isCli));
  if (kind === 'domain') return sh(pr.filter((q) => (q.d || 0) === Number(arg)));
  if (kind === 'level') return sh(pr.filter((q) => (q.difficulty || 2) === Number(arg)));
  if (kind === 'obj') return sh(pr.filter((q) => arg.split(',').includes(q.obj)));
  if (kind === 'source') return sh(pr.filter((q) => q.source.id === arg));
  return sh(pr);
}

// 1問分の表示。onDone(picked) で解答を返す。選択肢は毎回並べ替える
function questionView(q, initial, onChange) {
  const order = L.shuffle(q.options.map((_, i) => i));
  let picked = initial ? [...initial] : [];
  const box = h('div', { class: 'opts' });
  const draw = () => {
    box.innerHTML = '';
    if (q.type === 'match') {
      const choices = L.shuffle([...new Set(q.options)].map((o) => q.options.indexOf(o)), L.seeded(L.hash(q.id)));
      q.left.forEach((left, i) => box.append(h('label', { class: 'match' }, rich('span', left), h('select', { onchange: (e) => { picked[i] = e.target.value === '' ? null : Number(e.target.value); onChange(picked); } }, h('option', { value: '' }, '選ぶ…'), choices.map((c) => h('option', { value: c, selected: picked[i] === c }, q.options[c]))))));
      return;
    }
    for (const i of order) {
      const at = picked.indexOf(i);
      box.append(h('button', { class: `opt${at >= 0 ? ' on' : ''}`, 'data-i': i, onclick: () => {
        if (at >= 0) picked.splice(at, 1); else if (q.type === 'single') picked = [i]; else picked.push(i);
        draw(); onChange(picked);
      } }, q.type === 'order' && at >= 0 ? h('b', { class: 'num' }, at + 1) : null, rich('span', q.options[i])));
    }
  };
  draw();
  const hint = { multi: `${q.answer.length}つ選んでください`, order: '正しい順にタップしてください', match: '対応するものを選んでください' }[q.type];
  const img = q.image && /^data:image\/(png|jpe?g|gif|webp);base64,/.test(q.image) ? h('img', { class: 'fig', src: q.image, alt: '問題の図（タップで拡大）', onclick: (e) => e.target.classList.toggle('zoomed') }) : null;
  return h('div', {}, h('div', { class: 'meta' }, dchip(q.d), q.obj ? h('span', { class: 'tag' }, q.obj) : null, h('span', { class: 'tag' }, '★'.repeat(q.difficulty || 2))),
    h('p', { class: 'q' }, q.q), img, q.exhibit ? h('pre', {}, q.exhibit) : null, hint ? h('p', { class: 'sub' }, hint) : null, box);
}
function explain(q, ok) {
  const right = q.type === 'match' ? q.left.map((l, i) => `${l} → ${q.options[q.answer[i]]}`) : q.answer.map((i) => q.options[i]);
  const rel = C.lessons.find((l) => q.obj && l.obj.includes(q.obj));
  return h('div', { class: `result ${ok ? 'ok' : 'ng'}` }, h('h2', {}, ok ? (S.combo > 2 ? `🎉 正解！ ${S.combo}コンボ` : '⭕ 正解！') : '❌ 不正解'),
    h('p', {}, h('b', {}, '正解')), h('ul', {}, right.map((r) => h('li', {}, r))),
    q.explanation ? h('p', { class: 'ex' }, q.explanation) : h('p', { class: 'sub' }, 'この取得元には解説がありません。関連の参考書で確認してください。'),
    q.flag ? h('p', { class: 'warn' }, `⚠️ 正解に疑いあり: ${q.flag}`) : null,
    q.en ? h('details', {}, h('summary', {}, '英語の原文'), h('p', {}, q.en.q), h('ul', {}, (q.en.left ? q.en.left.map((l, i) => `${l} → ${q.en.options[q.answer[i]]}`) : q.en.options).map((o) => h('li', {}, o))), q.en.explanation ? h('p', {}, q.en.explanation) : null) : null,
    rel ? link(`📖 ${rel.title}を復習`, `#lesson/${rel.id}`) : null,
    h('p', { class: 'sub' }, `取得元: ${q.source.name}${q.source.ai ? '（AI支援で作成）' : ''}・翻訳と正誤は未検証`),
    btn(S.flagged[q.id] ? '🚩 取り消す' : '🚩 この問題は怪しい', async (e) => { const on = !S.flagged[q.id]; await record('flag', { qid: q.id, on }); e.target.textContent = on ? '🚩 取り消す' : '🚩 この問題は怪しい'; }, 'small'));
}
let session = null;
function quiz(kind, arg) {
  const key = `${kind}/${arg || ''}`;
  if (!session || session.key !== key || session.i >= session.list.length) session = { key, list: pick(kind, arg), i: 0, ok: 0 };
  const s = session;
  if (!s.list.length) return [title('問題演習'), card(h('p', {}, '該当する問題は今ありません。'), link('戻る', '#quiz', 'primary'))];
  const root = h('div');
  const show = () => {
    root.innerHTML = '';
    if (s.i >= s.list.length) {
      root.append(card(h('h2', {}, `おつかれさま！ ${s.ok}/${s.list.length} 正解`), bar((100 * s.ok) / s.list.length), link('もう一度', '#quiz', 'primary'), link('ホーム', '#home')));
      session = null; return;
    }
    const q = s.list[s.i], started = Date.now();
    let picked = [], answered = false;
    const after = h('div');
    const go2 = () => { s.i++; show(); window.scrollTo(0, 0); };
    const submit = btn('解答する', async () => {
      if (!picked.filter((x) => x != null).length) return toast('選択肢を選んでください');
      answered = true;
      const ok = L.grade(q, picked);
      if (ok) s.ok++;
      await record('answer', { qid: q.id, ok, ms: Date.now() - started });
      for (const b of qv.querySelectorAll('.opt')) { b.disabled = true; if (q.answer.includes(Number(b.dataset.i))) b.classList.add('right'); else if (picked.includes(Number(b.dataset.i))) b.classList.add('wrong'); }
      submit.replaceWith(btn('次の問題 →', go2, 'primary xl'));
      after.append(explain(q, ok));
    }, 'primary xl');
    const qv = questionView(q, [], (p) => { picked = p; });
    const wrap = card(h('p', { class: 'sub' }, `${s.i + 1} / ${s.list.length}`), bar((100 * s.i) / s.list.length), qv, submit, after);
    let x0 = null;
    wrap.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    wrap.addEventListener('touchend', (e) => { if (answered && x0 != null && x0 - e.changedTouches[0].clientX > 90) go2(); }, { passive: true });
    root.append(wrap);
  };
  show();
  return [root];
}

// ---------- 模擬試験 ----------
function mockMenu() {
  const saved = JSON.parse(localStorage.getItem('mock') || 'null');
  const pool = C.questions.filter((q) => q.d);
  return [title('模擬試験', '公式の配点比で出題。解答中は正誤を表示しません'),
    card(saved ? link('⏯ 中断した試験を再開', '#exam', 'primary xl') : null,
      [['A', 100, 120], ['B', 100, 120], ['C', 100, 120], ['ミニ', 30, 36]].map(([name, n, min]) => btn(`セット${name}（${Math.min(n, pool.length)}問・${min}分）`, () => {
        const res = pool.filter(reserved), base = res.length >= n ? res : pool;
        const list = L.buildMock(base, DOMAINS, Math.min(n, base.length), L.seeded(L.hash(name + L.dayKey(Date.now()).slice(0, 7))));
        const full = list.length < Math.min(n, pool.length) ? [...list, ...L.shuffle(pool.filter((q) => !list.includes(q))).slice(0, n - list.length)] : list;
        localStorage.setItem('mock', JSON.stringify({ name, ids: full.map((q) => q.id), picks: {}, marks: {}, times: {}, i: 0, end: Date.now() + min * 60e3, min }));
        go('#exam');
      }, 'xl'))),
    card(h('h2', {}, '過去の結果'), S.mocks.length ? S.mocks.slice().reverse().map((m) => h('div', { class: 'row' }, h('span', {}, `${L.dayKey(m.ts)} セット${m.name}`), h('b', {}, `${m.ok}/${m.n}（${Math.round((100 * m.ok) / m.n)}%）`))) : h('p', { class: 'sub' }, 'まだありません'),
      h('p', { class: 'sub' }, '正答率は準備の目安です。合格を保証するものではありません。本番の採点方式・合格点は公開されていません。'))];
}
let examTimer;
function exam() {
  const m = JSON.parse(localStorage.getItem('mock') || 'null');
  if (!m) return mockMenu();
  const byId = new Map(C.questions.map((q) => [q.id, q]));
  const list = m.ids.map((id) => byId.get(id)).filter(Boolean);
  const root = h('div'), clock = h('b', { class: 'clock' });
  const save = () => localStorage.setItem('mock', JSON.stringify(m));
  let shown = Date.now();
  const spend = () => { const q = list[m.i]; if (q) m.times[q.id] = (m.times[q.id] || 0) + Date.now() - shown; shown = Date.now(); save(); };
  async function finish() {
    clearInterval(examTimer); spend(); localStorage.removeItem('mock');
    const res = [];
    for (const q of list) { const ok = !!m.picks[q.id] && L.grade(q, m.picks[q.id]); res.push({ q, ok }); await record('answer', { qid: q.id, ok, ms: m.times[q.id] || 0, mode: 'mock' }); }
    const by = Object.fromEntries(Object.keys(DOMAINS).map((d) => [d, res.filter((r) => r.q.d === Number(d))]));
    const ok = res.filter((r) => r.ok).length;
    await record('mock', { name: m.name, ok, n: res.length, sec: Math.round((m.min * 60e3 - Math.max(0, m.end - Date.now())) / 1000) });
    root.innerHTML = '';
    const slow = res.slice().sort((a, b) => (m.times[b.q.id] || 0) - (m.times[a.q.id] || 0)).slice(0, 5);
    root.append(card(h('h2', {}, `結果 ${ok}/${res.length}（${Math.round((100 * ok) / res.length)}%）`), Object.entries(by).filter(([, a]) => a.length).map(([d, a]) => h('div', { class: 'dm' }, h('span', {}, DOMAINS[d].name), h('b', {}, `${a.filter((r) => r.ok).length}/${a.length}`), bar((100 * a.filter((r) => r.ok).length) / a.length, DOMAINS[d].color))),
      h('p', { class: 'sub' }, `1問平均 ${Math.round(Object.values(m.times).reduce((a, b) => a + b, 0) / 1000 / res.length)}秒（目安 ${Math.round((m.min * 60) / res.length)}秒）`),
      h('h3', {}, '時間がかかった問題'), h('ul', {}, slow.map((r) => h('li', {}, `${Math.round((m.times[r.q.id] || 0) / 1000)}秒 ${r.ok ? '⭕' : '❌'} ${r.q.q.slice(0, 50)}`)))),
    h('h2', {}, '不正解の復習'), ...res.filter((r) => !r.ok).map((r) => card(h('p', { class: 'q' }, r.q.q), r.q.image ? h('img', { class: 'fig', src: r.q.image, alt: '' }) : null, r.q.exhibit ? h('pre', {}, r.q.exhibit) : null, explain(r.q, false))));
    window.scrollTo(0, 0);
  }
  const show = () => {
    root.innerHTML = '';
    const q = list[m.i];
    const move = (i) => { spend(); m.i = Math.max(0, Math.min(list.length - 1, i)); save(); show(); window.scrollTo(0, 0); };
    root.append(card(h('div', { class: 'row' }, h('span', {}, `${m.i + 1} / ${list.length}`), clock),
      questionView(q, m.picks[q.id], (p) => { m.picks[q.id] = [...p]; save(); }),
      h('div', { class: 'ctrl' }, btn('← 前', () => move(m.i - 1)), btn(m.marks[q.id] ? '🚩解除' : '🚩後で', () => { m.marks[q.id] = !m.marks[q.id]; move(m.i); }), btn('次 →', () => move(m.i + 1), 'primary'))),
    card(h('details', {}, h('summary', {}, `問題一覧（未解答 ${list.filter((x) => !m.picks[x.id]?.length).length}）`), h('div', { class: 'grid' }, list.map((x, i) => h('button', { class: `cell${m.picks[x.id]?.length ? ' on' : ''}${m.marks[x.id] ? ' mark' : ''}`, onclick: () => move(i) }, i + 1)))),
      btn('試験を終了して採点', () => { if (confirm('採点しますか？')) finish(); }, 'primary xl')));
  };
  const tick = () => {
    const left = Math.max(0, m.end - Date.now());
    clock.textContent = `⏱ ${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`;
    if (!left) finish();
  };
  clearInterval(examTimer); examTimer = setInterval(tick, 1000);
  show(); tick();
  return [root];
}

// ---------- 暗記カード ----------
function cardsMenu() {
  const due = dueCards();
  return [title('暗記カード', `全 ${C.cards.length}枚`),
    card(link(`今日の復習を始める（期限 ${due.length}・新規 ${newCards(30).length}）`, '#cards/review', 'primary xl'), h('p', { class: 'sub' }, '参考書を読み終えると、そのテーマのカードが新規として出ます。間隔反復は SM-2 方式です。')),
    ['参考書', 'Pontis Labs', '取り込み'].map((src) => { const ds = C.decks.filter((d) => d.source === src); return ds.length ? card(h('h2', {}, src === 'Pontis Labs' ? 'テーマ別デッキ（Pontis Labs）' : src), ds.map((d) => { const cs = C.cards.filter((c) => c.deck === d.id); return h('a', { class: 'row', href: `#cards/${d.id}` }, h('span', {}, d.title), h('b', {}, `${cs.filter((c) => S.cards[c.id]?.reps).length}/${cs.length}`)); })) : null; })];
}
function cardRun(deck) {
  const list = deck === 'review' ? [...dueCards(), ...newCards(30)] : (() => { const all = C.cards.filter((c) => c.deck === deck); return [...all.filter((c) => S.cards[c.id]?.due <= Date.now()), ...all.filter((c) => !S.cards[c.id]), ...all.filter((c) => S.cards[c.id]?.due > Date.now())].slice(0, 30); })();
  const queue = [...list], root = h('div'), total = list.length;
  let done = 0;
  const show = () => {
    root.innerHTML = '';
    const c = queue[0];
    if (!c) { root.append(card(h('h2', {}, total ? `🎉 ${total}枚 完了！` : '今めくるカードはありません'), link('デッキ一覧', '#cards', 'primary'))); return; }
    const back = h('div', { class: 'back', hidden: true }, rich('p', c.a), c.en ? h('p', { class: 'sub' }, `原文: ${c.en.q} → ${c.en.a}`) : null);
    const buttons = h('div', { class: 'ctrl g4', hidden: true }, ['忘れた', '難しい', 'できた', '簡単'].map((t, g) => btn(t, async () => {
      await record('card', { cid: c.id, grade: g });
      queue.shift(); if (g === 0) queue.splice(Math.min(3, queue.length), 0, c); else done++;
      show();
    }, `g${g}`)));
    const reveal = btn('答えを見る', () => { back.hidden = false; buttons.hidden = false; reveal.hidden = true; }, 'primary xl');
    root.append(card(h('p', { class: 'sub' }, `残り ${queue.length}枚`), bar((100 * done) / total), h('div', { class: 'flash', onclick: () => reveal.click() }, rich('p', c.q, { class: 'q' }), back), reveal, buttons));
  };
  show();
  return [root];
}

// ---------- サブネット ----------
function subnet(tab = 'game') {
  const tabs = h('nav', { class: 'chips' }, h('a', { class: `chip${tab === 'game' ? ' on' : ''}`, href: '#subnet' }, '特訓'), h('a', { class: `chip${tab === 'split' ? ' on' : ''}`, href: '#subnet/split' }, '分割して遊ぶ'));
  if (tab === 'split') return [title('サブネット分割', '区画をタップすると半分に割れます'), tabs, splitter()];
  let kind = 'mix';
  const root = h('div');
  const show = () => {
    root.innerHTML = '';
    const k = kind === 'mix' ? L.shuffle(Object.keys(L.SUBNET_KINDS))[0] : kind;
    const p = L.subnetProblem(k), t0 = Date.now(), n = S.subnet;
    const input = h('input', { type: 'text', inputmode: k === 'bin' ? 'numeric' : 'decimal', autocomplete: 'off', autocapitalize: 'off', 'aria-label': '答え' });
    const out = h('div');
    let done = false;
    const form = h('form', { onsubmit: async (e) => {
      e.preventDefault();
      if (done) return show();
      if (!input.value.trim()) return;
      done = true;
      const ms = Date.now() - t0, ok = L.sameAnswer(input.value, p.a);
      await record('subnet', { ok, ms, kind: k });
      out.append(h('div', { class: `result ${ok ? 'ok' : 'ng'}` }, h('h2', {}, ok ? `⭕ 正解！ ${(ms / 1000).toFixed(1)}秒・${S.subnet.streak}連続` : `❌ 正解は ${p.a}`), h('p', {}, p.why)));
      go2.textContent = '次の問題 →';
    } }, input);
    const go2 = h('button', { class: 'btn primary xl' }, '答える');
    form.append(go2);
    root.append(card(h('p', { class: 'sub' }, `連続 ${n.streak}・自己ベスト ${n.best}連続・最速 ${n.fastest ? `${(n.fastest / 1000).toFixed(1)}秒` : '-'}・正解 ${n.correct}/${n.total}`), h('p', { class: 'q' }, p.q), form, out));
    input.focus();
  };
  const kinds = h('select', { onchange: (e) => { kind = e.target.value; show(); }, 'aria-label': '出題の種類' }, h('option', { value: 'mix' }, 'ミックス'), Object.entries(L.SUBNET_KINDS).map(([k, v]) => h('option', { value: k }, v)));
  show();
  return [title('サブネット特訓', '答えはプログラムで計算します'), tabs, kinds, root];
}
function splitter() {
  const base = L.ip2n('192.168.1.0');
  const tree = { p: 24, n: base, kids: null };
  const root = h('div');
  const leaves = (t) => (t.kids ? t.kids.flatMap(leaves) : [t]);
  const draw = () => {
    root.innerHTML = '';
    const list = leaves(tree);
    const find = (t, leaf) => (t.kids ? (t.kids.includes(leaf) ? t : t.kids.map((k) => find(k, leaf)).find(Boolean)) : null);
    root.append(card(h('div', { class: 'split' }, list.map((t, i) => h('i', { style: `flex:${2 ** (32 - t.p)};background:hsl(${(i * 67) % 360} 70% 55%)` }))),
      list.map((t, i) => { const x = L.subnetInfo(L.n2ip(t.n), t.p); return h('div', { class: 'net', style: `border-color:hsl(${(i * 67) % 360} 70% 55%)` }, h('b', {}, `${x.network}/${t.p}`), h('span', {}, `ホスト ${x.first} 〜 ${x.last}（${x.hosts}台）・BC ${x.broadcast}・${x.mask}`),
        h('div', { class: 'ctrl' }, t.p < 30 ? btn('✂️ 半分に', () => { t.kids = [{ p: t.p + 1, n: t.n }, { p: t.p + 1, n: t.n + 2 ** (31 - t.p) }]; draw(); }, 'small') : null, find(tree, t) ? btn('🔗 戻す', () => { find(tree, t).kids = null; draw(); }, 'small') : null)); })));
  };
  draw();
  return root;
}

// ---------- 分析 ----------
function stats() {
  const m = mast(), week = Array.from({ length: 35 }, (_, i) => L.dayKey(Date.now() - (34 - i) * L.DAY));
  const sec = Object.values(S.days).reduce((n, d) => n + d.sec, 0);
  const answered = Object.entries(S.q), tries = answered.reduce((n, [, q]) => n + q.n, 0);
  const cover = OBJECTIVES.map((o) => ({ o, l: C.lessons.filter((l) => l.obj.includes(o.id)), q: C.questions.filter((q) => q.obj === o.id).length, c: C.cards.filter((c) => c.deck.startsWith('l-') && C.lessons.find((l) => `l-${l.id}` === c.deck)?.obj.includes(o.id)).length }));
  return [title('学習の記録', `合計 ${Math.floor(sec / 3600)}時間${Math.round((sec % 3600) / 60)}分・解答 ${tries}回・${L.streakDays(S.days)}日連続`),
    card(h('h2', {}, '分野別'), m.map((x) => h('div', { class: 'dm' }, h('span', {}, `${DOMAINS[x.d].name} ${x.score >= 80 ? '🏅マスター' : ''}`), h('b', {}, x.accuracy == null ? '未回答' : `正答率 ${Math.round(x.accuracy * 100)}%`), bar(x.score, DOMAINS[x.d].color)))),
    card(h('h2', {}, 'カレンダー（5週間）'), h('div', { class: 'cal' }, week.map((k) => { const d = S.days[k]; const v = d ? d.answers + d.cards + d.lessons * 10 : 0; return h('i', { class: `lv${v > 80 ? 3 : v > 30 ? 2 : v ? 1 : 0}`, title: `${k}: ${v}` }); }))),
    card(h('h2', {}, 'スキルツリー'), Object.entries(DOMAINS).map(([d, x]) => h('div', { class: 'tree' }, h('b', { style: `color:${x.color}` }, x.name), h('div', {}, C.lessons.filter((l) => l.obj[0].startsWith(`${d}.`)).map((l) => h('a', { class: `dot${S.lessons[l.id] ? ' on' : ''}`, style: `--c:${x.color}`, href: `#lesson/${l.id}`, title: l.title }, l.icon)))))),
    card(h('h2', {}, '苦手な問題'), weakQuestions().slice(0, 8).map((q) => h('p', { class: 'sub' }, `❌${S.q[q.id].wrong} ${q.q.slice(0, 60)}`)), link('苦手を解く', '#quiz/weak', 'primary')),
    card(h('details', {}, h('summary', {}, `公式試験項目との対応（参考書のない項目 ${cover.filter((c) => !c.l.length).length}／紐付く問題のない項目 ${cover.filter((c) => !c.q).length}）`), h('div', { class: 'scroll' }, h('table', {}, h('tr', {}, ['項目', '参考書', '問題', 'カード'].map((t) => h('th', {}, t))), cover.map(({ o, l, q, c }) => h('tr', {}, h('td', {}, `${o.id} ${o.t}`), h('td', {}, l.length ? h('a', { href: `#lesson/${l[0].id}` }, '○') : '✕'), h('td', {}, q || '—'), h('td', {}, c || '—')))))),
      h('p', { class: 'sub' }, '項目が分かる取得元の問題だけを数えています。'))];
}

// ---------- 設定 ----------
async function addPack(pack) {
  const local = (await db.kvGet('localPacks')) || [];
  await db.kvSet('localPacks', [...local.filter((p) => p.source.id !== pack.source.id), pack]);
  let shared = true;
  try { const r = await fetch('api/packs', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(pack) }); shared = r.ok; } catch { shared = false; }
  await loadContent(); selectQuestions(set('disabled'));
  return shared;
}
async function importFile(file) {
  if (STATIC && /\.apkg$/i.test(file.name)) throw new Error('公開ページ版はAnki（.apkg）に未対応です');
  const id = `import-${L.hash(file.name)}`;
  const source = { id, name: file.name, url: '', license: '利用者が取り込み', note: '' };
  let pack, msg;
  if (/\.apkg$/i.test(file.name)) {
    const r = await fetch('api/apkg', { method: 'POST', headers: { 'content-type': 'application/octet-stream' }, body: file });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error);
    pack = { source, updated: Date.now(), cards: j.cards.map(({ image, ...c }) => c) };
    msg = `カード ${j.cards.length}枚（画像を含む ${j.withImages}枚は画像なし）`;
  } else {
    const r = L.importQuestions(file.name, await file.text(), id);
    // 取得元の名前がファイルに書かれていればそれを表示する
    const own = /\.json$/i.test(file.name) ? JSON.parse(await file.text()).source : null;
    pack = { source: own ? { ...source, ...own, id } : source, updated: Date.now(), questions: r.questions };
    msg = `問題 ${r.questions.length}問（読めなかった ${r.skipped}件）`;
  }
  const shared = await addPack(pack);
  toast(`取り込みました: ${msg}${shared ? '' : '（この端末のみ）'}`);
  route();
}
function settings() {
  const save = async (key, value) => { await record('setting', { key, value }); applyPrefs(); selectQuestions(set('disabled')); };
  const check = (label, on, fn) => h('label', { class: 'row' }, h('span', {}, label), h('input', { type: 'checkbox', checked: on, onchange: (e) => fn(e.target.checked) }));
  return [title('設定'),
    card(h('label', { class: 'row' }, h('span', {}, '試験日'), h('input', { type: 'date', value: examDate(), onchange: (e) => e.target.value && save('examDate', e.target.value) })),
      h('label', { class: 'row' }, h('span', {}, '1日の学習時間（分）'), h('input', { type: 'number', min: 15, step: 15, value: minutes(), onchange: (e) => save('minutes', Number(e.target.value) || 180) })),
      h('label', { class: 'row' }, h('span', {}, '画面の色'), h('select', { onchange: (e) => save('theme', e.target.value) }, [['auto', '端末に合わせる'], ['light', 'ライト'], ['dark', 'ダーク']].map(([v, t]) => h('option', { value: v, selected: (set('theme') || 'auto') === v }, t)))),
      check('アニメーションを止める（軽量表示）', !!set('still'), (v) => save('still', v)),
      check('問題の約1/4を模擬試験用に取り置く', set('reserve') !== false, (v) => save('reserve', v))),
    card(h('h2', {}, '問題の取得元'), C.packs.map((p) => h('div', {}, check(`${p.source.name}（${p.questions?.length ?? p.cards?.length}件）`, !set('disabled')?.[p.source.id], (v) => save('disabled', { ...set('disabled'), [p.source.id]: !v })), h('p', { class: 'sub' }, `${p.source.license}${p.source.ai ? '・AI支援で作成' : ''} ${p.source.note || ''}`)))),
    card(h('h2', {}, '教材の取り込み'), h('p', { class: 'sub' }, 'Anki（.apkg）、問題集（.json / .csv / .md）。CSVの列は q,option1,option2,…,answer（番号かA,B…）,explanation,obj。HTMLは未対応です。'),
      h('input', { type: 'file', accept: '.apkg,.json,.csv,.md,.markdown', multiple: true, onchange: async (e) => { try { for (const f of [...e.target.files]) await importFile(f); } catch (err) { toast(`失敗: ${err.message}`); } } }),
      h('p', { class: 'sub' }, h('a', { href: 'https://www.youtube.com/@JeremysITLab', target: '_blank', rel: 'noopener' }, "Jeremy's IT Lab"), ' の無料Ankiデッキは公式の案内から入手して取り込めます。')),
    card(h('h2', {}, 'オフラインと同期'), h('p', {}, syncState),
      STATIC ? null : btn('今すぐ同期', async () => { await doSync(); route(); }),
      btn('教材を端末に保存し直す', async () => { const r = await navigator.serviceWorker?.ready; r?.active?.postMessage('precache'); await loadContent(); selectQuestions(set('disabled')); toast('保存を開始しました'); }),
      btn('学習記録を書き出す', () => { const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(events)], { type: 'application/json' })), download: `ccna-records-${L.dayKey(Date.now())}.json` }); a.click(); }),
      h('label', { class: 'row' }, h('span', {}, '記録を読み込む'), h('input', { type: 'file', accept: '.json', onchange: async (e) => { const list = JSON.parse(await e.target.files[0].text()).filter((x) => x.id && x.type && x.ts); await db.putEvents(list.map((x) => ({ ...x, synced: 0 }))); events = await db.allEvents(); S = L.derive(events); scheduleSync(); toast(`${list.length}件を読み込みました`); } }))),
    card(h('h2', {}, '参考リンク'), h('ul', {}, [['ネットワークエンジニアとして', 'https://www.infraexpert.com/'], ['うごわか', 'https://ugoitewakaru.com/courses/network/'], ['SAL Lab マンガ', 'https://sal-lab.jp/manga/network/'], ['Practical Networking', 'https://www.practicalnetworking.net/'], ['Cisco 試験項目', 'https://learningnetwork.cisco.com/s/ccna-exam-topics']].map(([t, u]) => h('li', {}, h('a', { href: u, target: '_blank', rel: 'noopener' }, t)))))];
}
function menu() {
  return [title('メニュー'), card([['⌨️ CLI演習（ラボ）', 'labs/index.html'], ['🧮 サブネット特訓', '#subnet'], ['📝 模擬試験', '#mock'], ['📈 学習の記録', '#stats'], ['⚙️ 設定・取り込み', '#settings']].map(([t, u]) => h('a', { class: 'row', href: u }, h('span', {}, t), h('b', {}, '›'))))];
}

// ---------- ルーター ----------
const routes = { home, learn, lesson, quiz: (k, a) => (k ? quiz(k, a) : quizMenu()), mock: mockMenu, exam, cards: (d) => (d ? cardRun(d) : cardsMenu()), subnet, stats, settings, menu };
const TAB = { lesson: 'learn', exam: 'quiz', mock: 'quiz', subnet: 'menu', stats: 'menu', settings: 'menu' };
function route() {
  clearInterval(examTimer);
  const [name = 'home', ...args] = decodeURIComponent(location.hash.slice(1) || 'home').split('/');
  const fn = routes[name] || home;
  view.replaceChildren(...[fn(...args)].flat(9).filter(Boolean));
  for (const a of document.querySelectorAll('nav.tabs a')) a.classList.toggle('on', a.dataset.tab === (TAB[name] || name));
  if (['lesson', 'quiz', 'cards', 'exam'].includes(name) && args.length) localStorage.setItem('last', location.hash);
}
let lastRoute = '';
window.addEventListener('hashchange', () => { const n = location.hash.split('/')[0]; route(); if (n !== lastRoute) window.scrollTo(0, 0); lastRoute = n; });

async function start() {
  device = localStorage.getItem('device') || db.uid();
  localStorage.setItem('device', device);
  events = await db.allEvents(); S = L.derive(events);
  applyPrefs();
  await loadContent(); selectQuestions(set('disabled'));
  route();
  doSync();
  window.addEventListener('online', doSync);
  // 画面を見て操作している時間だけを学習時間として数える
  let active = Date.now(), acc = 0;
  for (const ev of ['pointerdown', 'keydown', 'scroll']) window.addEventListener(ev, () => { active = Date.now(); }, { passive: true });
  setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - active < 120e3) acc += 15; if (acc >= 60) { record('study', { sec: acc }); acc = 0; } }, 15e3);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(console.error);
  navigator.storage?.persist?.();
}
start().catch((e) => { view.textContent = `起動に失敗しました: ${e.message}`; console.error(e); });
