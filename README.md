# Dread Harbor (working title)

A pirate island city-builder with live siege defense: Tropico's politics meets Stronghold's walls.
Runs in the browser with Three.js.

![Concept render of the island](concept/island.png)

**Status:** Mission 1, "Under New Management", Mission 2, "A Rat in the Rum", Mission 3, "Smoke Out the Rat", and Mission 4, "Letters of Marque", are playable from start to finish.

## Play
Double-click `index.html` (Chrome or Edge). No install or internet needed.

## Work on it
- `npm install`, then `npm start` and open http://127.0.0.1:5173
- `npm run build` updates `dist/game.js`, which is what `index.html` runs
- `npm test` checks the rules and plays whole missions with simulated players
- `npm run test:controls` checks every mouse control and the resource map in a real browser
- `node tests/matrix.mjs v` prints the balance table
- `node tests/browser.mjs raid` (or `tax`, `pass`) plays the mission in a real browser with mouse and keyboard
- `npm run test:needs` checks the people panel and the Banana Grove in a real browser
- `npm run test:mission4` plays Mission 4 in a real browser; `node tests/matrix4.mjs` prints its balance table (`carry` for islands brought through every mission)
- `npm run test:mission3` plays Mission 3 in a real browser; `node tests/matrix3.mjs` does the same for Mission 3
- `npm run test:mission2` plays Mission 2 in a real browser, saving, loading and the carried-over island included; `node tests/journey.mjs` plays both missions in a row with simulated players; `node tests/matrix2.mjs` prints its balance table

## Where things are
- `src/data.js`: every balance number
- `src/sim.js`: the rules (no graphics), `src/terrain.js`: the island
- `src/view.js`, `src/models.js`: graphics, `src/audio.js`: sound
- `src/lessons.js`: Barnaby, `src/main.js`: controls and menus
- [DESIGN.md](DESIGN.md): game design, `concept/`: the original look test
