// Homes, jobs and food: what people need, and what happens when they do not get it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim, DT } from '../src/sim.js';
import { NEEDS } from '../src/data.js';
import { LESSONS } from '../src/lessons.js';
const run = (s, secs) => { for (let i = 0; i < secs / DT && !s.over; i++) s.tick(); };
const calm = () => { const s = new Sim(5, 2); s.res.gold = s.res.timber = 5000; s.res.food = 5000; return s; }, felt = (s, t) => s.moraleWhy.find(w => t.test(w[0]))?.[1] ?? 0;
const put = (s, t, x, z) => { const p = s.nearestSpot(t, x, z); assert.ok(p, t); const r = s.place(t, p.x, p.z); assert.ok(r.ok, r.reason); return r.b; };
test('people without a bed cost morale, and a shack fixes it', () => {
  const s = calm(); run(s, 5); while (s.homeless < 4) s.addVillager(4, 12); run(s, 1); assert.equal(felt(s, /outside/), -4 * NEEDS.home); const m = s.morale; run(s, 20); assert.ok(s.morale < m, 'morale falls');
  put(s, 'shack', 16, 9); run(s, 25); assert.equal(s.homeless, 0); assert.equal(felt(s, /outside/), 0);
});
test('a few spare hands are fine, but too many out of work are not, and work fixes it', () => {
  const s = calm(); for (const b of s.buildings) s.setWorkers(b, 0); assert.ok(s.idle > 8); run(s, NEEDS.idleAfter - 10); assert.equal(felt(s, /work/), 0); run(s, 15); assert.ok(s.jobless > 8); assert.ok(felt(s, /work/) < 0);
  for (const b of s.buildings) s.setWorkers(b, 4); put(s, 'banana', 24, 22); put(s, 'lumber', 8, -6); put(s, 'lumber', -8, 2); run(s, 40); assert.ok(s.jobless <= NEEDS.spare, `${s.jobless}`); assert.equal(felt(s, /work/), 0);
});
test('nothing but fish wears thin; bananas are shared out and cheer people up', () => {
  const s = calm(); run(s, NEEDS.plainAfter - 5); assert.equal(felt(s, /fish/), 0); run(s, 100); assert.ok(felt(s, /fish/) <= -3);
  const g = put(s, 'banana', 24, 22); run(s, 30); s.res.fruit += 500; const f = s.res.food; run(s, 90); assert.equal(felt(s, /fish/), 0); assert.equal(felt(s, /meals/), NEEDS.variety); assert.ok(g.made > 0); assert.ok(s.res.food > f - 90); assert.match(s.canPlace('banana', -28, -34).reason || '', /\w/);
});
test('bananas alone keep people alive, and both run out before anyone starves', () => {
  const s = new Sim(3); s.res.food = 0; s.res.fruit = 20; run(s, 30); assert.equal(s.starving, 0); assert.ok(s.res.fruit < 20 && s.res.food >= 0); s.res.fruit = s.res.food = 0; run(s, 5); assert.ok(s.starving > 0); assert.ok(s.res.fruit >= 0);
});
test('people come for open jobs and camp, but only a few', () => {
  const s = calm(); for (const [x, z] of [[24, 22], [8, -6], [-8, 2], [20, 12], [16, -6], [0, -6]]) put(s, 'lumber', x, z); s.morale = 60; run(s, 240); assert.ok(s.openJobs > 0, `open ${s.openJobs}`); assert.equal(s.homeless, NEEDS.campers);
});
test('nobody complains about beds or work in the middle of a battle', () => {
  const s = calm(); for (let i = 0; i < 10; i++) s.addVillager(4, 12); s.phase = 'siege'; s.updateMoods(); assert.equal(felt(s, /outside|work/), 0); s.phase = 'town'; s.updateMoods(); assert.ok(felt(s, /outside/) < 0);
});
test('older saves without bananas still open', () => {
  const s = calm(); run(s, 5); const d = s.save(); delete d.res.fruit; delete d.selling.fruit; delete d.plain; const b = Sim.load(d); run(b, 20); assert.ok(Number.isFinite(b.morale) && Number.isFinite(b.res.food) && b.res.fruit >= 0); assert.equal(b.selling.fruit, false);
  const l = LESSONS.find(l => l.id === 'grove'); assert.ok(b.nearestSpot('banana', l.at.x, l.at.z)); b.res.fruit = 200; b.setSelling('fruit', true); const g = b.res.gold; run(b, 30); assert.ok(b.res.gold > g);
});
