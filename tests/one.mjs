import { play } from './bot.mjs';
const [skill, choice, seed, log] = process.argv.slice(2);
const t = Date.now(), r = play({ skill, choice, seed: +seed || 11, log: !!log });
console.log(r.summary, (Date.now() - t) + 'ms');
