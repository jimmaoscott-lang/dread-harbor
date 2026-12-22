// Balance table for Mission 2, in parallel worker threads.
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { play2 } from './bot.mjs';
if (isMainThread) {
  const jobs = [['idle', 'north'], ['novice', 'north'], ['medium', 'north'], ['good', 'north'], ['good', 'near']].flatMap(([skill, vein]) => [11, 22].map(seed => ({ skill, vein, seed })));
  const res = await Promise.all(jobs.map(j => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: j }); w.on('message', ok); w.on('error', no); })));
  for (const r of res) console.log((r.won ? 'won  ' : 'lost ') + r.line);
} else {
  const r = play2(workerData); parentPort.postMessage({ won: r.won, line: r.summary });
}
