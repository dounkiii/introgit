// オリジナルのキャラクター、マンガ、ステップ再生する図解
import { h, rich } from './ui.js';

const face = (y = 0, mood = '') => {
  const sad = /😢|😭|😰|😱|😨|❌|😵/.test(mood), ask = /🤔|❓|😕|😟/.test(mood), happy = /😊|😄|😆|✨|🎉|👍|😎/.test(mood);
  const mouth = sad ? `M-7 ${y + 11}q7 -7 14 0` : ask ? `M-5 ${y + 9}h10` : `M-7 ${y + 7}q7 ${happy ? 10 : 7} 14 0`;
  return `<circle cx="-8" cy="${y}" r="2.6" fill="#182033"/><circle cx="8" cy="${y}" r="2.6" fill="#182033"/><path d="${mouth}" stroke="#182033" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="-14" cy="${y + 6}" r="3" fill="#ff8fa3" opacity=".6"/><circle cx="14" cy="${y + 6}" r="3" fill="#ff8fa3" opacity=".6"/>`;
};
const box = (x, y, w, ht, fill, r = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="${r}" fill="${fill}" stroke="#182033" stroke-width="2.4"/>`;
const person = (hair, body, extra = '') => `${box(-18, 10, 36, 20, body, 10)}<circle cy="-8" r="21" fill="#ffe0c2" stroke="#182033" stroke-width="2.4"/><path d="M-21 -12q4 -20 21 -19q18 0 21 19q-20 -4 -26 -10q-4 8 -16 10z" fill="${hair}"/>${extra}`;
const ART = {
  pc: (m) => `${box(-26, -24, 52, 38, '#8ecbff')}${face(-8, m)}<path d="M-8 14v9h16v-9" fill="#c6d3e1" stroke="#182033" stroke-width="2.4"/>${box(-18, 22, 36, 6, '#c6d3e1', 3)}`,
  server: (m) => `${box(-21, -29, 42, 58, '#b8a4ff')}<path d="M-13 -19h26M-13 -12h26" stroke="#182033" stroke-width="2.4"/>${face(5, m)}`,
  switch: (m) => `${box(-30, -18, 60, 36, '#7ddc9b')}${face(-5, m)}<path d="M-22 12h6M-11 12h6M0 12h6M11 12h6" stroke="#182033" stroke-width="3"/>`,
  router: (m) => `<circle r="27" fill="#ffc25c" stroke="#182033" stroke-width="2.4"/>${face(0, m)}<path d="M-12 -18h24M7 -23l6 5-6 5" stroke="#182033" stroke-width="2.4" fill="none"/>`,
  packet: (m) => `${box(-25, -18, 50, 36, '#fff3a6', 5)}<path d="M-25 -17l25 13 25-13" fill="none" stroke="#182033" stroke-width="2"/>${face(3, m)}`,
  admin: (m) => person('#4a3426', '#2f80ed') + face(-6, m),
  attacker: (m) => person('#3a3a48', '#3a3a48', '<path d="M-22 -10h44" stroke="#3a3a48" stroke-width="10"/><circle cx="-8" cy="-9" r="3.5" fill="#fff"/><circle cx="8" cy="-9" r="3.5" fill="#fff"/>') + face(-9, m),
  guard: (m) => person('#24406e', '#eb5757', '<path d="M-22 -20q22 -20 44 0z" fill="#24406e" stroke="#182033" stroke-width="2"/>') + face(-6, m),
  dns: (m) => `${box(-24, -27, 48, 54, '#7fe3e0')}<text y="-12" text-anchor="middle" font-size="13" font-weight="700" fill="#182033">DNS</text>${face(3, m)}`,
  dhcp: (m) => `${box(-24, -27, 48, 54, '#ffb3d1')}<text y="-12" text-anchor="middle" font-size="12" font-weight="700" fill="#182033">DHCP</text>${face(3, m)}`,
  ap: (m) => `<path d="M-16 -18q16 -16 32 0M-9 -12q9 -9 18 0" stroke="#2f80ed" stroke-width="3" fill="none"/>${box(-27, -5, 54, 28, '#dbe7ff', 13)}${face(5, m)}`,
  cloud: (m) => `<path d="M-24 18a15 15 0 0 1 2-29a22 22 0 0 1 42-2a16 16 0 0 1 4 31z" fill="#eef4ff" stroke="#182033" stroke-width="2.4"/>${face(0, m)}`,
};
export const art = (kind, mood = '') => (ART[kind] || ART.pc)(mood);
export const icon = (kind, mood, size = 72) => `<svg viewBox="-36 -36 72 72" width="${size}" height="${size}" aria-hidden="true">${art(kind, mood)}</svg>`;

export function manga(panels) {
  return h('div', { class: 'manga' }, panels.map((p, i) => h('figure', { class: `panel ${i % 2 ? 'r' : 'l'}` },
    h('div', { class: 'who', html: `${icon(p.who, p.mood)}<span>${p.mood || ''}</span>` }),
    h('div', {}, rich('blockquote', p.say), p.note ? rich('figcaption', p.note) : null))));
}

const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs = {}, html) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (html != null) e.innerHTML = html; return e; };

export function player(anim, { still = false } = {}) {
  let scene = 0, step = -1, playing = false, speed = 1, timer = 0, raf = 0;
  const pos = Object.fromEntries(anim.nodes.map((n) => [n.id, [n.x * 4, 30 + n.y * 2.8]]));
  const stage = svg('svg', { viewBox: '0 0 400 345', class: 'stage', role: 'img', 'aria-label': anim.title });
  const info = h('div', { class: 'info' }, '機器やパケットをタップすると説明が出ます');
  const say = h('p', { class: 'say', 'aria-live': 'polite' });
  const count = h('span', { class: 'count' });
  const playBtn = h('button', { class: 'btn primary', onclick: () => toggle() }, '▶ 再生');
  for (const [a, b] of anim.links || []) if (pos[a] && pos[b]) stage.append(svg('line', { x1: pos[a][0], y1: pos[a][1], x2: pos[b][0], y2: pos[b][1], class: 'wire' }));
  const tags = {};
  for (const n of anim.nodes) {
    const g = svg('g', { transform: `translate(${pos[n.id]})`, class: 'node', tabindex: 0 }, `${art(n.kind)}<text y="44" text-anchor="middle" class="nl"></text><text y="58" text-anchor="middle" class="nt"></text>`);
    g.querySelector('.nl').textContent = n.label;
    g.onclick = () => { info.textContent = `${n.label}：${n.info || ''}`; };
    tags[n.id] = g.querySelector('.nt');
    stage.append(g);
  }
  const layer = svg('g'); stage.append(layer);

  const steps = () => anim.scenes[scene].steps;
  function show() {
    cancelAnimationFrame(raf);
    const s = steps()[step];
    say.innerHTML = '';
    say.append(rich('span', s ? s.text : '「再生」か「次へ」で始めます'));
    count.textContent = `${Math.max(0, step + 1)} / ${steps().length}`;
    for (const k in tags) tags[k].textContent = '';
    for (let i = 0; i <= step; i++) for (const [k, v] of Object.entries(steps()[i].tags || {})) if (tags[k]) tags[k].textContent = v;
    layer.innerHTML = '';
    const moves = (s?.moves || []).filter((m) => pos[m.from] && pos[m.to]);
    const dots = moves.map((m) => {
      const g = svg('g', { class: 'pkt' }, '<rect x="-34" y="-13" width="68" height="26" rx="8"/><text text-anchor="middle" y="4"></text>');
      g.querySelector('rect').style.fill = m.fail ? '#eb5757' : m.color || '#2f80ed';
      g.querySelector('text').textContent = (m.fail ? '✕ ' : '') + (m.label || '');
      g.onclick = () => { info.textContent = `${m.label}：${m.from} → ${m.to}${m.fail ? '（届かない）' : ''}　${s.text}`; };
      layer.append(g);
      return g;
    });
    const t0 = performance.now(), dur = still ? 0 : 1100 / speed;
    const frame = (now) => {
      const t = dur ? Math.min(1, (now - t0) / dur) : 1;
      moves.forEach((m, i) => {
        const end = m.fail ? 0.6 : 0.82, k = (1 - (1 - t) ** 2) * end, [ax, ay] = pos[m.from], [bx, by] = pos[m.to];
        dots[i].setAttribute('transform', `translate(${ax + (bx - ax) * k},${ay + (by - ay) * k - 6 + (i % 3) * 4})`);
      });
      if (t < 1) raf = requestAnimationFrame(frame);
    };
    frame(t0);
  }
  const go = (n) => { step = Math.max(-1, Math.min(steps().length - 1, n)); show(); };
  function stop() { playing = false; clearTimeout(timer); playBtn.textContent = '▶ 再生'; }
  function tick() {
    if (!playing || !stage.isConnected) return stop();
    if (step >= steps().length - 1) return stop();
    go(step + 1);
    timer = setTimeout(tick, 2800 / speed);
  }
  function toggle() { if (playing) return stop(); if (step >= steps().length - 1) step = -1; playing = true; playBtn.textContent = '⏸ 一時停止'; tick(); }
  const scenes = h('div', { class: 'chips' }, anim.scenes.map((s, i) => h('button', { class: `chip${i ? '' : ' on'}`, onclick: (e) => { stop(); scene = i; step = -1; for (const c of scenes.children) c.classList.toggle('on', c === e.currentTarget); show(); } }, s.name)));
  const spd = h('select', { 'aria-label': '再生速度', onchange: (e) => { speed = Number(e.target.value); } }, [0.5, 1, 1.5, 2].map((v) => h('option', { value: v, selected: v === 1 }, `${v}倍`)));
  show();
  return h('div', { class: 'player' }, h('h3', {}, anim.title), scenes, h('div', { class: 'zoom' }, stage), say, info,
    h('div', { class: 'ctrl' }, h('button', { class: 'btn', onclick: () => { stop(); go(-1); }, 'aria-label': '最初から' }, '⏮'), h('button', { class: 'btn', onclick: () => { stop(); go(step - 1); }, 'aria-label': '前へ' }, '◀'), playBtn, h('button', { class: 'btn', onclick: () => { stop(); go(step + 1); }, 'aria-label': '次へ' }, '▶|'), spd, count));
}
