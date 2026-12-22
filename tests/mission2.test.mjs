import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim, DT, FLANKS } from '../src/sim.js';
import { VEINS } from '../src/terrain.js';
import { LESSONS2 } from '../src/lessons.js';
import { play, play2 } from './bot.mjs';
const run = (s, secs) => { for (let i = 0; i < secs / DT && !s.over; i++) s.tick(); };
const siege = (s, choice = 'tax') => { s.phase = 'offer'; s.choose(choice); s.timer = 1; run(s, 2); };

// ---- Mission 2 ----
const two = () => { const s = new Sim(5, 2); s.res.gold = s.res.timber = 5000; s.res.food = 900; return s; };
const raidNow = (s, n) => { s.raid = n; s.mined = 5000; const p = s.nearestSpot('goldmine', 12, -34); s.place('goldmine', p.x, p.z); run(s, 25); s.timer = 1; run(s, 2); assert.equal(s.phase, 'siege'); };
test('gold mines only go on veins, and the north vein is the richest', () => {
  const s = two(), rate = VEINS.map(([x, z]) => { const p = s.nearestSpot('goldmine', x, z); assert.ok(p && Math.hypot(p.x - x, p.z - z) < 9, `${x},${z}`); return s.output('goldmine', p.x, p.z); });
  assert.ok(rate[0] > rate[1] && rate[0] > rate[2], rate.join()); assert.match(s.canPlace('goldmine', 10, 18).reason, /gold|already/); for (const l of LESSONS2) if (l.at) assert.ok(s.nearestSpot(l.tool, l.at.x, l.at.z));
});
test('a mine delivers what the map promised', () => { const s = two(), p = s.nearestSpot('goldmine', 12, -34); s.raid = 2; s.res.food = 5000; s.place('goldmine', p.x, p.z); run(s, 70); const m = s.mined; run(s, 240); const real = (s.mined - m) / 4, est = s.output('goldmine', p.x, p.z); assert.ok(Math.abs(real - est) / est < .3, `real ${real} estimate ${est}`); });
test('attacks match the plan: night raid in the north only, then both beaches', () => {
  const a = two(); raidNow(a, 0); assert.ok(a.night); run(a, 3); assert.deepEqual(a.ships.map(q => q.grp), ['north']); const b = two(); raidNow(b, 2); assert.ok(!b.night); run(b, 42); assert.equal(b.ships.filter(q => q.grp === 'north').length, 2); assert.equal(b.ships.filter(q => q.grp === 'dock').length, 2);
});
test('the bell and the early warning reach the north only through a watchtower', () => {
  const s = two(), v = s.villagers[0]; v.x = 12; v.z = -34; s.bell = true; assert.equal(s.hearsBell(v), false); assert.equal(s.westTower(), false); const t = s.nearestSpot('watchtower', 4, -30); s.place('watchtower', t.x, t.z); run(s, 20); v.x = 12; v.z = -34; assert.ok(s.hearsBell(v)); assert.ok(s.westTower()); assert.ok(Math.abs(FLANKS.north.at.x - 12) < 2);
});
test('a saved game continues exactly as if it had never stopped, even mid-battle', () => {
  for (const mk of [() => { const s = new Sim(9); run(s, 40); return s; }, () => { const s = two(); raidNow(s, 1); run(s, 70); assert.ok(s.units.some(u => u.side === 'e')); return s; }]) {
    const a = mk(), b = Sim.load(a.save()), sum = s => JSON.stringify([s.time, s.rs, s.res, s.mined, s.phase, s.units.map(u => [u.id, u.x, u.z, u.hp]), s.villagers.map(v => [v.x, v.z, v.state]), s.buildings.map(q => [q.id, q.hp])]);
    assert.equal(sum(a), sum(b)); run(a, 60); run(b, 60); assert.equal(sum(a), sum(b)); assert.ok(b.villagers.every(v => !v.job || b.buildings.includes(v.job)));
  }
});
for (const [skill, won] of [['idle', false], ['novice', false], ['good', true]]) test(`mission 2, ${skill} player: ${won ? 'wins' : 'loses'}`, () => { const r = play2({ skill, seed: 77 }); assert.equal(r.won, won, r.summary); for (const u of [...r.sim.units, ...r.sim.villagers]) assert.ok(Number.isFinite(u.x + u.y + u.z)); });

// ---- levels and lifetime earnings ----
test('higher levels mean bigger, tougher attacks and dearer towers; the first level is unchanged', () => {
  const at = level => { const s = new Sim(5, 1, level); s.res.gold = s.res.timber = 5000; siege(s, 'raid'); const u = s.addUnit('marine', 'e', 0, 10); const q = s.nearestSpot('cannon', 12, 14); assert.ok(s.place('cannon', q.x, q.z).ok); return [s.ships.length, s.ships[0].crew, s.ships[0].hp, u.hp, s.cost('cannon').gold]; }, [a, b, c] = [0, 1, 2].map(at);
  assert.deepEqual(a.slice(0, 4), [3, 16, 620, 66]); assert.ok(b[0] === 3 && c[0] === 4 && b[1] > a[1] && c[1] > b[1] && b[2] > a[2] && c[3] > b[3]); assert.ok(b[4] > a[4] && c[4] > b[4]);
});
test('from Captain up, Spain attacks even if no gold is dug, and the fleet returns until the vault is full', () => {
  const calm = new Sim(5, 2, 0); calm.res.food = 5000; run(calm, 600); assert.equal(calm.phase, 'town'); assert.equal(calm.patience, null);
  const s = new Sim(5, 2, 1); s.res.food = 5000; run(s, 455); assert.equal(s.phase, 'prep'); s.raid = 2; s.mined = 500; s.repelled(); assert.equal(s.raid, 2); assert.equal(s.phase, 'town'); assert.ok(s.patience > 300);
});
test('buildings remember everything they ever delivered', () => {
  const s = two(); s.raid = 2; s.res.food = 5000; const p = s.nearestSpot('goldmine', 12, -34), b = s.place('goldmine', p.x, p.z).b; run(s, 200); assert.ok(b.made > 100); assert.equal(b.made, s.mined); const f = s.buildings.find(q => q.type === 'fishing'); assert.ok(f.made > 0 && f.made % 4 === 0); assert.equal(Sim.load(s.save()).buildings.find(q => q.id === b.id).made, b.made);
});

// ---- the island carries over ----
const won1 = play({ skill: 'ready', choice: 'tax', seed: 11 });
test('the Mission 1 town opens Mission 2 exactly as it was left, with a clean slate for the new mission', () => {
  assert.ok(won1.won); const a = won1.sim, b = Sim.carry(a.save(), 1), spots = s => JSON.stringify(s.buildings.map(q => [q.id, q.type, q.x, q.z, q.hp, q.made]));
  assert.equal(spots(b), spots(a)); assert.equal(b.villagers.length, a.villagers.length); assert.ok(b.res.gold >= a.res.gold);
  assert.deepEqual([b.mission, b.level, b.phase, b.raid, b.mined, b.over, b.kills, b.ships.length], [2, 1, 'town', 0, 0, false, 0, 0]);
  assert.ok(b.units.every(u => u.side === 'p' && u.hp === u.max)); assert.ok(b.squads.length >= 2 && b.squads.every(q => q.type !== 'militia' && q.units.length === 8));
  assert.ok(a.over, 'the kept copy is untouched'); run(b, 30); assert.ok(b.villagers.every(v => !v.job || b.buildings.includes(v.job)));
});
test('Spain sends more against a stronger town, up to a limit', () => {
  const small = new Sim(3), weak = Sim.carry(small.save()), strong = Sim.carry(won1.sim.save()), rich = Sim.load(won1.sim.save()); rich.res.gold = 90000; const most = Sim.carry(rich.save());
  assert.ok(weak.grow < 1.02); assert.ok(strong.grow > 1.2 && strong.wave.flankCrew > weak.wave.flankCrew); assert.ok(Math.abs(most.grow - 1.9) < 1e-9); assert.ok(weak.squads.length >= 2);
  most.raid = 2; strong.raid = 2; assert.equal(most.wave.ships, strong.wave.ships + 1);
});
test('a carried-over town can be won with, and a carried game saves and loads the same', () => {
  const r = play2({ skill: 'good', seed: 11, from: won1.sim.save() }); assert.ok(r.won, r.summary);
  const a = Sim.carry(won1.sim.save()); run(a, 20); const b = Sim.load(a.save()), sum = s => JSON.stringify([s.t0, s.grow, s.carried, s.rs, s.res, s.units.map(u => [u.x, u.z, u.hp])]); run(a, 60); run(b, 60); assert.equal(sum(a), sum(b));
});
