# Dread Harbor: design notes

All numbers are starting guesses, to be tuned by playing.

## Core loop
Build, rule, provoke, survive, rebuild. Walls keep enemies out, but the people inside can overthrow you too.
Raiding ships earns gold and raises Infamy, which decides who attacks and how hard.

## Look
Chunky, stylized 3D diorama in warm sunset light. Building models are made in code and should be swappable for other models later.

## First playable version
- One island, visible villagers, 4 factions (Dockworkers, Smugglers, the Faithful, Merchants) whose average is morale, 5 edicts, a handful of character missions
- Win by surviving five years; lose to conquest or a coup
- Buildings (12): governor's mansion, shacks, fishing hut, lumber camp, sugar plantation, rum distillery, tavern, dock, walls and gate, watchtower, cannon tower, barracks
- Gunpowder is bought through the dock

Later: townhouses, bakery, iron mine, powder mill, warehouse, black market, church, gallows, statue, oil traps, harbor chain.

## Attack warnings
1. **Rumor:** tavern gossip
2. **Sighting:** the watchtower reveals fleet size and direction
3. **Alarm:** bells ring, villagers shelter
4. **Siege:** bombardment, then landings

Without a watchtower, the first clue is a cannonball.

## Combat
- Preplace squads before an attack, then command them live. Pause at any time and give orders while paused.
- Stances (hold, defend area, chase), fallback points, saved groups, morale
- Musketeers: strong on walls, weak up close
- Cutlass crew: strong at beaches and gates, weak to gunfire in the open
- Militia: cheap and weak; every loss is a lost worker
- Regular troops need wages. Unpaid soldiers may join a coup.

## Mission 1: "Under New Management"
**Start:** mansion, rickety dock, 3 shacks, 12 villagers, 500 gold, some timber.
**Goal:** survive the first attack with the mansion standing. Target length is about 25 minutes.

1. **Get them fed:** fishing hut, lumber camp, two more shacks
2. **Get them drunk:** plantation, distillery, tavern; sell the rum or pour it for morale
3. **The Smuggler Queen's offer:** a barely guarded merchant ship
   - Raid: 600 gold, 2 cannons, Smugglers happy, high Infamy, 3 ships attack
   - Tax: 250 gold, some Infamy, 2 ships attack
   - Let it pass: the Faithful approve, Smugglers sulk, 1 scout ship attacks
4. **Rumors, then sails:** one minute to finish defenses. The barracks (3 squads each, two at most) and soldier training come before the offer, plus optional militia
5. **The attack:** landing at the dock, then a second landing on the west beach

**Win:** the attackers retreat. **Lose:** the mansion falls or morale hits zero.
**Medals:** lose no villagers; never raise militia; win after raiding the ship.
**Hook for Mission 2:** someone in town told Spain where to land.

## Mission 2: "A Rat in the Rum"
**Start:** the town after Mission 1, dented, with two squads.
**Goal:** dig up 2,000 gold and keep the mansion standing. Gold is spendable; the count is everything ever dug.

**Gold veins:** north beach (richest, most exposed), west slope, and behind the town (poorest, safest).

**Attacks**, each set off by gold dug:
1. 150 gold: a night raid, one ship on the north beach.
2. 800 gold: one ship at the harbor, one in the north.
3. 2,000 gold: the treasure fleet, two ships on each side.

The alarm bell and early warning reach the north only through a watchtower. More than two mines upsets the Faithful.

## Mission 3: Smoke Out the Rat
Starts on the island Mission 2 was won with, or a ready-made town. One faction, different every game, hides a traitor.
- **The rat:** a hooded figure sneaks out every minute or so and starts a fire, wrecks a cannon tower, steals gold, or ruins powder or food. Soldiers and watchtowers spot them. Click them to send the nearest squad.
- **Clues:** each strike leaves a gold question mark for 100 seconds. Catching the rat in the act gives a clue that is always true. Every clue fits two factions. Captain plants 20% false ones, Dread Pirate 30%.
- **Accusing:** the notebook needs three clues. Wrong: that faction is furious and Spain comes a minute sooner. Right: you choose where the whole fleet lands, with 100 seconds to prepare.
- **Attacks:** a night raid on whichever beach is less guarded, then the armada. With the traitor loose it lands on all three sides; with them caught, on one.
- **Medal:** Elementary, for no wrong guesses.

## Mission 4: Letters of Marque
Played on the island Mission 3 was won with, or a ready-made town. A bigger island is planned for it.
- **Pirate Cove:** brings a captain and 12 hands who sail on their own. Three captains: greedy, careful, lucky. The six-squad limit does not change.
- **Orders:** how bold, who to rob, stay or go, and which squads to lend. Lent squads mean better hauls and odds, and are not home if a fleet comes.
- **Neighbors:** Spain, England, France and the Dutch each have a temper from 0 to 100. Robbing one raises it and slightly pleases their rival. Calm ones trade; at 55 they demand gold; at 80 they attack. Gifts help, and cost more each time.
- **Fleets:** Spain storms the harbor, England brings many ships, France lands in the west, the Dutch come at night in the north.
- **Goal:** 2,500 gold in plunder. At half way the angriest neighbor attacks whatever you do. At the end the two or three angriest come together.

## Still to come
Agreed order: a bigger island for Mission 4; Mission 5, The Silver Fleet (one huge heist, then the revenge); Mission 6, Pirate King (rival pirates); Mission 7, The Last Armada (neighbors you treated well fight beside you); free play. The Cove may also become an option in Missions 2 and 3.

Games save on their own, in the browser, every 15 seconds and when you leave.

## Levels
- **Deckhand:** the original balance.
- **Captain:** 30% bigger crews, tougher men and ships, an extra ship for the big Mission 2 attacks, and each cannon tower costs 25 gold more than the last. In Mission 2 Spain stops waiting for the gold after about 5 minutes.
- **Dread Pirate:** more of all of it, an extra ship in Mission 1 too, and only about 4 minutes of patience.

In Mission 2, if the fleet is beaten before 2,000 gold is dug, it comes back until the vault is full.

## Your island carries over
Winning a mission keeps the town, people, stores and squads. Mission 2 opens in that same town (or, by choice, a ready-made one). Squads are topped up to full, and stores are never lower than the ready-made town's.

Spain sizes up what you bring: each cannon tower adds 3.5% to their crews, each squad past two adds 5%, and spare gold adds a little, up to 90% more. Past 45% they also send an extra ship in the big attacks.

**Planned:** a new island each chapter, bringing along your best squad and some gold.

## What people need
Everyone's morale moves with these, on top of what each faction wants. The people count at the top shows homeless and idle numbers; clicking it explains all three.

- **Homes:** 2.5 points off for each person sleeping outside, up to 20. People move in when there is a bed; up to 4 also come for open jobs and camp until there is one.
- **Jobs:** 2 points off for each person out of work for 90 seconds, up to 12. Three spare hands are free, since idle people do the building.
- **Food:** after 4 minutes of nothing but fish, morale slips by up to 10. A Banana Grove fixes it and adds 4. It grows best on low ground.
- Homes and jobs do not count against you during an attack.

## Teaching prompts
Barnaby, the last governor's nervous assistant, teaches Mission 1.
- One short prompt at a time, when it is needed, with the relevant button or spot glowing
- Prompts clear when the player does the thing; lessons already mastered are skipped
- He repeats himself only if the player is stuck
- He teaches controls, not strategy, though he may hint at the west beach
- Prompts can be turned off, and a help button brings back missed lessons
- After Mission 1 he becomes an adviser

## Ideas for later
- Cattle ranch, with its own resource map
