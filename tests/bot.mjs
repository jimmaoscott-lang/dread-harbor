// Simulated players. They only use actions a real player has.
import { Sim, DT, WEST_LANDING } from '../src/sim.js';
import { TREES, H } from '../src/terrain.js';

export function near(sim, type, x, z, rot = 0, R = 26) {
  for (let r = 0; r <= R; r += 2) for (let a = 0; a < 6.28; a += r ? 2 / r : 7) {
    const X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r;
    if (sim.canPlace(type, X, Z, rot).ok) return sim.place(type, X, Z, rot);
  }
  return { ok: false };
}
// skill: 'idle' ignores the attack, 'novice' builds the basics, 'good' uses towers, flanks and fallback
export function play({ choice = 'tax', skill = 'good', seed = 11, level = 0, limit = 3600, log = false, hook } = {}) {
  const early = skill === 'ready'; if (early) skill = 'good';
  const s = new Sim(seed, 1, level), marks = {}, L = (...a) => log && console.log(Math.round(s.time) + 's', ...a);
  const queue = [['fishing', -14, 30], ['lumber', 8, -6], ['shack', 10, 12], ['shack', 16, 9], ['plantation', -42, 12], ['distillery', -14, 16], ['tavern', 12, 4], ['shack', 24, 10], ['shack', -8, 2], ...(skill === 'good' ? [['banana', 24, 22]] : []), ['barracks', 28, 18]];
  let war = skill === 'idle' ? [] : skill === 'novice' ? [['cannon', -8, 26], ['watchtower', 12, 24]]
    : [['watchtower', -52, 20], ['cannon', -8, 26], ['cannon', 12, 27], ['cannon', -50, 4]];
  if (early) war = [['watchtower', -52, 20], ['cannon', -8, 26], ['cannon', 12, 27], ['cannon', -50, 4], ['barracks', 34, 16], ['cannon', 2, 20], ['cannon', 20, 26], ['cannon', -16, 26]];
  let next = 0;
  while (!s.over && s.time < limit) {
    s.tick(); for (const e of s.drain()) { if (e.type === 'toast') L(e.text); if (hook) hook(e, s); }
    if (s.phase === 'offer') { marks.offer = s.time; s.choose(choice); L('choice', choice, JSON.stringify(s.res)); }
    if (s.time < next) continue; next = s.time + 1.5;
    if (queue.length) { const [t, x, z] = queue[0], r = near(s, t, x, z); if (r.ok) { queue.shift(); L('placed', t, Math.round(r.b.x), Math.round(r.b.z), Math.round(s.res.gold), Math.round(s.res.timber)); } }
    if (!s.policy && s.has('tavern')) { s.setPolicy('half'); if (!process.env.NOTRADE) { s.setSelling('timber', true); s.setSelling('food', true); } }
    // 'ready' is 'good', but builds its towers before accepting any deal
    if (early && s.stage === 3 && s.phase === 'town') { s.stageT = Math.min(s.stageT, war.length || s.regulars < 3 ? 0 : 99); if (s.res.powder < 40 && s.res.gold > 250) s.buyPowder(); if (war.length && s.res.timber < 35 && s.res.gold > 215) s.buyTimber(); if (!war.length && s.regulars < s.capacity && s.res.gold > 170) s.hire(s.regulars % 2 ? 'cutlass' : 'musketeer'); if (war.length) { const [t, x, z] = war[0]; if (near(s, t, x, z).ok) war.shift(); } }
    if (s.phase === 'prep' || s.phase === 'siege') {
      if (war.length) { const [t, x, z] = war[0], r = near(s, t, x, z); if (r.ok) { war.shift(); L('placed', t, Math.round(r.b.x), Math.round(r.b.z)); } }
      if (skill !== 'idle' && s.res.powder < 20 && s.res.gold > 60) s.buyPowder();
      if (war.length && s.res.timber < 35 && s.res.gold > (skill === 'good' ? 215 : 400)) s.buyTimber();
      if (skill === 'novice' && s.buildings[0].hp < s.buildings[0].max * .85 && !marks.fell) { marks.fell = 1; for (const q of s.squads) { s.setStance(q, 'defend'); s.fallBack(q); } }
      if (skill === 'good' && !war.length && s.regulars < 5 && s.res.gold > 170) s.hire(s.regulars % 2 ? 'cutlass' : 'musketeer');
      if (skill === 'good' && s.phase === 'prep' && s.timer < 40 && choice === 'raid' && !s.usedMilitia) s.raiseMilitia();
      s.squads.forEach((q, i) => {
        if (q.placed) return; q.placed = true;
        const p = skill === 'good' ? [[-2, 24], [4, 25], [9, 23], [-4, 21], [0, 20], [6, 20]][i % 6] : [[2, 24], [6, 22]][i % 2];
        s.orderMove(q, ...p); s.setFallback(q, 25, 0); if (skill === 'good') s.setStance(q, q.type === 'musketeer' ? 'hold' : 'defend');
      });
      if (skill === 'good' && s.westSpotted && !marks.west) { marks.west = s.time; const q = s.squads.filter((_, i) => i % 2 === 1 || i > 3); for (const k of q) s.orderMove(k, WEST_LANDING.x + 12, WEST_LANDING.z + 2); L('moved', q.length, 'squads west'); }
      if (skill === 'good' && s.phase === 'siege' && s.enemiesOnIsland) for (const q of s.squads) if (!q.routed && s.time > (q.next || 0) && !s.units.some(u => u.side === 'e' && Math.hypot(u.x - q.cx, u.z - q.cz) < 18)) {
        const foe = s.units.filter(u => u.side === 'e' && (u.grp !== 'west' || s.westSpotted)).sort((a, b) => Math.hypot(a.x - q.cx, a.z - q.cz) - Math.hypot(b.x - q.cx, b.z - q.cz))[0];
        if (foe && s.siegeT > 100) { s.orderMove(q, foe.x, foe.z); q.next = s.time + 6; }
      }
    }
  }
  const m = s.buildings.find(b => b.type === 'mansion');
  return { sim: s, won: s.phase === 'won', time: s.time, offer: marks.offer, summary: `${skill}/${choice}#${seed}: ${s.phase} t=${Math.round(s.time)} offer=${Math.round(marks.offer || 0)} siege=${Math.round(s.siegeT)} kills=${s.kills}/${s.enemyTotal} mansion=${Math.round(m?.hp || 0)} deaths=${s.deaths} squads=${s.squads.length} men=${s.units.length} morale=${Math.round(s.morale)} gold=${Math.round(s.res.gold)} lostB=${s.stats.lost} pop=${s.villagers.length}/${s.housing} idle=${s.jobless} ${s.moraleWhy.map(w => w.join(' ')).join(', ')}` };
}
// Mission 2. 'novice' guards only the harbor, 'medium' splits three squads between the beaches with two towers, 'good' does it with a full army.
export function play2({ skill = 'good', seed = 11, level = 0, from = null, limit = 4200, log = false, vein = 'north' } = {}) {
  const s = from ? Sim.carry(from, level) : new Sim(seed, 2, level), marks = [], L = (...a) => log && console.log(Math.round(s.time) + 's', ...a), at = { north: [12, -34], near: [-6, -21] }[vein];
  s.setSelling('timber', true); s.setSelling('food', true); s.repairAll();
  const good = skill !== 'novice' && skill !== 'idle', queue = [['goldmine', ...at], ['shack', 16, 9], ['fishing', -20, 30], ...(['good', 'fort'].includes(skill) && !s.has('banana') ? [['banana', 24, 22]] : [])];
  const war = skill === 'idle' ? [['goldmine', 8, -30]] : skill === 'medium' ? [['cannon', 12, -26], ['goldmine', 16, -32], ['cannon', -8, 26], ['watchtower', 4, -30]] : skill === 'fort' ? [['cannon', 12, -26], ['goldmine', 16, -32], ['shack', -8, 2], ['cannon', -8, 26], ['watchtower', 4, -30], ['cannon', 12, 27], ['barracks', 34, 16], ['cannon', 18, -26], ['shack', 20, 12], ['cannon', 2, -34], ['cannon', -14, 27], ['cannon', 20, 27], ['cannon', 22, -36], ['cannon', 0, 22], ['cannon', 8, -28], ['cannon', 26, 24]] : good ? [['cannon', 12, -26], ['shack', -8, 2], ['cannon', -8, 26], ['goldmine', 16, -32], ['watchtower', 4, -30], ['cannon', 12, 27], ['barracks', 34, 16], ['shack', 20, 12], ['cannon', 18, -26]] : [['cannon', -8, 26], ['goldmine', 16, -32], ['watchtower', 12, 24], ['shack', -8, 2]];
  let next = 0, was = '';
  while (!s.over && s.time - s.t0 < limit) {
    s.tick(); for (const e of s.drain()) { if (e.type === 'toast') L(e.text); if (e.type === 'warn' || e.type === 'repelled') { marks.push(`${e.type}${e.raid}@${Math.round(s.time)}`); L(e.type, e.raid, 'mined', s.mined, JSON.stringify(s.res), 'men', s.units.filter(u => u.side === 'p').length); } }
    if (s.time < next) continue; next = s.time + 1.5;
    const q = queue.length ? queue : war; if (q.length) { const [t, x, z] = q[0], r = near(s, t, x, z); if (r.ok) { q.shift(); L('placed', t, Math.round(r.b.x), Math.round(r.b.z)); } }
    if (!queue.length && skill !== 'idle') {
      if (!s.has('goldmine', 1, false) && s.phase === 'town') near(s, 'goldmine', ...at);
      if (s.phase === 'town' && good && s.jobless > 5 && s.time > (s.busyAt || 0)) { s.busyAt = s.time + 40; near(s, s.count('banana', false) < 2 ? 'banana' : 'lumber', 20, 20); } // give idle people work
      if (s.res.powder < 20 && s.res.gold > 60) s.buyPowder(); if (war.length && s.res.timber < 35 && s.res.gold > 215) s.buyTimber(); if (s.phase === 'town') s.repairAll();
      if (good && s.regulars < (skill === 'medium' ? 3 : s.capacity) && s.res.gold > (s.has('cannon') ? 160 : 330)) s.hire(s.regulars % 2 ? 'cutlass' : 'musketeer');
    }
    if (skill === 'idle') continue;
    const key = s.phase + s.raid + s.squads.length; if (key !== was && s.phase !== 'siege') { was = key; const only = s.phase === 'town' || (s.wave && !s.wave.ships); s.squads.forEach((q, i) => { const north = good && (only || i % 2 === 0 || i > 3), [x, z] = north ? [[12, -38], [8, -36], [17, -37], [12, -33], [6, -32], [18, -32]][i % 6] : [[2, 24], [6, 22], [-2, 23], [9, 23]][i % 4]; s.orderMove(q, x, z); s.setFallback(q, 25, 0); s.setStance(q, q.type === 'musketeer' ? 'hold' : 'defend'); q.placed = true; }); }
    if (s.phase === 'siege' && s.enemiesOnIsland) for (const q of s.squads) if (!q.routed && s.time > (q.next || 0) && !s.units.some(u => u.side === 'e' && Math.hypot(u.x - q.cx, u.z - q.cz) < 18)) {
      const foe = s.units.filter(u => u.side === 'e' && !s.hidden(u)).sort((a, b) => Math.hypot(a.x - q.cx, a.z - q.cz) - Math.hypot(b.x - q.cx, b.z - q.cz))[0]; if (foe && (good || s.siegeT > 60) && s.siegeT > (s.wave.ships ? 75 : 20)) { s.orderMove(q, foe.x, foe.z); q.next = s.time + 6; }
    }
  }
  return { sim: s, won: s.phase === 'won', time: s.time, summary: `L${level} ${skill}/${vein}#${seed}: ${s.phase} grow=${s.grow.toFixed(2)} t=${Math.round(s.time - s.t0)} raid=${s.raid} mined=${s.mined} [${marks.join(' ')}] kills=${s.kills} deaths=${s.deaths} minesLost=${s.minesLost} towers=${s.count('cannon')} lostB=${s.stats.lost} mansion=${Math.round(s.buildings.find(b => b.type === 'mansion')?.hp || 0)} squads=${s.squads.length} morale=${Math.round(s.morale)} gold=${Math.round(s.res.gold)} pop=${s.villagers.length}/${s.housing} idle=${s.jobless} ${s.moraleWhy.map(w => w.join(' ')).join(', ')}` };
}
