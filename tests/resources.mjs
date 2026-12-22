// Checks the resource map in a real browser.
import { open } from './browser-lib.mjs';
const {browser,page,errors,shot,wait}=await open(); const G=(f,...a)=>page.evaluate(f,...a); let bad=0; const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)bad++};
await page.waitForFunction('game.tuned',{timeout:20000}); await page.click('.mis[data-m="1"]'); await wait(300); await G(()=>{game.guide.on=false;game.sim.res.gold=game.sim.res.timber=900});
const press=async s=>{const r=await G(q=>{const b=document.querySelector(q).getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]},s);await page.mouse.click(...r);await wait(250)};
const cam=async(x,z,d)=>{await G((x,z,dist)=>{Object.assign(game.view.cam,{x,z,dist,yaw:0,pitch:.95});Object.assign(game.view.now,game.view.cam)},x,z,d);await wait(200)};
for(const [t,x,z,d] of [['fishing',-5,20,105],['lumber',-10,5,125],['plantation',-38,10,75],['shack',5,5,120]]){await cam(x,z,d);await press('#b-'+t);const p=await G(t=>{const q=game.sim.resourceMap(t).best,p=game.view.project(q.x,game.sim.topY(q.x,q.z),q.z);return [p.x,p.y]},t);await page.mouse.move(...p);await wait(300);ok(await G(t=>game.view.resM?.visible&&(t==='shack'||!!game.site),t),t+' map shows; '+await G(()=>game.site?.text||'no estimate'));await shot('map-'+t);
 if(t==='fishing'){await press('[data-do="resmap"]');ok(await G(()=>!game.view.resM.visible&&game.tool==='fishing'),'button hides it');await press('[data-do="resmap"]');ok(await G(()=>game.view.resM.visible),'and shows it')}
 await page.mouse.click(400,600,{button:'right'});await wait(150)}
ok(await G(()=>!game.view.resM.visible),'map goes away after cancelling'); ok(!errors.length,'no errors '+errors); await browser.close(); process.exit(bad?1:0);
