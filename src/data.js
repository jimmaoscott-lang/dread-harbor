// Every tunable number lives here.
export const PEOPLE = 1.8, SIZE = .85, WALL_TOP = 3.6; // how big people and buildings look; plots on the ground stay the same
export const DEFS = {
  mansion: { name: "Governor's Mansion", w: 22, d: 12, hp: 2100, desc: 'Yours, technically. If it falls, so do you.' },
  dock: { name: 'Dock', w: 4, d: 4, hp: 99999, desc: 'Choose what to sell. Prices are better when the Merchants are happy.' },
  shack: { name: 'Shack', cat: 'town', w: 4, d: 4, hp: 170, gold: 20, timber: 20, time: 10, houses: 4, desc: 'Houses 4 villagers. New ones arrive when there is room.' },
  fishing: { name: 'Fishing Hut', cat: 'town', w: 6, d: 6, hp: 200, gold: 30, timber: 15, time: 12, workers: 3, desc: 'Catches food. Must be near the water; some waters hold more fish.' },
  banana: { name: 'Banana Grove', cat: 'town', w: 8, d: 8, hp: 200, gold: 35, timber: 15, time: 12, workers: 3, desc: 'Grows something to eat that is not fish. Likes low, warm ground.' },
  lumber: { name: 'Lumber Camp', cat: 'town', w: 8, d: 6, hp: 220, gold: 20, timber: 10, time: 12, workers: 3, desc: 'Cuts timber. Must be near trees; the thicker the better.' },
  plantation: { name: 'Sugar Plantation', cat: 'town', w: 10, d: 8, hp: 240, gold: 60, timber: 20, time: 16, workers: 4, desc: 'Grows sugar. Needs rich soil, like the dark ground out west.' },
  goldmine: { name: 'Gold Mine', cat: 'town', mission: 2, w: 6, d: 6, hp: 380, gold: 140, timber: 40, time: 22, workers: 4, desc: 'Digs gold. Only works on a vein; the richest is up north, by the beach.' },
  distillery: { name: 'Rum Distillery', cat: 'town', w: 12, d: 6, hp: 280, gold: 120, timber: 30, time: 20, workers: 3, desc: 'Turns sugar into rum.' },
  tavern: { name: 'Tavern', cat: 'town', w: 8, d: 8, hp: 280, gold: 100, timber: 30, time: 20, workers: 1, desc: 'Pours rum for morale. Also where rumors start.' },
  cove: { name: 'Pirate Cove', cat: 'town', mission: 4, w: 8, d: 8, hp: 420, gold: 150, timber: 50, time: 20, desc: 'Home to a captain and crew who go raiding on their own. Must be near the water. One is plenty.' },
  wall: { name: 'Wall', cat: 'war', w: 2, d: 2, hp: 320, gold: 3, timber: 1, time: 3, desc: 'Drag to draw a line. Squads can stand on top.' },
  gate: { name: 'Gate', cat: 'war', w: 6, d: 2, hp: 420, gold: 30, timber: 15, time: 10, desc: 'Lets your people through a wall. Keeps Spain out, for a while.' },
  watchtower: { name: 'Watchtower', cat: 'war', w: 4, d: 4, hp: 200, gold: 40, timber: 25, time: 14, desc: 'Spots attackers early and carries the alarm bell to nearby workers.' },
  cannon: { name: 'Cannon Tower', cat: 'war', w: 6, d: 6, hp: 480, gold: 180, timber: 30, time: 20, desc: 'Hits ships and troops. Each shot uses 1 gunpowder.' },
  barracks: { name: 'Barracks', cat: 'war', w: 10, d: 8, hp: 340, gold: 100, timber: 35, time: 18, desc: 'Houses 3 squads of 8. Your first comes with 2 squads free; hire the rest with gold.' },
};
export const CANNON_DISCOUNT = 140;          // gold saved when you own a captured cannon
export const PRODUCE = {
  fishing: { res: 'food', n: 4, t: 9 },
  banana: { res: 'fruit', n: 4, t: 10 },
  lumber: { res: 'timber', n: 7, t: 10 },
  plantation: { res: 'sugar', n: 3, t: 12 },
  goldmine: { res: 'gold', n: 16, t: 12 }, // a rich vein fills bigger loads
};
export const DISTILL = { n: 3, t: 9 };
export const START = { gold: 500, timber: 90, food: 40, fruit: 0, sugar: 0, rum: 0, powder: 8, cannons: 0 };
export const RUM_PRICE = 9, EAT_PER_MIN = 1, WAGE_PER_MIN = 8, STIPEND_PER_MIN = 12;
export const UNITS = {
  musketeer: { name: 'Musketeers', hp: 55, range: 17, dmg: 26, reload: 3.1, melee: 7, mrate: 1.1, speed: 3.9, size: 8 },
  cutlass: { name: 'Cutlass Crew', hp: 100, range: 0, dmg: 0, reload: 0, melee: 17, mrate: .95, speed: 4.7, size: 8 },
  militia: { name: 'Militia', hp: 45, range: 0, dmg: 0, reload: 0, melee: 9, mrate: 1.1, speed: 4.3, size: 6 },
  marine: { name: 'Spanish Marines', hp: 66, range: 13.5, dmg: 18, reload: 3.6, melee: 6, mrate: 1.2, speed: 3.1 },
  sailor: { name: 'Spanish Sailors', hp: 84, range: 0, dmg: 0, reload: 0, melee: 13, mrate: 1.1, speed: 3.6 },
};
export const TIMBER_DEAL = { n: 10, gold: 25 }, RUM_GOAL = 12;
// spare goods sold at the dock, a crate at a time; keep is never sold
export const TRADE = { timber: { name: 'Lumber', n: 5, gold: 5, keep: 60, every: 5 }, food: { name: 'Fish', n: 5, gold: 6, keep: 100, every: 5 }, fruit: { name: 'Bananas', n: 5, gold: 5, keep: 60, every: 5 } };
// What people put up with. Points come off everyone's happiness.
export const NEEDS = {
  home: 2.5, homeMax: 20,                          // each person sleeping outside
  idleAfter: 90, spare: 3, job: 2, jobMax: 12,     // out of work this long (seconds); the first few are your builders and nobody minds
  plainAfter: 240, plainEvery: 30, plainMax: 10,   // nothing but fish for this long, then a point more each step
  variety: 4, campers: 4, seek: 20,                // people also come for open jobs, and will camp until there is a bed
};
export const SQUAD_COST = 130, SQUADS_PER_BARRACKS = 3, MAX_BARRACKS = 2;
export const PREP_TIME = 60, SIGHT_TIME = 40;
export const CHOICES = {
  raid: { ships: 3, crew: 16, west: 18, gold: 600, cannons: 2, infamy: 80 },
  tax: { ships: 2, crew: 14, west: 12, gold: 250, cannons: 0, infamy: 45 },
  pass: { ships: 1, crew: 11, west: 6, gold: 0, cannons: 0, infamy: 15 },
};
// Mission 2: three attacks, each set off by how much gold has been dug up. The flank is the north beach.
export const GOLD_GOAL = 2000;
export const WAVES = [
  { at: 150, ships: 0, crew: 0, flank: 1, flankCrew: 10, flankAt: 1, infamy: 40, night: true },
  { at: 800, ships: 1, crew: 12, flank: 1, flankCrew: 16, flankAt: 20, infamy: 65 },
  { at: GOLD_GOAL, ships: 2, crew: 18, flank: 2, flankCrew: 17, flankAt: 40, infamy: 95 },
];
// Mission 3: the traitor. Lists are per level.
export const RAT = {
  first: 45, every: [62, 55, 48], speed: 3.3, work: 4,   // seconds before the first strike, between strikes, walking speed, seconds to do the damage
  eyes: 14, tower: 32, grab: 2.2,                        // how close soldiers notice, how far a watchtower sees, how close to catch
  clueTime: 100, lies: [0, .2, .3], need: 3,             // a clue lies there this long; chance it was planted; clues before you may accuse
  calm: 40, wrongCost: 60,                               // after a wrong accusation: wait this long, and Spain comes this much sooner
};
// first a raid on the emptier beach; then everything, on three beaches, or on one if the traitor was caught and made to lie
export const WAVES3 = [
  { ships: 0, crew: 0, flank: 2, flankCrew: 11, flankAt: 1, infamy: 60, night: true, after: [210, 190, 170] },
  { ships: 2, crew: 16, flank: 2, flankCrew: 15, flankAt: 20, third: 2, thirdCrew: 15, thirdAt: 45, infamy: 100, after: [480, 400, 340] },
];
export const TRAPS = { dock: { ships: 4, crew: 18, flank: 0, flankCrew: 0, flankAt: 1, infamy: 100 }, beach: { ships: 0, crew: 0, flank: 4, flankCrew: 18, flankAt: 1, infamy: 100 } };
export const TRAP_TIME = 100;
// Mission 4: the crew and the neighbors. haul: what one good raid brings. guard: how well they protect it, 0 to 1. start: how cross they are to begin with. wave: how they fight when they have had enough.
export const PLUNDER_GOAL = 2500;
export const NATIONS = {
  spain: { name: 'Spain', adj: 'Spanish', color: '#c9252b', coat: '#f4e7b0', rival: 'england', start: 40, guard: .9, haul: { gold: 330 }, prize: 'Treasure galleons. Rich, and guarded.', style: 'Storms the harbor with marines.', wave: { ships: 2, crew: 15 } },
  england: { name: 'England', adj: 'English', color: '#27366b', coat: '#c8372d', rival: 'spain', start: 25, guard: .65, haul: { gold: 170, powder: 20 }, prize: 'Navy supply ships. Gold and gunpowder.', style: 'Many ships, a long bombardment.', wave: { ships: 3, crew: 9 } },
  france: { name: 'France', adj: 'French', color: '#3f6fb5', coat: '#5b86c9', rival: 'dutch', start: 25, guard: .5, haul: { gold: 110, fruit: 40, timber: 50 }, prize: 'Plantation ships. Bananas, timber, some gold.', style: 'Lands on the west beach, behind you.', wave: { ships: 0, side: 'west', flank: 2, flankCrew: 13 } },
  dutch: { name: 'The Dutch', adj: 'Dutch', color: '#e07a1f', coat: '#e07a1f', rival: 'france', start: 15, guard: .3, haul: { gold: 80, food: 60, timber: 40 }, prize: 'Fat, slow traders. Easy, but it adds up.', style: 'Hires night raiders for the north beach.', wave: { ships: 0, side: 'north', flank: 2, flankCrew: 11, night: true } },
};
export const CREW = {
  men: 12, min: 6, fit: 75, rest: 12, hand: 6, leg: 13, captain: 80,  // full crew, fewest who will sail, worst ship they will take out, seconds ashore, gold per new hand, seconds to sail out of sight, gold for a new captain
  worth: { gold: 1, powder: 4, timber: 1, food: 1.2, fruit: 1 },      // for counting plunder
  bold: [{ name: 'Careful', haul: .65, odds: .12, anger: 9, time: 52 }, { name: 'Bold', haul: 1, odds: 0, anger: 16, time: 62 }, { name: 'Reckless', haul: 1.5, odds: -.16, anger: 27, time: 74 }],
  gift: 100, giftMore: 90, soothe: 18, trade: 12, cool: .5, grudge: [.4, .6, .8], finalPrep: 90,
};
// rogue: how often they ignore your list. luck: how much a haul can vary.
export const CAPTAINS = {
  maud: { name: 'Black Maud', who: 'Greedy. Big hauls, but sometimes ignores your list and robs Spain.', haul: 1.25, odds: 0, luck: .2, rogue: .25 },
  cobb: { name: 'Careful Cobb', who: 'Checks everything twice. Fewer disasters, smaller hauls.', haul: .85, odds: .12, luck: .1, rogue: 0 },
  finch: { name: 'Lucky Finch', who: 'Could bring back anything. Has.', haul: 1.05, odds: -.04, luck: .7, rogue: 0 },
};
export const START2 = { gold: 420, timber: 130, food: 140, fruit: 0, sugar: 0, rum: 6, powder: 10, cannons: 0 };
// Difficulty. ships: extra warships in Mission 1 and Mission 2. tower: extra gold for each cannon tower you already have. wait: seconds before Spain stops waiting for the gold (Mission 2).
export const LEVELS = [
  { name: 'Deckhand', desc: 'Learn the ropes.', crew: 1, ships: [0, 0, 0, 0], hp: 1, hull: 1, tower: 0, wait: 0 },
  { name: 'Captain', desc: 'Bigger attacks. Spain will not wait.', crew: 1.3, ships: [0, 1, 0, 0], hp: 1.15, hull: 1.35, tower: 25, wait: 330 },
  { name: 'Dread Pirate', desc: 'They send everyone. Good luck.', crew: 1.6, ships: [1, 1, 1, 1], hp: 1.3, hull: 1.7, tower: 45, wait: 250 },
];
// How much a carried-over town scares Spain: bigger attacks for every tower, extra squad and bag of gold you bring.
export const GROW = { tower: .035, squad: .05, gold: 1 / 12000, max: .9, ship: 1.45 };
export const SHIP = { hp: 620, reload: 5, dmg: 34, range: 62, bombard: 16 };
export const CANNON = { range: 48, dmg: 40, splash: 2.8, reload: 6.5, ship: 45 };
// share: how much of the town they are. Happy or angry factions change the rules a little.
export const HAPPY = 72, ANGRY = 35;
export const FACTIONS = {
  dockers: { name: 'Dockworkers', who: 'They haul, fish and build.', share: .4, happy: 'Working faster', angry: 'Working slowly', perk: 'Happy: work faster. Angry: work slowly.' },
  smugglers: { name: 'Smugglers', who: 'Pirates, though they dislike the word.', share: .2, happy: 'Cheap gunpowder', angry: 'Gunpowder costs more', perk: 'Happy: cheap gunpowder. Angry: costly gunpowder.' },
  faithful: { name: 'The Faithful', who: 'Do-gooders. They keep a list.', share: .2, happy: 'Nursing your wounded', angry: 'Not nursing your wounded', perk: 'Happy: wounded heal faster. Angry: they barely heal.' },
  merchants: { name: 'Merchants', who: 'They count things, mostly yours.', share: .2, happy: 'Paying more for your goods', angry: 'Paying less for your goods', perk: 'Happy: goods sell for more. Angry: for less.' },
};
