import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim, DT } from '../src/sim.js';
import { TIMBER_DEAL } from '../src/data.js';
import { LESSONS, LESSONS2 } from '../src/lessons.js';
import { play, play2 } from './bot.mjs';
import { VEINS } from '../src/terrain.js';
import { FLANKS } from '../src/sim.js';
const run = (s, secs) => { for (let i = 0; i < secs / DT && !s.over; i++) s.tick(); };
const rich = () => { const s = new Sim(5); s.res.gold = s.res.timber = 5000; s.res.food = 900; return s; };
const siege = (s, choice = 'tax') => { s.phase = 'offer'; s.choose(choice); s.timer = 1; run(s, 2); };

test('every spot Barnaby points at has somewhere to build', () => { const s = rich(); for (const l of LESSONS) if (l.at) { const p = s.nearestSpot(l.tool, l.at.x, l.at.z); assert.ok(p && Math.hypot(p.x - l.at.x, p.z - l.at.z) < 10, l.id); } });
test('placement rules', () => {
  const s = rich(); assert.equal(s.canPlace('fishing', 10, 5).ok, false); assert.equal(s.canPlace('plantation', 5, 8).ok, false); assert.equal(s.canPlace('shack', 25, -14).ok, false); assert.equal(s.canPlace('shack', 85, 60).ok, false);
  s.res.gold = 0; assert.equal(s.place('shack', 10, 10).reason, 'Not enough gold'); assert.equal(s.res.timber, 5000);
});
test('a gate replaces wall, lets villagers through, and stops them when closed off', () => {
  const s = rich(), ring = []; for (let x = -7; x <= 13; x += 2) ring.push([x, 23], [x, 5]); for (let z = 7; z <= 21; z += 2) ring.push([-7, z], [13, z]); for (const [x, z] of ring) s.place('wall', x, z);
  const f = () => s.fieldTo(s.dock)[(Math.floor((13 + 76) / 2)) * 96 + Math.floor((3 + 96) / 2)]; assert.equal(f(), Infinity); assert.ok(s.place('gate', 3, 23).ok); assert.ok(f() < 60);
});
test('rum chain: sugar becomes rum, selling makes gold, pouring lifts morale', () => {
  const mk = p => { const s = rich(); for (const [t, x, z] of [['fishing', -13, 31], ['plantation', -43, 11], ['distillery', -13, 17], ['tavern', 9, 7]]) { const q = s.nearestSpot(t, x, z); assert.ok(s.place(t, q.x, q.z).ok, t); } s.setPolicy(p); const g = s.res.gold; run(s, 240); return { s, g }; };
  const a = mk('sell'), b = mk('pour'); assert.ok(a.s.rumMade > 10); assert.ok(a.s.res.gold > a.g + 100); assert.ok(b.s.morale > a.s.morale + 5); assert.ok(b.s.factions.dockers > a.s.factions.dockers + 20); assert.ok(b.s.factions.merchants < a.s.factions.merchants - 15); assert.ok(b.s.res.gold < a.s.res.gold);
});
test('starving ends in the rowboat', () => { const s = rich(); s.res.food = 0; run(s, 700); assert.equal(s.phase, 'lost'); assert.match(s.result.text, /rowboat/); });
test('workers can be reassigned', () => { const s = rich(), q = s.nearestSpot('fishing', -13, 31), b = s.place('fishing', q.x, q.z).b; run(s, 20); assert.equal(s.workersOf(b), 3); s.setWorkers(b, 1); assert.equal(s.workersOf(b), 1); run(s, 5); assert.equal(s.workersOf(b), 1); });
test('squads climb walls and drop when the wall falls', () => {
  const s = rich(); for (let x = -5; x <= 9; x += 2) s.place('wall', x, 21); run(s, 6); const q = s.spawnSquad('musketeer', { x: 0, z: 12, d: 4 }); s.orderMove(q, 1, 21); run(s, 25);
  assert.ok(q.units.every(u => u.y > 5), 'on top'); for (const b of s.buildings.filter(b => b.type === 'wall')) s.damage(b, 9999); run(s, 4); assert.ok(q.units.every(u => u.y < 5), 'back down');
});
test('fallback, rout and rally', () => { const s = rich(), q = s.spawnSquad('cutlass', { x: 0, z: 14, d: 4 }); s.setFallback(q, 12, 2); s.fallBack(q); run(s, 15); assert.ok(Math.hypot(q.cx - 12, q.cz - 2) < 4); q.morale = 10; run(s, .3); assert.ok(q.routed); assert.equal(s.orderMove(q, 0, 0), false); run(s, 20); assert.ok(!q.routed); });
test('militia come from the village and go home again', () => { const s = rich(), n = s.villagers.length; assert.equal(s.raiseMilitia(), ''); assert.equal(s.villagers.length, n - 6); s.disband(s.squads[0]); assert.equal(s.villagers.length, n); assert.equal(s.units.length, 0); });
test('a west watchtower gives warning before the landing; without one you find out late', () => {
  const seen = tower => { const s = rich(); const p = s.nearestSpot('plantation', -43, 11); s.place('plantation', p.x, p.z); if (tower) { const t = s.nearestSpot('watchtower', -52, 20); s.place('watchtower', t.x, t.z); } run(s, 20); s.buildings[0].hp = 1e6; siege(s, 'pass'); for (let i = 0; i < 2400 && !s.westSpotted && !s.over; i++) s.tick(); return s; };
  const a = seen(true), b = seen(false); assert.equal(a.westEarly, true); assert.ok(!a.units.some(u => u.grp === 'west')); assert.equal(b.westEarly, false); assert.ok(b.siegeT > a.siegeT + 15);
});
test('the bell reaches the west only through a watchtower', () => { const s = rich(), v = s.villagers[0]; v.x = -44; v.z = 10; s.bell = true; assert.equal(s.hearsBell(v), false); const t = s.nearestSpot('watchtower', -52, 20); s.place('watchtower', t.x, t.z); run(s, 20); v.x = -44; v.z = 10; assert.equal(s.hearsBell(v), true); });
test('building on top of people moves them out instead of trapping them', () => { const s = rich(), v = s.villagers[0]; v.x = 9; v.z = 9; const q = s.spawnSquad('cutlass', { x: 9, z: 5, d: 2 }); for (const u of q.units) { u.x = 9; u.z = 9; } assert.ok(s.place('cannon', 9, 9).ok); const f = s.fieldTo(s.dock); for (const p of [v, ...q.units]) { assert.ok(s.rectDist(p, s.buildings.at(-1)) > 0); } assert.equal(s.orderMove(q, -5, 14), true); run(s, 25); assert.ok(Math.hypot(q.cx + 5, q.cz - 14) < 4); });
test('ships match the choice', () => { for (const [c, n] of [['raid', 3], ['tax', 2], ['pass', 1]]) { const s = rich(); siege(s, c); assert.equal(s.ships.length, n); } });
for (const [skill, choice, won] of [['idle', 'pass', false], ['idle', 'raid', false], ['novice', 'pass', true], ['novice', 'raid', false], ['good', 'tax', true], ['good', 'raid', true]])
  test(`${skill} player, ${choice}: ${won ? 'wins' : 'loses'}`, () => { const r = play({ skill, choice, seed: 77 }); assert.equal(r.won, won, r.summary); const s = r.sim; for (const u of [...s.units, ...s.villagers]) assert.ok(Number.isFinite(u.x + u.y + u.z)); assert.ok(Object.values(s.res).every(v => v >= 0 && Number.isFinite(v))); });
test('every choice pleases someone and angers someone', () => {
  const mood = c => { const s = rich(); siege(s, c); s.phase = 'x'; run(s, 60); return s.factions; }, raid = mood('raid'), pass = mood('pass');
  assert.ok(raid.smugglers > 72 && raid.faithful < 45 && raid.merchants < raid.smugglers); assert.ok(pass.faithful > 72 && pass.smugglers < 45);
});
test('morale is the weighted average of the factions', () => { const s = rich(); run(s, 60); const F = s.factions; assert.ok(Math.abs(s.morale - (F.dockers * .4 + F.smugglers * .2 + F.faithful * .2 + F.merchants * .2)) < .01); });
test('each barracks holds three squads, two barracks at most', () => {
  const s = rich(); assert.equal(s.hire('cutlass'), 'Build a barracks first'); const add = () => { const q = s.nearestSpot('barracks', 28, 17); assert.ok(s.place('barracks', q.x, q.z).ok); run(s, 20); };
  add(); assert.equal(s.regulars, 2); assert.equal(s.hire('cutlass'), ''); assert.match(s.hire('cutlass'), /second one/); add(); assert.equal(s.regulars, 3); for (let i = 0; i < 3; i++) assert.equal(s.hire('musketeer'), ''); assert.match(s.hire('cutlass'), /full/); assert.equal(s.nearestSpot('barracks', 10, 10), null);
});
test('the countdown is one minute', () => { const s = rich(); s.phase = 'offer'; s.choose('tax'); assert.equal(s.timer, 60); });
test('spare lumber and fish sell, the reserve never does, and nothing sells when switched off or under attack', () => {
  const s = rich(); s.res.timber = 82; s.res.food = 500; s.villagers.length = 0; run(s, 30); assert.equal(s.res.timber, 82); const g = s.res.gold;
  s.setSelling('timber', true); run(s, 60); assert.equal(s.res.timber, 62); assert.ok(s.res.food > 480); assert.ok(s.res.gold >= g + 20);
  const t = rich(); siege(t, 'tax'); t.setSelling('timber', true); run(t, 15); assert.equal(t.res.timber, 5000);
});
test('the resource map tells the truth: green sites really out-produce red-ish ones, and bare red cannot be built on', () => {
  const made = (type, res, pick) => { const s = rich(), m = s.resourceMap(type), c = pick(m.v), x = -96 + (c % 96 + .5) * 2, z = -76 + (Math.floor(c / 96) + .5) * 2; if (res !== 'food') s.res.food = 5000; const r = s.place(type, x, z); assert.ok(r.ok, r.reason); s.res[res] = 0; run(s, 260); const got = s.res[res]; return got; };
  const best = v => v.indexOf(Math.max(...v)), worst = v => { let b = -1; v.forEach((q, i) => { if (q >= 0 && (b < 0 || q < v[b])) b = i; }); return b; };
  for (const [t, r] of [['lumber', 'timber'], ['plantation', 'sugar']]) { const a = made(t, r, best), b = made(t, r, worst); assert.ok(a > b * 1.25, `${t} ${a} vs ${b}`); }
  const s = rich(), m = s.resourceMap('fishing'); let bad = 0; m.v.forEach((q, c) => { if (q < 0 && s.canPlace('fishing', -96 + (c % 96 + .5) * 2, -76 + (Math.floor(c / 96) + .5) * 2, 0, true).ok) bad++; }); assert.equal(bad, 0);
});
test('the output estimate matches what workers deliver', () => { const s = rich(), p = s.goodSpot('lumber', 5, -3); s.res.food = 5000; s.place('lumber', p.x, p.z); run(s, 60); const t0 = s.res.timber; run(s, 240); const real = (s.res.timber - t0) / 4, est = s.output('lumber', p.x, p.z); assert.ok(Math.abs(real - est) / est < .3, `real ${real} estimate ${est}`); });
test('selling by hand: exact amounts, never below zero, not during an attack', () => {
  const s = rich(); s.res.food = 25; const g = s.res.gold; assert.equal(s.sellNow('food'), ''); assert.equal(s.sellNow('food'), ''); assert.equal(s.res.food, 5); assert.equal(s.res.gold, g + 24); assert.equal(s.sellNow('food'), 'Not enough to sell'); assert.equal(s.res.food, 5);
  s.res.food = 500; siege(s, 'tax'); assert.match(s.sellNow('food'), /attack/); assert.ok(s.batch('timber').gold < TIMBER_DEAL.gold);
});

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
