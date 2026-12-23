// Lab catalogue: every lab as a unit in a rack, its light showing how far you got.
import { h, md, DOMAINS, WEIGHTS } from './dom.js';
import { store } from './store.js';
const gradable = (t) => (!!t.check && !t.info) || t.type === 'mcq';
const isMega = (l) => l.mega || l.topic === 'Mega lab';
export function labStatus(lab) {
  const p = store.data.progress.labs[lab.id];
  const total = lab.tasks.filter(gradable).length;
  const n = p ? lab.tasks.filter((t, i) => gradable(t) && p.done && p.done[i]).length : 0;
  const st = p && (p.completed || (total && n === total)) ? 'done' : p && (n > 0 || p.t) ? 'wip' : 'new';
  return { n, total, st };
}
const STATE = { done: '完了', wip: '学習中', new: '未着手' };
// a status light that reads without colour: filled with a tick, half filled, or an empty ring
export function statusLight(st) {
  const inner = st === 'done' ? '<circle r="7" class="sl-done"/><path d="M-3.2 0.2l2.2 2.2 4-4.4" class="sl-tick"/>'
    : st === 'wip' ? '<circle r="6.2" class="sl-ring"/><path d="M0 -6.2A6.2 6.2 0 0 1 0 6.2Z" class="sl-half"/>'
      : '<circle r="6.2" class="sl-ring"/>';
  return h('span', { class: 'slight', title: STATE[st], html: `<svg viewBox="-8 -8 16 16" width="16" height="16" aria-hidden="true">${inner}</svg>` });
}
function unit(l) {
  const s = labStatus(l);
  return h('li', {}, h('a', { class: 'unit st-' + s.st, href: '#lab-' + l.id },
    statusLight(s.st),
    h('span', { class: 'u-main' }, h('strong', {}, l.title), h('span', { class: 'u-sum', html: md(l.summary) })),
    h('span', { class: 'u-topic' }, l.topic),
    h('span', { class: 'u-level' }, l.level),
    h('span', { class: 'u-time' }, `${l.minutes}分`),
    h('span', { class: 'u-prog', 'aria-label': STATE[s.st] }, s.st === 'done' ? '完了' : `${s.n} / ${s.total}`)));
}
export function renderLabs(root, labs, filter) {
  const P = store.data.progress;
  const last = labs.find((l) => l.id === P.lastLab);
  const done = labs.filter((l) => labStatus(l).st === 'done').length;
  const started = labs.filter((l) => labStatus(l).st === 'wip').length;
  const f = filter || 'all';
  const chip = (k, label) => h('a', { class: 'chip-btn', href: k === 'all' ? '#labs' : '#labs-' + k, 'aria-current': f === k ? 'true' : null }, label);
  const chips = h('nav', { class: 'chips', 'aria-label': 'ラボを絞り込む' }, chip('all', 'すべてのラボ'), chip('mega', '総仕上げラボ'), [1, 2, 3, 4, 5, 6].map((d) => chip('d' + d, DOMAINS[d])), chip('tickets', '障害対応チケット'));
  const next = last && labStatus(last).st !== 'done' ? last : labs.find((l) => labStatus(l).st !== 'done');
  const resume = next ? h('a', { class: 'resume', href: '#lab-' + next.id },
    h('span', { class: 'resume-k' }, last === next ? '続き' : done ? '次のラボ' : 'ここから開始'),
    h('strong', {}, next.title), h('span', { class: 'resume-sum', html: md(next.summary) }),
    h('span', { class: 'btn on-field' }, last === next ? 'ラボを続ける' : 'ラボを開く')) : null;
  const hero = h('section', { class: 'field' }, h('div', { class: 'band hero' },
    h('div', { class: 'hero-text' },
      h('h1', {}, 'ラボ'),
      h('p', { class: 'lede' }, `シミュレートされたCisco 2911ルータ、Catalyst 2960・3650スイッチ、PC、サーバに、実際のIOSコマンドを入力します。各タスクはネットワークの状態をもとにその場で判定されます。`),
      h('div', { class: 'figs' },
        h('div', { class: 'fig-n' }, h('b', {}, String(done)), h('span', {}, `/ ${labs.length} ラボ完了`)),
        h('div', { class: 'fig-n' }, h('b', {}, String(started)), h('span', {}, '学習中')))),
    resume));
  const groups = [];
  if (f === 'all' || f === 'mega') groups.push(h('section', { class: 'rack-group' }, h('h2', {}, '総仕上げラボ'), h('p', { class: 'muted' }, '1つのネットワークで多くのトピックを組み合わせる長編の構築ラボです。'), h('ol', { class: 'rack' }, labs.filter(isMega).map(unit))));
  for (const d of [1, 2, 3, 4, 5, 6]) {
    if (f === 'mega') break;
    let list = labs.filter((l) => l.domain === d && !isMega(l));
    if (f.startsWith('d') && f !== 'd' + d) continue;
    if (f === 'tickets') list = list.filter((l) => l.ticket || l.challenge || l.level === 'Challenge');
    if (!list.length) continue;
    groups.push(h('section', { class: 'rack-group' },
      h('h2', {}, DOMAINS[d], h('span', { class: 'weight' }, `試験の${WEIGHTS[d]}%`)),
      h('ol', { class: 'rack' }, list.map(unit))));
  }
  root.replaceChildren(hero, h('div', { class: 'band' }, chips, groups));
}
