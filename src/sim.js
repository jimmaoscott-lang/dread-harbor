// The whole game, minus pictures and sound. Runs the same in a browser or in a test.
import {
  H, LAND, DECK, CH, NC, GW, GH, CS, X0, Z0, cellAt, cellX, cellZ, groundY, shore, clamp,
  soil, grove, forest, fish, gold, treesNear, MANSION, DOCK,
} from './terrain.js';
import {
  DEFS, WALL_TOP, SIZE, CANNON_DISCOUNT, PRODUCE, DISTILL, START, RUM_PRICE, EAT_PER_MIN, WAGE_PER_MIN, STIPEND_PER_MIN,
  UNITS, SQUAD_COST, SQUADS_PER_BARRACKS, MAX_BARRACKS, FACTIONS, HAPPY, ANGRY, PREP_TIME, SIGHT_TIME, CHOICES, TRADE, SHIP, CANNON, TIMBER_DEAL, RUM_GOAL, WAVES, GOLD_GOAL, START2, LEVELS, GROW, NEEDS, WAVES3, TRAPS, TRAP_TIME, RAT, NATIONS, PLUNDER_GOAL,
} from './data.js';

import { startRat, updateRat } from './rat.js';
import { startNeighbors, updateCrew, fleet, beaten, nationAt, names, mood } from './crew.js';
export const DT = .1;
const FREE = 0, BUILDING = 1, WALL = 2, GATE = 3, FIELD = 4;
const NB = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]];
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const FRONT = { x: MANSION.x, z: -4 };
const HEAL_SPOT = 14;
export const WEST_LANDING = shore(-82, 9, -40, 9);
// The second beach of each mission: where they come from, wait and land
export const FLANKS = {
  west: { at: WEST_LANDING, lands: [WEST_LANDING, shore(-82, 4, -40, 5)], from: i => [-168, 16 + i * 14, -96, 12 + i * 14], away: [-90, 0] },
  north: { at: shore(12, -80, 12, -30), lands: [shore(4, -80, 4, -30), shore(12, -80, 12, -30), shore(20, -80, 20, -30)], from: i => [4 + i * 26, -185 - i * 6, 2 + i * 24, -73], away: [0, -110] },
};
const LANDINGS = [shore(-13, 56, -13, 18), shore(17, 56, 17, 18), shore(-4, 50, -4, 18), shore(9, 50, 9, 18)];

export class Sim {
  constructor(seed = 11, mission = 1, level = 0) {
    this.level = level; this.townT = 0; this.t0 = 0; this.grow = 1; this.carried = false;
    this.rs = seed >>> 0; this.mission = mission; this.side = mission === 2 ? 'north' : 'west'; this.raid = 0; this.mined = 0; this.minesLost = 0;
    this.time = 0; this.phase = 'town'; this.stage = 1; this.stageT = 0;
    this.res = { ...START }; this.morale = 60; this.moraleWhy = [];
    this.infamy = 5; this.factions = { dockers: 60, smugglers: 60, faithful: 60, merchants: 60 }; this.mood = {}; this.wants = { dockers: [], smugglers: [], faithful: [], merchants: [] };
    this.policy = null; this.selling = { timber: false, food: false, fruit: false }; this.traded = 0; this.rumMade = 0; this.rumSold = 0; this.choice = null; this.timer = 0;
    this.buildings = []; this.villagers = []; this.squads = []; this.units = []; this.ships = []; this.boats = [];
    this.balls = []; this.events = []; this.nextId = 1;
    this.occ = new Int32Array(NC); this.kind = new Uint8Array(NC); this.ver = 1; this.fields = new Map();
    this.bell = false; this.sighted = false; this.westSpotted = false; this.starving = 0; this.plain = 0; this.deaths = 0; this.grief = 0; this.unpaid = 0;
    this.usedMilitia = false; this.freeSquads = false; this.acc = {}; this.siegeT = 0; this.westSpawned = false; this.retreating = false; this.kills = 0; this.enemyTotal = 0;
    this.stats = { built: 0, lost: 0 };
    this.addBuilding('mansion', MANSION.x, MANSION.z, 0, true);
    this.dock = { id: -1, type: 'dock', x: DOCK.x, z: DOCK.z, w: 4, d: 4, hp: 1, max: 1, done: true, progress: 1 };
    for (const [x, z] of [[14, 16], [20, 17], [-6, 8]]) this.addBuilding('shack', x, z, 0, true);
    for (let i = 0; i < 12; i++) this.addVillager(rr(this, -6, 10), rr(this, 10, 20));
    this.thirdDone = false; if (mission >= 2) this.settle(); if (mission === 3) { this.side = 'west'; this.digIn(); startRat(this); } if (mission === 4) { this.side = 'west'; this.digIn(); startNeighbors(this); }
  }
  rnd() { this.rs = (this.rs * 1664525 + 1013904223) >>> 0; return this.rs / 4294967296; }
  // Mission 2 opens in the town that Spain just finished shooting at
  settle() {
    this.res = { ...START2 }; this.infamy = 25; this.policy = 'half'; this.rumMade = RUM_GOAL; this.freeSquads = true;
    for (const [t, x, z, hp] of [['shack', 10, 10, 1], ['shack', 24, 10, .5], ['fishing', -13, 31, .6], ['lumber', 5, -3, 1], ['distillery', -14, 17, .7], ['tavern', 11, 5, .5], ['barracks', 28, 18, 1]]) { const p = this.nearestSpot(t, x, z), b = this.addBuilding(t, p.x, p.z, 0, true); b.hp = b.max * hp; }
    for (let i = 0; i < 5; i++) this.addVillager(rr(this, -6, 10), rr(this, 10, 20));
    const b = this.buildings.find(b => b.type === 'barracks'); this.spawnSquad('musketeer', b); this.spawnSquad('cutlass', b); this.events = [];
  }
  // Mission 3's ready-made town: the one Mission 2 might have left you
  digIn() {
    Object.assign(this.res, { gold: 750, timber: 200, food: 200, fruit: 40, powder: 45 });
    for (const [t, x, z] of [['shack', 16, 9], ['shack', -8, 2], ['banana', 24, 22], ['goldmine', -6, -21], ['cannon', -8, 26], ['cannon', 12, 27], ['watchtower', 4, 4], ['plantation', -42, 12]]) { const p = this.nearestSpot(t, x, z); if (p) this.addBuilding(t, p.x, p.z, 0, true); }
    for (const b of this.buildings) b.hp = b.max; for (let i = 0; i < 8; i++) this.addVillager(rr(this, -6, 10), rr(this, 10, 20)); this.events = [];
  }
  // nearest open ground to a point
  openCell(x, z) { let b = -1, bd = 1e9; for (let n = 0; n < NC; n++) if (this.cellCost(n, 'f') === 1) { const d = Math.hypot(cellX(n) - x, cellZ(n) - z); if (d < bd) { bd = d; b = n; } } return { c: b, x: cellX(b), z: cellZ(b) }; }
  // Open the next mission in the town the last one ended with
  static carry(d, level = 0, mission = 2) {
    const s = Sim.load(d); s.level = level; s.mission = mission; s.side = mission === 2 ? 'north' : 'west'; s.thirdDone = false; s.carried = true; s.t0 = s.time; s.over = false; s.result = null; s.phase = 'town'; s.stage = 1; s.choice = null;
    s.raid = s.mined = s.minesLost = s.deaths = s.kills = s.enemyTotal = s.siegeT = s.stageT = s.townT = s.timer = s.grief = s.unpaid = s.starving = 0; s.infamy = 25; s.stats = { built: 0, lost: 0 };
    s.rat = null; s.clues = []; s.wrong = []; s.trapAt = null; s.bell = s.retreating = s.sighted = s.westSpotted = s.westSpawned = s.dockLanded = s.firstShot = s.usedMilitia = false; s.ships = []; s.boats = []; s.balls = []; s.freeSquads = true; s.policy ||= 'half';
    for (const q of [...s.squads]) if (q.type === 'militia') s.disband(q);
    s.units = s.units.filter(u => u.side === 'p' && u.hp > 0); for (const u of s.units) { u.hp = u.max; u.tgt = null; }
    for (const b of s.buildings) b.fire = 0; for (const v of s.villagers) { if (v.inside) { v.inside = false; v.x = v.px = v.wx = FRONT.x + v.jx * 3; v.z = v.pz = v.wz = FRONT.z + v.jz; } v.hp = 30; }
    for (const q of s.squads) { q.morale = 100; q.routed = false; q.attack = null; while (q.units.length < UNITS[q.type].size) { const a = q.units[0]; q.units.push(s.addUnit(q.type, 'p', a.x + rr(s, -1, 1), a.z + rr(s, -1, 1), q)); } s.orderMove(q, q.dest.x, q.dest.z); } // new recruits fill the gaps
    for (const t of ['musketeer', 'cutlass']) if (s.squads.length < 2) s.spawnSquad(t, { ...FRONT, d: 4 });
    for (const k in START2) s.res[k] = Math.max(s.res[k], START2[k]); // never worse off than the ready-made town
    s.grow = 1 + Math.min(GROW.max, s.count('cannon', false) * GROW.tower + Math.max(0, s.squads.length - 2) * GROW.squad + Math.max(0, s.res.gold - START2.gold) * GROW.gold); if (mission === 3) startRat(s); if (mission === 4) startNeighbors(s); s.events = []; return s;
  }
  // ---------- saving: everything here is plain data except a few caches ----------
  save() { return structuredClone({ ...this, events: [], fields: null, rmap: null }); }
  static load(d) { const s = Object.assign(Object.create(Sim.prototype), structuredClone(d)); s.fields = new Map(); s.rmap = undefined; s.level ??= 0; s.townT ??= 0; s.t0 ??= 0; s.grow ??= 1; s.plain ??= 0; s.res.fruit ??= 0; s.selling.fruit ??= false; for (const b of s.buildings) delete b.cleared; return s; }
  emit(type, data = {}) { this.events.push({ type, ...data }); }
  say(text, tone = 'info', at) { this.emit('toast', { text, tone, at }); }

  get moreShips() { return this.L.ships[this.mission - 1]; }
  get L() { return LEVELS[this.level]; }
  // ---------- grid ----------
  cellsOf(x, z, w, d) {
    const out = [];
    for (let j = 0; j < d / CS; j++) for (let i = 0; i < w / CS; i++) out.push(cellAt(x - w / 2 + (i + .5) * CS, z - d / 2 + (j + .5) * CS));
    return out;
  }
  footprint(type, x, z, rot = 0) {
    const D = DEFS[type]; let { w, d } = D; if (rot % 2) [w, d] = [d, w];
    const sx = Math.round((x - w / 2 - X0) / CS) * CS + X0 + w / 2, sz = Math.round((z - d / 2 - Z0) / CS) * CS + Z0 + d / 2;
    return { x: sx, z: sz, w, d };
  }
  cost(type) {
    const D = DEFS[type];
    return { gold: D.gold + (type === 'cannon' ? this.L.tower * this.count('cannon', false) - (this.res.cannons > 0 ? CANNON_DISCOUNT : 0) : 0), timber: D.timber };
  }
  canPlace(type, x, z, rot = 0, ignoreCost = false) {
    const f = this.footprint(type, x, z, rot), cells = this.cellsOf(f.x, f.z, f.w, f.d), no = reason => ({ ok: false, reason, ...f });
    if (Math.abs(f.x) > 90 || Math.abs(f.z) > 70) return no('Off the island');
    let lo = 99, hi = -99; const war = type === 'wall' || type === 'gate';
    for (const c of cells) {
      if (!LAND[c]) return no(CH[c] < .35 ? 'Too wet' : 'Too steep');
      if (DECK[c]) return no('That is the dock');
      if (this.occ[c] && !(type === 'gate' && this.byId(this.occ[c])?.type === 'wall')) return no('Something is already there');
      if (!war && cellX(c) > -1 && cellX(c) < 5 && cellZ(c) > 23) return no('Keep the way to the dock clear');
      lo = Math.min(lo, CH[c]); hi = Math.max(hi, CH[c]);
    }
    if (!war && lo < (type === 'fishing' || type === 'cove' || type === 'watchtower' || type === 'cannon' ? .5 : 1.1)) return no('Too close to the water');
    if (hi - lo > (type === 'wall' ? 9 : type === 'goldmine' ? 5 : 3)) return no('Too steep');
    if (type === 'goldmine' && gold(f.x, f.z) < .15) return no('No gold here');
    if (type === 'cove' && this.count('cove', false)) return no('One cove is plenty');
    if (type === 'fishing' || type === 'cove') {
      let wet = false;
      for (let a = 0; a < 6.28; a += .4) if (H(f.x + Math.cos(a) * 11, f.z + Math.sin(a) * (type === 'cove' ? 12 : 11)) < 0) wet = true;
      if (!wet) return no('Must be near the water');
    }
    if (type === 'lumber' && treesNear(f.x, f.z, 13) < 8) return no('Must be near trees');
    if (type === 'banana' && grove(f.x, f.z) < .2) return no('Too high and cold for bananas');
    if (type === 'plantation' && soil(f.x, f.z) < .5) return no('The soil is too poor here');
    if (type === 'barracks' && this.count('barracks', false) >= MAX_BARRACKS) return no(`${MAX_BARRACKS} barracks is the limit`);
    for (const u of this.units) if (u.side === 'e' && Math.abs(u.x - f.x) < f.w / 2 + 1 && Math.abs(u.z - f.z) < f.d / 2 + 1) return no('The enemy is standing there');
    const c = this.cost(type);
    if (!ignoreCost && (this.res.gold < c.gold || this.res.timber < c.timber)) return no(this.res.gold < c.gold ? 'Not enough gold' : 'Not enough timber');
    return { ok: true, ...f };
  }
  // How well a site suits a building: 1 is ordinary, up to 1.3 is rich, down to .6 is poor
  quality(type, x, z) { if (type === 'goldmine') return .5 + 1.1 * gold(x, z); const r = { plantation: soil, banana: grove, lumber: forest, fishing: fish }[type]; return r ? .6 + .7 * r(x, z) : 1; }
  // Honest estimate of what a full crew would bring to the dock per minute, long walks included
  output(type, x, z, crew = DEFS[type].workers, q = this.quality(type, x, z)) {
    const P = PRODUCE[type], n = P ? P.n : type === 'distillery' ? DISTILL.n : 0; if (!n) return null; const D = DEFS[type], F = this.fieldTo(this.dock), a = D.w / 2 + 1, b = D.d / 2 + 1; let near = Infinity; // measured from the doorstep, since the plot itself is blocked once built
    for (const [i, j] of [[a, 0], [-a, 0], [0, b], [0, -b], [a, b], [a, -b], [-a, b], [-a, -b]]) { const c = cellAt(x + i, z + j); if (this.cellCost(c, 'f') === 1) near = Math.min(near, F[c]); } const walk = Math.max(0, near * CS - 3);
    const ore = type === 'goldmine'; return walk < 500 ? crew * (ore ? Math.round(n * q) : n) * 60 / ((P ? P.t / (ore ? 1 : q) : DISTILL.t) + 2 * walk / 3.1) : 0;
  }
  // For the resource map: per ground cell, -1 = cannot build, otherwise 0 (worst) to 1 (best)
  resourceMap(type, rot = 0) {
    const key = type + rot + ':' + this.ver; if (this.rmap?.key === key) return this.rmap; const v = new Float32Array(NC).fill(-1); let max = 0, best = null;
    const field = type === 'tavern' ? this.fieldTo(this.dock) : null;
    for (let c = 0; c < NC; c++) { if (!LAND[c]) continue; const p = this.canPlace(type, cellX(c), cellZ(c), rot, true); if (!p.ok) continue; const o = field ? 30 / (12 + field[c]) : this.output(type, p.x, p.z) ?? 1; v[c] = o; if (o > max) { max = o; best = { x: p.x, z: p.z }; } }
    let min = max; for (const o of v) if (o >= 0 && o < min) min = o; const lo = min >= max ? 0 : Math.max(.2, min / max * .9), score = o => clamp((o / max - lo) / (.96 - lo), 0, 1);
    for (let c = 0; c < NC; c++) if (v[c] >= 0) v[c] = max ? score(v[c]) : 0;
    return this.rmap = { key, v, max, best, score };
  }
  goodSpot(type, x, z, rot = 0) { // nearest spot that the resource map shows as green
    const v = this.resourceMap(type, rot).v; let b = -1, bd = 1e9; for (let c = 0; c < NC; c++) if (v[c] >= .6) { const d = Math.hypot(cellX(c) - x, cellZ(c) - z); if (d < bd) { bd = d; b = c; } }
    if (b < 0) return this.nearestSpot(type, x, z, rot); const p = this.canPlace(type, cellX(b), cellZ(b), rot, true); return { x: p.x, z: p.z };
  }
  // closest buildable spot to a point, ignoring cost
  nearestSpot(type, x, z, rot = 0, max = 30) {
    for (let r = 0; r <= max; r += 2) for (let a = 0; a < 6.28; a += r ? 2 / r : 7) { const p = this.canPlace(type, x + Math.cos(a) * r, z + Math.sin(a) * r, rot, true); if (p.ok) return { x: p.x, z: p.z }; }
    return null;
  }
  place(type, x, z, rot = 0) {
    if (this.over) return { ok: false, reason: 'The mission is over' };
    const p = this.canPlace(type, x, z, rot); if (!p.ok) return p;
    const c = this.cost(type); this.res.gold -= c.gold; this.res.timber -= c.timber;
    if (type === 'cannon' && this.res.cannons > 0) this.res.cannons--;
    if (type === 'gate') for (const q of this.cellsOf(p.x, p.z, p.w, p.d)) { const w = this.byId(this.occ[q]); if (w) this.removeBuilding(w, false); }
    const b = this.addBuilding(type, p.x, p.z, rot); this.stats.built++;
    this.emit('sfx', { name: 'build' });
    return { ok: true, b };
  }
  addBuilding(type, x, z, rot, done = false) {
    const f = this.footprint(type, x, z, rot), D = DEFS[type];
    const b = { id: this.nextId++, type, rot, ...f, hp: done ? D.hp : D.hp * .3, max: D.hp, progress: done ? 1 : 0, done, want: D.workers || 0, q: this.quality(type, f.x, f.z), rum: 0, made: 0, cd: 0, fire: 0, y: 0 };
    b.cells = this.cellsOf(b.x, b.z, b.w, b.d);
    b.y = Math.max(...b.cells.map(c => CH[c])); if (type === 'wall') b.y = Math.round(b.y * 2) / 2;
    b.cells.forEach((c, i) => { this.occ[c] = b.id; this.kind[c] = type === 'wall' ? WALL : type === 'gate' ? (i === 1 ? GATE : WALL) : type === 'plantation' || type === 'banana' ? FIELD : BUILDING; });
    this.buildings.push(b); this.ver++;
    if (type !== 'plantation' && type !== 'banana') for (const p of [...this.villagers, ...this.units]) if (this.cellCost(cellAt(p.x, p.z), 'f') === Infinity && this.rectDist(p, b) === 0) this.nudge(p); // nobody gets walled in
    return b;
  }
  nudge(p) {
    const goal = this.field('plaza', [cellAt(3, 13)], 'f'); let best = -1, bd = 1e9;
    for (let n = 0; n < NC; n++) { if (this.cellCost(n, 'f') !== 1) continue; const d = Math.hypot(cellX(n) - p.x, cellZ(n) - p.z) + (goal[n] === Infinity ? 40 : 0); if (d < bd) { bd = d; best = n; } }
    if (best >= 0) { p.x = cellX(best); p.z = cellZ(best); p.wx = p.x; p.wz = p.z; }
  }
  removeBuilding(b, destroyed) {
    b.gone = true;
    for (const c of b.cells) { this.occ[c] = 0; this.kind[c] = 0; }
    this.buildings.splice(this.buildings.indexOf(b), 1); this.ver++;
    for (const v of this.villagers) if (v.job === b) { v.job = null; v.state = 0; }
    this.emit(destroyed ? 'collapse' : 'removed', { b });
  }
  demolish(b) {
    if (b.type === 'mansion' || b.type === 'dock' || b.gone) return;
    const D = DEFS[b.type]; this.res.gold += Math.floor(D.gold * .5); this.res.timber += Math.floor(D.timber * .5); this.removeBuilding(b, false);
  }
  repairCost(b) { return Math.ceil((1 - b.hp / b.max) * ((DEFS[b.type].timber || 40) * .6 + 2)); }
  repair(b) {
    const c = this.repairCost(b); if (!b.done || b.hp >= b.max || this.res.timber < c) return false;
    this.res.timber -= c; b.hp = b.max; b.fire = 0; this.emit('sfx', { name: 'build' }); return true;
  }
  repairAll() { let n = 0; for (const b of this.buildings) if (b.done && b.hp < b.max && this.repair(b)) n++; return n; }
  byId(id) { return this.buildings.find(b => b.id === id); }
  has(type, n = 1, done = true) { let k = 0; for (const b of this.buildings) if (b.type === type && (!done || b.done)) k++; return k >= n; }
  count(type, done = true) { return this.buildings.filter(b => b.type === type && (!done || b.done)).length; }

  // ---------- pathfinding: distance fields toward a goal ----------
  cellCost(c, mode) {
    if (!LAND[c]) return Infinity;
    const k = this.kind[c];
    if (k === FREE || k === FIELD) return 1;
    if (mode === 'e') return k === WALL ? 13 : k === GATE ? 9 : 16;
    if (k === GATE) return 1;
    if (k === WALL) return mode === 'w' ? 1.6 : Infinity;
    return Infinity;
  }
  field(key, seeds, mode) {
    const k = key + mode, old = this.fields.get(k);
    if (old && old.ver === this.ver) return old.f;
    if (this.fields.size > 150) this.fields.clear();
    const f = new Float32Array(NC).fill(Infinity), heap = [], hk = [];
    const push = (c, d) => { let i = heap.length; heap.push(c); hk.push(d); while (i) { const p = (i - 1) >> 1; if (hk[p] <= d) break; heap[i] = heap[p]; hk[i] = hk[p]; i = p; } heap[i] = c; hk[i] = d; };
    const pop = () => {
      const c = heap[0], d = hk[0], lc = heap.pop(), ld = hk.pop(), n = heap.length;
      if (n) { let i = 0; for (;;) { let j = i * 2 + 1; if (j >= n) break; if (j + 1 < n && hk[j + 1] < hk[j]) j++; if (hk[j] >= ld) break; heap[i] = heap[j]; hk[i] = hk[j]; i = j; } heap[i] = lc; hk[i] = ld; }
      return [c, d];
    };
    for (const s of seeds) { f[s] = 0; push(s, 0); }
    while (heap.length) {
      const [c, d] = pop(); if (d > f[c]) continue;
      const i = c % GW, j = (c / GW) | 0;
      for (const [dx, dz, len] of NB) {
        if (i + dx < 0 || i + dx >= GW || j + dz < 0 || j + dz >= GH) continue;
        const n = c + dx + dz * GW, w = this.cellCost(n, mode);
        if (dx && dz && (this.cellCost(c + dx, mode) > 2 || this.cellCost(c + dz * GW, mode) > 2)) continue;
        if (w === Infinity) { if (d + 60 < f[n]) f[n] = d + 60; continue; }     // lets anything stuck inside find a way out
        const nd = Math.fround(d + w * len); if (nd < f[n]) { f[n] = nd; push(n, nd); }
      }
    }
    this.fields.set(k, { ver: this.ver, f }); return f;
  }
  fieldTo(b, mode = 'f') { return b === this.dock ? this.field('dock', [cellAt(DOCK.x - 1, DOCK.z), cellAt(DOCK.x + 1, DOCK.z)], mode) : this.field('b' + b.id, b.cells, mode); }
  rectDist(u, b) { return Math.hypot(Math.max(0, Math.abs(u.x - b.x) - b.w / 2), Math.max(0, Math.abs(u.z - b.z) - b.d / 2)); }
  // one step along a field; returns the building in the way, if any
  step(u, f, mode, speed) {
    const c = cellAt(u.x, u.z), i = c % GW, j = (c / GW) | 0; let best = -1, bd = f[c];
    for (const [dx, dz] of NB) {
      if (i + dx < 0 || i + dx >= GW || j + dz < 0 || j + dz >= GH) continue;
      const n = c + dx + dz * GW;
      if (!(f[n] < bd) || this.cellCost(n, mode) === Infinity) continue;
      if (dx && dz && (this.cellCost(c + dx, mode) > 2 || this.cellCost(c + dz * GW, mode) > 2)) continue;
      bd = f[n]; best = n;
    }
    if (best < 0) return f[c] === Infinity ? 'lost' : null;
    if (mode === 'e' && this.cellCost(best, mode) > 2 && this.occ[best]) {
      const b = this.byId(this.occ[best]); if (b && this.rectDist(u, b) < 1.1) return b;
    }
    this.toward(u, cellX(best) + u.jx, cellZ(best) + u.jz, speed); return null;
  }
  toward(u, x, z, speed) {
    const dx = x - u.x, dz = z - u.z, d = Math.hypot(dx, dz), s = speed * DT;
    if (d < 1e-4) return true;
    u.yaw = Math.atan2(dx, dz); u.walk = true;
    if (d <= s) { u.x = x; u.z = z; return true; }
    u.x += dx / d * s; u.z += dz / d * s; return false;
  }
  clearLine(a, b, mode) {
    const n = Math.max(1, Math.ceil(dist(a, b)));
    for (let i = 0; i <= n; i++) if (this.cellCost(cellAt(a.x + (b.x - a.x) * i / n, a.z + (b.z - a.z) * i / n), mode) > 2) return false;
    return true;
  }
  topY(x, z) {
    const c = cellAt(x, z);
    if (this.kind[c] === WALL || this.kind[c] === GATE) { const b = this.byId(this.occ[c]); if (b && b.done && b.type === 'wall') return b.y + WALL_TOP; }
    return groundY(x, z);
  }

  // ---------- villagers ----------
  addVillager(x, z) {
    const v = { id: this.nextId++, x, z, px: x, pz: z, y: groundY(x, z), yaw: 0, hp: 30, job: null, state: 0, t: rr(this, 0, 4), carry: null, carryN: 0, inside: false, jx: rr(this, -.6, .6), jz: rr(this, -.6, .6), look: Math.floor(this.rnd() * 5), act: '', wx: x, wz: z };
    this.villagers.push(v); return v;
  }
  get housing() { return this.buildings.reduce((n, b) => n + (b.done ? DEFS[b.type].houses || 0 : 0), 0); }
  get homeless() { return Math.max(0, this.villagers.length - this.housing); }
  get jobless() { return this.villagers.filter(v => !v.job && (v.idleT || 0) > NEEDS.idleAfter).length; } // building something counts as work
  get openJobs() { return this.buildings.reduce((n, b) => n + (b.done && DEFS[b.type].workers ? Math.max(0, b.want - this.workersOf(b)) : 0), 0); }
  // fish and bananas brought in a minute, by the people working there now
  foodPerMin(type) { return this.buildings.reduce((n, b) => n + (b.type === type && b.done ? this.output(type, b.x, b.z, this.workersOf(b), b.q) || 0 : 0), 0); }
  get idle() { return this.villagers.filter(v => !v.job).length; }
  workersOf(b) { return this.villagers.filter(v => v.job === b).length; }
  setWorkers(b, n) {
    b.want = clamp(n, 0, DEFS[b.type].workers || 0);
    let extra = this.workersOf(b) - b.want;
    for (const v of this.villagers) if (extra > 0 && v.job === b) { v.job = null; v.state = 0; v.carry = null; extra--; }
    this.assign();
  }
  assign() {
    const idle = this.villagers.filter(v => !v.job); if (!idle.length) return;
    const order = ['fishing', 'banana', 'lumber', 'goldmine', 'plantation', 'distillery', 'tavern'];
    for (let round = 1; round <= 4 && idle.length; round++) for (const t of order) for (const b of this.buildings) {
      if (b.type !== t || !b.done || !idle.length || b.want < round || this.workersOf(b) >= round) continue;
      let bi = 0; idle.forEach((v, i) => { if (dist(v, b) < dist(idle[bi], b)) bi = i; });
      const v = idle.splice(bi, 1)[0]; v.job = b; v.state = 0; v.carry = null;
    }
  }
  goto(v, b, speed = 3.4) {
    if (b === this.dock ? dist(v, DOCK) < 2.6 : this.rectDist(v, b) < 2.4) return true;
    const r = this.step(v, this.fieldTo(b), 'f', speed);
    if (r === 'lost') { v.lost = (v.lost || 0) + DT; if (v.lost > 6 && !this.lostWarn) { this.lostWarn = this.time; this.lostSeen = true; this.say("Workers can't get through. Add a gate or clear a path.", 'bad', { x: v.x, z: v.z }); } } else v.lost = 0;
    return false;
  }
  hearsBell(v) {
    if (!this.bell) return false;
    if (v.x > -28 && !(this.mission >= 2 && v.z < -22)) return true;
    return this.buildings.some(b => b.type === 'watchtower' && b.done && dist(b, v) < 32) || this.units.some(u => u.side === 'e' && dist(u, v) < 9);
  }
  updateVillager(v) {
    v.walk = false; v.act = ''; v.t -= DT;
    if (this.hearsBell(v)) {
      if (v.inside) return;
      if (this.goto(v, this.buildings[0], 4.6)) { v.inside = true; v.state = 0; v.carry = null; } return;
    }
    if (v.inside) { v.inside = false; v.x = FRONT.x + v.jx * 3; v.z = FRONT.z + v.jz; v.px = v.x; v.pz = v.z; }
    const pace = 3.1 + (this.factions.dockers >= HAPPY ? .5 : this.factions.dockers <= ANGRY ? -.5 : 0);
    const b = v.job; v.idleT = b ? 0 : (v.idleT || 0) + DT;
    if (!b) {
      let site = null, sd = 60; for (const s of this.buildings) if (!s.done && s.type !== 'wall') { const d = dist(v, s); if (d < sd && s.crew < 3) { sd = d; site = s; } }
      if (site) { v.idleT = 0; site.crew++; if (this.goto(v, site, pace)) { v.act = 'hammer'; v.yaw = Math.atan2(site.x - v.x, site.z - v.z); site.hammer = (site.hammer || 0) + 1; } return; }
      if (v.t <= 0) { v.t = rr(this, 5, 12); const a = this.rnd() * 6.28, r = rr(this, 3, 12), x = clamp(4 + Math.cos(a) * r * 1.6, -20, 30), z = 12 + Math.sin(a) * r * .7; if (this.cellCost(cellAt(x, z), 'f') === 1 && this.clearLine(v, { x, z }, 'f')) { v.wx = x; v.wz = z; } else if (this.kind[cellAt(v.x, v.z)] || dist(v, { x: 4, z: 12 }) > 26) v.home = true; }
      if (v.home) { const f = this.field('plaza', [cellAt(3, 13)], 'f'); this.step(v, f, 'f', pace); if (f[cellAt(v.x, v.z)] < 4 || f[cellAt(v.x, v.z)] === Infinity) { v.home = false; v.wx = v.x; v.wz = v.z; } } else if (Math.hypot(v.x - v.wx, v.z - v.wz) > .4) { if (this.clearLine(v, { x: v.wx, z: v.wz }, 'f')) this.toward(v, v.wx, v.wz, pace * .55); else { v.wx = v.x; v.wz = v.z; } }
      return;
    }
    const P = PRODUCE[b.type], R = this.res;
    if (P) {
      if (v.state === 0 && this.goto(v, b, pace)) { v.state = 1; v.t = P.t / (b.type === 'goldmine' ? 1 : b.q) * rr(this, .85, 1.15); }
      else if (v.state === 1) { v.act = b.type === 'lumber' ? 'chop' : b.type === 'fishing' ? 'fish' : 'chop'; v.yaw = Math.atan2(b.x - v.x, b.z - v.z); if (v.t <= 0) { v.state = 2; v.carry = P.res; v.carryN = b.type === 'goldmine' ? Math.round(P.n * b.q) : P.n; } }
      else if (v.state === 2 && this.goto(v, this.dock, pace)) { R[P.res] += v.carryN; b.made = (b.made || 0) + v.carryN; if (P.res === 'gold') this.mined += v.carryN; this.emit('float', { x: v.x, z: v.z, text: `+${v.carryN} ${{ food: 'fish', fruit: 'bananas' }[P.res] || P.res}`, res: P.res }); v.carry = null; v.state = 0; }
    } else if (b.type === 'distillery') {
      if (v.state === 0 && this.goto(v, this.dock, pace)) { if (R.sugar >= DISTILL.n) { R.sugar -= DISTILL.n; v.carry = 'sugar'; v.carryN = DISTILL.n; v.state = 1; } else v.act = 'wait'; }
      else if (v.state === 1 && this.goto(v, b, pace)) { v.state = 2; v.carry = null; v.t = DISTILL.t; }
      else if (v.state === 2) { v.act = 'hammer'; v.yaw = Math.atan2(b.x - v.x, b.z - v.z); b.busy = 1; if (v.t <= 0) { v.state = 3; v.carry = 'rum'; v.carryN = DISTILL.n; } }
      else if (v.state === 3 && this.goto(v, this.dock, pace)) { R.rum += DISTILL.n; this.rumMade += DISTILL.n; b.made = (b.made || 0) + DISTILL.n; if (this.rumMade === DISTILL.n) this.say('First rum on the dock!', 'good', DOCK); this.emit('float', { x: v.x, z: v.z, text: `+${DISTILL.n} rum`, res: 'rum' }); v.carry = null; v.state = 0; }
    } else if (b.type === 'tavern') {
      if (v.state === 0) { if (b.rum < 6 && R.rum >= 2 && (this.policy === 'pour' || this.policy === 'half')) { if (this.goto(v, this.dock, pace)) { const n = Math.min(4, R.rum); R.rum -= n; v.carry = 'rum'; v.carryN = n; v.state = 1; } } else this.goto(v, b, pace); }
      else if (v.state === 1 && this.goto(v, b, pace)) { b.rum += v.carryN; v.carry = null; v.state = 0; }
    }
  }
  killVillager(v) {
    const i = this.villagers.indexOf(v); if (i < 0) return;
    this.villagers.splice(i, 1); this.deaths++; this.grief += 5; this.emit('death', { x: v.x, z: v.z, y: v.y, kind: 'villager' });
  }

  // ---------- town upkeep ----------
  every(key, period) { this.acc[key] = (this.acc[key] || 0) + DT; if (this.acc[key] >= period) { this.acc[key] -= period; return true; } return false; }
  updateTown() {
    const R = this.res, pop = this.villagers.length;
    if (this.every('assign', 1)) this.assign();
    if (this.every('stipend', 60 / STIPEND_PER_MIN) && this.phase !== 'siege') R.gold++;
    if (this.every('aid', 45) && R.timber < 8 && !this.has('lumber')) { R.timber += 15; this.say('Driftwood! The tide brings 15 timber.', 'good', DOCK); }
    const meal = pop * EAT_PER_MIN / 60 * DT, fruit = Math.min(R.fruit, Math.max(meal / 2, meal - R.food)); R.fruit -= fruit; R.food = Math.max(0, R.food - (meal - fruit)); // half and half while there are both
    this.plain = fruit > 0 && R.fruit > 0 ? Math.max(0, this.plain - DT * 4) : Math.min(NEEDS.plainAfter + NEEDS.plainEvery * NEEDS.plainMax, this.plain + DT);
    if (R.food + R.fruit <= 0) this.starving += DT; else this.starving = Math.max(0, this.starving - DT * 3);
    if (this.policy && this.every('sell', 1.2)) {
      const keep = this.policy === 'pour' ? 1e9 : this.policy === 'half' ? 6 : 0;
      if (R.rum > keep && this.phase !== 'siege') { R.rum--; R.gold += this.rumPrice; this.rumSold++; if (this.rumSold % 3 === 0) this.emit('float', { x: DOCK.x, z: 44, text: `+${this.rumPrice * 3} gold`, res: 'gold' }); }
    }
    if (this.phase !== 'siege') for (const k in TRADE) { const T = TRADE[k]; if (this.selling[k] && R[k] >= T.keep + T.n && this.every('trade' + k, T.every)) { const g = this.cratePrice(k); R[k] -= T.n; R.gold += g; this.traded += g; this.emit('float', { x: DOCK.x + { food: 3, timber: -3, fruit: 0 }[k], z: 44, text: `+${g} gold`, res: 'gold' }); } }
    for (const b of this.buildings) if (b.type === 'tavern' && b.rum > 0 && (this.acc['tav' + b.id] = (this.acc['tav' + b.id] || 0) + DT) > 9) { this.acc['tav' + b.id] = 0; b.rum--; b.made = (b.made || 0) + 1; }
    const regs = this.regulars;
    if (regs) { const w = regs * WAGE_PER_MIN / 60 * DT; if (R.gold >= w) { R.gold -= w; this.unpaid = Math.max(0, this.unpaid - DT); } else this.unpaid += DT; }
    const fed = R.food + R.fruit > 5 && this.phase !== 'siege';
    if (pop >= this.housing && this.homeless < NEEDS.campers && this.openJobs > 0 && this.morale > 45 && fed && this.every('seek', NEEDS.seek)) { this.addVillager(DOCK.x + rr(this, -1, 1), 46); this.emit('float', { x: DOCK.x, z: 46, text: 'Came for work, needs a home', res: 'pop' }); }
    if (pop < this.housing && this.morale > 35 && fed && this.every('arrive', 11)) { this.addVillager(DOCK.x + rr(this, -1, 1), 46); this.emit('float', { x: DOCK.x, z: 46, text: 'New arrival', res: 'pop' }); }
    this.updateMoods();
    if (this.starving > 0 && this.every('hungerwarn', 25)) this.say('The people are starving!', 'bad');
  }
  // What each faction likes and dislikes right now. n is points of happiness; ok: true, false, or null for not yet settled.
  opinions() {
    if (this.mission === 4) return this.pirateOpinions();
    const P = this.policy, C = this.choice, pick = (k, o, d = 0) => k == null ? d : o[k], poured = this.buildings.some(b => b.type === 'tavern' && b.rum > 0), mil = this.squads.filter(s => s.type === 'militia').length;
    const w = (text, n, ok = n > 0 ? true : n < 0 ? false : null) => ({ text, n: Math.round(n), ok });
    return {
      dockers: [w('Rum poured in the tavern', !this.has('tavern') ? 0 : P === 'sell' || !poured ? -12 : P === 'pour' ? 30 : 10), w('No farmers sent to war', -14 * mil, !mil)],
      smugglers: [w('Steal from Spain', pick(C, { raid: 32, tax: 0, pass: -28 }), C ? C === 'raid' : null), w('A tavern to plot in', this.has('tavern') ? 6 : 0), w('A cannon tower', this.has('cannon') ? 4 : 0)],
      faithful: [w('No stealing', pick(C, { raid: -30, tax: -6, pass: 22 }), C ? C === 'pass' : null), w('Less drinking', pick(P, { pour: -9, half: -3, sell: 2 })), w('Food in store for the poor', this.res.food + this.res.fruit > 25 ? 6 : 0), ...(this.mission >= 2 ? [w('Not too much greed: two gold mines at most', this.count('goldmine') > 2 ? -16 : 0, this.count('goldmine') <= 2)] : [])],
      merchants: [w('Rum sold, not drunk', pick(P, { pour: -12, half: 5, sell: 16 })), w('Lumber, fish or bananas for sale', this.selling.timber || this.selling.food || this.selling.fruit ? 5 : 0), w('Peace with Spain', pick(C, { raid: -18, tax: -5, pass: 10 }), C ? C === 'pass' : null), w('A watchtower over the goods', this.has('watchtower') ? 6 : 0), ...(this.mission >= 2 ? [w('A working gold mine', this.has('goldmine') ? 9 : 0)] : [])],
    };
  }
  pirateOpinions() {
    const P = this.policy, w = (text, n, ok = n > 0 ? true : n < 0 ? false : null) => ({ text, n: Math.round(n), ok }), pick = (k, o) => k == null ? 0 : o[k], poured = this.buildings.some(b => b.type === 'tavern' && b.rum > 0), mil = this.squads.filter(s => s.type === 'militia').length;
    const J = this.lastJob, fresh = J && this.time - J.t < 200, T = Object.values(this.temper), cross = T.filter(t => t >= 55).length, kind = T.filter(t => t < 30).length;
    return {
      dockers: [w('Rum poured in the tavern', !this.has('tavern') ? 0 : P === 'sell' || !poured ? -12 : P === 'pour' ? 30 : 10), w('No farmers sent to war', -14 * mil, !mil)],
      smugglers: [w('A crew that brings home loot', fresh ? J.ok ? 22 : 4 : -12), w('A tavern to plot in', this.has('tavern') ? 6 : 0)],
      faithful: [w('No reckless raiding', fresh ? [2, -5, -18][J.bold] : 8, !fresh || !J.bold), w('Less drinking', pick(P, { pour: -9, half: -3, sell: 2 })), w('Food in store for the poor', this.res.food + this.res.fruit > 25 ? 6 : 0)],
      merchants: [w('Neighbors who still trade with us', kind * 4 - cross * 7, cross ? false : kind ? true : null), w('Rum sold, not drunk', pick(P, { pour: -12, half: 5, sell: 16 })), w('Lumber, fish or bananas for sale', this.selling.timber || this.selling.food || this.selling.fruit ? 5 : 0), w('A watchtower over the goods', this.has('watchtower') ? 6 : 0)],
    };
  }
  // Morale is the average of the factions, weighted by how much of the town each one is.
  updateMoods() {
    const why = [], add = (l, n) => { if (Math.abs(n) >= .5) why.push([l, Math.round(n)]); };
    if (this.res.food + this.res.fruit > 0) add('Food on the table', 8); else add('Starving', -35 - this.starving / 3);
    const N = NEEDS, war = this.phase === 'siege', out = war ? 0 : this.homeless, idle = war ? 0 : Math.max(0, this.jobless - N.spare); // nobody complains about beds while Spain is shooting
    if (out) add(`${out} sleeping outside`, -Math.min(N.homeMax, out * N.home));
    if (idle) add('Not enough work', -Math.min(N.jobMax, idle * N.job));
    if (this.plain > N.plainAfter) add('Sick of fish', -Math.min(N.plainMax, (this.plain - N.plainAfter) / N.plainEvery)); else if (this.plain === 0) add('Good meals', N.variety);
    if (this.grief > 0) { this.grief = Math.max(0, this.grief - DT * .06); add('Mourning the dead', -Math.min(45, this.grief)); }
    if (this.unpaid > 5) add('Unpaid soldiers', -18);
    if (this.bell) add('Alarm bells', -4);
    this.moraleWhy = why; const base = 52 + why.reduce((s, w) => s + w[1], 0); this.wants = this.opinions(); for (const k of this.wrong || []) this.wants[k].push({ text: 'You called them traitors', n: -16, ok: false }); let m = 0;
    for (const k in FACTIONS) {
      const t = clamp(base + this.wants[k].reduce((s, w) => s + w.n, 0), 0, 100), f = this.factions[k], v = this.factions[k] = clamp(f + clamp(t - f, -1, 1) * DT * (t < f ? .6 : .7), 0, 100); m += v * FACTIONS[k].share;
      const was = this.mood[k] || 0, now = v >= HAPPY + (was > 0 ? -3 : 0) ? 1 : v <= ANGRY + (was < 0 ? 3 : 0) ? -1 : 0;
      if (now !== was) { this.mood[k] = now; if (now) this.say(`${FACTIONS[k].name} are ${now > 0 ? 'happy' : 'angry'}: ${FACTIONS[k][now > 0 ? 'happy' : 'angry'].toLowerCase()}.`, now > 0 ? 'good' : 'bad'); }
    }
    this.morale = m;
  }
  updateBuildings() {
    for (const b of [...this.buildings]) {
      const D = DEFS[b.type];
      if (!b.done) {
        const r = DT / D.time * (1 + Math.min(3, b.hammer || 0) * .35); b.progress += r; b.hp = Math.min(b.max, b.hp + b.max * .7 * r);
        if (b.progress >= 1) { b.progress = 1; b.done = true; this.ver++; this.emit('built', { b }); this.onBuilt(b); }
      }
      b.hammer = 0; b.crew = 0;
      if (b.fire > 0) {
        b.fire -= DT; this.damage(b, 5 * DT, true);
        if (b.gone) continue;
      }
      if (b.type === 'cannon' && b.done) this.fireCannon(b);
    }
  }
  onBuilt(b) {
    if (b.type === 'barracks' && !this.freeSquads) { this.freeSquads = true; this.spawnSquad('musketeer', b); this.spawnSquad('cutlass', b); this.say('Your first two squads report for duty.', 'good', b); }
    if (b.type !== 'wall') this.emit('sfx', { name: 'done' });
  }
  damage(b, n, quiet) {
    if (b.gone || b.type === 'dock') return;
    b.hp -= n; b.hitT = this.time;
    if (b.hp > 0) return;
    this.stats.lost++; this.emit('sfx', { name: 'crash' });
    if (b.type === 'mansion') { this.emit('collapse', { b }); return this.finish(false, `The mansion has fallen. ${this.enemyName} ${this.foes?.length > 1 ? 'are' : 'is'} redecorating.`); }
    if (b.type === 'goldmine') this.minesLost++;
    if (b.type !== 'wall') this.say(`${DEFS[b.type].name} destroyed!`, 'bad', b);
    this.removeBuilding(b, true);
  }

  // ---------- squads ----------
  get capacity() { return this.count('barracks') * SQUADS_PER_BARRACKS; }
  cratePrice(k) { return TRADE[k].gold + (this.factions.merchants >= HAPPY ? 1 : this.factions.merchants <= ANGRY ? -1 : 0); }
  // sell a batch right now; the governor may dip into the reserve if they insist
  batch(k) { return k === 'rum' ? { n: 5, gold: 5 * this.rumPrice } : { n: 10, gold: 10 / TRADE[k].n * this.cratePrice(k) }; }
  sellNow(k) {
    if (this.phase === 'siege') return 'No buyers during an attack'; const b = this.batch(k); if (this.res[k] < b.n) return 'Not enough to sell';
    this.res[k] -= b.n; this.res.gold += b.gold; this.traded += b.gold; this.emit('float', { x: DOCK.x, z: 44, text: `+${b.gold} gold`, res: 'gold' }); return '';
  }
  setSelling(k, on) { this.selling[k] = on; }
  get rumPrice() { return RUM_PRICE + (this.factions.merchants >= HAPPY ? 2 : this.factions.merchants <= ANGRY ? -2 : 0); }
  get regulars() { return this.squads.filter(s => s.type !== 'militia').length + (this.lent?.length || 0); }
  addUnit(type, side, x, z, sq) {
    const U = UNITS[type], hp = U.hp * (side === 'e' ? this.L.hp : 1), u = { id: this.nextId++, type, side, x, z, px: x, pz: z, y: groundY(x, z), yaw: 0, hp, max: hp, sq, cd: rr(this, 0, 1.5), mcd: 0, tgt: null, think: rr(this, 0, .5), jx: rr(this, -.6, .6), jz: rr(this, -.6, .6), act: '', at: false };
    this.units.push(u); return u;
  }
  spawnSquad(type, b, men) {
    const s = { id: this.nextId++, type, units: [], x: b.x, z: b.z, dest: null, wall: false, stance: type === 'cutlass' ? 'defend' : 'hold', fallback: null, morale: 100, routed: false, group: this.squads.length ? Math.max(...this.squads.map(q => q.group)) + 1 : 1 };
    const n = men ? men.length : UNITS[type].size;
    for (let i = 0; i < n; i++) { const p = men ? men[i] : { x: b.x + rr(this, -3, 3), z: b.z + b.d / 2 + 1.5 }; s.units.push(this.addUnit(type, 'p', p.x, p.z, s)); }
    this.squads.push(s);
    const base = men ? { x: 8, z: 13 } : { x: b.x + (type === 'cutlass' ? 4 : -4), z: b.z + b.d / 2 + 4 };
    this.orderMove(s, base.x, base.z); this.emit('squad', { s }); return s;
  }
  hire(type) {
    if (!this.has('barracks')) return 'Build a barracks first';
    if (this.regulars >= this.capacity) return this.count('barracks', false) < MAX_BARRACKS ? 'Barracks full. Build a second one for 3 more squads' : 'Both barracks are full';
    if (this.res.gold < SQUAD_COST) return 'Not enough gold';
    this.res.gold -= SQUAD_COST; this.spawnSquad(type, this.buildings.filter(b => b.type === 'barracks' && b.done).at(-1)); this.say(`${UNITS[type].name} hired: 8 men.`, 'good'); return '';
  }
  raiseMilitia() {
    const pool = this.villagers.filter(v => !v.inside || this.bell).sort((a, b) => (a.job ? 1 : 0) - (b.job ? 1 : 0)); const n = UNITS.militia.size;
    if (pool.length < n + 4) return 'Not enough villagers';
    const men = pool.slice(0, n); for (const v of men) { if (v.inside) { v.x = FRONT.x + v.jx * 3; v.z = FRONT.z; } this.villagers.splice(this.villagers.indexOf(v), 1); }
    this.spawnSquad('militia', FRONT, men); this.usedMilitia = true; this.say('Farmers with pitchforks, at your service.', 'info'); return '';
  }
  disband(s) {
    if (s.type !== 'militia') return;
    for (const u of [...s.units]) { this.addVillager(u.x, u.z); this.units.splice(this.units.indexOf(u), 1); }
    s.units = []; this.squads.splice(this.squads.indexOf(s), 1); s.gone = true;
  }
  buyPowder() {
    const p = this.powderPrice; if (this.res.gold < p) return 'Not enough gold';
    this.res.gold -= p; this.res.powder += 5; return '';
  }
  buyTimber() { if (this.res.gold < TIMBER_DEAL.gold) return 'Not enough gold'; this.res.gold -= TIMBER_DEAL.gold; this.res.timber += TIMBER_DEAL.n; return ''; }
  get powderPrice() { return this.factions.smugglers >= HAPPY ? 12 : this.factions.smugglers <= ANGRY ? 32 : 20; }
  orderMove(s, x, z, keepStance = true) {
    if (s.routed) return false;
    let c = cellAt(x, z);
    const wallAt = c => this.kind[c] === WALL && this.byId(this.occ[c])?.type === 'wall';
    s.wall = wallAt(c);
    if (!s.wall && this.cellCost(c, 'f') === Infinity) { // nearest open ground
      let b = -1, bd = 1e9; for (let n = 0; n < NC; n++) if (this.cellCost(n, 'f') === 1) { const d = Math.hypot(cellX(n) - x, cellZ(n) - z); if (d < bd) { bd = d; b = n; } }
      c = b; x = cellX(c); z = cellZ(c);
    }
    s.dest = { x, z }; s.x = x; s.z = z; s.attack = null; s.cell = c; this.slots(s); for (const u of s.units) { u.at = false; u.tgt = null; }
    return true;
  }
  slots(s) {
    const { x, z } = s.dest, spots = [];
    if (s.wall) {
      const seen = new Set([s.cell]), q = [s.cell];
      while (q.length && spots.length < s.units.length) {
        const c = q.shift(); spots.push([cellX(c) - .45, cellZ(c) + .1], [cellX(c) + .45, cellZ(c) - .1]);
        for (const n of [c + 1, c - 1, c + GW, c - GW]) if (!seen.has(n) && this.kind[n] === WALL && this.byId(this.occ[n])?.type === 'wall') { seen.add(n); q.push(n); }
      }
      for (let i = 0; spots.length < s.units.length; i++) spots.push([spots[i][0], spots[i][1] + .4]);
    } else {
      const seen = new Set();
      for (let r = 0; r < 14 && spots.length < s.units.length; r++) for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) {
        if (Math.max(Math.abs(i), Math.abs(j)) !== r || spots.length >= s.units.length) continue;
        const px = x + i * 1.55, pz = z + j * 1.55, k = i + ',' + j; if (seen.has(k) || this.cellCost(cellAt(px, pz), 'f') !== 1) continue; seen.add(k); spots.push([px, pz]);
      }
      while (spots.length < s.units.length) spots.push([x, z]);
    }
    s.units.forEach((u, i) => { u.sx = spots[i][0]; u.sz = spots[i][1]; });
  }
  orderAttack(s, target) { if (s.routed) return; this.orderMove(s, target.x, target.z); s.attack = target; }
  setStance(s, st) { s.stance = st; }
  setFallback(s, x, z) { s.fallback = { x, z }; }
  fallBack(s) { const f = s.fallback || FRONT; this.orderMove(s, f.x, f.z); s.falling = true; }
  updateSquads() {
    for (const s of [...this.squads]) {
      if (!s.units.length) { this.squads.splice(this.squads.indexOf(s), 1); s.gone = true; this.say(`${UNITS[s.type].name} wiped out!`, 'bad', { x: s.x, z: s.z }); continue; }
      let cx = 0, cz = 0; for (const u of s.units) { cx += u.x; cz += u.z; } s.cx = cx / s.units.length; s.cz = cz / s.units.length;
      if (s.ver !== this.ver) { s.ver = this.ver; const w = this.kind[s.cell] === WALL && this.byId(this.occ[s.cell])?.type === 'wall'; if (w !== s.wall || (!w && this.cellCost(s.cell, 'f') === Infinity)) this.orderMove(s, s.dest.x, s.dest.z); }
      const near = this.units.some(u => u.side === 'e' && Math.hypot(u.x - s.cx, u.z - s.cz) < 16);
      if (!near) s.morale = Math.min(100, s.morale + DT * 5); else s.morale = Math.min(100, s.morale + DT * .5);
      if (!s.routed && s.morale < 22) { this.orderMove(s, FRONT.x, FRONT.z); s.routed = true; this.say(`${UNITS[s.type].name} are running!`, 'bad', { x: s.cx, z: s.cz }); this.emit('sfx', { name: 'rout' }); }
      if (s.routed && s.morale > 65) { s.routed = false; this.say(`${UNITS[s.type].name} have rallied.`, 'good', { x: s.cx, z: s.cz }); }
      if (s.attack) { if (s.attack.hp <= 0 || s.attack.gone) s.attack = null; else if (this.every('chase' + s.id, .8)) { const t = s.attack; this.orderMove(s, t.x, t.z); s.attack = t; } }
      if (!near && !this.enemiesOnIsland && this.every('heal' + s.id, 1)) for (const u of s.units) u.hp = Math.min(u.max, u.hp + (this.factions.faithful >= HAPPY ? 3 : this.factions.faithful <= ANGRY ? .3 : 1.2));
    }
  }
  get enemiesOnIsland() { return this.units.some(u => u.side === 'e'); }
  hurt(u, n, from) {
    if (u.hp <= 0) return;
    if (u.side === 'p' && u.y > groundY(u.x, u.z) + 2.5) n *= .5;
    u.hp -= n; if (u.hp > 0) return;
    this.units.splice(this.units.indexOf(u), 1); this.emit('death', { x: u.x, z: u.z, y: u.y, kind: u.type, nat: u.nat, yaw: u.yaw });
    if (u.side === 'p') {
      const s = u.sq; s.units.splice(s.units.indexOf(u), 1); s.morale -= s.type === 'militia' ? 17 : s.type === 'cutlass' ? 9 : 11;
      if (s.type === 'militia') { this.deaths++; this.grief += 5; } else this.grief += 1;
    } else { this.kills++; if (from?.sq?.morale != null) from.sq.morale = Math.min(100, from.sq.morale + 5); }
  }
  updateUnit(u) {
    const U = UNITS[u.type]; u.walk = false; u.act = ''; u.cd -= DT; u.mcd -= DT; u.think -= DT;
    const enemy = u.side === 'e', s = u.sq;
    if (u.tgt && (u.tgt.hp <= 0 || u.tgt.inside)) u.tgt = null;
    if (u.think <= 0) {
      u.think = .4; let best = null, bd = 1e9;
      const reach = enemy ? Math.max(U.range, 8.5) : U.range ? U.range + (u.y > groundY(u.x, u.z) + 2.5 ? 6 : 0) : s.stance === 'hold' ? 3 : s.stance === 'defend' ? 11 : 28;
      for (const o of this.units) {
        if (o.side === u.side) continue; const d = dist(u, o); if (d > reach || d >= bd) continue;
        if (d > 2 && !U.range && Math.abs(o.y - u.y) > 2.5 && o.y > groundY(o.x, o.z) + 2) continue;    // can't climb after them
        if (!enemy && !U.range && Math.hypot(o.x - s.dest.x, o.z - s.dest.z) > (s.stance === 'hold' ? 6 : s.stance === 'defend' ? 14 : 60)) { if (d > 2.2) continue; }
        bd = d; best = o;
      }
      if (enemy && !best) for (const v of this.villagers) { if (v.inside) continue; const d = dist(u, v); if (d < 7 && d < bd) { bd = d; best = v; } }
      u.tgt = best;
    }
    const t = u.tgt, d = t ? dist(u, t) : 1e9, level = t ? Math.abs(t.y - u.y) < 2.6 : false;
    if (t && d < 1.75 && level) { // hand to hand
      u.yaw = Math.atan2(t.x - u.x, t.z - u.z); u.act = 'melee';
      if (u.mcd <= 0) { u.mcd = U.mrate * rr(this, .85, 1.15); u.swing = this.time; const n = U.melee * rr(this, .7, 1.3); if (t.sq !== undefined) this.hurt(t, n, u); else { t.hp -= n; if (t.hp <= 0) this.killVillager(t); } this.every('clash', .3) && this.emit('sfx', { name: 'clash', x: u.x, z: u.z }); }
      return;
    }
    const range = U.range + (!enemy && u.y > groundY(u.x, u.z) + 2.5 ? 6 : 0);
    if (enemy) {
      if (this.retreating) { const l = u.home, f = this.field('l' + cellAt(l.x, l.z), [cellAt(l.x, l.z)], 'e'); if (dist(u, l) < 3) { u.hp = 0; this.units.splice(this.units.indexOf(u), 1); } else { const b = this.step(u, f, 'e', U.speed * 1.35); if (b && b.id) this.strike(u, b, U); } return; }
      if (t && U.range && d < range) { this.shoot(u, t, d, range); return; }
      if (t && d < 8.5 && level && this.clearLine(u, t, 'f')) { this.toward(u, t.x, t.z, U.speed); return; }
      const goal = this.goalFor(u);
      if (this.rectDist(u, goal) < 1.6) { this.strike(u, goal, U); return; }
      const b = this.step(u, this.fieldTo(goal, 'e'), 'e', U.speed);
      if (b && b.id) this.strike(u, b, U);
      else if (u.torch === undefined || this.time - u.torch > 7) for (const q of this.buildings) if (q.type !== 'wall' && q.type !== 'gate' && q.type !== 'mansion' && q.fire <= 0 && this.rectDist(u, q) < 3) { q.fire = 14; u.torch = this.time; this.emit('sfx', { name: 'fire', x: q.x, z: q.z }); break; }
      return;
    }
    const slotD = Math.hypot(u.sx - u.x, u.sz - u.z); if (slotD < .6) u.at = true;
    if (t && U.range && d < range && (u.at || slotD < 2.5) && !s.routed) { this.shoot(u, t, d, range); return; }
    if (t && !U.range && !s.routed && (u.at || s.attack || s.stance === 'chase' || slotD < 12) && this.clearLine(u, t, s.wall ? 'w' : 'f')) { this.toward(u, t.x, t.z, U.speed); return; }
    if (slotD > .15) {
      const sp = U.speed * (s.routed ? 1.25 : 1) * (slotD < 1.2 ? .7 : 1), mode = s.wall ? 'w' : 'f', slot = { x: u.sx, z: u.sz };
      if (slotD < 9 && this.clearLine(u, slot, mode)) this.toward(u, u.sx, u.sz, sp);
      else { const r = this.step(u, this.field('s' + s.cell, [s.cell], mode), mode, sp); if (cellAt(u.x, u.z) === s.cell || !u.walk) this.toward(u, u.sx, u.sz, sp * .5); if (r === 'lost' && this.time - (s.lostT || -99) > 12) { s.lostT = this.time; this.lostSeen = true; this.say(`${UNITS[s.type].name} can't get there. Is a wall in the way?`, 'bad', { x: u.x, z: u.z }); } }
    } else if (t) u.yaw = Math.atan2(t.x - u.x, t.z - u.z);
  }
  goalFor(u) {
    if (u.grp === 'north') { let m = null; for (const b of this.buildings) if (b.type === 'goldmine' && (!m || dist(b, u) < dist(m, u))) m = b; if (m) return m; }
    if (u.grp === 'west' && !u.passed) { const p = this.buildings.find(b => b.type === 'plantation'); if (p) return p; u.passed = true; }
    return this.buildings[0];
  }
  strike(u, b, U) {
    u.act = 'melee'; u.yaw = Math.atan2(b.x - u.x, b.z - u.z);
    if (u.mcd <= 0) { u.mcd = U.mrate; u.swing = this.time; this.damage(b, U.melee * .5); if (b.type !== 'wall' && b.type !== 'gate' && b.type !== 'mansion' && b.fire <= 0) b.fire = 14; if (this.every('clash', .4)) this.emit('sfx', { name: 'hit', x: u.x, z: u.z }); }
  }
  shoot(u, t, d, range) {
    u.yaw = Math.atan2(t.x - u.x, t.z - u.z); u.act = 'aim'; if (u.cd > 0) return;
    const U = UNITS[u.type]; u.cd = U.reload * rr(this, .85, 1.15); u.shotT = this.time;
    this.emit('shot', { x: u.x, z: u.z, y: u.y, tx: t.x, tz: t.z, ty: t.y });
    if (this.rnd() < clamp(1 - d / range * .5, .3, .95)) { const n = U.dmg * rr(this, .8, 1.2); if (t.sq !== undefined) this.hurt(t, n, u); else { t.hp -= n; if (t.hp <= 0) this.killVillager(t); } }
  }
  separate() {
    const U = this.units;
    for (let i = 0; i < U.length; i++) for (let j = i + 1; j < U.length; j++) {
      const a = U[i], b = U[j], dx = b.x - a.x, dz = b.z - a.z; if (Math.abs(dx) > .8 || Math.abs(dz) > .8) continue;
      if (a.side === 'p' && a.at && b.side === 'p' && b.at) continue;
      const d = Math.hypot(dx, dz) || .01; if (d > .8) continue; const k = (.8 - d) * .25 / d;
      for (const [u, s] of [[a, -1], [b, 1]]) { const nx = u.x + dx * k * s, nz = u.z + dz * k * s, m = u.side === 'e' ? 'f' : u.sq?.wall ? 'w' : 'f'; if (this.cellCost(cellAt(nx, nz), m) <= 2) { u.x = nx; u.z = nz; } }
    }
  }

  // ---------- cannons and ships ----------
  fireCannon(b) {
    b.cd -= DT; if (b.cd > 0) return;
    const boats = this.boats.filter(o => dist(o, b) < CANNON.range).map(o => [o, 3 - dist(o, b) / 100]);
    const men = this.units.filter(u => u.side === 'e' && dist(u, b) < CANNON.range && dist(u, b) > 5).map(u => [u, 2 - dist(u, b) / 100]);
    const ships = this.ships.filter(o => o.hp > 0 && dist(o, b) < CANNON.range).map(o => [o, 1 - dist(o, b) / 100]);
    const all = [...boats, ...men, ...ships]; if (!all.length) return;
    if (this.res.powder < 1) { b.cd = 2; if (this.every('nopowder', 6)) this.say('Cannons are out of gunpowder!', 'bad', b); return; }
    const t = all.reduce((m, o) => o[1] > m[1] ? o : m)[0], miss = rr(this, 0, 3.4), a = this.rnd() * 6.28, T = clamp(dist(b, t) / 30, .5, 1.6);
    const lead = t.vx !== undefined ? T : 0;
    this.res.powder--; b.cd = CANNON.reload * rr(this, .9, 1.1); b.aim = Math.atan2(t.x - b.x, t.z - b.z);
    this.ball(b.x, b.y + 8.6 * SIZE, b.z, t.x + (t.vx || 0) * lead + Math.cos(a) * miss, t.z + (t.vz || 0) * lead + Math.sin(a) * miss, T, 'p');
  }
  ball(x, y, z, tx, tz, T, side) { this.balls.push({ x, y, z, tx, tz, ty: Math.max(0, groundY(tx, tz)), t: 0, T, side }); this.emit('cannon', { x, y, z, tx, tz }); }
  updateBalls() {
    for (const o of [...this.balls]) {
      o.t += DT; if (o.t < o.T) continue;
      this.balls.splice(this.balls.indexOf(o), 1); const at = { x: o.tx, z: o.tz }, wet = H(o.tx, o.tz) < 0; this.emit('boom', { x: o.tx, z: o.tz, y: o.ty, wet });
      if (o.side === 'p') {
        for (const s of this.ships) if (s.hp > 0 && dist(s, at) < 7) { s.hp -= CANNON.ship; if (s.hp <= 0) { this.say(`A ${NATIONS[s.nat || 'spain'].adj} ship is sinking${s.crew > 0 ? ' with troops aboard' : ''}!`, 'good', s); this.emit('sfx', { name: 'crash' }); s.sink = 0; s.crew = 0; } }
        for (const b of [...this.boats]) if (dist(b, at) < CANNON.splash + .6) { this.boats.splice(this.boats.indexOf(b), 1); this.kills += b.crew.length; this.emit('sunk', { x: b.x, z: b.z }); }
        for (const u of [...this.units]) if (u.side === 'e') { const d = dist(u, at); if (d < CANNON.splash) this.hurt(u, CANNON.dmg * (1 - d / CANNON.splash * .5), null); }
      } else {
        for (const b of [...this.buildings]) if (this.rectDist(at, b) < 1.6) this.damage(b, SHIP.dmg * (b.type === 'mansion' ? .5 : 1));
        for (const u of [...this.units]) if (u.side === 'p' && dist(u, at) < 2.4) this.hurt(u, 26, null);
        for (const v of [...this.villagers]) if (!v.inside && dist(v, at) < 2.2) { v.hp -= 26; if (v.hp <= 0) this.killVillager(v); }
      }
    }
  }
  get enemyName() { return this.foes?.length ? names(this.foes) : 'Spain'; }
  sendOff(s) { const a = FLANKS[s.grp]?.away || [0, 110]; s.state = 'leave'; s.tx = s.x + a[0]; s.tz = s.z + a[1]; }
  // still sneaking up: not shown on the small map yet
  hidden(o) { return o.grp === this.side && !this.westSpotted; }
  spawnShip(x, z, tx, tz, crew, landings, grp) { this.ships.push({ id: this.nextId++, x, z, px: x, pz: z, tx, tz, hp: SHIP.hp * this.L.hull, max: SHIP.hp * this.L.hull, crew, landings, grp, nat: nationAt(this, grp, this.ships.length), state: 'sail', t: 0, cd: 2 + this.rnd() * 3, launch: 0, yaw: Math.atan2(tx - x, tz - z), vx: 0, vz: 0 }); this.enemyTotal += crew; }
  updateShips() {
    for (const s of [...this.ships]) {
      s.px = s.x; s.pz = s.z; s.vx = s.vz = 0;
      if (s.hp <= 0) { s.sink += DT; if (s.sink > 9) this.ships.splice(this.ships.indexOf(s), 1); continue; }
      if (s.state === 'sail' || s.state === 'leave') {
        const d = Math.hypot(s.tx - s.x, s.tz - s.z), v = Math.min(5.2, 1 + d * .25);
        if (d < .6) { if (s.state === 'leave') { this.ships.splice(this.ships.indexOf(s), 1); continue; } s.state = 'bombard'; s.t = 0; }
        else { s.vx = (s.tx - s.x) / d * v; s.vz = (s.tz - s.z) / d * v; s.x += s.vx * DT; s.z += s.vz * DT; s.yaw = Math.atan2(s.vx, s.vz); }
      } else {
        s.t += DT; s.cd -= DT;
        if (s.cd <= 0) {
          s.cd = SHIP.reload * rr(this, .8, 1.3); let best = null, bs = -1e9;
          for (const b of this.buildings) { const d = dist(b, s); if (d > SHIP.range) continue; const v = -d + this.rnd() * 30 + (b.type === 'cannon' ? 14 : b.type === 'wall' ? -6 : 0); if (v > bs) { bs = v; best = b; } }
          if (best) { const m = 4.5; this.ball(s.x, 3, s.z, best.x + rr(this, -m, m), best.z + rr(this, -m, m), clamp(dist(s, best) / 28, .8, 2), 'e'); if (!this.firstShot) { this.firstShot = true; if (!this.sighted) this.say('CANNON FIRE! Nobody saw them coming.', 'bad', best); this.emit('music', { name: 'battle' }); } }
        }
        if (s.t > (s.grp !== 'dock' ? 6 : SHIP.bombard) && s.crew > 0) {
          s.launch -= DT;
          if (s.launch <= 0) {
            s.launch = 5; const n = Math.min(5, s.crew), l = s.landings[(s.lc = (s.lc || 0) + 1) % s.landings.length]; s.crew -= n;
            const crew = []; for (let i = 0; i < n; i++) crew.push(i % 5 < 2 ? 'marine' : 'sailor');
            this.boats.push({ id: this.nextId++, x: s.x, z: s.z, px: s.x, pz: s.z, l, crew, grp: s.grp, nat: s.nat, yaw: 0, vx: 0, vz: 0 }); this.emit('sfx', { name: 'boats' });
          }
        }
        if (this.retreating) this.sendOff(s);
      }
    }
    for (const b of [...this.boats]) {
      b.px = b.x; b.pz = b.z; const d = dist(b, b.l), v = 5; b.vx = (b.l.x - b.x) / d * v; b.vz = (b.l.z - b.z) / d * v; b.yaw = Math.atan2(b.vx, b.vz);
      if (d < 1.6) {
        this.boats.splice(this.boats.indexOf(b), 1); this.emit('landed', { x: b.x, z: b.z, yaw: b.yaw });
        for (const t of b.crew) { const u = this.addUnit(t, 'e', b.l.x + rr(this, -1, 1), b.l.z + rr(this, -1, 1)); u.sq = null; u.grp = b.grp; u.nat = b.nat; u.home = b.l; }
        if (b.grp === 'dock' && !this.dockLanded) { this.dockLanded = true; this.say('They are landing at the harbor!', 'bad', b.l); this.emit('sfx', { name: 'horn' }); }
        continue;
      }
      b.x += b.vx * DT; b.z += b.vz * DT;
    }
  }

  // ---------- the mission ----------
  setPolicy(p) { this.policy = p; }
  choose(id) {
    if (this.phase !== 'offer') return; const C = CHOICES[id]; this.choice = id; this.res.gold += C.gold; this.res.cannons += C.cannons; this.infamy = C.infamy;
    const F = this.factions, J = { raid: { smugglers: 25, faithful: -20, merchants: -10 }, tax: { merchants: -4, faithful: -4 }, pass: { smugglers: -25, faithful: 20, merchants: 8 } }[id]; for (const k in J) F[k] = clamp(F[k] + J[k], 0, 100); // the news lands at once; feelings then settle
    this.phase = 'prep'; this.timer = PREP_TIME; this.emit('choice', { id }); this.emit('music', { name: 'tense' });
  }
  startNow() { if (this.phase === 'prep') { this.timer = Math.min(this.timer, 3); } }
  // what is coming in this attack, whichever mission it is
  get wave() {
    const k = this.L.crew * this.grow, more = this.moreShips + (this.grow >= GROW.ship ? 1 : 0), C = CHOICES[this.choice], w = this.mission === 4 ? fleet(this) : this.mission === 3 ? (this.trapAt ? TRAPS[this.trapAt === 'dock' ? 'dock' : 'beach'] : WAVES3[this.raid]) : this.mission === 2 ? WAVES[this.raid] : { ships: C.ships, crew: C.crew, flank: 1, flankCrew: C.west, flankAt: 78 };
    return { ...w, ships: w.ships && w.ships + more, crew: Math.round(w.crew * k), flank: w.flank > 1 ? w.flank + this.moreShips : w.flank, flankCrew: Math.round(w.flankCrew * k), third: w.third || 0, thirdCrew: Math.round((w.thirdCrew || 0) * k) };
  }
  // seconds until Spain attacks anyway, or null when they wait for the gold
  get patience() { if (this.mission === 3) return this.trapAt ? null : Math.max(0, WAVES3[this.raid].after[this.level] - this.townT); return this.mission === 2 && this.L.wait ? Math.max(0, this.L.wait + (this.raid ? 0 : 120) - this.townT) : null; }
  // is there another attack after this one?
  get more() { return this.mission === 2 ? this.raid < WAVES.length - 1 || this.mined < GOLD_GOAL : this.mission === 3 ? this.raid === 0 : this.mission === 4 && !this.final; }
  get night() { return this.mission >= 2 && !!this.wave?.night && (this.phase === 'prep' || this.phase === 'siege'); }
  westTower() { return this.buildings.some(b => b.type === 'watchtower' && b.done && dist(b, FLANKS[this.side].at) < 38); }
  spotWest(early) {
    if (this.westSpotted) return; this.westSpotted = true; this.westEarly = early;
    this.emit('west', { early, side: this.side, x: FLANKS[this.side].at.x, z: FLANKS[this.side].at.z }); this.emit('sfx', { name: 'horn' });
  }
  updateMission() {
    if (this.mission === 4) { if (this.phase === 'town') this.townT += DT; updateCrew(this); }
    if (this.mission === 3) { if (this.phase === 'town') updateRat(this); else if (this.phase !== 'offer') { this.rat = null; this.clues = []; } }
    if (this.phase === 'town' && this.mission === 4) { /* the neighbors decide */ } else if (this.phase === 'town' && this.mission >= 2) {
      this.townT += DT; if (this.mission === 3 ? this.patience === 0 : (this.mined >= this.wave.at && this.has('goldmine')) || this.patience === 0) { if (this.mission === 3) this.side = this.raid ? 'west' : this.weakBeach(); this.brace(); }
    } else if (this.phase === 'town') {
      if (this.stage === 1 && this.has('fishing') && this.has('lumber') && this.has('shack', 5)) { this.stage = 2; this.emit('stage', { n: 2 }); }
      if (this.stage === 2) {
        const ready = this.has('plantation') && this.has('distillery') && this.has('tavern') && this.policy && this.rumMade >= RUM_GOAL;
        if (ready) { this.stage = 3; this.emit('stage', { n: 3 }); }
      }
      if (this.stage === 3) { // soldiers are raised and drilled in peacetime; the countdown itself is short
        this.stageT = this.has('barracks') ? this.stageT + DT : 0;
        if (this.stageT > (this.squads.some(q => q.placed) ? 10 : 45)) { this.phase = 'offer'; this.emit('offer'); }
      }
    } else if (this.phase === 'prep') {
      this.timer -= DT;
      if (this.timer < SIGHT_TIME && !this.sighted && this.has('watchtower')) { this.sighted = true; const n = this.wave.ships; this.emit('sighted', { n, side: this.side }); this.emit('sfx', { name: 'horn' }); }
      if (this.timer <= 0) this.beginSiege();
    } else if (this.phase === 'siege') {
      this.siegeT += DT; const C = this.wave;
      if (!this.sighted && this.has('watchtower')) { this.sighted = true; this.emit('sighted', { n: C.ships, side: this.side }); }
      if (!this.westSpawned && this.siegeT > C.flankAt) { this.westSpawned = true; const F = FLANKS[this.side]; for (let i = 0; i < C.flank; i++) this.spawnShip(...F.from(i), C.flankCrew, F.lands, this.side); }
      if (C.third && !this.thirdDone && this.siegeT > C.thirdAt) { this.thirdDone = true; const k = this.side === 'west' ? 'north' : 'west', F = FLANKS[k]; for (let i = 0; i < C.third; i++) this.spawnShip(...F.from(i), C.thirdCrew, F.lands, k); this.emit('third', { side: k, x: F.at.x, z: F.at.z }); this.emit('sfx', { name: 'horn' }); }
      if (C.flank && this.westSpawned && !this.westSpotted) {
        if (this.westTower()) this.spotWest(true);
        else if (this.units.some(u => u.grp === this.side && (this.buildings.some(b => b.fire > 0 && dist(b, u) < 14) || this.units.some(p => p.side === 'p' && dist(p, u) < 18) || (this.side === 'west' ? u.x > -24 : u.z > -30)))) this.spotWest(false);
      }
      const foes = this.units.filter(u => u.side === 'e').length, aboard = this.boats.length + this.ships.filter(s => s.crew > 0).length;
      if (!this.retreating && this.westSpawned && (this.thirdDone || !C.third) && !aboard && (foes <= Math.max(1, Math.floor(this.enemyTotal * .13)) || this.siegeT > 540)) { this.retreating = true; this.say('They are running for the boats!', 'good'); this.emit('sfx', { name: 'cheer' }); }
      if (this.retreating && !foes && this.more) this.repelled();
      else if (this.retreating && !foes) { this.bell = false; this.finish(true, `${this.enemyName} ${this.foes?.length > 1 ? 'retreat' : 'retreats'}. You had it under control the whole time, obviously.`); }
    }
    if (this.morale <= 1 && !this.over) this.finish(false, 'The villagers put you back in the rowboat. They kept the hat.');
  }
  // one attack beaten, more to come: back to running the town
  repelled() {
    if (this.mission === 4) beaten(this);
    this.bell = this.retreating = false; this.phase = 'town'; this.townT = 0; const again = this.mission === 2 && this.raid === WAVES.length - 1; if (!again) this.raid++; this.stage = this.raid + 1; for (const s of this.ships) if (s.hp > 0) this.sendOff(s);
    this.emit('repelled', { raid: this.raid, again }); this.emit('music', { name: 'calm' });
  }
  // an attack is on its way: start the countdown
  brace(secs = PREP_TIME) {
    this.phase = 'prep'; this.timer = secs; this.infamy = this.wave.infamy; this.sighted = this.westSpotted = this.westSpawned = this.dockLanded = this.firstShot = this.thirdDone = false; this.emit('warn', { raid: this.raid, side: this.side, trap: this.trapAt }); this.emit('music', { name: 'tense' });
  }
  // the beach with fewer towers and soldiers near it
  guard(k) { const a = k === 'dock' ? { x: 2, z: 26 } : FLANKS[k].at; return { towers: this.buildings.filter(b => b.type === 'cannon' && b.done && dist(b, a) < 42).length, men: this.units.filter(u => u.side === 'p' && dist(u, a) < 32).length }; }
  weakBeach() { const v = k => { const g = this.guard(k); return g.towers * 10 + g.men; }; return v('west') <= v('north') ? 'west' : 'north'; }
  // the caught traitor writes one last letter: Spain will land where you say
  setTrap(k) { if (this.phase !== 'offer' || this.mission !== 3) return; this.trapAt = k; this.raid = 1; this.side = k === 'dock' ? 'west' : k; this.brace(TRAP_TIME); }
  beginSiege() {
    const C = this.wave; this.phase = 'siege'; this.siegeT = 0; this.enemyTotal = 0; this.emit('siege');
    if (this.sighted) { this.bell = true; this.emit('sfx', { name: 'bell' }); }
    const xs = !C.ships ? [] : C.ships === 1 ? [3] : C.ships === 2 ? [-12, 18] : C.ships === 3 ? [-19, 3, 25] : [-30, -9, 12, 33];
    xs.forEach((x, i) => this.spawnShip(x * 1.6, 175 + i * 7, x, 69 + (i % 2) * 3, C.crew, LANDINGS.slice(i % 2, i % 2 + 3), 'dock'));
  }
  toggleBell() { this.bell = !this.bell; this.emit('sfx', { name: this.bell ? 'bell' : 'done' }); }
  finish(won, text) {
    if (this.over) return; this.over = true; this.phase = won ? 'won' : 'lost';
    this.result = { won, text, medals: { bloodless: won && this.deaths === 0, volunteers: won && !this.usedMilitia, greedy: won && this.choice === 'raid', vault: won && this.mission === 2 && !this.minesLost, diplomat: won && this.mission === 4 && Object.values(this.temper).filter(t => t < 30).length >= 1, sleuth: won && this.mission === 3 && this.caught && !this.wrong.length } };
    this.emit('over', this.result);
  }
  objectives() {
    const c = (t, n, w) => ({ text: w, done: this.has(t, n), n: Math.min(n, this.count(t)), of: n });
    if (this.mission === 4 && this.phase === 'town') {
      const goal = { text: `Bring home ${PLUNDER_GOAL.toLocaleString('en-US')} gold in plunder`, done: this.plunder >= PLUNDER_GOAL, n: Math.min(PLUNDER_GOAL, Math.floor(this.plunder)), of: PLUNDER_GOAL }, cross = Object.keys(NATIONS).filter(k => this.temper[k] >= 55);
      return this.crew ? { title: 'Letters of Marque', list: [goal, ...cross.map(k => ({ text: `${NATIONS[k].name}: ${mood(this.temper[k]).toLowerCase()}`, done: false }))] } : { title: 'Be a pirate again', list: [c('cove', 1, 'Build a Pirate Cove'), goal] };
    }
    if (this.mission === 4 && this.phase === 'prep') { const w = this.wave, n = (k, x) => ({ text: `${k}: ${x} ship${x > 1 ? 's' : ''}`, done: false }), S = { west: 'West beach', north: 'North beach' }; return { title: this.final ? 'Everyone at once' : `${this.enemyName} ${this.foes[0] === 'dutch' ? 'are' : 'is'} coming`, list: [...(w.ships ? [n('Harbor', w.ships)] : []), ...(w.flank ? [n(S[this.side], w.flank)] : []), ...(w.third ? [n(S[this.side === 'west' ? 'north' : 'west'], w.third)] : [])] }; }
    if (this.mission === 3 && this.phase === 'offer') return { title: 'Caught!', list: [{ text: 'Choose where Spain lands', done: false }] };
    if (this.mission === 3 && this.phase === 'town') {
      const p = this.patience, n = this.notes.length, at = `${Math.floor(p / 60)}:${String(Math.floor(p % 60)).padStart(2, '0')}`;
      return { title: 'Smoke out the rat', list: [{ text: 'Find clues', done: n >= RAT.need, n: Math.min(n, RAT.need), of: RAT.need }, { text: 'Name the traitor', done: false }, { text: `${this.raid ? 'The armada' : 'A raid'} comes in ${at}`, done: false }] };
    }
    if (this.mission === 3 && this.phase === 'prep') {
      const w = this.wave, N = { west: 'West beach', north: 'North beach' }, sh = (k, n) => ({ text: `${k}: ${n} ship${n > 1 ? 's' : ''}`, done: false }), L = []; if (w.ships) L.push(sh('Harbor', w.ships)); if (w.flank) L.push(sh(N[this.side], w.flank)); if (w.third) L.push(sh(N[this.side === 'west' ? 'north' : 'west'], w.third));
      return { title: this.trapAt ? 'Set the trap' : this.raid ? 'The armada' : 'Night raid', list: L };
    }
    if (this.mission === 2 && this.phase === 'town') {
      const dug = { text: `Dig up ${GOLD_GOAL} gold`, done: this.mined >= GOLD_GOAL, n: Math.min(GOLD_GOAL, this.mined), of: GOLD_GOAL };
      const p = this.patience, late = p === null ? [] : [{ text: `Spain comes in ${Math.floor(p / 60)}:${String(Math.floor(p % 60)).padStart(2, '0')}, or sooner`, done: false }];
      return this.raid === 0 ? { title: 'Strike gold', list: [c('goldmine', 1, 'Open a gold mine'), { text: 'Get the first gold to the dock', done: this.mined >= WAVES[0].at, n: Math.min(WAVES[0].at, this.mined), of: WAVES[0].at }, ...late] } : { title: 'Fill the vault', list: [dug, { text: 'Guard the mine and the harbor', done: false }, ...late] };
    }
    if (this.mission === 2 && this.phase === 'prep') return { title: this.raid === 0 ? 'Night raid' : this.raid === 1 ? 'They want the gold' : 'The treasure fleet', list: [{ text: `North beach: ${this.wave.flank} ship${this.wave.flank > 1 ? 's' : ''}`, done: false }, ...(this.wave.ships ? [{ text: `Harbor: ${this.wave.ships} ship${this.wave.ships > 1 ? 's' : ''}`, done: false }] : []), { text: 'A squad near the mine', done: this.squads.some(s => s.dest && s.dest.z < -18) }] };
    if (this.phase === 'town' && this.stage === 1) return { title: 'Get them fed', list: [c('fishing', 1, 'Build a fishing hut'), c('lumber', 1, 'Build a lumber camp'), c('shack', 5, 'Have five shacks')] };
    if (this.phase === 'town' && this.stage === 3) return { title: 'Get them armed', list: [c('barracks', 1, 'Build a barracks'), { text: 'Tell your soldiers where to stand', done: this.squads.some(s => s.placed) }] };
    if (this.phase === 'town') return { title: 'Get them drunk', list: [c('plantation', 1, 'Build a sugar plantation'), c('distillery', 1, 'Build a distillery'), c('tavern', 1, 'Build a tavern'), { text: `Make ${RUM_GOAL} rum`, done: this.rumMade >= RUM_GOAL, n: Math.min(RUM_GOAL, this.rumMade), of: RUM_GOAL }, { text: 'Decide: sell it or pour it', done: !!this.policy }] };
    if (this.phase === 'offer') return { title: 'A visitor', list: [{ text: 'Answer the Smuggler Queen', done: false }] };
    if (this.phase === 'prep') return { title: 'Spain is coming', list: [{ text: 'Station every squad', done: this.squads.length > 0 && this.squads.every(s => s.placed) }, c('cannon', 1, 'Build a cannon tower'), c('watchtower', 1, 'Build a watchtower'), { text: 'Set a fallback point', done: this.squads.some(s => s.fallback) }] };
    if (this.phase === 'siege') return { title: 'Hold the island', list: [{ text: 'Keep the mansion standing', done: false }, { text: this.retreating ? 'See them off' : 'Break the landing', done: false }] };
    return { title: 'Mission complete', list: [] };
  }

  tick() {
    if (this.over) { this.time += DT; this.balls.length = 0; return; }
    if (this.phase === 'offer') return; // the world waits for your answer
    this.time += DT; if (this.lostWarn && this.time - this.lostWarn > 40) this.lostWarn = 0;
    for (const v of this.villagers) { v.px = v.x; v.pz = v.z; } for (const u of this.units) { u.px = u.x; u.pz = u.z; }
    for (const v of [...this.villagers]) { this.updateVillager(v); v.y = groundY(v.x, v.z); }
    this.updateTown(); this.updateBuildings(); this.updateSquads();
    for (const u of [...this.units]) if (u.hp > 0) { this.updateUnit(u); const ty = u.side === 'p' ? this.topY(u.x, u.z) : groundY(u.x, u.z); u.y += clamp(ty - u.y, -.9, .7); }
    this.separate(); this.updateShips(); this.updateBalls(); this.updateMission();
  }
  drain() { const e = this.events; this.events = []; return e; }
}
function rr(s, a, b) { return a + s.rnd() * (b - a); }
