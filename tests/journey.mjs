// Both missions in a row on one island, for several kinds of player.
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { play, play2 } from './bot.mjs';
if (isMainThread) {
  const jobs = [0, 1, 2].flatMap(level => [['good', 'pass', 'good'], ['ready', 'tax', 'medium'], ['ready', 'tax', 'good'], ['ready', 'raid', 'fort'], ['ready', 'tax', 'novice']].flatMap(([a, choice, b]) => [11, 22].map(seed => ({ level, a, choice, b, seed })))), out = []; let n = 0;
  const run = j => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: j }); w.on('message', ok); w.on('error', no); });
  await Promise.all(Array.from({ length: 8 }, async () => { while (n < jobs.length) { const i = n++; out[i] = await run(jobs[i]); } })); out.forEach(l => console.log(l));
} else { const { level, a, choice, b, seed } = workerData, one = play({ skill: a, choice, seed, level }); if (!one.won) parentPort.postMessage(`L${level} ${a}/${choice}: lost mission 1`); else { const two = play2({ skill: b, seed, level, from: one.sim.save() }); parentPort.postMessage(`${two.won ? 'won ' : 'lost'} from ${a}/${choice} ${two.summary.replace(/ \[.*\]/, '')}`); } }
