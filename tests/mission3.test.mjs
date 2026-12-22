import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim, DT } from '../src/sim.js';
import { RAT, FACTIONS, WAVES3 } from '../src/data.js';
import { CLUES, accuse, canAccuse, collect, chase, tally } from '../src/rat.js';
import { play3 } from './bot.mjs';
const run = (s, secs, until) => { for (let i = 0; i < secs / DT && !s.over; i++) { s.tick(); if (until?.()) return true; } return false; };
const notes = (s, n = 3) => { for (let i = 0; i < n; i++) s.notes.push({ i: s.bag[i % 3], sure: true }); };
const away = s => { for (const u of s.units) { u.x = 60; u.z = 40; } for (const q of s.squads) { s.orderMove(q, 34, 20); } s.buildings = s.buildings.filter(b => b.type !== 'watchtower'); };

test('the traitor differs between games, and honest clues always point at them alone', () => {
  const who = new Set(); for (let i = 1; i < 40; i++) { const s = new Sim(i, 3); who.add(s.traitor); assert.equal(s.bag.length, 3); assert.ok(s.bag.every(c => CLUES[c].fits.includes(s.traitor))); notes(s); const T = tally(s); for (const k in FACTIONS) assert.ok(k === s.traitor ? T[k] === 3 : T[k] === 1); } assert.equal(who.size, 4);
});
test('the rat walks out, does damage and leaves a clue to pick up', () => {
  const s = new Sim(5, 3); for (const q of s.squads) q.units.forEach(u => u.hp = 0); let hit = null; s.drain(); assert.ok(run(s, 190, () => { hit = s.drain().find(e => e.type === 'sabotage') || hit; return hit; })); assert.ok(hit.text); assert.equal(s.strikes, 1); assert.equal(s.clues.length, 1); assert.ok(collect(s, s.clues[0].id)); assert.equal(s.notes.length, 1); assert.equal(s.clues.length, 0); assert.ok(!collect(s, 999));
});
test('on Deckhand no clue is ever false; on higher levels some are, but never one dropped while running', () => {
  for (const level of [0, 2]) { let lies = 0, n = 0; for (let i = 1; i < 5; i++) { const r = play3({ seed: i * 9, level, skill: 'novice', limit: 420 }).sim; for (const c of r.notes) if (c.sure) assert.ok(CLUES[c.i].fits.includes(r.traitor)); for (const c of r.clues) { n++; if (!CLUES[c.i].fits.includes(r.traitor)) lies++; } } if (!level) assert.equal(lies, 0); }
  assert.equal(RAT.lies[0], 0); assert.ok(RAT.lies[2] > RAT.lies[1]);
});
test('a squad sent after the rat catches up', () => {
  let won = 0; for (const seed of [3, 4, 5, 6, 7, 8]) { const s = new Sim(seed, 3); run(s, 120, () => s.rat); assert.ok(s.rat); assert.ok(chase(s)); if (run(s, 60, () => s.foiled || !s.rat) && s.foiled) { won++; assert.equal(s.notes.length, 1); assert.ok(s.notes[0].sure); } } assert.ok(won >= 3, `caught ${won} of 6`);
});
test('accusing: needs clues, a wrong guess costs dearly, the right one sets the trap', () => {
  const s = new Sim(9, 3); assert.match(canAccuse(s), /clues/); assert.ok(accuse(s, s.traitor)); assert.ok(!s.caught); notes(s); run(s, 1);
  const bad = Object.keys(FACTIONS).find(k => k !== s.traitor), h = s.factions[bad], p = s.patience; assert.equal(accuse(s, bad), ''); assert.ok(s.factions[bad] < h - 25); assert.ok(p - s.patience > 55); assert.ok(accuse(s, s.traitor), 'must wait'); run(s, RAT.calm + 1); assert.equal(s.phase, 'town'); assert.ok(accuse(s, bad), 'not twice');
  assert.equal(accuse(s, s.traitor), ''); assert.equal(s.phase, 'offer'); const t = s.time; run(s, 5); assert.equal(s.time, t, 'the world waits'); s.setTrap('north'); assert.equal(s.phase, 'prep'); assert.equal(s.side, 'north'); assert.equal(s.wave.ships, 0); assert.ok(!s.more);
});
test('a trapped fleet lands in one place only; an uncaught rat means three landings', () => {
  for (const k of ['dock', 'west', 'north']) { const s = new Sim(9, 3); notes(s); accuse(s, s.traitor); s.setTrap(k); s.timer = 1; run(s, 60); assert.deepEqual([...new Set(s.ships.map(q => q.grp))], [k]); assert.equal(s.ships.length, 4); }
  const s = new Sim(9, 3); s.raid = 1; s.townT = WAVES3[1].after[0]; run(s, 1); assert.equal(s.phase, 'prep'); s.timer = 1; run(s, 55); assert.deepEqual([...new Set(s.ships.map(q => q.grp))].sort(), ['dock', 'north', 'west']);
});
test('the first raid picks the less guarded beach and is not the last', () => { const s = new Sim(9, 3); s.buildings = s.buildings.filter(b => !(b.type === 'cannon' && b.z < -10)); s.townT = 999; run(s, .5); assert.equal(s.phase, 'prep'); assert.equal(s.side, s.weakBeach()); assert.ok(s.more && s.night); });
test('no mischief during an attack', () => { const s = new Sim(9, 3); run(s, 120, () => s.rat); s.townT = 999; run(s, 1); assert.equal(s.rat, null); const n = s.strikes; run(s, 40); assert.equal(s.strikes, n); });
test('saving in the middle changes nothing', () => { const a = new Sim(12, 3, 1); run(a, 70); const b = Sim.load(structuredClone(a.save())); run(a, 80); run(b, 80); const f = s => [s.time, s.rs, s.traitor, s.strikes, s.foiled, s.notes, s.clues, s.rat, s.res, s.units.map(u => [u.x, u.z, u.hp])]; assert.deepEqual(f(a), f(b)); });
test('winning takes some work: idle loses, a detective wins without a wrong guess', () => { assert.ok(!play3({ skill: 'idle', level: 1 }).won); const d = play3({ skill: 'detective', level: 2, seed: 22 }); assert.ok(d.won, d.summary); assert.ok(d.sim.caught); assert.ok(d.sim.result.medals.sleuth); });
