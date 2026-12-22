// Balance table for Mission 2, in parallel worker threads.
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { play2 } from './bot.mjs';
if (isMainThread) {
  const jobs = [0, 1, 2].flatMap(level => ['novice', 'medium', 'good', 'fort'].flatMap(skill => [11, 22, 33].map(seed => ({ level, skill, vein: 'north', seed }))));
  const run = j => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: j }); w.on('message', ok); w.on('error', no); }), res = []; let n = 0;
  await Promise.all(Array.from({ length: 8 }, async () => { while (n < jobs.length) { const i = n++; res[i] = await run(jobs[i]); } }));
  for (const r of res) console.log((r.won ? 'won  ' : 'lost ') + r.line);
} else {
  const r = play2(workerData); parentPort.postMessage({ won: r.won, line: r.summary });
}
