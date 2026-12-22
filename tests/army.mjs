// The squad list and hire buttons stay on screen and clickable, whatever the army and window size.
import { open } from './browser-lib.mjs';
let bad = 0; const ok = (c, t) => { console.log((c ? 'ok   ' : 'FAIL ') + t); if (!c) bad++; };
for (const [w, h] of process.argv[2] ? [[+process.argv[2], +process.argv[3]]] : [[1600, 900], [1450, 640], [1280, 600], [712, 639], [528, 639]]) {
  const { browser, page, errors, shot, wait } = await open({ w, h }), G = (f, ...a) => page.evaluate(f, ...a), at = `${w}x${h}: `;
  await page.waitForFunction('window.game && game.tuned', { timeout: 30000 }); await wait(300); await page.evaluate(() => document.querySelector('.mis[data-m="2"]').click()); await wait(400);
  await G(() => { const s = game.sim; s.res.gold = s.res.timber = 9000; const p = s.nearestSpot('barracks', 34, 16); s.place('barracks', p.x, p.z); game.advance(30); });
  // is the middle of this element really what the mouse would hit?
  const hit = q => G(q => [...document.querySelectorAll(q)].map(e => { const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return r.width > 0 && e.contains(t); }), q);
  for (let n = 3; n <= 6; n++) { await wait(200); const b = await hit('#hire .btn'); if (b.length !== 2 || !b.every(Boolean)) ok(false, `${at}hire is covered with ${n - 1} squads`); const p = await G(() => { const r = document.querySelector('#hire .btn').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); await page.mouse.click(...p); await wait(150); ok(await G(() => game.sim.squads.length) === n, `${at}a click hires squad ${n}`); }
  await wait(300); const all = await hit('.sq'); ok(all.length === 6 && all.every(Boolean), `${at}all six squads can be clicked`); ok(await G(() => /6 of 6/.test(document.querySelector('#hire').textContent) && /most you can have/.test(document.querySelector('#hire').textContent)), `${at}it says when the army is full`);
  await G(() => game.guide.say('Testing, Governor. This is roughly how much I usually have to say about things, which is plenty.', 20)); await wait(300); ok((await hit('.sq')).every(Boolean) && await G(() => { const a = document.querySelector('#squads').getBoundingClientRect(), b = document.querySelector('#barnaby').getBoundingClientRect(); return b.left >= a.right - 1 || b.top >= a.bottom - 1; }), `${at}Barnaby stays clear of the list`); await shot(`army-${w}`);
  await G(() => { for (let i = 0; i < 4; i++) game.sim.spawnSquad('militia', { x: 4, z: 12, d: 4 }); }); await wait(300); ok(await G(() => { const L = document.querySelector('#squads'); return L.getBoundingClientRect().bottom <= document.querySelector('#bar').getBoundingClientRect().top; }) && (await hit('#hire .btn')).every(Boolean), `${at}ten squads still stop above the bar`);
  ok(!errors.length, at + 'no browser errors ' + errors.join(' | ')); await browser.close();
}
process.exit(bad ? 1 : 0);
