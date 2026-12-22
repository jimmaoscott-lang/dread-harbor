// Balance table: every skill against every choice, several seeds, in parallel worker threads.
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { play } from './bot.mjs';
if (isMainThread) {
  const jobs = []; for (const skill of ['idle', 'novice', 'good', 'ready']) for (const choice of ['pass', 'tax', 'raid']) for (const level of [0, 1, 2]) jobs.push({ skill, choice, level });
  const res = await Promise.all(jobs.map(j => new Promise((ok, no) => { const w = new Worker(new URL(import.meta.url), { workerData: j }); w.on('message', ok); w.on('error', no); })));
  for (const r of res) { console.log(`== ${r.skill}/${r.choice} level ${r.level}: won ${r.won}/${r.n}`); if (process.argv[2]) r.lines.forEach(l => console.log('   ' + l)); }
} else {
  const rs = [11, 22, 33, 44].map(seed => play({ ...workerData, seed }));
  parentPort.postMessage({ ...workerData, won: rs.filter(r => r.won).length, n: rs.length, lines: rs.map(r => r.summary) });
}
