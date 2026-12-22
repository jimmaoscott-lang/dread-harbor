// Mission 3 balance: simulated players on every level, in parallel. Pass 'carry' to bring islands won through Missions 1 and 2.
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { play, play2, play3 } from './bot.mjs';
const carry = process.argv[2] === 'carry';
if (isMainThread) {
  const jobs = [0, 1, 2].flatMap(level => (carry ? ['novice', 'soldier', 'detective'] : ['idle', 'novice', 'soldier', 'guesser', 'detective']).flatMap(skill => (carry ? [11, 22] : [11, 22, 33, 44]).map(seed => ({ level, skill, seed, carry })))), out = []; let n = 0;
  const run = j => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: j }); w.on('message', ok); w.on('error', no); });
  await Promise.all(Array.from({ length: 8 }, async () => { while (n < jobs.length) { const i = n++; out[i] = await run(jobs[i]); } })); out.forEach(l => console.log(l));
} else {
  const { level, skill, seed, carry } = workerData; let from = null, note = '';
  if (carry) { const a = play({ skill: 'ready', choice: 'tax', seed, level }), b = play2({ skill: 'good', seed, level, from: a.sim.save() }); from = b.won ? b.sim.save() : a.sim.save(); note = b.won ? '' : ' (from Mission 1 island)'; }
  const r = play3({ skill, seed, level, from }); parentPort.postMessage((r.won ? 'won  ' : 'lost ') + r.summary + note);
}
