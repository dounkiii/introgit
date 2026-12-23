// 端末内保存（IndexedDB）とサーバー同期。記録は追記のみで、id で重複を防ぐ
let dbp;
const open = () => (dbp ||= new Promise((ok, ng) => {
  const r = indexedDB.open('ccna-academy', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('events', { keyPath: 'id' }); r.result.createObjectStore('kv'); };
  r.onsuccess = () => ok(r.result); r.onerror = () => ng(r.error);
}));
async function tx(store, mode, fn) {
  const db = await open();
  return new Promise((ok, ng) => { const t = db.transaction(store, mode); const out = fn(t.objectStore(store)); t.oncomplete = () => ok(out?.result); t.onerror = () => ng(t.error); t.onabort = () => ng(t.error); });
}
export const allEvents = () => tx('events', 'readonly', (s) => s.getAll());
export const putEvents = (list) => tx('events', 'readwrite', (s) => { for (const e of list) s.put(e); });
export const kvGet = (k) => tx('kv', 'readonly', (s) => s.get(k));
export const kvSet = (k, v) => tx('kv', 'readwrite', (s) => { s.put(v, k); });
export const uid = () => `${Date.now().toString(36)}-${[...crypto.getRandomValues(new Uint8Array(9))].map((b) => b.toString(36)).join('')}`;

export async function sync() {
  let got = 0;
  for (;;) {
    const events = (await allEvents()).filter((e) => !e.synced).slice(0, 2000);
    const since = (await kvGet('seq')) || 0;
    const res = await fetch(`${location.pathname.includes('/labs/') ? '../' : ''}api/sync`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ since, events: events.map(({ synced, ...e }) => e) }) });
    if (!res.ok) throw new Error(`sync ${res.status}`);
    const r = await res.json();
    if (r.reset) { await putEvents((await allEvents()).map((e) => ({ ...e, synced: 0 }))); await kvSet('seq', 0); continue; }
    await putEvents([...events.map((e) => ({ ...e, synced: 1 })), ...r.events.map((e) => ({ ...e, synced: 1 }))]);
    await kvSet('seq', r.seq);
    got += r.events.length;
    if (!r.more && events.length < 2000) return got;
  }
}
