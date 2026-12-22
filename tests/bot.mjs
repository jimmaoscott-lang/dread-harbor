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
export function play({ choice = 'tax', skill = 'good', seed = 11, limit = 3600, log = false, hook } = {}) {
  const s = new Sim(seed), marks = {}, L = (...a) => log && console.log(Math.round(s.time) + 's', ...a);
  const queue = [['fishing', -14, 30], ['lumber', 8, -6], ['shack', 10, 12], ['shack', 16, 9], ['plantation', -42, 12], ['distillery', -14, 16], ['tavern', 12, 4], ['shack', 24, 10], ['shack', -8, 2], ['barracks', 28, 18]];
  let war = skill === 'idle' ? [] : skill === 'novice' ? [['cannon', -8, 26], ['watchtower', 12, 24]]
    : [['watchtower', -52, 20], ['cannon', -8, 26], ['cannon', 12, 27], ['cannon', -50, 4]];
  let next = 0;
  while (!s.over && s.time < limit) {
    s.tick(); for (const e of s.drain()) { if (e.type === 'toast') L(e.text); if (hook) hook(e, s); }
    if (s.phase === 'offer') { marks.offer = s.time; s.choose(choice); L('choice', choice, JSON.stringify(s.res)); }
    if (s.time < next) continue; next = s.time + 1.5;
    if (queue.length) { const [t, x, z] = queue[0], r = near(s, t, x, z); if (r.ok) { queue.shift(); L('placed', t, Math.round(r.b.x), Math.round(r.b.z), Math.round(s.res.gold), Math.round(s.res.timber)); } }
    if (!s.policy && s.has('tavern')) { s.setPolicy('half'); if (!process.env.NOTRADE) { s.setSelling('timber', true); s.setSelling('food', true); } }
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
  return { sim: s, won: s.phase === 'won', time: s.time, offer: marks.offer, summary: `${skill}/${choice}#${seed}: ${s.phase} t=${Math.round(s.time)} offer=${Math.round(marks.offer || 0)} siege=${Math.round(s.siegeT)} kills=${s.kills}/${s.enemyTotal} mansion=${Math.round(m?.hp || 0)} deaths=${s.deaths} squads=${s.squads.length} men=${s.units.length} morale=${Math.round(s.morale)} gold=${Math.round(s.res.gold)} lostB=${s.stats.lost} pop=${s.villagers.length}` };
}
