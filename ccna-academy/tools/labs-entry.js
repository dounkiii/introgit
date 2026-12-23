// CLI演習ページ。pontis-labs（MITライセンス）のシミュレーターとラボを、日本語訳を重ねて表示する
import { LABS } from '../vendor/pontis-labs/src/labs/index.js';
import { store } from '../vendor/pontis-labs/src/ui/store.js';
import { LabView } from '../vendor/pontis-labs/src/ui/labview.js';
import { renderLabs } from '../vendor/pontis-labs/src/ui/labslist.js';
import ja from '../public/content/ja/labs.json';
import * as db from '../public/js/db.js';

for (const lab of LABS) {
  const t = ja[lab.id];
  if (!t) continue;
  lab.mega = lab.topic === 'Mega lab';
  lab.challenge = lab.level === 'Challenge';
  for (const k of ['title', 'summary', 'topic', 'level', 'intro']) if (t[k]) lab[k] = t[k];
  lab.tasks.forEach((task, i) => { if (t.tasks?.[i]?.text) task.text = t.tasks[i].text; if (t.tasks?.[i]?.hint) task.hint = t.tasks[i].hint; });
}

// ラボの達成は学習記録に入れて、他の端末と同期する
async function syncDone() {
  try {
    const events = await db.allEvents();
    const known = new Set(events.filter((e) => e.type === 'lab').map((e) => e.data.id));
    const P = store.data.progress;
    const fresh = Object.entries(P.labs).filter(([id, v]) => v.completed && !known.has(id)).map(([id]) => ({ id: `lab-${id}`, ts: Date.now(), device: localStorage.getItem('device') || 'lab', type: 'lab', data: { id }, synced: 0 }));
    if (fresh.length) await db.putEvents(fresh);
    if (!location.hostname.endsWith('.github.io')) await db.sync();
    for (const e of await db.allEvents()) if (e.type === 'lab') (P.labs[e.data.id] ||= { done: [], answers: {}, t: 0 }).completed = true;
  } catch { /* オフライン時は次の機会に送る */ }
}

const view = document.getElementById('view');
let lab = null, timer;
function route() {
  const r = location.hash.slice(1);
  lab?.destroy(); lab = null;
  const wide = r.startsWith('lab-');
  view.classList.toggle('wide', wide);
  document.body.classList.toggle('app', wide);
  window.scrollTo(0, 0);
  if (wide) { lab = new LabView(LABS.find((l) => l.id === r.slice(4)) || LABS[0], { labs: LABS }); lab.mount(view); } else renderLabs(view, LABS, r.slice(5) || 'all');
}
document.documentElement.dataset.theme = 'light';
store.loadLocal();
store.onChange(() => { clearTimeout(timer); timer = setTimeout(syncDone, 1500); });
window.addEventListener('hashchange', route);
syncDone().finally(route);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js');
