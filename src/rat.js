// Mission 3: the traitor. One faction, different every game, slips out to do damage and leaves clues.
import { FACTIONS, RAT, DEFS } from './data.js';
import { clamp } from './terrain.js';
const DT = .1, dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
// Each clue fits exactly two factions. Two different honest clues are enough to name the traitor.
export const CLUES = [
  { fits: ['dockers', 'smugglers'], what: 'A boot print in fresh tar', means: 'Someone who works around boats.' },
  { fits: ['dockers', 'faithful'], what: 'A glove, darned three times', means: 'Someone who mends things. The others would buy new, or steal new.' },
  { fits: ['dockers', 'merchants'], what: 'Half a cargo list', means: 'Someone who loads the crates, or counts them.' },
  { fits: ['smugglers', 'faithful'], what: 'A candle burned down to the end', means: 'Someone who is up at midnight, praying or worse.' },
  { fits: ['smugglers', 'merchants'], what: 'A shiny Spanish coin', means: 'Someone who asks what a thing pays.' },
  { fits: ['faithful', 'merchants'], what: 'A note in lovely handwriting', means: 'Someone who can write.' },
];
export const TRAITORS = { dockers: 'Old Nettle, who runs the crane', smugglers: "Quill, the Smuggler Queen's bookkeeper", faithful: 'Deacon Crumb, keeper of the list', merchants: 'Penny Farthingale, of the counting house' };

export function startRat(s) {
  const K = Object.keys(FACTIONS); s.traitor = K[Math.floor(s.rnd() * K.length)]; s.bag = CLUES.map((c, i) => i).filter(i => CLUES[i].fits.includes(s.traitor)).sort(() => s.rnd() - .5);
  s.rat = null; s.ratT = RAT.first; s.clues = []; s.notes = []; s.strikes = 0; s.foiled = 0; s.wrong = []; s.caught = false; s.trapAt = null; s.accT = 0; s.chaser = null;
}
const jobs = s => {
  const out = [], own = s.buildings.filter(b => b.done && DEFS[b.type].cat && b.type !== 'wall' && b.type !== 'gate');
  for (const b of own) if (b.type !== 'cannon' && b.fire <= 0) out.push({ kind: 'fire', b }); for (const b of own) if (b.type === 'cannon' && b.hp > b.max * .5) out.push({ kind: 'tower', b });
  if (s.res.powder >= 10) out.push({ kind: 'powder' }, { kind: 'powder' }); if (s.res.food + s.res.fruit >= 60) out.push({ kind: 'food' }, { kind: 'food' }); if (s.res.gold >= 150) out.push({ kind: 'gold' }, { kind: 'gold' }); return out;
};
const site = (s, r) => r.target ? s.byId(r.target) : s.dock;
function sneakOut(s) {
  const all = jobs(s), kinds = [...new Set(all.map(j => j.kind))].filter(k => k !== s.lastJob); if (!kinds.length) { s.ratT = 10; return; }
  const kind = kinds[Math.floor(s.rnd() * kinds.length)], L = all.filter(j => j.kind === kind), j = L[Math.floor(s.rnd() * L.length)], to = j.b || s.dock, f = s.fieldTo(to);
  // comes out of somebody's front door, a fair walk away
  const doors = s.buildings.filter(b => b.type === 'shack' && b.done && b !== to).map(b => { const c = s.openCell(b.x, b.z); return { ...c, far: f[c.c] }; }).filter(d => d.far > 7 && d.far < 90), d = doors[Math.floor(s.rnd() * doors.length)]; if (!d) { s.ratT = 8; return; }
  s.lastJob = kind; s.rat = { id: s.nextId++, x: d.x, z: d.z, px: d.x, pz: d.z, y: 0, yaw: 0, look: 0, kind, target: j.b ? j.b.id : 0, t: 0, work: 0, seen: false, jx: 0, jz: 0 }; s.chaser = null;
}
function gone(s, wait) { s.emit('puff', { x: s.rat.x, z: s.rat.z }); s.rat = null; s.chaser = null; s.ratT = wait; }
function clueFor(s, sure) {
  if (!sure && s.rnd() < RAT.lies[s.level]) { const L = CLUES.map((c, i) => i).filter(i => !CLUES[i].fits.includes(s.traitor)); return L[Math.floor(s.rnd() * L.length)]; }
  const i = s.bag.shift(); s.bag.push(i); return i;
}
function note(s, i, sure) { s.notes.push({ i, sure }); s.emit('clue', { i, sure }); }
function strike(s) {
  const r = s.rat, b = site(s, r), R = s.res; let text;
  if (r.kind === 'fire') { b.fire = 18; text = `Someone set fire to the ${DEFS[b.type].name}!`; }
  else if (r.kind === 'tower') { s.damage(b, b.max * .4, true); text = 'Someone wrecked a Cannon Tower!'; }
  else if (r.kind === 'powder') { const n = Math.ceil(R.powder * .5); R.powder -= n; text = `Someone tipped ${n} gunpowder into the sea!`; }
  else if (r.kind === 'food') { const n = Math.floor(Math.min(120, R.food * .4)), m = Math.floor(Math.min(80, R.fruit * .4)); R.food -= n; R.fruit -= m; text = `Someone spoiled ${n + m} food!`; }
  else { const n = Math.floor(Math.min(350, R.gold * .25)); R.gold -= n; text = `Someone stole ${n} gold!`; }
  s.strikes++; s.clues.push({ id: s.nextId++, x: r.x, z: r.z, i: clueFor(s, false), t: RAT.clueTime }); s.emit('sabotage', { kind: r.kind, text, x: r.x, z: r.z }); gone(s, RAT.every[s.level]);
}
export function updateRat(s) {
  s.accT = Math.max(0, s.accT - DT);
  for (const c of [...s.clues]) if ((c.t -= DT) <= 0) { s.clues.splice(s.clues.indexOf(c), 1); s.say('A clue was trampled before anyone picked it up.', 'bad'); }
  if (s.caught) return; const r = s.rat; if (!r) { if ((s.ratT -= DT) <= 0) sneakOut(s); return; }
  r.px = r.x; r.pz = r.z; r.t += DT; r.walk = false; r.act = ''; const b = site(s, r); if (!b || r.t > 70) return gone(s, 15);
  const men = s.units.filter(u => u.side === 'p' && u.hp > 0);
  if (men.some(u => dist(u, r) < RAT.grab)) { s.foiled++; s.emit('foiled', { x: r.x, z: r.z }); note(s, clueFor(s, true), true); return gone(s, RAT.every[s.level] * 1.25); }
  if (!r.seen && (men.some(u => dist(u, r) < RAT.eyes) || s.buildings.some(t => t.type === 'watchtower' && t.done && dist(t, r) < RAT.tower))) { r.seen = true; s.emit('ratseen', { x: r.x, z: r.z }); }
  if (s.chaser) { const q = s.squads.find(q => q.id === s.chaser); if (!q || q.routed) s.chaser = null; else if (s.every('chase', .6)) s.orderMove(q, r.x, r.z); }
  if (b === s.dock ? dist(r, b) < 3 : s.rectDist(r, b) < 2.4) { r.act = 'hammer'; r.yaw = Math.atan2(b.x - r.x, b.z - r.z); if ((r.work += DT) > RAT.work) strike(s); }
  else if (s.step(r, s.fieldTo(b), 'f', RAT.speed) === 'lost' && (r.lost = (r.lost || 0) + DT) > 3) gone(s, 10);
}
// send someone after the hooded figure: the given squads, or whoever is closest
export function chase(s, squads = []) {
  if (!s.rat) return null; const L = (squads.length ? squads : s.squads).filter(q => !q.routed && q.units.length), q = L.sort((a, b) => dist({ x: a.cx, z: a.cz }, s.rat) - dist({ x: b.cx, z: b.cz }, s.rat))[0];
  if (!q) return null; s.chaser = q.id; s.orderMove(q, s.rat.x, s.rat.z); q.placed = true; return q;
}
export function collect(s, id) { const c = s.clues.find(c => c.id === id); if (!c) return false; s.clues.splice(s.clues.indexOf(c), 1); note(s, c.i, false); return true; }
// how many of the clues in the notebook fit each faction
export const tally = s => Object.fromEntries(Object.keys(FACTIONS).map(k => [k, s.notes.filter(n => CLUES[n.i].fits.includes(k)).length]));
export function canAccuse(s) { return s.caught ? 'The traitor is caught' : s.phase !== 'town' ? 'Not during an attack' : s.notes.length < RAT.need ? `You need ${RAT.need} clues first` : s.accT > 0 ? `The town needs ${Math.ceil(s.accT)} seconds to calm down` : ''; }
export function accuse(s, k) {
  const no = canAccuse(s); if (no) return no; if (s.wrong.includes(k)) return 'You already tried them';
  if (k === s.traitor) { s.caught = true; s.rat = null; s.clues = []; s.chaser = null; s.phase = 'offer'; s.emit('trap'); return ''; }
  s.wrong.push(k); s.factions[k] = clamp(s.factions[k] - 35, 4, 100); s.accT = RAT.calm; s.townT += RAT.wrongCost; s.emit('wrong', { k }); return '';
}
