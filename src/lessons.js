// Barnaby's teaching prompts. Each clears itself when the player does the thing.
// He teaches controls. He does not give away strategy.
import { FERTILE } from './terrain.js';
const started = (s, t) => s.buildings.some(b => b.type === t);
export const LESSONS2 = [
  { id: 'goldmine', title: 'Gold mines', when: s => s.mission === 2 && s.time > 12, done: s => started(s, 'goldmine'), glow: '#b-goldmine', tool: 'goldmine', at: { x: 12, z: -34 }, text: 'There is gold in the volcano, Governor. Choose the Gold Mine and look for green. The best vein is up north, beside a beach with no walls and a lovely view of Spain.', nag: 'Gold Mine, on a vein. The arrow shows the richest one. The one behind the town is poorer, and safer.' },
  { id: 'repair', title: 'Repairs', when: s => started(s, 'goldmine'), done: s => !s.buildings.some(b => b.done && b.hp < b.max * .9), max: 30, text: 'Spain left dents. Click the mansion and choose Repair everything. It costs timber, but less than starting again.' },
  { id: 'split', title: 'Two beaches', when: s => s.phase === 'prep' && s.raid === 0, done: s => s.squads.some(q => q.dest && q.dest.z < -18), max: 50, glow: '#squads', text: 'The mine is a long way from the harbor. Send a squad up there now, Governor; it cannot walk as fast as you can worry.' },
  { id: 'northtower', title: 'Watching the north', when: s => s.mission === 2 && s.raid > 0, done: s => s.westTower(), max: 35, glow: '#b-watchtower', text: 'The miners cannot hear our bell from up there. A watchtower by the north beach would carry it, and spot sails early.' },
];
export const LESSONS3 = [
  { id: 'rat', urgent: true, title: 'Catching the rat', when: s => s.mission === 3 && !!s.rat?.seen, done: s => s.foiled > 0 || s.clues.length > 0, max: 16, text: 'There! In the hood! Click them and your nearest squad gives chase. Catch them in the act and they always drop an honest clue.' },
  { id: 'clue', urgent: true, title: 'Clues', when: s => s.mission === 3 && s.clues.length > 0, done: s => s.notes.length > 0, max: 60, text: 'They left something behind. Click the gold question mark to pick it up, before somebody treads on it.' },
  { id: 'notebook', title: 'The notebook', when: s => s.mission === 3 && s.notes.length >= 3 && s.phase === 'town', done: (s, u) => u.didNotes, glow: '#notes', text: 'Three clues! Open the notebook. Each clue fits two factions, and only one faction should fit them all.' },
  { id: 'guards', title: 'Keeping watch', when: s => s.mission === 3 && s.strikes > 0 && s.phase === 'town', done: s => s.foiled > 0, max: 26, glow: '#b-watchtower', text: 'Watchtowers and soldiers spot the rat early. Everything worth ruining is by the dock or in the middle of town. I only mention it.' },
];
export const LESSONS4 = [
  { id: 'cove', title: 'The Pirate Cove', when: s => s.mission === 4 && s.time - s.t0 > 10, done: s => started(s, 'cove'), glow: '#b-cove', tool: 'cove', at: { x: 30, z: 30 }, text: 'We are pirates, Governor. I checked. Yet we have not robbed anyone in weeks. Build a Pirate Cove by the water and a captain will come. They always do.', nag: 'Pirate Cove, near the water. The captain is waiting. So is the paperwork.' },
  { id: 'table', title: 'The captain\'s table', when: s => s.mission === 4 && !!s.crew, done: (s, u) => u.didTable, max: 60, glow: '#table', text: 'They sail on their own. You only say who to rob, who to leave alone, and how bold to be. Open the captain\'s table to give your orders.' },
  { id: 'temper', title: 'Angry neighbors', when: s => s.mission === 4 && s.phase === 'town' && Object.values(s.temper).some(t => t >= 55), done: (s, u) => u.didGift, max: 40, glow: '#table', text: 'Someone out there is getting cross with us. A gift calms them, for a price that goes up. So does leaving them alone, but where is the fun in that?' },
];
export const LESSONS = [
  { id: 'pause', urgent: true, title: 'Pausing', when: (s, u) => s.phase === 'siege' && s.siegeT > 14, done: (s, u) => u.didPause, max: 26, glow: '#pause', text: "You can pause time, Governor. I don't ask how. Click Pause, give your orders, then click it again.", nag: 'Pause stops everything. You can still give orders.' },
  { id: 'bell', urgent: true, title: 'Alarm bell', when: s => s.phase === 'siege' && s.dockLanded && !s.bell && !s.retreating, done: s => s.bell, max: 30, glow: '#bell', text: 'Ring the bell! People hide in the mansion when they hear it. I will be there already.' },
  { id: 'camera', title: 'Looking around', when: () => true, done: (s, u) => u.camMoved > 26, max: 28, text: 'Ah. A new governor. I am Barnaby; I come with the house. Hold the left mouse button and drag to move the map. Roll the wheel to zoom. To admire the view, click Look by the small map, then drag.', nag: 'Drag to move. Click Look by the small map, then drag, to turn and tilt.' },
  { id: 'fishing', title: 'Placing buildings', when: () => true, done: s => started(s, 'fishing'), glow: '#b-fishing', tool: 'fishing', at: { x: -13, z: 31 }, text: 'The people are hungry, Governor. The last one ignored that. Briefly. Choose the Fishing Hut, then click a green spot by the water. Green is good. Red is the last governor.', nag: 'Fishing Hut, bottom of the screen. Then click a green square near the arrow.' },
  { id: 'lumber', title: 'Timber', when: s => started(s, 'fishing'), done: s => started(s, 'lumber'), glow: '#b-lumber', tool: 'lumber', at: { x: 5, z: -3 }, text: 'We will need timber for everything. A Lumber Camp belongs near trees. I have learned this from watching.', nag: 'Lumber Camp. Near trees. The arrow is trying to help.' },
  { id: 'shacks', title: 'Homes', when: s => started(s, 'lumber'), done: s => s.count('shack', false) >= 5, glow: '#b-shack', tool: 'shack', at: { x: 10, z: 10 }, text: 'Build two more shacks and new people will row over to fill them. Hold Shift to place several.', nag: 'Two more shacks, Governor. If timber is short, give the lumber camp a moment.' },
  { id: 'workers', title: 'Workers', when: s => s.has('fishing') || s.has('lumber'), done: (s, u) => u.didInspect, max: 40, text: 'Workers find jobs on their own. Click any finished building to add or remove them.', nag: 'Click the fishing hut to see who works there.' },
  { id: 'speed', title: 'Speeding up', when: s => s.time > 50 && s.phase === 'town', done: (s, u) => u.didSpeed, max: 22, glow: '#speeds', text: 'If you find governing slow, these buttons make time hurry.' },
  { id: 'plantation', title: 'Fertile soil', when: s => s.stage === 2, done: s => started(s, 'plantation'), glow: '#b-plantation', tool: 'plantation', at: { x: FERTILE.x, z: FERTILE.z }, text: 'They are fed. Now they want rum. Sugar only grows in the dark soil out west. The greener the square, the better the crop.', nag: 'Sugar Plantation, on the green squares in the west.' },
  { id: 'trade', title: 'Selling goods', when: s => s.stage >= 2 && s.phase === 'town' && started(s, 'tavern') && (s.res.timber > 50 || s.res.food > 50), done: (s, u) => u.didTrade, max: 24, glow: '#trade', text: 'Too many fish? Click the dock and sell some for gold. Auto sells whatever is spare and always keeps some back, unlike the last governor.' },
  { id: 'distillery', title: 'Supply chains', when: s => started(s, 'plantation'), done: s => started(s, 'distillery'), glow: '#b-distillery', tool: 'distillery', at: { x: -14, z: 17 }, text: 'A Distillery turns sugar into rum. Everything passes through the dock, so shorter walks mean more rum.', nag: 'Distillery next. Close to the dock is kinder to their feet.' },
  { id: 'tavern', title: 'The tavern', when: s => started(s, 'distillery'), done: s => started(s, 'tavern'), glow: '#b-tavern', tool: 'tavern', at: { x: 11, z: 5 }, text: 'A Tavern keeps spirits up. It also hears every rumor before I do, which stings.' },
  { id: 'policy', title: 'Selling and pouring', when: s => s.rumMade > 0, done: s => !!s.policy, glow: '#policy', text: 'Rum! Selling it pleases the Merchants and pays the bills. Pouring it pleases the Dockworkers. I have a preference.', nag: 'Sell, Half or Pour. You can change your mind whenever you like.' },
  { id: 'grove', title: 'Something else to eat', when: s => s.time > 60 && s.plain > 150 && (s.mission >= 2 || started(s, 'tavern')), done: s => started(s, 'banana'), max: 40, glow: '#b-banana', tool: 'banana', at: { x: 24, z: 22 }, text: 'Fish for breakfast, fish for supper. They have begun naming the bones. A Banana Grove would cheer everyone up. It likes low, warm ground.' },
  { id: 'people', title: 'Homes, jobs and food', when: s => s.time > 120 && (s.homeless > 0 || s.jobless > 3), done: (s, u) => u.didPeople, max: 26, glow: '#pop', text: 'Some of them have no bed, or nothing to do, and they tell me about it. Click the people at the top to see who needs what.' },
  { id: 'folk', title: 'Factions', when: s => s.time > 20 && !!s.policy, done: (s, u) => u.didFolk, max: 24, glow: '#morale', text: 'Everyone here wants something different. Click Morale to see who is pleased with you, who is not, and what they want.' },
  { id: 'barracks', title: 'Barracks', when: s => s.stage === 3, done: s => started(s, 'barracks'), glow: '#b-barracks', tool: 'barracks', at: { x: 27, z: 17 }, text: 'We have rum and no guards, which is how one loses rum. A Barracks holds three squads of eight, and the first two come free.', nag: 'Barracks, Governor. Soldiers are quite useful in a war.' },
  { id: 'station', title: 'Stationing squads', when: s => s.squads.length > 0, done: s => s.squads.some(q => q.placed), glow: '#squads', text: "Click any soldier to pick up everyone of his kind, then click where they should stand. Otherwise they'll stand in the tavern.", nag: 'Click a soldier, then click the ground or a wall. Right-drag selects a mixed group.' },
  { id: 'hire', title: 'Hiring troops', when: s => s.has('barracks') && s.squads.some(q => q.placed), done: s => s.regulars > 2, max: 22, glow: '#hire', text: 'Need more soldiers? Hire them on the left, eight at a time. They cost gold up front and wages after. A second Barracks holds three more squads.' },
  { id: 'fallback', title: 'Fallback point', when: s => s.stage === 3 && s.regulars > 0 && s.squads.some(q => q.placed), done: s => s.squads.some(q => q.fallback), max: 45, glow: '#squads', text: 'Give each squad somewhere to retreat to. Select it, click Set fallback point, then click the map. Fall back now sends them running there.', nag: 'Select a squad, click Set fallback point, then click the map.' },
  { id: 'wall', title: 'Walls', when: s => s.phase === 'prep', done: s => s.count('wall', false) >= 4, max: 60, glow: '#b-wall', text: "Spain is coming. Perhaps a wall? I'd like to stand behind it. Choose Wall and drag to draw a line. A Gate can go right on top of it.", nag: 'Drag with the Wall tool. Leave a Gate, or our own people cannot get out.' },
  { id: 'cannon', title: 'Cannon towers', when: s => s.phase === 'prep' && s.squads.some(q => q.placed), done: s => started(s, 'cannon'), max: 60, glow: '#b-cannon', text: 'A Cannon Tower reaches ships as well as men. The yellow circle shows how far.' },
  { id: 'powder', title: 'Gunpowder', when: s => started(s, 'cannon') && s.res.powder < 25, done: (s, u) => u.didPowder, max: 40, glow: '#buypowder', text: 'Cannons eat gunpowder. You can buy more with this button. The price depends on how the Smugglers feel about you.' },
  { id: 'watchtower', title: 'Watchtowers', when: s => started(s, 'cannon') || (s.phase === 'prep' && s.timer < 35), done: s => started(s, 'watchtower'), max: 45, glow: '#b-watchtower', text: 'A Watchtower sees trouble early, and carries the alarm bell to anyone near it. Where you put it is your business.' },
];
const BASICS = ['pause', 'bell', 'speed', 'trade', 'grove', 'people', 'folk', 'hire', 'fallback', 'powder', 'cannon'];
export class Barnaby {
  get all() { return [...LESSONS2, ...LESSONS3, ...LESSONS4, ...LESSONS]; }
  // mission 2 skips the first-day lessons, but still explains anything not yet used
  list(s) { return s.mission === 1 ? LESSONS : [...(s.mission === 4 ? LESSONS4 : s.mission === 3 ? LESSONS3 : LESSONS2), ...LESSONS.filter(l => BASICS.includes(l.id))]; }
  constructor() { this.on = true; this.known = new Set(); this.cur = null; this.t = 0; this.gap = 0; this.bark = null; this.seen = []; this.cool = {}; }
  say(text, secs = 7) { this.bark = { text, t: secs }; }
  once(id, text, secs) { if (this.cool[id]) return; this.cool[id] = 1; this.say(text, secs); }
  advise(id, text, every, dt, cond) { if (this.cool[id] > 0) { this.cool[id] -= dt; return; } if (cond && !this.bark) { this.cool[id] = every; this.say(text, 7); } }
  replay(id) { this.known.delete(id); this.cur = null; this.gap = 0; this.forced = id; }
  update(dt, s, u) {
    if (this.bark && (this.bark.t -= dt) <= 0) this.bark = null;
    if (s.mission === 1 && s.phase === 'prep' && s.timer < 30) this.once('quiet', 'It seems awfully quiet over on the west side. Probably nothing. It is usually nothing. Once.', 8);
    this.advise('food', 'The food is nearly gone. I mention it because people get creative.', 90, dt, s.res.food + s.res.fruit < 10 && s.time > 40);
    this.advise('homes', 'People are sleeping on the beach, Governor. One is in my chair. Build a Shack.', 150, dt, s.homeless > 2 && s.phase !== 'siege');
    this.advise('jobs', 'Too many people with nothing to do. They are starting to have ideas. Give them work.', 200, dt, s.jobless > 5 && s.phase !== 'siege');
    this.advise('morale', 'They are muttering about you. Not the good kind of muttering.', 120, dt, s.morale < 28);
    this.advise('wages', 'The soldiers have not been paid. Nor have I, for six governors.', 120, dt, s.unpaid > 10);
    this.advise('timber', 'Short of timber? Click the dock. Smugglers sell anything.', 200, dt, s.res.timber < 6 && s.res.gold > 120 && s.phase !== 'siege');
    if (!this.on && !this.forced) { this.cur = null; return; }
    const c = this.cur;
    if (c) {
      this.t += dt; const urgent = !c.urgent && this.list(s).find(l => l.urgent && !this.known.has(l.id) && l.when(s, u) && !l.done(s, u));
      if (c.done(s, u) || (c.max && this.t > c.max)) { this.known.add(c.id); this.cur = null; this.forced = null; this.gap = c.done(s, u) ? .8 : 2; } else if (urgent) { this.cur = null; this.gap = 0; }
      return;
    }
    if ((this.gap -= dt) > 0 || s.phase === 'offer' || s.over) return;
    for (const l of this.list(s)) {
      if (this.known.has(l.id)) continue; if (l.done(s, u) && this.forced !== l.id) { this.known.add(l.id); continue; } // already worked it out
      if (this.forced ? this.forced !== l.id : !l.when(s, u)) continue;
      this.cur = l; this.t = 0; if (!this.seen.includes(l)) this.seen.push(l); return;
    }
  }
  get line() { if (this.bark) return this.bark.text; const c = this.cur; return c ? (this.t > 40 && c.nag) || c.text : null; }
}
