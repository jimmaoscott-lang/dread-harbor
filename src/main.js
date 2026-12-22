// Ties the rules, graphics, sound and controls together.
import { Sim, DT } from './sim.js';
import { View } from './view.js';
import { Sound } from './audio.js';
import { Barnaby } from './lessons.js';
import { CLUES, TRAITORS, tally, canAccuse, accuse, collect, chase } from './rat.js';
import { mood, odds, total, whyWait, hireCaptain, recall, gift, giftCost, pay, names, lentNames, worst } from './crew.js';
import { readSave, writeSave, clearSave, writeIsland, readIsland } from './saves.js';
import { DEFS, UNITS, CANNON, SQUAD_COST, TIMBER_DEAL, CHOICES, TRADE, FACTIONS, SIZE, HAPPY, ANGRY, WAGE_PER_MIN, RUM_PRICE, LEVELS, NEEDS, EAT_PER_MIN, RAT, TRAPS, TRAP_TIME, NATIONS, CAPTAINS, CREW, PLUNDER_GOAL } from './data.js';
import { FLANKS } from './sim.js';
import { H, groundY, cellAt, cellX, cellZ, clamp, LAND, CH, roadDist, fertile } from './terrain.js';

const $ = s => document.querySelector(s), esc = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const svg = b => `<svg viewBox="0 0 24 24" aria-hidden="true">${b}</svg>`;
const ICON = {
  gold: svg('<circle cx="12" cy="12" r="9" fill="#f2b632"/><circle cx="12" cy="12" r="6" fill="none" stroke="#a87310" stroke-width="2"/>'), timber: svg('<rect x="2" y="8" width="19" height="9" rx="4.5" fill="#a36a35"/><circle cx="18" cy="12.500" r="4.500" fill="#dba765"/><circle cx="18" cy="12.500" r="2" fill="none" stroke="#a36a35"/>'),
  fruit: svg('<path d="M5 4q0 13 15 14l1 2Q3 23 3 5z" fill="#f7d23e"/><path d="M3 3h3v3H3z" fill="#6b4a2e"/>'),
  food: svg('<path d="M2 12q7-9 14 0l5-4v8l-5-4q-7 9-14 0z" fill="#9cc7dc"/><circle cx="6.500" cy="11" r="1.200" fill="#1d2a2c"/>'), sugar: svg('<path d="M7 5h10l-2 3q6 5 4 13H5Q3 13 9 8z" fill="#f4ead2"/><path d="M8 8h8" stroke="#a87a44" stroke-width="2"/>'),
  rum: svg('<path d="M6 3h12q4 9 0 18H6Q2 12 6 3z" fill="#a8652c"/><path d="M4.500 8h15M4.500 16h15" stroke="#3b3230" stroke-width="2"/>'), powder: svg('<circle cx="11" cy="14" r="8" fill="#0c0f12" stroke="#6b7a80"/><path d="M16 8l3-4" stroke="#d8c08c" stroke-width="2"/><circle cx="20" cy="3.500" r="2" fill="#ff8a30"/>'),
  pop: svg('<circle cx="12" cy="7" r="4.500" fill="#e2b083"/><path d="M3 22q0-10 9-10t9 10z" fill="#3f8fb5"/>'),
};
const BARNABY = `<svg viewBox="0 0 92 104"><path d="M8 104q2-30 38-30t38 30z" fill="#3a4b63"/><path d="M36 74l10 15 10-15z" fill="#fff3dc"/><path d="M42 80l4 6 4-6 3 12h-14z" fill="#b3282d"/><ellipse cx="46" cy="46" rx="21" ry="29" fill="#e9bb93"/><path d="M22 42Q18 10 46 11t24 31q6 6 2 15-8 1-8-13-3-11-18-11t-18 11q0 14-8 13-4-9 2-15z" fill="#e8e3d8"/><circle cx="37" cy="46" r="7.500" fill="#fff" stroke="#6b4529" stroke-width="2"/><circle cx="55" cy="46" r="7.500" fill="#fff" stroke="#6b4529" stroke-width="2"/><path d="M44.500 46h3" stroke="#6b4529" stroke-width="2"/><circle cx="39" cy="47" r="2.500"/><circle cx="53" cy="47" r="2.500"/><path d="M30 34q6-5 12-1M50 33q6-4 12 1" stroke="#a59d8c" stroke-width="3" fill="none"/><path d="M46 48l-3 10h6" fill="none" stroke="#b9805a" stroke-width="2"/><path d="M39 66q7-4 14 0" stroke="#7a3f2c" stroke-width="2.500" fill="none"/></svg>`;
const QUEEN = `<svg viewBox="0 0 92 104"><path d="M4 104q4-28 42-28t42 28z" fill="#7a1f2b"/><path d="M34 76l12 18 12-18z" fill="#fff3dc"/><path d="M20 40q-10 34 2 48l12-10V40zM72 40q10 34-2 48L58 78V40z" fill="#a83a1e"/><ellipse cx="46" cy="51" rx="19" ry="25" fill="#b97a50"/><path d="M4 36Q14 8 46 8t42 28q-20-9-42-9T4 36z" fill="#1d1b22"/><path d="M4 36q20-9 42-9t42 9" fill="none" stroke="#f2b632" stroke-width="3"/><path d="M66 12q16-14 20 4-8 8-18 5z" fill="#c8372d"/><path d="M28 40l36 8" stroke="#1d1b22" stroke-width="3"/><ellipse cx="54" cy="48" rx="7" ry="6" fill="#1d1b22"/><ellipse cx="37" cy="48" rx="4.500" ry="3" fill="#fff"/><circle cx="38" cy="48" r="2.200" fill="#2d6b45"/><path d="M31 42q6-4 11 0" stroke="#7c2a14" stroke-width="3" fill="none"/><path d="M37 65q10 6 18-3" stroke="#8d1f2c" stroke-width="3.500" fill="none"/><circle cx="26" cy="62" r="3" fill="none" stroke="#f2b632" stroke-width="2"/></svg>`;

class Game {
  constructor() {
    this.sim = new Sim(1 + Math.floor(Math.random() * 1e6)); let q = null; try { q = localStorage.getItem('dh-quality'); } catch {} this.autoQ = !q; this.fpsT = -1.2; this.fpsN = 0; q ||= 'medium';
    this.view = new View(q); $('#stage').append(this.view.el); this.sound = new Sound(); this.guide = new Barnaby();
    this.selected = new Set(); this.pick = null; this.tool = null; this.rot = 0; this.speed = 1; this.paused = false; this.acc = 0; this.keys = {}; this.mouse = { x: innerWidth / 2, y: innerHeight / 2 }; this.floats = []; this.alerts = []; this.marks = [];
    this.camMoved = 0; this.playing = false; this.resOn = true; try { this.resOn = localStorage.getItem('dh-resmap') !== '0'; } catch {} this.frames = 0; this.html = {}; this.groups = {};
    this.over = $('#over'); this.g2 = this.over.getContext('2d'); this.buildHud(); this.input(); this.drawMapBase(); this.title();
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.save(); }); addEventListener('pagehide', () => this.save());
    this.last = performance.now(); requestAnimationFrame(t => this.frame(t));
  }
  set(sel, html) { if (this.html[sel] !== html) { this.html[sel] = html; $(sel).innerHTML = html; return true; } return false; }

  // ---------- screens ----------
  title() {
    $('#modal').className = 'title'; this.view.cam.dist = this.view.now.dist = 118; this.view.cam.pitch = this.view.now.pitch = .36;
    this.level = 0; try { const l = localStorage.getItem('dh-level'); if (+localStorage.getItem('dh-won')) this.level = 1; // someone who has won is offered the next step up
      if (l !== null && LEVELS[+l]) this.level = +l; } catch {} const fresh = n => new Sim(1 + Math.floor(Math.random() * 1e6), n, this.level);
    let won = 0; try { won = +localStorage.getItem('dh-won') || 0; } catch {}
    const M = (n, t, d) => `<button class="mis" data-m="${n}"><small>Mission ${n}${won >= n ? ', won' : ''}</small><b>${t}</b><span>${d}</span></button>`;
    $('#modal').innerHTML = `<div class="t"><h1>Dread Harbor</h1><p>The last governor fled in the night with the treasury. You found his hat. Nobody questioned it.</p><button class="go" id="cont" hidden></button><div class="lev" role="group" aria-label="Difficulty">${LEVELS.map((l, i) => `<button data-lv="${i}">${l.name}</button>`).join('')}</div><p id="levd"></p><div class="miss">${M(1, 'Under New Management', 'Feed them, arm them, survive one invasion.')}${M(2, 'A Rat in the Rum', 'There is gold in the volcano. Spain heard.')}${M(3, 'Smoke Out the Rat', 'Find the traitor before the armada finds you.')}${M(4, 'Letters of Marque', 'Your own raiding crew. Four neighbors who mind.')}</div><label><input type="checkbox" id="teach" checked> Let Barnaby teach me</label><label id="bringl" hidden><input type="checkbox" id="bring" checked> <span></span></label></div>`;
    document.querySelectorAll('.mis').forEach(b => b.onclick = () => { const n = +b.dataset.m; this.begin(this.isles[n] && $('#bring').checked ? Sim.carry(this.isles[n], this.level, n) : fresh(n)); });
    // the island a mission was won with opens the next one
    this.isles = {}; const isle = Promise.all([1, 2, 3].map(n => readIsland(n).catch(() => null))).then(L => {
      L.forEach((d, i) => { if (d) this.isles[i + 2] = d; }); const l = $('#bringl'), K = Object.keys(this.isles); if (!K.length || !l) return;
      l.hidden = false; const about = n => { const d = this.isles[n], t = d.buildings.filter(b => b.type === 'cannon').length; return `${d.villagers.length} people, ${t} cannon tower${t === 1 ? '' : 's'}`; };
      l.lastElementChild.textContent = K.length === 1 ? `Bring my Mission ${K[0] - 1} island to Mission ${K[0]} (${about(K[0])})` : `Bring the island I won before. ${K.map(n => `Mission ${n}: ${about(n)}`).join('. ')}`;
    });
    const lev = () => { document.querySelectorAll('[data-lv]').forEach(b => { const on = +b.dataset.lv === this.level; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $('#levd').textContent = LEVELS[this.level].desc; }; lev();
    document.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { this.level = +b.dataset.lv; try { localStorage.setItem('dh-level', this.level); } catch {} lev(); });
    readSave().then(d => { const c = $('#cont'); if (!d || !c) return; const t = Math.floor(d.sim.time - (d.sim.t0 || 0)); c.textContent = `Continue Mission ${d.sim.mission} (${LEVELS[d.sim.level || 0].name}), ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} in`; c.hidden = false; c.onclick = () => this.begin(Sim.load(d.sim), d); }).catch(() => {});
    try { const n = +sessionStorage.getItem('dh-next'); sessionStorage.removeItem('dh-next'); if (n) isle.then(() => this.begin(this.isles[n] ? Sim.carry(this.isles[n], this.level, n) : fresh(Math.abs(n)))); } catch {}
  }
  begin(sim, saved) { try { localStorage.setItem('dh-level', sim.level); } catch {} // the next mission keeps this level
   
    const V = this.view, m2 = sim.mission === 2, m3 = sim.mission === 3, m4 = sim.mission === 4; this.sim = sim; V.reset(sim); this.guide.on = $('#teach').checked; if (saved) { this.guide.known = new Set(saved.known); this.guide.seen = this.guide.all.filter(l => saved.seen.includes(l.id)); this.guide.on = saved.on; }
    $('#modal').innerHTML = ''; $('#modal').className = ''; $('#hud').hidden = false; for (const t in DEFS) if (DEFS[t].mission) $('#b-' + t).hidden = DEFS[t].mission > sim.mission; $('#bar').classList.toggle('twelve', sim.mission > 1); $('#bar').classList.toggle('eleven', sim.mission === 1); $('#bar').classList.toggle('fourteen', m4);
    this.playing = true; this.saveT = 0; this.sound.start(); this.sound.mode = sim.phase === 'siege' ? 'battle' : sim.phase === 'prep' ? 'tense' : 'calm'; V.cam.dist = 74; V.cam.pitch = .74; V.cam.x = 3; V.cam.z = 14; V.now.yaw %= Math.PI * 2; V.cam.yaw = V.now.yaw > Math.PI ? Math.PI * 2 : 0;
    if (saved) { this.paused = true; this.toast('Welcome back. Press Pause to carry on.', 'good'); if (sim.phase === 'offer') m3 ? this.trap() : this.offer(); }
    else if (sim.carried) { this.guide.say(m4 ? 'The flag still has a skull on it, Governor, and yet we grow bananas. The Smuggler Queen sent a letter. She says there are four rich neighbors out there and nobody is robbing them. I am only passing it on.' : m3 ? 'I have not slept, Governor. Spain is building an armada, and somebody HERE is writing to them. Watch for a hood where no hood should be. Trust nobody. Except me. Obviously me.' : 'Same island, same hat. I have moved my things into the cellar. Someone told Spain where to land last time, Governor, and it was not me. I would like that written down.', 11); if (sim.grow > 1.02) this.toast(`${m4 ? 'Your neighbors have' : 'Spain has'} seen your defenses. Their crews are ${Math.round((sim.grow - 1) * 100)}% bigger.`, 'bad'); }
    else if (m4) this.guide.say('The flag still has a skull on it, Governor, and yet we grow bananas. The Smuggler Queen sent a letter. She says there are four rich neighbors out there and nobody is robbing them. I am only passing it on.', 12);
    else if (m3) this.guide.say('Spain is building an armada, Governor, and somebody HERE is writing to them. Watch for a hood where no hood should be. Trust nobody. Except me. Obviously me.', 11);
    else if (m2) this.guide.say('We won, Governor, and half the town is still standing. Also, someone told Spain exactly where to land. It was not me. I would like that written down.', 11);
  }
  // Saves on its own every few seconds, and when you leave
  save() { if (!this.playing || this.sim.over) return Promise.resolve(); const G = this.guide; return writeSave({ sim: this.sim.save(), known: [...G.known], seen: G.seen.map(l => l.id), on: G.on }).catch(() => { if (!this.saveBad) { this.saveBad = true; this.toast('This browser is not letting the game save.', 'bad'); } }); }
  offer() {
    this.sound.play('horn'); this.setTool(null);
    const war = id => { const n = CHOICES[id].ships + this.sim.moreShips; return `${n} warship${n > 1 ? 's' : ''}`; };
    const o = (id, t, d, g, c, y, n) => `<button class="opt" data-c="${id}"><b>${t}</b>${d}<small class="g">${g}</small><small class="c">${c}</small><small class="f">${y ? `<span class="g">Pleases ${y}</span>` : ''}${n ? `<span class="c">Angers ${n}</span>` : ''}</small></button>`;
    $('#modal').innerHTML = `<div class="card"><div class="who"><div class="face">${QUEEN}</div><div><h2>The Smuggler Queen</h2><p>"Nice hat, Governor. See that Spanish merchantman drifting off your harbor? Broken rudder, sleepy crew, belly full of silver. Seems a shame to let it leave."</p></div></div><div class="opts">
      ${o('raid', 'Raid it', 'Take everything.', '+600 gold, 2 captured cannons', 'Spain is furious: ' + war('raid'), 'the Smugglers', 'the Faithful and the Merchants')}${o('tax', 'Tax it', 'A modest harbor fee.', '+250 gold', 'Spain is annoyed: ' + war('tax'), '', 'nobody much')}${o('pass', 'Let it pass', 'Wave politely.', 'A clear conscience', war('pass') + ' will come anyway', 'the Faithful and the Merchants', 'the Smugglers')}</div></div>`;
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => { this.sim.choose(b.dataset.c); $('#modal').innerHTML = ''; this.sound.play('done'); });
  }
  // the traitor is caught: where should Spain land?
  trap() {
    this.setTool(null); const s = this.sim, was = this.paused; this.sound.play('win');
    const o = (k, t, d) => { const g = s.guard(k), T = TRAPS[k === 'dock' ? 'dock' : 'beach'], n = (T.ships || T.flank) + (k === 'dock' && s.grow >= 1.45 ? 1 : 0) + s.moreShips; return `<button class="opt" data-c="${k}"><b>${t}</b>${d}<small class="${g.towers ? 'g' : 'c'}">${g.towers} cannon tower${g.towers === 1 ? '' : 's'} nearby</small><small>${g.men} soldier${g.men === 1 ? '' : 's'} there now</small><small class="c">${n} warships</small></button>`; };
    $('#modal').innerHTML = `<div class="card"><div class="who"><div class="face">${BARNABY}</div><div><h2>Caught!</h2><p>It was <b>${TRAITORS[s.traitor]}</b>, all along. "I <i>liked</i> them," says Barnaby. "They still have one letter to send. Spain will land wherever it says. What does it say, Governor?"</p></div></div><div class="opts">${o('dock', 'The harbor', 'Up the dock and into the town.')}${o('west', 'The west beach', 'A long walk to the mansion.')}${o('north', 'The north beach', 'Close to the gold, far from town.')}</div><p>All of them will come to that one place. You get ${TRAP_TIME} seconds to prepare.</p></div>`;
    document.querySelectorAll('.opt').forEach(b => b.onclick = () => { s.setTrap(b.dataset.c); $('#modal').innerHTML = ''; this.paused = was; this.sound.play('done'); });
  }
  // clues, suspects, and the big red button
  notebook(sure) {
    const s = this.sim, T = tally(s), n = s.notes.length, no = canAccuse(s), was = this.noteWas ??= this.paused; this.paused = true; this.didNotes = true;
    $('#modal').innerHTML = `<div class="card" id="book"><h2>The notebook</h2><p>${n ? `Each clue fits two factions. The traitor's faction should fit ${RAT.lies[s.level] ? 'most of them' : 'every one'}.` : 'No clues yet. The rat drops one after every bit of mischief. Look for a gold question mark.'}${RAT.lies[s.level] ? ' Beware: the rat has started planting false clues. Only what they drop while running is certain.' : ''}</p>
      ${n ? `<ul class="clues">${s.notes.map(({ i, sure }) => `<li><b>${CLUES[i].what}${sure ? ' <em>certain</em>' : ''}</b><span>${CLUES[i].means}</span><small>${CLUES[i].fits.map(k => FACTIONS[k].name).join(' or ')}</small></li>`).join('')}</ul>` : ''}
      <div class="sus">${Object.keys(FACTIONS).map(k => { const w = s.wrong.includes(k); return `<div class="${w ? 'out' : ''}"><b>${FACTIONS[k].name}</b><span>${w ? 'Innocent, and furious' : `Fits ${T[k]} of ${n}`}</span>${w ? '' : `<button class="btn ${sure === k ? 'hot' : ''}" data-acc="${k}" ${no ? 'disabled' : ''}>${sure === k ? 'Yes, accuse them' : 'Accuse'}</button>`}</div>`; }).join('')}</div>
      <p>${sure ? `<b>Are you sure?</b> If ${FACTIONS[sure].name} are innocent, they will be furious, and Spain comes ${RAT.wrongCost} seconds sooner.` : no ? no + '.' : 'Accuse the right faction and you choose where Spain lands. Accuse the wrong one and you will regret it.'}</p><button class="go" id="bookx">Close</button></div>`;
    const close = () => { $('#modal').innerHTML = ''; this.paused = this.noteWas; this.noteWas = null; }; $('#bookx').onclick = close;
    document.querySelectorAll('[data-acc]').forEach(b => b.onclick = () => { const k = b.dataset.acc; if (sure !== k) return this.notebook(k); close(); const err = accuse(s, k); if (err) this.toast(err, 'bad'); });
  }
  // orders for the crew, and what the neighbors think. Time stops while you read.
  table() {
    const s = this.sim, c = s.crew; if (!c) return; if (this.tableWas == null) this.tableWas = this.paused; this.paused = true; this.didTable = true; const C = CAPTAINS[c.captain], old = $('#tablecard'), top = old ? old.scrollTop : 0, out = c.state === 'out', war = s.phase !== 'town', stay = whyWait(s);
    const state = out ? c.home || c.result ? 'On the way home' : `Out hunting ${NATIONS[c.target].adj} ships${c.rogue ? ', against your orders' : ''}` : s.has('cove') ? stay || 'Ready to sail' : 'No cove to sail from';
    const loot = h => Object.keys(h).map(k => `${h[k]} ${{ gold: 'gold', powder: 'gunpowder', timber: 'timber', food: 'fish', fruit: 'bananas' }[k]}`).join(', ');
    const word = p => p > .85 ? 'very likely' : p > .68 ? 'likely' : p > .5 ? 'even odds' : 'risky', tone = t => t < 30 ? '#4f9a3a' : t < 55 ? '#d49a1a' : t < 80 ? '#d9662a' : '#c8372d', B = (a, t, x = '', on = '') => `<button class="btn ${on}" data-tb="${a}" ${x}>${t}</button>`;
    $('#modal').innerHTML = `<div class="card" id="tablecard"><div class="cap"><div><h2>${C.name}</h2><p>${C.who}</p></div><div class="capr"><b>${state}</b><small>Crew ${c.men} of ${CREW.men}. Ship ${Math.round(c.hull)}%.${s.lent.length ? ` Aboard: ${lentNames(s)}.` : ''}</small>${out ? (c.home || c.result ? '' : B('recall', 'Call them home')) : B('captain', `New captain: ${CREW.captain}g`, s.res.gold < CREW.captain ? 'disabled' : '')}</div></div>
      <div class="ord"><div><b>How bold?</b><div class="row">${CREW.bold.map((b, i) => B('bold', b.name, `data-v="${i}" aria-pressed="${c.bold === i}"`, c.bold === i ? 'on' : '')).join('')}</div><small>${['Smaller hauls, fewer enemies.', 'Fair hauls, fair trouble.', 'Biggest hauls. Everyone will hear about it.'][c.bold]}</small></div>
      <div><b>Going out?</b><div class="row">${B('sail', 'Keep raiding', `aria-pressed="${c.sail}"`, c.sail ? 'on' : '')}${B('stay', 'Stay home', `aria-pressed="${!c.sail}"`, c.sail ? '' : 'on')}</div><small>They never set out during an attack.</small></div>
      <div><b>Lend them squads</b><div class="row">${s.squads.filter(q => q.type !== 'militia').map(q => B('lend', `${q.group} ${q.type === 'musketeer' ? 'Muskets' : 'Cutlass'}`, `data-v="${q.id}" aria-pressed="${!!q.aboard}"`, q.aboard ? 'on' : '')).join('') || '<small>No squads here.</small>'}</div><small>Bigger hauls, better odds. They will not be here if a fleet is.</small></div></div>
      ${s.demand ? `<div class="dem"><span><b>${NATIONS[s.demand.k].name} demand${s.demand.k === 'dutch' ? '' : 's'} ${s.demand.gold} gold</b> or things get worse.</span>${B('pay', `Pay ${s.demand.gold}g`, s.res.gold < s.demand.gold ? 'disabled' : '')}</div>` : ''}
      <div class="nat">${Object.keys(NATIONS).map(k => { const N = NATIONS[k], t = s.temper[k], g = giftCost(s, k); return `<div style="border-top-color:${N.color}"><b>${N.name}</b><em style="color:${tone(t)}">${mood(t)}</em><i><u style="width:${t}%;background:${tone(t)}"></u></i><p>${N.prize}</p><p>About ${Math.round(total(N.haul) * CREW.bold[c.bold].haul * C.haul)} gold a trip, ${word(odds(s, k))}.</p><p class="sty">${N.style}</p><div class="row">${B('leave', c.leave[k] ? 'Rob: no' : 'Rob: yes', `data-v="${k}" aria-pressed="${!c.leave[k]}"`, c.leave[k] ? '' : 'hot')}${B('gift', `Gift ${g}g`, `data-v="${k}" ${s.res.gold < g || war ? 'disabled' : ''}`)}</div></div>`; }).join('')}</div>
      ${s.reports.length ? `<p class="log"><b>Last trip:</b> ${(r => `${NATIONS[r.k].adj} ship, ${r.ok ? 'taken' : 'got away'}. ${loot(r.haul)}.${r.men ? ` Lost ${r.men} hand${r.men > 1 ? 's' : ''}.` : ''}`)(s.reports[0])}</p>` : ''}<button class="go" id="tablex">Done</button></div>`;
    $('#tablecard').scrollTop = top; $('#tablex').onclick = () => { $('#modal').innerHTML = ''; this.paused = this.tableWas; this.tableWas = null; };
    document.querySelectorAll('[data-tb]').forEach(b => b.onclick = () => {
      const a = b.dataset.tb, v = b.dataset.v; let err = ''; if (a === 'bold') c.bold = +v; else if (a === 'sail') c.sail = true; else if (a === 'stay') c.sail = false; else if (a === 'lend') { const q = s.squads.find(q => q.id === +v); if (q) q.aboard = !q.aboard; } else if (a === 'leave') c.leave[v] = !c.leave[v]; else if (a === 'gift') { err = gift(s, v); this.didGift = true; } else if (a === 'pay') { err = pay(s); this.didGift = true; } else if (a === 'recall') err = recall(s); else if (a === 'captain') err = hireCaptain(s);
      if (err) this.toast(err, 'bad'); this.sound.play(a === 'gift' || a === 'pay' || a === 'captain' ? 'coin' : 'click'); this.table();
    });
  }
  ending(r) {
    clearSave().catch(() => {}); if (r.won) try { localStorage.setItem('dh-won', Math.max(+localStorage.getItem('dh-won') || 0, this.sim.mission)); } catch {}
    const kept = r.won ? writeIsland(this.sim.mission, this.sim.save()).then(() => true, () => false) : Promise.resolve(false);
    this.setTool(null); this.sound.play(r.won ? 'win' : 'lose'); this.sound.mode = 'calm'; const s = this.sim, m2 = s.mission === 2, m3 = s.mission === 3, m4 = s.mission === 4, m = r.medals, t = Math.floor(s.time - s.t0), go = n => { try { sessionStorage.setItem('dh-next', n); } catch {} kept.then(() => location.reload()); }, M = (on, n, d) => `<div class="medal ${on ? 'on' : ''}"><b>${n}</b>${d}</div>`;
    setTimeout(() => {
      $('#modal').innerHTML = `<div class="card"><h2>${r.won ? 'Victory, somehow' : 'Your reign is over'}</h2><p><b>Level: ${s.L.name}</b>${r.won && s.level < LEVELS.length - 1 ? `. ${LEVELS[s.level + 1].name} is waiting, on the main menu.` : ''}</p><p>${esc(r.text)}</p><div class="stats"><div><b>${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}</b>in power</div><div><b>${s.kills}</b>attackers beaten</div><div><b>${s.deaths}</b>villagers lost</div><div><b>${s.stats.lost}</b>structures lost</div><div><b>${m4 ? Math.round(s.plunder).toLocaleString('en-US') : m3 ? s.foiled : m2 ? s.mined : s.rumMade}</b>${m4 ? 'gold in plunder' : m3 ? 'crimes stopped' : m2 ? 'gold dug up' : 'rum made'}</div></div>
      ${r.won ? `<div class="medals">${M(m.bloodless, 'Not a Scratch', 'Lose no villagers')}${M(m.volunteers, 'Professionals Only', 'Never raise militia')}${m4 ? M(m.diplomat, 'Friends Like These', 'Finish with a neighbor who is still calm') : m3 ? M(m.sleuth, 'Elementary', 'Catch the traitor with no wrong guesses') : m2 ? M(m.vault, 'Not One Nugget', 'Never lose a gold mine') : M(m.greedy, 'Worth It', 'Win after raiding the ship')}</div>${m4 ? `<p><b>The neighbors have a new word for this place.</b> "I had it translated," says Barnaby. "In all four languages it means <i>do not</i>." ${CAPTAINS[s.crew?.captain || 'maud'].name} is already asking about the big island. The one nobody comes back from.</p>` : m3 ? `<p>${s.caught ? `<b>${TRAITORS[s.traitor]}, is rowed out to Spain, </b>with the bill for the damage. ` : `<b>A hooded figure is found asleep in a rowboat.</b> It is ${TRAITORS[s.traitor]}. It was the ${esc(FACTIONS[s.traitor].name.replace('The ', ''))} all along. `}Barnaby unpacks for the first time in years. "No more armadas, Governor. The Smuggler Queen did mention another island, though. Bigger. Nobody has come back from it."</p>` : m2 ? '<p><b>Barnaby counts the gold twice.</b> "Two thousand, Governor. They knew about the mine, though. They knew which beach. Our rat is still in the rum."</p>' : '<p><b>Before he is rowed out, a captured officer laughs.</b> "You think we <i>guessed</i> where to land? Someone in your town drew us a map."</p>'}` : '<p>Barnaby has already begun a letter to the next governor. It starts, "Dear Sir or Madam, about the hat."</p>'}<p id="kept"></p>${r.won && !m4 ? `<button class="go" id="next">Mission ${s.mission + 1}</button> ` : ''}<button class="${r.won && !m4 ? 'btn' : 'go'}" id="again">${r.won ? 'Play again' : 'Try again'}</button> <button class="btn" id="menu">Main menu</button> <button class="btn" id="about">Look around</button></div>`;
      $('#again').onclick = () => go(s.mission > 1 && !s.carried ? -s.mission : s.mission); $('#menu').onclick = () => kept.then(() => location.reload()); kept.then(k => { const e = $('#kept'); if (e && k) e.textContent = m4 ? 'Your island is kept, whatever comes next.' : `Your island is kept. Mission ${s.mission + 1} picks up right here.`; }); if ($('#next')) $('#next').onclick = () => go(s.mission + 1); $('#about').onclick = () => { $('#modal').innerHTML = ''; this.set('#goal', `<h3>${r.won ? 'Victory' : 'Defeat'}</h3><button class="go" onclick="location.reload()">New game</button>`); };
    }, r.won ? 1800 : 2600);
  }
  help() {
    const was = this.paused; this.paused = true; const K = (k, t) => `<div><kbd>${k}</kbd> ${t}</div>`;
    $('#modal').innerHTML = `<div class="card"><h2>Help</h2><div class="help">${K('Left drag', 'move the map')}${K('Wheel', 'zoom')}${K('Look out from here', 'click a building first')}${K('Look button', 'then drag to turn and tilt')}${K('Wheel button drag', 'also turns and tilts')}${K('Click a soldier', 'select everyone of that kind')}${K('Click a number', 'select just that squad')}${K('Right drag', 'select a group')}${K('Click the map', 'send selected troops there')}${K('Click an enemy', 'attack')}${K('Right click', 'let go, or cancel')}${K('Shift', 'add to a selection, or place several')}<div><b>Keyboard, if you like it</b></div>${K('Space', 'pause; orders still work')}${K('W A S D, Q E', 'move, turn')}${K('1 to 9', 'select a squad')}${K('Shift + 1 to 9', 'save a group')}${K('G, F', 'set fallback, fall back')}${K('R', 'turn a building')}${K(', and .', 'slower, faster')}${K('B', 'alarm bell')}</div>
      <h3 style="margin-top:14px">Barnaby's lessons</h3><div class="les">${this.guide.seen.map(l => `<button class="btn" data-l="${l.id}">${l.title}</button>`).join('') || 'None yet.'}</div>
      <button class="btn ${this.guide.on ? 'on' : ''}" id="hb">Teaching: ${this.guide.on ? 'on' : 'off'}</button> <button class="btn" id="hq">Graphics: ${this.view.q}</button> <button class="btn" id="hs">Sound: ${this.sound.muted ? 'off' : 'on'}</button><br><button class="go" id="hc">Back to it</button> <button class="btn" id="hm">Save and go to the menu</button></div>`;
    const close = () => { $('#modal').innerHTML = ''; this.paused = was; };
    $('#hc').onclick = close; $('#hm').onclick = () => this.save().then(() => location.reload()); $('#hb').onclick = () => { this.guide.on = !this.guide.on; this.paused = was; this.help(); }; $('#hq').onclick = () => { this.setQuality({ high: 'medium', medium: 'low', low: 'high' }[this.view.q]); this.paused = was; this.help(); }; $('#hs').onclick = () => { this.sound.mute(!this.sound.muted); this.paused = was; this.help(); };
    document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { this.guide.replay(b.dataset.l); close(); });
  }
  setQuality(q) { this.view.quality(q); this.autoQ = false; try { localStorage.setItem('dh-quality', q); } catch {} }
  // Times real rendering work and picks the best graphics this computer handles well.
  // Frame rate alone misleads: browsers cap it to save power.
  tune(real) {
    if (!this.autoQ || document.hidden) return; const V = this.view;
    if (!this.tuned) { if (this.frames < 25) return; this.tuned = true; for (const [q, limit] of [['high', 11], ['medium', 14], ['low', 0]]) { V.quality(q); const ms = V.cost(); this.cost = { ...this.cost, [q]: +ms.toFixed(1) }; if (ms < limit) break; if (q === 'low' && ms > 18) { V.lowScale = .7; V.quality('low'); } } this.fpsT = -2; this.fpsN = 0; return; }
    if (real > .7) return; this.fpsT += real; if (this.fpsT > 0) this.fpsN++; if (this.fpsT < 4) return; const fps = this.fpsN / this.fpsT; this.fpsT = 0; this.fpsN = 0; this.slow = fps < 22 ? (this.slow || 0) + 1 : 0;
    if (this.slow >= 2 && V.q !== 'low') { this.slow = 0; this.fpsT = -2; V.quality(V.q === 'high' ? 'medium' : 'low'); }
  }

  // ---------- heads-up display ----------
  buildHud() {
    const B = t => { const D = DEFS[t]; return `<button class="b" id="b-${t}" data-t="${t}"><img alt="" src="${this.view.thumb[t]}"><span>${D.name}</span><small></small></button>`; }, L = c => Object.keys(DEFS).filter(t => DEFS[t].cat === c).map(B).join('');
    $('#bar').innerHTML = L('town') + '<hr>' + L('war'); document.querySelectorAll('.face').forEach(f => f.innerHTML = BARNABY);
    $('#speeds').innerHTML = `<button id="pause" title="Pause (Space)">Pause</button>${[1, 2, 3].map(n => `<button data-s="${n}" title="Speed ${n}">${n}x</button>`).join('')}<button id="helpb" title="Help">Help</button>`;
    // Panels redraw constantly, so act on press. Keyboard activation arrives as a click with detail 0.
    const press = e => {
      if (e.type === 'click' ? e.detail !== 0 : e.button !== 0) return; const b = e.target.closest('button'); if (!b || b.disabled) return; if (e.type !== 'click') e.preventDefault(); const D = b.dataset, s = this.sim;
      if (D.t) { this.setTool(this.tool === D.t ? null : D.t); this.sound.play('click'); } else if (D.s) { this.speed = +D.s; this.paused = false; this.didSpeed = true; } else if (b.id === 'pause') this.pauseToggle(); else if (b.id === 'helpb') this.help(); else if (b.id === 'pop' || b.id === 'folkp') { this.folk = this.folk === 'people' ? false : 'people'; this.didPeople = true; this.sound.play('click'); } else if (b.id === 'folkm') { this.folk = true; this.didFolk = true; this.sound.play('click'); } else if (b.id === 'morale' && this.folk === 'people') { this.folk = true; this.didFolk = true; this.sound.play('click'); } else if (b.id === 'morale' || b.id === 'folkx') { this.folk = b.id === 'morale' && !this.folk; this.didFolk = true; this.sound.play('click'); } else if (b.id === 'look') { if (e.type === 'click') this.setLook(!this.looking); return; } else if (b.id === 'turnl' || b.id === 'turnr') { this.view.cam.yaw += (b.id === 'turnl' ? -1 : 1) * Math.PI / 4; this.camMoved += 10; } else if (b.id === 'bell') s.toggleBell();
      else if (D.p) { if (s.policy !== D.p) this.toast({ sell: 'Selling the rum. Merchants approve; the Dockworkers go thirsty.', half: 'Half sold, half poured. Nobody is thrilled. Nobody is furious.', pour: 'Pouring the rum. Dockworkers cheer; Merchants and the Faithful do not.' }[D.p]); s.setPolicy(D.p); this.sound.play('coin'); } else if (D.g) { const on = !s.selling[D.g], T = TRADE[D.g]; s.setSelling(D.g, on); this.didTrade = true; this.toast(on ? `Selling spare ${T.name.toLowerCase()}: ${T.n} for ${s.cratePrice(D.g)} gold. ${T.keep} always kept back.` : `Keeping all the ${T.name.toLowerCase()}.`); this.sound.play('coin'); } else if (b.id === 'ready') s.startNow(); else if (D.sq) { const q = s.squads.find(q => q.id === +D.sq); if (q) this.select([q], e.shiftKey); } else if (D.do) this.action(D.do, D);
      this.hud();
    };
    $('#hud').addEventListener('pointerdown', press); $('#hud').addEventListener('click', press); $('#hud').addEventListener('mousedown', e => e.preventDefault());
    $('#hud').addEventListener('pointerover', e => { const b = e.target.closest('.b'); const t = $('#tip'); if (b) { const D = DEFS[b.dataset.t], c = this.sim.cost(b.dataset.t); t.innerHTML = `<b>${D.name}</b><br>${D.desc}<br><b>${c.gold} gold, ${c.timber} timber</b>${b.dataset.t === 'wall' ? ' each' : ''}`; const r = b.getBoundingClientRect(); t.hidden = false; t.style.left = clamp(r.left - 60, 8, innerWidth - 260) + 'px'; t.style.top = r.top - t.offsetHeight - 14 + 'px'; } else t.hidden = true; });
    const map = $('#map'), go = e => { const r = map.getBoundingClientRect(); this.view.cam.x = (e.clientX - r.left) / r.width * 190 - 95; this.view.cam.z = (e.clientY - r.top) / r.height * 150 - 75; this.camMoved += 30; };
    map.addEventListener('pointerdown', e => { if (e.button === 2) return; map.setPointerCapture(e.pointerId); go(e); this.mapDrag = true; }); map.addEventListener('pointermove', e => this.mapDrag && go(e)); map.addEventListener('pointerup', () => this.mapDrag = false); map.addEventListener('contextmenu', e => { e.preventDefault(); const r = map.getBoundingClientRect(); this.orderAt((e.clientX - r.left) / r.width * 190 - 95, (e.clientY - r.top) / r.height * 150 - 75); });
  }
  action(a, D) {
    const s = this.sim, b = this.pick; let err = '';
    if (a === 'table') { this.setTool(null); this.table(); } else if (a === 'pay') { err = pay(s); this.didGift = true; } else if (a === 'notebook') { this.setTool(null); this.notebook(); } else if (a === 'w+') s.setWorkers(b, b.want + 1); else if (a === 'w-') s.setWorkers(b, Math.min(b.want, s.workersOf(b)) - 1); else if (a === 'repair') { if (!s.repair(b)) err = 'Not enough timber'; } else if (a === 'repairall') { if (!s.repairAll()) err = 'Not enough timber'; } else if (a === 'demolish') { s.demolish(b); this.pick = null; }
    else if (a === 'powder') { err = s.buyPowder(); this.didPowder = true; } else if (a === 'timber') err = s.buyTimber(); else if (a === 'dock') { this.setTool(null); this.selected.clear(); this.pick = s.dock; this.didTrade = true; } else if (a === 'sell') err = s.sellNow(D.k); else if (a === 'hire') err = s.hire(D.u); else if (a === 'militia') err = s.raiseMilitia();
    else if (a === 'stance') for (const q of this.selected) s.setStance(q, D.v); else if (a === 'resmap') { this.resOn = !this.resOn; try { localStorage.setItem('dh-resmap', this.resOn ? '1' : '0'); } catch {} } else if (a === 'lookout') { if (this.view.eye) this.setLook(false); else { this.view.lookout(b); this.setLook(true); } } else if (a === 'turn') this.rot = (this.rot + 1) % 4; else if (a === 'fallset') { this.mode = 'fallback'; this.toast('Click where they should fall back to.'); } else if (a === 'fall') this.fallBack(); else if (a === 'disband') { for (const q of [...this.selected]) s.disband(q); this.selected.clear(); }
    if (err) { this.toast(err, 'bad'); this.sound.play('bad'); } else this.sound.play(a === 'powder' || a === 'timber' || a === 'sell' || a === 'hire' ? 'coin' : 'click');
  }
  toast(text, tone = 'info') { const d = document.createElement('div'); d.className = 'toast ' + tone; d.textContent = text; const T = $('#toasts'); if ([...T.children].some(c => c.textContent === text)) return; T.append(d); while (T.children.length > 4) T.firstChild.remove(); setTimeout(() => d.remove(), tone === 'bad' ? 5200 : 3800); }
  hud() {
    const s = this.sim, R = s.res, r = (k, v, t, low) => `<div class="r ${low ? 'low' : ''}" title="${t}">${ICON[k]}${v}</div>`;
    this.set('#res', r('gold', Math.floor(R.gold), 'Gold') + r('timber', Math.floor(R.timber), 'Timber', R.timber < 5) + r('food', Math.floor(R.food), 'Fish', R.food + R.fruit < 10) + r('fruit', Math.floor(R.fruit), 'Bananas') + r('sugar', R.sugar, 'Sugar') + r('rum', R.rum, 'Rum on the dock') + r('powder', R.powder, 'Gunpowder', R.powder < 5));
    const out = s.homeless, idle = s.idle; this.set('#popw', `<button class="r" id="pop" title="People and beds. Click for homes, jobs and food">${ICON.pop}${s.villagers.length}/${s.housing}${out ? `<em class="bad">${out} homeless</em>` : ''}${idle ? `<em class="${s.jobless > NEEDS.spare ? 'bad' : ''}">${idle} idle</em>` : ''}</button>`);
    const m = (id, n, v, c) => `<${id === 'morale' ? 'button' : 'div'} class="meter" id="${id}"><span><b>${n}</b>${Math.round(v)}</span><i><u style="width:${v}%;background:${c}"></u></i></${id === 'morale' ? 'button' : 'div'}>`;
    this.set('#mood', m('morale', 'Morale ▾', s.morale, s.morale < 30 ? '#e2554a' : s.morale < 55 ? '#f2b632' : '#7cc25a') + m('infamy', s.mission === 4 ? 'Angriest' : 'Infamy', s.infamy, '#e2554a'));
    this.folkPanel();
    $('#pause').classList.toggle('on', this.paused); $('#pause').textContent = this.paused ? 'Paused' : 'Pause'; document.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('on', +b.dataset.s === this.speed));
    for (const t in DEFS) if (DEFS[t].cat) { const b = $('#b-' + t), c = s.cost(t), txt = `${c.gold}g ${c.timber}t`, sm = b.lastElementChild; if (sm.textContent !== txt) sm.textContent = txt; b.classList.toggle('no', R.gold < c.gold || R.timber < c.timber); b.classList.toggle('on', this.tool === t); }
    if (!s.over) {
      const o = s.objectives(); let h = `<h3>${o.title}</h3><ul>${o.list.map(l => `<li class="${l.done ? 'd' : ''}">${l.text}${l.of > 1 ? ` (${l.n}/${l.of})` : ''}</li>`).join('')}</ul>`;
      if (s.phase === 'prep') { const t = Math.ceil(s.timer); h += `<div id="timer">Sails expected in<br><b>${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}</b> <button class="btn" id="ready">I'm ready</button></div>`; }
      if (s.mission === 3 && !s.caught) h += `<div id="notes"><button class="btn" data-do="notebook">Notebook: ${s.notes.length} clue${s.notes.length === 1 ? '' : 's'}</button></div>`;
      if (s.crew) h += `<div id="table"><button class="btn" data-do="table">Captain's table</button><small>${s.crew.state === 'out' ? s.crew.waiting ? 'Waiting out at sea' : s.crew.result || s.crew.home ? 'Sailing home' : `Hunting ${NATIONS[s.crew.target].adj} ships` : whyWait(s) || 'Getting ready to sail'}</small></div>`; if (s.demand) h += `<div id="demand"><b>${NATIONS[s.demand.k].name}: "${s.demand.gold} gold. Now."</b><button class="btn" data-do="pay" ${R.gold < s.demand.gold ? 'disabled' : ''}>Pay</button><small>${Math.ceil(s.demand.t)}s</small></div>`;
      if (s.has('distillery') || s.policy) h += `<div id="policy"><b>The rum</b><div>${[['sell', 'Sell'], ['half', 'Half'], ['pour', 'Pour']].map(([k, t]) => `<button class="btn ${s.policy === k ? 'on' : ''}" data-p="${k}">${t}</button>`).join('')}</div></div>`;
      if (s.has('lumber') || s.has('fishing')) h += `<div id="trade"><button class="btn" data-do="dock">Sell goods at the dock</button></div>`;
      this.set('#goal', h);
    }
    this.set('#squads', (s.has('barracks') && !s.over ? `<div id="hire"><b>Hire troops</b><small>${s.regulars} of ${s.capacity} squads</small>${['musketeer', 'cutlass'].map(t => `<button class="btn" data-do="hire" data-u="${t}" ${s.regulars >= s.capacity || R.gold < SQUAD_COST ? 'disabled' : ''} title="8 men. ${t === 'musketeer' ? 'Shoot from range, best on walls' : 'Tough, fight hand to hand'}">${t === 'musketeer' ? 'Musketeers' : 'Cutlass Crew'}<span>${SQUAD_COST}g</span></button>`).join('')}<small>${s.regulars >= s.capacity ? (s.count('barracks', false) < 2 ? 'Full. A second barracks holds 3 more.' : 'That is the most you can have.') : `Each squad is 8 men, paid ${WAGE_PER_MIN}g a minute.`}</small></div>` : '') + s.squads.map(q => { const hp = q.units.reduce((n, u) => n + u.hp, 0) / ((q.type === 'militia' ? 6 : 8) * UNITS[q.type].hp) * 100; return `<button class="sq ${this.selected.has(q) ? 'on' : ''} ${q.routed ? 'run' : ''}" data-sq="${q.id}"><em>${q.group}</em><b>${UNITS[q.type].name}</b><small>${q.units.length} men${q.routed ? ', running!' : q.morale < 45 ? ', shaken' : ''}</small><span><i><u style="width:${hp.toFixed(0)}%;background:#7cc25a"></u></i><i><u style="width:${q.morale.toFixed(0)}%;background:#58a9d0"></u></i></span></button>`; }).join('')); this.fitSquads();
    $('#bell').classList.toggle('on', s.bell); $('#bell').textContent = s.bell ? 'All clear' : 'Ring bell'; this.infoPanel();
    const line = this.guide.line; $('#barnaby').hidden = !line; if (line) this.set('#barnaby p', line);
    const g = !this.guide.bark && this.guide.cur, sel = g ? (g.tool && this.tool === g.tool ? null : g.glow) : null; document.querySelectorAll('.glow').forEach(e => { if (!sel || !e.matches(sel)) e.classList.remove('glow'); }); if (sel) $(sel)?.classList.add('glow');
  }
  // The people, opened up: beds, work and what is for supper
  people() {
    const s = this.sim, n = s.villagers.length, beds = s.housing, out = s.homeless, idle = s.idle, bored = s.jobless, open = s.openJobs, R = s.res, eat = n * EAT_PER_MIN, fish = s.foodPerMin('fishing'), fruit = s.foodPerMin('banana'), net = fish + fruit - eat, felt = t => s.moraleWhy.filter(w => t.test(w[0])).map(w => `${w[0]} ${w[1] > 0 ? '+' : '−'}${Math.abs(w[1])}`).join(', ') || 'No effect on morale';
    const li = (t, v, c = '') => `<li class="${c}">${t}<b>${v}</b></li>`, card = (h, tone, word, rows, tip) => `<section><header><b>${h}</b><em style="color:${tone}">${word}</em></header><ul>${rows}</ul><small>${tip}</small></section>`, G = '#4f9a3a', B = '#c8372d', Y = '#b87a10', left = net < -.5 ? (R.food + R.fruit) / -net : null, plain = s.plain > NEEDS.plainAfter;
    return `<button class="btn" id="folkx" aria-label="Close">×</button><h3>${n} people</h3><p>What they need from you. All of it counts toward everyone's morale${s.phase === 'siege' ? ', once the shooting stops' : ''}.</p><button class="btn" id="folkm">Factions and morale</button>`
      + card('Homes', out ? B : G, out ? `${out} homeless` : 'All housed', li('Beds', beds) + li('Sleeping outside', out, out ? 'n' : 'y') + li('Morale', felt(/outside/)), out ? `Build ${Math.ceil(out / DEFS.shack.houses)} more shack${out > DEFS.shack.houses ? 's' : ''}.` : 'People move in when there is a free bed. A few also come for open jobs, bed or not.')
      + card('Jobs', bored > NEEDS.spare ? B : G, bored > NEEDS.spare ? 'Too many idle' : 'Fine', li('Working', n - idle) + li('Idle now', idle) + li('Out of work a while', bored, bored > NEEDS.spare ? 'n' : 'y') + li('Open jobs', open) + li('Morale', felt(/work/)), `Idle people do the building, so up to ${NEEDS.spare} out of work bothers nobody.`)
      + card('Food', R.food + R.fruit <= 0 ? B : plain || left != null ? Y : G, R.food + R.fruit <= 0 ? 'Starving' : plain ? 'Sick of fish' : left != null ? 'Running down' : 'Plenty', li('Fish caught a minute', Math.round(fish)) + li('Bananas a minute', Math.round(fruit), fruit ? 'y' : '') + li('Eaten a minute', Math.round(eat)) + li('Morale', felt(/fish|meals|Food|Starving/)), left != null ? `At this rate the food lasts about ${Math.max(1, Math.round(left))} minute${Math.round(left) > 1 ? 's' : ''}.` : fruit ? 'Fish and bananas keep everyone cheerful.' : 'Nothing but fish gets old after a few minutes. Try a Banana Grove.');
  }
  // The squad list stops at the building bar: cards slim down as the army grows, and scroll if even that is not enough
  fitSquads() {
    const n = this.sim.squads.length, key = [n, innerWidth, innerHeight, $('#hire')?.offsetHeight].join(); if (key === this.fitKey) return; this.fitKey = key;
    const L = $('#squads'), room = $('#bar').getBoundingClientRect().top - L.getBoundingClientRect().top - 8; L.classList.remove('slim'); L.style.maxHeight = ''; if (L.offsetHeight > room || n > 3) L.classList.add('slim'); L.style.maxHeight = Math.max(120, room) + 'px';
    $('#hud').classList.toggle('army', L.offsetHeight > room - 175); // Barnaby steps aside
  }
  // Morale, opened up: who is happy, who is not, and why
  folkPanel() {
    const s = this.sim, P = $('#folk'); P.hidden = !this.folk; if (!this.folk) return; const tone = v => v >= HAPPY ? '#4f9a3a' : v <= ANGRY ? '#c8372d' : '#d99a1f', sign = n => n > 0 ? '+' + n : n < 0 ? '−' + -n : '';
    if (this.folk === 'people') { this.set('#folk', this.people()); return; }
    this.set('#folk', `<button class="btn" id="folkx" aria-label="Close">×</button><h3>Morale ${Math.round(s.morale)}</h3><p>The average of four factions, by their share of the town. At zero, they put you back in the rowboat.</p><button class="btn" id="folkp">Homes, jobs and food</button>${s.moraleWhy.length ? `<p class="all"><b>Felt by everyone:</b> ${s.moraleWhy.map(w => `${w[0]} ${sign(w[1])}`).join(', ')}</p>` : ''}` + Object.entries(FACTIONS).map(([k, F]) => {
      const v = s.factions[k]; return `<section><header><b>${F.name}</b><small title="Share of the town">${Math.round(F.share * 100)}%</small><em style="color:${tone(v)}">${v >= HAPPY ? 'Happy' : v <= ANGRY ? 'Angry' : 'Content'} ${Math.round(v)}</em></header><i><u style="width:${v.toFixed(0)}%;background:${tone(v)}"></u></i><ul>${s.wants[k].map(w => `<li class="${w.ok ? 'y' : w.ok === false ? 'n' : ''}">${w.text}<b>${sign(w.n)}</b></li>`).join('')}</ul><small>${F.perk}</small></section>`; }).join(''));
  }
  // what a building has brought in since it was built, and roughly what that is worth
  lifetime(b) {
    const n = Math.floor(b.made || 0), N = n.toLocaleString('en-US'), each = { fishing: TRADE.food.gold / TRADE.food.n, banana: TRADE.fruit.gold / TRADE.fruit.n, lumber: TRADE.timber.gold / TRADE.timber.n, distillery: RUM_PRICE }[b.type];
    return `${N} ${{ fishing: 'fish', banana: 'bananas', lumber: 'timber', plantation: 'sugar', distillery: 'rum', goldmine: 'gold', tavern: 'rum served' }[b.type]}${each && n ? `, worth about ${Math.round(n * each).toLocaleString('en-US')} gold` : ''}`;
  }
  infoPanel() {
    const s = this.sim, b = this.pick, I = $('#info'), sel = [...this.selected]; let h = ''; const B = (a, t, x = '', c = '') => `<button class="btn ${c}" data-do="${a}" ${x}>${t}</button>`;
    const trade = `<div class="row">${B('powder', `5 gunpowder: ${s.powderPrice}g`, 'id="buypowder"')}${B('timber', `${TIMBER_DEAL.n} timber: ${TIMBER_DEAL.gold}g`)}</div>`;
    if (this.tool) h = `<h3>${DEFS[this.tool].name}</h3><p>${this.tool === 'wall' ? 'Hold the left button and drag a line.' : 'Click the map to place it.'} Right-click to cancel.</p>${this.tool === 'wall' ? '' : `<div class="row">${B('turn', 'Turn it')}${this.tool === 'gate' ? '' : B('resmap', `Resource map: ${this.resOn ? 'on' : 'off'}`, `aria-pressed="${this.resOn}"`, this.resOn ? 'on' : '')}</div>${this.resOn && this.tool !== 'gate' ? '<div class="key"><span>Can\'t build</span><i></i><span>Best</span></div>' + `<p>${{ fishing: 'Greener: more fish, shorter walk to the dock.', lumber: 'Greener: thicker trees, shorter walk to the dock.', goldmine: 'Greener: more gold a minute. Look for gold showing in the rock.', plantation: 'Greener: richer soil, shorter walk to the dock.', distillery: 'Greener: closer to the dock.', tavern: 'Greener: closer to the dock.' }[this.tool] || 'Works equally well on any green square.'}</p>` : ''}`}`;
    else if (sel.length) { const q = sel[0]; h = `<h3>${sel.length > 1 ? sel.length + ' squads' : UNITS[q.type].name}</h3><p>Click the ground, a wall or an enemy to send them. Right-click to let go.</p><div class="row">${[['hold', 'Hold'], ['defend', 'Defend'], ['chase', 'Chase']].map(([k, t]) => B('stance', t, `data-v="${k}" title="${{ hold: 'Stay put and fight what comes', defend: 'Fight nearby, then return', chase: 'Hunt them down' }[k]}"`, sel.every(q => q.stance === k) ? 'on' : '')).join('')}</div><div class="row">${B('fallset', 'Set fallback point', '', this.mode === 'fallback' ? 'on' : '')}${B('fall', 'Fall back now')}${sel.every(q => q.type === 'militia') ? B('disband', 'Send home') : ''}</div>`; }
    else if (b) {
      const D = DEFS[b.type]; h = `<h3>${D.name}</h3><p>${D.desc}</p>`; if (!b.done) h += `<p>Building: ${Math.floor(b.progress * 100)}%</p>`;
      if (D.workers && b.done) h += `<div class="row"><b>Workers ${s.workersOf(b)}/${D.workers}</b>${B('w-', '−', 'aria-label="Fewer workers"')}${B('w+', '+', 'aria-label="More workers"')}<small>${s.idle} idle</small></div>`; { const o = b.done && D.workers ? s.output(b.type, b.x, b.z, s.workersOf(b), b.q) : null; if (o != null) h += `<p>About ${Math.round(o)} ${{ fishing: 'fish', banana: 'bananas', lumber: 'timber', plantation: 'sugar', distillery: 'rum', goldmine: 'gold' }[b.type]} a minute at this spot.</p>`; }
      if (b.done && D.workers) h += `<p>Lifetime: <b>${this.lifetime(b)}</b></p>`;
      if (b.type === 'cove' && b.done && s.crew) h += `<p>${CAPTAINS[s.crew.captain].name}'s crew. Plunder so far: <b>${Math.round(s.plunder).toLocaleString('en-US')} gold</b>.</p><div class="row">${B('table', "Captain's table")}</div>`;
      if (b.type === 'tavern' && b.done) h += `<p>Rum in the cellar: ${b.rum}</p>`; if (b.type === 'dock') h += `<table class="deal">${[['food', 'Fish'], ['fruit', 'Bananas'], ['timber', 'Lumber'], ['rum', 'Rum']].map(([k, n]) => { const q = s.batch(k), T = TRADE[k]; return `<tr><th>${n}<small>${Math.floor(s.res[k])} in store</small></th><td>${B('sell', `Sell ${q.n}: ${q.gold}g`, `data-k="${k}" ${s.res[k] < q.n || s.phase === 'siege' ? 'disabled' : ''}`)}</td><td>${T ? `<button class="btn ${s.selling[k] ? 'on' : ''}" data-g="${k}" aria-pressed="${s.selling[k]}" title="Keeps selling whatever is above ${T.keep}">Auto</button>` : ''}</td></tr>`; }).join('')}</table><p><small>${s.phase === 'siege' ? 'No buyers during an attack.' : `Auto sells the extra for you, keeping ${TRADE.food.keep} fish, ${TRADE.fruit.keep} bananas and ${TRADE.timber.keep} lumber.`}</small></p><b>Buy</b>`; if (b.type === 'dock' || b.type === 'cannon') h += trade;
      if (b.type === 'barracks' && b.done) h += `<p>${s.regulars} of ${s.capacity} squads hired. Hire more from the list on the left.</p>`; if (b.type === 'barracks' || b.type === 'mansion') h += `<div class="row">${B('militia', 'Raise militia (6 villagers)')}</div>`;
      if (b.type === 'mansion') h += `<div class="row">${B('repairall', 'Repair everything')}</div>`;
      if (b.type !== 'dock') { h += `<p>Health ${Math.max(0, Math.round(b.hp / b.max * 100))}%</p><div class="row">${b.done && b.hp < b.max ? B('repair', `Repair: ${s.repairCost(b)} timber`) : ''}${b.type !== 'mansion' ? B('demolish', 'Demolish', '', 'red') : ''}</div>`; }
      if (b.done && b.type !== 'wall') h += `<div class="row">${this.view.eye ? B('lookout', 'Back to the map', '', 'on') : B('lookout', 'Look out from here')}</div>`;
    } else if ((s.phase === 'prep' || s.phase === 'siege')) h = `<h3>Supplies</h3>${trade}${s.phase === 'prep' ? `<div class="row">${B('dock', 'Sell goods for gold')}</div>` : ''}`;
    I.hidden = !h; I.classList.toggle('placing', !!this.tool); I.classList.toggle('trading', !this.tool && !sel.length && b?.type === 'dock'); if (h) this.set('#info', h);
  }

  // ---------- input ----------
  setTool(t) { this.tool = t; this.mode = null; this.dragWall = null; if (t) { this.pick = null; this.selected.clear(); } if (!t) { this.view.ghost(null); this.view.loop('range'); this.view.resources(null); this.site = null; } }
  pauseToggle() { this.paused = !this.paused; if (this.sim.phase === 'siege') this.didPause = true; this.sound.play('click'); }
  select(list, add) { if (!add) this.selected.clear(); for (const q of list) this.selected.has(q) && add ? this.selected.delete(q) : this.selected.add(q); this.pick = null; if (this.tool) this.setTool(null); this.sound.play('click'); }
  fallBack() { const l = this.selected.size ? [...this.selected] : this.sim.squads; for (const q of l) this.sim.fallBack(q); if (l.length) this.sound.play('rout'); }
  input() {
    // In look mode a left drag turns the camera instead. Dragging on the Look button itself also turns it.
    // Left drag moves the map, wheel zooms, wheel-button drag turns it. Left click selects and orders. Right drag boxes troops, right click lets go.
    const el = this.view.el, M = this.mouse, DRAG = 6, turn = (dx, dy) => { const c = this.view.cam, i = this.view.eye; c.yaw -= dx * (i ? .004 : .006); if (i) i.tilt = clamp(i.tilt + dy * .004, -.9, .5); else c.pitch = clamp(c.pitch + dy * .005, .04, 1.35); this.camMoved += (Math.abs(dx) + Math.abs(dy)) * .1; };
    $('#look').addEventListener('pointerdown', e => { if (e.button !== 0) return; M.x = e.clientX; M.y = e.clientY; this.press = { b: 0, look: true, x: M.x, y: M.y }; });
    addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('pointermove', e => {
      const dx = e.clientX - M.x, dy = e.clientY - M.y, p = this.press, c = this.view.cam, n = this.view.now; M.x = e.clientX; M.y = e.clientY; M.over = e.target === el; if (M.over) $('#tip').hidden = true;
      if (!p) return; if (!p.drag && Math.hypot(M.x - p.x, M.y - p.y) > DRAG) p.drag = true; if (!p.drag) return;
      if (p.look || (p.b === 0 && this.looking && !this.dragWall)) { turn(dx, dy); } else if (p.b === 0 && !this.dragWall) { // the ground follows the pointer
        const k = 2 * n.dist * Math.tan(this.view.camera.fov * Math.PI / 360) / innerHeight, X = dx * k, Z = dy * k / Math.max(.4, Math.sin(n.pitch)), y = n.yaw, mx = -(X * Math.cos(y) + Z * Math.sin(y)), mz = X * Math.sin(y) - Z * Math.cos(y);
        c.x += mx; c.z += mz; n.x += mx; n.z += mz; this.camMoved += Math.hypot(mx, mz);
      } else if (p.b === 1) turn(dx, dy); else if (p.b === 2) this.box = { x: p.x, y: p.y };
    });
    el.addEventListener('pointerdown', e => {
      if (!this.playing) return; e.preventDefault(); M.x = e.clientX; M.y = e.clientY; M.over = true; this.folk = false; this.press = { b: e.button, x: M.x, y: M.y }; try { el.setPointerCapture(e.pointerId); } catch {}
      if (e.button === 0 && this.tool === 'wall') this.dragWall = this.aim();
    });
    addEventListener('pointerup', e => {
      const p = this.press; if (!p || p.b !== e.button) return; this.press = null; if (p.look) { if (!p.drag) this.setLook(!this.looking); return; }
      if (p.b === 0) { if (this.dragWall) this.placeWall(e.shiftKey); else if (!p.drag) this.click(e.shiftKey); return; }
      if (p.b !== 2) return; const b = this.box; this.box = null;
      if (!b) { if (this.tool || this.mode) this.setTool(null); else { this.selected.clear(); this.pick = null; } return; }
      const x0 = Math.min(b.x, M.x), x1 = Math.max(b.x, M.x), y0 = Math.min(b.y, M.y), y1 = Math.max(b.y, M.y);
      this.select(this.sim.squads.filter(q => q.units.some(u => { const p = this.view.project(u.x, u.y + 1, u.z); return p.on && p.x > x0 && p.x < x1 && p.y > y0 && p.y < y1; })), e.shiftKey);
    });
    el.addEventListener('wheel', e => { e.preventDefault(); const c = this.view.cam, was = c.dist, g = this.view.ground(M.x, M.y); c.dist = clamp(was * Math.exp(clamp(e.deltaY, -240, 240) * .0011), 18, 150); if (g) { const k = 1 - c.dist / was; c.x += (g.x - c.x) * k; c.z += (g.z - c.z) * k; } this.camMoved += 8; }, { passive: false });
    addEventListener('blur', () => { this.keys = {}; this.press = this.box = this.dragWall = null; });
    addEventListener('keyup', e => { this.keys[e.code] = false; });
    addEventListener('keydown', e => {
      if (!this.playing || $('#modal').innerHTML) { if (e.code === 'Escape' && $('#hc')) $('#hc').click(); return; } if (e.ctrlKey || e.metaKey || e.altKey) return; this.keys[e.code] = true; if (e.repeat) return; const c = e.code;
      if (c === 'Space') { e.preventDefault(); this.pauseToggle(); } else if (c === 'Escape') { if (this.view.eye) this.setLook(false); else if (this.tool || this.mode) this.setTool(null); else { this.selected.clear(); this.pick = null; } } else if (c === 'KeyR') this.rot = (this.rot + 1) % 4; else if (c === 'KeyB') this.sim.toggleBell(); else if (c === 'KeyF') this.fallBack(); else if (c === 'KeyG') { if (this.selected.size) { this.mode = 'fallback'; this.toast('Click where they should fall back to.'); } }
      else if (c === 'Comma') { this.speed = Math.max(1, this.speed - 1); this.didSpeed = true; } else if (c === 'Period') { this.speed = Math.min(3, this.speed + 1); this.didSpeed = true; } else if (c === 'KeyH') this.help();
      else if (/^Digit[1-9]$/.test(c)) { const n = +c[5]; if (e.shiftKey) { if (this.selected.size) { this.groups[n] = [...this.selected]; this.toast(`Group ${n} saved.`); } } else { const l = (this.groups[n] || this.sim.squads.filter(q => q.group === n)).filter(q => !q.gone); if (l.length) { if (l.every(q => this.selected.has(q)) && performance.now() - this.lastSel < 450) { this.view.cam.x = l[0].cx; this.view.cam.z = l[0].cz; } this.select(l); this.lastSel = performance.now(); } } }
    });
  }
  unitAt(side, x, y, bd = 26) { let best = null; for (const u of this.sim.units) if (u.side === side) { const p = this.view.project(u.x, u.y + 1, u.z), d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = u; } } return best && { u: best, d: bd }; }
  badge(q) { return this.view.project(q.cx, Math.max(...q.units.map(u => u.y)) + 4.2, q.cz); }
  setLook(on) { this.looking = on; if (!on) this.view.eye = null; $('#look').classList.toggle('on', on); $('#look').setAttribute('aria-pressed', on); document.body.classList.toggle('looking', on); this.sound.play('click'); if (on) this.toast(this.view.eye ? 'Drag to look around. Press Esc to go back to the map.' : 'Drag to turn and tilt. Click Look again to go back to moving the map.'); }
  // a left click on the map
  click(add) {
    const M = this.mouse, s = this.sim, V = this.view, sel = this.selected;
    if (this.tool) { const g = this.aim(); if (g) this.tryPlace(g, add); return; }
    const g = V.ground(M.x, M.y);
    if (this.mode === 'fallback') { this.mode = null; if (g) { for (const q of sel) s.setFallback(q, g.x, g.z); this.mark(g.x, g.z, '#ffffff'); this.toast('Fallback point set.', 'good'); } return; }
    const near = (o, up) => { const p = V.project(o.x, groundY(o.x, o.z) + up, o.z); return p.on && Math.hypot(p.x - M.x, p.y - M.y) < 22; }, clue = s.clues?.find(c => near(c, 2.6)); if (clue) { collect(s, clue.id); return; }
    if (s.crew && s.crew.state === 'port') { const p = V.project(17, 5, 43.5); if (p.on && Math.hypot(p.x - M.x, p.y - M.y) < clamp(1500 / V.now.dist, 14, 40)) { this.table(); return; } }
    if (s.rat && (near(s.rat, 1) || near(s.rat, 4.4))) { const q = chase(s, [...sel]); if (q) { s.rat.seen = true; this.toast(`${UNITS[q.type].name} are giving chase!`, 'good'); this.sound.play('order'); } else this.toast('No soldiers to send!', 'bad'); return; }
    const tag = s.squads.find(q => { if (q.cx === undefined) return false; const p = this.badge(q); return p.on && Math.hypot(p.x - M.x, p.y - M.y) < 14; }); if (tag) return this.select([tag], add);
    const foe = sel.size ? this.unitAt('e', M.x, M.y) : null, own = this.unitAt('p', M.x, M.y);
    if (foe && (!own || foe.d <= own.d)) { for (const q of sel) { s.orderAttack(q, foe.u); q.placed = true; } this.mark(foe.u.x, foe.u.z, '#ff5a4a'); this.sound.play('order'); return; }
    if (own) { const kind = s.squads.filter(q => q.type === own.u.type); if (add || !kind.every(q => sel.has(q))) return this.select(kind, add); } // one click picks up everyone of that kind
    const b = V.building(s, M.x, M.y), open = !b || ['wall', 'gate', 'plantation', 'banana', 'dock'].includes(b.type);
    if (sel.size && open) { if (b?.type === 'wall') this.orderAt(b.x, b.z); else if (g) this.orderAt(g.x, g.z); return; }
    sel.clear(); this.pick = b; if (b) { this.didInspect = true; if (b.type === 'dock') this.didTrade = true; this.sound.play('click'); }
  }
  mark(x, z, c = '#8dff6a') { if (this.sim.chaser && this.selected.has(this.sim.squads.find(q => q.id === this.sim.chaser))) this.sim.chaser = null; // a new order calls off the chase
    this.marks.push({ x, z, c, t: .7 }); }
  orderAt(x, z) {
    const l = [...this.selected]; if (!l.length) return; const s = this.sim, w = c => s.byId(s.occ[c])?.type === 'wall', spots = [];
    if (w(cellAt(x, z)) && l.length > 1) { const W = s.buildings.filter(b => b.type === 'wall').sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)); for (const b of W) if (spots.length < l.length && spots.every(p => Math.hypot(p.x - b.x, p.z - b.z) >= 7.5)) spots.push(b); }
    const cy = Math.cos(this.view.now.yaw), sy = Math.sin(this.view.now.yaw); let ran = 0;
    l.forEach((q, i) => { const o = (i - (l.length - 1) / 2) * 6.5, p = spots[i] || { x: x + o * cy, z: z - o * sy }; if (s.orderMove(q, p.x, p.z)) { q.placed = true; this.mark(q.x, q.z); } else ran++; });
    if (ran === l.length) { this.toast('They are too busy running.', 'bad'); this.sound.play('bad'); } else this.sound.play('order');
  }
  // where the current tool is aimed; gates snap onto the wall under the pointer
  aim() {
    const M = this.mouse, g = this.view.ground(M.x, M.y); if (this.tool !== 'gate') return g; const b = this.view.building(this.sim, M.x, M.y); if (b?.type !== 'wall') return g;
    const w = (dx, dz) => this.sim.byId(this.sim.occ[cellAt(b.x + dx, b.z + dz)])?.type === 'wall', ax = w(2, 0) + w(-2, 0), az = w(0, 2) + w(0, -2); if (ax !== az) this.rot = ax > az ? 0 : 1; return { x: b.x, z: b.z };
  }
  tryPlace(g, keep) {
    const r = this.sim.place(this.tool, g.x, g.z, this.rot); if (!r.ok) { this.toast(r.reason, 'bad'); this.sound.play('bad'); return; } if (!keep) this.setTool(null);
  }
  wallLine(a, b) {
    const out = []; let i = Math.floor((a.x + 96) / 2), j = Math.floor((a.z + 76) / 2); const I = Math.floor((b.x + 96) / 2), J = Math.floor((b.z + 76) / 2), dx = Math.abs(I - i), dz = Math.abs(J - j), sx = Math.sign(I - i), sz = Math.sign(J - j); let ix = 0, iz = 0; out.push(j * 96 + i);
    while ((ix < dx || iz < dz) && out.length < 90) { if ((.5 + ix) * dz < (.5 + iz) * dx) { i += sx; ix++; } else { j += sz; iz++; } if (i >= 0 && j >= 0 && i < 96 && j < 76) out.push(j * 96 + i); } return out;
  }
  placeWall() {
    const g = this.view.ground(this.mouse.x, this.mouse.y), a = this.dragWall; this.dragWall = null; if (!g || !a) return; let n = 0, why = '';
    for (const c of this.wallLine(a, g)) { const r = this.sim.place('wall', cellX(c), cellZ(c)); if (r.ok) n++; else if (r.reason !== 'Something is already there') why = r.reason; } if (why) this.toast(n ? `${n} wall sections placed. Some blocked: ${why.toLowerCase()}.` : why, n ? 'info' : 'bad');
  }
  siteText(t, x, z, rm) {
    const s = this.sim, o = s.output(t, x, z), v = o == null ? (t === 'tavern' ? rm.v[cellAt(x, z)] : null) : rm.score(o); if (v == null || v < 0) return null;
    const word = v > .8 ? 'Excellent spot' : v > .5 ? 'Good spot' : v > .22 ? 'Fair spot' : 'Poor spot'; return { v, text: word + (o == null ? '' : `: about ${Math.round(o)} ${{ fishing: 'fish', banana: 'bananas', lumber: 'timber', plantation: 'sugar', distillery: 'rum', goldmine: 'gold' }[t]} a minute`) };
  }
  updateTool() {
    const t = this.tool; if (!t) return; const g = this.mouse.over && this.aim(); const mapped = t !== 'wall' && t !== 'gate', rm = mapped ? this.sim.resourceMap(t, this.rot) : null; this.view.resources(this.resOn ? rm : null); this.site = null;
    if (!g) { this.view.ghost(null); return; } const s = this.sim;
    if (t === 'wall') { const cells = this.dragWall ? this.wallLine(this.dragWall, g) : [cellAt(g.x, g.z)]; let gold = s.res.gold, tim = s.res.timber; this.view.ghost({ type: 'wall', cells: cells.map(c => { const ok = s.canPlace('wall', cellX(c), cellZ(c), 0, true).ok && gold >= 3 && tim >= 1; if (ok) { gold -= 3; tim--; } return { c, ok }; }) }); return; }
    const p = s.canPlace(t, g.x, g.z, this.rot), cells = s.cellsOf(p.x, p.z, p.w, p.d); this.why = p.ok ? '' : p.reason; if (p.ok && rm) this.site = this.siteText(t, p.x, p.z, rm); this.view.ghost({ type: t, x: p.x, z: p.z, rot: this.rot, ok: p.ok, y: Math.max(...cells.map(c => CH[c])), cells: cells.map(c => ({ c, ok: p.ok })) });
    this.view.loop('range', p.x, p.z, t === 'cannon' ? CANNON.range : t === 'watchtower' ? 32 : 0);
  }
  updateCamKeys(dt) {
    const K = this.keys, c = this.view.cam, v = c.dist * .85 * dt; let x = 0, z = 0; if (K.KeyW || K.ArrowUp) z--; if (K.KeyS || K.ArrowDown) z++; if (K.KeyA || K.ArrowLeft) x--; if (K.KeyD || K.ArrowRight) x++;
    if (x || z) { c.x += (x * Math.cos(c.yaw) + z * Math.sin(c.yaw)) * v; c.z += (-x * Math.sin(c.yaw) + z * Math.cos(c.yaw)) * v; this.camMoved += v; } if (K.KeyQ) { c.yaw -= dt * 1.5; this.camMoved += dt * 14; } if (K.KeyE) { c.yaw += dt * 1.5; this.camMoved += dt * 14; }
  }

  // ---------- things the simulation reports ----------
  near(e) { const n = this.view.now; return clamp(1.15 - Math.hypot(e.x - n.x, e.z - n.z) / (70 + n.dist), .12, 1); }
  handle(e) {
    const S = this.sound, B = this.guide; this.view.event(e);
    if (e.type === 'toast') { this.toast(e.text, e.tone); if (e.at && e.tone === 'bad') this.alert(e.at.x, e.at.z); } else if (e.type === 'float') { if (this.floats.length < 40) this.floats.push({ ...e, t: 0 }); if (e.res === 'gold') S.play('coin'); }
    else if (e.type === 'shot') S.play('shot', this.near(e)); else if (e.type === 'cannon') S.play('cannon', this.near(e)); else if (e.type === 'boom') S.play(e.wet ? 'splash' : 'boom', this.near(e)); else if (e.type === 'sfx') S.play(e.name, e.x !== undefined ? this.near(e) : 1); else if (e.type === 'music') S.mode = e.name;
    else if (e.type === 'stage') { this.toast(e.n === 2 ? 'Fed, housed, and thirsty.' : 'Rum is flowing. Now, about defense.', 'good'); S.play('done'); } else if (e.type === 'offer') setTimeout(() => this.offer(), 900); else if (e.type === 'choice') { const n = this.sim.wave.ships; B.say({ raid: 'You raided Spain. I shall pack. The tavern says a whole squadron is fitting out.', tax: 'The tavern says Spain is outfitting warships. It seems taxes offend them.', pass: 'Very restrained. The tavern says they are coming anyway, on principle.' }[e.id], 9); this.toast(`Rumor: ${n} Spanish warship${n > 1 ? 's' : ''} fitting out`, 'bad'); }
    else if (e.type === 'captain') { const C = CAPTAINS[e.captain]; B.say(`${C.name} is here about the ship, Governor. ${{ maud: 'She asked where we keep the gold. Then where Spain keeps theirs.', cobb: 'He has counted the lifeboats. Twice. He would like more lifeboats.', finch: 'Finch lost a leg at cards and won back two.' }[e.captain]}`, 10); this.toast(`${C.name} has joined you.`, 'good'); S.play('done'); }
    else if (e.type === 'sailed') { for (const q of e.lent) this.selected.delete(q); this.toast(e.rogue ? `${CAPTAINS[this.sim.crew.captain].name} ignored you and went after Spain!` : `The crew set out to rob ${NATIONS[e.target].name.replace('The', 'the')}.${e.lent.length ? ` ${e.lent.length} squad${e.lent.length > 1 ? 's' : ''} aboard.` : ''}`, e.rogue ? 'bad' : 'info'); S.play('horn', .4); }
    else if (e.type === 'home') { if (e.early) { this.toast('The crew came home empty-handed, as ordered.'); return; } this.toast(e.ok ? `Plunder! ${e.value} gold's worth from ${NATIONS[e.k].name.replace('The', 'the')}.` : `The ${NATIONS[e.k].adj} ship fought back. Only ${e.value} gold, and a sorry-looking crew.`, e.ok ? 'good' : 'bad'); if (e.bonus) this.toast(e.bonus === 'cannon' ? 'They brought back a cannon! The next tower is cheaper.' : 'Two prisoners asked to stay. The food is better here.', 'good'); if (e.hurt) this.toast(`${e.hurt} of your soldiers did not come back.`, 'bad'); this.floats.push({ x: 17, z: 43, text: `+${e.value} plunder`, res: 'gold', t: 0 }); S.play(e.ok ? 'win' : 'bad'); this.save(); }
    else if (e.type === 'temper') { if (e.up) this.toast(`${NATIONS[e.k].name} ${e.k === 'dutch' ? 'are' : 'is'} ${e.now.toLowerCase()}.`, e.now === 'Annoyed' ? 'info' : 'bad'); else this.toast(`${NATIONS[e.k].name} ${e.k === 'dutch' ? 'are' : 'is'} ${e.now.toLowerCase()} again.`, 'good'); }
    else if (e.type === 'demand') { this.toast(`${NATIONS[e.k].name} want${e.k === 'dutch' ? '' : 's'} ${e.gold} gold, or else.`, 'bad'); B.once('demand', 'A letter, Governor. It says "pay", and then it says it again with a different pen. Paying calms them down. Not paying does the other thing.', 9); S.play('bad'); }
    else if (e.type === 'waiting') this.toast('Your ship is waiting out at sea until the fighting stops.');
    else if (e.type === 'warn' && this.sim.mission === 4) {
      const s = this.sim, w = s.wave, away = s.crew?.state === 'out'; B.say((s.final ? `${names(s.foes)}. Together. They have never agreed on anything before, Governor. We did that.` : { spain: 'Spain has had enough of us. Marines, at the harbor. They sent an itemized bill.', england: 'The English are coming. A great many ships and a great deal of cannon. They sent a very polite note.', france: 'The French mean to land in the WEST, behind us. They have packed lunch.', dutch: 'The Dutch have hired people to come in the night, on the NORTH beach. They negotiated a discount.' }[s.foes[0]]) + (away ? ' And our crew is still at sea.' : ''), 12);
      this.toast(s.final ? 'All of your worst enemies are coming at once!' : `${NATIONS[s.foes[0]].adj} fleet on the way!`, 'bad'); if (w.ships) this.alert(2, 50, 14); if (w.flank) this.alert(FLANKS[s.side].at.x, FLANKS[s.side].at.z, 14); if (w.third) this.alert(FLANKS.north.at.x, FLANKS.north.at.z, 14); this.save();
    }
    else if (e.type === 'ratseen') { this.toast('A hooded figure! Click them to give chase.', 'bad'); this.alert(e.x, e.z, 8); S.play('bad'); }
    else if (e.type === 'sabotage') { this.toast(e.text, 'bad'); this.alert(e.x, e.z, 9); S.play('boom', .5); }
    else if (e.type === 'foiled') { this.toast('Caught in the act! They dropped something and ran.', 'good'); S.play('done'); }
    else if (e.type === 'clue') { const c = CLUES[e.i]; this.toast(`Clue: ${c.what.toLowerCase()}. ${c.fits.map(k => FACTIONS[k].name).join(' or ')}.`, 'good'); S.play('coin'); }
    else if (e.type === 'wrong') { B.say(`It was not ${FACTIONS[e.k].name}. They have written a song about you, Governor. It is not a kind song. And the real rat is laughing.`, 9); this.toast(`Wrong! ${FACTIONS[e.k].name} are furious.`, 'bad'); S.play('bad'); }
    else if (e.type === 'trap') { this.save(); setTimeout(() => this.trap(), 500); }
    else if (e.type === 'third') { const n = e.side === 'north' ? 'north' : 'west'; this.toast(`More ships in the ${n}!`, 'bad'); this.alert(e.x, e.z, 14); B.say(`And the ${n} beach as well! That is all of the beaches, Governor. We have run out of beaches.`, 7); }
    else if (e.type === 'warn' && this.sim.mission === 3) {
      const n = e.side === 'north' ? 'north' : 'west', at = { x: 2, z: 50 }, F = FLANKS[e.side].at;
      B.say(e.trap ? 'The letter is sent. The whole armada, on one beach, expecting nobody. I have never enjoyed anything so much. Move everyone there, Governor.' : e.raid ? 'The armada! Harbor, west AND north, and they know where everything is. We never did find the rat. I am hiding in the rum.' : `Sails tonight, on the ${n} beach. Our emptiest one. Somebody told them, Governor.`, 11);
      this.toast(e.trap ? 'The trap is set. Get ready!' : e.raid ? 'The armada is coming to every beach!' : `Night raid coming to the ${n} beach!`, e.trap ? 'good' : 'bad'); if (e.trap !== 'dock') this.alert(F.x, F.z, 14); if (e.trap === 'dock' || (e.raid && !e.trap)) this.alert(at.x, at.z, 14); if (e.raid && !e.trap) this.alert(FLANKS.north.at.x, FLANKS.north.at.z, 14); this.save();
    }
    else if (e.type === 'warn') { B.say(['A fisherman saw one dark sail slip behind the volcano. They mean to land on the NORTH beach tonight, right beside the gold. How did they know?', 'More ships, Governor. Some for the harbor, some for the north beach. They have read our map again.', 'The treasure fleet. Warships for the harbor and warships for the mine. I have written my will. You are not in it.'][e.raid], 11); this.toast(['Night raid coming to the north beach!', 'Attack coming on both beaches!', 'The treasure fleet is coming!'][e.raid], 'bad'); const N = FLANKS.north.at; this.alert(N.x, N.z, 14); if (e.raid) this.alert(2, 50, 14); this.save(); }
    else if (e.type === 'repelled') { B.say(this.sim.mission === 4 ? 'They have gone home to think about it. They will be calmer for a while. Our crew, I notice, is not.' : this.sim.mission === 3 ? 'They have gone, for now. Next time they bring the whole armada, unless we find the rat and make them write one more letter.' : e.again ? 'We beat the fleet, but the vault is not full. They will be back until it is, or until we are not.' : e.raid === 1 ? 'They have gone. I counted the gold, then the people. All in the proper order. Patch things up; they will want another go.' : 'Twice now! They will send everything they have next. I would build accordingly.', 10); this.toast('Attack beaten! Back to work.', 'good'); S.play('win'); this.save(); }
    else if (e.type === 'sighted' && !e.n) { this.toast(`Lookout: sails to the ${e.side}!`, 'bad'); } else if (e.type === 'sighted') { this.toast(`Lookout: ${e.n} sail${e.n > 1 ? 's' : ''} heading for the harbor!`, 'bad'); this.alert(2, 55); } else if (e.type === 'siege') { S.mode = 'battle'; if (this.sim.sighted) B.say('Here they come. I will be under the desk if you need me.', 6); }
    else if (e.type === 'west') { if (e.side === 'north') { B.say(e.early ? 'Sails in the NORTH! The watchtower has them!' : 'They are ashore in the NORTH, and heading for the gold!', 8); this.toast('Landing on the north beach!', 'bad'); this.alert(e.x, e.z, 14); return; } B.say(e.early ? "Sails in the WEST! They're going for the OTHER beach!" : "They're on the OTHER beach! They're already IN the sugar!", 9); this.toast('Landing on the west beach!', 'bad'); this.alert(e.x, e.z, 14); } else if (e.type === 'over') { S.mode = 'calm'; this.ending(e); }
  }
  alert(x, z, t = 7) { if (this.alerts.some(a => Math.hypot(a.x - x, a.z - z) < 10)) return; this.alerts.push({ x, z, t }); }

  // ---------- flat drawing: map, bars, labels ----------
  drawMapBase() {
    const c = this.mapBase = document.createElement('canvas'); c.width = 190; c.height = 150; const g = c.getContext('2d'), im = g.createImageData(190, 150);
    for (let j = 0; j < 150; j++) for (let i = 0; i < 190; i++) { const x = i - 95, z = j - 75, h = H(x, z), s = 1 + (H(x - 1, z) - h) * .12; let p = h < -2 ? [22, 92, 112] : h < 0 ? [58, 160, 160] : h < 1.5 ? [236, 211, 155] : h > 19 ? [84, 66, 66] : fertile(x, z) ? [112, 112, 52] : [98, 148, 66]; if (h > 1 && roadDist(x, z) < 1.3) p = [201, 160, 104]; const k = (j * 190 + i) * 4; for (let n = 0; n < 3; n++) im.data[k + n] = clamp(p[n] * (h > 0 ? s : 1), 0, 255); im.data[k + 3] = 255; } g.putImageData(im, 0, 0);
  }
  drawMap() {
    const g = $('#map').getContext('2d'), s = this.sim, P = (x, z) => [x + 95, z + 75]; g.drawImage(this.mapBase, 0, 0); g.fillStyle = '#a3763f'; g.fillRect(95, 102, 4, 23); g.fillRect(87, 119, 16, 6);
    for (const b of s.buildings) { g.fillStyle = b.fire > 0 ? '#ff7a1e' : { wall: '#4b4238', gate: '#4b4238', mansion: '#f08a86', cannon: '#22252b', watchtower: '#22252b', cove: '#17171d', goldmine: '#ffc93a' }[b.type] || '#7a3b22'; g.fillRect(b.x - b.w / 2 + 95, b.z - b.d / 2 + 75, b.w, b.d); }
    for (const u of s.units) { if (u.side === 'e' && s.hidden(u)) continue; g.fillStyle = u.side === 'e' ? '#ff2a1c' : this.selected.has(u.sq) ? '#b8ff6a' : '#fff'; const [x, y] = P(u.x, u.z); g.fillRect(x - 1, y - 1, 2.4, 2.4); }
    if (s.crew && s.crew.x < 92) { const [x, y] = P(s.crew.x, s.crew.z); g.fillStyle = '#fff'; g.beginPath(); g.arc(clamp(x, 3, 187), clamp(y, 3, 147), 3.4, 0, 7); g.fill(); g.fillStyle = '#17171d'; g.beginPath(); g.arc(clamp(x, 3, 187), clamp(y, 3, 147), 2, 0, 7); g.fill(); }
    for (const b of [...s.ships, ...s.boats]) { if (s.hidden(b)) continue; if (b.hp !== undefined && b.hp <= 0) continue; const [x, y] = P(b.x, b.z); g.fillStyle = '#ff2a1c'; g.beginPath(); g.arc(clamp(x, 3, 187), clamp(y, 3, 147), b.hp ? 3.4 : 1.6, 0, 7); g.fill(); }
    for (const c of [...(s.clues || []), ...(s.rat?.seen ? [s.rat] : [])]) { const [x, y] = P(c.x, c.z); g.fillStyle = c === s.rat ? '#b06bff' : '#ffd35a'; g.beginPath(); g.arc(x, y, 3.6, 0, 7); g.fill(); }
    for (const a of this.alerts) { const [x, y] = P(a.x, a.z), r = 4 + (performance.now() / 60) % 14; g.strokeStyle = '#ff2a1c'; g.lineWidth = 2; g.beginPath(); g.arc(clamp(x, 5, 185), clamp(y, 5, 145), r, 0, 7); g.stroke(); }
    const c = this.view.now, w = c.dist * .52, h = w * .6; g.save(); g.translate(...P(c.x, c.z)); g.rotate(-c.yaw); g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.strokeRect(-w / 2, -h / 2, w, h); g.restore();
  }
  drawOver(dt) {
    const g = this.g2, d = Math.min(devicePixelRatio, 2), V = this.view, s = this.sim; if (this.over.width !== Math.round(innerWidth * d) || this.over.height !== Math.round(innerHeight * d)) { this.over.width = Math.round(innerWidth * d); this.over.height = Math.round(innerHeight * d); this.over.style.width = innerWidth + 'px'; this.over.style.height = innerHeight + 'px'; } g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); if (!this.playing) return;
    const bar = (x, y, w, k, c) => { g.fillStyle = '#0b2529'; g.fillRect(x - w / 2 - 1, y - 1, w + 2, 7); g.fillStyle = c; g.fillRect(x - w / 2, y, w * clamp(k, 0, 1), 5); }; g.textAlign = 'center';
    for (const b of s.buildings) { const top = b.y + ({ mansion: 15, tavern: 11, watchtower: 16, cannon: 13, gate: 9, wall: 5.5 }[b.type] || 6.5) * SIZE; if (!b.done && b.type !== 'wall') { const p = V.project(b.x, top, b.z); if (p.on) bar(p.x, p.y, 44, b.progress, '#f2b632'); } else if (b.done && b.hp < b.max - 1 && (b.type !== 'wall' || s.time - (b.hitT ?? -99) < 5 || b === this.pick)) { const p = V.project(b.x, top, b.z); if (p.on) bar(p.x, p.y, b.type === 'wall' ? 22 : 48, b.hp / b.max, b.hp < b.max * .35 ? '#e2554a' : '#7cc25a'); } }
    for (const o of s.ships) if (o.hp > 0) { const p = V.project(o.x, 17, o.z); if (p.on) bar(p.x, p.y, 54, o.hp / o.max, '#e2554a'); }
    g.font = '700 14px Georgia,serif'; for (const q of s.squads) if (q.cx !== undefined) { if (!q.units.length) continue; const p = this.badge(q); if (!p.on) continue; g.fillStyle = q.routed ? '#c8372d' : this.selected.has(q) ? '#f2b632' : '#123c43'; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); g.strokeStyle = '#0b2529'; g.lineWidth = 2; g.stroke(); g.fillStyle = this.selected.has(q) ? '#1d2a2c' : '#fff'; g.fillText(q.group, p.x, p.y + 5); }
    if (this.pick && !this.pick.gone) { const p = V.project(this.pick.x, groundY(this.pick.x, this.pick.z), this.pick.z); if (p.on && !this.tool) V.loop('pick', this.pick.x, this.pick.z, Math.max(this.pick.w, this.pick.d) * .62); }
    g.font = '700 15px "Trebuchet MS",sans-serif'; for (const f of this.floats) { f.t += dt; const p = V.project(f.x, groundY(f.x, f.z) + 2.5 + f.t * 2, f.z); if (!p.on) continue; g.globalAlpha = clamp(2.2 - f.t * 1.3, 0, 1); g.lineWidth = 4; g.strokeStyle = '#0b2529'; g.fillStyle = f.res === 'gold' ? '#ffd35a' : '#fff'; g.strokeText(f.text, p.x, p.y); g.fillText(f.text, p.x, p.y); g.globalAlpha = 1; } this.floats = this.floats.filter(f => f.t < 1.7);
    for (const m of this.marks) { m.t -= dt; const p = V.project(m.x, groundY(m.x, m.z) + .2, m.z); g.strokeStyle = m.c; g.lineWidth = 3; g.globalAlpha = clamp(m.t * 2, 0, 1); g.beginPath(); g.ellipse(p.x, p.y, 8 + m.t * 26, 4 + m.t * 14, 0, 0, 7); g.stroke(); g.globalAlpha = 1; } this.marks = this.marks.filter(m => m.t > 0);
    for (const a of this.alerts) { a.t -= dt; const p = V.project(a.x, Math.max(0, H(a.x, a.z)) + 3, a.z), W = innerWidth, Hh = innerHeight; let x = p.x, y = p.y; if (p.behind) { x = W - x; y = Hh; } const off = !p.on; if (off) { const cx = W / 2, cy = Hh / 2, dx = x - cx, dy = y - cy, k = Math.min((W / 2 - 240) / Math.max(1, Math.abs(dx)), (Hh / 2 - 190) / Math.max(1, Math.abs(dy))); x = cx + dx * k; y = cy + dy * k; } const r = 15 + Math.sin(performance.now() / 110) * 3; g.fillStyle = '#c8372d'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#fff'; g.font = '700 19px Georgia,serif'; g.fillText('!', x, y + 6); if (off) { const t = Math.atan2(y - Hh / 2, x - W / 2); g.save(); g.translate(x, y); g.rotate(t); g.beginPath(); g.moveTo(r + 14, 0); g.lineTo(r + 3, -8); g.lineTo(r + 3, 8); g.fill(); g.restore(); } } this.alerts = this.alerts.filter(a => a.t > 0);
    if (this.box) { const b = this.box, M = this.mouse; { g.strokeStyle = '#8dff6a'; g.lineWidth = 2; g.strokeRect(b.x, b.y, M.x - b.x, M.y - b.y); g.fillStyle = '#8dff6a22'; g.fillRect(b.x, b.y, M.x - b.x, M.y - b.y); } }
    if (this.tool && this.mouse.over && this.why && this.tool !== 'wall') { g.font = '700 14px "Trebuchet MS",sans-serif'; g.lineWidth = 4; g.strokeStyle = '#0b2529'; g.strokeText(this.why, this.mouse.x, this.mouse.y - 18); g.fillStyle = '#ffb3a3'; g.fillText(this.why, this.mouse.x, this.mouse.y - 18); }
    if (this.tool && this.mouse.over && this.site) { g.font = '700 15px "Trebuchet MS",sans-serif'; g.lineWidth = 5; g.strokeStyle = '#0b2529'; g.strokeText(this.site.text, this.mouse.x, this.mouse.y - 22); g.fillStyle = this.site.v > .5 ? '#a9f08a' : this.site.v > .22 ? '#ffe07a' : '#ffb3a3'; g.fillText(this.site.text, this.mouse.x, this.mouse.y - 22); }
    if (this.paused && !s.over) { g.font = '700 26px Georgia,serif'; g.lineWidth = 6; g.strokeStyle = '#0b2529'; g.strokeText('Paused. Orders still work.', innerWidth / 2, innerHeight - 190); g.fillStyle = '#fff3dc'; g.fillText('Paused. Orders still work.', innerWidth / 2, innerHeight - 190); }
    for (const c of s.clues || []) { const p = V.project(c.x, groundY(c.x, c.z) + 2.6, c.z); if (!p.on) continue; const k = 14 + Math.sin(performance.now() / 160) * 2; g.globalAlpha = c.t < 15 ? .55 + Math.sin(performance.now() / 90) * .4 : 1; g.fillStyle = '#f2b632'; g.beginPath(); g.arc(p.x, p.y, k, 0, 7); g.fill(); g.strokeStyle = '#0b2529'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#1d2a2c'; g.font = '700 19px Georgia,serif'; g.fillText('?', p.x, p.y + 6); g.globalAlpha = 1; }
    if (s.rat?.seen) { const r = s.rat, p = V.project(r.x, groundY(r.x, r.z) + 4.4, r.z); if (p.on) { g.fillStyle = '#5b2a86'; g.beginPath(); g.arc(p.x, p.y, 13, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#fff'; g.font = '700 17px Georgia,serif'; g.fillText('!', p.x, p.y + 6); } }
  }

  advance(seconds) { for (let i = 0; i < seconds / DT && !this.sim.over; i++) { this.sim.tick(); for (const e of this.sim.drain()) this.handle(e); this.guide.update(DT, this.sim, this); if (this.sim.phase === 'offer') break; } }
  frame(now) {
    requestAnimationFrame(t => this.frame(t)); const real = (now - this.last) / 1000, dt = Math.min(.1, real); this.last = now; this.frames++; this.tune(real);
    if (this.playing) {
      this.updateCamKeys(dt); if (!this.paused) { this.acc += dt * this.speed; let n = 0; while (this.acc >= DT && n++ < 10) { this.acc -= DT; this.sim.tick(); } if (n >= 10) this.acc = 0; }
      for (const e of this.sim.drain()) this.handle(e); if (!this.paused) this.guide.update(dt, this.sim, this);
      for (const q of [...this.selected]) if (q.gone) this.selected.delete(q); if (this.pick?.gone) this.pick = null; if (this.view.eye) { this.standing = true; if (this.tool) this.setLook(false); } else if (this.standing) { this.standing = false; if (this.looking) this.setLook(false); } this.updateTool();
      const L = !this.guide.bark && this.guide.cur; const aim = L && L.at && this.tool === L.tool; if (!aim) this.aimKey = null; else { const k = L.id + this.sim.ver + this.rot; if (k !== this.aimKey) { this.aimKey = k; this.aimAt = this.sim.goodSpot(L.tool, L.at.x, L.at.z, this.rot); } } this.view.point(aim ? this.aimAt : null);
      if (this.frames % 6 === 0) { this.hud(); this.drawMap(); } if ((this.saveT += dt) > 15 && !this.press) { this.saveT = 0; this.save(); }
    } else { this.view.cam.yaw += dt * .025; }
    this.view.sync(this.sim, this.paused ? 1 : clamp(this.acc / DT, 0, 1), this.paused ? dt * .001 : dt, this); if (this.paused) this.view.updateCam(dt); this.drawOver(dt); this.view.render();
  }
}
window.game = new Game();
