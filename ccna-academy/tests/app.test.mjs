import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import zlib from 'node:zlib';
import { createApp } from '../server/server.mjs';
import { noteToCards } from '../server/apkg.mjs';
import { parseLiteral, convertVardanyan, convertLorenKociko } from '../tools/fetch-banks.mjs';
import * as L from '../public/js/logic.js';
import { OBJECTIVES } from '../public/content/blueprint.js';

test('サブネット計算', () => {
  const i = L.subnetInfo('172.16.45.130', 26);
  assert.equal(i.network, '172.16.45.128'); assert.equal(i.broadcast, '172.16.45.191'); assert.equal(i.hosts, 62); assert.equal(i.wildcard, '0.0.0.63');
  assert.equal(L.prefixForHosts(30), 27); assert.equal(L.prefixForHosts(31), 26); assert.equal(L.prefixForHosts(2), 30);
  for (let s = 0; s < 500; s++) { const rnd = L.seeded(s); for (const k of Object.keys(L.SUBNET_KINDS)) { const p = L.subnetProblem(k, rnd); assert.ok(L.sameAnswer(p.a, p.a) && !/NaN|undefined/.test(p.q + p.a + p.why), `${k} ${s}`); } }
});

test('採点', () => {
  assert.ok(L.grade({ type: 'multi', options: ['a', 'b', 'c'], answer: [0, 2] }, [2, 0]));
  assert.ok(!L.grade({ type: 'multi', options: ['a', 'b', 'c'], answer: [0, 2] }, [0]));
  assert.ok(L.grade({ type: 'match', options: ['x', 'y', 'x'], answer: [0, 1, 2] }, [2, 1, 0]));
  assert.ok(!L.grade({ type: 'order', options: ['a', 'b'], answer: [0, 1] }, [1, 0]));
});

test('学習記録: 順序に依存せず、間違えた問題は翌日に復習', () => {
  const t = Date.parse('2026-12-24T12:00:00');
  const ev = [{ id: 'a', ts: t, type: 'answer', data: { qid: 'q', ok: false } }, { id: 'b', ts: t + 1, type: 'card', data: { cid: 'c', grade: 2 } }, { id: 'c', ts: t + 2, type: 'setting', data: { key: 'theme', value: 'dark' } }];
  assert.deepEqual(L.derive(ev), L.derive([...ev].reverse()));
  const s = L.derive(ev);
  assert.ok(s.q.q.due > t && s.q.q.due <= t + L.DAY);
  assert.equal(s.settings.theme, 'dark');
  assert.equal(L.streakDays(s.days, t), 1);
});

test('計画は遅れても残り日数に割り直す', () => {
  const lessons = Array.from({ length: 40 }, (_, i) => ({ id: `l${i}`, day: i }));
  const early = L.plan(lessons, L.derive([]), '2027-01-24', Date.parse('2026-12-24T09:00'));
  const late = L.plan(lessons, L.derive([]), '2027-01-24', Date.parse('2027-01-10T09:00'));
  assert.ok(late.lessons.length > early.lessons.length);
  assert.equal(L.plan(lessons, L.derive([]), '2027-01-24', Date.parse('2027-01-21T09:00')).phase, '本番対策');
});

test('取り込み: CSV・Markdown・Anki穴埋め', () => {
  const csv = L.importQuestions('a.csv', 'q,option1,option2,answer\n"x, y?",A1,A2,B\n', 'i');
  assert.deepEqual(csv.questions[0].answer, [1]);
  const md = L.importQuestions('a.md', '## Q?\n- [ ] a\n- [x] b\n説明\n', 'i');
  assert.deepEqual(md.questions[0].answer, [1]); assert.equal(md.questions[0].explanation, '説明');
  const c = noteToCards('g', 'ARPは{{c1::MACアドレス}}を調べる\x1f');
  assert.equal(c[0].q, 'ARPは[…]を調べる'); assert.equal(c[0].a, 'MACアドレス');
});

test('外部問題集の読み取りはコードを実行せず、正解の位置を保つ', async () => {
  assert.throws(() => parseLiteral('[process.exit(1)]', 0));
  const v = convertVardanyan('const questions = [{id:1,question:"Q",options:{A:"a",B:"b"},correctAnswer:["B"],category:"IP Services"},];');
  assert.deepEqual([v.out[0].answer, v.out[0].d], [[1], 4]);
  const k = await convertLorenKociko('const m1c1 = [{"question":"Q","answers":["1.  a","2.  b"],"correct":[0],"uid":1,"img":false}];', async () => null);
  assert.deepEqual([k.out[0].answer, k.out[0].options], [[0], ['a', 'b']]);
});

test('参考書は全試験項目を網羅し、形式が正しい', async () => {
  const all = [];
  for (const f of ['basics', 'switching-routing', 'services-security-automation']) all.push(...(await import(`../public/content/lessons/${f}.js`)).default);
  assert.equal(new Set(all.map((l) => l.id)).size, all.length);
  for (const o of OBJECTIVES) assert.ok(all.some((l) => l.obj.includes(o.id)), `項目 ${o.id} の参考書がない`);
  for (const l of all) {
    for (const k of ['why', 'analogy', 'summary', 'manga', 'anim', 'detail', 'exam', 'pitfalls', 'work', 'cards']) assert.ok(l[k], `${l.id}.${k}`);
    const ids = new Set(l.anim.nodes.map((n) => n.id));
    for (const s of l.anim.scenes) for (const st of s.steps) for (const m of st.moves || []) assert.ok(ids.has(m.from) && ids.has(m.to), `${l.id}: ${m.from}->${m.to}`);
  }
});

test('同期は重複せず、再起動後も残る。外部ホストは拒否', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ccna-'));
  const start = async () => { const app = createApp({ dataDir: dir }); await app.ready; await new Promise((r) => app.server.listen(0, '127.0.0.1', r)); return { app, url: `http://127.0.0.1:${app.server.address().port}` }; };
  const post = (url, body) => fetch(`${url}/api/sync`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json());
  let s = await start();
  const e = { id: 'e1', ts: 1, type: 'answer', data: {} };
  await post(s.url, { events: [e, e] });
  assert.equal((await post(s.url, { events: [e] })).events.length, 1);
  await s.app.backup();
  await s.app.close();
  s = await start();
  assert.equal((await post(s.url, {})).events.length, 1);
  assert.equal((await post(s.url, { since: 99 })).reset, true);
  const { request } = await import('node:http');
  const status = await new Promise((r) => request(`${s.url}/api/health`, { headers: { host: 'evil.example' } }, (res) => { res.resume(); r(res.statusCode); }).end());
  assert.equal(status, 403);
  assert.equal((await fetch(`${s.url}/..%2f..%2fpackage.json`)).status, 404); // public の外は読めない
  await s.app.close();
  await rm(dir, { recursive: true, force: true });
});
