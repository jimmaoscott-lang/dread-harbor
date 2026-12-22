# Dread Harbor: handover notes

A just-for-fun browser game: a pirate-island city-builder with live siege defense. The brief was "if Tropico and Stronghold had a baby": very cool graphics, fun gameplay, challenging to play.

Missions 1 to 4 are playable from start to finish. [README.md](README.md) lists every command and what each source file does. [DESIGN.md](DESIGN.md) holds the rules and the mission plan. Read both before changing the game.

- Play: https://jimmaoscott-lang.github.io/dread-harbor/
- The repo and that site are public. Never commit names, emails, passwords or keys.

## Get it running
Needs Git and Node.js. The browser checks also need Windows with Chrome or Edge.

1. `npm install`
2. `npm start`, then open http://127.0.0.1:5173

## Making a change
1. `git pull` first, in case someone else pushed.
2. Edit `src/`. Never edit `dist/game.js` by hand; it is generated.
3. Run `npm run build`. The website and `index.html` run `dist/game.js`, so a change that isn't built never reaches players. Commit `dist/game.js` with the source.
4. Run `npm test`, plus the browser checks for whatever you touched (listed in the README).
5. Pushing to `main` updates the public website in a minute or two.

## How the code is split
- `src/sim.js` and `src/crew.js` are the rules, with no graphics, so whole missions can be played in Node by simulated players (`tests/bot.mjs`). Keep them that way.
- All randomness in the rules goes through the sim's own seeded `rnd()`, so games can be repeated in tests.
- The game state must stay plain data, because saves are a copy of it.
- Balance numbers live in `src/data.js`.
- After changing balance, run the matching `tests/matrix*.mjs` on all three levels. A person doing nothing should lose, and Dread Pirate should need a plan.
- Browser checks save screenshots in `tests/shots/`. Look at them, at a wide window and a small one.

Saves live in each player's browser, separately for each web address. Moving the site or changing the shape of the saved state can lose someone's island.

## Decided with the owner
- Players place squads before an attack and command them live during it.
- Mouse first, keyboard second. Clicking a troop selects all of its type; right-drag moves the group.
- Barracks limit stays at **2** (6 squads). Raising it was considered and turned down.
- Mission 1 stays simple and teaches the game through Barnaby's prompts.
- The island you win carries over to the next mission.
- Three levels: Deckhand, Captain, Dread Pirate. Losing on Dread Pirate and having to plan better is a good thing.
- Piracy has to stay at the heart of the game. Mission 4's raiding crew exists because it was drifting away from pirate raids.

## Feedback to remember
- Problems must be seen and felt. Homeless people, idle people and a fish-only diet went unnoticed until they showed on screen and hurt morale.
- Panels must never cover buttons. The hire button was once blocked by one.
- It should be obvious how to do things. Creating troops was unclear at first.
- The first version was too easy, and countdowns felt too long.

## What's next
Build one step at a time, and have it played before starting the next.

1. Play Mission 4 and tune it. Is raiding fun? Do the neighbors get angry too fast or too slowly? Nobody has reported back on it yet.
2. A new, bigger island for Mission 4. It currently uses the original island.
3. Mission 5, The Silver Fleet: one huge heist, then the revenge.
4. Mission 6, Pirate King: rival pirates.
5. Mission 7, The Last Armada: neighbors you treated well fight beside you.
6. Free play.

Also possible: the Pirate Cove as an option in Missions 2 and 3, and a cattle ranch.

## Mission 4 balance so far
Simulated players, two games each on carried-over islands. Deckhand and Captain: both play styles won. Dread Pirate: robbing everyone lost 2 of 2; spreading the raids around and sending gifts won 2 of 2. That is a small sample. Deckhand may be too easy with a big fortress.
