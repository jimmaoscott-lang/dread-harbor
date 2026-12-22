// The raiding crew and the neighbors. The crew sails on its own; you set the orders. Neighbors remember who robbed them.
import { NATIONS, CREW, CAPTAINS, PLUNDER_GOAL, UNITS } from './data.js';
import { clamp, DOCK } from './terrain.js';
const DT = .1, K = Object.keys(NATIONS), rr = (s, a, b) => a + s.rnd() * (b - a);
export const BERTH = { x: 17, z: 43.5 }, AWAY = { x: 118, z: 150 };

export function startNeighbors(s) {
  s.temper = Object.fromEntries(K.map(k => [k, NATIONS[k].start])); s.robbed = Object.fromEntries(K.map(k => [k, 0])); s.gifts = Object.fromEntries(K.map(k => [k, 0])); s.demand = null; s.askT = 60;
  s.crew = null; s.lent = []; s.plunder = 0; s.trips = 0; s.best = 0; s.foes = []; s.final = s.famous = false; s.reports = [];
}
export const mood = t => t < 30 ? 'Calm' : t < 55 ? 'Annoyed' : t < 80 ? 'Angry' : 'Furious';
export const total = h => Math.round(Object.keys(h).reduce((n, k) => n + h[k] * CREW.worth[k], 0)); // everything in gold
export const names = L => L.map(k => NATIONS[k].name).join(' and ');
export function hireCaptain(s, free) {
  const c = s.crew, L = Object.keys(CAPTAINS).filter(k => k !== c?.captain); if (!free) { if (s.res.gold < CREW.captain) return 'Not enough gold'; if (c.state !== 'port') return 'They are at sea'; s.res.gold -= CREW.captain; }
  const captain = L[Math.floor(s.rnd() * L.length)]; if (c) c.captain = captain; else s.crew = { captain, state: 'port', t: 0, rest: 8, men: CREW.men, hull: 100, bold: 1, sail: true, leave: Object.fromEntries(K.map(k => [k, false])), target: null, long: 0, ...BERTH, px: BERTH.x, pz: BERTH.z, yaw: 0 };
  s.emit('captain', { captain }); return '';
}
// chance of a clean job, from 0 to 1
export function odds(s, k, bold = s.crew.bold, lent = s.squads.filter(q => q.aboard).length) { const c = s.crew; return clamp(1.03 - NATIONS[k].guard * .42 - (100 - c.hull) / 260 - (CREW.men - c.men) * .025 + CREW.bold[bold].odds + lent * .09 + CAPTAINS[c.captain].odds, .1, .97); }
export const whyWait = s => { const c = s.crew; return !c.sail ? 'Staying home, as ordered' : s.phase !== 'town' ? 'Not while a fleet is coming' : c.hull < CREW.fit ? 'Patching the ship' : c.men < CREW.min ? 'Looking for hands' : c.rest > 0 ? 'Resting' : K.every(k => c.leave[k]) ? 'Nobody left on the list to rob' : ''; };
function sail(s) {
  const c = s.crew, open = K.filter(k => !c.leave[k]), C = CAPTAINS[c.captain], rogue = C.rogue && s.rnd() < C.rogue, L = rogue ? K : open;
  // they favor fat prizes and easy ones, with a good deal of mood
  const v = k => total(NATIONS[k].haul) * odds(s, k) * rr(s, .6, 1.4), k = rogue ? 'spain' : L.map(k => [k, v(k)]).sort((a, b) => b[1] - a[1])[0][0];
  c.rogue = c.leave[k]; c.target = k; c.state = 'out'; c.t = 0; c.long = CREW.bold[c.bold].time; c.trip = c.bold; c.home = false; c.result = null; s.trips++;
  s.lent = s.squads.filter(q => q.aboard && !q.routed && q.units.length); for (const q of s.lent) { s.squads.splice(s.squads.indexOf(q), 1); s.units = s.units.filter(u => u.sq !== q); q.attack = null; }
  s.emit('sailed', { target: k, rogue: c.rogue, lent: [...s.lent] });
}
// what happens out there, decided halfway
function rob(s) {
  const c = s.crew, k = c.target, N = NATIONS[k], B = CREW.bold[c.trip], C = CAPTAINS[c.captain], n = s.lent.length, ok = s.rnd() < odds(s, k, c.trip, n), haul = {};
  const x = (ok ? 1 : .2) * B.haul * C.haul * (1 + n * .3) * rr(s, 1 - C.luck, 1 + C.luck) / s.L.crew ** .35; for (const g in N.haul) haul[g] = Math.round(N.haul[g] * x);
  const men = Math.min(c.men - 2, Math.floor(rr(s, ok ? 0 : 2, ok ? 2.4 : 5))), dent = Math.round(rr(s, ok ? 6 : 28, ok ? 18 : 46) * (1 - n * .1)); let hurt = 0; if (!ok) for (const q of s.lent) for (let i = 0; i < 2 && q.units.length > 1; i++) { q.units.pop(); hurt++; }
  c.result = { ok, k, haul, men, dent, hurt, rogue: c.rogue, value: total(haul), bonus: ok && s.rnd() < .16 ? 'cannon' : ok && s.rnd() < .22 ? 'people' : '' };
}
function dock(s) {
  const c = s.crew, r = c.result; c.state = 'port'; c.rest = CREW.rest; c.x = c.px = BERTH.x; c.z = c.pz = BERTH.z; c.target = null;
  for (const q of s.lent) { q.units.forEach((u, i) => { u.x = u.px = DOCK.x - 1 + (i % 3); u.z = u.pz = 27 + Math.floor(i / 3); u.hp = Math.max(u.hp, u.max * .5); s.units.push(u); }); q.routed = false; q.cx = DOCK.x; q.cz = 27; s.squads.push(q); s.orderMove(q, 9, 20); } s.lent = [];
  if (!r) { s.emit('home', { early: true }); return; }
  for (const g in r.haul) s.res[g] += r.haul[g]; s.plunder += r.value; s.best = Math.max(s.best, r.value); c.men -= r.men; c.hull = Math.max(12, c.hull - r.dent); s.robbed[r.k]++; s.lastJob = { ok: r.ok, t: s.time, bold: c.trip };
  anger(s, r.k, CREW.bold[c.trip].anger * (r.ok ? 1 : .7) * (1 + s.level * .12)); const v = NATIONS[r.k].rival; anger(s, v, -5);
  if (r.bonus === 'cannon') s.res.cannons++; if (r.bonus === 'people') for (let i = 0; i < 2; i++) s.addVillager(DOCK.x + rr(s, -1, 1), 46);
  s.reports.unshift({ ...r, at: Math.floor(s.time - s.t0) }); s.reports.length = Math.min(3, s.reports.length); s.emit('home', r);
}
export function anger(s, k, n) { const was = mood(s.temper[k]), v = s.temper[k] = clamp(s.temper[k] + n, 0, 100), now = mood(v); if (was !== now) s.emit('temper', { k, now, up: n > 0 }); }
// give up on the voyage; only works before they have found their prize
export function recall(s) { const c = s.crew; if (c?.state !== 'out') return 'They are not at sea'; if (c.result) return 'They are already on the way home'; if (c.home) return 'They have heard you'; c.home = true; c.t = Math.max(c.t, c.long - Math.max(CREW.leg, c.t)); return ''; }
export const giftCost = (s, k) => CREW.gift + s.gifts[k] * CREW.giftMore;
export function gift(s, k) { const g = giftCost(s, k); if (s.res.gold < g) return 'Not enough gold'; if (s.phase !== 'town') return 'Too late for presents'; s.res.gold -= g; s.gifts[k]++; anger(s, k, -CREW.soothe); return ''; }
export function pay(s) { const d = s.demand; if (!d) return 'Nobody is asking'; if (s.res.gold < d.gold) return 'Not enough gold'; s.res.gold -= d.gold; s.demand = null; anger(s, d.k, -CREW.soothe); return ''; }
// where each nation's fleet goes, and how it fights
export function fleet(s) {
  const L = s.foes.length ? s.foes : [worst(s)[0]], W = L.map(k => NATIONS[k].wave), sum = f => W.reduce((n, w) => n + (w[f] || 0), 0), top = f => Math.max(...W.map(w => w[f] || 0)), a = 1 + s.raid * .06 + s.plunder / PLUNDER_GOAL * .35 + (s.final ? .15 : 0), at = W.filter(w => w.side), sh = sum('ships');
  return { ships: Math.min(4, sh), crew: top('crew') * a, flank: at[0]?.flank || 0, flankCrew: (at[0]?.flankCrew || 0) * a, flankAt: sh && at[0] ? 18 : 1, third: at[1]?.flank || 0, thirdCrew: (at[1]?.flankCrew || 0) * a, thirdAt: 40, infamy: 100, night: W.every(w => w.night) };
}
export const worst = s => [...K].sort((a, b) => s.temper[b] - s.temper[a]);
export const nationAt = (s, grp, i = 0) => { if (s.mission !== 4) return 'spain'; const L = s.foes.filter(k => grp === 'dock' ? NATIONS[k].wave.ships : NATIONS[k].wave.side === grp); return L[i % L.length] || s.foes[0] || 'spain'; };
function attack(s, L, secs) { s.foes = L; s.side = L.map(k => NATIONS[k].wave.side).find(Boolean) || 'west'; s.demand = null; s.brace(secs); }
export function updateCrew(s) {
  const c = s.crew, calm = s.phase === 'town'; if (!c && s.has('cove')) hireCaptain(s, true);
  if (c) {
    c.px = c.x; c.pz = c.z;
    if (c.state === 'port') {
      c.rest = Math.max(0, c.rest - DT); if (c.hull < 100 && s.has('cove')) { const wood = s.res.timber > 1; c.hull = Math.min(100, c.hull + DT * (wood ? 1.3 : .4)); if (wood) s.res.timber -= DT * .3; }
      if (c.men < CREW.men && s.has('cove') && s.res.gold > 20 && s.every('hands', 5)) { c.men++; s.res.gold -= CREW.hand; }
      if (!c.rest && s.has('cove') && !whyWait(s)) sail(s);
    } else {
      const half = c.long / 2, legs = CREW.leg, left = c.long - c.t; if (left > legs || s.phase !== 'siege' || c.t < half) c.t += DT; else if (!c.waiting) { c.waiting = true; s.emit('waiting'); } // nobody sails into the middle of a battle
      if (s.phase !== 'siege') c.waiting = false; if (c.t >= half && !c.result && !c.home) rob(s);
      const f = clamp(Math.min(c.t, c.long - c.t) / legs, 0, 1), e = f * f * (3 - 2 * f); c.x = BERTH.x + (AWAY.x - BERTH.x) * e; c.z = BERTH.z + (AWAY.z - BERTH.z) * Math.sqrt(e) * (.6 + .4 * e); const dx = c.x - c.px, dz = c.z - c.pz; if (Math.hypot(dx, dz) > .001) c.yaw = Math.atan2(dx, dz);
      if (c.t >= c.long) dock(s);
    }
  }
  if (!calm) return;
  s.infamy = Math.max(...K.map(k => s.temper[k]));
  if (s.every('temper', 10)) for (const k of K) { const floor = NATIONS[k].start; if (k === 'spain') s.temper[k] = Math.min(100, s.temper[k] + CREW.grudge[s.level]); else if (s.temper[k] > floor) s.temper[k] = Math.max(floor, s.temper[k] - CREW.cool); }
  if (s.every('convoy', 40)) { const n = K.filter(k => s.temper[k] < 30).length; if (n) { s.res.gold += n * CREW.trade; s.emit('float', { x: DOCK.x, z: 46, text: `+${n * CREW.trade} gold from friendly traders`, res: 'gold' }); } }
  if (s.demand) { if ((s.demand.t -= DT) <= 0) { const k = s.demand.k; s.demand = null; anger(s, k, 9); s.say(`${NATIONS[k].name} did not get an answer.`, 'bad'); } }
  else if ((s.askT -= DT) <= 0) { const L = worst(s).filter(k => s.temper[k] >= 55 && s.temper[k] < 80); s.askT = 25; if (L.length) { const k = L[0], gold = Math.round((40 + s.temper[k]) * (1 + s.level * .2) / 5) * 5; s.demand = { k, gold, t: 45 }; s.askT = 110; s.emit('demand', { k, gold }); } }
  if (s.townT > 15 && s.plunder >= PLUNDER_GOAL && !s.final) { s.final = true; return attack(s, worst(s).filter((k, i) => i < (s.level ? 3 : 2) || s.temper[k] >= 55), CREW.finalPrep); }
  if (s.townT > 20 && !s.famous && s.plunder >= PLUNDER_GOAL / 2) { s.famous = true; return attack(s, worst(s).slice(0, 1)); } // half way there, somebody comes whatever you do
  const mad = worst(s)[0]; if (s.townT > 20 && s.temper[mad] >= 80) attack(s, [mad]);
}
// a beaten fleet goes home with a headache
export function beaten(s) { for (const k of s.foes) s.temper[k] = Math.min(s.temper[k], 42); s.foes = []; }
export const lentNames = s => s.lent.map(q => UNITS[q.type].name).join(' and ');
