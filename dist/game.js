(()=>{var Rt=(s,t,e)=>Math.min(e,Math.max(t,s)),te=(s,t,e)=>s+(t-s)*e,ti=(s,t,e)=>{let i=Rt((e-s)/(t-s),0,1);return i*i*(3-2*i)},Ce=(s,t)=>{let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},hs=(s,t)=>{let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,o=n*n*(3-2*n),a=r*r*(3-2*r);return te(te(Ce(e,i),Ce(e+1,i),o),te(Ce(e,i+1),Ce(e+1,i+1),o),a)},rr=(s,t)=>hs(s,t)*.55+hs(s*2.1,t*2.1)*.3+hs(s*4.3,t*4.3)*.15;function Ha(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var en=-28,nn=-34,ds={x:25,z:-14},Oe={x:2,z:30},Di={x:-44,z:10,rx:15,rz:11};function Sh(s,t){let e=rr(s*.05+9,t*.05+4),i=Math.hypot(s/78,t/56)+(e-.5)*.28,n=ti(1,.74,i),r=-6+n*9;r=te(r,-5,ti(24,13,Math.hypot((s-2)/1.3,t-53)));let o=Math.hypot(s-en,t-nn),a=Math.atan2(t-nn,s-en),l=1+(hs(a*3.2+20,o*.06)-.5)*.5*ti(3,14,o),c=46*Math.pow(Math.max(0,1-o/40),1.55)*l;o<7&&(c=Math.min(c,28+o*.55));let h=ti(24,11,Math.hypot(s-25,t+13))*9;return r+(c+h)*n+(rr(s*.13,t*.13)-.5)*1.3*n}var Bd=Sh(25,-13);function ae(s,t){let e=Sh(s,t),i=Math.hypot(s-25,t+13);return i<19?te(e,Bd,ti(19,12,i)):e}var Hd=[[[2,27],[2,21],[3,12],[1,4],[8,1],[17,3],[25,0],[25,-4]],[[3,12],[-10,13],[-20,9],[-32,9],[-42,12]],[[3,12],[16,13],[30,13],[44,6],[52,2]]];function or(s,t){let e=99;for(let i of Hd)for(let n=0;n<i.length-1;n++){let[r,o]=i[n],[a,l]=i[n+1],c=a-r,h=l-o,u=Rt(((s-r)*c+(t-o)*h)/(c*c+h*h),0,1);e=Math.min(e,Math.hypot(s-r-c*u,t-o-h*u))}return e}var Va=(s,t)=>Rt(1.15-(ae(s,t)-1)/9,0,1),ar=(s,t)=>Math.hypot((s-Di.x)/Di.rx,(t-Di.z)/Di.rz)<1,li=2,Se=96,fs=76,lr=-96,cr=-76,qe=Se*fs,le=(s,t)=>Rt(Math.floor((t-cr)/li),0,fs-1)*Se+Rt(Math.floor((s-lr)/li),0,Se-1),be=s=>lr+(s%Se+.5)*li,Te=s=>cr+(Math.floor(s/Se)+.5)*li,Vd=1.53,sn=new Uint8Array(qe),hr=new Uint8Array(qe),Qe=new Float32Array(qe);for(let s=0;s<qe;s++)Qe[s]=ae(be(s),Te(s));for(let s=0;s<qe;s++){let t=be(s),e=Te(s);if(t>0&&t<4&&e>26&&e<50||t>-8&&t<8&&e>44&&e<50){hr[s]=1,sn[s]=1;continue}let i=s%Se,n=Math.floor(s/Se);i<1||n<1||i>Se-2||n>fs-2||Qe[s]<.35||(sn[s]=Math.max(Math.abs(Qe[s+1]-Qe[s-1]),Math.abs(Qe[s+Se]-Qe[s-Se]))<5.6?1:0)}var xe=(s,t)=>hr[le(s,t)]?Math.max(Vd,ae(s,t)):ae(s,t);function Li(s,t,e,i){for(let n=0;n<=1;n+=.005){let r=te(s,e,n),o=te(t,i,n);if(ae(r,o)>.55&&sn[le(r,o)])return{x:r,z:o}}return{x:e,z:i}}var to=[[12,-36,13,1],[-46,-17,10,.72],[-6,-21,9,.45]],Gd=(s,t)=>s>-2&&s<25&&t<-17&&Math.hypot((s-11)/14,(t+33)/18)<1||Math.hypot(s+46,t+15)<7.5||Math.hypot(s+6,t+19)<6.5,Xn=[],us=[];{let s=Ha(41),t=(e,i)=>e+s()*(i-e);for(let e=0;e<9e3;e++){let i=t(-80,80),n=t(-58,52),r=ae(i,n),o=Math.hypot(i-en,n-nn);or(i,n)<2.4||Math.hypot(i-25,n+13)<13.5||Math.hypot(i-32,n)<8||hr[le(i,n)]||Math.hypot(i-2,n-26)<6||(r>.7&&r<2.3&&us.length<170&&s()<.3?us.push([i,n,t(.65,1.1),t(-.1,.1)]):r>2.4&&r<19&&Xn.length<1050&&(rr(i*.08,n*.08)>.47||r>6)&&!(n>-3&&i>-30&&i<42)&&!ar(i,n)&&Xn.push([i,n,t(.65,1.25)*(o<30?.85:1),0]))}}for(let s of[Xn,us])s.splice(0,s.length,...s.filter(t=>!Gd(t[0],t[1])));var Ga=(s,t,e)=>{let i=0;for(let n of Xn)(n[0]-s)**2+(n[1]-t)**2<e*e&&i++;return i},Wa=(s,t)=>Rt(1.3-.72*Math.hypot((s-Di.x)/Di.rx,(t-Di.z)/Di.rz)+(hs(s*.11+3,t*.11+8)-.5)*.35,0,1),Xa=(s,t)=>{let e=0;for(let[i,n,r,o]of to)e=Math.max(e,o*Rt(1.5*(1-Math.hypot(s-i,t-n)/r),0,1));return e},Th=(s,t)=>Rt(Ga(s,t,13)/45,0,1),Eh=(s,t)=>{let e=0,i=0;for(let n=6;n<=15;n+=4.5)for(let r=0;r<6.28;r+=.52){let o=s+Math.cos(r)*n,a=t+Math.sin(r)*n;i++,ae(o,a)<-.2&&(e+=.45+1.1*hs(o*.045+31,a*.045+17))}return Rt(e/i*2,0,1)};var qt={mansion:{name:"Governor's Mansion",w:22,d:12,hp:2100,desc:"Yours, technically. If it falls, so do you."},dock:{name:"Dock",w:4,d:4,hp:99999,desc:"Choose what to sell. Prices are better when the Merchants are happy."},shack:{name:"Shack",cat:"town",w:4,d:4,hp:170,gold:20,timber:20,time:10,houses:4,desc:"Houses 4 villagers. New ones arrive when there is room."},fishing:{name:"Fishing Hut",cat:"town",w:6,d:6,hp:200,gold:30,timber:15,time:12,workers:3,desc:"Catches food. Must be near the water; some waters hold more fish."},banana:{name:"Banana Grove",cat:"town",w:8,d:8,hp:200,gold:35,timber:15,time:12,workers:3,desc:"Grows something to eat that is not fish. Likes low, warm ground."},lumber:{name:"Lumber Camp",cat:"town",w:8,d:6,hp:220,gold:20,timber:10,time:12,workers:3,desc:"Cuts timber. Must be near trees; the thicker the better."},plantation:{name:"Sugar Plantation",cat:"town",w:10,d:8,hp:240,gold:60,timber:20,time:16,workers:4,desc:"Grows sugar. Needs rich soil, like the dark ground out west."},goldmine:{name:"Gold Mine",cat:"town",mission:2,w:6,d:6,hp:380,gold:140,timber:40,time:22,workers:4,desc:"Digs gold. Only works on a vein; the richest is up north, by the beach."},distillery:{name:"Rum Distillery",cat:"town",w:12,d:6,hp:280,gold:120,timber:30,time:20,workers:3,desc:"Turns sugar into rum."},tavern:{name:"Tavern",cat:"town",w:8,d:8,hp:280,gold:100,timber:30,time:20,workers:1,desc:"Pours rum for morale. Also where rumors start."},wall:{name:"Wall",cat:"war",w:2,d:2,hp:320,gold:3,timber:1,time:3,desc:"Drag to draw a line. Squads can stand on top."},gate:{name:"Gate",cat:"war",w:6,d:2,hp:420,gold:30,timber:15,time:10,desc:"Lets your people through a wall. Keeps Spain out, for a while."},watchtower:{name:"Watchtower",cat:"war",w:4,d:4,hp:200,gold:40,timber:25,time:14,desc:"Spots attackers early and carries the alarm bell to nearby workers."},cannon:{name:"Cannon Tower",cat:"war",w:6,d:6,hp:480,gold:180,timber:30,time:20,desc:"Hits ships and troops. Each shot uses 1 gunpowder."},barracks:{name:"Barracks",cat:"war",w:10,d:8,hp:340,gold:100,timber:35,time:18,desc:"Houses 3 squads of 8. Your first comes with 2 squads free; hire the rest with gold."}},Ah=140,qa={fishing:{res:"food",n:4,t:9},banana:{res:"fruit",n:4,t:10},lumber:{res:"timber",n:7,t:10},plantation:{res:"sugar",n:3,t:12},goldmine:{res:"gold",n:16,t:12}},gi={n:3,t:9},Rh={gold:500,timber:90,food:40,fruit:0,sugar:0,rum:0,powder:8,cannons:0},eo=9,io=1,no=8,Ch=12,Be={musketeer:{name:"Musketeers",hp:55,range:17,dmg:26,reload:3.1,melee:7,mrate:1.1,speed:3.9,size:8},cutlass:{name:"Cutlass Crew",hp:100,range:0,dmg:0,reload:0,melee:17,mrate:.95,speed:4.7,size:8},militia:{name:"Militia",hp:45,range:0,dmg:0,reload:0,melee:9,mrate:1.1,speed:4.3,size:6},marine:{name:"Spanish Marines",hp:66,range:13.5,dmg:18,reload:3.6,melee:6,mrate:1.2,speed:3.1},sailor:{name:"Spanish Sailors",hp:84,range:0,dmg:0,reload:0,melee:13,mrate:1.1,speed:3.6}},qn={n:10,gold:25},$n=12,He={timber:{name:"Lumber",n:5,gold:5,keep:60,every:5},food:{name:"Fish",n:5,gold:6,keep:100,every:5},fruit:{name:"Bananas",n:5,gold:5,keep:60,every:5}},ei={home:2.5,homeMax:20,idleAfter:90,spare:3,job:2,jobMax:12,plainAfter:240,plainEvery:30,plainMax:10,variety:4,campers:4,seek:20},ps=130,Ph=3,so=2,$a=60,Ih=40,ur={raid:{ships:3,crew:16,west:18,gold:600,cannons:2,infamy:80},tax:{ships:2,crew:14,west:12,gold:250,cannons:0,infamy:45},pass:{ships:1,crew:11,west:6,gold:0,cannons:0,infamy:15}},Yn=2e3,Zn=[{at:150,ships:0,crew:0,flank:1,flankCrew:10,flankAt:1,infamy:40,night:!0},{at:800,ships:1,crew:12,flank:1,flankCrew:16,flankAt:20,infamy:65},{at:Yn,ships:2,crew:18,flank:2,flankCrew:17,flankAt:40,infamy:95}],Ee={first:45,every:[62,55,48],speed:3.3,work:4,eyes:14,tower:32,grab:2.2,clueTime:100,lies:[0,.2,.3],need:3,calm:40,wrongCost:60},Ya=[{ships:0,crew:0,flank:2,flankCrew:11,flankAt:1,infamy:60,night:!0,after:[210,190,170]},{ships:2,crew:16,flank:2,flankCrew:15,flankAt:20,third:2,thirdCrew:15,thirdAt:45,infamy:100,after:[480,400,340]}],ro={dock:{ships:4,crew:18,flank:0,flankCrew:0,flankAt:1,infamy:100},beach:{ships:0,crew:0,flank:4,flankCrew:18,flankAt:1,infamy:100}},oo=100,dr={gold:420,timber:130,food:140,fruit:0,sugar:0,rum:6,powder:10,cannons:0},rn=[{name:"Deckhand",desc:"Learn the ropes.",crew:1,ships:[0,0,0],hp:1,hull:1,tower:0,wait:0},{name:"Captain",desc:"Bigger attacks. Spain will not wait.",crew:1.3,ships:[0,1,0],hp:1.15,hull:1.35,tower:25,wait:330},{name:"Dread Pirate",desc:"They send everyone. Good luck.",crew:1.6,ships:[1,1,1],hp:1.3,hull:1.7,tower:45,wait:250}],ms={tower:.035,squad:.05,gold:1/12e3,max:.9,ship:1.45},Kn={hp:620,reload:5,dmg:34,range:62,bombard:16},Ti={range:48,dmg:40,splash:2.8,reload:6.5,ship:45},Wi=72,Xi=35,ke={dockers:{name:"Dockworkers",who:"They haul, fish and build.",share:.4,happy:"Working faster",angry:"Working slowly",perk:"Happy: work faster. Angry: work slowly."},smugglers:{name:"Smugglers",who:"Pirates, though they dislike the word.",share:.2,happy:"Cheap gunpowder",angry:"Gunpowder costs more",perk:"Happy: cheap gunpowder. Angry: costly gunpowder."},faithful:{name:"The Faithful",who:"Do-gooders. They keep a list.",share:.2,happy:"Nursing your wounded",angry:"Not nursing your wounded",perk:"Happy: wounded heal faster. Angry: they barely heal."},merchants:{name:"Merchants",who:"They count things, mostly yours.",share:.2,happy:"Paying more for your goods",angry:"Paying less for your goods",perk:"Happy: goods sell for more. Angry: for less."}};var gs=.1,xs=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),qi=[{fits:["dockers","smugglers"],what:"A boot print in fresh tar",means:"Someone who works around boats."},{fits:["dockers","faithful"],what:"A glove, darned three times",means:"Someone who mends things. The others would buy new, or steal new."},{fits:["dockers","merchants"],what:"Half a cargo list",means:"Someone who loads the crates, or counts them."},{fits:["smugglers","faithful"],what:"A candle burned down to the end",means:"Someone who is up at midnight, praying or worse."},{fits:["smugglers","merchants"],what:"A shiny Spanish coin",means:"Someone who asks what a thing pays."},{fits:["faithful","merchants"],what:"A note in lovely handwriting",means:"Someone who can write."}],lo={dockers:"Old Nettle, who runs the crane",smugglers:"Quill, the Smuggler Queen's bookkeeper",faithful:"Deacon Crumb, keeper of the list",merchants:"Penny Farthingale, of the counting house"};function Za(s){let t=Object.keys(ke);s.traitor=t[Math.floor(s.rnd()*t.length)],s.bag=qi.map((e,i)=>i).filter(e=>qi[e].fits.includes(s.traitor)).sort(()=>s.rnd()-.5),s.rat=null,s.ratT=Ee.first,s.clues=[],s.notes=[],s.strikes=0,s.foiled=0,s.wrong=[],s.caught=!1,s.trapAt=null,s.accT=0,s.chaser=null}var Wd=s=>{let t=[],e=s.buildings.filter(i=>i.done&&qt[i.type].cat&&i.type!=="wall"&&i.type!=="gate");for(let i of e)i.type!=="cannon"&&i.fire<=0&&t.push({kind:"fire",b:i});for(let i of e)i.type==="cannon"&&i.hp>i.max*.5&&t.push({kind:"tower",b:i});return s.res.powder>=10&&t.push({kind:"powder"},{kind:"powder"}),s.res.food+s.res.fruit>=60&&t.push({kind:"food"},{kind:"food"}),s.res.gold>=150&&t.push({kind:"gold"},{kind:"gold"}),t},Dh=(s,t)=>t.target?s.byId(t.target):s.dock;function Xd(s){let t=Wd(s),e=[...new Set(t.map(h=>h.kind))].filter(h=>h!==s.lastJob);if(!e.length){s.ratT=10;return}let i=e[Math.floor(s.rnd()*e.length)],n=t.filter(h=>h.kind===i),r=n[Math.floor(s.rnd()*n.length)],o=r.b||s.dock,a=s.fieldTo(o),l=s.buildings.filter(h=>h.type==="shack"&&h.done&&h!==o).map(h=>{let u=s.openCell(h.x,h.z);return{...u,far:a[u.c]}}).filter(h=>h.far>7&&h.far<90),c=l[Math.floor(s.rnd()*l.length)];if(!c){s.ratT=8;return}s.lastJob=i,s.rat={id:s.nextId++,x:c.x,z:c.z,px:c.x,pz:c.z,y:0,yaw:0,look:0,kind:i,target:r.b?r.b.id:0,t:0,work:0,seen:!1,jx:0,jz:0},s.chaser=null}function ao(s,t){s.emit("puff",{x:s.rat.x,z:s.rat.z}),s.rat=null,s.chaser=null,s.ratT=t}function Lh(s,t){if(!t&&s.rnd()<Ee.lies[s.level]){let i=qi.map((n,r)=>r).filter(n=>!qi[n].fits.includes(s.traitor));return i[Math.floor(s.rnd()*i.length)]}let e=s.bag.shift();return s.bag.push(e),e}function Nh(s,t,e){s.notes.push({i:t,sure:e}),s.emit("clue",{i:t,sure:e})}function qd(s){let t=s.rat,e=Dh(s,t),i=s.res,n;if(t.kind==="fire")e.fire=18,n=`Someone set fire to the ${qt[e.type].name}!`;else if(t.kind==="tower")s.damage(e,e.max*.4,!0),n="Someone wrecked a Cannon Tower!";else if(t.kind==="powder"){let r=Math.ceil(i.powder*.5);i.powder-=r,n=`Someone tipped ${r} gunpowder into the sea!`}else if(t.kind==="food"){let r=Math.floor(Math.min(120,i.food*.4)),o=Math.floor(Math.min(80,i.fruit*.4));i.food-=r,i.fruit-=o,n=`Someone spoiled ${r+o} food!`}else{let r=Math.floor(Math.min(350,i.gold*.25));i.gold-=r,n=`Someone stole ${r} gold!`}s.strikes++,s.clues.push({id:s.nextId++,x:t.x,z:t.z,i:Lh(s,!1),t:Ee.clueTime}),s.emit("sabotage",{kind:t.kind,text:n,x:t.x,z:t.z}),ao(s,Ee.every[s.level])}function Uh(s){s.accT=Math.max(0,s.accT-gs);for(let n of[...s.clues])(n.t-=gs)<=0&&(s.clues.splice(s.clues.indexOf(n),1),s.say("A clue was trampled before anyone picked it up.","bad"));if(s.caught)return;let t=s.rat;if(!t){(s.ratT-=gs)<=0&&Xd(s);return}t.px=t.x,t.pz=t.z,t.t+=gs,t.walk=!1,t.act="";let e=Dh(s,t);if(!e||t.t>70)return ao(s,15);let i=s.units.filter(n=>n.side==="p"&&n.hp>0);if(i.some(n=>xs(n,t)<Ee.grab))return s.foiled++,s.emit("foiled",{x:t.x,z:t.z}),Nh(s,Lh(s,!0),!0),ao(s,Ee.every[s.level]*1.25);if(!t.seen&&(i.some(n=>xs(n,t)<Ee.eyes)||s.buildings.some(n=>n.type==="watchtower"&&n.done&&xs(n,t)<Ee.tower))&&(t.seen=!0,s.emit("ratseen",{x:t.x,z:t.z})),s.chaser){let n=s.squads.find(r=>r.id===s.chaser);!n||n.routed?s.chaser=null:s.every("chase",.6)&&s.orderMove(n,t.x,t.z)}(e===s.dock?xs(t,e)<3:s.rectDist(t,e)<2.4)?(t.act="hammer",t.yaw=Math.atan2(e.x-t.x,e.z-t.z),(t.work+=gs)>Ee.work&&qd(s)):s.step(t,s.fieldTo(e),"f",Ee.speed)==="lost"&&(t.lost=(t.lost||0)+gs)>3&&ao(s,10)}function kh(s,t=[]){if(!s.rat)return null;let e=(t.length?t:s.squads).filter(n=>!n.routed&&n.units.length),i=e.sort((n,r)=>xs({x:n.cx,z:n.cz},s.rat)-xs({x:r.cx,z:r.cz},s.rat))[0];return i?(s.chaser=i.id,s.orderMove(i,s.rat.x,s.rat.z),i.placed=!0,i):null}function zh(s,t){let e=s.clues.find(i=>i.id===t);return e?(s.clues.splice(s.clues.indexOf(e),1),Nh(s,e.i,!1),!0):!1}var Fh=s=>Object.fromEntries(Object.keys(ke).map(t=>[t,s.notes.filter(e=>qi[e.i].fits.includes(t)).length]));function Ka(s){return s.caught?"The traitor is caught":s.phase!=="town"?"Not during an attack":s.notes.length<Ee.need?`You need ${Ee.need} clues first`:s.accT>0?`The town needs ${Math.ceil(s.accT)} seconds to calm down`:""}function Oh(s,t){let e=Ka(s);return e||(s.wrong.includes(t)?"You already tried them":t===s.traitor?(s.caught=!0,s.rat=null,s.clues=[],s.chaser=null,s.phase="offer",s.emit("trap"),""):(s.wrong.push(t),s.factions[t]=Rt(s.factions[t]-35,4,100),s.accT=Ee.calm,s.townT+=Ee.wrongCost,s.emit("wrong",{k:t}),""))}var Dt=.1,$d=0,Yd=1,_n=2,co=3,Bh=4,Hh=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.42],[1,-1,1.42],[-1,1,1.42],[-1,-1,1.42]],$t=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),Ni={x:ds.x,z:-4};var Vh=Li(-82,9,-40,9),Ei={west:{at:Vh,lands:[Vh,Li(-82,4,-40,5)],from:s=>[-168,16+s*14,-96,12+s*14],away:[-90,0]},north:{at:Li(12,-80,12,-30),lands:[Li(4,-80,4,-30),Li(12,-80,12,-30),Li(20,-80,20,-30)],from:s=>[4+s*26,-185-s*6,2+s*24,-73],away:[0,-110]}},Zd=[Li(-13,56,-13,18),Li(17,56,17,18),Li(-4,50,-4,18),Li(9,50,9,18)],Mn=class s{constructor(t=11,e=1,i=0){this.level=i,this.townT=0,this.t0=0,this.grow=1,this.carried=!1,this.rs=t>>>0,this.mission=e,this.side=e===2?"north":"west",this.raid=0,this.mined=0,this.minesLost=0,this.time=0,this.phase="town",this.stage=1,this.stageT=0,this.res={...Rh},this.morale=60,this.moraleWhy=[],this.infamy=5,this.factions={dockers:60,smugglers:60,faithful:60,merchants:60},this.mood={},this.wants={dockers:[],smugglers:[],faithful:[],merchants:[]},this.policy=null,this.selling={timber:!1,food:!1,fruit:!1},this.traded=0,this.rumMade=0,this.rumSold=0,this.choice=null,this.timer=0,this.buildings=[],this.villagers=[],this.squads=[],this.units=[],this.ships=[],this.boats=[],this.balls=[],this.events=[],this.nextId=1,this.occ=new Int32Array(qe),this.kind=new Uint8Array(qe),this.ver=1,this.fields=new Map,this.bell=!1,this.sighted=!1,this.westSpotted=!1,this.starving=0,this.plain=0,this.deaths=0,this.grief=0,this.unpaid=0,this.usedMilitia=!1,this.freeSquads=!1,this.acc={},this.siegeT=0,this.westSpawned=!1,this.retreating=!1,this.kills=0,this.enemyTotal=0,this.stats={built:0,lost:0},this.addBuilding("mansion",ds.x,ds.z,0,!0),this.dock={id:-1,type:"dock",x:Oe.x,z:Oe.z,w:4,d:4,hp:1,max:1,done:!0,progress:1};for(let[n,r]of[[14,16],[20,17],[-6,8]])this.addBuilding("shack",n,r,0,!0);for(let n=0;n<12;n++)this.addVillager(jt(this,-6,10),jt(this,10,20));this.thirdDone=!1,e>=2&&this.settle(),e===3&&(this.side="west",this.digIn(),Za(this))}rnd(){return this.rs=this.rs*1664525+1013904223>>>0,this.rs/4294967296}settle(){this.res={...dr},this.infamy=25,this.policy="half",this.rumMade=$n,this.freeSquads=!0;for(let[e,i,n,r]of[["shack",10,10,1],["shack",24,10,.5],["fishing",-13,31,.6],["lumber",5,-3,1],["distillery",-14,17,.7],["tavern",11,5,.5],["barracks",28,18,1]]){let o=this.nearestSpot(e,i,n),a=this.addBuilding(e,o.x,o.z,0,!0);a.hp=a.max*r}for(let e=0;e<5;e++)this.addVillager(jt(this,-6,10),jt(this,10,20));let t=this.buildings.find(e=>e.type==="barracks");this.spawnSquad("musketeer",t),this.spawnSquad("cutlass",t),this.events=[]}digIn(){Object.assign(this.res,{gold:750,timber:200,food:200,fruit:40,powder:45});for(let[t,e,i]of[["shack",16,9],["shack",-8,2],["banana",24,22],["goldmine",-6,-21],["cannon",-8,26],["cannon",12,27],["watchtower",4,4],["plantation",-42,12]]){let n=this.nearestSpot(t,e,i);n&&this.addBuilding(t,n.x,n.z,0,!0)}for(let t of this.buildings)t.hp=t.max;for(let t=0;t<8;t++)this.addVillager(jt(this,-6,10),jt(this,10,20));this.events=[]}openCell(t,e){let i=-1,n=1e9;for(let r=0;r<qe;r++)if(this.cellCost(r,"f")===1){let o=Math.hypot(be(r)-t,Te(r)-e);o<n&&(n=o,i=r)}return{c:i,x:be(i),z:Te(i)}}static carry(t,e=0,i=2){let n=s.load(t);n.level=e,n.mission=i,n.side=i===2?"north":"west",n.thirdDone=!1,n.carried=!0,n.t0=n.time,n.over=!1,n.result=null,n.phase="town",n.stage=1,n.choice=null,n.raid=n.mined=n.minesLost=n.deaths=n.kills=n.enemyTotal=n.siegeT=n.stageT=n.townT=n.timer=n.grief=n.unpaid=n.starving=0,n.infamy=25,n.stats={built:0,lost:0},n.bell=n.retreating=n.sighted=n.westSpotted=n.westSpawned=n.dockLanded=n.firstShot=n.usedMilitia=!1,n.ships=[],n.boats=[],n.balls=[],n.freeSquads=!0,n.policy||="half";for(let r of[...n.squads])r.type==="militia"&&n.disband(r);n.units=n.units.filter(r=>r.side==="p"&&r.hp>0);for(let r of n.units)r.hp=r.max,r.tgt=null;for(let r of n.buildings)r.fire=0;for(let r of n.villagers)r.inside&&(r.inside=!1,r.x=r.px=r.wx=Ni.x+r.jx*3,r.z=r.pz=r.wz=Ni.z+r.jz),r.hp=30;for(let r of n.squads){for(r.morale=100,r.routed=!1,r.attack=null;r.units.length<Be[r.type].size;){let o=r.units[0];r.units.push(n.addUnit(r.type,"p",o.x+jt(n,-1,1),o.z+jt(n,-1,1),r))}n.orderMove(r,r.dest.x,r.dest.z)}for(let r of["musketeer","cutlass"])n.squads.length<2&&n.spawnSquad(r,{...Ni,d:4});for(let r in dr)n.res[r]=Math.max(n.res[r],dr[r]);return n.grow=1+Math.min(ms.max,n.count("cannon",!1)*ms.tower+Math.max(0,n.squads.length-2)*ms.squad+Math.max(0,n.res.gold-dr.gold)*ms.gold),i===3&&Za(n),n.events=[],n}save(){return structuredClone({...this,events:[],fields:null,rmap:null})}static load(t){let e=Object.assign(Object.create(s.prototype),structuredClone(t));e.fields=new Map,e.rmap=void 0,e.level??=0,e.townT??=0,e.t0??=0,e.grow??=1,e.plain??=0,e.res.fruit??=0,e.selling.fruit??=!1;for(let i of e.buildings)delete i.cleared;return e}emit(t,e={}){this.events.push({type:t,...e})}say(t,e="info",i){this.emit("toast",{text:t,tone:e,at:i})}get moreShips(){return this.L.ships[this.mission-1]}get L(){return rn[this.level]}cellsOf(t,e,i,n){let r=[];for(let o=0;o<n/li;o++)for(let a=0;a<i/li;a++)r.push(le(t-i/2+(a+.5)*li,e-n/2+(o+.5)*li));return r}footprint(t,e,i,n=0){let r=qt[t],{w:o,d:a}=r;n%2&&([o,a]=[a,o]);let l=Math.round((e-o/2-lr)/li)*li+lr+o/2,c=Math.round((i-a/2-cr)/li)*li+cr+a/2;return{x:l,z:c,w:o,d:a}}cost(t){let e=qt[t];return{gold:e.gold+(t==="cannon"?this.L.tower*this.count("cannon",!1)-(this.res.cannons>0?Ah:0):0),timber:e.timber}}canPlace(t,e,i,n=0,r=!1){let o=this.footprint(t,e,i,n),a=this.cellsOf(o.x,o.z,o.w,o.d),l=f=>({ok:!1,reason:f,...o});if(Math.abs(o.x)>90||Math.abs(o.z)>70)return l("Off the island");let c=99,h=-99,u=t==="wall"||t==="gate";for(let f of a){if(!sn[f])return l(Qe[f]<.35?"Too wet":"Too steep");if(hr[f])return l("That is the dock");if(this.occ[f]&&!(t==="gate"&&this.byId(this.occ[f])?.type==="wall"))return l("Something is already there");if(!u&&be(f)>-1&&be(f)<5&&Te(f)>23)return l("Keep the way to the dock clear");c=Math.min(c,Qe[f]),h=Math.max(h,Qe[f])}if(!u&&c<(t==="fishing"||t==="watchtower"||t==="cannon"?.5:1.1))return l("Too close to the water");if(h-c>(t==="wall"?9:t==="goldmine"?5:3))return l("Too steep");if(t==="goldmine"&&Xa(o.x,o.z)<.15)return l("No gold here");if(t==="fishing"){let f=!1;for(let m=0;m<6.28;m+=.4)ae(o.x+Math.cos(m)*11,o.z+Math.sin(m)*11)<0&&(f=!0);if(!f)return l("Must be near the water")}if(t==="lumber"&&Ga(o.x,o.z,13)<8)return l("Must be near trees");if(t==="banana"&&Va(o.x,o.z)<.2)return l("Too high and cold for bananas");if(t==="plantation"&&Wa(o.x,o.z)<.5)return l("The soil is too poor here");if(t==="barracks"&&this.count("barracks",!1)>=so)return l(`${so} barracks is the limit`);for(let f of this.units)if(f.side==="e"&&Math.abs(f.x-o.x)<o.w/2+1&&Math.abs(f.z-o.z)<o.d/2+1)return l("The enemy is standing there");let d=this.cost(t);return!r&&(this.res.gold<d.gold||this.res.timber<d.timber)?l(this.res.gold<d.gold?"Not enough gold":"Not enough timber"):{ok:!0,...o}}quality(t,e,i){if(t==="goldmine")return .5+1.1*Xa(e,i);let n={plantation:Wa,banana:Va,lumber:Th,fishing:Eh}[t];return n?.6+.7*n(e,i):1}output(t,e,i,n=qt[t].workers,r=this.quality(t,e,i)){let o=qa[t],a=o?o.n:t==="distillery"?gi.n:0;if(!a)return null;let l=qt[t],c=this.fieldTo(this.dock),h=l.w/2+1,u=l.d/2+1,d=1/0;for(let[x,g]of[[h,0],[-h,0],[0,u],[0,-u],[h,u],[h,-u],[-h,u],[-h,-u]]){let p=le(e+x,i+g);this.cellCost(p,"f")===1&&(d=Math.min(d,c[p]))}let f=Math.max(0,d*li-3),m=t==="goldmine";return f<500?n*(m?Math.round(a*r):a)*60/((o?o.t/(m?1:r):gi.t)+2*f/3.1):0}resourceMap(t,e=0){let i=t+e+":"+this.ver;if(this.rmap?.key===i)return this.rmap;let n=new Float32Array(qe).fill(-1),r=0,o=null,a=t==="tavern"?this.fieldTo(this.dock):null;for(let u=0;u<qe;u++){if(!sn[u])continue;let d=this.canPlace(t,be(u),Te(u),e,!0);if(!d.ok)continue;let f=a?30/(12+a[u]):this.output(t,d.x,d.z)??1;n[u]=f,f>r&&(r=f,o={x:d.x,z:d.z})}let l=r;for(let u of n)u>=0&&u<l&&(l=u);let c=l>=r?0:Math.max(.2,l/r*.9),h=u=>Rt((u/r-c)/(.96-c),0,1);for(let u=0;u<qe;u++)n[u]>=0&&(n[u]=r?h(n[u]):0);return this.rmap={key:i,v:n,max:r,best:o,score:h}}goodSpot(t,e,i,n=0){let r=this.resourceMap(t,n).v,o=-1,a=1e9;for(let c=0;c<qe;c++)if(r[c]>=.6){let h=Math.hypot(be(c)-e,Te(c)-i);h<a&&(a=h,o=c)}if(o<0)return this.nearestSpot(t,e,i,n);let l=this.canPlace(t,be(o),Te(o),n,!0);return{x:l.x,z:l.z}}nearestSpot(t,e,i,n=0,r=30){for(let o=0;o<=r;o+=2)for(let a=0;a<6.28;a+=o?2/o:7){let l=this.canPlace(t,e+Math.cos(a)*o,i+Math.sin(a)*o,n,!0);if(l.ok)return{x:l.x,z:l.z}}return null}place(t,e,i,n=0){if(this.over)return{ok:!1,reason:"The mission is over"};let r=this.canPlace(t,e,i,n);if(!r.ok)return r;let o=this.cost(t);if(this.res.gold-=o.gold,this.res.timber-=o.timber,t==="cannon"&&this.res.cannons>0&&this.res.cannons--,t==="gate")for(let l of this.cellsOf(r.x,r.z,r.w,r.d)){let c=this.byId(this.occ[l]);c&&this.removeBuilding(c,!1)}let a=this.addBuilding(t,r.x,r.z,n);return this.stats.built++,this.emit("sfx",{name:"build"}),{ok:!0,b:a}}addBuilding(t,e,i,n,r=!1){let o=this.footprint(t,e,i,n),a=qt[t],l={id:this.nextId++,type:t,rot:n,...o,hp:r?a.hp:a.hp*.3,max:a.hp,progress:r?1:0,done:r,want:a.workers||0,q:this.quality(t,o.x,o.z),rum:0,made:0,cd:0,fire:0,y:0};if(l.cells=this.cellsOf(l.x,l.z,l.w,l.d),l.y=Math.max(...l.cells.map(c=>Qe[c])),t==="wall"&&(l.y=Math.round(l.y*2)/2),l.cells.forEach((c,h)=>{this.occ[c]=l.id,this.kind[c]=t==="wall"?_n:t==="gate"?h===1?co:_n:t==="plantation"||t==="banana"?Bh:Yd}),this.buildings.push(l),this.ver++,t!=="plantation"&&t!=="banana")for(let c of[...this.villagers,...this.units])this.cellCost(le(c.x,c.z),"f")===1/0&&this.rectDist(c,l)===0&&this.nudge(c);return l}nudge(t){let e=this.field("plaza",[le(3,13)],"f"),i=-1,n=1e9;for(let r=0;r<qe;r++){if(this.cellCost(r,"f")!==1)continue;let o=Math.hypot(be(r)-t.x,Te(r)-t.z)+(e[r]===1/0?40:0);o<n&&(n=o,i=r)}i>=0&&(t.x=be(i),t.z=Te(i),t.wx=t.x,t.wz=t.z)}removeBuilding(t,e){t.gone=!0;for(let i of t.cells)this.occ[i]=0,this.kind[i]=0;this.buildings.splice(this.buildings.indexOf(t),1),this.ver++;for(let i of this.villagers)i.job===t&&(i.job=null,i.state=0);this.emit(e?"collapse":"removed",{b:t})}demolish(t){if(t.type==="mansion"||t.type==="dock"||t.gone)return;let e=qt[t.type];this.res.gold+=Math.floor(e.gold*.5),this.res.timber+=Math.floor(e.timber*.5),this.removeBuilding(t,!1)}repairCost(t){return Math.ceil((1-t.hp/t.max)*((qt[t.type].timber||40)*.6+2))}repair(t){let e=this.repairCost(t);return!t.done||t.hp>=t.max||this.res.timber<e?!1:(this.res.timber-=e,t.hp=t.max,t.fire=0,this.emit("sfx",{name:"build"}),!0)}repairAll(){let t=0;for(let e of this.buildings)e.done&&e.hp<e.max&&this.repair(e)&&t++;return t}byId(t){return this.buildings.find(e=>e.id===t)}has(t,e=1,i=!0){let n=0;for(let r of this.buildings)r.type===t&&(!i||r.done)&&n++;return n>=e}count(t,e=!0){return this.buildings.filter(i=>i.type===t&&(!e||i.done)).length}cellCost(t,e){if(!sn[t])return 1/0;let i=this.kind[t];return i===$d||i===Bh?1:e==="e"?i===_n?13:i===co?9:16:i===co?1:i===_n&&e==="w"?1.6:1/0}field(t,e,i){let n=t+i,r=this.fields.get(n);if(r&&r.ver===this.ver)return r.f;this.fields.size>150&&this.fields.clear();let o=new Float32Array(qe).fill(1/0),a=[],l=[],c=(u,d)=>{let f=a.length;for(a.push(u),l.push(d);f;){let m=f-1>>1;if(l[m]<=d)break;a[f]=a[m],l[f]=l[m],f=m}a[f]=u,l[f]=d},h=()=>{let u=a[0],d=l[0],f=a.pop(),m=l.pop(),x=a.length;if(x){let g=0;for(;;){let p=g*2+1;if(p>=x||(p+1<x&&l[p+1]<l[p]&&p++,l[p]>=m))break;a[g]=a[p],l[g]=l[p],g=p}a[g]=f,l[g]=m}return[u,d]};for(let u of e)o[u]=0,c(u,0);for(;a.length;){let[u,d]=h();if(d>o[u])continue;let f=u%Se,m=u/Se|0;for(let[x,g,p]of Hh){if(f+x<0||f+x>=Se||m+g<0||m+g>=fs)continue;let w=u+x+g*Se,M=this.cellCost(w,i);if(x&&g&&(this.cellCost(u+x,i)>2||this.cellCost(u+g*Se,i)>2))continue;if(M===1/0){d+60<o[w]&&(o[w]=d+60);continue}let y=Math.fround(d+M*p);y<o[w]&&(o[w]=y,c(w,y))}}return this.fields.set(n,{ver:this.ver,f:o}),o}fieldTo(t,e="f"){return t===this.dock?this.field("dock",[le(Oe.x-1,Oe.z),le(Oe.x+1,Oe.z)],e):this.field("b"+t.id,t.cells,e)}rectDist(t,e){return Math.hypot(Math.max(0,Math.abs(t.x-e.x)-e.w/2),Math.max(0,Math.abs(t.z-e.z)-e.d/2))}step(t,e,i,n){let r=le(t.x,t.z),o=r%Se,a=r/Se|0,l=-1,c=e[r];for(let[h,u]of Hh){if(o+h<0||o+h>=Se||a+u<0||a+u>=fs)continue;let d=r+h+u*Se;!(e[d]<c)||this.cellCost(d,i)===1/0||h&&u&&(this.cellCost(r+h,i)>2||this.cellCost(r+u*Se,i)>2)||(c=e[d],l=d)}if(l<0)return e[r]===1/0?"lost":null;if(i==="e"&&this.cellCost(l,i)>2&&this.occ[l]){let h=this.byId(this.occ[l]);if(h&&this.rectDist(t,h)<1.1)return h}return this.toward(t,be(l)+t.jx,Te(l)+t.jz,n),null}toward(t,e,i,n){let r=e-t.x,o=i-t.z,a=Math.hypot(r,o),l=n*Dt;return a<1e-4?!0:(t.yaw=Math.atan2(r,o),t.walk=!0,a<=l?(t.x=e,t.z=i,!0):(t.x+=r/a*l,t.z+=o/a*l,!1))}clearLine(t,e,i){let n=Math.max(1,Math.ceil($t(t,e)));for(let r=0;r<=n;r++)if(this.cellCost(le(t.x+(e.x-t.x)*r/n,t.z+(e.z-t.z)*r/n),i)>2)return!1;return!0}topY(t,e){let i=le(t,e);if(this.kind[i]===_n||this.kind[i]===co){let n=this.byId(this.occ[i]);if(n&&n.done&&n.type==="wall")return n.y+3.6}return xe(t,e)}addVillager(t,e){let i={id:this.nextId++,x:t,z:e,px:t,pz:e,y:xe(t,e),yaw:0,hp:30,job:null,state:0,t:jt(this,0,4),carry:null,carryN:0,inside:!1,jx:jt(this,-.6,.6),jz:jt(this,-.6,.6),look:Math.floor(this.rnd()*5),act:"",wx:t,wz:e};return this.villagers.push(i),i}get housing(){return this.buildings.reduce((t,e)=>t+(e.done&&qt[e.type].houses||0),0)}get homeless(){return Math.max(0,this.villagers.length-this.housing)}get jobless(){return this.villagers.filter(t=>!t.job&&(t.idleT||0)>ei.idleAfter).length}get openJobs(){return this.buildings.reduce((t,e)=>t+(e.done&&qt[e.type].workers?Math.max(0,e.want-this.workersOf(e)):0),0)}foodPerMin(t){return this.buildings.reduce((e,i)=>e+(i.type===t&&i.done&&this.output(t,i.x,i.z,this.workersOf(i),i.q)||0),0)}get idle(){return this.villagers.filter(t=>!t.job).length}workersOf(t){return this.villagers.filter(e=>e.job===t).length}setWorkers(t,e){t.want=Rt(e,0,qt[t.type].workers||0);let i=this.workersOf(t)-t.want;for(let n of this.villagers)i>0&&n.job===t&&(n.job=null,n.state=0,n.carry=null,i--);this.assign()}assign(){let t=this.villagers.filter(i=>!i.job);if(!t.length)return;let e=["fishing","banana","lumber","goldmine","plantation","distillery","tavern"];for(let i=1;i<=4&&t.length;i++)for(let n of e)for(let r of this.buildings){if(r.type!==n||!r.done||!t.length||r.want<i||this.workersOf(r)>=i)continue;let o=0;t.forEach((l,c)=>{$t(l,r)<$t(t[o],r)&&(o=c)});let a=t.splice(o,1)[0];a.job=r,a.state=0,a.carry=null}}goto(t,e,i=3.4){return(e===this.dock?$t(t,Oe)<2.6:this.rectDist(t,e)<2.4)?!0:(this.step(t,this.fieldTo(e),"f",i)==="lost"?(t.lost=(t.lost||0)+Dt,t.lost>6&&!this.lostWarn&&(this.lostWarn=this.time,this.lostSeen=!0,this.say("Workers can't get through. Add a gate or clear a path.","bad",{x:t.x,z:t.z}))):t.lost=0,!1)}hearsBell(t){return this.bell?t.x>-28&&!(this.mission>=2&&t.z<-22)?!0:this.buildings.some(e=>e.type==="watchtower"&&e.done&&$t(e,t)<32)||this.units.some(e=>e.side==="e"&&$t(e,t)<9):!1}updateVillager(t){if(t.walk=!1,t.act="",t.t-=Dt,this.hearsBell(t)){if(t.inside)return;this.goto(t,this.buildings[0],4.6)&&(t.inside=!0,t.state=0,t.carry=null);return}t.inside&&(t.inside=!1,t.x=Ni.x+t.jx*3,t.z=Ni.z+t.jz,t.px=t.x,t.pz=t.z);let e=3.1+(this.factions.dockers>=Wi?.5:this.factions.dockers<=Xi?-.5:0),i=t.job;if(t.idleT=i?0:(t.idleT||0)+Dt,!i){let o=null,a=60;for(let l of this.buildings)if(!l.done&&l.type!=="wall"){let c=$t(t,l);c<a&&l.crew<3&&(a=c,o=l)}if(o){t.idleT=0,o.crew++,this.goto(t,o,e)&&(t.act="hammer",t.yaw=Math.atan2(o.x-t.x,o.z-t.z),o.hammer=(o.hammer||0)+1);return}if(t.t<=0){t.t=jt(this,5,12);let l=this.rnd()*6.28,c=jt(this,3,12),h=Rt(4+Math.cos(l)*c*1.6,-20,30),u=12+Math.sin(l)*c*.7;this.cellCost(le(h,u),"f")===1&&this.clearLine(t,{x:h,z:u},"f")?(t.wx=h,t.wz=u):(this.kind[le(t.x,t.z)]||$t(t,{x:4,z:12})>26)&&(t.home=!0)}if(t.home){let l=this.field("plaza",[le(3,13)],"f");this.step(t,l,"f",e),(l[le(t.x,t.z)]<4||l[le(t.x,t.z)]===1/0)&&(t.home=!1,t.wx=t.x,t.wz=t.z)}else Math.hypot(t.x-t.wx,t.z-t.wz)>.4&&(this.clearLine(t,{x:t.wx,z:t.wz},"f")?this.toward(t,t.wx,t.wz,e*.55):(t.wx=t.x,t.wz=t.z));return}let n=qa[i.type],r=this.res;if(n)t.state===0&&this.goto(t,i,e)?(t.state=1,t.t=n.t/(i.type==="goldmine"?1:i.q)*jt(this,.85,1.15)):t.state===1?(t.act=i.type==="lumber"?"chop":i.type==="fishing"?"fish":"chop",t.yaw=Math.atan2(i.x-t.x,i.z-t.z),t.t<=0&&(t.state=2,t.carry=n.res,t.carryN=i.type==="goldmine"?Math.round(n.n*i.q):n.n)):t.state===2&&this.goto(t,this.dock,e)&&(r[n.res]+=t.carryN,i.made=(i.made||0)+t.carryN,n.res==="gold"&&(this.mined+=t.carryN),this.emit("float",{x:t.x,z:t.z,text:`+${t.carryN} ${{food:"fish",fruit:"bananas"}[n.res]||n.res}`,res:n.res}),t.carry=null,t.state=0);else if(i.type==="distillery")t.state===0&&this.goto(t,this.dock,e)?r.sugar>=gi.n?(r.sugar-=gi.n,t.carry="sugar",t.carryN=gi.n,t.state=1):t.act="wait":t.state===1&&this.goto(t,i,e)?(t.state=2,t.carry=null,t.t=gi.t):t.state===2?(t.act="hammer",t.yaw=Math.atan2(i.x-t.x,i.z-t.z),i.busy=1,t.t<=0&&(t.state=3,t.carry="rum",t.carryN=gi.n)):t.state===3&&this.goto(t,this.dock,e)&&(r.rum+=gi.n,this.rumMade+=gi.n,i.made=(i.made||0)+gi.n,this.rumMade===gi.n&&this.say("First rum on the dock!","good",Oe),this.emit("float",{x:t.x,z:t.z,text:`+${gi.n} rum`,res:"rum"}),t.carry=null,t.state=0);else if(i.type==="tavern")if(t.state===0)if(i.rum<6&&r.rum>=2&&(this.policy==="pour"||this.policy==="half")){if(this.goto(t,this.dock,e)){let o=Math.min(4,r.rum);r.rum-=o,t.carry="rum",t.carryN=o,t.state=1}}else this.goto(t,i,e);else t.state===1&&this.goto(t,i,e)&&(i.rum+=t.carryN,t.carry=null,t.state=0)}killVillager(t){let e=this.villagers.indexOf(t);e<0||(this.villagers.splice(e,1),this.deaths++,this.grief+=5,this.emit("death",{x:t.x,z:t.z,y:t.y,kind:"villager"}))}every(t,e){return this.acc[t]=(this.acc[t]||0)+Dt,this.acc[t]>=e?(this.acc[t]-=e,!0):!1}updateTown(){let t=this.res,e=this.villagers.length;this.every("assign",1)&&this.assign(),this.every("stipend",60/Ch)&&this.phase!=="siege"&&t.gold++,this.every("aid",45)&&t.timber<8&&!this.has("lumber")&&(t.timber+=15,this.say("Driftwood! The tide brings 15 timber.","good",Oe));let i=e*io/60*Dt,n=Math.min(t.fruit,Math.max(i/2,i-t.food));if(t.fruit-=n,t.food=Math.max(0,t.food-(i-n)),this.plain=n>0&&t.fruit>0?Math.max(0,this.plain-Dt*4):Math.min(ei.plainAfter+ei.plainEvery*ei.plainMax,this.plain+Dt),t.food+t.fruit<=0?this.starving+=Dt:this.starving=Math.max(0,this.starving-Dt*3),this.policy&&this.every("sell",1.2)){let a=this.policy==="pour"?1e9:this.policy==="half"?6:0;t.rum>a&&this.phase!=="siege"&&(t.rum--,t.gold+=this.rumPrice,this.rumSold++,this.rumSold%3===0&&this.emit("float",{x:Oe.x,z:44,text:`+${this.rumPrice*3} gold`,res:"gold"}))}if(this.phase!=="siege")for(let a in He){let l=He[a];if(this.selling[a]&&t[a]>=l.keep+l.n&&this.every("trade"+a,l.every)){let c=this.cratePrice(a);t[a]-=l.n,t.gold+=c,this.traded+=c,this.emit("float",{x:Oe.x+{food:3,timber:-3,fruit:0}[a],z:44,text:`+${c} gold`,res:"gold"})}}for(let a of this.buildings)a.type==="tavern"&&a.rum>0&&(this.acc["tav"+a.id]=(this.acc["tav"+a.id]||0)+Dt)>9&&(this.acc["tav"+a.id]=0,a.rum--,a.made=(a.made||0)+1);let r=this.squads.filter(a=>a.type!=="militia").length;if(r){let a=r*no/60*Dt;t.gold>=a?(t.gold-=a,this.unpaid=Math.max(0,this.unpaid-Dt)):this.unpaid+=Dt}let o=t.food+t.fruit>5&&this.phase!=="siege";e>=this.housing&&this.homeless<ei.campers&&this.openJobs>0&&this.morale>45&&o&&this.every("seek",ei.seek)&&(this.addVillager(Oe.x+jt(this,-1,1),46),this.emit("float",{x:Oe.x,z:46,text:"Came for work, needs a home",res:"pop"})),e<this.housing&&this.morale>35&&o&&this.every("arrive",11)&&(this.addVillager(Oe.x+jt(this,-1,1),46),this.emit("float",{x:Oe.x,z:46,text:"New arrival",res:"pop"})),this.updateMoods(),this.starving>0&&this.every("hungerwarn",25)&&this.say("The people are starving!","bad")}opinions(){let t=this.policy,e=this.choice,i=(a,l,c=0)=>a==null?c:l[a],n=this.buildings.some(a=>a.type==="tavern"&&a.rum>0),r=this.squads.filter(a=>a.type==="militia").length,o=(a,l,c=l>0?!0:l<0?!1:null)=>({text:a,n:Math.round(l),ok:c});return{dockers:[o("Rum poured in the tavern",this.has("tavern")?t==="sell"||!n?-12:t==="pour"?30:10:0),o("No farmers sent to war",-14*r,!r)],smugglers:[o("Steal from Spain",i(e,{raid:32,tax:0,pass:-28}),e?e==="raid":null),o("A tavern to plot in",this.has("tavern")?6:0),o("A cannon tower",this.has("cannon")?4:0)],faithful:[o("No stealing",i(e,{raid:-30,tax:-6,pass:22}),e?e==="pass":null),o("Less drinking",i(t,{pour:-9,half:-3,sell:2})),o("Food in store for the poor",this.res.food+this.res.fruit>25?6:0),...this.mission>=2?[o("Not too much greed: two gold mines at most",this.count("goldmine")>2?-16:0,this.count("goldmine")<=2)]:[]],merchants:[o("Rum sold, not drunk",i(t,{pour:-12,half:5,sell:16})),o("Lumber, fish or bananas for sale",this.selling.timber||this.selling.food||this.selling.fruit?5:0),o("Peace with Spain",i(e,{raid:-18,tax:-5,pass:10}),e?e==="pass":null),o("A watchtower over the goods",this.has("watchtower")?6:0),...this.mission>=2?[o("A working gold mine",this.has("goldmine")?9:0)]:[]]}}updateMoods(){let t=[],e=(c,h)=>{Math.abs(h)>=.5&&t.push([c,Math.round(h)])};this.res.food+this.res.fruit>0?e("Food on the table",8):e("Starving",-35-this.starving/3);let i=ei,n=this.phase==="siege",r=n?0:this.homeless,o=n?0:Math.max(0,this.jobless-i.spare);r&&e(`${r} sleeping outside`,-Math.min(i.homeMax,r*i.home)),o&&e("Not enough work",-Math.min(i.jobMax,o*i.job)),this.plain>i.plainAfter?e("Sick of fish",-Math.min(i.plainMax,(this.plain-i.plainAfter)/i.plainEvery)):this.plain===0&&e("Good meals",i.variety),this.grief>0&&(this.grief=Math.max(0,this.grief-Dt*.06),e("Mourning the dead",-Math.min(45,this.grief))),this.unpaid>5&&e("Unpaid soldiers",-18),this.bell&&e("Alarm bells",-4),this.moraleWhy=t;let a=52+t.reduce((c,h)=>c+h[1],0);this.wants=this.opinions();for(let c of this.wrong||[])this.wants[c].push({text:"You called them traitors",n:-16,ok:!1});let l=0;for(let c in ke){let h=Rt(a+this.wants[c].reduce((x,g)=>x+g.n,0),0,100),u=this.factions[c],d=this.factions[c]=Rt(u+Rt(h-u,-1,1)*Dt*(h<u?.6:.7),0,100);l+=d*ke[c].share;let f=this.mood[c]||0,m=d>=Wi+(f>0?-3:0)?1:d<=Xi+(f<0?3:0)?-1:0;m!==f&&(this.mood[c]=m,m&&this.say(`${ke[c].name} are ${m>0?"happy":"angry"}: ${ke[c][m>0?"happy":"angry"].toLowerCase()}.`,m>0?"good":"bad"))}this.morale=l}updateBuildings(){for(let t of[...this.buildings]){let e=qt[t.type];if(!t.done){let i=Dt/e.time*(1+Math.min(3,t.hammer||0)*.35);t.progress+=i,t.hp=Math.min(t.max,t.hp+t.max*.7*i),t.progress>=1&&(t.progress=1,t.done=!0,this.ver++,this.emit("built",{b:t}),this.onBuilt(t))}t.hammer=0,t.crew=0,!(t.fire>0&&(t.fire-=Dt,this.damage(t,5*Dt,!0),t.gone))&&t.type==="cannon"&&t.done&&this.fireCannon(t)}}onBuilt(t){t.type==="barracks"&&!this.freeSquads&&(this.freeSquads=!0,this.spawnSquad("musketeer",t),this.spawnSquad("cutlass",t),this.say("Your first two squads report for duty.","good",t)),t.type!=="wall"&&this.emit("sfx",{name:"done"})}damage(t,e,i){if(!(t.gone||t.type==="dock")&&(t.hp-=e,t.hitT=this.time,!(t.hp>0))){if(this.stats.lost++,this.emit("sfx",{name:"crash"}),t.type==="mansion")return this.emit("collapse",{b:t}),this.finish(!1,"The mansion has fallen. Spain is redecorating.");t.type==="goldmine"&&this.minesLost++,t.type!=="wall"&&this.say(`${qt[t.type].name} destroyed!`,"bad",t),this.removeBuilding(t,!0)}}get capacity(){return this.count("barracks")*Ph}cratePrice(t){return He[t].gold+(this.factions.merchants>=Wi?1:this.factions.merchants<=Xi?-1:0)}batch(t){return t==="rum"?{n:5,gold:5*this.rumPrice}:{n:10,gold:10/He[t].n*this.cratePrice(t)}}sellNow(t){if(this.phase==="siege")return"No buyers during an attack";let e=this.batch(t);return this.res[t]<e.n?"Not enough to sell":(this.res[t]-=e.n,this.res.gold+=e.gold,this.traded+=e.gold,this.emit("float",{x:Oe.x,z:44,text:`+${e.gold} gold`,res:"gold"}),"")}setSelling(t,e){this.selling[t]=e}get rumPrice(){return eo+(this.factions.merchants>=Wi?2:this.factions.merchants<=Xi?-2:0)}get regulars(){return this.squads.filter(t=>t.type!=="militia").length}addUnit(t,e,i,n,r){let o=Be[t],a=o.hp*(e==="e"?this.L.hp:1),l={id:this.nextId++,type:t,side:e,x:i,z:n,px:i,pz:n,y:xe(i,n),yaw:0,hp:a,max:a,sq:r,cd:jt(this,0,1.5),mcd:0,tgt:null,think:jt(this,0,.5),jx:jt(this,-.6,.6),jz:jt(this,-.6,.6),act:"",at:!1};return this.units.push(l),l}spawnSquad(t,e,i){let n={id:this.nextId++,type:t,units:[],x:e.x,z:e.z,dest:null,wall:!1,stance:t==="cutlass"?"defend":"hold",fallback:null,morale:100,routed:!1,group:this.squads.length?Math.max(...this.squads.map(a=>a.group))+1:1},r=i?i.length:Be[t].size;for(let a=0;a<r;a++){let l=i?i[a]:{x:e.x+jt(this,-3,3),z:e.z+e.d/2+1.5};n.units.push(this.addUnit(t,"p",l.x,l.z,n))}this.squads.push(n);let o=i?{x:8,z:13}:{x:e.x+(t==="cutlass"?4:-4),z:e.z+e.d/2+4};return this.orderMove(n,o.x,o.z),this.emit("squad",{s:n}),n}hire(t){return this.has("barracks")?this.regulars>=this.capacity?this.count("barracks",!1)<so?"Barracks full. Build a second one for 3 more squads":"Both barracks are full":this.res.gold<ps?"Not enough gold":(this.res.gold-=ps,this.spawnSquad(t,this.buildings.filter(e=>e.type==="barracks"&&e.done).at(-1)),this.say(`${Be[t].name} hired: 8 men.`,"good"),""):"Build a barracks first"}raiseMilitia(){let t=this.villagers.filter(n=>!n.inside||this.bell).sort((n,r)=>(n.job?1:0)-(r.job?1:0)),e=Be.militia.size;if(t.length<e+4)return"Not enough villagers";let i=t.slice(0,e);for(let n of i)n.inside&&(n.x=Ni.x+n.jx*3,n.z=Ni.z),this.villagers.splice(this.villagers.indexOf(n),1);return this.spawnSquad("militia",Ni,i),this.usedMilitia=!0,this.say("Farmers with pitchforks, at your service.","info"),""}disband(t){if(t.type==="militia"){for(let e of[...t.units])this.addVillager(e.x,e.z),this.units.splice(this.units.indexOf(e),1);t.units=[],this.squads.splice(this.squads.indexOf(t),1),t.gone=!0}}buyPowder(){let t=this.powderPrice;return this.res.gold<t?"Not enough gold":(this.res.gold-=t,this.res.powder+=5,"")}buyTimber(){return this.res.gold<qn.gold?"Not enough gold":(this.res.gold-=qn.gold,this.res.timber+=qn.n,"")}get powderPrice(){return this.factions.smugglers>=Wi?12:this.factions.smugglers<=Xi?32:20}orderMove(t,e,i,n=!0){if(t.routed)return!1;let r=le(e,i),o=a=>this.kind[a]===_n&&this.byId(this.occ[a])?.type==="wall";if(t.wall=o(r),!t.wall&&this.cellCost(r,"f")===1/0){let a=-1,l=1e9;for(let c=0;c<qe;c++)if(this.cellCost(c,"f")===1){let h=Math.hypot(be(c)-e,Te(c)-i);h<l&&(l=h,a=c)}r=a,e=be(r),i=Te(r)}t.dest={x:e,z:i},t.x=e,t.z=i,t.attack=null,t.cell=r,this.slots(t);for(let a of t.units)a.at=!1,a.tgt=null;return!0}slots(t){let{x:e,z:i}=t.dest,n=[];if(t.wall){let r=new Set([t.cell]),o=[t.cell];for(;o.length&&n.length<t.units.length;){let a=o.shift();n.push([be(a)-.45,Te(a)+.1],[be(a)+.45,Te(a)-.1]);for(let l of[a+1,a-1,a+Se,a-Se])!r.has(l)&&this.kind[l]===_n&&this.byId(this.occ[l])?.type==="wall"&&(r.add(l),o.push(l))}for(let a=0;n.length<t.units.length;a++)n.push([n[a][0],n[a][1]+.4])}else{let r=new Set;for(let o=0;o<14&&n.length<t.units.length;o++)for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o||n.length>=t.units.length)continue;let c=e+a*1.55,h=i+l*1.55,u=a+","+l;r.has(u)||this.cellCost(le(c,h),"f")!==1||(r.add(u),n.push([c,h]))}for(;n.length<t.units.length;)n.push([e,i])}t.units.forEach((r,o)=>{r.sx=n[o][0],r.sz=n[o][1]})}orderAttack(t,e){t.routed||(this.orderMove(t,e.x,e.z),t.attack=e)}setStance(t,e){t.stance=e}setFallback(t,e,i){t.fallback={x:e,z:i}}fallBack(t){let e=t.fallback||Ni;this.orderMove(t,e.x,e.z),t.falling=!0}updateSquads(){for(let t of[...this.squads]){if(!t.units.length){this.squads.splice(this.squads.indexOf(t),1),t.gone=!0,this.say(`${Be[t.type].name} wiped out!`,"bad",{x:t.x,z:t.z});continue}let e=0,i=0;for(let r of t.units)e+=r.x,i+=r.z;if(t.cx=e/t.units.length,t.cz=i/t.units.length,t.ver!==this.ver){t.ver=this.ver;let r=this.kind[t.cell]===_n&&this.byId(this.occ[t.cell])?.type==="wall";(r!==t.wall||!r&&this.cellCost(t.cell,"f")===1/0)&&this.orderMove(t,t.dest.x,t.dest.z)}let n=this.units.some(r=>r.side==="e"&&Math.hypot(r.x-t.cx,r.z-t.cz)<16);if(n?t.morale=Math.min(100,t.morale+Dt*.5):t.morale=Math.min(100,t.morale+Dt*5),!t.routed&&t.morale<22&&(this.orderMove(t,Ni.x,Ni.z),t.routed=!0,this.say(`${Be[t.type].name} are running!`,"bad",{x:t.cx,z:t.cz}),this.emit("sfx",{name:"rout"})),t.routed&&t.morale>65&&(t.routed=!1,this.say(`${Be[t.type].name} have rallied.`,"good",{x:t.cx,z:t.cz})),t.attack){if(t.attack.hp<=0||t.attack.gone)t.attack=null;else if(this.every("chase"+t.id,.8)){let r=t.attack;this.orderMove(t,r.x,r.z),t.attack=r}}if(!n&&!this.enemiesOnIsland&&this.every("heal"+t.id,1))for(let r of t.units)r.hp=Math.min(r.max,r.hp+(this.factions.faithful>=Wi?3:this.factions.faithful<=Xi?.3:1.2))}}get enemiesOnIsland(){return this.units.some(t=>t.side==="e")}hurt(t,e,i){if(!(t.hp<=0)&&(t.side==="p"&&t.y>xe(t.x,t.z)+2.5&&(e*=.5),t.hp-=e,!(t.hp>0)))if(this.units.splice(this.units.indexOf(t),1),this.emit("death",{x:t.x,z:t.z,y:t.y,kind:t.type,yaw:t.yaw}),t.side==="p"){let n=t.sq;n.units.splice(n.units.indexOf(t),1),n.morale-=n.type==="militia"?17:n.type==="cutlass"?9:11,n.type==="militia"?(this.deaths++,this.grief+=5):this.grief+=1}else this.kills++,i?.sq?.morale!=null&&(i.sq.morale=Math.min(100,i.sq.morale+5))}updateUnit(t){let e=Be[t.type];t.walk=!1,t.act="",t.cd-=Dt,t.mcd-=Dt,t.think-=Dt;let i=t.side==="e",n=t.sq;if(t.tgt&&(t.tgt.hp<=0||t.tgt.inside)&&(t.tgt=null),t.think<=0){t.think=.4;let h=null,u=1e9,d=i?Math.max(e.range,8.5):e.range?e.range+(t.y>xe(t.x,t.z)+2.5?6:0):n.stance==="hold"?3:n.stance==="defend"?11:28;for(let f of this.units){if(f.side===t.side)continue;let m=$t(t,f);m>d||m>=u||m>2&&!e.range&&Math.abs(f.y-t.y)>2.5&&f.y>xe(f.x,f.z)+2||!i&&!e.range&&Math.hypot(f.x-n.dest.x,f.z-n.dest.z)>(n.stance==="hold"?6:n.stance==="defend"?14:60)&&m>2.2||(u=m,h=f)}if(i&&!h)for(let f of this.villagers){if(f.inside)continue;let m=$t(t,f);m<7&&m<u&&(u=m,h=f)}t.tgt=h}let r=t.tgt,o=r?$t(t,r):1e9,a=r?Math.abs(r.y-t.y)<2.6:!1;if(r&&o<1.75&&a){if(t.yaw=Math.atan2(r.x-t.x,r.z-t.z),t.act="melee",t.mcd<=0){t.mcd=e.mrate*jt(this,.85,1.15),t.swing=this.time;let h=e.melee*jt(this,.7,1.3);r.sq!==void 0?this.hurt(r,h,t):(r.hp-=h,r.hp<=0&&this.killVillager(r)),this.every("clash",.3)&&this.emit("sfx",{name:"clash",x:t.x,z:t.z})}return}let l=e.range+(!i&&t.y>xe(t.x,t.z)+2.5?6:0);if(i){if(this.retreating){let d=t.home,f=this.field("l"+le(d.x,d.z),[le(d.x,d.z)],"e");if($t(t,d)<3)t.hp=0,this.units.splice(this.units.indexOf(t),1);else{let m=this.step(t,f,"e",e.speed*1.35);m&&m.id&&this.strike(t,m,e)}return}if(r&&e.range&&o<l){this.shoot(t,r,o,l);return}if(r&&o<8.5&&a&&this.clearLine(t,r,"f")){this.toward(t,r.x,r.z,e.speed);return}let h=this.goalFor(t);if(this.rectDist(t,h)<1.6){this.strike(t,h,e);return}let u=this.step(t,this.fieldTo(h,"e"),"e",e.speed);if(u&&u.id)this.strike(t,u,e);else if(t.torch===void 0||this.time-t.torch>7){for(let d of this.buildings)if(d.type!=="wall"&&d.type!=="gate"&&d.type!=="mansion"&&d.fire<=0&&this.rectDist(t,d)<3){d.fire=14,t.torch=this.time,this.emit("sfx",{name:"fire",x:d.x,z:d.z});break}}return}let c=Math.hypot(t.sx-t.x,t.sz-t.z);if(c<.6&&(t.at=!0),r&&e.range&&o<l&&(t.at||c<2.5)&&!n.routed){this.shoot(t,r,o,l);return}if(r&&!e.range&&!n.routed&&(t.at||n.attack||n.stance==="chase"||c<12)&&this.clearLine(t,r,n.wall?"w":"f")){this.toward(t,r.x,r.z,e.speed);return}if(c>.15){let h=e.speed*(n.routed?1.25:1)*(c<1.2?.7:1),u=n.wall?"w":"f",d={x:t.sx,z:t.sz};if(c<9&&this.clearLine(t,d,u))this.toward(t,t.sx,t.sz,h);else{let f=this.step(t,this.field("s"+n.cell,[n.cell],u),u,h);(le(t.x,t.z)===n.cell||!t.walk)&&this.toward(t,t.sx,t.sz,h*.5),f==="lost"&&this.time-(n.lostT||-99)>12&&(n.lostT=this.time,this.lostSeen=!0,this.say(`${Be[n.type].name} can't get there. Is a wall in the way?`,"bad",{x:t.x,z:t.z}))}}else r&&(t.yaw=Math.atan2(r.x-t.x,r.z-t.z))}goalFor(t){if(t.grp==="north"){let e=null;for(let i of this.buildings)i.type==="goldmine"&&(!e||$t(i,t)<$t(e,t))&&(e=i);if(e)return e}if(t.grp==="west"&&!t.passed){let e=this.buildings.find(i=>i.type==="plantation");if(e)return e;t.passed=!0}return this.buildings[0]}strike(t,e,i){t.act="melee",t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.mcd<=0&&(t.mcd=i.mrate,t.swing=this.time,this.damage(e,i.melee*.5),e.type!=="wall"&&e.type!=="gate"&&e.type!=="mansion"&&e.fire<=0&&(e.fire=14),this.every("clash",.4)&&this.emit("sfx",{name:"hit",x:t.x,z:t.z}))}shoot(t,e,i,n){if(t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.act="aim",t.cd>0)return;let r=Be[t.type];if(t.cd=r.reload*jt(this,.85,1.15),t.shotT=this.time,this.emit("shot",{x:t.x,z:t.z,y:t.y,tx:e.x,tz:e.z,ty:e.y}),this.rnd()<Rt(1-i/n*.5,.3,.95)){let o=r.dmg*jt(this,.8,1.2);e.sq!==void 0?this.hurt(e,o,t):(e.hp-=o,e.hp<=0&&this.killVillager(e))}}separate(){let t=this.units;for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let n=t[e],r=t[i],o=r.x-n.x,a=r.z-n.z;if(Math.abs(o)>.8||Math.abs(a)>.8||n.side==="p"&&n.at&&r.side==="p"&&r.at)continue;let l=Math.hypot(o,a)||.01;if(l>.8)continue;let c=(.8-l)*.25/l;for(let[h,u]of[[n,-1],[r,1]]){let d=h.x+o*c*u,f=h.z+a*c*u,m=h.side==="e"?"f":h.sq?.wall?"w":"f";this.cellCost(le(d,f),m)<=2&&(h.x=d,h.z=f)}}}fireCannon(t){if(t.cd-=Dt,t.cd>0)return;let e=this.boats.filter(u=>$t(u,t)<Ti.range).map(u=>[u,3-$t(u,t)/100]),i=this.units.filter(u=>u.side==="e"&&$t(u,t)<Ti.range&&$t(u,t)>5).map(u=>[u,2-$t(u,t)/100]),n=this.ships.filter(u=>u.hp>0&&$t(u,t)<Ti.range).map(u=>[u,1-$t(u,t)/100]),r=[...e,...i,...n];if(!r.length)return;if(this.res.powder<1){t.cd=2,this.every("nopowder",6)&&this.say("Cannons are out of gunpowder!","bad",t);return}let o=r.reduce((u,d)=>d[1]>u[1]?d:u)[0],a=jt(this,0,3.4),l=this.rnd()*6.28,c=Rt($t(t,o)/30,.5,1.6),h=o.vx!==void 0?c:0;this.res.powder--,t.cd=Ti.reload*jt(this,.9,1.1),t.aim=Math.atan2(o.x-t.x,o.z-t.z),this.ball(t.x,t.y+8.6*.85,t.z,o.x+(o.vx||0)*h+Math.cos(l)*a,o.z+(o.vz||0)*h+Math.sin(l)*a,c,"p")}ball(t,e,i,n,r,o,a){this.balls.push({x:t,y:e,z:i,tx:n,tz:r,ty:Math.max(0,xe(n,r)),t:0,T:o,side:a}),this.emit("cannon",{x:t,y:e,z:i,tx:n,tz:r})}updateBalls(){for(let t of[...this.balls]){if(t.t+=Dt,t.t<t.T)continue;this.balls.splice(this.balls.indexOf(t),1);let e={x:t.tx,z:t.tz},i=ae(t.tx,t.tz)<0;if(this.emit("boom",{x:t.tx,z:t.tz,y:t.ty,wet:i}),t.side==="p"){for(let n of this.ships)n.hp>0&&$t(n,e)<7&&(n.hp-=Ti.ship,n.hp<=0&&(this.say(`A Spanish ship is sinking${n.crew>0?" with troops aboard":""}!`,"good",n),this.emit("sfx",{name:"crash"}),n.sink=0,n.crew=0));for(let n of[...this.boats])$t(n,e)<Ti.splash+.6&&(this.boats.splice(this.boats.indexOf(n),1),this.kills+=n.crew.length,this.emit("sunk",{x:n.x,z:n.z}));for(let n of[...this.units])if(n.side==="e"){let r=$t(n,e);r<Ti.splash&&this.hurt(n,Ti.dmg*(1-r/Ti.splash*.5),null)}}else{for(let n of[...this.buildings])this.rectDist(e,n)<1.6&&this.damage(n,Kn.dmg*(n.type==="mansion"?.5:1));for(let n of[...this.units])n.side==="p"&&$t(n,e)<2.4&&this.hurt(n,26,null);for(let n of[...this.villagers])!n.inside&&$t(n,e)<2.2&&(n.hp-=26,n.hp<=0&&this.killVillager(n))}}}sendOff(t){let e=Ei[t.grp]?.away||[0,110];t.state="leave",t.tx=t.x+e[0],t.tz=t.z+e[1]}hidden(t){return t.grp===this.side&&!this.westSpotted}spawnShip(t,e,i,n,r,o,a){this.ships.push({id:this.nextId++,x:t,z:e,px:t,pz:e,tx:i,tz:n,hp:Kn.hp*this.L.hull,max:Kn.hp*this.L.hull,crew:r,landings:o,grp:a,state:"sail",t:0,cd:2+this.rnd()*3,launch:0,yaw:Math.atan2(i-t,n-e),vx:0,vz:0}),this.enemyTotal+=r}updateShips(){for(let t of[...this.ships]){if(t.px=t.x,t.pz=t.z,t.vx=t.vz=0,t.hp<=0){t.sink+=Dt,t.sink>9&&this.ships.splice(this.ships.indexOf(t),1);continue}if(t.state==="sail"||t.state==="leave"){let e=Math.hypot(t.tx-t.x,t.tz-t.z),i=Math.min(5.2,1+e*.25);if(e<.6){if(t.state==="leave"){this.ships.splice(this.ships.indexOf(t),1);continue}t.state="bombard",t.t=0}else t.vx=(t.tx-t.x)/e*i,t.vz=(t.tz-t.z)/e*i,t.x+=t.vx*Dt,t.z+=t.vz*Dt,t.yaw=Math.atan2(t.vx,t.vz)}else{if(t.t+=Dt,t.cd-=Dt,t.cd<=0){t.cd=Kn.reload*jt(this,.8,1.3);let e=null,i=-1e9;for(let n of this.buildings){let r=$t(n,t);if(r>Kn.range)continue;let o=-r+this.rnd()*30+(n.type==="cannon"?14:n.type==="wall"?-6:0);o>i&&(i=o,e=n)}e&&(this.ball(t.x,3,t.z,e.x+jt(this,-4.5,4.5),e.z+jt(this,-4.5,4.5),Rt($t(t,e)/28,.8,2),"e"),this.firstShot||(this.firstShot=!0,this.sighted||this.say("CANNON FIRE! Nobody saw them coming.","bad",e),this.emit("music",{name:"battle"})))}if(t.t>(t.grp!=="dock"?6:Kn.bombard)&&t.crew>0&&(t.launch-=Dt,t.launch<=0)){t.launch=5;let e=Math.min(5,t.crew),i=t.landings[(t.lc=(t.lc||0)+1)%t.landings.length];t.crew-=e;let n=[];for(let r=0;r<e;r++)n.push(r%5<2?"marine":"sailor");this.boats.push({id:this.nextId++,x:t.x,z:t.z,px:t.x,pz:t.z,l:i,crew:n,grp:t.grp,yaw:0,vx:0,vz:0}),this.emit("sfx",{name:"boats"})}this.retreating&&this.sendOff(t)}}for(let t of[...this.boats]){t.px=t.x,t.pz=t.z;let e=$t(t,t.l),i=5;if(t.vx=(t.l.x-t.x)/e*i,t.vz=(t.l.z-t.z)/e*i,t.yaw=Math.atan2(t.vx,t.vz),e<1.6){this.boats.splice(this.boats.indexOf(t),1),this.emit("landed",{x:t.x,z:t.z,yaw:t.yaw});for(let n of t.crew){let r=this.addUnit(n,"e",t.l.x+jt(this,-1,1),t.l.z+jt(this,-1,1));r.sq=null,r.grp=t.grp,r.home=t.l}t.grp==="dock"&&!this.dockLanded&&(this.dockLanded=!0,this.say("They are landing at the harbor!","bad",t.l),this.emit("sfx",{name:"horn"}));continue}t.x+=t.vx*Dt,t.z+=t.vz*Dt}}setPolicy(t){this.policy=t}choose(t){if(this.phase!=="offer")return;let e=ur[t];this.choice=t,this.res.gold+=e.gold,this.res.cannons+=e.cannons,this.infamy=e.infamy;let i=this.factions,n={raid:{smugglers:25,faithful:-20,merchants:-10},tax:{merchants:-4,faithful:-4},pass:{smugglers:-25,faithful:20,merchants:8}}[t];for(let r in n)i[r]=Rt(i[r]+n[r],0,100);this.phase="prep",this.timer=$a,this.emit("choice",{id:t}),this.emit("music",{name:"tense"})}startNow(){this.phase==="prep"&&(this.timer=Math.min(this.timer,3))}get wave(){let t=this.L.crew*this.grow,e=this.moreShips+(this.grow>=ms.ship?1:0),i=ur[this.choice],n=this.mission===3?this.trapAt?ro[this.trapAt==="dock"?"dock":"beach"]:Ya[this.raid]:this.mission===2?Zn[this.raid]:{ships:i.ships,crew:i.crew,flank:1,flankCrew:i.west,flankAt:78};return{...n,ships:n.ships&&n.ships+e,crew:Math.round(n.crew*t),flank:n.flank>1?n.flank+this.moreShips:n.flank,flankCrew:Math.round(n.flankCrew*t),third:n.third||0,thirdCrew:Math.round((n.thirdCrew||0)*t)}}get patience(){return this.mission===3?this.trapAt?null:Math.max(0,Ya[this.raid].after[this.level]-this.townT):this.mission===2&&this.L.wait?Math.max(0,this.L.wait+(this.raid?0:120)-this.townT):null}get more(){return this.mission===2?this.raid<Zn.length-1||this.mined<Yn:this.mission===3&&this.raid===0}get night(){return this.mission>=2&&!!this.wave?.night&&(this.phase==="prep"||this.phase==="siege")}westTower(){return this.buildings.some(t=>t.type==="watchtower"&&t.done&&$t(t,Ei[this.side].at)<38)}spotWest(t){this.westSpotted||(this.westSpotted=!0,this.westEarly=t,this.emit("west",{early:t,side:this.side,x:Ei[this.side].at.x,z:Ei[this.side].at.z}),this.emit("sfx",{name:"horn"}))}updateMission(){if(this.mission===3&&(this.phase==="town"?Uh(this):this.phase!=="offer"&&(this.rat=null,this.clues=[])),this.phase==="town"&&this.mission>=2)this.townT+=Dt,(this.mission===3?this.patience===0:this.mined>=this.wave.at&&this.has("goldmine")||this.patience===0)&&(this.mission===3&&(this.side=this.raid?"west":this.weakBeach()),this.brace());else if(this.phase==="town")this.stage===1&&this.has("fishing")&&this.has("lumber")&&this.has("shack",5)&&(this.stage=2,this.emit("stage",{n:2})),this.stage===2&&this.has("plantation")&&this.has("distillery")&&this.has("tavern")&&this.policy&&this.rumMade>=$n&&(this.stage=3,this.emit("stage",{n:3})),this.stage===3&&(this.stageT=this.has("barracks")?this.stageT+Dt:0,this.stageT>(this.squads.some(t=>t.placed)?10:45)&&(this.phase="offer",this.emit("offer")));else if(this.phase==="prep"){if(this.timer-=Dt,this.timer<Ih&&!this.sighted&&this.has("watchtower")){this.sighted=!0;let t=this.wave.ships;this.emit("sighted",{n:t,side:this.side}),this.emit("sfx",{name:"horn"})}this.timer<=0&&this.beginSiege()}else if(this.phase==="siege"){this.siegeT+=Dt;let t=this.wave;if(!this.sighted&&this.has("watchtower")&&(this.sighted=!0,this.emit("sighted",{n:t.ships,side:this.side})),!this.westSpawned&&this.siegeT>t.flankAt){this.westSpawned=!0;let n=Ei[this.side];for(let r=0;r<t.flank;r++)this.spawnShip(...n.from(r),t.flankCrew,n.lands,this.side)}if(t.third&&!this.thirdDone&&this.siegeT>t.thirdAt){this.thirdDone=!0;let n=this.side==="west"?"north":"west",r=Ei[n];for(let o=0;o<t.third;o++)this.spawnShip(...r.from(o),t.thirdCrew,r.lands,n);this.emit("third",{side:n,x:r.at.x,z:r.at.z}),this.emit("sfx",{name:"horn"})}t.flank&&this.westSpawned&&!this.westSpotted&&(this.westTower()?this.spotWest(!0):this.units.some(n=>n.grp===this.side&&(this.buildings.some(r=>r.fire>0&&$t(r,n)<14)||this.units.some(r=>r.side==="p"&&$t(r,n)<18)||(this.side==="west"?n.x>-24:n.z>-30)))&&this.spotWest(!1));let e=this.units.filter(n=>n.side==="e").length,i=this.boats.length+this.ships.filter(n=>n.crew>0).length;!this.retreating&&this.westSpawned&&(this.thirdDone||!t.third)&&!i&&(e<=Math.max(1,Math.floor(this.enemyTotal*.13))||this.siegeT>540)&&(this.retreating=!0,this.say("They are running for the boats!","good"),this.emit("sfx",{name:"cheer"})),this.retreating&&!e&&this.more?this.repelled():this.retreating&&!e&&(this.bell=!1,this.finish(!0,"Spain retreats. You had it under control the whole time, obviously."))}this.morale<=1&&!this.over&&this.finish(!1,"The villagers put you back in the rowboat. They kept the hat.")}repelled(){this.bell=this.retreating=!1,this.phase="town",this.townT=0;let t=this.mission===2&&this.raid===Zn.length-1;t||this.raid++,this.stage=this.raid+1;for(let e of this.ships)e.hp>0&&this.sendOff(e);this.emit("repelled",{raid:this.raid,again:t}),this.emit("music",{name:"calm"})}brace(t=$a){this.phase="prep",this.timer=t,this.infamy=this.wave.infamy,this.sighted=this.westSpotted=this.westSpawned=this.dockLanded=this.firstShot=this.thirdDone=!1,this.emit("warn",{raid:this.raid,side:this.side,trap:this.trapAt}),this.emit("music",{name:"tense"})}guard(t){let e=t==="dock"?{x:2,z:26}:Ei[t].at;return{towers:this.buildings.filter(i=>i.type==="cannon"&&i.done&&$t(i,e)<42).length,men:this.units.filter(i=>i.side==="p"&&$t(i,e)<32).length}}weakBeach(){let t=e=>{let i=this.guard(e);return i.towers*10+i.men};return t("west")<=t("north")?"west":"north"}setTrap(t){this.phase!=="offer"||this.mission!==3||(this.trapAt=t,this.raid=1,this.side=t==="dock"?"west":t,this.brace(oo))}beginSiege(){let t=this.wave;this.phase="siege",this.siegeT=0,this.enemyTotal=0,this.emit("siege"),this.sighted&&(this.bell=!0,this.emit("sfx",{name:"bell"})),(t.ships?t.ships===1?[3]:t.ships===2?[-12,18]:t.ships===3?[-19,3,25]:[-30,-9,12,33]:[]).forEach((i,n)=>this.spawnShip(i*1.6,175+n*7,i,69+n%2*3,t.crew,Zd.slice(n%2,n%2+3),"dock"))}toggleBell(){this.bell=!this.bell,this.emit("sfx",{name:this.bell?"bell":"done"})}finish(t,e){this.over||(this.over=!0,this.phase=t?"won":"lost",this.result={won:t,text:e,medals:{bloodless:t&&this.deaths===0,volunteers:t&&!this.usedMilitia,greedy:t&&this.choice==="raid",vault:t&&this.mission===2&&!this.minesLost,sleuth:t&&this.mission===3&&this.caught&&!this.wrong.length}},this.emit("over",this.result))}objectives(){let t=(e,i,n)=>({text:n,done:this.has(e,i),n:Math.min(i,this.count(e)),of:i});if(this.mission===3&&this.phase==="offer")return{title:"Caught!",list:[{text:"Choose where Spain lands",done:!1}]};if(this.mission===3&&this.phase==="town"){let e=this.patience,i=this.notes.length,n=`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`;return{title:"Smoke out the rat",list:[{text:"Find clues",done:i>=Ee.need,n:Math.min(i,Ee.need),of:Ee.need},{text:"Name the traitor",done:!1},{text:`${this.raid?"The armada":"A raid"} comes in ${n}`,done:!1}]}}if(this.mission===3&&this.phase==="prep"){let e=this.wave,i={west:"West beach",north:"North beach"},n=(o,a)=>({text:`${o}: ${a} ship${a>1?"s":""}`,done:!1}),r=[];return e.ships&&r.push(n("Harbor",e.ships)),e.flank&&r.push(n(i[this.side],e.flank)),e.third&&r.push(n(i[this.side==="west"?"north":"west"],e.third)),{title:this.trapAt?"Set the trap":this.raid?"The armada":"Night raid",list:r}}if(this.mission===2&&this.phase==="town"){let e={text:`Dig up ${Yn} gold`,done:this.mined>=Yn,n:Math.min(Yn,this.mined),of:Yn},i=this.patience,n=i===null?[]:[{text:`Spain comes in ${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}, or sooner`,done:!1}];return this.raid===0?{title:"Strike gold",list:[t("goldmine",1,"Open a gold mine"),{text:"Get the first gold to the dock",done:this.mined>=Zn[0].at,n:Math.min(Zn[0].at,this.mined),of:Zn[0].at},...n]}:{title:"Fill the vault",list:[e,{text:"Guard the mine and the harbor",done:!1},...n]}}return this.mission===2&&this.phase==="prep"?{title:this.raid===0?"Night raid":this.raid===1?"They want the gold":"The treasure fleet",list:[{text:`North beach: ${this.wave.flank} ship${this.wave.flank>1?"s":""}`,done:!1},...this.wave.ships?[{text:`Harbor: ${this.wave.ships} ship${this.wave.ships>1?"s":""}`,done:!1}]:[],{text:"A squad near the mine",done:this.squads.some(e=>e.dest&&e.dest.z<-18)}]}:this.phase==="town"&&this.stage===1?{title:"Get them fed",list:[t("fishing",1,"Build a fishing hut"),t("lumber",1,"Build a lumber camp"),t("shack",5,"Have five shacks")]}:this.phase==="town"&&this.stage===3?{title:"Get them armed",list:[t("barracks",1,"Build a barracks"),{text:"Tell your soldiers where to stand",done:this.squads.some(e=>e.placed)}]}:this.phase==="town"?{title:"Get them drunk",list:[t("plantation",1,"Build a sugar plantation"),t("distillery",1,"Build a distillery"),t("tavern",1,"Build a tavern"),{text:`Make ${$n} rum`,done:this.rumMade>=$n,n:Math.min($n,this.rumMade),of:$n},{text:"Decide: sell it or pour it",done:!!this.policy}]}:this.phase==="offer"?{title:"A visitor",list:[{text:"Answer the Smuggler Queen",done:!1}]}:this.phase==="prep"?{title:"Spain is coming",list:[{text:"Station every squad",done:this.squads.length>0&&this.squads.every(e=>e.placed)},t("cannon",1,"Build a cannon tower"),t("watchtower",1,"Build a watchtower"),{text:"Set a fallback point",done:this.squads.some(e=>e.fallback)}]}:this.phase==="siege"?{title:"Hold the island",list:[{text:"Keep the mansion standing",done:!1},{text:this.retreating?"See them off":"Break the landing",done:!1}]}:{title:"Mission complete",list:[]}}tick(){if(this.over){this.time+=Dt,this.balls.length=0;return}if(this.phase!=="offer"){this.time+=Dt,this.lostWarn&&this.time-this.lostWarn>40&&(this.lostWarn=0);for(let t of this.villagers)t.px=t.x,t.pz=t.z;for(let t of this.units)t.px=t.x,t.pz=t.z;for(let t of[...this.villagers])this.updateVillager(t),t.y=xe(t.x,t.z);this.updateTown(),this.updateBuildings(),this.updateSquads();for(let t of[...this.units])if(t.hp>0){this.updateUnit(t);let e=t.side==="p"?this.topY(t.x,t.z):xe(t.x,t.z);t.y+=Rt(e-t.y,-.9,.7)}this.separate(),this.updateShips(),this.updateBalls(),this.updateMission()}}drain(){let t=this.events;return this.events=[],t}};function jt(s,t,e){return t+s.rnd()*(e-t)}var Kd=0,Gh=1,Jd=2;var ya=1,va=2,un=3,Ln=0,Ze=1,ui=2,De=0,Pn=1,Hs=2,Wh=3,Xh=4,$c=5,Ri=100,jd=101,Qd=102,tf=103,ef=104,Ks=200,nf=201,sf=202,rf=203,Il=204,Dl=205,_a=206,of=207,Ma=208,af=209,lf=210,cf=211,hf=212,uf=213,df=214,Ll=0,Nl=1,Ul=2,Vs=3,kl=4,zl=5,Fl=6,Ol=7,Yc=0,ff=1,pf=2,In=0,Zc=1,Kc=2,Jc=3,Hr=4,mf=5,jc=6,Qc=7;var Qu=300,Gs=301,Ws=302,Bl=303,Hl=304,ba=306,Fi=1e3,rs=1001,Vl=1002,Ke=1003,gf=1004;var uo=1005;var vi=1006,Ja=1007;var pn=1008;var Oi=1009,td=1010,ed=1011,Ar=1012,th=1013,os=1014,Zi=1015,Ge=1016,eh=1017,ih=1018,Nn=1020,id=35902,nd=1021,sd=1022,_i=1023,rd=1024,od=1025,Fs=1026,Un=1027,Js=1028,nh=1029,ad=1030,sh=1031;var rh=1033,Bo=33776,Ho=33777,Vo=33778,Go=33779,Gl=35840,Wl=35841,Xl=35842,ql=35843,$l=36196,Yl=37492,Zl=37496,Kl=37808,Jl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,ic=37814,nc=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,Wo=36492,hc=36494,uc=36495,ld=36283,dc=36284,fc=36285,pc=36286;var Xo=2300,mc=2301,ja=2302,qh=2400,$h=2401,Yh=2402;var xf=3200,yf=3201;var wa=0,vf=1,Rn="",hi="srgb",js="srgb-linear",Sa="linear",ne="srgb";var ys=7680;var Zh=519,_f=512,Mf=513,bf=514,cd=515,wf=516,Sf=517,Tf=518,Ef=519,gc=35044;var Kh="300 es",mn=2e3,qo=2001,kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qa=Math.PI/180,xc=180/Math.PI;function Dn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[s&255]+$e[s>>8&255]+$e[s>>16&255]+$e[s>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function si(s,t,e){return Math.max(t,Math.min(e,s))}function Af(s,t){return(s%t+t)%t}function tl(s,t,e){return(1-e)*s+e*t}function Yi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function he(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var pt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(si(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=n[0],g=n[3],p=n[6],w=n[1],M=n[4],y=n[7],I=n[2],E=n[5],A=n[8];return r[0]=o*x+a*w+l*I,r[3]=o*g+a*M+l*E,r[6]=o*p+a*y+l*A,r[1]=c*x+h*w+u*I,r[4]=c*g+h*M+u*E,r[7]=c*p+h*y+u*A,r[2]=d*x+f*w+m*I,r[5]=d*g+f*M+m*E,r[8]=d*p+f*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new zt;function hd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $o(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rf(){let s=$o("canvas");return s.style.display="block",s}var Jh={};function Sr(s){s in Jh||(Jh[s]=!0,console.warn(s))}function Cf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Pf(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function If(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yt={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(s.r=gn(s.r),s.g=gn(s.g),s.b=gn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?Sa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var jh=[.64,.33,.3,.6,.15,.06],Qh=[.2126,.7152,.0722],tu=[.3127,.329],eu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[js]:{primaries:jh,whitePoint:tu,transfer:Sa,toXYZ:eu,fromXYZ:iu,luminanceCoefficients:Qh,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:jh,whitePoint:tu,transfer:ne,toXYZ:eu,fromXYZ:iu,luminanceCoefficients:Qh,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}});var vs,yc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=$o("canvas")),vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=gn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Df=0,Yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(il(n[o].image)):r.push(il(n[o]))}else r=il(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function il(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lf=0,di=class s extends kn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=rs,n=rs,r=vi,o=pn,a=_i,l=Oi,c=s.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Dn(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=Qu;di.DEFAULT_ANISOTROPY=1;var ue=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,I=(p+1)/2,E=(h+d)/4,A=(u+x)/4,C=(m+g)/4;return M>y&&M>I?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=E/i,r=A/i):y>I?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=E/n,r=C/n):I<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(I),i=A/r,n=C/r),this.set(i,n,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends kn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new di(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends vc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zo=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _c=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*x,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),E=Math.atan2(I,p*w);g=Math.sin(g*E)/I,a=Math.sin(a*E)/I}let y=a*w;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(si(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nl.copy(this).projectOnVector(t),this.sub(nl)}reflect(t){return this.sub(nl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(si(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new P,nu=new bi,Bi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fo.copy(i.boundingBox)),fo.applyMatrix4(t.matrixWorld),this.union(fo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),po.subVectors(this.max,fr),_s.subVectors(t.a,fr),Ms.subVectors(t.b,fr),bs.subVectors(t.c,fr),bn.subVectors(Ms,_s),wn.subVectors(bs,Ms),Jn.subVectors(_s,bs);let e=[0,-bn.z,bn.y,0,-wn.z,wn.y,0,-Jn.z,Jn.y,bn.z,0,-bn.x,wn.z,0,-wn.x,Jn.z,0,-Jn.x,-bn.y,bn.x,0,-wn.y,wn.x,0,-Jn.y,Jn.x,0];return!sl(e,_s,Ms,bs,po)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,_s,Ms,bs,po))?!1:(mo.crossVectors(bn,wn),e=[mo.x,mo.y,mo.z],sl(e,_s,Ms,bs,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},on=[new P,new P,new P,new P,new P,new P,new P,new P],Ui=new P,fo=new Bi,_s=new P,Ms=new P,bs=new P,bn=new P,wn=new P,Jn=new P,fr=new P,po=new P,mo=new P,jn=new P;function sl(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){jn.fromArray(s,r);let a=n.x*Math.abs(jn.x)+n.y*Math.abs(jn.y)+n.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=i.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Nf=new Bi,pr=new P,rl=new P,zn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Nf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(pr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(rl)),this.expandByPoint(pr.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},an=new P,ol=new P,go=new P,Sn=new P,al=new P,xo=new P,ll=new P,Rr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,an)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=an.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(an.copy(this.origin).addScaledVector(this.direction,e),an.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ol.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),Sn.copy(this.origin).sub(ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(go),a=Sn.dot(this.direction),l=-Sn.dot(go),c=Sn.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ol).addScaledVector(go,d),f}intersectSphere(t,e){an.subVectors(t.center,this.origin);let i=an.dot(this.direction),n=an.dot(an)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,an)!==null}intersectTriangle(t,e,i,n,r){al.subVectors(e,t),xo.subVectors(i,t),ll.crossVectors(al,xo);let o=this.direction.dot(ll),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sn.subVectors(this.origin,t);let l=a*this.direction.dot(xo.crossVectors(Sn,xo));if(l<0)return null;let c=a*this.direction.dot(al.cross(Sn));if(c<0||l+c>o)return null;let h=-a*Sn.dot(ll);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,m,x,g)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uf,t,kf)}lookAt(t,e,i){let n=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Tn.crossVectors(i,xi),Tn.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Tn.crossVectors(i,xi)),Tn.normalize(),yo.crossVectors(xi,Tn),n[0]=Tn.x,n[4]=yo.x,n[8]=xi.x,n[1]=Tn.y,n[5]=yo.y,n[9]=xi.y,n[2]=Tn.z,n[6]=yo.z,n[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],w=i[3],M=i[7],y=i[11],I=i[15],E=n[0],A=n[4],C=n[8],b=n[12],v=n[1],R=n[5],k=n[9],F=n[13],G=n[2],Z=n[6],W=n[10],j=n[14],V=n[3],Q=n[7],ot=n[11],xt=n[15];return r[0]=o*E+a*v+l*G+c*V,r[4]=o*A+a*R+l*Z+c*Q,r[8]=o*C+a*k+l*W+c*ot,r[12]=o*b+a*F+l*j+c*xt,r[1]=h*E+u*v+d*G+f*V,r[5]=h*A+u*R+d*Z+f*Q,r[9]=h*C+u*k+d*W+f*ot,r[13]=h*b+u*F+d*j+f*xt,r[2]=m*E+x*v+g*G+p*V,r[6]=m*A+x*R+g*Z+p*Q,r[10]=m*C+x*k+g*W+p*ot,r[14]=m*b+x*F+g*j+p*xt,r[3]=w*E+M*v+y*G+I*V,r[7]=w*A+M*R+y*Z+I*Q,r[11]=w*C+M*k+y*W+I*ot,r[15]=w*b+M*F+y*j+I*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-n*c*u-r*a*d+i*c*d+n*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-n*o*f+n*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],w=u*g*c-x*d*c+x*l*f-a*g*f-u*l*p+a*d*p,M=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,y=h*x*c-m*u*c+m*a*f-o*x*f-h*a*p+o*u*p,I=m*u*l-h*x*l-m*a*d+o*x*d+h*a*g-o*u*g,E=e*w+i*M+n*y+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=w*A,t[1]=(x*d*r-u*g*r-x*n*f+i*g*f+u*n*p-i*d*p)*A,t[2]=(a*g*r-x*l*r+x*n*c-i*g*c-a*n*p+i*l*p)*A,t[3]=(u*l*r-a*d*r-u*n*c+i*d*c+a*n*f-i*l*f)*A,t[4]=M*A,t[5]=(h*g*r-m*d*r+m*n*f-e*g*f-h*n*p+e*d*p)*A,t[6]=(m*l*r-o*g*r-m*n*c+e*g*c+o*n*p-e*l*p)*A,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*f+e*l*f)*A,t[8]=y*A,t[9]=(m*u*r-h*x*r-m*i*f+e*x*f+h*i*p-e*u*p)*A,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*A,t[12]=I*A,t[13]=(h*x*n-m*u*n+m*i*d-e*x*d-h*i*g+e*u*g)*A,t[14]=(m*a*n-o*x*n-m*i*l+e*x*l+o*i*g-e*a*g)*A,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,w=l*c,M=l*h,y=l*u,I=i.x,E=i.y,A=i.z;return n[0]=(1-(x+p))*I,n[1]=(f+y)*I,n[2]=(m-M)*I,n[3]=0,n[4]=(f-y)*E,n[5]=(1-(d+p))*E,n[6]=(g+w)*E,n[7]=0,n[8]=(m+M)*A,n[9]=(g-w)*A,n[10]=(1-(d+x))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=ws.set(n[0],n[1],n[2]).length(),o=ws.set(n[4],n[5],n[6]).length(),a=ws.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],ki.copy(this);let c=1/r,h=1/o,u=1/a;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=u,ki.elements[9]*=u,ki.elements[10]*=u,e.setFromRotationMatrix(ki),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=mn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,m;if(a===mn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===qo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=mn){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-r),d=(e+t)*c,f=(i+n)*h,m,x;if(a===mn)m=(o+r)*u,x=-2*u;else if(a===qo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ws=new P,ki=new Gt,Uf=new P(0,0,0),kf=new P(1,1,1),Tn=new P,yo=new P,xi=new P,su=new Gt,ru=new bi,Je=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(si(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-si(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(si(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-si(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(si(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-si(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zf=0,ou=new P,Ss=new bi,ln=new Gt,vo=new P,mr=new P,Ff=new P,Of=new bi,au=new P(1,0,0),lu=new P(0,1,0),cu=new P(0,0,1),hu={type:"added"},Bf={type:"removed"},Ts={type:"childadded",child:null},cl={type:"childremoved",child:null},ye=class s extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Je,i=new bi,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Gt},normalMatrix:{value:new zt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vo.copy(t):vo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(mr,vo,this.up):ln.lookAt(vo,mr,this.up),this.quaternion.setFromRotationMatrix(ln),n&&(ln.extractRotation(n.matrixWorld),Ss.setFromRotationMatrix(ln),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};ye.DEFAULT_UP=new P(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new P,cn=new P,hl=new P,hn=new P,Es=new P,As=new P,uu=new P,ul=new P,dl=new P,fl=new P,pl=new ue,ml=new ue,gl=new ue,Cn=class s{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),zi.subVectors(t,e),n.cross(zi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){zi.subVectors(n,e),cn.subVectors(i,e),hl.subVectors(t,e);let o=zi.dot(zi),a=zi.dot(cn),l=zi.dot(hl),c=cn.dot(cn),h=cn.dot(hl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(o,hn.y),l.addScaledVector(a,hn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,i),gl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(t,e,i,n){return zi.subVectors(i,e),cn.subVectors(t,e),zi.cross(cn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),zi.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Es.subVectors(n,i),As.subVectors(r,i),ul.subVectors(t,i);let l=Es.dot(ul),c=As.dot(ul);if(l<=0&&c<=0)return e.copy(i);dl.subVectors(t,n);let h=Es.dot(dl),u=As.dot(dl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Es,o);fl.subVectors(t,r);let f=Es.dot(fl),m=As.dot(fl);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(As,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return uu.subVectors(r,n),a=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(uu,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Es,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},_o={h:0,s:0,l:0};function xl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Yt.workingColorSpace){if(t=Af(t,1),e=si(e,0,1),i=si(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=xl(o,r,t+1/3),this.g=xl(o,r,t),this.b=xl(o,r,t-1/3)}return Yt.toWorkingColorSpace(this,n),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=ud[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return Yt.fromWorkingColorSpace(Ye.copy(this),t),Math.round(si(Ye.r*255,0,255))*65536+Math.round(si(Ye.g*255,0,255))*256+Math.round(si(Ye.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ye.copy(this),e);let i=Ye.r,n=Ye.g,r=Ye.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=hi){Yt.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,n=Ye.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(_o);let i=tl(En.h,_o.h,e),n=tl(En.s,_o.s,e),r=tl(En.l,_o.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new gt;gt.NAMES=ud;var Hf=0,Hi=class extends kn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Dn(),this.name="",this.blending=Pn,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Dl,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pn&&(i.blending=this.blending),this.side!==Ln&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Il&&(i.blendSrc=this.blendSrc),this.blendDst!==Dl&&(i.blendDst=this.blendDst),this.blendEquation!==Ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends Hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fn=Vf();function Vf(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function Gf(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=si(s,-65504,65504),fn.floatView[0]=s;let t=fn.uint32View[0],e=t>>23&511;return fn.baseTable[e]+((t&8388607)>>fn.shiftTable[e])}function Wf(s){let t=s>>10;return fn.uint32View[0]=fn.mantissaTable[fn.offsetTable[t]+(s&1023)]+fn.exponentTable[t],fn.floatView[0]}var dd={toHalfFloat:Gf,fromHalfFloat:Wf},Pe=new P,Mo=new pt,Re=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gc,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),n=he(n,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gc&&(t.usage=this.usage),t}};var Ko=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jo=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xf=0,Ai=new Gt,yl=new ye,Rs=new P,yi=new Bi,gr=new Bi,ze=new P,fe=class s extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hd(t)?Jo:Ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(yi.min,gr.min),yi.expandByPoint(ze),ze.addVectors(yi.max,gr.max),yi.expandByPoint(ze)):(yi.expandByPoint(gr.min),yi.expandByPoint(gr.max))}yi.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),ze.add(Rs)),n=Math.max(n,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new P,l[C]=new P;let c=new P,h=new P,u=new P,d=new pt,f=new pt,m=new pt,x=new P,g=new P;function p(C,b,v){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[C].add(x),a[b].add(x),a[v].add(x),l[C].add(g),l[b].add(g),l[v].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,b=w.length;C<b;++C){let v=w[C],R=v.start,k=v.count;for(let F=R,G=R+k;F<G;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new P,y=new P,I=new P,E=new P;function A(C){I.fromBufferAttribute(n,C),E.copy(I);let b=a[C];M.copy(b),M.sub(I.multiplyScalar(I.dot(b))).normalize(),y.crossVectors(E,b);let R=y.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,b=w.length;C<b;++C){let v=w[C],R=v.start,k=v.count;for(let F=R,G=R+k;F<G;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new Gt,Qn=new Rr,bo=new zn,fu=new P,wo=new P,So=new P,To=new P,vl=new P,Eo=new P,pu=new P,Ao=new P,ce=class extends ye{constructor(t=new fe,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vl.fromBufferAttribute(u,t),o?Eo.addScaledVector(vl,h):Eo.addScaledVector(vl.sub(e),h))}e.add(Eo)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(bo.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(bo,fu)===null||Qn.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(du.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(du),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=w,I=M;y<I;y+=3){let E=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);n=Ro(this,p,t,i,c,h,u,E,A,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let w=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);n=Ro(this,o,t,i,c,h,u,w,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=w,I=M;y<I;y+=3){let E=y,A=y+1,C=y+2;n=Ro(this,p,t,i,c,h,u,E,A,C),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let w=g,M=g+1,y=g+2;n=Ro(this,o,t,i,c,h,u,w,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function qf(s,t,e,i,n,r,o,a){let l;if(t.side===Ze?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Ln,a),l===null)return null;Ao.copy(a),Ao.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ao);return c<e.near||c>e.far?null:{distance:c,point:Ao.clone(),object:s}}function Ro(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,wo),s.getVertexPosition(l,So),s.getVertexPosition(c,To);let h=qf(s,t,e,i,wo,So,To,pu);if(h){let u=new P;Cn.getBarycoord(pu,wo,So,To,u),n&&(h.uv=Cn.getInterpolatedAttribute(n,a,l,c,u,new pt)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,a,l,c,u,new pt)),o&&(h.normal=Cn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Cn.getNormal(wo,So,To,d.normal),h.face=d,h.barycoord=u}return h}var wi=class s extends fe{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function m(x,g,p,w,M,y,I,E,A,C,b){let v=y/A,R=I/C,k=y/2,F=I/2,G=E/2,Z=A+1,W=C+1,j=0,V=0,Q=new P;for(let ot=0;ot<W;ot++){let xt=ot*R-F;for(let Lt=0;Lt<Z;Lt++){let Zt=Lt*v-k;Q[x]=Zt*w,Q[g]=xt*M,Q[p]=G,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Lt/A),u.push(1-ot/C),j+=1}}for(let ot=0;ot<C;ot++)for(let xt=0;xt<A;xt++){let Lt=d+xt+Z*ot,Zt=d+xt+Z*(ot+1),X=d+(xt+1)+Z*(ot+1),tt=d+(xt+1)+Z*ot;l.push(Lt,Zt,tt),l.push(Zt,X,tt),V+=6}a.addGroup(f,V,b),f+=V,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ni(s){let t={};for(let e=0;e<s.length;e++){let i=Xs(s[e]);for(let n in i)t[n]=i[n]}return t}function $f(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var pi={clone:Xs,merge:ni},Yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends Hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yf,this.fragmentShader=Zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=$f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},jo=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},An=new P,mu=new pt,gu=new pt,Ve=class extends jo{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(An.x,An.y).multiplyScalar(-t/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-t/An.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cs=-90,Ps=1,Mc=class extends ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ve(Cs,Ps,t,e);n.layers=this.layers,this.add(n);let r=new Ve(Cs,Ps,t,e);r.layers=this.layers,this.add(r);let o=new Ve(Cs,Ps,t,e);o.layers=this.layers,this.add(o);let a=new Ve(Cs,Ps,t,e);a.layers=this.layers,this.add(a);let l=new Ve(Cs,Ps,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Cs,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Qo=class extends di{constructor(t,e,i,n,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gs,super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bc=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Qo(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new wi(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:De});r.uniforms.tEquirect.value=e;let o=new ce(n,r),a=e.minFilter;return e.minFilter===pn&&(e.minFilter=vi),new Mc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},_l=new P,Kf=new P,Jf=new zt,dn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=_l.subVectors(i,e).cross(Kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(_l),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jf.getNormalMatrix(t),n=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new zn,Co=new P,Pr=class{constructor(t=new dn,e=new dn,i=new dn,n=new dn,r=new dn,o=new dn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mn){let i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],m=n[9],x=n[10],g=n[11],p=n[12],w=n[13],M=n[14],y=n[15];if(i[0].setComponents(l-r,d-c,g-f,y-p).normalize(),i[1].setComponents(l+r,d+c,g+f,y+p).normalize(),i[2].setComponents(l+o,d+h,g+m,y+w).normalize(),i[3].setComponents(l-o,d-h,g-m,y-w).normalize(),i[4].setComponents(l-a,d-u,g-x,y-M).normalize(),e===mn)i[5].setComponents(l+a,d+u,g+x,y+M).normalize();else if(e===qo)i[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Co.x=n.normal.x>0?t.max.x:t.min.x,Co.y=n.normal.y>0?t.max.y:t.min.y,Co.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pd(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function jf(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var fi=class s extends fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let w=p*d-o;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-w,0),x.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let M=w+c*p,y=w+c*(p+1),I=w+1+c*(p+1),E=w+1+c*p;f.push(M,y,E),f.push(y,I,E)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Xp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$m=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,og=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ag=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_g=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ig=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ft={alphahash_fragment:Qf,alphahash_pars_fragment:tp,alphamap_fragment:ep,alphamap_pars_fragment:ip,alphatest_fragment:np,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:op,batching_pars_vertex:ap,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:dp,bumpmap_pars_fragment:fp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:xp,color_fragment:yp,color_pars_fragment:vp,color_pars_vertex:_p,color_vertex:Mp,common:bp,cube_uv_reflection_fragment:wp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:Tp,displacementmap_vertex:Ep,emissivemap_fragment:Ap,emissivemap_pars_fragment:Rp,colorspace_fragment:Cp,colorspace_pars_fragment:Pp,envmap_fragment:Ip,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Lp,envmap_pars_vertex:Np,envmap_physical_pars_fragment:Xp,envmap_vertex:Up,fog_vertex:kp,fog_pars_vertex:zp,fog_fragment:Fp,fog_pars_fragment:Op,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Wp,lights_toon_fragment:qp,lights_toon_pars_fragment:$p,lights_phong_fragment:Yp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Kp,lights_physical_pars_fragment:Jp,lights_fragment_begin:jp,lights_fragment_maps:Qp,lights_fragment_end:tm,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:im,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:om,map_particle_fragment:am,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:um,morphcolor_vertex:dm,morphnormal_vertex:fm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:xm,normal_pars_fragment:ym,normal_pars_vertex:vm,normal_vertex:_m,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:Tm,opaque_fragment:Em,packing:Am,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Pm,dithering_pars_fragment:Im,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Um,shadowmap_vertex:km,shadowmask_pars_fragment:zm,skinbase_vertex:Fm,skinning_pars_vertex:Om,skinning_vertex:Bm,skinnormal_vertex:Hm,specularmap_fragment:Vm,specularmap_pars_fragment:Gm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Xm,transmission_fragment:qm,transmission_pars_fragment:$m,uv_pars_fragment:Ym,uv_pars_vertex:Zm,uv_vertex:Km,worldpos_vertex:Jm,background_vert:jm,background_frag:Qm,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ig,cube_frag:ng,depth_vert:sg,depth_frag:rg,distanceRGBA_vert:og,distanceRGBA_frag:ag,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:dg,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:vg,meshphong_vert:_g,meshphong_frag:Mg,meshphysical_vert:bg,meshphysical_frag:wg,meshtoon_vert:Sg,meshtoon_frag:Tg,points_vert:Eg,points_frag:Ag,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Pg,sprite_frag:Ig},rt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},$i={basic:{uniforms:ni([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:ni([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:ni([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:ni([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:ni([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:ni([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:ni([rt.points,rt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:ni([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:ni([rt.common,rt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:ni([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:ni([rt.sprite,rt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:ni([rt.common,rt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:ni([rt.lights,rt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};$i.physical={uniforms:ni([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var Po={r:0,b:0,g:0},es=new Je,Dg=new Gt;function Lg(s,t,e,i,n,r,o){let a=new gt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function x(w){let M=!1,y=m(w);y===null?p(a,l):y&&y.isColor&&(p(y,1),M=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(w,M){let y=m(M);y&&(y.isCubeTexture||y.mapping===ba)?(h===void 0&&(h=new ce(new wi(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:Xs($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),es.copy(M.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(es)),h.material.toneMapped=Yt.getTransfer(y.colorSpace)!==ne,(u!==y||d!==y.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new fi(2,2),new de({name:"BackgroundMaterial",uniforms:Xs($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(y.colorSpace)!==ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,M){w.getRGB(Po,fd(s)),i.buffers.color.setClear(Po.r,Po.g,Po.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:x,addToRenderList:g}}function Ng(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(v,R,k,F,G){let Z=!1,W=u(F,k,R);r!==W&&(r=W,c(r.object)),Z=f(v,F,k,G),Z&&m(v,F,k,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(v,R,k,F),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,R,k){let F=k.wireframe===!0,G=i[v.id];G===void 0&&(G={},i[v.id]=G);let Z=G[R.id];Z===void 0&&(Z={},G[R.id]=Z);let W=Z[F];return W===void 0&&(W=d(l()),Z[F]=W),W}function d(v){let R=[],k=[],F=[];for(let G=0;G<e;G++)R[G]=0,k[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:F,object:v,attributes:{},index:null}}function f(v,R,k,F){let G=r.attributes,Z=R.attributes,W=0,j=k.getAttributes();for(let V in j)if(j[V].location>=0){let ot=G[V],xt=Z[V];if(xt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor)),ot===void 0||ot.attribute!==xt||xt&&ot.data!==xt.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function m(v,R,k,F){let G={},Z=R.attributes,W=0,j=k.getAttributes();for(let V in j)if(j[V].location>=0){let ot=Z[V];ot===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor));let xt={};xt.attribute=ot,ot&&ot.data&&(xt.data=ot.data),G[V]=xt,W++}r.attributes=G,r.attributesNum=W,r.index=F}function x(){let v=r.newAttributes;for(let R=0,k=v.length;R<k;R++)v[R]=0}function g(v){p(v,0)}function p(v,R){let k=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;k[v]=1,F[v]===0&&(s.enableVertexAttribArray(v),F[v]=1),G[v]!==R&&(s.vertexAttribDivisor(v,R),G[v]=R)}function w(){let v=r.newAttributes,R=r.enabledAttributes;for(let k=0,F=R.length;k<F;k++)R[k]!==v[k]&&(s.disableVertexAttribArray(k),R[k]=0)}function M(v,R,k,F,G,Z,W){W===!0?s.vertexAttribIPointer(v,R,k,G,Z):s.vertexAttribPointer(v,R,k,F,G,Z)}function y(v,R,k,F){x();let G=F.attributes,Z=k.getAttributes(),W=R.defaultAttributeValues;for(let j in Z){let V=Z[j];if(V.location>=0){let Q=G[j];if(Q===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),Q!==void 0){let ot=Q.normalized,xt=Q.itemSize,Lt=t.get(Q);if(Lt===void 0)continue;let Zt=Lt.buffer,X=Lt.type,tt=Lt.bytesPerElement,mt=X===s.INT||X===s.UNSIGNED_INT||Q.gpuType===th;if(Q.isInterleavedBufferAttribute){let it=Q.data,bt=it.stride,Et=Q.offset;if(it.isInstancedInterleavedBuffer){for(let Pt=0;Pt<V.locationSize;Pt++)p(V.location+Pt,it.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)g(V.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Zt);for(let Pt=0;Pt<V.locationSize;Pt++)M(V.location+Pt,xt/V.locationSize,X,ot,bt*tt,(Et+xt/V.locationSize*Pt)*tt,mt)}else{if(Q.isInstancedBufferAttribute){for(let it=0;it<V.locationSize;it++)p(V.location+it,Q.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let it=0;it<V.locationSize;it++)g(V.location+it);s.bindBuffer(s.ARRAY_BUFFER,Zt);for(let it=0;it<V.locationSize;it++)M(V.location+it,xt/V.locationSize,X,ot,xt*tt,xt/V.locationSize*it*tt,mt)}}else if(W!==void 0){let ot=W[j];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(V.location,ot);break;case 3:s.vertexAttrib3fv(V.location,ot);break;case 4:s.vertexAttrib4fv(V.location,ot);break;default:s.vertexAttrib1fv(V.location,ot)}}}}w()}function I(){C();for(let v in i){let R=i[v];for(let k in R){let F=R[k];for(let G in F)h(F[G].object),delete F[G];delete R[k]}delete i[v]}}function E(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let k in R){let F=R[k];for(let G in F)h(F[G].object),delete F[G];delete R[k]}delete i[v.id]}function A(v){for(let R in i){let k=i[R];if(k[v.id]===void 0)continue;let F=k[v.id];for(let G in F)h(F[G].object),delete F[G];delete k[v.id]}}function C(){b(),o=!0,r!==n&&(r=n,c(r.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function Ug(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==_i&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Oi&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Zi&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:E}}function zg(s){let t=this,e=null,i=0,n=!1,r=!1,o=new dn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!n||m===null||m.length===0||r&&!g)r?h(null):c();else{let w=r?0:i,M=w*4,y=p.clippingState||null;l.value=y,y=h(m,d,M,f);for(let I=0;I!==M;++I)y[I]=e[I];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Fg(s){let t=new WeakMap;function e(o,a){return a===Bl?o.mapping=Gs:a===Hl&&(o.mapping=Ws),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bl||a===Hl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bc(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var qs=class extends jo{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zs=4,xu=[.125,.215,.35,.446,.526,.582],ss=20,Ml=new qs,yu=new gt,bl=null,wl=0,Sl=0,Tl=!1,ns=(1+Math.sqrt(5))/2,Is=1/ns,vu=[new P(-ns,Is,0),new P(ns,Is,0),new P(-Is,0,ns),new P(Is,0,ns),new P(0,ns,-Is),new P(0,ns,Is),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ta=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){bl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,wl,Sl),this._renderer.xr.enabled=Tl,t.scissorTest=!1,Io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),Tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Ge,format:_i,colorSpace:js,depthBuffer:!1},n=_u(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_u(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(r)),this._blurMaterial=Bg(r,t,e)}return n}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,i,n){let a=new Ve(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(yu),h.toneMapping=In,h.autoClear=!1;let f=new ri({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new ce(new wi,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(yu),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;Io(n,w*M,p>2?M:0,M,M),h.setRenderTarget(n),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Gs||t.mapping===Ws;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mu());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Io(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vu[(n-r-1)%vu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ss-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);let p=[],w=0;for(let A=0;A<ss;++A){let C=A/x,b=Math.exp(-C*C/2);p.push(b),A===0?w+=b:A<g&&(w+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-i;let y=this._sizeLods[n],I=3*y*(n>M-zs?n-M+zs:0),E=4*(this._cubeSize-y);Io(e,I,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Ml)}};function Og(s){let t=[],e=[],i=[],n=s,r=s-zs+1+xu.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-zs?l=xu[o-s+zs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,w=new Float32Array(x*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,C=E>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];w.set(b,x*m*E),M.set(d,g*m*E);let v=[E,E,E,E,E,E];y.set(v,p*m*E)}let I=new fe;I.setAttribute("position",new Re(w,x)),I.setAttribute("uv",new Re(M,g)),I.setAttribute("faceIndex",new Re(y,p)),t.push(I),n>zs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _u(s,t,e){let i=new Ie(s,t,e);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Io(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Bg(s,t,e){let i=new Float32Array(ss),n=new P(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:De,depthTest:!1,depthWrite:!1})}function Mu(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:De,depthTest:!1,depthWrite:!1})}function bu(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:De,depthTest:!1,depthWrite:!1})}function oh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hg(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Bl||l===Hl,h=l===Gs||l===Ws;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ta(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ta(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Vg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Sr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Gg(s,t,e,i){let n={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let M=0,y=w.length;M<y;M+=3){let I=w[M+0],E=w[M+1],A=w[M+2];d.push(I,E,E,A,A,I)}}else if(m!==void 0){let w=m.array;x=m.version;for(let M=0,y=w.length/3-1;M<y;M+=3){let I=M+0,E=M+1,A=M+2;d.push(I,E,E,A,A,I)}}else return;let g=new(hd(d)?Jo:Ko)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Wg(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(i,f,r,d*o,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*x[w];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function qg(s,t,e){let i=new WeakMap,n=new ue;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*I*4*u),A=new Zo(E,y,I,u);A.type=Zi,A.needsUpdate=!0;let C=M*4;for(let v=0;v<u;v++){let R=g[v],k=p[v],F=w[v],G=y*I*4*v;for(let Z=0;Z<R.count;Z++){let W=Z*C;f===!0&&(n.fromBufferAttribute(R,Z),E[G+W+0]=n.x,E[G+W+1]=n.y,E[G+W+2]=n.z,E[G+W+3]=0),m===!0&&(n.fromBufferAttribute(k,Z),E[G+W+4]=n.x,E[G+W+5]=n.y,E[G+W+6]=n.z,E[G+W+7]=0),x===!0&&(n.fromBufferAttribute(F,Z),E[G+W+8]=n.x,E[G+W+9]=n.y,E[G+W+10]=n.z,E[G+W+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new pt(y,I)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function $g(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var $s=class extends di{constructor(t,e,i,n,r,o,a,l,c,h=Fs){if(h!==Fs&&h!==Un)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Fs&&(i=os),i===void 0&&h===Un&&(i=Nn),super(null,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},md=new di,wu=new $s(1,1),gd=new Zo,xd=new _c,yd=new Qo,Su=[],Tu=[],Eu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function Qs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Su[n];if(r===void 0&&(r=new Float32Array(n),Su[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ta(s,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function jg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;Ru.set(i),s.uniformMatrix2fv(this.addr,!1,Ru),Ne(e,i)}}function Qg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;Au.set(i),s.uniformMatrix3fv(this.addr,!1,Au),Ne(e,i)}}function t0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;Eu.set(i),s.uniformMatrix4fv(this.addr,!1,Eu),Ne(e,i)}}function e0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function i0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function n0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function s0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function r0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function o0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function a0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function l0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function c0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(wu.compareFunction=cd,r=wu):r=md,e.setTexture2D(t||r,n)}function h0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||xd,n)}function u0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||yd,n)}function d0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||gd,n)}function f0(s){switch(s){case 5126:return Yg;case 35664:return Zg;case 35665:return Kg;case 35666:return Jg;case 35674:return jg;case 35675:return Qg;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return i0;case 35668:case 35672:return n0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return o0;case 36295:return a0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}function p0(s,t){s.uniform1fv(this.addr,t)}function m0(s,t){let e=Qs(t,this.size,2);s.uniform2fv(this.addr,e)}function g0(s,t){let e=Qs(t,this.size,3);s.uniform3fv(this.addr,e)}function x0(s,t){let e=Qs(t,this.size,4);s.uniform4fv(this.addr,e)}function y0(s,t){let e=Qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function v0(s,t){let e=Qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function _0(s,t){let e=Qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function M0(s,t){s.uniform1iv(this.addr,t)}function b0(s,t){s.uniform2iv(this.addr,t)}function w0(s,t){s.uniform3iv(this.addr,t)}function S0(s,t){s.uniform4iv(this.addr,t)}function T0(s,t){s.uniform1uiv(this.addr,t)}function E0(s,t){s.uniform2uiv(this.addr,t)}function A0(s,t){s.uniform3uiv(this.addr,t)}function R0(s,t){s.uniform4uiv(this.addr,t)}function C0(s,t,e){let i=this.cache,n=t.length,r=Ta(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||md,r[o])}function P0(s,t,e){let i=this.cache,n=t.length,r=Ta(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||xd,r[o])}function I0(s,t,e){let i=this.cache,n=t.length,r=Ta(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||yd,r[o])}function D0(s,t,e){let i=this.cache,n=t.length,r=Ta(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||gd,r[o])}function L0(s){switch(s){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return x0;case 35674:return y0;case 35675:return v0;case 35676:return _0;case 5124:case 35670:return M0;case 35667:case 35671:return b0;case 35668:case 35672:return w0;case 35669:case 35673:return S0;case 5125:return T0;case 36294:return E0;case 36295:return A0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return D0}}var wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=f0(e.type)}},Sc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L0(e.type)}},Tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},El=/(\w+)(\])?(\[|\.)?/g;function Cu(s,t){s.seq.push(t),s.map[t.id]=t}function N0(s,t,e){let i=s.name,n=i.length;for(El.lastIndex=0;;){let r=El.exec(i),o=El.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Cu(e,c===void 0?new wc(a,s,t):new Sc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Tc(a),Cu(e,u)),e=u}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);N0(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Pu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var U0=37297,k0=0;function z0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Iu=new zt;function F0(s){Yt._getMatrix(Iu,Yt.workingColorSpace,s);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Sa:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Du(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+z0(s.getShaderSource(t),o)}else return n}function O0(s,t){let e=F0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B0(s,t){let e;switch(t){case Zc:e="Linear";break;case Kc:e="Reinhard";break;case Jc:e="Cineon";break;case Hr:e="ACESFilmic";break;case jc:e="AgX";break;case Qc:e="Neutral";break;case mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Do=new P;function H0(){Yt.getLuminanceCoefficients(Do);let s=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function G0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Tr(s){return s!==""}function Lu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(s){return s.replace(X0,$0)}var q0=new Map;function $0(s,t){let e=Ft[t];if(e===void 0){let i=q0.get(t);if(i!==void 0)e=Ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}var Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(s){return s.replace(Y0,Z0)}function Z0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ku(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ya?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===va?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function J0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gs:case Ws:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ws&&(t="ENVMAP_MODE_REFRACTION"),t}function Q0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yc:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case pf:t="ENVMAP_BLENDING_ADD";break}return t}function tx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ex(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=K0(e),c=J0(e),h=j0(e),u=Q0(e),d=tx(e),f=V0(e),m=G0(r),x=n.createProgram(),g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Tr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(g=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Ft.tonemapping_pars_fragment:"",e.toneMapping!==In?B0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,O0("linearToOutputTexel",e.outputColorSpace),H0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=Ec(o),o=Lu(o,e),o=Nu(o,e),a=Ec(a),a=Lu(a,e),a=Nu(a,e),o=Uu(o),a=Uu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=w+g+o,y=w+p+a,I=Pu(n,n.VERTEX_SHADER,M),E=Pu(n,n.FRAGMENT_SHADER,y);n.attachShader(x,I),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function A(R){if(s.debug.checkShaderErrors){let k=n.getProgramInfoLog(x).trim(),F=n.getShaderInfoLog(I).trim(),G=n.getShaderInfoLog(E).trim(),Z=!0,W=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,I,E);else{let j=Du(n,I,"vertex"),V=Du(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+j+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||G==="")&&(W=!1);W&&(R.diagnostics={runnable:Z,programLog:k,vertexShader:{log:F,prefix:g},fragmentShader:{log:G,prefix:p}})}n.deleteShader(I),n.deleteShader(E),C=new Bs(n,x),b=W0(n,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(x,U0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=E,this}var ix=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Rc(t),e.set(t,i)),i}},Rc=class{constructor(t){this.id=ix++,this.code=t,this.usedTimes=0}};function nx(s,t,e,i,n,r,o){let a=new Cr,l=new Ac,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,v,R,k,F){let G=k.fog,Z=F.geometry,W=b.isMeshStandardMaterial?k.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),V=j&&j.mapping===ba?j.image.height:null,Q=m[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=ot!==void 0?ot.length:0,Lt=0;Z.morphAttributes.position!==void 0&&(Lt=1),Z.morphAttributes.normal!==void 0&&(Lt=2),Z.morphAttributes.color!==void 0&&(Lt=3);let Zt,X,tt,mt;if(Q){let oe=$i[Q];Zt=oe.vertexShader,X=oe.fragmentShader}else Zt=b.vertexShader,X=b.fragmentShader,l.update(b),tt=l.getVertexShaderID(b),mt=l.getFragmentShaderID(b);let it=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Et=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,me=!!b.map,Wt=!!b.matcap,ve=!!j,L=!!b.aoMap,We=!!b.lightMap,Ht=!!b.bumpMap,Vt=!!b.normalMap,Tt=!!b.displacementMap,re=!!b.emissiveMap,St=!!b.metalnessMap,T=!!b.roughnessMap,_=b.anisotropy>0,z=b.clearcoat>0,$=b.dispersion>0,K=b.iridescence>0,q=b.sheen>0,yt=b.transmission>0,st=_&&!!b.anisotropyMap,at=z&&!!b.clearcoatMap,Ot=z&&!!b.clearcoatNormalMap,J=z&&!!b.clearcoatRoughnessMap,dt=K&&!!b.iridescenceMap,At=K&&!!b.iridescenceThicknessMap,Ct=q&&!!b.sheenColorMap,ft=q&&!!b.sheenRoughnessMap,Xt=!!b.specularMap,It=!!b.specularColorMap,Kt=!!b.specularIntensityMap,D=yt&&!!b.transmissionMap,nt=yt&&!!b.thicknessMap,H=!!b.gradientMap,Y=!!b.alphaMap,ht=b.alphaTest>0,lt=!!b.alphaHash,Ut=!!b.extensions,Ae=In;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ae=s.toneMapping);let Xe={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Zt,fragmentShader:X,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:Et,instancingColor:Et&&F.instanceColor!==null,instancingMorph:Et&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:js,alphaToCoverage:!!b.alphaToCoverage,map:me,matcap:Wt,envMap:ve,envMapMode:ve&&j.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:We,bumpMap:Ht,normalMap:Vt,displacementMap:d&&Tt,emissiveMap:re,normalMapObjectSpace:Vt&&b.normalMapType===vf,normalMapTangentSpace:Vt&&b.normalMapType===wa,metalnessMap:St,roughnessMap:T,anisotropy:_,anisotropyMap:st,clearcoat:z,clearcoatMap:at,clearcoatNormalMap:Ot,clearcoatRoughnessMap:J,dispersion:$,iridescence:K,iridescenceMap:dt,iridescenceThicknessMap:At,sheen:q,sheenColorMap:Ct,sheenRoughnessMap:ft,specularMap:Xt,specularColorMap:It,specularIntensityMap:Kt,transmission:yt,transmissionMap:D,thicknessMap:nt,gradientMap:H,opaque:b.transparent===!1&&b.blending===Pn&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:ht,alphaHash:lt,combine:b.combine,mapUv:me&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:We&&x(b.lightMap.channel),bumpMapUv:Ht&&x(b.bumpMap.channel),normalMapUv:Vt&&x(b.normalMap.channel),displacementMapUv:Tt&&x(b.displacementMap.channel),emissiveMapUv:re&&x(b.emissiveMap.channel),metalnessMapUv:St&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:st&&x(b.anisotropyMap.channel),clearcoatMapUv:at&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:At&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(b.sheenRoughnessMap.channel),specularMapUv:Xt&&x(b.specularMap.channel),specularColorMapUv:It&&x(b.specularColorMap.channel),specularIntensityMapUv:Kt&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:nt&&x(b.thicknessMap.channel),alphaMapUv:Y&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Vt||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(me||Y),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Lt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ae,decodeVideoTexture:me&&b.map.isVideoTexture===!0&&Yt.getTransfer(b.map.colorSpace)===ne,decodeVideoTextureEmissive:re&&b.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(b.emissiveMap.colorSpace)===ne,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ui,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)v.push(R),v.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(w(v,b),M(v,b),v.push(s.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function w(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function M(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let v=m[b.type],R;if(v){let k=$i[v];R=pi.clone(k.uniforms)}else R=b.uniforms;return R}function I(b,v){let R;for(let k=0,F=h.length;k<F;k++){let G=h[k];if(G.cacheKey===v){R=G,++R.usedTimes;break}}return R===void 0&&(R=new ex(s,v,b,r),h.push(R)),R}function E(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function sx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function rx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function zu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||rx),i.length>1&&i.sort(d||zu),n.length>1&&n.sort(d||zu)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function ox(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Fu,s.set(i,[o])):n>=r.length?(o=new Fu,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ax(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new gt};break;case"SpotLight":e={position:new P,direction:new P,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function lx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var cx=0;function hx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ux(s){let t=new ax,e=lx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let n=new P,r=new Gt,o=new Gt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,w=0,M=0,y=0,I=0,E=0,A=0;c.sort(hx);for(let b=0,v=c.length;b<v;b++){let R=c[b],k=R.color,F=R.intensity,G=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],F);A++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,V=e.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=R.shadow.matrix,w++}i.directional[f]=W,f++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(k).multiplyScalar(F),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[x]=W;let j=R.shadow;if(R.map&&(i.spotLightMap[I]=R.map,I++,j.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=j.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=Z,y++}x++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(k).multiplyScalar(F),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=W,g++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let j=R.shadow,V=e.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=R.shadow.matrix,M++}i.point[m]=W,m++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(F),W.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==I||C.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+I-E,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,C.directionalLength=f,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=I,C.numLightProbes=A,i.version=cx++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let M=c[p];if(M.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Ou(s){let t=new ux(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function dx(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Ou(s),t.set(n,[a])):r>=o.length?(a=new Ou(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cc=class extends Hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mx(s,t,e){let i=new Pr,n=new pt,r=new pt,o=new ue,a=new Cc({depthPacking:yf}),l=new Pc,c={},h=e.maxTextureSize,u={[Ln]:Ze,[Ze]:Ln,[ui]:ui},d=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:fx,fragmentShader:px}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new fe;m.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),v=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),k=s.state;k.setBlending(De),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==un&&this.type===un,G=p===un&&this.type!==un;for(let Z=0,W=E.length;Z<W;Z++){let j=E[Z],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let Q=V.getFrameExtents();if(n.multiply(Q),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Q.x),n.x=r.x*Q.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Q.y),n.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||F===!0||G===!0){let xt=this.type!==un?{minFilter:Ke,magFilter:Ke}:{};V.map!==null&&V.map.dispose(),V.map=new Ie(n.x,n.y,xt),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let ot=V.getViewportCount();for(let xt=0;xt<ot;xt++){let Lt=V.getViewport(xt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),k.viewport(o),V.updateMatrices(j,xt),i=V.getFrustum(),y(A,C,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===un&&w(V,C),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,v,R)};function w(E,A){let C=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ie(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,C,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,C,f,x,null)}function M(E,A,C,b){let v=null,R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)v=R;else if(v=C.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=v.uuid,F=A.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let Z=G[F];Z===void 0&&(Z=v.clone(),G[F]=Z,A.addEventListener("dispose",I)),v=Z}if(v.visible=A.visible,v.wireframe=A.wireframe,b===un?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=s.properties.get(v);k.light=C}return v}function y(E,A,C,b,v){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===un)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let F=t.update(E),G=E.material;if(Array.isArray(G)){let Z=F.groups;for(let W=0,j=Z.length;W<j;W++){let V=Z[W],Q=G[V.materialIndex];if(Q&&Q.visible){let ot=M(E,Q,b,v);E.onBeforeShadow(s,E,A,C,F,ot,V),s.renderBufferDirect(C,null,F,ot,E,V),E.onAfterShadow(s,E,A,C,F,ot,V)}}}else if(G.visible){let Z=M(E,G,b,v);E.onBeforeShadow(s,E,A,C,F,Z,null),s.renderBufferDirect(C,null,F,Z,E,null),E.onAfterShadow(s,E,A,C,F,Z,null)}}let k=E.children;for(let F=0,G=k.length;F<G;F++)y(k[F],A,C,b,v)}function I(E){E.target.removeEventListener("dispose",I);for(let C in c){let b=c[C],v=E.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var gx={[Ll]:Nl,[Ul]:Fl,[kl]:Ol,[Vs]:zl,[Nl]:Ll,[Fl]:Ul,[Ol]:kl,[zl]:Vs};function xx(s,t){function e(){let D=!1,nt=new ue,H=null,Y=new ue(0,0,0,0);return{setMask:function(ht){H!==ht&&!D&&(s.colorMask(ht,ht,ht,ht),H=ht)},setLocked:function(ht){D=ht},setClear:function(ht,lt,Ut,Ae,Xe){Xe===!0&&(ht*=Ae,lt*=Ae,Ut*=Ae),nt.set(ht,lt,Ut,Ae),Y.equals(nt)===!1&&(s.clearColor(ht,lt,Ut,Ae),Y.copy(nt))},reset:function(){D=!1,H=null,Y.set(-1,0,0,0)}}}function i(){let D=!1,nt=!1,H=null,Y=null,ht=null;return{setReversed:function(lt){if(nt!==lt){let Ut=t.get("EXT_clip_control");nt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let Ae=ht;ht=null,this.setClear(Ae)}nt=lt},getReversed:function(){return nt},setTest:function(lt){lt?it(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(lt){H!==lt&&!D&&(s.depthMask(lt),H=lt)},setFunc:function(lt){if(nt&&(lt=gx[lt]),Y!==lt){switch(lt){case Ll:s.depthFunc(s.NEVER);break;case Nl:s.depthFunc(s.ALWAYS);break;case Ul:s.depthFunc(s.LESS);break;case Vs:s.depthFunc(s.LEQUAL);break;case kl:s.depthFunc(s.EQUAL);break;case zl:s.depthFunc(s.GEQUAL);break;case Fl:s.depthFunc(s.GREATER);break;case Ol:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Y=lt}},setLocked:function(lt){D=lt},setClear:function(lt){ht!==lt&&(nt&&(lt=1-lt),s.clearDepth(lt),ht=lt)},reset:function(){D=!1,H=null,Y=null,ht=null,nt=!1}}}function n(){let D=!1,nt=null,H=null,Y=null,ht=null,lt=null,Ut=null,Ae=null,Xe=null;return{setTest:function(oe){D||(oe?it(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(oe){nt!==oe&&!D&&(s.stencilMask(oe),nt=oe)},setFunc:function(oe,Pi,Qi){(H!==oe||Y!==Pi||ht!==Qi)&&(s.stencilFunc(oe,Pi,Qi),H=oe,Y=Pi,ht=Qi)},setOp:function(oe,Pi,Qi){(lt!==oe||Ut!==Pi||Ae!==Qi)&&(s.stencilOp(oe,Pi,Qi),lt=oe,Ut=Pi,Ae=Qi)},setLocked:function(oe){D=oe},setClear:function(oe){Xe!==oe&&(s.clearStencil(oe),Xe=oe)},reset:function(){D=!1,nt=null,H=null,Y=null,ht=null,lt=null,Ut=null,Ae=null,Xe=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,w=null,M=null,y=null,I=null,E=null,A=new gt(0,0,0),C=0,b=!1,v=null,R=null,k=null,F=null,G=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=j>=2);let Q=null,ot={},xt=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),Zt=new ue().fromArray(xt),X=new ue().fromArray(Lt);function tt(D,nt,H,Y){let ht=new Uint8Array(4),lt=s.createTexture();s.bindTexture(D,lt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<H;Ut++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(nt+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return lt}let mt={};mt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(Vs),Ht(!1),Vt(Gh),it(s.CULL_FACE),L(De);function it(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function bt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Et(D,nt){return u[D]!==nt?(s.bindFramebuffer(D,nt),u[D]=nt,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=nt),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function Pt(D,nt){let H=f,Y=!1;if(D){H=d.get(nt),H===void 0&&(H=[],d.set(nt,H));let ht=D.textures;if(H.length!==ht.length||H[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Ut=ht.length;lt<Ut;lt++)H[lt]=s.COLOR_ATTACHMENT0+lt;H.length=ht.length,Y=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,Y=!0);Y&&s.drawBuffers(H)}function me(D){return m!==D?(s.useProgram(D),m=D,!0):!1}let Wt={[Ri]:s.FUNC_ADD,[jd]:s.FUNC_SUBTRACT,[Qd]:s.FUNC_REVERSE_SUBTRACT};Wt[tf]=s.MIN,Wt[ef]=s.MAX;let ve={[Ks]:s.ZERO,[nf]:s.ONE,[sf]:s.SRC_COLOR,[Il]:s.SRC_ALPHA,[lf]:s.SRC_ALPHA_SATURATE,[Ma]:s.DST_COLOR,[_a]:s.DST_ALPHA,[rf]:s.ONE_MINUS_SRC_COLOR,[Dl]:s.ONE_MINUS_SRC_ALPHA,[af]:s.ONE_MINUS_DST_COLOR,[of]:s.ONE_MINUS_DST_ALPHA,[cf]:s.CONSTANT_COLOR,[hf]:s.ONE_MINUS_CONSTANT_COLOR,[uf]:s.CONSTANT_ALPHA,[df]:s.ONE_MINUS_CONSTANT_ALPHA};function L(D,nt,H,Y,ht,lt,Ut,Ae,Xe,oe){if(D===De){x===!0&&(bt(s.BLEND),x=!1);return}if(x===!1&&(it(s.BLEND),x=!0),D!==$c){if(D!==g||oe!==b){if((p!==Ri||y!==Ri)&&(s.blendEquation(s.FUNC_ADD),p=Ri,y=Ri),oe)switch(D){case Pn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hs:s.blendFunc(s.ONE,s.ONE);break;case Wh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Pn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Wh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,M=null,I=null,E=null,A.set(0,0,0),C=0,g=D,b=oe}return}ht=ht||nt,lt=lt||H,Ut=Ut||Y,(nt!==p||ht!==y)&&(s.blendEquationSeparate(Wt[nt],Wt[ht]),p=nt,y=ht),(H!==w||Y!==M||lt!==I||Ut!==E)&&(s.blendFuncSeparate(ve[H],ve[Y],ve[lt],ve[Ut]),w=H,M=Y,I=lt,E=Ut),(Ae.equals(A)===!1||Xe!==C)&&(s.blendColor(Ae.r,Ae.g,Ae.b,Xe),A.copy(Ae),C=Xe),g=D,b=!1}function We(D,nt){D.side===ui?bt(s.CULL_FACE):it(s.CULL_FACE);let H=D.side===Ze;nt&&(H=!H),Ht(H),D.blending===Pn&&D.transparent===!1?L(De):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Y=D.stencilWrite;a.setTest(Y),Y&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),re(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(D){v!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),v=D)}function Vt(D){D!==Kd?(it(s.CULL_FACE),D!==R&&(D===Gh?s.cullFace(s.BACK):D===Jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),R=D}function Tt(D){D!==k&&(W&&s.lineWidth(D),k=D)}function re(D,nt,H){D?(it(s.POLYGON_OFFSET_FILL),(F!==nt||G!==H)&&(s.polygonOffset(nt,H),F=nt,G=H)):bt(s.POLYGON_OFFSET_FILL)}function St(D){D?it(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function T(D){D===void 0&&(D=s.TEXTURE0+Z-1),Q!==D&&(s.activeTexture(D),Q=D)}function _(D,nt,H){H===void 0&&(Q===null?H=s.TEXTURE0+Z-1:H=Q);let Y=ot[H];Y===void 0&&(Y={type:void 0,texture:void 0},ot[H]=Y),(Y.type!==D||Y.texture!==nt)&&(Q!==H&&(s.activeTexture(H),Q=H),s.bindTexture(D,nt||mt[D]),Y.type=D,Y.texture=nt)}function z(){let D=ot[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ot(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(D){Zt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Zt.copy(D))}function ft(D){X.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Xt(D,nt){let H=c.get(nt);H===void 0&&(H=new WeakMap,c.set(nt,H));let Y=H.get(D);Y===void 0&&(Y=s.getUniformBlockIndex(nt,D.name),H.set(D,Y))}function It(D,nt){let Y=c.get(nt).get(D);l.get(nt)!==Y&&(s.uniformBlockBinding(nt,Y,D.__bindingPointIndex),l.set(nt,Y))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,ot={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,w=null,M=null,y=null,I=null,E=null,A=new gt(0,0,0),C=0,b=!1,v=null,R=null,k=null,F=null,G=null,Zt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:bt,bindFramebuffer:Et,drawBuffers:Pt,useProgram:me,setBlending:L,setMaterial:We,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Tt,setPolygonOffset:re,setScissorTest:St,activeTexture:T,bindTexture:_,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:K,texImage2D:dt,texImage3D:At,updateUBOMapping:Xt,uniformBlockBinding:It,texStorage2D:Ot,texStorage3D:J,texSubImage2D:q,texSubImage3D:yt,compressedTexSubImage2D:st,compressedTexSubImage3D:at,scissor:Ct,viewport:ft,reset:Kt}}function Bu(s,t,e,i){let n=yx(i);switch(e){case nd:return s*t;case rd:return s*t;case od:return s*t*2;case Js:return s*t/n.components*n.byteLength;case nh:return s*t/n.components*n.byteLength;case ad:return s*t*2/n.components*n.byteLength;case sh:return s*t*2/n.components*n.byteLength;case sd:return s*t*3/n.components*n.byteLength;case _i:return s*t*4/n.components*n.byteLength;case rh:return s*t*4/n.components*n.byteLength;case Bo:case Ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(s,16)*Math.max(t,8)/4;case Gl:case Xl:return Math.max(s,8)*Math.max(t,8)/2;case $l:case Yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wo:case hc:case uc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ld:case dc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fc:case pc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yx(s){switch(s){case Oi:case td:return{byteLength:1,components:1};case Ar:case ed:case Ge:return{byteLength:2,components:1};case eh:case ih:return{byteLength:2,components:4};case os:case th:case Zi:return{byteLength:4,components:1};case id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function vx(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return f?new OffscreenCanvas(T,_):$o("canvas")}function x(T,_,z){let $=1,K=St(T);if((K.width>z||K.height>z)&&($=z/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let q=Math.floor($*K.width),yt=Math.floor($*K.height);u===void 0&&(u=m(q,yt));let st=_?m(q,yt):u;return st.width=q,st.height=yt,st.getContext("2d").drawImage(T,0,0,q,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+yt+")."),st}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(T,_,z,$,K=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=_;if(_===s.RED&&(z===s.FLOAT&&(q=s.R32F),z===s.HALF_FLOAT&&(q=s.R16F),z===s.UNSIGNED_BYTE&&(q=s.R8)),_===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.R8UI),z===s.UNSIGNED_SHORT&&(q=s.R16UI),z===s.UNSIGNED_INT&&(q=s.R32UI),z===s.BYTE&&(q=s.R8I),z===s.SHORT&&(q=s.R16I),z===s.INT&&(q=s.R32I)),_===s.RG&&(z===s.FLOAT&&(q=s.RG32F),z===s.HALF_FLOAT&&(q=s.RG16F),z===s.UNSIGNED_BYTE&&(q=s.RG8)),_===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RG8UI),z===s.UNSIGNED_SHORT&&(q=s.RG16UI),z===s.UNSIGNED_INT&&(q=s.RG32UI),z===s.BYTE&&(q=s.RG8I),z===s.SHORT&&(q=s.RG16I),z===s.INT&&(q=s.RG32I)),_===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(q=s.RGB16UI),z===s.UNSIGNED_INT&&(q=s.RGB32UI),z===s.BYTE&&(q=s.RGB8I),z===s.SHORT&&(q=s.RGB16I),z===s.INT&&(q=s.RGB32I)),_===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),z===s.UNSIGNED_INT&&(q=s.RGBA32UI),z===s.BYTE&&(q=s.RGBA8I),z===s.SHORT&&(q=s.RGBA16I),z===s.INT&&(q=s.RGBA32I)),_===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),_===s.RGBA){let yt=K?Sa:Yt.getTransfer($);z===s.FLOAT&&(q=s.RGBA32F),z===s.HALF_FLOAT&&(q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(q=yt===ne?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(T,_){let z;return T?_===null||_===os||_===Nn?z=s.DEPTH24_STENCIL8:_===Zi?z=s.DEPTH32F_STENCIL8:_===Ar&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===os||_===Nn?z=s.DEPTH_COMPONENT24:_===Zi?z=s.DEPTH_COMPONENT32F:_===Ar&&(z=s.DEPTH_COMPONENT16),z}function I(T,_){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ke&&T.minFilter!==vi?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){let _=T.target;_.removeEventListener("dispose",E),C(_),_.isVideoTexture&&h.delete(_)}function A(T){let _=T.target;_.removeEventListener("dispose",A),v(_)}function C(T){let _=i.get(T);if(_.__webglInit===void 0)return;let z=T.source,$=d.get(z);if($){let K=$[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(T),Object.keys($).length===0&&d.delete(z)}i.remove(T)}function b(T){let _=i.get(T);s.deleteTexture(_.__webglTexture);let z=T.source,$=d.get(z);delete $[_.__cacheKey],o.memory.textures--}function v(T){let _=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let K=0;K<_.__webglFramebuffer[$].length;K++)s.deleteFramebuffer(_.__webglFramebuffer[$][K]);else s.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)s.deleteFramebuffer(_.__webglFramebuffer[$]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=T.textures;for(let $=0,K=z.length;$<K;$++){let q=i.get(z[$]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(z[$])}i.remove(T)}let R=0;function k(){R=0}function F(){let T=R;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),R+=1,T}function G(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Z(T,_){let z=i.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,T,_);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+_)}function W(T,_){let z=i.get(T);if(T.version>0&&z.__version!==T.version){X(z,T,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+_)}function j(T,_){let z=i.get(T);if(T.version>0&&z.__version!==T.version){X(z,T,_);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+_)}function V(T,_){let z=i.get(T);if(T.version>0&&z.__version!==T.version){tt(z,T,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+_)}let Q={[Fi]:s.REPEAT,[rs]:s.CLAMP_TO_EDGE,[Vl]:s.MIRRORED_REPEAT},ot={[Ke]:s.NEAREST,[gf]:s.NEAREST_MIPMAP_NEAREST,[uo]:s.NEAREST_MIPMAP_LINEAR,[vi]:s.LINEAR,[Ja]:s.LINEAR_MIPMAP_NEAREST,[pn]:s.LINEAR_MIPMAP_LINEAR},xt={[_f]:s.NEVER,[Ef]:s.ALWAYS,[Mf]:s.LESS,[cd]:s.LEQUAL,[bf]:s.EQUAL,[Tf]:s.GEQUAL,[wf]:s.GREATER,[Sf]:s.NOTEQUAL};function Lt(T,_){if(_.type===Zi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===vi||_.magFilter===Ja||_.magFilter===uo||_.magFilter===pn||_.minFilter===vi||_.minFilter===Ja||_.minFilter===uo||_.minFilter===pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Q[_.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Q[_.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Q[_.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ot[_.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ot[_.minFilter]),_.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,xt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ke||_.minFilter!==uo&&_.minFilter!==pn||_.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Zt(T,_){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));let $=_.source,K=d.get($);K===void 0&&(K={},d.set($,K));let q=G(_);if(q!==T.__cacheKey){K[q]===void 0&&(K[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[q].usedTimes++;let yt=K[T.__cacheKey];yt!==void 0&&(K[T.__cacheKey].usedTimes--,yt.usedTimes===0&&b(_)),T.__cacheKey=q,T.__webglTexture=K[q].texture}return z}function X(T,_,z){let $=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=s.TEXTURE_3D);let K=Zt(T,_),q=_.source;e.bindTexture($,T.__webglTexture,s.TEXTURE0+z);let yt=i.get(q);if(q.version!==yt.__version||K===!0){e.activeTexture(s.TEXTURE0+z);let st=Yt.getPrimaries(Yt.workingColorSpace),at=_.colorSpace===Rn?null:Yt.getPrimaries(_.colorSpace),Ot=_.colorSpace===Rn||st===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let J=x(_.image,!1,n.maxTextureSize);J=re(_,J);let dt=r.convert(_.format,_.colorSpace),At=r.convert(_.type),Ct=M(_.internalFormat,dt,At,_.colorSpace,_.isVideoTexture);Lt($,_);let ft,Xt=_.mipmaps,It=_.isVideoTexture!==!0,Kt=yt.__version===void 0||K===!0,D=q.dataReady,nt=I(_,J);if(_.isDepthTexture)Ct=y(_.format===Un,_.type),Kt&&(It?e.texStorage2D(s.TEXTURE_2D,1,Ct,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,Ct,J.width,J.height,0,dt,At,null));else if(_.isDataTexture)if(Xt.length>0){It&&Kt&&e.texStorage2D(s.TEXTURE_2D,nt,Ct,Xt[0].width,Xt[0].height);for(let H=0,Y=Xt.length;H<Y;H++)ft=Xt[H],It?D&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,ft.width,ft.height,dt,At,ft.data):e.texImage2D(s.TEXTURE_2D,H,Ct,ft.width,ft.height,0,dt,At,ft.data);_.generateMipmaps=!1}else It?(Kt&&e.texStorage2D(s.TEXTURE_2D,nt,Ct,J.width,J.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,J.width,J.height,dt,At,J.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,J.width,J.height,0,dt,At,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){It&&Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,Ct,Xt[0].width,Xt[0].height,J.depth);for(let H=0,Y=Xt.length;H<Y;H++)if(ft=Xt[H],_.format!==_i)if(dt!==null)if(It){if(D)if(_.layerUpdates.size>0){let ht=Bu(ft.width,ft.height,_.format,_.type);for(let lt of _.layerUpdates){let Ut=ft.data.subarray(lt*ht/ft.data.BYTES_PER_ELEMENT,(lt+1)*ht/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,lt,ft.width,ft.height,1,dt,Ut)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ft.width,ft.height,J.depth,dt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,Ct,ft.width,ft.height,J.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ft.width,ft.height,J.depth,dt,At,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,H,Ct,ft.width,ft.height,J.depth,0,dt,At,ft.data)}else{It&&Kt&&e.texStorage2D(s.TEXTURE_2D,nt,Ct,Xt[0].width,Xt[0].height);for(let H=0,Y=Xt.length;H<Y;H++)ft=Xt[H],_.format!==_i?dt!==null?It?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,H,Ct,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?D&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,ft.width,ft.height,dt,At,ft.data):e.texImage2D(s.TEXTURE_2D,H,Ct,ft.width,ft.height,0,dt,At,ft.data)}else if(_.isDataArrayTexture)if(It){if(Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,Ct,J.width,J.height,J.depth),D)if(_.layerUpdates.size>0){let H=Bu(J.width,J.height,_.format,_.type);for(let Y of _.layerUpdates){let ht=J.data.subarray(Y*H/J.data.BYTES_PER_ELEMENT,(Y+1)*H/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,J.width,J.height,1,dt,At,ht)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,dt,At,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,J.width,J.height,J.depth,0,dt,At,J.data);else if(_.isData3DTexture)It?(Kt&&e.texStorage3D(s.TEXTURE_3D,nt,Ct,J.width,J.height,J.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,dt,At,J.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,J.width,J.height,J.depth,0,dt,At,J.data);else if(_.isFramebufferTexture){if(Kt)if(It)e.texStorage2D(s.TEXTURE_2D,nt,Ct,J.width,J.height);else{let H=J.width,Y=J.height;for(let ht=0;ht<nt;ht++)e.texImage2D(s.TEXTURE_2D,ht,Ct,H,Y,0,dt,At,null),H>>=1,Y>>=1}}else if(Xt.length>0){if(It&&Kt){let H=St(Xt[0]);e.texStorage2D(s.TEXTURE_2D,nt,Ct,H.width,H.height)}for(let H=0,Y=Xt.length;H<Y;H++)ft=Xt[H],It?D&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,dt,At,ft):e.texImage2D(s.TEXTURE_2D,H,Ct,dt,At,ft);_.generateMipmaps=!1}else if(It){if(Kt){let H=St(J);e.texStorage2D(s.TEXTURE_2D,nt,Ct,H.width,H.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,At,J)}else e.texImage2D(s.TEXTURE_2D,0,Ct,dt,At,J);g(_)&&p($),yt.__version=q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function tt(T,_,z){if(_.image.length!==6)return;let $=Zt(T,_),K=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+z);let q=i.get(K);if(K.version!==q.__version||$===!0){e.activeTexture(s.TEXTURE0+z);let yt=Yt.getPrimaries(Yt.workingColorSpace),st=_.colorSpace===Rn?null:Yt.getPrimaries(_.colorSpace),at=_.colorSpace===Rn||yt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Ot=_.isCompressedTexture||_.image[0].isCompressedTexture,J=_.image[0]&&_.image[0].isDataTexture,dt=[];for(let Y=0;Y<6;Y++)!Ot&&!J?dt[Y]=x(_.image[Y],!0,n.maxCubemapSize):dt[Y]=J?_.image[Y].image:_.image[Y],dt[Y]=re(_,dt[Y]);let At=dt[0],Ct=r.convert(_.format,_.colorSpace),ft=r.convert(_.type),Xt=M(_.internalFormat,Ct,ft,_.colorSpace),It=_.isVideoTexture!==!0,Kt=q.__version===void 0||$===!0,D=K.dataReady,nt=I(_,At);Lt(s.TEXTURE_CUBE_MAP,_);let H;if(Ot){It&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Xt,At.width,At.height);for(let Y=0;Y<6;Y++){H=dt[Y].mipmaps;for(let ht=0;ht<H.length;ht++){let lt=H[ht];_.format!==_i?Ct!==null?It?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht,0,0,lt.width,lt.height,Ct,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht,Xt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht,0,0,lt.width,lt.height,Ct,ft,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht,Xt,lt.width,lt.height,0,Ct,ft,lt.data)}}}else{if(H=_.mipmaps,It&&Kt){H.length>0&&nt++;let Y=St(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Xt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(J){It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,dt[Y].width,dt[Y].height,Ct,ft,dt[Y].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xt,dt[Y].width,dt[Y].height,0,Ct,ft,dt[Y].data);for(let ht=0;ht<H.length;ht++){let Ut=H[ht].image[Y].image;It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht+1,0,0,Ut.width,Ut.height,Ct,ft,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht+1,Xt,Ut.width,Ut.height,0,Ct,ft,Ut.data)}}else{It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ct,ft,dt[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xt,Ct,ft,dt[Y]);for(let ht=0;ht<H.length;ht++){let lt=H[ht];It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht+1,0,0,Ct,ft,lt.image[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht+1,Xt,Ct,ft,lt.image[Y])}}}g(_)&&p(s.TEXTURE_CUBE_MAP),q.__version=K.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function mt(T,_,z,$,K,q){let yt=r.convert(z.format,z.colorSpace),st=r.convert(z.type),at=M(z.internalFormat,yt,st,z.colorSpace),Ot=i.get(_),J=i.get(z);if(J.__renderTarget=_,!Ot.__hasExternalTextures){let dt=Math.max(1,_.width>>q),At=Math.max(1,_.height>>q);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,q,at,dt,At,_.depth,0,yt,st,null):e.texImage2D(K,q,at,dt,At,0,yt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Vt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,K,J.__webglTexture,0,Ht(_)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,K,J.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(T,_,z){if(s.bindRenderbuffer(s.RENDERBUFFER,T),_.depthBuffer){let $=_.depthTexture,K=$&&$.isDepthTexture?$.type:null,q=y(_.stencilBuffer,K),yt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=Ht(_);Vt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,q,_.width,_.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,q,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,q,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,T)}else{let $=_.textures;for(let K=0;K<$.length;K++){let q=$[K],yt=r.convert(q.format,q.colorSpace),st=r.convert(q.type),at=M(q.internalFormat,yt,st,q.colorSpace),Ot=Ht(_);z&&Vt(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,at,_.width,_.height):Vt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot,at,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,at,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let K=$.__webglTexture,q=Ht(_);if(_.depthTexture.format===Fs)Vt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(_.depthTexture.format===Un)Vt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Et(T){let _=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let $=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=$}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");bt(_.__webglFramebuffer,T)}else if(z){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=s.createRenderbuffer(),it(_.__webglDepthbuffer[$],T,!1);else{let K=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),it(_.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,K)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(T,_,z){let $=i.get(T);_!==void 0&&mt($.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Et(T)}function me(T){let _=T.texture,z=i.get(T),$=i.get(_);T.addEventListener("dispose",A);let K=T.textures,q=T.isWebGLCubeRenderTarget===!0,yt=K.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=_.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[st]=[];for(let at=0;at<_.mipmaps.length;at++)z.__webglFramebuffer[st][at]=s.createFramebuffer()}else z.__webglFramebuffer[st]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let st=0;st<_.mipmaps.length;st++)z.__webglFramebuffer[st]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(yt)for(let st=0,at=K.length;st<at;st++){let Ot=i.get(K[st]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&Vt(T)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let st=0;st<K.length;st++){let at=K[st];z.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[st]);let Ot=r.convert(at.format,at.colorSpace),J=r.convert(at.type),dt=M(at.internalFormat,Ot,J,at.colorSpace,T.isXRRenderTarget===!0),At=Ht(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,dt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,z.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),it(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,_);for(let st=0;st<6;st++)if(_.mipmaps&&_.mipmaps.length>0)for(let at=0;at<_.mipmaps.length;at++)mt(z.__webglFramebuffer[st][at],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else mt(z.__webglFramebuffer[st],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(_)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let st=0,at=K.length;st<at;st++){let Ot=K[st],J=i.get(Ot);e.bindTexture(s.TEXTURE_2D,J.__webglTexture),Lt(s.TEXTURE_2D,Ot),mt(z.__webglFramebuffer,T,Ot,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,0),g(Ot)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(st=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,$.__webglTexture),Lt(st,_),_.mipmaps&&_.mipmaps.length>0)for(let at=0;at<_.mipmaps.length;at++)mt(z.__webglFramebuffer[at],T,_,s.COLOR_ATTACHMENT0,st,at);else mt(z.__webglFramebuffer,T,_,s.COLOR_ATTACHMENT0,st,0);g(_)&&p(st),e.unbindTexture()}T.depthBuffer&&Et(T)}function Wt(T){let _=T.textures;for(let z=0,$=_.length;z<$;z++){let K=_[z];if(g(K)){let q=w(T),yt=i.get(K).__webglTexture;e.bindTexture(q,yt),p(q),e.unbindTexture()}}}let ve=[],L=[];function We(T){if(T.samples>0){if(Vt(T)===!1){let _=T.textures,z=T.width,$=T.height,K=s.COLOR_BUFFER_BIT,q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(T),st=_.length>1;if(st)for(let at=0;at<_.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let at=0;at<_.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[at]);let Ot=i.get(_[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ot,0)}s.blitFramebuffer(0,0,z,$,0,0,z,$,K,s.NEAREST),l===!0&&(ve.length=0,L.length=0,ve.push(s.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ve.push(q),L.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let at=0;at<_.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,yt.__webglColorRenderbuffer[at]);let Ot=i.get(_[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Ht(T){return Math.min(n.maxSamples,T.samples)}function Vt(T){let _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Tt(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function re(T,_){let z=T.colorSpace,$=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==js&&z!==Rn&&(Yt.getTransfer(z)===ne?($!==_i||K!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function St(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Pt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Vt}function _x(s,t){function e(i,n=Rn){let r,o=Yt.getTransfer(n);if(i===Oi)return s.UNSIGNED_BYTE;if(i===eh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return s.UNSIGNED_SHORT_5_5_5_1;if(i===id)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===td)return s.BYTE;if(i===ed)return s.SHORT;if(i===Ar)return s.UNSIGNED_SHORT;if(i===th)return s.INT;if(i===os)return s.UNSIGNED_INT;if(i===Zi)return s.FLOAT;if(i===Ge)return s.HALF_FLOAT;if(i===nd)return s.ALPHA;if(i===sd)return s.RGB;if(i===_i)return s.RGBA;if(i===rd)return s.LUMINANCE;if(i===od)return s.LUMINANCE_ALPHA;if(i===Fs)return s.DEPTH_COMPONENT;if(i===Un)return s.DEPTH_STENCIL;if(i===Js)return s.RED;if(i===nh)return s.RED_INTEGER;if(i===ad)return s.RG;if(i===sh)return s.RG_INTEGER;if(i===rh)return s.RGBA_INTEGER;if(i===Bo||i===Ho||i===Vo||i===Go)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===Xl||i===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Yl)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kl||i===Jl||i===jl||i===Ql||i===tc||i===ec||i===ic||i===nc||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ac)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wo||i===hc||i===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wo)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ld||i===dc||i===fc||i===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Ic=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Mi=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Mi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new di,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new de({vertexShader:bx,fragmentShader:wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends kn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=new Dc,g=e.getContextAttributes(),p=null,w=null,M=[],y=[],I=new pt,E=null,A=new Ve;A.viewport=new ue;let C=new Ve;C.viewport=new ue;let b=[A,C],v=new Ic,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=M[X];return tt===void 0&&(tt=new Er,M[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=M[X];return tt===void 0&&(tt=new Er,M[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=M[X];return tt===void 0&&(tt=new Er,M[X]=tt),tt.getHandSpace()};function F(X){let tt=y.indexOf(X.inputSource);if(tt===-1)return;let mt=M[tt];mt!==void 0&&(mt.update(X.inputSource,X.frame,c||o),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Z);for(let X=0;X<M.length;X++){let tt=y[X];tt!==null&&(y[X]=null,M[X].disconnect(tt))}R=null,k=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,w=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),n.renderState.layers===void 0){let tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ie(f.framebufferWidth,f.framebufferHeight,{format:_i,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,mt=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?Un:Fs,mt=g.stencil?Nn:os);let bt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(bt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Ie(d.textureWidth,d.textureHeight,{format:_i,type:Oi,depthTexture:new $s(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Zt.setContext(n),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(X){for(let tt=0;tt<X.removed.length;tt++){let mt=X.removed[tt],it=y.indexOf(mt);it>=0&&(y[it]=null,M[it].disconnect(mt))}for(let tt=0;tt<X.added.length;tt++){let mt=X.added[tt],it=y.indexOf(mt);if(it===-1){for(let Et=0;Et<M.length;Et++)if(Et>=y.length){y.push(mt),it=Et;break}else if(y[Et]===null){y[Et]=mt,it=Et;break}if(it===-1)break}let bt=M[it];bt&&bt.connect(mt)}}let W=new P,j=new P;function V(X,tt,mt){W.setFromMatrixPosition(tt.matrixWorld),j.setFromMatrixPosition(mt.matrixWorld);let it=W.distanceTo(j),bt=tt.projectionMatrix.elements,Et=mt.projectionMatrix.elements,Pt=bt[14]/(bt[10]-1),me=bt[14]/(bt[10]+1),Wt=(bt[9]+1)/bt[5],ve=(bt[9]-1)/bt[5],L=(bt[8]-1)/bt[0],We=(Et[8]+1)/Et[0],Ht=Pt*L,Vt=Pt*We,Tt=it/(-L+We),re=Tt*-L;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(re),X.translateZ(Tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),bt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let St=Pt+Tt,T=me+Tt,_=Ht-re,z=Vt+(it-re),$=Wt*me/T*St,K=ve*me/T*St;X.projectionMatrix.makePerspective(_,z,$,K,St,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let tt=X.near,mt=X.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),v.near=C.near=A.near=tt,v.far=C.far=A.far=mt,(R!==v.near||k!==v.far)&&(n.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,k=v.far),A.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,v.layers.mask=A.layers.mask|C.layers.mask;let it=X.parent,bt=v.cameras;Q(v,it);for(let Et=0;Et<bt.length;Et++)Q(bt[Et],it);bt.length===2?V(v,A,C):v.projectionMatrix.copy(A.projectionMatrix),ot(X,v,it)};function ot(X,tt,mt){mt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=xc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let xt=null;function Lt(X,tt){if(h=tt.getViewerPose(c||o),m=tt,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let it=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,it=!0);for(let Et=0;Et<mt.length;Et++){let Pt=mt[Et],me=null;if(f!==null)me=f.getViewport(Pt);else{let ve=u.getViewSubImage(d,Pt);me=ve.viewport,Et===0&&(t.setRenderTargetTextures(w,ve.colorTexture,d.ignoreDepthValues?void 0:ve.depthStencilTexture),t.setRenderTarget(w))}let Wt=b[Et];Wt===void 0&&(Wt=new Ve,Wt.layers.enable(Et),Wt.viewport=new ue,b[Et]=Wt),Wt.matrix.fromArray(Pt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Pt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(me.x,me.y,me.width,me.height),Et===0&&(v.matrix.copy(Wt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),it===!0&&v.cameras.push(Wt)}let bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Et=u.getDepthInformation(mt[0]);Et&&Et.isValid&&Et.texture&&x.init(t,Et,n.renderState)}}for(let mt=0;mt<M.length;mt++){let it=y[mt],bt=M[mt];it!==null&&bt!==void 0&&bt.update(it,tt,c||o)}xt&&xt(X,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}let Zt=new pd;Zt.setAnimationLoop(Lt),this.setAnimationLoop=function(X){xt=X},this.dispose=function(){}}},is=new Je,Sx=new Gt;function Tx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,fd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,w,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=t.get(p),M=w.envMap,y=w.envMapRotation;M&&(g.envMap.value=M,is.copy(y),is.x*=-1,is.y*=-1,is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),g.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(is)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ex(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let y=M.program;i.uniformBlockBinding(w,y)}function c(w,M){let y=n[w.id];y===void 0&&(m(w),y=h(w),n[w.id]=y,w.addEventListener("dispose",g));let I=M.program;i.updateUBOMapping(w,I);let E=t.render.frame;r[w.id]!==E&&(d(w),r[w.id]=E)}function h(w){let M=u();w.__bindingPointIndex=M;let y=s.createBuffer(),I=w.__size,E=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,I,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=n[w.id],y=w.uniforms,I=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,A=y.length;E<A;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,v=C.length;b<v;b++){let R=C[b];if(f(R,E,b,I)===!0){let k=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],G=0;for(let Z=0;Z<F.length;Z++){let W=F[Z],j=x(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,k+G,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(w,M,y,I){let E=w.value,A=M+"_"+y;if(I[A]===void 0)return typeof E=="number"||typeof E=="boolean"?I[A]=E:I[A]=E.clone(),!0;{let C=I[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return I[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(w){let M=w.uniforms,y=0,I=16;for(let A=0,C=M.length;A<C;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,R=b.length;v<R;v++){let k=b[v],F=Array.isArray(k.value)?k.value:[k.value];for(let G=0,Z=F.length;G<Z;G++){let W=F[G],j=x(W),V=y%I,Q=V%j.boundary,ot=V+Q;y+=Q,ot!==0&&I-ot<j.storage&&(y+=I-ot),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=j.storage}}}let E=y%I;return E>0&&(y+=I-E),w.__size=y,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function g(w){let M=w.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function p(){for(let w in n)s.deleteBuffer(n[w]);o=[],n={},r={}}return{bind:l,update:c,dispose:p}}var ea=class{constructor(t={}){let{canvas:e=Rf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=In,this.toneMappingExposure=1;let y=this,I=!1,E=0,A=0,C=null,b=-1,v=null,R=new ue,k=new ue,F=null,G=new gt(0),Z=0,W=e.width,j=e.height,V=1,Q=null,ot=null,xt=new ue(0,0,W,j),Lt=new ue(0,0,W,j),Zt=!1,X=new Pr,tt=!1,mt=!1,it=new Gt,bt=new Gt,Et=new P,Pt=new ue,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function ve(){return C===null?V:1}let L=i;function We(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),L===null){let N="webgl2";if(L=We(N,S),L===null)throw We(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ht,Vt,Tt,re,St,T,_,z,$,K,q,yt,st,at,Ot,J,dt,At,Ct,ft,Xt,It,Kt,D;function nt(){Ht=new Vg(L),Ht.init(),It=new _x(L,Ht),Vt=new kg(L,Ht,t,It),Tt=new xx(L,Ht),Vt.reverseDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),re=new Xg(L),St=new sx,T=new vx(L,Ht,Tt,St,Vt,It,re),_=new Fg(y),z=new Hg(y),$=new jf(L),Kt=new Ng(L,$),K=new Gg(L,$,re,Kt),q=new $g(L,K,$,re),Ct=new qg(L,Vt,T),J=new zg(St),yt=new nx(y,_,z,Ht,Vt,Kt,J),st=new Tx(y,St),at=new ox,Ot=new dx(Ht),At=new Lg(y,_,z,Tt,q,f,l),dt=new mx(y,q,Vt),D=new Ex(L,re,Vt,Tt),ft=new Ug(L,Ht,re),Xt=new Wg(L,Ht,re),re.programs=yt.programs,y.capabilities=Vt,y.extensions=Ht,y.properties=St,y.renderLists=at,y.shadowMap=dt,y.state=Tt,y.info=re}nt();let H=new Lc(y,L);this.xr=H,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=Ht.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ht.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(W,j,!1))},this.getSize=function(S){return S.set(W,j)},this.setSize=function(S,N,O=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,j=N,e.width=Math.floor(S*V),e.height=Math.floor(N*V),O===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(W*V,j*V).floor()},this.setDrawingBufferSize=function(S,N,O){W=S,j=N,V=O,e.width=Math.floor(S*O),e.height=Math.floor(N*O),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(xt)},this.setViewport=function(S,N,O,B){S.isVector4?xt.set(S.x,S.y,S.z,S.w):xt.set(S,N,O,B),Tt.viewport(R.copy(xt).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Lt)},this.setScissor=function(S,N,O,B){S.isVector4?Lt.set(S.x,S.y,S.z,S.w):Lt.set(S,N,O,B),Tt.scissor(k.copy(Lt).multiplyScalar(V).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(S){Tt.setScissorTest(Zt=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(S=!0,N=!0,O=!0){let B=0;if(S){let U=!1;if(C!==null){let et=C.texture.format;U=et===rh||et===sh||et===nh}if(U){let et=C.texture.type,ct=et===Oi||et===os||et===Ar||et===Nn||et===eh||et===ih,vt=At.getClearColor(),_t=At.getClearAlpha(),Nt=vt.r,kt=vt.g,Mt=vt.b;ct?(m[0]=Nt,m[1]=kt,m[2]=Mt,m[3]=_t,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Nt,x[1]=kt,x[2]=Mt,x[3]=_t,L.clearBufferiv(L.COLOR,0,x))}else B|=L.COLOR_BUFFER_BIT}N&&(B|=L.DEPTH_BUFFER_BIT),O&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),at.dispose(),Ot.dispose(),St.dispose(),_.dispose(),z.dispose(),q.dispose(),Kt.dispose(),D.dispose(),yt.dispose(),H.dispose(),H.removeEventListener("sessionstart",gh),H.removeEventListener("sessionend",xh),Wn.stop()};function Y(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=re.autoReset,N=dt.enabled,O=dt.autoUpdate,B=dt.needsUpdate,U=dt.type;nt(),re.autoReset=S,dt.enabled=N,dt.autoUpdate=O,dt.needsUpdate=B,dt.type=U}function lt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ut(S){let N=S.target;N.removeEventListener("dispose",Ut),Ae(N)}function Ae(S){Xe(S),St.remove(S)}function Xe(S){let N=St.get(S).programs;N!==void 0&&(N.forEach(function(O){yt.releaseProgram(O)}),S.isShaderMaterial&&yt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,O,B,U,et){N===null&&(N=me);let ct=U.isMesh&&U.matrixWorld.determinant()<0,vt=zd(S,N,O,B,U);Tt.setMaterial(B,ct);let _t=O.index,Nt=1;if(B.wireframe===!0){if(_t=K.getWireframeAttribute(O),_t===void 0)return;Nt=2}let kt=O.drawRange,Mt=O.attributes.position,Jt=kt.start*Nt,ge=(kt.start+kt.count)*Nt;et!==null&&(Jt=Math.max(Jt,et.start*Nt),ge=Math.min(ge,(et.start+et.count)*Nt)),_t!==null?(Jt=Math.max(Jt,0),ge=Math.min(ge,_t.count)):Mt!=null&&(Jt=Math.max(Jt,0),ge=Math.min(ge,Mt.count));let _e=ge-Jt;if(_e<0||_e===1/0)return;Kt.setup(U,B,vt,O,_t);let ai,ee=ft;if(_t!==null&&(ai=$.get(_t),ee=Xt,ee.setIndex(ai)),U.isMesh)B.wireframe===!0?(Tt.setLineWidth(B.wireframeLinewidth*ve()),ee.setMode(L.LINES)):ee.setMode(L.TRIANGLES);else if(U.isLine){let wt=B.linewidth;wt===void 0&&(wt=1),Tt.setLineWidth(wt*ve()),U.isLineSegments?ee.setMode(L.LINES):U.isLineLoop?ee.setMode(L.LINE_LOOP):ee.setMode(L.LINE_STRIP)}else U.isPoints?ee.setMode(L.POINTS):U.isSprite&&ee.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ee.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ee.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let wt=U._multiDrawStarts,tn=U._multiDrawCounts,ie=U._multiDrawCount,Ii=_t?$.get(_t).bytesPerElement:1,cs=St.get(B).currentProgram.getUniforms();for(let mi=0;mi<ie;mi++)cs.setValue(L,"_gl_DrawID",mi),ee.render(wt[mi]/Ii,tn[mi])}else if(U.isInstancedMesh)ee.renderInstances(Jt,_e,U.count);else if(O.isInstancedBufferGeometry){let wt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,tn=Math.min(O.instanceCount,wt);ee.renderInstances(Jt,_e,tn)}else ee.render(Jt,_e)};function oe(S,N,O){S.transparent===!0&&S.side===ui&&S.forceSinglePass===!1?(S.side=Ze,S.needsUpdate=!0,Qr(S,N,O),S.side=Ln,S.needsUpdate=!0,Qr(S,N,O),S.side=ui):Qr(S,N,O)}this.compile=function(S,N,O=null){O===null&&(O=S),p=Ot.get(O),p.init(N),M.push(p),O.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),S!==O&&S.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let B=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let et=U.material;if(et)if(Array.isArray(et))for(let ct=0;ct<et.length;ct++){let vt=et[ct];oe(vt,O,U),B.add(vt)}else oe(et,O,U),B.add(et)}),M.pop(),p=null,B},this.compileAsync=function(S,N,O=null){let B=this.compile(S,N,O);return new Promise(U=>{function et(){if(B.forEach(function(ct){St.get(ct).currentProgram.isReady()&&B.delete(ct)}),B.size===0){U(S);return}setTimeout(et,10)}Ht.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Pi=null;function Qi(S){Pi&&Pi(S)}function gh(){Wn.stop()}function xh(){Wn.start()}let Wn=new pd;Wn.setAnimationLoop(Qi),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(S){Pi=S,H.setAnimationLoop(S),S===null?Wn.stop():Wn.start()},H.addEventListener("sessionstart",gh),H.addEventListener("sessionend",xh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(N),N=H.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,N,C),p=Ot.get(S,M.length),p.init(N),M.push(p),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(bt),mt=this.localClippingEnabled,tt=J.init(this.clippingPlanes,mt),g=at.get(S,w.length),g.init(),w.push(g),H.enabled===!0&&H.isPresenting===!0){let et=y.xr.getDepthSensingMesh();et!==null&&Ba(et,N,-1/0,y.sortObjects)}Ba(S,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,ot),Wt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Wt&&At.addToRenderList(g,S),this.info.render.frame++,tt===!0&&J.beginShadows();let O=p.state.shadowsArray;dt.render(O,S,N),tt===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=g.opaque,U=g.transmissive;if(p.setupLights(),N.isArrayCamera){let et=N.cameras;if(U.length>0)for(let ct=0,vt=et.length;ct<vt;ct++){let _t=et[ct];vh(B,U,S,_t)}Wt&&At.render(S);for(let ct=0,vt=et.length;ct<vt;ct++){let _t=et[ct];yh(g,S,_t,_t.viewport)}}else U.length>0&&vh(B,U,S,N),Wt&&At.render(S),yh(g,S,N);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(y,S,N),Kt.resetDefaultState(),b=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],tt===!0&&J.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Ba(S,N,O,B){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){B&&Pt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(bt);let ct=q.update(S),vt=S.material;vt.visible&&g.push(S,ct,vt,O,Pt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){let ct=q.update(S),vt=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pt.copy(S.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Pt.copy(ct.boundingSphere.center)),Pt.applyMatrix4(S.matrixWorld).applyMatrix4(bt)),Array.isArray(vt)){let _t=ct.groups;for(let Nt=0,kt=_t.length;Nt<kt;Nt++){let Mt=_t[Nt],Jt=vt[Mt.materialIndex];Jt&&Jt.visible&&g.push(S,ct,Jt,O,Pt.z,Mt)}}else vt.visible&&g.push(S,ct,vt,O,Pt.z,null)}}let et=S.children;for(let ct=0,vt=et.length;ct<vt;ct++)Ba(et[ct],N,O,B)}function yh(S,N,O,B){let U=S.opaque,et=S.transmissive,ct=S.transparent;p.setupLightsView(O),tt===!0&&J.setGlobalState(y.clippingPlanes,O),B&&Tt.viewport(R.copy(B)),U.length>0&&jr(U,N,O),et.length>0&&jr(et,N,O),ct.length>0&&jr(ct,N,O),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function vh(S,N,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new Ie(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Ge:Oi,minFilter:pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let et=p.state.transmissionRenderTarget[B.id],ct=B.viewport||R;et.setSize(ct.z,ct.w);let vt=y.getRenderTarget();y.setRenderTarget(et),y.getClearColor(G),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),Wt&&At.render(O);let _t=y.toneMapping;y.toneMapping=In;let Nt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),tt===!0&&J.setGlobalState(y.clippingPlanes,B),jr(S,O,B),T.updateMultisampleRenderTarget(et),T.updateRenderTargetMipmap(et),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Mt=0,Jt=N.length;Mt<Jt;Mt++){let ge=N[Mt],_e=ge.object,ai=ge.geometry,ee=ge.material,wt=ge.group;if(ee.side===ui&&_e.layers.test(B.layers)){let tn=ee.side;ee.side=Ze,ee.needsUpdate=!0,_h(_e,O,B,ai,ee,wt),ee.side=tn,ee.needsUpdate=!0,kt=!0}}kt===!0&&(T.updateMultisampleRenderTarget(et),T.updateRenderTargetMipmap(et))}y.setRenderTarget(vt),y.setClearColor(G,Z),Nt!==void 0&&(B.viewport=Nt),y.toneMapping=_t}function jr(S,N,O){let B=N.isScene===!0?N.overrideMaterial:null;for(let U=0,et=S.length;U<et;U++){let ct=S[U],vt=ct.object,_t=ct.geometry,Nt=B===null?ct.material:B,kt=ct.group;vt.layers.test(O.layers)&&_h(vt,N,O,_t,Nt,kt)}}function _h(S,N,O,B,U,et){S.onBeforeRender(y,N,O,B,U,et),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(y,N,O,B,S,et),U.transparent===!0&&U.side===ui&&U.forceSinglePass===!1?(U.side=Ze,U.needsUpdate=!0,y.renderBufferDirect(O,N,B,U,S,et),U.side=Ln,U.needsUpdate=!0,y.renderBufferDirect(O,N,B,U,S,et),U.side=ui):y.renderBufferDirect(O,N,B,U,S,et),S.onAfterRender(y,N,O,B,U,et)}function Qr(S,N,O){N.isScene!==!0&&(N=me);let B=St.get(S),U=p.state.lights,et=p.state.shadowsArray,ct=U.state.version,vt=yt.getParameters(S,U.state,et,N,O),_t=yt.getProgramCacheKey(vt),Nt=B.programs;B.environment=S.isMeshStandardMaterial?N.environment:null,B.fog=N.fog,B.envMap=(S.isMeshStandardMaterial?z:_).get(S.envMap||B.environment),B.envMapRotation=B.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",Ut),Nt=new Map,B.programs=Nt);let kt=Nt.get(_t);if(kt!==void 0){if(B.currentProgram===kt&&B.lightsStateVersion===ct)return bh(S,vt),kt}else vt.uniforms=yt.getUniforms(S),S.onBeforeCompile(vt,y),kt=yt.acquireProgram(vt,_t),Nt.set(_t,kt),B.uniforms=vt.uniforms;let Mt=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Mt.clippingPlanes=J.uniform),bh(S,vt),B.needsLights=Od(S),B.lightsStateVersion=ct,B.needsLights&&(Mt.ambientLightColor.value=U.state.ambient,Mt.lightProbe.value=U.state.probe,Mt.directionalLights.value=U.state.directional,Mt.directionalLightShadows.value=U.state.directionalShadow,Mt.spotLights.value=U.state.spot,Mt.spotLightShadows.value=U.state.spotShadow,Mt.rectAreaLights.value=U.state.rectArea,Mt.ltc_1.value=U.state.rectAreaLTC1,Mt.ltc_2.value=U.state.rectAreaLTC2,Mt.pointLights.value=U.state.point,Mt.pointLightShadows.value=U.state.pointShadow,Mt.hemisphereLights.value=U.state.hemi,Mt.directionalShadowMap.value=U.state.directionalShadowMap,Mt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Mt.spotShadowMap.value=U.state.spotShadowMap,Mt.spotLightMatrix.value=U.state.spotLightMatrix,Mt.spotLightMap.value=U.state.spotLightMap,Mt.pointShadowMap.value=U.state.pointShadowMap,Mt.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=kt,B.uniformsList=null,kt}function Mh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Bs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function bh(S,N){let O=St.get(S);O.outputColorSpace=N.outputColorSpace,O.batching=N.batching,O.batchingColor=N.batchingColor,O.instancing=N.instancing,O.instancingColor=N.instancingColor,O.instancingMorph=N.instancingMorph,O.skinning=N.skinning,O.morphTargets=N.morphTargets,O.morphNormals=N.morphNormals,O.morphColors=N.morphColors,O.morphTargetsCount=N.morphTargetsCount,O.numClippingPlanes=N.numClippingPlanes,O.numIntersection=N.numClipIntersection,O.vertexAlphas=N.vertexAlphas,O.vertexTangents=N.vertexTangents,O.toneMapping=N.toneMapping}function zd(S,N,O,B,U){N.isScene!==!0&&(N=me),T.resetTextureUnits();let et=N.fog,ct=B.isMeshStandardMaterial?N.environment:null,vt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:js,_t=(B.isMeshStandardMaterial?z:_).get(B.envMap||ct),Nt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,kt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Mt=!!O.morphAttributes.position,Jt=!!O.morphAttributes.normal,ge=!!O.morphAttributes.color,_e=In;B.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_e=y.toneMapping);let ai=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ee=ai!==void 0?ai.length:0,wt=St.get(B),tn=p.state.lights;if(tt===!0&&(mt===!0||S!==v)){let Si=S===v&&B.id===b;J.setState(B,S,Si)}let ie=!1;B.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==tn.state.version||wt.outputColorSpace!==vt||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==_t||B.fog===!0&&wt.fog!==et||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==kt||wt.morphTargets!==Mt||wt.morphNormals!==Jt||wt.morphColors!==ge||wt.toneMapping!==_e||wt.morphTargetsCount!==ee)&&(ie=!0):(ie=!0,wt.__version=B.version);let Ii=wt.currentProgram;ie===!0&&(Ii=Qr(B,N,U));let cs=!1,mi=!1,nr=!1,Me=Ii.getUniforms(),Gi=wt.uniforms;if(Tt.useProgram(Ii.program)&&(cs=!0,mi=!0,nr=!0),B.id!==b&&(b=B.id,mi=!0),cs||v!==S){Tt.buffers.depth.getReversed()?(it.copy(S.projectionMatrix),Pf(it),If(it),Me.setValue(L,"projectionMatrix",it)):Me.setValue(L,"projectionMatrix",S.projectionMatrix),Me.setValue(L,"viewMatrix",S.matrixWorldInverse);let yn=Me.map.cameraPosition;yn!==void 0&&yn.setValue(L,Et.setFromMatrixPosition(S.matrixWorld)),Vt.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Me.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,mi=!0,nr=!0)}if(U.isSkinnedMesh){Me.setOptional(L,U,"bindMatrix"),Me.setOptional(L,U,"bindMatrixInverse");let Si=U.skeleton;Si&&(Si.boneTexture===null&&Si.computeBoneTexture(),Me.setValue(L,"boneTexture",Si.boneTexture,T))}U.isBatchedMesh&&(Me.setOptional(L,U,"batchingTexture"),Me.setValue(L,"batchingTexture",U._matricesTexture,T),Me.setOptional(L,U,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",U._indirectTexture,T),Me.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",U._colorsTexture,T));let sr=O.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&Ct.update(U,O,Ii),(mi||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,Me.setValue(L,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Gi.envMap.value=_t,Gi.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&N.environment!==null&&(Gi.envMapIntensity.value=N.environmentIntensity),mi&&(Me.setValue(L,"toneMappingExposure",y.toneMappingExposure),wt.needsLights&&Fd(Gi,nr),et&&B.fog===!0&&st.refreshFogUniforms(Gi,et),st.refreshMaterialUniforms(Gi,B,V,j,p.state.transmissionRenderTarget[S.id]),Bs.upload(L,Mh(wt),Gi,T)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Bs.upload(L,Mh(wt),Gi,T),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Me.setValue(L,"center",U.center),Me.setValue(L,"modelViewMatrix",U.modelViewMatrix),Me.setValue(L,"normalMatrix",U.normalMatrix),Me.setValue(L,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Si=B.uniformsGroups;for(let yn=0,vn=Si.length;yn<vn;yn++){let wh=Si[yn];D.update(wh,Ii),D.bind(wh,Ii)}}return Ii}function Fd(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Od(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,N,O){St.get(S.texture).__webglTexture=N,St.get(S.depthTexture).__webglTexture=O;let B=St.get(S);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let O=St.get(S);O.__webglFramebuffer=N,O.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,O=0){C=S,E=N,A=O;let B=!0,U=null,et=!1,ct=!1;if(S){let _t=St.get(S);if(_t.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(L.FRAMEBUFFER,null),B=!1;else if(_t.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(_t.__hasExternalTextures)T.rebindTextures(S,St.get(S.texture).__webglTexture,St.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Mt=S.depthTexture;if(_t.__boundDepthTexture!==Mt){if(Mt!==null&&St.has(Mt)&&(S.width!==Mt.image.width||S.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ct=!0);let kt=St.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?U=kt[N][O]:U=kt[N],et=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?U=St.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?U=kt[O]:U=kt,R.copy(S.viewport),k.copy(S.scissor),F=S.scissorTest}else R.copy(xt).multiplyScalar(V).floor(),k.copy(Lt).multiplyScalar(V).floor(),F=Zt;if(Tt.bindFramebuffer(L.FRAMEBUFFER,U)&&B&&Tt.drawBuffers(S,U),Tt.viewport(R),Tt.scissor(k),Tt.setScissorTest(F),et){let _t=St.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,O)}else if(ct){let _t=St.get(S.texture),Nt=N||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.__webglTexture,O||0,Nt)}b=-1},this.readRenderTargetPixels=function(S,N,O,B,U,et,ct){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ct!==void 0&&(vt=vt[ct]),vt){Tt.bindFramebuffer(L.FRAMEBUFFER,vt);try{let _t=S.texture,Nt=_t.format,kt=_t.type;if(!Vt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-B&&O>=0&&O<=S.height-U&&L.readPixels(N,O,B,U,It.convert(Nt),It.convert(kt),et)}finally{let _t=C!==null?St.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(L.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(S,N,O,B,U,et,ct){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=St.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ct!==void 0&&(vt=vt[ct]),vt){let _t=S.texture,Nt=_t.format,kt=_t.type;if(!Vt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-B&&O>=0&&O<=S.height-U){Tt.bindFramebuffer(L.FRAMEBUFFER,vt);let Mt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),L.readPixels(N,O,B,U,It.convert(Nt),It.convert(kt),0);let Jt=C!==null?St.get(C).__webglFramebuffer:null;Tt.bindFramebuffer(L.FRAMEBUFFER,Jt);let ge=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cf(L,ge,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(Mt),L.deleteSync(ge),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,O=0){S.isTexture!==!0&&(Sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let B=Math.pow(2,-O),U=Math.floor(S.image.width*B),et=Math.floor(S.image.height*B),ct=N!==null?N.x:0,vt=N!==null?N.y:0;T.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,O,0,0,ct,vt,U,et),Tt.unbindTexture()},this.copyTextureToTexture=function(S,N,O=null,B=null,U=0){S.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,S=arguments[1],N=arguments[2],U=arguments[3]||0,O=null);let et,ct,vt,_t,Nt,kt,Mt,Jt,ge,_e=S.isCompressedTexture?S.mipmaps[U]:S.image;O!==null?(et=O.max.x-O.min.x,ct=O.max.y-O.min.y,vt=O.isBox3?O.max.z-O.min.z:1,_t=O.min.x,Nt=O.min.y,kt=O.isBox3?O.min.z:0):(et=_e.width,ct=_e.height,vt=_e.depth||1,_t=0,Nt=0,kt=0),B!==null?(Mt=B.x,Jt=B.y,ge=B.z):(Mt=0,Jt=0,ge=0);let ai=It.convert(N.format),ee=It.convert(N.type),wt;N.isData3DTexture?(T.setTexture3D(N,0),wt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),wt=L.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let tn=L.getParameter(L.UNPACK_ROW_LENGTH),ie=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ii=L.getParameter(L.UNPACK_SKIP_PIXELS),cs=L.getParameter(L.UNPACK_SKIP_ROWS),mi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_e.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_e.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_t),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,kt);let nr=S.isDataArrayTexture||S.isData3DTexture,Me=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Gi=St.get(S),sr=St.get(N),Si=St.get(Gi.__renderTarget),yn=St.get(sr.__renderTarget);Tt.bindFramebuffer(L.READ_FRAMEBUFFER,Si.__webglFramebuffer),Tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let vn=0;vn<vt;vn++)nr&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(S).__webglTexture,U,kt+vn),S.isDepthTexture?(Me&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(N).__webglTexture,U,ge+vn),L.blitFramebuffer(_t,Nt,et,ct,Mt,Jt,et,ct,L.DEPTH_BUFFER_BIT,L.NEAREST)):Me?L.copyTexSubImage3D(wt,U,Mt,Jt,ge+vn,_t,Nt,et,ct):L.copyTexSubImage2D(wt,U,Mt,Jt,ge+vn,_t,Nt,et,ct);Tt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Me?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(wt,U,Mt,Jt,ge,et,ct,vt,ai,ee,_e.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(wt,U,Mt,Jt,ge,et,ct,vt,ai,_e.data):L.texSubImage3D(wt,U,Mt,Jt,ge,et,ct,vt,ai,ee,_e):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,U,Mt,Jt,et,ct,ai,ee,_e.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,U,Mt,Jt,_e.width,_e.height,ai,_e.data):L.texSubImage2D(L.TEXTURE_2D,U,Mt,Jt,et,ct,ai,ee,_e);L.pixelStorei(L.UNPACK_ROW_LENGTH,tn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ie),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ii),L.pixelStorei(L.UNPACK_SKIP_ROWS,cs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,mi),U===0&&N.generateMipmaps&&L.generateMipmap(wt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,O=null,B=null,U=0){return S.isTexture!==!0&&(Sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,S=arguments[2],N=arguments[3],U=arguments[4]||0),Sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,O,B,U)},this.initRenderTarget=function(S){St.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Tt.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,Tt.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var ia=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ii=new P,Dr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Yi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),n=he(n,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Lr=class extends Hi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ds,xr=new P,Ls=new P,Ns=new P,Us=new pt,yr=new pt,vd=new Gt,Lo=new P,vr=new P,No=new P,Hu=new pt,Al=new pt,Vu=new pt,sa=class extends ye{constructor(t=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new na(e,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new Dr(i,3,0,!1)),Ds.setAttribute("uv",new Dr(i,2,3,!1))}this.geometry=Ds,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ls.setFromMatrixScale(this.matrixWorld),vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ls.multiplyScalar(-Ns.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;Uo(Lo.set(-.5,-.5,0),Ns,o,Ls,n,r),Uo(vr.set(.5,-.5,0),Ns,o,Ls,n,r),Uo(No.set(.5,.5,0),Ns,o,Ls,n,r),Hu.set(0,0),Al.set(1,0),Vu.set(1,1);let a=t.ray.intersectTriangle(Lo,vr,No,!1,xr);if(a===null&&(Uo(vr.set(-.5,.5,0),Ns,o,Ls,n,r),Al.set(0,1),a=t.ray.intersectTriangle(Lo,No,vr,!1,xr),a===null))return;let l=t.ray.origin.distanceTo(xr);l<t.near||l>t.far||e.push({distance:l,point:xr.clone(),uv:Cn.getInterpolation(xr,Lo,vr,No,Hu,Al,Vu,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Uo(s,t,e,i,n,r){Us.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(yr.x=r*Us.x-n*Us.y,yr.y=n*Us.x+r*Us.y):yr.copy(Us),s.copy(t),s.x+=yr.x,s.y+=yr.y,s.applyMatrix4(vd)}var Ki=class extends di{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Ke,h=Ke,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends Re{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new Gt,Gu=new Gt,ko=[],Wu=new Bi,Ax=new Gt,_r=new ce,Mr=new zn,Ci=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ax)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),Wu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),Mr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ks),Gu.multiplyMatrices(i,ks),_r.matrixWorld=Gu,_r.raycast(t,ko);for(let o=0,a=ko.length;o<a;o++){let l=ko[o];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(n*this.count),n,this.count,Js,Zi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ur=class extends Hi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ra=new P,oa=new P,Xu=new Gt,br=new Rr,zo=new zn,Rl=new P,qu=new P,aa=class extends ye{constructor(t=new fe,e=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)ra.fromBufferAttribute(e,n-1),oa.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=ra.distanceTo(oa);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(n),zo.radius+=r,t.ray.intersectsSphere(zo)===!1)return;Xu.copy(n).invert(),br.copy(t.ray).applyMatrix4(Xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),w=h.getX(x+1),M=Fo(this,t,br,l,p,w);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Fo(this,t,br,l,x,g);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=Fo(this,t,br,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Fo(this,t,br,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fo(s,t,e,i,n,r){let o=s.geometry.attributes.position;if(ra.fromBufferAttribute(o,n),oa.fromBufferAttribute(o,r),e.distanceSqToSegment(ra,oa,Rl,qu)>i)return;Rl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Rl);if(!(l<t.near||l>t.far))return{distance:l,point:qu.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}var la=class extends di{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ca=class s extends fe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pe=class s extends fe{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;w(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function w(){let y=new P,I=new P,E=0,A=(e-t)/i;for(let C=0;C<=r;C++){let b=[],v=C/r,R=v*(e-t)+t;for(let k=0;k<=n;k++){let F=k/n,G=F*l+a,Z=Math.sin(G),W=Math.cos(G);I.x=R*Z,I.y=-v*i+g,I.z=R*W,u.push(I.x,I.y,I.z),y.set(Z,A,W).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-v),b.push(m++)}x.push(b)}for(let C=0;C<n;C++)for(let b=0;b<r;b++){let v=x[b][C],R=x[b+1][C],k=x[b+1][C+1],F=x[b][C+1];(t>0||b!==0)&&(h.push(v,R,F),E+=3),(e>0||b!==r-1)&&(h.push(R,k,F),E+=3)}c.addGroup(p,E,0),p+=E}function M(y){let I=m,E=new pt,A=new P,C=0,b=y===!0?t:e,v=y===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),m++;let R=m;for(let k=0;k<=n;k++){let G=k/n*l+a,Z=Math.cos(G),W=Math.sin(G);A.x=b*W,A.y=g*v,A.z=b*Z,u.push(A.x,A.y,A.z),d.push(0,v,0),E.x=Z*.5+.5,E.y=W*.5*v+.5,f.push(E.x,E.y),m++}for(let k=0;k<n;k++){let F=I+k,G=R+k;y===!0?h.push(G,G+1,F):h.push(G+1,G,F),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},je=class s extends pe{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kr=class s extends fe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let M=new P,y=new P,I=new P;for(let E=0;E<e.length;E+=3)f(e[E+0],M),f(e[E+1],y),f(e[E+2],I),l(M,y,I,w)}function l(w,M,y,I){let E=I+1,A=[];for(let C=0;C<=E;C++){A[C]=[];let b=w.clone().lerp(y,C/E),v=M.clone().lerp(y,C/E),R=E-C;for(let k=0;k<=R;k++)k===0&&C===E?A[C][k]=b:A[C][k]=b.clone().lerp(v,k/R)}for(let C=0;C<E;C++)for(let b=0;b<2*(E-C)-1;b++){let v=Math.floor(b/2);b%2===0?(d(A[C][v+1]),d(A[C+1][v]),d(A[C][v])):(d(A[C][v+1]),d(A[C+1][v+1]),d(A[C+1][v]))}}function c(w){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(w),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let w=new P;for(let M=0;M<r.length;M+=3){w.x=r[M+0],w.y=r[M+1],w.z=r[M+2];let y=g(w)/2/Math.PI+.5,I=p(w)/Math.PI+.5;o.push(y,1-I)}m(),u()}function u(){for(let w=0;w<o.length;w+=6){let M=o[w+0],y=o[w+2],I=o[w+4],E=Math.max(M,y,I),A=Math.min(M,y,I);E>.9&&A<.1&&(M<.2&&(o[w+0]+=1),y<.2&&(o[w+2]+=1),I<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,M){let y=w*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){let w=new P,M=new P,y=new P,I=new P,E=new pt,A=new pt,C=new pt;for(let b=0,v=0;b<r.length;b+=9,v+=6){w.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),E.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),C.set(o[v+4],o[v+5]),I.copy(w).add(M).add(y).divideScalar(3);let R=g(I);x(E,v+0,w,R),x(A,v+2,M,R),x(C,v+4,y,R)}}function x(w,M,y,I){I<0&&w.x===1&&(o[M]=w.x-1),y.x===0&&y.z===0&&(o[M]=I/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Fn=class s extends kr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var On=class s extends kr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ys=class s extends kr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ha=class s extends fe{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new P,m=new pt;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<n;x++){let g=x*(i+1);for(let p=0;p<i;p++){let w=p+g,M=w,y=w+i+1,I=w+i+2,E=w+1;a.push(M,y,E),a.push(y,I,E)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fe=class s extends fe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let w=[],M=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let E=I/e;u.x=-t*Math.cos(n+E*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(n+E*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+y,1-M),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){let M=h[p][w+1],y=h[p][w],I=h[p+1][w],E=h[p+1][w+1];(p!==0||o>0)&&f.push(M,y,E),(p!==i-1||l<Math.PI)&&f.push(y,I,E)}this.setIndex(f),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zr=class s extends fe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){let x=m/n*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){let x=(n+1)*f+m-1,g=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,w=(n+1)*f+m;o.push(x,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ua=class extends de{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},xn=class extends Hi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var da=class extends Hi{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Bn=class extends Hi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Oo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Rx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Zs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends Zs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=t,a=2*e-i;break;case Yh:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,l=2*i-e;break;case Yh:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,w=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+w*o[c+I]+M*o[l+I]+y*o[u+I];return r}},Uc=class extends Zs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},kc=class extends Zs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Vi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oo(e,this.TimeBufferType),this.values=Oo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Oo(t.times,Array),values:Oo(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xo:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Rx(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Vi.prototype.TimeBufferType=Float32Array;Vi.prototype.ValueBufferType=Float32Array;Vi.prototype.DefaultInterpolation=mc;var as=class extends Vi{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Xo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Vi{};zc.prototype.ValueTypeName="color";var Fc=class extends Vi{};Fc.prototype.ValueTypeName="number";var Oc=class extends Zs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends Vi{InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Vi{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Xo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Vi{};Bc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Cx=new Hc,Vc=class{constructor(t){this.manager=t!==void 0?t:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Or=class extends Fr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cl=new Gt,$u=new P,Yu=new P,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$u.setFromMatrixPosition(t.matrixWorld),e.position.copy($u),Yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yu),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zu=new Gt,wr=new P,Pl=new P,Gc=class extends pa{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),wr.setFromMatrixPosition(t.matrixWorld),i.position.copy(wr),Pl.copy(i.position),Pl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Pl),i.updateMatrixWorld(),n.makeTranslation(-wr.x,-wr.y,-wr.z),Zu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zu)}},ma=class extends Fr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wc=class extends pa{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ga=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ku(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ku();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Ku(){return performance.now()}var ah="\\[\\]\\.:\\/",Px=new RegExp("["+ah+"]","g"),lh="[^"+ah+"]",Ix="[^"+ah.replace("\\.","")+"]",Dx=/((?:WC+[\/:])*)/.source.replace("WC",lh),Lx=/(WCOD+)?/.source.replace("WCOD",Ix),Nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),kx=new RegExp("^"+Dx+Lx+Nx+Ux+"$"),zx=["material","materials","bones","map"],Xc=class{constructor(t,e,i){let n=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Px,"")}static parseTrackName(t){let e=kx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);zx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Xc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var Ju=new Gt,xa=class{constructor(t,e,i=0,n=1/0){this.ray=new Rr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ju),this}intersectObject(t,e=!0,i=[]){return qc(t,this,i,e),i.sort(ju),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)qc(t[n],this,i,e);return i.sort(ju),i}};function ju(s,t){return s.distance-t.distance}function qc(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)qc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function ch(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new fe,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Md(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Md(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Md(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var Hn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Fx=new qs(-1,1,1,-1,0,1),hh=class extends fe{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}},Ox=new hh,Ji=class{constructor(t){this._mesh=new ce(Ox,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ea=class extends oi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pi.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ji(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Vr=class extends oi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Aa=class extends oi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ra=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new pt);this._width=i.width,this._height=i.height,e=new Ie(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ge}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ea(Hn),this.copyPass.material.blending=De,this.clock=new ga}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Vr!==void 0&&(o instanceof Vr?i=!0:o instanceof Aa&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ca=class extends oi{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var Gr={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new pt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Gt},cameraProjectionMatrixInverse:{value:new Gt},cameraWorldMatrix:{value:new Gt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new P(-1,-1,-1)},sceneBoxMax:{value:new P(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Wr={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Pa={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function bd(s=5){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=Bx(t),i=e.length,n=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new P(Math.cos(l),Math.sin(l),0).normalize();n[o*4]=(c.x*.5+.5)*255,n[o*4+1]=(c.y*.5+.5)*255,n[o*4+2]=127,n[o*4+3]=255}let r=new Ki(n,t,t);return r.wrapS=Fi,r.wrapT=Fi,r.needsUpdate=!0,r}function Bx(s){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,i=Array(e).fill(0),n=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(n===-1&&r===t?(r=t-2,n=0):(r===t&&(r=0),n<0&&(n=t-1)),i[n*t+r]!==0){r-=2,n++;continue}else i[n*t+r]=o++;r++,n--}return i}var Xr={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:uh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new pt},cameraProjectionMatrixInverse:{value:new Gt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function uh(s,t,e){let i=Hx(s,t,e),n="vec3[SAMPLES](";for(let r=0;r<s;r++){let o=i[r];n+=`vec3(${o.x}, ${o.y}, ${o.z})${r<s-1?",":")"}`}return n}function Hx(s,t,e){let i=[];for(let n=0;n<s;n++){let r=2*Math.PI*t*n/s,o=Math.pow(n/(s-1),e);i.push(new P(Math.cos(r),Math.sin(r),o))}return i}var Ia=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}dot4(t,e,i,n,r){return t[0]*e+t[1]*i+t[2]*n+t[3]*r}noise(t,e){let i,n,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,m=t-d,x=e-f,g,p;m>x?(g=1,p=0):(g=0,p=1);let w=m-g+h,M=x-p+h,y=m-1+2*h,I=x-1+2*h,E=l&255,A=c&255,C=this.perm[E+this.perm[A]]%12,b=this.perm[E+g+this.perm[A+p]]%12,v=this.perm[E+1+this.perm[A+1]]%12,R=.5-m*m-x*x;R<0?i=0:(R*=R,i=R*R*this.dot(this.grad3[C],m,x));let k=.5-w*w-M*M;k<0?n=0:(k*=k,n=k*k*this.dot(this.grad3[b],w,M));let F=.5-y*y-I*I;return F<0?r=0:(F*=F,r=F*F*this.dot(this.grad3[v],y,I)),70*(i+n+r)}noise3d(t,e,i){let n,r,o,a,c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(i+c),f=1/6,m=(h+u+d)*f,x=h-m,g=u-m,p=d-m,w=t-x,M=e-g,y=i-p,I,E,A,C,b,v;w>=M?M>=y?(I=1,E=0,A=0,C=1,b=1,v=0):w>=y?(I=1,E=0,A=0,C=1,b=0,v=1):(I=0,E=0,A=1,C=1,b=0,v=1):M<y?(I=0,E=0,A=1,C=0,b=1,v=1):w<y?(I=0,E=1,A=0,C=0,b=1,v=1):(I=0,E=1,A=0,C=1,b=1,v=0);let R=w-I+f,k=M-E+f,F=y-A+f,G=w-C+2*f,Z=M-b+2*f,W=y-v+2*f,j=w-1+3*f,V=M-1+3*f,Q=y-1+3*f,ot=h&255,xt=u&255,Lt=d&255,Zt=this.perm[ot+this.perm[xt+this.perm[Lt]]]%12,X=this.perm[ot+I+this.perm[xt+E+this.perm[Lt+A]]]%12,tt=this.perm[ot+C+this.perm[xt+b+this.perm[Lt+v]]]%12,mt=this.perm[ot+1+this.perm[xt+1+this.perm[Lt+1]]]%12,it=.6-w*w-M*M-y*y;it<0?n=0:(it*=it,n=it*it*this.dot3(this.grad3[Zt],w,M,y));let bt=.6-R*R-k*k-F*F;bt<0?r=0:(bt*=bt,r=bt*bt*this.dot3(this.grad3[X],R,k,F));let Et=.6-G*G-Z*Z-W*W;Et<0?o=0:(Et*=Et,o=Et*Et*this.dot3(this.grad3[tt],G,Z,W));let Pt=.6-j*j-V*V-Q*Q;return Pt<0?a=0:(Pt*=Pt,a=Pt*Pt*this.dot3(this.grad3[mt],j,V,Q)),32*(n+r+o+a)}noise4d(t,e,i,n){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,m,x=(t+e+i+n)*l,g=Math.floor(t+x),p=Math.floor(e+x),w=Math.floor(i+x),M=Math.floor(n+x),y=(g+p+w+M)*c,I=g-y,E=p-y,A=w-y,C=M-y,b=t-I,v=e-E,R=i-A,k=n-C,F=b>v?32:0,G=b>R?16:0,Z=v>R?8:0,W=b>k?4:0,j=v>k?2:0,V=R>k?1:0,Q=F+G+Z+W+j+V,ot=o[Q][0]>=3?1:0,xt=o[Q][1]>=3?1:0,Lt=o[Q][2]>=3?1:0,Zt=o[Q][3]>=3?1:0,X=o[Q][0]>=2?1:0,tt=o[Q][1]>=2?1:0,mt=o[Q][2]>=2?1:0,it=o[Q][3]>=2?1:0,bt=o[Q][0]>=1?1:0,Et=o[Q][1]>=1?1:0,Pt=o[Q][2]>=1?1:0,me=o[Q][3]>=1?1:0,Wt=b-ot+c,ve=v-xt+c,L=R-Lt+c,We=k-Zt+c,Ht=b-X+2*c,Vt=v-tt+2*c,Tt=R-mt+2*c,re=k-it+2*c,St=b-bt+3*c,T=v-Et+3*c,_=R-Pt+3*c,z=k-me+3*c,$=b-1+4*c,K=v-1+4*c,q=R-1+4*c,yt=k-1+4*c,st=g&255,at=p&255,Ot=w&255,J=M&255,dt=a[st+a[at+a[Ot+a[J]]]]%32,At=a[st+ot+a[at+xt+a[Ot+Lt+a[J+Zt]]]]%32,Ct=a[st+X+a[at+tt+a[Ot+mt+a[J+it]]]]%32,ft=a[st+bt+a[at+Et+a[Ot+Pt+a[J+me]]]]%32,Xt=a[st+1+a[at+1+a[Ot+1+a[J+1]]]]%32,It=.6-b*b-v*v-R*R-k*k;It<0?h=0:(It*=It,h=It*It*this.dot4(r[dt],b,v,R,k));let Kt=.6-Wt*Wt-ve*ve-L*L-We*We;Kt<0?u=0:(Kt*=Kt,u=Kt*Kt*this.dot4(r[At],Wt,ve,L,We));let D=.6-Ht*Ht-Vt*Vt-Tt*Tt-re*re;D<0?d=0:(D*=D,d=D*D*this.dot4(r[Ct],Ht,Vt,Tt,re));let nt=.6-St*St-T*T-_*_-z*z;nt<0?f=0:(nt*=nt,f=nt*nt*this.dot4(r[ft],St,T,_,z));let H=.6-$*$-K*K-q*q-yt*yt;return H<0?m=0:(H*=H,m=H*H*this.dot4(r[Xt],$,K,q,yt)),27*(h+u+d+f+m)}};var qr=class s extends oi{constructor(t,e,i,n,r,o,a){super(),this.width=i!==void 0?i:512,this.height=n!==void 0?n:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=bd(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ie(this.width,this.height,{type:Ge}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new de({defines:Object.assign({},Gr.defines),uniforms:pi.clone(Gr.uniforms),vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader,blending:De,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new da,this.normalMaterial.blending=De,this.pdMaterial=new de({defines:Object.assign({},Xr.defines),uniforms:pi.clone(Xr.uniforms),vertexShader:Xr.vertexShader,fragmentShader:Xr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new de({defines:Object.assign({},Wr.defines),uniforms:pi.clone(Wr.uniforms),vertexShader:Wr.vertexShader,fragmentShader:Wr.fragmentShader,blending:De}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new de({uniforms:pi.clone(Hn.uniforms),vertexShader:Hn.vertexShader,fragmentShader:Hn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ma,blendDst:Ks,blendEquation:Ri,blendSrcAlpha:_a,blendDstAlpha:Ks,blendEquationAlpha:Ri}),this.blendMaterial=new de({uniforms:pi.clone(Pa.uniforms),vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:$c,blendSrc:Ma,blendDst:Ks,blendEquation:Ri,blendSrcAlpha:_a,blendDstAlpha:Ks,blendEquationAlpha:Ri}),this.fsQuad=new Ji(null),this.originalClearColor=new gt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new $s,this.depthTexture.format=Un,this.depthTexture.type=Nn,this.normalRenderTarget=new Ie(this.width,this.height,{minFilter:Ke,magFilter:Ke,type:Ge,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=uh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=De,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,n,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,i,n,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,r=e.clearAlpha||r,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){let n=e.get(i);i.visible=n}),e.clear()}generateNoise(t=64){let e=new Ia,i=t*t*4,n=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;n[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,n[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,n[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,n[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new Ki(n,t,t,_i,Oi);return r.wrapS=Fi,r.wrapT=Fi,r.needsUpdate=!0,r}};qr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var wd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var tr=class s extends oi{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ie(r,o,{type:Ge}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ie(r,o,{type:Ge});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Ie(r,o,{type:Ge});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=wd;this.highPassUniforms=pi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Hn;this.copyUniforms=pi.clone(h.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Hs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new gt,this.oldClearAlpha=1,this.basic=new ri,this.fsQuad=new Ji(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new pt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new de({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};tr.BlurDirectionX=new pt(1,0);tr.BlurDirectionY=new pt(0,1);var Sd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Da=class extends oi{constructor(){super();let t=Sd;this.uniforms=pi.clone(t.uniforms),this.material=new ua({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Qc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ed=Ha(7),Qt=(s,t)=>s+Ed()*(t-s),Vn=s=>s[Math.floor(Ed()*s.length)],ir=new Bn({vertexColors:!0,flatShading:!0,side:ui}),$r=new Bn({vertexColors:!0,flatShading:!0}),dh=new xn({color:"#ffbf3a",roughness:.28,metalness:.65,emissive:"#7a4300",emissiveIntensity:.55}),Vx=new xn({color:"#e0803f",roughness:.3,metalness:.6,emissive:"#5a2008",emissiveIntensity:.5}),fh=new ri({color:new gt(3.2,1.75,.6)}),se=class{constructor(){this.p=[],this.g=[],this.gold=[],this.cop=[]}add(t,e,i=0,n=0,r=0,o=0,a=0,l=0,c=.05,h=this.p){let u=t.index?t.toNonIndexed():t;u.deleteAttribute("uv"),u.applyMatrix4(new Gt().compose(new P(i,n,r),new bi().setFromEuler(new Je(o,a,l,"YXZ")),new P(1,1,1))),u.computeVertexNormals();let d=new gt(e),f=u.attributes.position.count,m=new Float32Array(f*3),x=1+Qt(-c,c)*2;for(let g=0;g<f;g++)m[g*3]=d.r*x,m[g*3+1]=d.g*x,m[g*3+2]=d.b*x;return u.setAttribute("color",new Re(m,3)),h.push(u),this}box(t,e,i,n,r=0,o=0,a=0,l=0,c=0,h=0,u){return this.add(new wi(t,e,i),n,r,o+e/2,a,l,c,h,u)}cyl(t,e,i,n,r=0,o=0,a=0,l=8,c=0,h=0,u=0){return this.add(new pe(t,e,i,l),n,r,o+i/2,a,c,h,u)}beam(t,e,i,n,r,o,a,l){let c=new P(t,e,i),h=new P(n,r,o),u=h.clone().sub(c),d=u.length(),f=new Je().setFromQuaternion(new bi().setFromUnitVectors(new P(0,1,0),u.normalize()),"YXZ");return c.add(h).multiplyScalar(.5),this.add(new pe(a,a,d,5),l,c.x,c.y,c.z,f.x,f.y,f.z)}win(t,e,i,n=0,r=.55,o=.75){let a=Math.sin(n),l=Math.cos(n);return this.box(r+.22,o+.22,.1,"#4a2f1d",t,e-.11,i,0,n),this.add(new wi(r,o,.08),"#fff",t+a*.05,e+o/2,i+l*.05,0,n,0,0,this.g),this.box(.07,o,.06,"#4a2f1d",t+a*.1,e,i+l*.1,0,n)}lantern(t,e,i,n=.17){return this.add(new On(n,1),"#fff",t,e,i,0,0,0,0,this.g),this.box(n*2,.07,n*2,"#2a2020",t,e+n,i)}roof(t,e,i,n,r,o,a,l=.45,c=5,h=0){for(let u of[1,-1])for(let d=0;d<c;d++){let f=e/2+l,m=Math.hypot(f,i),x=(d+.5)/c,g=Math.atan2(i,f);this.box(t+l*2+Qt(-.12,.12),.17,m/c*1.22,n,r+Qt(-.05,.05),o+i*(1-x)+h*Math.sin(x*3),a+u*f*x,u*g+u*.06,0,Qt(-.012,.012),.09)}this.box(t+l*2+.15,.22,.3,n,r,o+i,a,0,0,0,.1);for(let u of[1,-1]){let d=new fe,f=r+u*t/2;d.setAttribute("position",new Bt([f,o,a-e/2,f,o,a+e/2,f,o+i*e/(e+l*2)+.1,a],3)),this.add(d,"#a88560")}return this}frame(t,e,i,n,r=0,o=0,a=0,l="#5b3a24"){this.box(t,e,i,n,r,o,a);for(let c of[1,-1])for(let h of[1,-1])this.box(.26,e,.26,l,r+c*t/2,o,a+h*i/2);return this.box(t+.15,.2,i+.15,l,r,o+e-.2,a),this.box(t+.15,.18,i+.15,l,r,o,a),this}barrel(t,e,i,n=1){return this.cyl(.3*n,.3*n,.75*n,"#8a5a30",t,e,i,9),this.cyl(.33*n,.33*n,.09*n,"#3b3230",t,e+.15*n,i,9),this.cyl(.33*n,.33*n,.09*n,"#3b3230",t,e+.5*n,i,9)}crate(t,e,i,n=.7){return this.box(n,n,n,"#b08048",t,e,i,0,Qt(-.5,.5))}flag(t,e,i,n,r="#1b1b22",o=1.6){this.cyl(.06,.08,n,"#5b3a24",t,e,i,6);let a=new fi(o,o*.6,6,1),l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,Math.sin((l.getX(c)+o/2)*3.2)*.14);return this.add(a,r,t+o/2+.05,e+n-o*.32,i)}group(){this.built||(this.built=[[this.p,ir,1],[this.g,fh,0],[this.gold,dh,1],[this.cop,Vx,1]].filter(e=>e[0].length).map(([e,i,n])=>[ch(e),i,n]));let t=new Mi;for(let[e,i,n]of this.built){let r=new ce(e,i);r.castShadow=r.receiveShadow=!!n,t.add(r)}return t}geometry(){return ch(this.p)}},Td=["#e9a35c","#5fb0a6","#e27d6b","#f0cf7a","#8cb6cf","#c98f5a"],Gx=["#9c4a33","#b98a4a","#6e6a68","#a65b34","#577f78"],er=["#b9a88c","#ad9c82","#c4b497","#a3937b"],ji={mansion(){let s=new se,t="#f08a86",e="#fff3dc",i="#2f8f8a";s.box(21,1.2,11,"#cdb891",0,-.6,0),s.box(20,.3,10,e,0,.6,0);for(let r of[-1,1]){s.box(6,5,7,t,r*6.3,.9,-.5),s.box(6.4,.35,7.4,e,r*6.3,5.9,-.5),s.box(6.2,.22,7.2,e,r*6.3,3.3,-.5),s.roof(6,7,2,i,r*6.3,6.2,-.5,.35);for(let o of[-1.9,0,1.9])s.win(r*6.3+o,1.5,3.02,0,.7,1.2),s.win(r*6.3+o,4,3.02,0,.7,1.2);for(let o of[-2.5,-.5,1.5])s.win(r*9.32,1.5,o,r*Math.PI/2,.7,1.2),s.win(r*9.32,4,o,r*Math.PI/2,.7,1.2);s.cyl(1.25,1.25,8.6,t,r*9.4,.9,3,12),s.cyl(1.5,1.5,.3,e,r*9.4,8.3,3,12),s.add(new je(1.65,2.6,12),i,r*9.4,9.9,3),s.add(new Fe(.28,10,8),"#fff",r*9.4,11.3,3,0,0,0,0,s.gold),s.win(r*9.4,6.4,4.24,0,.6,1.1)}s.box(7.4,7.4,8,"#f69c92",0,.9,0),s.box(8,.45,8.6,e,0,8.3,0);for(let r=-2;r<=2;r++)s.cyl(.27,.33,5.6,e,r*1.55,.9,5.2,10),s.box(.8,.3,.8,e,r*1.55,6.3,5.2);s.box(7.8,.5,2.4,e,0,6.55,4.6);{let r=new fe;r.setAttribute("position",new Bt([-4,7.05,5.7,4,7.05,5.7,0,9,5.7],3)),s.add(r,e)}s.add(new pe(.6,.6,.15,16),"#fff",0,7.7,5.75,Math.PI/2,0,0,0,s.gold),s.box(1.5,2.8,.15,"#5a2b2b",0,.9,4.02);for(let r of[-2.3,2.3])s.win(r,1.5,4.03,0,.9,1.7);for(let r of[-2.3,0,2.3])s.win(r,4.6,4.03,0,.8,1.3);s.cyl(2.9,2.9,1.6,t,0,8.7,0,16),s.cyl(3.15,3.15,.3,e,0,10.2,0,16);for(let r=0;r<8;r++)s.win(Math.sin(r*.785)*2.88,9.05,Math.cos(r*.785)*2.88,r*.785,.5,.8);s.add(new Fe(2.95,20,10,0,6.3,0,Math.PI/2),"#fff",0,10.5,0,0,0,0,0,s.gold),s.add(new je(.3,1.7,8),"#fff",0,14,0,0,0,0,0,s.gold),s.flag(0,14.3,0,3.2,"#c02336",2.4);for(let r=0;r<5;r++)s.box(6-r*.3,.28,.6,e,0,.7-r*.28,6.2+r*.55);s.box(2,1.6,2,"#d8c7a4",6.4,-.2,7.6),s.box(2.4,.25,2.4,e,6.4,1.4,7.6);let n=(r,o,a,l,c=0,h=0)=>s.add(r,"#fff",6.4+o,a,7.6+l,c,0,h,0,s.gold);for(let r of[-1,1])n(new pe(.2,.24,1.4,8),r*.28,2.35,0);n(new pe(.6,.5,1.5,10),0,3.6,0),n(new Fe(.42,12,10),0,4.75,0),n(new pe(.75,.75,.12,3),0,5.05,0),n(new je(.5,.5,8),0,5.3,0),n(new pe(.14,.14,1.4,6),.85,4.5,0,0,-.7),n(new wi(.1,2.2,.1),1.4,5.9,0,0,-.15),n(new pe(.14,.14,1.1,6),-.75,3.7,0,0,-.6);for(let r of[-9,-6,9.6])s.cyl(.1,.12,2,"#3a3030",r,0,8,6),s.lantern(r,2.2,8,.24);return s},tavern(){let s=new se,t="#5b3a24";s.box(8,1,6.4,"#8c8074",0,-.6,0),s.frame(7.4,3,5.6,"#e6c48c",0,.4,0),s.box(8.4,.3,6.8,t,0,3.4,.2),s.frame(8,2.7,6.2,"#eccf9b",.1,3.6,.15);for(let e of[-2.7,-.9,.9,2.7])s.beam(e-.7,3.8,3.32,e+.7,6.1,3.32,.09,t);s.roof(8,6.2,3.7,"#7b3f86",.1,6.3,.15,.6,6,.12),s.frame(2.2,1.7,2.2,"#eccf9b",-1.8,7,2.6),s.win(-1.8,7.4,3.75,0,.8,.9),s.add(new je(2,1.6,4),"#7b3f86",-1.8,9.4,2.6,0,.785),s.box(1.5,2.2,.15,"#3a2114",0,.5,2.85);for(let e of[-2.4,2.4])s.win(e,1.2,2.84,0,1.2,1.1);for(let e of[-2.8,0,2.8])s.win(e,4.3,3.28,0,.9,1.1);for(let e of[-1.4,1.4])s.win(4.14,4.3,e,Math.PI/2,.9,1.1),s.win(3.74,1.2,e,Math.PI/2,.9,1);s.box(1.1,4.2,1.1,"#9a5a44",2.9,6.6,-1.4),s.box(1.4,.3,1.4,"#6e4334",2.9,10.7,-1.4),s.box(.18,.18,2.2,t,3.9,3.1,4.1),s.cyl(.55,.5,1.1,"#c98a3c",3.9,1.7,4.8,10),s.cyl(.62,.6,.3,"#fff6e0",3.9,2.7,4.8,10),s.add(new zr(.33,.09,6,10),"#c98a3c",4.5,2.25,4.8);for(let e of[-3.6,-1.1,1.1])s.lantern(e,3,3.6,.2);for(let[e,i]of[[-4.6,3.4],[-4.6,2.5],[-5.3,3],[5,1]])s.barrel(e,0,i,1.2);s.barrel(-4.8,.9,2.9,1.2);for(let e of[-2.6,1.8]){s.cyl(.8,.8,.12,"#a06d3c",e,.85,5.3,10),s.cyl(.12,.12,.85,t,e,0,5.3);for(let i=0;i<4;i++)s.cyl(.22,.22,.5,t,e+Math.cos(i*1.57+.5)*1.2,0,5.3+Math.sin(i*1.57+.5)*1.2,7)}return s},distillery(){let s=new se,t="#b2563c";s.box(8.4,1,6.4,"#8c8074",0,-.6,0),s.box(7.6,4,5.6,t,0,.4,0);for(let i=1;i<4;i+=.8)s.box(7.7,.1,5.7,"#8d4230",0,i,0);s.roof(7.6,5.6,2.4,"#4f6470",0,4.4,0,.4),s.box(2.2,2.6,.15,"#4a2f1d",-1.6,.4,2.85);for(let i of[.8,2.6])s.win(i,1.8,2.83,0,.9,1.1);s.cyl(.65,1,9.5,"#a24c36",-2.6,.4,-2,10),s.cyl(.85,.75,.5,"#5d3a30",-2.6,9.7,-2,10);let e=(i,n,r,o,a=0)=>s.add(i,"#fff",n,r,o,0,0,a,0,s.cop);s.cyl(1.7,1.8,.8,"#7b6e66",6.3,0,1,12),e(new Fe(1.6,16,12),6.3,2.2,1),e(new pe(.28,.75,2.2,12),6.3,4.4,1),e(new zr(.9,.22,8,12,Math.PI),5.4,5.4,1),e(new pe(.22,.22,1.8,8),4.5,4.6,1);for(let[i,n,r]of[[-4.8,0,2],[-4.8,0,1.2],[-4.8,0,.4],[-5.6,0,1.6],[-5.6,0,.8],[-4.9,.85,1.5],[-4.9,.85,.8],[3.6,0,4],[4.4,0,4.2]])s.barrel(i,n,r,1.15);return s.lantern(-.1,3,3,.2),s},barracks(){let s=new se;s.box(10,1,5.6,"#8c8074",0,-.5,0),s.box(9.4,3.2,5,"#c9bda4",0,.5,0),s.box(9.6,.3,5.2,"#8c8074",0,.5,0),s.roof(9.4,5,2.3,"#a5302f",0,3.7,0,.5),s.box(1.6,2.2,.15,"#4a2f1d",0,.5,2.55);for(let t of[-3.5,-2,2,3.5])s.win(t,1.6,2.53,0,.6,1);for(let t of[-4.4,4.4])s.flag(t,.5,3.2,6,"#c02336",1.7);for(let t of[-3,3])s.box(.12,1.9,.12,"#5b3a24",t,0,5),s.box(1.2,.12,.12,"#5b3a24",t,1.3,5),s.cyl(.3,.3,.9,"#d9b768",t,.8,5),s.add(new Fe(.24,8,6),"#d9b768",t,1.95,5);return s.lantern(0,3.1,2.9,.2),s},lumber(){let s=new se;for(let t of[-1,1])for(let e of[-1,1])s.box(.35,3,.35,"#5b3a24",t*3,0,e*2);s.roof(6.5,4.4,1.7,"#8c6a3c",0,3,0,.5),s.box(4.5,.25,1,"#a87a44",0,1,0),s.add(new pe(.9,.9,.06,18),"#c7ccd0",.6,1.3,0,Math.PI/2);for(let[t,e]of[[4,.4],[3,1.05],[2,1.7]])for(let i=0;i<t;i++)s.add(new pe(.36,.36,4,8),"#8a5a30",-5.5,e,(i-(t-1)/2)*.75,0,0,Math.PI/2,.12);return s},goldmine(){let s=new se,t=["#6f645c","#7d7066","#5f554f","#8a7c6e"];for(let[e,i,n,r]of[[-1.7,1,-1.5,2],[1.7,.9,-1.6,2.1],[0,1.9,-1.9,2.2],[-2.3,.4,.2,1.3],[2.3,.4,.1,1.35],[-.9,3.1,-1.7,1.3],[1.1,2.9,-1.8,1.4]])s.add(new Fn(r,0),Vn(t),e,i,n,Qt(0,3),Qt(0,3),0,.12);s.box(2,2.5,1.4,"#17110f",0,0,.05,0,0,0,0);for(let e of[-1,1])s.box(.34,2.9,.4,"#6b4529",e*1.15,0,.95,0,0,e*.05);s.box(3.1,.4,.5,"#7d5230",0,2.8,.95),s.beam(-1.1,1.9,1,-.4,2.8,1,.1,"#6b4529"),s.beam(1.1,1.9,1,.4,2.8,1,.1,"#6b4529");for(let e of[-.42,.42])s.box(.09,.1,3,"#55585e",e,.06,2,0,0,0,0);for(let e=0;e<5;e++)s.box(1.3,.07,.2,"#5b3a24",0,0,.8+e*.55);s.box(1.15,.7,1.3,"#7d5230",0,.42,2.3),s.box(1.25,.1,1.4,"#3b3230",0,1.06,2.3);for(let e of[-.45,.45])for(let i of[1.9,2.7])s.add(new pe(.24,.24,.1,10),"#33343a",e*1.25,.28,i,0,0,Math.PI/2);for(let e=0;e<9;e++)s.add(new Fn(Qt(.17,.3),0),"#fff",Qt(-.4,.4),1.2+Qt(0,.25),2.3+Qt(-.45,.45),Qt(0,3),0,0,0,s.gold);for(let[e,i,n]of[[-1.9,1.9,-.1],[2.1,1.7,-.1],[.3,3.7,-.7],[-2.6,.9,1.1],[2.7,.8,.9]])s.add(new Ys(.27,0),"#fff",e,i,n,.5,.6,.2,0,s.gold);return s.crate(-2.1,0,2.1),s.barrel(2.2,0,2.2),s.lantern(1.5,2.2,1.3,.2),s},fishing(){let s=new se;for(let t of[-1.6,0,1.6])for(let e of[-1.5,1.5,4])s.cyl(.14,.16,4,"#5b3a24",t,-3,e,6);s.box(4.2,.2,7,"#93683c",0,.9,1.4),s.frame(3.4,2.1,2.8,"#7fb3c4",0,1.1,-.3),s.roof(3.4,2.8,1.6,"#c79a4e",0,3.2,-.3,.5,4,.08),s.win(.8,1.8,1.12),s.box(.8,1.5,.1,"#4a2f1d",-.7,1.1,1.13),s.beam(-2,1,4.6,-2,3,4.6,.07,"#5b3a24"),s.beam(2,1,4.6,2,3,4.6,.07,"#5b3a24"),s.beam(-2,2.9,4.6,2,2.9,4.6,.05,"#5b3a24");for(let t=0;t<6;t++)s.add(new je(.16,.7,4),"#c9d6dc",-1.6+t*.64,2.45,4.6);return s.lantern(-1.8,2.7,1.4,.16),s},watchtower(){let s=new se;for(let t of[-1,1])for(let e of[-1,1])s.beam(t*2,-.5,e*2,t*1.1,11,e*1.1,.19,"#6b4529");for(let t=0;t<4;t++){let e=t*2.7+.3,i=2-e*.082,n=2-(e+2.6)*.082;for(let r of[-1,1])s.beam(-i,e,r*i,n,e+2.6,r*n,.09,"#855a34"),s.beam(r*i,e,i,r*n,e+2.6,-n,.09,"#855a34")}s.box(3.8,.3,3.8,"#93683c",0,11,0);for(let t of[-1,1])s.box(3.8,.7,.12,"#855a34",0,11.3,t*1.85),s.box(.12,.7,3.8,"#855a34",t*1.85,11.3,0);for(let t of[-1,1])for(let e of[-1,1])s.box(.16,2.3,.16,"#6b4529",t*1.6,11.3,e*1.6);return s.add(new je(3.1,1.9,4),"#b98a4a",0,14.5,0,0,.785),s.lantern(0,13,0,.38),s.flag(0,15.2,0,2.2,"#c02336",1.7),s},dock(){let s=new se;for(let t=0;t<40;t++)s.box(4.2+Qt(-.15,.2),.18,.52,"#a3763f",Qt(-.05,.05),0,t*.56,0,Qt(-.02,.02),0,.12);for(let t=0;t<26;t++)s.box(.52,.18,3.4,"#a3763f",-7+t*.56,.02,20,0,0,0,.12);for(let t=0;t<6;t++)for(let e of[-2,2])s.cyl(.2,.22,6.4,"#5b3a24",e,-5.4,t*4+.5,7);for(let t of[-7,-4,4,7])for(let e of[18.5,21.6])s.cyl(.2,.22,6.4,"#5b3a24",t,-5.4,e,7);for(let[t,e]of[[-2,5],[2,11],[-2,16.5],[-6.8,21.4],[6.8,21.4]])s.cyl(.07,.09,2.2,"#3a3030",t,0,e,6),s.lantern(t,2.35,e,.22);s.box(.45,5,.45,"#6b4529",-5,.2,19.4),s.beam(-5,5,19.4,-8.6,7.2,20.6,.17,"#6b4529"),s.beam(-5,2.6,19.4,-7,6.1,20,.11,"#6b4529"),s.beam(-8.6,7.2,20.6,-8.6,3.4,20.6,.04,"#d8c08c"),s.crate(-8.6,2.5,20.6,1);for(let[t,e,i]of[[1.3,.2,14],[1.4,.2,13],[1.3,.9,13.5],[-1.4,.2,9],[4.6,.2,20.6],[5.3,.2,19.6]])s.crate(t,e,i,.8);for(let t of[7,7.8,8.6])s.barrel(1.4,.2,t);return s.barrel(3.2,.2,19.3),s.barrel(3.9,.2,19.2),s},shack(s=0){let t=new se,e=Qt(3,3.8),i=Qt(2.7,3.2),n=Qt(2,2.5),r=s%4===0;for(let a of[-1,1])for(let l of[-1,1])t.box(.24,1.6,.24,"#5b3a24",a*e*.45,-1,l*i*.45);t.box(e+.4,.18,i+1.3,"#93683c",0,.5,.45),t.frame(e,n,i,Td[s%6],0,.65,0);let o=.65+n;return r&&(t.frame(e*.9,1.9,i*.95,Td[(s+2)%6],.15,o,.1),o+=1.9,t.win(.15,o-1.4,i*.475+.12,0,.6,.75)),t.roof(e,i,Qt(1.3,1.8),Gx[s%5],.1,o,0,.4,4,.06),t.box(.8,1.5,.1,"#4a2f1d",-e*.22,.65,i/2+.03),t.win(e*.22,1.3,i/2+.02),t.win(e/2+.02,1.3,0,Math.PI/2),t.box(1,.6,.08,"#b08048",-e*.1,1.6,-i/2-.04,0,0,.2),s%2?t.barrel(e/2+.5,0,.8):t.crate(e/2+.6,0,.7),s%3===0&&t.lantern(-e*.45,2.2,i/2+.35,.15),t},cannonBase(s=2.35,t=0){let e=new se;for(let i=-2;i<7;i++)e.add(new pe(s+(6-i)*.05,s+(7-i)*.05,1,14),Vn(er),0,i+.5,0,0,i*.3);e.cyl(s+.55,s+.1,.7,"#8f8069",0,7,0,14);for(let i=0;i<10;i++)e.box(.95,.85,.45,Vn(er),Math.sin(i*.628)*(s+.3),7.7,Math.cos(i*.628)*(s+.3),0,i*.628);if(e.win(0,4.4,s+.13,0,.35,1),t)for(let i of[-.55,.55]){let n=Math.sin(i),r=Math.cos(i);e.box(.9,.55,1.4,"#6b4529",n*1.2,7.7,r*1.2,0,i),e.add(new pe(.24,.38,3,10),"#26262c",n*2.1,8.6,r*2.1,1.48,i,0)}return e.flag(0,7.7,-s+.5,4.4,"#1b1b22",1.8),e},plantation(){let s=new se;for(let t=-3;t<=3;t++)s.box(9.6,.22,.55,"#7a5230",0,-.05,t*1.1);for(let[t,e]of[[-5,-4],[5,-4],[-5,4],[5,4],[0,4],[0,-4]])s.box(.2,1.1,.2,"#6b4529",t*.97,0,e*.97);for(let t of[-3.9,3.9])s.box(9.7,.12,.1,"#93683c",0,.75,t);return s.frame(2.4,1.7,2,"#e9a35c",-3.4,.1,-2.6),s.roof(2.4,2,1.1,"#b98a4a",-3.4,1.8,-2.6,.35,3),s.win(-3.1,.8,-1.58),s.crate(-1.6,0,-3.1),s.crate(-1.5,0,-2.3,.6),s},banana(){let s=new se;s.box(7.6,.16,7.6,"#6d5a30",0,-.06,0);for(let[t,e]of[[-3.8,-3.8],[3.8,-3.8],[-3.8,3.8],[3.8,3.8],[0,-3.8],[-3.8,0],[3.8,0]])s.box(.2,1,.2,"#6b4529",t,0,e);for(let t of[-1,1])s.box(.1,.12,7.6,"#93683c",t*3.8,.7,0);return s.box(7.6,.12,.1,"#93683c",0,.7,-3.8),s.frame(2,1.5,1.8,"#9fd0b8",-2.3,.1,2.2),s.roof(2,1.8,.9,"#b98a4a",-2.3,1.6,2.2,.35,3),s.crate(-.5,0,2.6),s.crate(.3,0,2.9,.6),s.add(new Fe(.34,7,5).scale(1.2,.7,1),"#f2cf3a",-.5,.95,2.6),s},gate(){let s=new se;for(let t of[-1,1]){for(let e=-2;e<6;e++)s.box(2,1,2.3,Vn(er),t*2,e,0);s.box(2.4,.3,2.7,"#8f8069",t*2,6,0),s.win(t*2,4,1.17,0,.4,.9),s.lantern(t*1.3,3.1,1.5,.2),s.add(new je(1.6,2,4),"#a5302f",t*2,7.3,0,0,.785)}s.box(2.2,1.6,1.9,"#ad9c82",0,4,0),s.box(2.4,.3,2.2,"#8f8069",0,5.6,0);for(let t=-2;t<=2;t++)s.box(.1,1.2,.1,"#3a3030",t*.42,3.05,.5);s.add(new Fe(.45,10,8),"#f4ead2",0,4.9,1.02),s.box(.45,.3,.35,"#f4ead2",0,4.3,1.1);for(let t of[-1,1])s.add(new Fe(.12,6,5),"#17131a",t*.17,4.9,1.42),s.beam(-t*.85,4.2,1.04,t*.85,5.35,1.04,.08,"#f4ead2");return s},wall(){let s=new se;for(let t=-3;t<4;t++)s.box(1.02,1,2,Vn(er),-.5,t,0),s.box(1.02,1,2,Vn(er),.5,t,0);s.box(2.04,.2,2.12,"#8f8069",0,4,0);for(let t of[-.72,.72])for(let e of[-.8,.8])s.box(.5,.7,.4,Vn(er),t,4.2,e);return s},cannonGun(){let s=new se;s.box(1,.55,1.6,"#6b4529",0,0,0),s.add(new pe(.26,.4,3.1,10),"#26262c",0,.85,.8,1.5);for(let t of[-1,1])s.add(new pe(.35,.35,.18,10),"#3b2a1c",t*.6,.3,.3,0,0,Math.PI/2);return s},rowboat(){let s=new se;s.add(new Fe(1,10,6,0,6.3,Math.PI/2,Math.PI/2).scale(.8,.75,1.9),"#a86b3a",0,.55,0),s.box(1.2,.1,.3,"#d4a566",0,.4,.5),s.box(1.2,.1,.3,"#d4a566",0,.4,-.5);for(let t of[-1,1])s.beam(t*.6,.6,0,t*2,.1,-.5,.05,"#d4a566");return s},rubble(){let s=new se;for(let t=0;t<16;t++)s.box(Qt(.3,1.1),Qt(.2,.6),Qt(.3,1.1),Vn(["#8c8074","#5b3a24","#6e6a68","#93683c","#3a3030"]),Qt(-2,2),-.1,Qt(-2,2),Qt(-.4,.4),Qt(0,3),Qt(-.4,.4));return s},scaffold(){let s=new se;for(let t of[-1,1])for(let e of[-1,1])s.cyl(.035,.035,1,"#a87a44",t*.5,0,e*.5,5);for(let t of[.35,.75])for(let e of[-.5,.5])s.box(1,.015,.03,"#c79a4e",0,t,e),s.box(.03,.015,1,"#c79a4e",e,t,0);return s}};function La({L:s=15,W:t=4.2,hull:e="#6b3f26",band:i="#d9a441",sail:n="#24222b",flag:r="#1b1b22",skull:o=!0,masts:a=3}){let l=new se,c=16,h=[];for(let u=0;u<=c;u++){let d=u/c,f=(d-.5)*s,m=t/2*Math.pow(Math.sin(Math.PI*Rt(d*.86+.13,0,1)),.55)*(d>.985?.05:1),x=2.2+Math.pow(Math.abs(d-.52)*2,2)*1.2+(d<.24?1.2:0);h.push([[f,-.9,0],[f,-.2,m*.72],[f,1.2,m],[f,1.6,m*1.01],[f,x,m*.9]])}for(let u=0;u<c;u++)for(let d=0;d<4;d++)for(let f of[1,-1]){let m=h[u][d],x=h[u+1][d],g=h[u+1][d+1],p=h[u][d+1],w=y=>[y[0],y[1],y[2]*f],M=new fe;M.setAttribute("position",new Bt([m,x,g,m,g,p].flatMap(w),3)),l.add(M,d===2?i:e,0,0,0,0,0,0,.05)}l.box(s*.84,.15,t*.8,"#a3763f",-.2,1.75,0),l.box(s*.2,1.3,t*.74,e,-s*.385,1.9,0),l.box(s*.22,.15,t*.8,"#a3763f",-s*.385,3.2,0);for(let u of[-.9,0,.9])l.win(-s*.5-.03,2.2,u*t*.24,-Math.PI/2,.5,.6);for(let u=0;u<5;u++)for(let d of[1,-1])l.add(new pe(.14,.17,.9,7),"#1c1c20",-s*.22+u*s*.12,1.05,d*t*.52,Math.PI/2);return l.beam(s*.42,2.6,0,s*.7,4.6,0,.13,"#8a5a30"),l.lantern(-s*.53,4.2,0,.26),(a===3?[-.27,.03,.3]:[.04]).forEach((u,d)=>{let f=a===3?[8.5,11.5,9.5][d]:9,m=u*s;l.cyl(.1,.2,f,"#8a5a30",m,1.8,0,8);for(let[x,g,p]of[[.3,1.55,.36],[.68,1.15,.27]]){let w=t*g,M=f*p,y=new fi(w,M,8,6),I=y.attributes.position;for(let E=0;E<I.count;E++){let A=I.getX(E)/w*2,C=I.getY(E)/M*2;I.setZ(E,(1-A*A*.7)*(1-C*C)*.95),I.setX(E,I.getX(E)*(1-C*.1))}l.add(y,n,m+.15,1.8+f*x+M/2,0,0,Math.PI/2,0,.03),l.beam(m,1.8+f*x+M,-w*.5,m,1.8+f*x+M,w*.5,.08,"#8a5a30")}for(let x of[1,-1])l.beam(m-.8,2.2,x*t*.46,m,f*.95+1.8,0,.025,"#2e2620");l.flag(m,1.8+f,0,1.2,r,1.5)}),l}var Yr=new se;for(let s=0;s<6;s++)Yr.add(new pe(.15-s*.01,.2-s*.012,.95,6),s%2?"#9a7348":"#84603b",s*s*.035,s*.88+.4,0,0,0,-.07*s);for(let s=0;s<9;s++){let t=new fi(2.9,.75,6,2),e=t.attributes.position;for(let i=0;i<e.count;i++){let n=e.getX(i)/2.9+.5,r=e.getY(i);e.setXYZ(i,n*2.7,Math.sin(n*2.5)*.85-n*n*1.75-Math.abs(r)*.5,r*(Math.sin(Math.min(1,n*1.15+.12)*2.95)+.05))}Yr.add(t,s%2?"#4f9a3a":"#3b8434",1,5.25,0,0,s*.698,0,.1)}for(let s=0;s<3;s++)Yr.add(new On(.17,0),"#5a3a22",1+Math.cos(s*2.1)*.22,5.05,Math.sin(s*2.1)*.22);var Na=new se;Na.cyl(.14,.24,1.6,"#6b4a2e");for(let[s,t,e,i,n,r=1]of[[0,2.3,0,1.2,"#2f7d38"],[.8,1.9,.3,.85,"#3d8f3c",0],[-.7,2,-.4,.9,"#27692f",0],[.1,3.1,-.1,.8,"#4a9c40"]])Na.add(new On(i*(r?1:1.12),r),n,s,t,e);var Ua=new se;for(let s=0;s<5;s++)Ua.cyl(.05,.06,Qt(1.4,2),s%2?"#a9c24c":"#7fae3c",Qt(-.25,.25),0,Qt(-.25,.25),4,Qt(-.15,.15),0,Qt(-.15,.15));for(let s=0;s<6;s++)Ua.box(.1,.05,1.1,"#93c24a",0,1.3+s*.1,0,.6,s,0);var Zr=new se;Zr.cyl(.12,.2,1.7,"#8aa04a",0,0,0,6);for(let s=0;s<7;s++){let t=new fi(1.7,.62,4,2),e=t.attributes.position;for(let i=0;i<e.count;i++){let n=e.getX(i)/1.7+.5,r=e.getY(i);e.setXYZ(i,n*1.6,Math.sin(n*2.4)*.7-n*n*.7-Math.abs(r)*.3,r*(Math.sin(Math.min(1,n+.15)*2.8)+.1))}Zr.add(t,s%2?"#7cc043":"#5aa637",0,1.65,0,0,s*.9,0,.08)}for(let s=0;s<6;s++)Zr.add(new je(.08,.36,5),"#f7d23e",.3+Math.cos(s*1.05)*.13,1.32-s%2*.16,.12+Math.sin(s*1.05)*.13,.3,0,2.8);var Xx={tavern:[0,-1,.86],distillery:[-.9,0,.84],barracks:[0,-1.2,.96],lumber:[1.4,0,.74],fishing:[0,-1.2,.85],mansion:[0,0,1],shack:[0,-.2,.95]},ka=Gt,Kr=P,qx={villager:[["#c8453a","#e8dcc0","#3f6f9e","#d9a441","#5a8a4a"],"straw"],musketeer:[["#1f8f8a"],"tricorn","musket"],cutlass:[["#b3282d"],"bandana","cutlass"],militia:[["#8a6a3c"],"straw","fork"],rat:[["#2c2836"],"hood"],marine:[["#f4e7b0"],"shako","musket"],sailor:[["#e9eef5"],"cap","cutlass"]};function $x(){let t=new Uint8Array(262144),e=512/64;for(let n=0;n<512;n++)for(let r=0;r<512;r++){let o=r/e,a=n/e,l=Math.floor(o),c=Math.floor(a),h=ti(0,1,o-l),u=ti(0,1,a-c),d=(f,m)=>Ce(f%64,m%64);t[n*512+r]=255*te(te(d(l,c),d(l+1,c),h),te(d(l,c+1),d(l+1,c+1),h),u)}let i=new Ki(t,512,512,Js);return i.wrapS=i.wrapT=Fi,i.minFilter=pn,i.magFilter=vi,i.generateMipmaps=!0,i.unpackAlignment=1,i.needsUpdate=!0,i}var za=class{constructor(t="medium"){let e=this.renderer=new ea({antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=va,e.toneMapping=Hr,e.toneMappingExposure=1.02,this.el=e.domElement,this.el.id="world",this.scene=new Ir,this.scene.fog=new ia("#f3b98c",130,420),this.camera=new Ve(36,1,1,1200),this.cam={x:3,z:12,dist:88,yaw:.12,pitch:.62},this.now={...this.cam},this.shake=0,this.time=0,this.mood=0,this.meshes=new Map,this.shipM=new Map,this.boatM=new Map,this.kits={},this.corpses=[],this.parts=[],this.tracers=[],this.rubbles=[],this.fx=new Mi,this.scene.add(this.fx),this.light(),this.sky(),this.terrain(),this.water(),this.volcano(),this.plants(),this.veins(),this.clouds(),this.people(),this.overlays(),this.decor(),this.thumbs(),this.quality(t),addEventListener("resize",()=>this.resize())}light(){let t=this.SUN=new Kr(75,52,48),e=this.sun=new Br("#ffd09a",3.6);e.position.copy(t),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-85,right:85,top:75,bottom:-70,near:1,far:260}),e.shadow.bias=-4e-4,e.shadow.normalBias=.12,this.hemi=new Or("#a9cdf2","#7a6548",1.25),this.scene.add(e,this.hemi);let i=(n,r,o,a,l,c="#ff9b45")=>{let h=new ma(c,a,l,1.8);return h.position.set(n,r,o),this.scene.add(h),h};i(ds.x,ae(25,-14)+3.5,-5,50,18),this.crater=i(en,38,nn+2,420,34,"#ff5a1a"),i(1,4.2,47,22,11),this.tavernL=i(0,-50,0,0,13),this.blast=i(0,-50,0,0,24,"#ffb060")}sky(){this.skyU={mood:{value:0},night:{value:0}},this.nightK=0;let t=new ce(new Fe(700,40,24),new de({side:Ze,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float mood;uniform float night;void main(){float y=max(p.y,0.);
        vec3 c=mix(vec3(.95,.50,.27),vec3(.86,.42,.36),smoothstep(0.,.10,y));c=mix(c,vec3(.30,.36,.56),smoothstep(.07,.27,y));c=mix(c,vec3(.07,.17,.36),smoothstep(.22,.7,y));
        vec3 d=mix(vec3(.62,.26,.16),vec3(.20,.13,.19),smoothstep(0.,.16,y));d=mix(d,vec3(.05,.06,.12),smoothstep(.12,.5,y));
        vec3 nt=mix(vec3(.10,.16,.27),vec3(.012,.025,.07),smoothstep(0.,.35,y));
        vec3 g=floor(p*150.);float st=fract(sin(dot(g,vec3(12.9,78.2,37.7)))*43758.5);nt+=vec3(.9,.95,1.)*step(.9965,st)*smoothstep(.03,.2,y)*(.4+.6*fract(st*999.));
        float mn=dot(p,normalize(vec3(-.45,.38,-.8)));nt+=vec3(.95,.95,.82)*smoothstep(.9988,.9991,mn)+vec3(.12,.16,.22)*smoothstep(.97,1.,mn);
        gl_FragColor=vec4(mix(mix(c,d,mood),nt,night),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`}));t.renderOrder=-1,this.scene.add(t)}terrain(){let t=new fi(190,150,230,182);t.rotateX(-Math.PI/2);let e=t.attributes.position;for(let u=0;u<e.count;u++){let d=e.getX(u)+(Ce(u,1)-.5)*.35,f=e.getZ(u)+(Ce(u,2)-.5)*.35;e.setXYZ(u,d,ae(d,f),f)}let i=[],n=t.index.array;for(let u=0;u<n.length;u+=3)Math.max(e.getY(n[u]),e.getY(n[u+1]),e.getY(n[u+2]))>-1.2&&i.push(n[u],n[u+1],n[u+2]);t.setIndex(i),t=t.toNonIndexed(),t.deleteAttribute("uv"),t.computeVertexNormals();let r=t.attributes.position,o=t.attributes.normal,a=new Float32Array(r.count*3),l=new gt,c=new gt;for(let u=0;u<r.count;u+=3){let d=(r.getX(u)+r.getX(u+1)+r.getX(u+2))/3,f=(r.getY(u)+r.getY(u+1)+r.getY(u+2))/3,m=(r.getZ(u)+r.getZ(u+1)+r.getZ(u+2))/3,x=rr(d*.16,m*.16),g=Math.hypot(d-en,m-nn);l.set("#5f9a38").lerp(c.set("#8fb845"),ti(.35,.65,x)).lerp(c.set("#2f7436"),ti(5,15,f)*.8),ar(d,m)&&l.lerp(c.set("#5d5a26"),.55),l.lerp(c.set("#8d7b64"),ti(.8,.62,o.getY(u))*.9),l.lerp(c.set("#4a3f42"),ti(17,26,f+x*7)*(g<40?1:0)),l.lerp(c.set("#2a2226"),ti(27,34,f)*(g<14?1:0)),l.lerp(c.set("#f0d79c"),ti(2,1.2,f+(x-.5))),l.lerp(c.set("#c9a068"),ti(1.7,1,or(d,m)+(x-.5)*.8)*.9),l.multiplyScalar(1+(Ce(u,5)-.5)*.1);for(let p=0;p<3;p++)l.toArray(a,(u+p)*3)}t.setAttribute("color",new Re(a,3));let h=new ce(t,$r);h.receiveShadow=h.castShadow=!0,this.scene.add(h)}water(){let t=this.SUN,e=256,i=new Uint16Array(e*e);for(let o=0;o<e;o++)for(let a=0;a<e;a++)i[o*e+a]=dd.toHalfFloat(ae((a+.5)/e*190-95,(o+.5)/e*150-75));let n=new Ki(i,e,e,Js,Ge);n.minFilter=n.magFilter=vi,n.needsUpdate=!0;let r=new ce(new fi(1600,1600).rotateX(-Math.PI/2),new de({uniforms:{t:{value:3},hm:{value:n},sun:{value:t.clone().normalize()},mood:{value:0},night:{value:0},nm:{value:$x()}},vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec3 w;uniform float t;uniform sampler2D hm;uniform vec3 sun;uniform float mood;uniform float night;uniform sampler2D nm;
        float n2(vec2 p){return texture2D(nm,p/64.).r;}
        float wv(vec2 p){return n2(p*.35+t*.2)*.6+n2(p*.9-t*.3)*.3+n2(p*2.3+t*.5)*.14;}
        void main(){
          vec2 uv=vec2(w.x/190.+.5,w.z/150.+.5);
          float inb=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
          float dep=mix(6.,-texture2D(hm,uv).r,inb);
          dep+=(n2(w.xz*.07)-.5)*1.4*smoothstep(1.,4.,dep);
          vec3 c=mix(vec3(.42,.85,.70),vec3(.06,.62,.62),smoothstep(.0,1.7,dep));
          c=mix(c,vec3(.015,.30,.42),smoothstep(1.5,5.2,dep));
          c=mix(c,vec3(.01,.17,.31),smoothstep(100.,240.,length(w.xz)));
          float dist=length(cameraPosition-w),k=1./(1.+dist*.006),e=.12;
          float a=wv(w.xz);vec3 n=normalize(vec3((a-wv(w.xz+vec2(e,0)))*k*2.2,e*4.,(a-wv(w.xz+vec2(0,e)))*k*2.2));
          vec3 v=normalize(cameraPosition-w);
          float fr=pow(1.-max(dot(v,n),0.),4.);
          c*=.72+.55*max(dot(n,sun),0.);
          c=mix(c,vec3(.88,.52,.38),clamp(fr*.75,0.,.8));
          c+=vec3(1.,.75,.45)*pow(max(dot(n,normalize(sun+v)),0.),240.)*1.6;
          c+=vec3(.03,.06,.06)*smoothstep(.55,.8,a)*(1.-smoothstep(60.,200.,dist));
          float wob=n2(w.xz*.8+t*.3)*.5;
          float f=smoothstep(.42,.12,dep+wob*.5)+smoothstep(.09,.0,abs(dep-.95-wob*.7))*.55*step(.35,n2(w.xz*.5));
          c=mix(c,vec3(1.,.95,.87),clamp(f,0.,1.)*.85*inb);
          c=mix(c,vec3(.90,.47,.27),smoothstep(150.,520.,dist)*.8);
          c=mix(c,c*vec3(.55,.42,.46),mood);c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.20,.33,.52)+c*.05,night);
          gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));this.waterU=r.material.uniforms,this.scene.add(r)}volcano(){let t=new ri({color:new gt(4.2,.95,.12),side:ui}),e=this.scene;this.lava=t;let i=new ce(new ca(6.2,24).rotateX(-Math.PI/2),t);i.position.set(en,30.6,nn),e.add(i);for(let[n,r,o]of[[1.05,25,1.25],[1.75,17,.8]]){let a=[],l=[],c=n;for(let u=0;u<=90;u++){let d=u/90,f=te(7.2,r,d);c=n+Math.sin(d*9)*.09+Math.sin(d*21)*.02;let m=en+Math.cos(c)*f,x=nn+Math.sin(c)*f,g=o*(1-d*.7)*(1+.18*Math.sin(u*.5)),p=-Math.sin(c),w=Math.cos(c);for(let M of[-1,0,1]){let y=m+p*g*M,I=x+w*g*M;a.push(y,Math.max(ae(y,I),ae(m,x))+.25,I)}if(u){let M=u*3;l.push(M-3,M,M-2,M-2,M,M+1,M-2,M+1,M-1,M-1,M+1,M+2)}}let h=new fe;h.setAttribute("position",new Bt(a,3)),h.setIndex(l),e.add(new ce(h,t))}}scatter(t,e,i=ir){let n=new Ci(t.geometry(),i,e.length),r=new ye,o=new gt;return e.forEach(([a,l,c,h=0],u)=>{r.position.set(a,ae(a,l)-.1,l),r.rotation.set(h,Ce(u,3)*6.28,h),r.scale.setScalar(c),r.updateMatrix(),n.setMatrixAt(u,r.matrix);let d=.8+Ce(u,4)*.4;n.setColorAt(u,o.setRGB(d,d,d))}),n.castShadow=n.receiveShadow=!0,this.scene.add(n),n}veins(){let t=(n,r,o)=>{let a=new Ci(n,r,o);return a.castShadow=!0,a.visible=!1,this.scene.add(a),a},e=new ye,i=30*to.length;this.oreM=[t(new Fn(.55,0),new Bn({color:"#75695f",flatShading:!0}),i),t(new Ys(.26,0),dh,i)],this.ore=[],to.forEach(([n,r,o,a],l)=>{for(let c=0;c<30;c++){let h=Ce(c,l+20)*6.28,u=Math.sqrt(Ce(l+30,c))*o*.8,d=n+Math.cos(h)*u,f=r+Math.sin(h)*u,m=ae(d,f),x=m<.8||Ce(c,l+50)>.4+a*.6?0:.7+Ce(c,l+40)*.8,g=l*30+c;this.ore.push([d,f]),e.position.set(d,m+.1,f),e.rotation.set(c,c*2,0),e.scale.setScalar(x),e.updateMatrix(),this.oreM[0].setMatrixAt(g,e.matrix),e.position.y+=.5*x,e.position.x+=.25,e.updateMatrix(),this.oreM[1].setMatrixAt(g,e.matrix)}})}reset(t){for(let e of[this.meshes,this.shipM,this.boatM]){for(let i of e.values())this.scene.remove(i),i.scaf&&this.scene.remove(i.scaf);e.clear()}for(let e of[...this.rubbles,...this.beached])this.scene.remove(e);this.rubbles=[],this.beached=[],this.corpses=[],this.eye=null,this.resKey=null;for(let e of this.oreM)e.visible=t.mission>=2}plants(){this.palmM=this.scatter(Yr,us),this.treeM=this.scatter(Na,Xn,$r)}clearTrees(t){let e=new ka().makeScale(0,0,0);for(let[i,n]of[[Xn,this.treeM],[us,this.palmM],[this.ore,this.oreM[0]],[this.ore,this.oreM[1]]]){let r=!1;i.forEach((o,a)=>{Math.abs(o[0]-t.x)<t.w/2+1.3&&Math.abs(o[1]-t.z)<t.d/2+1.3&&(n.setMatrixAt(a,e),r=!0)}),r&&(n.instanceMatrix.needsUpdate=!0)}}clouds(){let t=[];[[-190,62,-330,1.5],[150,70,-350,1.7],[40,88,-380,1.2],[235,48,-330,1.1],[-60,50,-400,1.2],[-320,70,-100,1.6],[320,66,40,1.4],[-120,74,360,1.5],[160,60,340,1.3]].forEach(([n,r,o,a],l)=>{for(let c=0;c<16;c++){let h=Ce(c,l),u=Ce(l+9,c),d=1-Math.abs(c%8-3.5)/4.4,f=c>7?1:0;t.push([n+(c%8-3.5)*9*a+(h-.5)*7,r+f*d*5*a+(u-.5)*3,o+(u-.5)*16,(6+h*5)*a*(.45+d*.65)])}}),this.cloudMat=new xn({color:"#ffd8c0",emissive:"#c8705c",emissiveIntensity:.35,roughness:1,fog:!1,flatShading:!1});let e=new Ci(new On(1,3),this.cloudMat,t.length),i=new ye;t.forEach(([n,r,o,a],l)=>{i.position.set(n,r,o),i.scale.set(a*1.25,a*.72,a),i.updateMatrix(),e.setMatrixAt(l,i.matrix)}),e.frustumCulled=!1,this.scene.add(e)}people(){let t=(e,i=220,n=!1)=>{let r=new se;e(r);let o=new Ci(r.geometry(),$r,i);return o.castShadow=!0,o.frustumCulled=!1,o.count=0,n&&o.setColorAt(0,new gt("#fff")),this.scene.add(o),o};this.P={torso:t(e=>{e.cyl(.17,.24,.44,"#fff",0,.36,0,8),e.box(.4,.07,.3,"#4a3020",0,.4,0,0,0,0,0)},220,!0),head:t(e=>{e.add(new Fe(.17,9,7),"#d19a6c",0,.95,0)}),leg:t(e=>e.box(.13,.38,.15,"#4b3a30",0,-.36,0),440),arm:t(e=>{e.box(.1,.34,.12,"#fff",0,-.33,0,0,0,0,0),e.box(.1,.09,.11,"#d19a6c",0,-.41,0)},440,!0),straw:t(e=>{e.cyl(.31,.31,.04,"#e3c474",0,1.03,0,10),e.cyl(.11,.17,.16,"#e3c474",0,1.05,0,8)}),tricorn:t(e=>{e.add(new pe(.32,.24,.1,3),"#1d1b22",0,1.07,0,0,Math.PI),e.cyl(.12,.17,.12,"#1d1b22",0,1.08,0,8)}),hood:t(e=>{e.add(new je(.27,.5,8),"#2c2836",0,1.02,-.03),e.cyl(.2,.36,.5,"#2c2836",0,.34,-.02,8)},4),bandana:t(e=>{e.add(new Fe(.185,9,5,0,6.3,0,1.4),"#e8b62e",0,.98,0),e.box(.08,.16,.05,"#e8b62e",.05,.82,-.17)}),shako:t(e=>{e.cyl(.19,.17,.27,"#27366b",0,1.02,0,9),e.cyl(.2,.2,.04,"#e8c34a",0,1.27,0,9),e.cyl(.03,.05,.16,"#d3202c",0,1.3,0,5)}),cap:t(e=>{e.cyl(.2,.17,.1,"#d3202c",0,1.05,0,9)}),musket:t(e=>{e.box(.05,.07,.95,"#6b4529",0,0,.1),e.cyl(.02,.025,.8,"#33343a",0,-.4,.55,6,Math.PI/2)}),cutlass:t(e=>{e.box(.035,.08,.62,"#dfe5ea",0,0,.36),e.box(.12,.12,.05,"#d9a441",0,-.02,.05)}),fork:t(e=>{e.box(.04,.04,1.2,"#8a5a30",0,0,.3);for(let i of[-.09,0,.09])e.box(.02,.02,.25,"#555",i,0,1)}),hammer:t(e=>{e.box(.04,.04,.45,"#8a5a30",0,0,.2),e.box(.18,.1,.1,"#777c84",0,-.03,.42)}),rod:t(e=>e.box(.025,.025,1.5,"#8a5a30",0,0,.7),40),rum:t(e=>{e.cyl(.19,.19,.42,"#8a5a30",0,-.21,0,9),e.cyl(.205,.205,.05,"#3b3230",0,.08,0,9),e.cyl(.205,.205,.05,"#3b3230",0,-.13,0,9)}),sugar:t(e=>e.add(new Fe(.24,7,5).scale(1.2,.8,1),"#f1e8d2",0,0,0)),timber:t(e=>{for(let i of[-.12,.1])e.add(new pe(.09,.09,1.1,7),"#9a6a3a",i,0,0,Math.PI/2)}),gold:t(e=>{e.box(.42,.22,.32,"#7d5230",0,-.12,0);for(let[i,n]of[[-.1,0],[.09,.05],[0,-.07]])e.add(new Fn(.11,0),"#ffc93a",i,.13,n)}),fruit:t(e=>{e.box(.42,.2,.3,"#a87a44",0,-.12,0);for(let i of[-.12,0,.12])e.add(new je(.06,.34,5),"#f7d23e",i,.1,0,1.2)}),food:t(e=>{e.box(.42,.2,.3,"#a87a44",0,-.12,0);for(let i of[-.1,.08])e.add(new je(.07,.34,4),"#a9c4d4",i,.1,0,1.3)})},this.tmp={a:new ka,b:new ka,c:new ka,q:new bi,e:new Je,v:new Kr,s:new Kr,col:new gt}}inst(t,e,i){let n=this.P[t];n.count>=n.instanceMatrix.count||(n.setMatrixAt(n.count,e),i&&n.setColorAt(n.count,this.tmp.col.set(i)),n.count++)}joint(t,e,i,n,r,o=0){let a=this.tmp;return a.b.makeRotationFromEuler(a.e.set(r,0,o)),a.b.setPosition(e,i,n),a.c.multiplyMatrices(t,a.b)}person(t,e,i,n,r,o,a=0){let l=this.tmp,c=qx[t],h=c[0][(e.look||0)%c[0].length],u=1.8,d=e.walk&&!a,f=this.time*(t==="villager"?9:11)+e.id*1.7,m=d?Math.sin(f):0;l.q.setFromEuler(l.e.set(-a*1.5,o,0,"YXZ")),l.a.compose(l.v.set(i,n+(d?Math.abs(Math.cos(f))*.06:0)+a*.15,r),l.q,l.s.setScalar(u));let x=l.a;this.inst("torso",x,h),this.inst("head",x),this.inst(c[1],x),this.inst("leg",this.joint(x,.09,.38,0,m*.75)),this.inst("leg",this.joint(x,-.09,.38,0,-m*.75));let g=-m*.6,p=m*.6,w=c[2],M=this.simTime-(e.swing??-9);e.carry?(g=p=-2.75,this.inst(e.carry,this.joint(x,0,1.32,0,0)),w=null):e.act==="melee"?p=M<.3?-2.4+M*6:-1.6:e.act==="aim"?p=g=-1.5:w==="musket"?p=-.95:e.act==="hammer"||e.act==="chop"?(p=-1.4+Math.sin(this.time*8+e.id)*.9,w="hammer"):e.act==="fish"&&(p=g=-1.1+Math.sin(this.time*1.5+e.id)*.15,w="rod"),this.inst("arm",this.joint(x,.23,.78,0,g,.1),h);let y=this.joint(x,-.23,.78,0,p,-.1);this.inst("arm",y,h),w&&!a&&(l.b.makeRotationX(e.act==="aim"?1.5:w==="musket"?-.2:1.1),l.b.setPosition(0,-.36,0),l.b.premultiply(y),this.inst(w,l.b))}overlays(){let t=(l,c)=>new ri({color:l,transparent:!0,opacity:c,depthWrite:!1,side:ui,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4}),e=(l,c,h)=>{let u=new Ci(l,c,h);return u.count=0,u.frustumCulled=!1,this.fx.add(u),u},i=new ha(.42,.56,18).rotateX(-Math.PI/2);this.rings=e(i,t("#8dff6a",.95),80),this.foeRings=e(i,t("#ff3b2e",.75),120),this.cellsOK=e(new fi(1.86,1.86).rotateX(-Math.PI/2),t("#6dff7a",.45),300),this.cellsBad=e(new fi(1.86,1.86).rotateX(-Math.PI/2),t("#ff4a3a",.5),300),this.ballM=new Ci(new Fe(.34,10,8),new xn({color:"#1a1a1e",roughness:.5}),40),this.ballM.count=0,this.ballM.frustumCulled=!1,this.scene.add(this.ballM),this.loops={};for(let[l,c]of[["range","#ffe28a"],["soil","#ffe28a"],["pick","#ffffff"]]){let h=new fe;h.setAttribute("position",new Re(new Float32Array(291),3));let u=new aa(h,new Ur({color:c,fog:!1,depthTest:!1,transparent:!0,opacity:.9}));u.frustumCulled=!1,u.visible=!1,this.fx.add(u),this.loops[l]=u}this.arrow=new ce(new je(.9,2,4).rotateX(Math.PI),new ri({color:new gt(2.4,1.7,.3),fog:!1})),this.arrow.visible=!1,this.fx.add(this.arrow),this.flags=[];let n=new se;n.flag(0,0,0,3.2,"#ffffff",1.4),this.flagKit=n;for(let l=0;l<9;l++){let c=n.group();c.visible=!1,this.scene.add(c),this.flags.push(c)}this.ghostMat=new ri({color:"#8dff9a",transparent:!0,opacity:.45,depthWrite:!1});let r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d");for(let l=0;l<26;l++){let c=l*2.4,h=30*Math.sqrt(l/26),u=64+Math.cos(c)*h,d=64+Math.sin(c)*h,f=o.createRadialGradient(u,d,0,u,d,30),m=255-Math.max(0,d-50)*1.6|0;f.addColorStop(0,`rgba(${m},${m},${m},.34)`),f.addColorStop(1,`rgba(${m},${m},${m},0)`),o.fillStyle=f,o.fillRect(0,0,128,128)}let a=new la(r);a.colorSpace=hi;for(let l=0;l<340;l++){let c=new sa(new Lr({map:a,transparent:!0,depthWrite:!1,fog:!1}));c.visible=!1,this.fx.add(c),this.parts.push({s:c,life:0})}this.partI=0;for(let l=0;l<24;l++){let c=new ce(new wi(.05,.05,1),new ri({color:new gt(3,2.2,1),transparent:!0}));c.visible=!1,this.fx.add(c),this.tracers.push({m:c,t:0})}}puff(t,e,i,n={}){let r=this.parts[this.partI=(this.partI+1)%this.parts.length],o=a=>(Math.random()-.5)*a;Object.assign(r,{life:n.life||2,max:n.life||2,vx:(n.vx||0)+o(n.spread||.5),vy:(n.vy??1.2)+o(.4),vz:(n.vz||0)+o(n.spread||.5),r0:n.r0||.8,r1:n.r1||2.4,op:n.op||.7,g:n.g||0}),r.s.position.set(t+o(n.jit||.4),e,i+o(n.jit||.4)),r.s.material.color.set(n.color||"#cfc4bb"),n.hot&&r.s.material.color.multiplyScalar(n.hot),r.s.material.blending=n.add?Hs:Pn,r.s.material.rotation=Math.random()*6,r.s.visible=!0}loop(t,e,i,n,r=n){let o=this.loops[t];if(!n){o.visible=!1;return}let a=o.geometry.attributes.position;for(let l=0;l<97;l++){let c=l/96*Math.PI*2,h=e+Math.cos(c)*n,u=i+Math.sin(c)*r;a.setXYZ(l,h,Math.max(.2,xe(h,u))+.35,u)}a.needsUpdate=!0,o.visible=!0}model(t,e=0){let i=t+(t==="shack"?e%6:"");this.kits[i]||(this.kits[i]=t==="shack"?ji.shack(e%6):t==="cannon"?ji.cannonBase():ji[t]());let n=this.kits[i].group(),r=new Mi,o=Xx[t];o&&(n.position.set(o[0],0,o[1]),n.scale.setScalar(o[2])),r.add(n);let a=qt[t];if(["tavern","distillery","barracks","mansion","lumber"].includes(t)){let h=new ce(this.box1||=new wi(1,1,1),this.stone||=new xn({color:"#8c8074",roughness:.95}));h.scale.set(a.w*.94,3,a.d*.9),h.position.y=-1.52,h.receiveShadow=!0,r.add(h)}if(t==="goldmine"){let h=new ce(this.box1||=new wi(1,1,1),this.dirt||=new Bn({color:"#7b6a57"}));h.scale.set(6,7,6),h.position.y=-3.5,h.receiveShadow=h.castShadow=!0,r.add(h)}if(t==="plantation"){this.caneG||=Ua.geometry();let h=[];for(let f=-3;f<=3;f++)for(let m=0;m<11;m++){let x=-4.6+m*.9,g=f*1.1;x<-1&&g<-1||h.push([x,g])}let u=new Ci(this.caneG,ir,h.length),d=new ye;h.forEach(([f,m],x)=>{d.position.set(f+(Ce(x,7)-.5)*.3,0,m),d.rotation.y=x,d.scale.setScalar(.8+Ce(x,8)*.35),d.updateMatrix(),u.setMatrixAt(x,d.matrix)}),u.castShadow=u.receiveShadow=!0,r.add(u)}if(t==="banana"){this.banG||=Zr.geometry();let h=[[-2.4,-2.5],[-.2,-2.7],[2.2,-2.4],[-2.6,-.4],[-.1,-.3],[2.5,.1],[2.3,2.4]],u=new Ci(this.banG,ir,h.length),d=new ye;h.forEach(([f,m],x)=>{d.position.set(f,0,m),d.rotation.y=x*1.7,d.scale.setScalar(1.15+Ce(x,9)*.4),d.updateMatrix(),u.setMatrixAt(x,d.matrix)}),u.castShadow=u.receiveShadow=!0,r.add(u)}if(t==="cannon"){this.kits.gun||=ji.cannonGun();let h=this.kits.gun.group();h.position.y=7.7,r.add(h),r.gun=h}let l=new Mi,c=t==="gate"?1:t==="plantation"||t==="banana"?.94:.85;return r.scale.set(c,.85,c),l.add(r),l.gun=r.gun,l}decor(){let t=(r,o,a,l,c,h=1)=>{let u=r.group();return u.position.set(o,a,l),u.rotation.y=c,u.scale.setScalar(h),this.scene.add(u),u};t(ji.dock(),2,1.35,27,0),this.pirate=t(La({}),17,0,43.5,-.62),this.sloop=t(La({L:9,W:2.8,hull:"#8a5a34",band:"#4fa79c",sail:"#f3e3c0",flag:"#c02336",masts:1}),-12,0,43,2.5),this.spanish=La({hull:"#4a3530",band:"#e8dcc0",sail:"#f7ecd6",flag:"#c9252b"}),this.boatKit=ji.rowboat(),this.rubbleKit=ji.rubble(),this.scaffoldKit=ji.scaffold(),this.merchant=t(this.spanish,-6,0,78,1.35,.95),this.merchant.visible=!1,this.beached=[],this.wallM=new Ci(ji.wall().geometry(),$r,700),this.wallM.count=0,this.wallM.castShadow=this.wallM.receiveShadow=!0,this.wallM.frustumCulled=!1,this.wallM.setColorAt(0,new gt("#fff")),this.scene.add(this.wallM);let e=new se,i=(r,o,a)=>{let l=ae(r,o);a((c,h,u,d,f=0,m=0,x=0,...g)=>e.box(c*1.3,h*1.3,u*1.3,d,r+f*1.3,l+m*1.3,o+x*1.3,...g),r,l,o)};for(let[r,o,a]of[[6.5,14.5,"#d9534a"],[7,10.6,"#3f8fb5"]])i(r,o,l=>{for(let c of[-1,1])for(let h of[-.6,.6])l(.1,1.7,.1,"#6b4529",c,0,h);l(2.3,.12,1.5,"#a87a44",0,.8,0);for(let c=0;c<5;c++)l(.48,.06,1.8,c%2?"#fff3dc":a,-.96+c*.48,1.72,0,.12);for(let c=0;c<4;c++)l(.3,.22,.3,["#e8b62e","#7fae3c","#d9534a","#e88a3c"][c],-.8+c*.5,.92,0)});i(-3,14.6,r=>{r(1.6,.15,1,"#93683c",0,.5,0);for(let o of[-1,1])e.add(new pe(.55,.55,.13,12),"#5b3a24",-3,ae(-3,14.6)+.55,14.6+o*.75,Math.PI/2);r(.6,.5,.6,"#b08048",-.2,.65,0),r(1.4,.07,.07,"#6b4529",1.4,.5,.3),r(1.4,.07,.07,"#6b4529",1.4,.5,-.3)});let n=e.group();this.scene.add(n),this.decorG=n}thumbs(){let t=this.renderer,e=new Ir,i=new Ve(30,1.3,.1,200);this.thumb={},t.setPixelRatio(1),t.setSize(156,120),t.setClearColor(0,0);let n=new Br("#ffe2b8",3.4);n.position.set(5,8,7),e.add(n,new Or("#cfe4ff","#8a7558",1.8)),e.background=new gt("#2c5a63");for(let r of Object.keys(qt)){if(r==="dock")continue;let o=r==="wall"?new Mi:this.model(r,1);if(r==="wall")for(let h=-1;h<=1;h++){let u=new ce(this.wallM.geometry,ir);u.position.x=h*2,o.add(u)}e.add(o);let a=qt[r],l=Math.max(a.w,a.d,{watchtower:13,cannon:11,wall:6,gate:7,shack:5.5}[r]||0)*1.35,c={watchtower:7.5,cannon:5,gate:3.6,mansion:6,tavern:4}[r]||2.2;i.position.set(l*.8,c+l*.75,l*1.35),i.lookAt(0,c,0),t.render(e,i),this.thumb[r]=this.el.toDataURL("image/png"),e.remove(o)}}quality(t){this.q=t;let e=t==="high",i=t==="low";if(this.renderer.setPixelRatio(i?Math.min(devicePixelRatio,1)*(this.lowScale||1):Math.min(devicePixelRatio,e?1.5:1)),this.renderer.shadowMap.type=e?va:ya,this.renderer.shadowMap.autoUpdate=!1,this.shadowEvery=e?2:i?5:3,this.sun.shadow.mapSize.setScalar(e?4096:2048),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.scene.traverse(n=>{if(n.material)for(let r of[n.material].flat())r.needsUpdate=!0}),this.glow=i?.5:1,fh.color.setRGB(3.2*this.glow,1.75*this.glow,.6*this.glow*(i?.7:1)),this.composer?.dispose(),this.composer=null,!i){let n=this.composer=new Ra(this.renderer,new Ie(4,4,{type:Ge,samples:e?4:2}));if(n.addPass(new Ca(this.scene,this.camera)),e){let r=new qr(this.scene,this.camera,4,4);r.updateGtaoMaterial({radius:1.6,distanceExponent:1.5,thickness:1.5,scale:1.1}),r.blendIntensity=.85;let o=r.overrideVisibility.bind(r);r.overrideVisibility=()=>{o(),this.fx.visible=!1},n.addPass(r)}n.addPass(new tr(new pt(4,4),.38,.55,1.05)),n.addPass(new Da)}this.resize()}resize(){let t=innerWidth,e=innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e))}lookout(t){let e=this.cam,i=t.y??Math.max(0,ae(t.x,t.z)),n=t.type==="mansion",r=n||t.type==="dock"?Math.PI:Math.atan2(-t.x,-t.z),o={tavern:9,distillery:7,watchtower:15,cannon:9,gate:7,wall:4.8,barracks:6,plantation:2,banana:3.5,dock:3}[t.type]||5.5;e.x=Rt(t.x,-80,80),e.z=Rt(t.z,-50,75),this.eye={b:t,x:t.x,y:n?i+8:i+o*.85+2.5,z:n?t.z+t.d/2+3:t.z,yaw:r,tilt:-.1,ny:r,nt:-.1,cx:e.x,cz:e.z,cd:e.dist,cy:e.yaw}}updateCam(t){let e=this.cam,i=this.now,n=1-Math.exp(-t*10);e.x=Rt(e.x,-80,80),e.z=Rt(e.z,-50,75),e.dist=Rt(e.dist,18,150),e.pitch=Rt(e.pitch,.04,1.35);for(let f of["x","z","dist","yaw","pitch"])i[f]+=(e[f]-i[f])*n;let r=Rt(ae(i.x,i.z),0,12),o=Math.cos(i.pitch)*i.dist,a=i.x+Math.sin(i.yaw)*o,l=i.z+Math.cos(i.yaw)*o,c=r+Math.sin(i.pitch)*i.dist;c=Math.max(c,ae(a,l)+4),this.shake=Math.max(0,this.shake-t*1.6);let h=this.shake*.5;this.camera.position.set(a+(Math.random()-.5)*h,c+(Math.random()-.5)*h,l),this.camera.lookAt(i.x,r+2,i.z);let u=this.eye;u&&(u.yaw-=e.yaw-u.cy,e.yaw=u.cy,u.b.gone||e.x!==u.cx||e.z!==u.cz||e.dist!==u.cd?u=this.eye=null:(u.ny+=(u.yaw-u.ny)*n,u.nt+=(u.tilt-u.nt)*n,this.lastEye=u)),this.up=this.lastEye?Rt((this.up||0)+(u?1:-1)*Math.max(0,t)*1.8,0,1):0;let d=36+16*this.up;if(d!==this.camera.fov&&(this.camera.fov=d,this.camera.updateProjectionMatrix()),this.up){let f=this.lastEye,m=this.up*this.up*(3-2*this.up),x=this.camera.quaternion.clone(),g=this.camera.position.clone(),p=Math.cos(f.nt);this.camera.position.set(f.x,f.y,f.z),this.camera.lookAt(f.x-Math.sin(f.ny)*p,f.y+Math.sin(f.nt),f.z-Math.cos(f.ny)*p),this.camera.quaternion.slerpQuaternions(x,this.camera.quaternion.clone(),m),this.camera.position.lerpVectors(g,this.camera.position.clone(),m)}this.camera.updateMatrixWorld()}ray(t,e){let i=this.rc||=new xa;return i.setFromCamera(new pt(t/innerWidth*2-1,1-e/innerHeight*2),this.camera),i.ray}ground(t,e){let i=this.ray(t,e),n=new Kr,r=0;for(let o=2;o<500;o+=1.2){if(i.at(o,n),n.y<=Math.max(0,xe(n.x,n.z))){let a=r,l=o;for(let c=0;c<10;c++){let h=(a+l)/2;i.at(h,n),n.y<=Math.max(0,xe(n.x,n.z))?l=h:a=h}return i.at(l,n),{x:n.x,z:n.z}}r=o}return null}building(t,e,i){let n=this.ray(e,i),r=new Bi,o=new Kr,a=null,l=1e9,c={mansion:12,tavern:9,distillery:6,watchtower:15,cannon:9,wall:4.8,gate:7,barracks:5,plantation:2,banana:3};for(let u of t.buildings){let d=u.type==="wall"||u.type==="gate"?0:.06*Math.min(u.w,u.d);if(r.min.set(u.x-u.w/2+d,u.y-1,u.z-u.d/2+d),r.max.set(u.x+u.w/2-d,u.y+(c[u.type]||4.5)*.85,u.z+u.d/2-d),n.intersectBox(r,o)){let f=o.distanceTo(this.camera.position);f<l&&(l=f,a=u)}}let h=this.ground(e,i);return!a&&h&&Math.abs(h.x-2)<7&&h.z>27&&h.z<50&&(Math.abs(h.x-2)<2.5||h.z>44)?t.dock:a}project(t,e,i){let n=this.tmp.v.set(t,e,i).project(this.camera);return{x:(n.x+1)/2*innerWidth,y:(1-n.y)/2*innerHeight,on:n.z<1&&Math.abs(n.x)<1.05&&Math.abs(n.y)<1.05,behind:n.z>1}}event(t){if(t.type==="shot"){let e=t.tx-t.x,i=t.tz-t.z,n=Math.hypot(e,i)||1,r=t.y+1.5;this.puff(t.x+e/n,r,t.z+i/n,{life:1.1,r0:.5,r1:1.7,vx:e/n*1.4,vz:i/n*1.4,vy:.4,op:.75,color:"#efe9e0"}),this.puff(t.x+e/n,r,t.z+i/n,{life:.1,r0:1,r1:1.2,color:"#ffb84a",hot:3,add:!0,op:1,jit:0});let o=this.tracers.find(a=>a.t<=0);o&&(o.t=.09,o.m.position.set((t.x+t.tx)/2,(r+t.ty+1)/2,(t.z+t.tz)/2),o.m.scale.z=n*.8,o.m.lookAt(t.tx,t.ty+1,t.tz),o.m.visible=!0)}else if(t.type==="cannon"){let e=t.tx-t.x,i=t.tz-t.z,n=Math.hypot(e,i)||1;for(let r=0;r<6;r++)this.puff(t.x+e/n*2,t.y,t.z+i/n*2,{life:1.8,r0:1,r1:3.6,vx:e/n*(2+r),vz:i/n*(2+r),vy:.5,op:.8,color:"#e9e2d8"});this.puff(t.x+e/n*2,t.y,t.z+i/n*2,{life:.14,r0:2.5,r1:3,color:"#ffa040",hot:4,add:!0,op:1})}else if(t.type==="boom")if(t.wet)for(let e=0;e<9;e++)this.puff(t.x,.4,t.z,{life:1,r0:.7,r1:2,vy:7,g:13,spread:3,op:.85,color:"#e8f6f8"});else{for(let i=0;i<8;i++)this.puff(t.x,t.y+.6,t.z,{life:1.6,r0:1,r1:3.4,vy:2.4,spread:4,op:.8,color:i%2?"#6d5f55":"#a08d78"});for(let i=0;i<3;i++)this.puff(t.x,t.y+.8,t.z,{life:.25,r0:2,r1:3.4,color:"#ff8a30",hot:4,add:!0,op:1});this.blast.position.set(t.x,t.y+3,t.z),this.blast.intensity=160;let e=Math.hypot(t.x-this.now.x,t.z-this.now.z);e<45&&(this.shake=Math.min(1,this.shake+.5*(1-e/45)))}else if(t.type==="death")this.corpses.push({...t,t:0,id:Math.random()*99|0,yaw:t.yaw||Math.random()*6}),this.puff(t.x,(t.y||0)+.8,t.z,{life:.6,r0:.4,r1:1.2,color:"#a8372c",op:.6});else if(t.type==="collapse"){let e=t.b;for(let i=0;i<16;i++)this.puff(e.x+(Math.random()-.5)*e.w,e.y+1,e.z+(Math.random()-.5)*e.d,{life:2.6,r0:1.4,r1:5,vy:1.6,spread:3,op:.85,color:"#a99a88"});if(e.type!=="wall"){let i=this.rubbleKit.group();i.position.set(e.x,e.y,e.z),i.scale.set(e.w/4.5,1,e.d/4.5),this.scene.add(i),this.rubbles.push(i)}this.shake=Math.min(1,this.shake+.3)}else if(t.type==="landed"){let e=this.boatKit.group();e.position.set(t.x,Math.max(0,ae(t.x,t.z)),t.z),e.rotation.y=t.yaw,e.scale.setScalar(1.6),this.scene.add(e),this.beached.push(e)}else if(t.type==="sunk")for(let e=0;e<10;e++)this.puff(t.x,.5,t.z,{life:1.2,r0:.6,r1:2.2,vy:6,g:12,spread:4,color:e%3?"#e8f6f8":"#7a5636"});else if(t.type==="built")for(let e=0;e<6;e++)this.puff(t.b.x+(Math.random()-.5)*t.b.w,t.b.y+.5,t.b.z+(Math.random()-.5)*t.b.d,{life:1,r0:.7,r1:2,color:"#e8d9b8",op:.5})}sync(t,e,i,n){this.time+=i,this.simTime=t.time;let r=this.time;this.waterU.t.value=3+r,this.updateCam(i);let o=t.phase==="siege"?1:t.phase==="prep"?.25:0;this.mood+=(o-this.mood)*Math.min(1,i*.4);let a=this.mood;this.skyU.mood.value=a,this.sun.intensity=te(3.6,2.3,a),this.sun.color.set("#ffd09a").lerp(this.tmp.col.set("#ff9a62"),a),this.hemi.intensity=te(1.25,.95,a),this.scene.fog.color.set("#f3b98c").lerp(this.tmp.col.set("#6d3d38"),a),this.waterU.mood.value=a,this.cloudMat.color.set("#ffd8c0").lerp(this.tmp.col.set("#6a4a50"),a),this.cloudMat.emissiveIntensity=te(.35,.12,a),this.nightK+=((t.night?1:0)-this.nightK)*Math.min(1,i*.5);let l=this.nightK<.002?0:this.nightK,c=(d,f)=>d.lerp(this.tmp.col.set(f),l);this.skyU.night.value=this.waterU.night.value=l,this.sun.intensity=te(this.sun.intensity,1.25,l),c(this.sun.color,"#a9c4ff"),this.hemi.intensity=te(this.hemi.intensity,.95,l),c(this.hemi.color.set("#a9cdf2"),"#5f82c4"),c(this.scene.fog.color,"#1b2a44"),c(this.cloudMat.color,"#28344f"),this.cloudMat.emissiveIntensity*=1-l*.9,this.crater.intensity=420+Math.sin(r*3)*60,this.blast.intensity*=Math.exp(-i*9),this.lava.color.setRGB(4.2+Math.sin(r*2)*.5,.95+Math.sin(r*2.3)*.12,.12).multiplyScalar(this.glow);let h=(d,f)=>{d.position.y=Math.sin(r*.9+f)*.16,d.rotation.z=Math.sin(r*.7+f)*.022};h(this.pirate,0),h(this.sloop,2),this.merchant.visible=t.phase==="offer"||this.merchant.visible&&this.merchant.position.x<160,this.merchant.visible&&(h(this.merchant,4),t.phase!=="offer"&&(this.merchant.position.x+=i*7)),this.syncBuildings(t,i),this.syncPeople(t,e,i,n),this.syncShips(t,e,i),Math.random()<i*3.4&&this.puff(en,33,nn,{life:14,r0:5,r1:19,vx:-2.6-Math.random(),vy:2.6,spread:.8,jit:4,op:.5,color:a>.5?"#4a3a42":"#6d5560"});for(let d of this.parts){if(d.life<=0)continue;if(d.life-=i,d.life<=0){d.s.visible=!1;continue}let f=1-d.life/d.max;d.vy-=d.g*i,d.s.position.x+=d.vx*i,d.s.position.y+=d.vy*i,d.s.position.z+=d.vz*i,d.s.scale.setScalar(te(d.r0,d.r1,Math.sqrt(f))*1.5),d.s.material.opacity=d.op*Math.min(1,f*8+.3)*(1-f)}for(let d of this.tracers)d.t>0&&(d.t-=i,d.t<=0&&(d.m.visible=!1));let u=this.obj||=new ye;this.ballM.count=Math.min(40,t.balls.length),t.balls.slice(0,40).forEach((d,f)=>{let m=Math.min(1,(d.t+e*.1)/d.T);u.position.set(te(d.x,d.tx,m),te(d.y,d.ty,m)+Math.sin(m*Math.PI)*d.T*5,te(d.z,d.tz,m)),u.scale.setScalar(1),u.rotation.set(0,0,0),u.updateMatrix(),this.ballM.setMatrixAt(f,u.matrix)}),this.ballM.instanceMatrix.needsUpdate=!0}syncBuildings(t,e){let i=this.time,n=0,r=this.obj||=new ye,o=this.tmp.col,a=null;for(let l of t.buildings){if(l.type==="wall"){l.cleared||(l.cleared=!0,this.clearTrees(l)),r.position.set(l.x,l.y-(1-l.progress)*3.6,l.z),r.rotation.set(0,0,0),r.scale.set(1,3.6/4.2,1),r.updateMatrix(),this.wallM.setMatrixAt(n,r.matrix);let u=.45+.55*l.hp/l.max;this.wallM.setColorAt(n++,o.setRGB(u,u,u));continue}let c=this.meshes.get(l.id);if(!c&&(c=this.model(l.type,l.id),c.position.set(l.x,l.y,l.z),c.rotation.y=l.rot*Math.PI/2,this.scene.add(c),this.meshes.set(l.id,c),this.clearTrees(l),!l.done)){let u=this.scaffoldKit.group();u.scale.set(l.w*.88,Math.min(7,3+qt[l.type].time*.17),l.d*.88),u.position.set(l.x,l.y,l.z),this.scene.add(u),c.scaf=u}if(!l.done)c.scale.set(1,.08+.92*l.progress,1);else{c.scaf&&(this.scene.remove(c.scaf),c.scaf=null,c.pop=.35),c.pop=Math.max(0,(c.pop||0)-e);let u=1+Math.sin(c.pop*9)*c.pop*.35;c.scale.set(1,u,1)}if(c.gun&&l.aim!==void 0){let u=l.aim-c.rotation.y-c.gun.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),c.gun.rotation.y+=u*Math.min(1,e*8)}let h=l.done&&l.hp<l.max*.55;if((l.fire>0||h)&&Math.random()<e*(l.fire>0?9:2)){let u=l.x+(Math.random()-.5)*l.w*.7,d=l.z+(Math.random()-.5)*l.d*.7,f=l.y+2+Math.random()*2;this.puff(u,f+1,d,{life:2.6,r0:1,r1:3.6,vx:-.8,vy:2.4,color:"#3a3335",op:.65}),l.fire>0&&(this.puff(u,f,d,{life:.6,r0:1.5,r1:.6,vy:2.6,color:"#ff7a1e",hot:3,add:!0,op:.95}),this.puff(u,f-.6,d,{life:.5,r0:1.2,r1:.4,vy:2,color:"#ffc23a",hot:3,add:!0,op:.9}))}if(l.done&&l.type==="tavern"&&(a=l,Math.random()<e*1.6&&this.puff(l.x+2.4*.85,l.y+9.6*.85,l.z-2*.85,{life:3,r0:.4,r1:1.7,vx:-.8,vy:1.2,op:.45})),l.done&&l.type==="distillery"&&l.busy&&(l.busy=Math.max(0,l.busy-e*.3),Math.random()<e*3)){let u=l.rot*Math.PI/2,d=-3.1*.85,f=-1.7*.85;this.puff(l.x+d*Math.cos(u)+f*Math.sin(u),l.y+8.8*.85,l.z-d*Math.sin(u)+f*Math.cos(u),{life:4,r0:.6,r1:2.8,vx:-1.2,vy:1.5,op:.55,color:"#a8979a"})}l.done&&l.type==="goldmine"&&Math.random()<e*.8&&this.puff(l.x+(Math.random()-.5)*3,l.y+2.6,l.z+1,{life:.5,r0:.15,r1:.5,vy:.3,color:"#ffd860",hot:3,add:!0,op:.9}),l.done&&l.type==="mansion"&&c.scaf&&(c.scaf=null)}for(let[l,c]of this.meshes)t.buildings.some(h=>h.id===l)||(this.scene.remove(c),c.scaf&&this.scene.remove(c.scaf),this.meshes.delete(l));this.wallM.count=n,this.wallM.instanceMatrix.needsUpdate=!0,this.wallM.instanceColor&&(this.wallM.instanceColor.needsUpdate=!0),a?(this.tavernL.position.set(a.x,a.y+3,a.z+4.4),this.tavernL.intensity=a.rum>0?45:14):this.tavernL.intensity=0}syncPeople(t,e,i,n){for(let h in this.P)this.P[h].count=0;let r=0,o=0,a=this.obj,l=n?.selected;if(t.rat){let h=t.rat;this.person("rat",h,te(h.px,h.x,e),t.topY(h.x,h.z),te(h.pz,h.z,e),h.yaw)}for(let h of t.villagers)h.inside||this.person("villager",h,te(h.px,h.x,e),h.y,te(h.pz,h.z,e),h.yaw);for(let h of t.units){let u=te(h.px,h.x,e),d=te(h.pz,h.z,e),f=()=>(a.position.set(u,h.y+.12,d),a.rotation.set(0,0,0),a.scale.setScalar(1.6),a.updateMatrix(),a.matrix);this.person(h.type,h,u,h.y,d,h.yaw),h.side==="e"?o<120&&this.foeRings.setMatrixAt(o++,f()):l?.has(h.sq)&&r<80&&this.rings.setMatrixAt(r++,f())}this.rings.count=r,this.foeRings.count=o,this.rings.instanceMatrix.needsUpdate=this.foeRings.instanceMatrix.needsUpdate=!0;for(let h of this.corpses)h.t+=i,this.person(h.kind,h,h.x,xe(h.x,h.z)-Math.max(0,h.t-12)*.15,h.z,h.yaw,Math.min(1,h.t*3));this.corpses=this.corpses.filter(h=>h.t<16);for(let h in this.P)this.P[h].instanceMatrix.needsUpdate=!0,this.P[h].instanceColor&&(this.P[h].instanceColor.needsUpdate=!0);let c=0;if(l){for(let h of l)if(h.fallback&&c<9){let u=this.flags[c++];u.visible=!0,u.position.set(h.fallback.x,xe(h.fallback.x,h.fallback.z),h.fallback.z)}}for(;c<9;)this.flags[c++].visible=!1}syncShips(t,e,i){let n=new Set;for(let o of t.ships){n.add(o.id);let a=this.shipM.get(o.id);a||(a=this.spanish.group(),a.scale.setScalar(1.15),a.rotation.y=o.yaw-Math.PI/2,this.scene.add(a),this.shipM.set(o.id,a));let l=o.hp<=0?o.sink:0;a.position.set(te(o.px,o.x,e),Math.sin(this.time+o.id)*.15-l*1.1,te(o.pz,o.z,e));let h=(o.state==="bombard"?o.yaw:o.yaw-Math.PI/2)-a.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),a.rotation.y+=h*Math.min(1,i*.8),a.rotation.z=Math.sin(this.time*.7+o.id)*.025+l*.07,a.rotation.x=l*.05,o.hp>0&&o.hp<o.max*.6&&Math.random()<i*5&&this.puff(o.x,4,o.z,{life:2.6,r0:1,r1:4,vy:2.4,color:"#3a3335"})}for(let[o,a]of this.shipM)n.has(o)||(this.scene.remove(a),this.shipM.delete(o));let r=new Set;for(let o of t.boats){r.add(o.id);let a=this.boatM.get(o.id);a||(a=this.boatKit.group(),a.scale.setScalar(1.6),this.scene.add(a),this.boatM.set(o.id,a));let l=te(o.px,o.x,e),c=te(o.pz,o.z,e);a.position.set(l,.1+Math.sin(this.time*2+o.id)*.1,c),a.rotation.y=o.yaw,o.crew.forEach((h,u)=>{let d=(u-(o.crew.length-1)/2)*1;this.person(h,{id:u},l+Math.sin(o.yaw)*d,.35,c+Math.cos(o.yaw)*d,o.yaw)})}for(let[o,a]of this.boatM)r.has(o)||(this.scene.remove(a),this.boatM.delete(o))}ghost(t){let e=this.obj||=new ye,i=0,n=0;if(t)for(let{c:o,ok:a}of t.cells){let l=a?this.cellsOK:this.cellsBad,c=a?i++:n++;if(c>=300)break;e.position.set(be(o),Math.max(.15,xe(be(o),Te(o)))+.3,Te(o)),e.rotation.set(0,0,0),e.scale.setScalar(1),e.updateMatrix(),l.setMatrixAt(c,e.matrix)}this.cellsOK.count=Math.min(300,i),this.cellsBad.count=Math.min(300,n),this.cellsOK.instanceMatrix.needsUpdate=this.cellsBad.instanceMatrix.needsUpdate=!0;let r=t&&t.type!=="wall"?t.type:null;this.ghostT!==r&&(this.ghostG&&this.fx.remove(this.ghostG),this.ghostG=null,this.ghostT=r,r&&(this.ghostG=this.model(r,1),this.ghostG.traverse(o=>{o.isMesh&&(o.material=this.ghostMat,o.castShadow=!1)}),this.fx.add(this.ghostG))),this.ghostG&&(this.ghostG.position.set(t.x,t.y,t.z),this.ghostG.rotation.y=t.rot*Math.PI/2,this.ghostMat.color.set(t.ok?"#8dff9a":"#ff6a5a"))}resources(t){if(!t){this.resM&&(this.resM.visible=!1),this.resKey=null;return}if(!this.resM){let n=[],r=[];this.resC=[];for(let a=0;a<sn.length;a++){if(Qe[a]<.2)continue;let l=be(a),c=Te(a),h=n.length/3;this.resC.push(a);for(let[u,d]of[[-.92,-.92],[-.92,.92],[.92,.92],[.92,-.92]])n.push(l+u,ae(l+u,c+d)+.3,c+d);r.push(h,h+1,h+2,h,h+2,h+3)}let o=new fe;o.setAttribute("position",new Bt(n,3)),o.setAttribute("color",new Re(new Float32Array(n.length/3*4),4)),o.setIndex(r),this.resM=new ce(o,new ri({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.resM.renderOrder=1,this.resM.frustumCulled=!1,this.fx.add(this.resM)}if(this.resM.visible=!0,this.resKey===t.key)return;this.resKey=t.key;let e=this.resM.geometry.attributes.color,i=[[.86,.22,.12],[.95,.55,.1],[.96,.86,.2],[.5,.8,.2],[.1,.72,.25]];this.resC.forEach((n,r)=>{let o=t.v[n],a=.88,l=.1,c=.1,h=.56;if(o>=0){let u=Math.min(3.999,o*4),d=u|0,f=u-d;[a,l,c]=i[d].map((m,x)=>m+(i[d+1][x]-m)*f),h=.62}for(let u=0;u<4;u++)e.setXYZW(r*4+u,a*a,l*l,c*c,h)}),e.needsUpdate=!0}point(t){this.arrow.visible=!!t,t?(this.arrow.position.set(t.x,Math.max(0,xe(t.x,t.z))+(t.h||4)+Math.sin(this.time*5)*.6,t.z),this.arrow.rotation.y=this.time*2,this.loop("pick",t.x,t.z,2.5+Math.sin(this.time*4)*.4)):this.loop("pick")}cost(t=5){let e=this.renderer.getContext(),i=new Uint8Array(4),n=()=>{this.renderer.setRenderTarget(null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i)};for(let o=0;o<4;o++)this.render();n();let r=performance.now();for(let o=0;o<t;o++)this.render();return n(),(performance.now()-r)/t}render(){this.fx.visible=!0,this.tick=(this.tick||0)+1,(this.tick%this.shadowEvery===0||this.tick<4)&&(this.renderer.shadowMap.needsUpdate=!0),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}};var Fa=class{constructor(){this.muted=!1,this.mode="calm",this.last={}}start(){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createGain(),this.out.gain.value=this.muted?0:.5;let i=e.createDynamicsCompressor();this.out.connect(i),i.connect(e.destination);let n=this.noiseB=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=n.getChannelData(0);for(let u=0;u<r.length;u++)r[u]=Math.random()*2-1;let o=e.createBufferSource(),a=e.createBiquadFilter(),l=e.createGain(),c=e.createOscillator(),h=e.createGain();o.buffer=n,o.loop=!0,a.type="lowpass",a.frequency.value=420,l.gain.value=.05,c.frequency.value=.11,h.gain.value=.03,c.connect(h),h.connect(l.gain),o.connect(a),a.connect(l),l.connect(this.out),o.start(),c.start(),this.beat=0,this.next=e.currentTime+.3,this.timer=setInterval(()=>this.music(),120)}mute(t){this.muted=t,this.out&&(this.out.gain.value=t?0:.5)}tone(t,e,i,n,r="triangle",o=0){let a=this.ctx,l=a.createOscillator(),c=a.createGain();l.type=r,l.frequency.setValueAtTime(t,e),o&&l.frequency.exponentialRampToValueAtTime(Math.max(20,t*o),e+i),c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(n,e+.012),c.gain.exponentialRampToValueAtTime(5e-4,e+i),l.connect(c),c.connect(this.out),l.start(e),l.stop(e+i+.02)}noise(t,e,i,n,r="lowpass",o=.7){let a=this.ctx,l=a.createBufferSource(),c=a.createBiquadFilter(),h=a.createGain();l.buffer=this.noiseB,c.type=r,c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(Math.max(60,n*.25),t+e),c.Q.value=o,h.gain.setValueAtTime(i,t),h.gain.exponentialRampToValueAtTime(5e-4,t+e),l.connect(c),c.connect(h),h.connect(this.out),l.start(t,Math.random()),l.stop(t+e)}music(){let t=this.ctx;if(!(!t||t.state!=="running"))for(;this.next<t.currentTime+.4;){let e=this.next,i=this.beat++,n=(i>>3)%8,r=i%8;if(this.mode==="calm"){let o=[146.8,146.8,174.6,130.8,146.8,196,130.8,146.8][n],a=[[0,3,7,10],[12,10,7,5],[4,7,12,9],[7,4,2,0]][n%4];r===0&&this.tone(o/2,e,.9,.12),r===4&&this.tone(o*.75,e,.6,.07),r%2===0&&Math.random()<.8&&this.tone(o*2*2**(a[r/2]/12),e,.55,.055,"triangle"),this.next+=.25}else this.mode==="tense"?(r===0&&(this.tone(73.4,e,2,.12,"sawtooth"),this.tone(n%2?77.8:110,e,2,.035,"sawtooth")),(r===0||r===3)&&this.noise(e,.25,.16,160),this.next+=.3):((r%2===0||r===3||r===7)&&this.noise(e,.2,r===0?.4:.2,r===0?170:260),r===0&&this.tone(55,e,.3,.2,"sine",.5),(r===0||r===3||r===6)&&this.tone([73.4,73.4,87.3,65.4][n%4]*(r===6?1.5:1),e,.32,.06,"sawtooth"),this.next+=.19)}}play(t,e=1){let i=this.ctx;if(!i||this.muted||i.state!=="running")return;let n=i.currentTime;if(n-(this.last[t]||-9)<(t==="shot"?.03:.07))return;this.last[t]=n;let r=(...a)=>this.noise(...a),o=(...a)=>this.tone(...a);switch(t){case"click":o(620,n,.06,.08,"square");break;case"order":o(440,n,.08,.1),o(660,n+.06,.1,.1);break;case"bad":o(180,n,.18,.12,"square",.7);break;case"build":for(let a=0;a<3;a++)r(n+a*.1,.06,.3,1700,"bandpass",3);break;case"done":o(523,n,.2,.1),o(784,n+.1,.3,.1);break;case"shot":r(n,.16,.3*e,2600),o(170,n,.07,.12*e,"square",.4);break;case"cannon":r(n,.7,.75*e,620),o(95,n,.5,.5*e,"sine",.35);break;case"boom":r(n,.55,.6*e,420),o(70,n,.4,.4*e,"sine",.4);break;case"splash":r(n,.5,.22*e,1300);break;case"clash":o(1500+Math.random()*900,n,.1,.05*e,"square",.8),r(n,.05,.1*e,4200,"highpass");break;case"hit":r(n,.1,.22*e,700);break;case"crash":r(n,1.1,.6*e,850),o(60,n,.8,.3,"sine",.5);break;case"fire":r(n,.8,.22*e,1500,"bandpass");break;case"bell":for(let a=0;a<6;a++)o(660,n+a*.45,.8,.15,"sine"),o(1580,n+a*.45,.4,.05,"sine");break;case"horn":o(146,n,1.1,.16,"sawtooth"),o(220,n+.25,1,.1,"sawtooth");break;case"coin":o(1200,n,.07,.05,"square"),o(1700,n+.06,.1,.05,"square");break;case"rout":o(330,n,.5,.12,"sawtooth",.5);break;case"cheer":case"win":[392,523,659,784].forEach((a,l)=>o(a,n+l*.13,.5,.13));break;case"lose":[330,294,247,196].forEach((a,l)=>o(a,n+l*.24,.6,.13));break}}};var Ue=(s,t)=>s.buildings.some(e=>e.type===t),Ad=[{id:"goldmine",title:"Gold mines",when:s=>s.mission===2&&s.time>12,done:s=>Ue(s,"goldmine"),glow:"#b-goldmine",tool:"goldmine",at:{x:12,z:-34},text:"There is gold in the volcano, Governor. Choose the Gold Mine and look for green. The best vein is up north, beside a beach with no walls and a lovely view of Spain.",nag:"Gold Mine, on a vein. The arrow shows the richest one. The one behind the town is poorer, and safer."},{id:"repair",title:"Repairs",when:s=>Ue(s,"goldmine"),done:s=>!s.buildings.some(t=>t.done&&t.hp<t.max*.9),max:30,text:"Spain left dents. Click the mansion and choose Repair everything. It costs timber, but less than starting again."},{id:"split",title:"Two beaches",when:s=>s.phase==="prep"&&s.raid===0,done:s=>s.squads.some(t=>t.dest&&t.dest.z<-18),max:50,glow:"#squads",text:"The mine is a long way from the harbor. Send a squad up there now, Governor; it cannot walk as fast as you can worry."},{id:"northtower",title:"Watching the north",when:s=>s.mission===2&&s.raid>0,done:s=>s.westTower(),max:35,glow:"#b-watchtower",text:"The miners cannot hear our bell from up there. A watchtower by the north beach would carry it, and spot sails early."}],Rd=[{id:"rat",urgent:!0,title:"Catching the rat",when:s=>s.mission===3&&!!s.rat?.seen,done:s=>s.foiled>0||s.clues.length>0,max:16,text:"There! In the hood! Click them and your nearest squad gives chase. Catch them in the act and they always drop an honest clue."},{id:"clue",urgent:!0,title:"Clues",when:s=>s.mission===3&&s.clues.length>0,done:s=>s.notes.length>0,max:60,text:"They left something behind. Click the gold question mark to pick it up, before somebody treads on it."},{id:"notebook",title:"The notebook",when:s=>s.mission===3&&s.notes.length>=3&&s.phase==="town",done:(s,t)=>t.didNotes,glow:"#notes",text:"Three clues! Open the notebook. Each clue fits two factions, and only one faction should fit them all."},{id:"guards",title:"Keeping watch",when:s=>s.mission===3&&s.strikes>0&&s.phase==="town",done:s=>s.foiled>0,max:26,glow:"#b-watchtower",text:"Watchtowers and soldiers spot the rat early. Everything worth ruining is by the dock or in the middle of town. I only mention it."}],ph=[{id:"pause",urgent:!0,title:"Pausing",when:(s,t)=>s.phase==="siege"&&s.siegeT>14,done:(s,t)=>t.didPause,max:26,glow:"#pause",text:"You can pause time, Governor. I don't ask how. Click Pause, give your orders, then click it again.",nag:"Pause stops everything. You can still give orders."},{id:"bell",urgent:!0,title:"Alarm bell",when:s=>s.phase==="siege"&&s.dockLanded&&!s.bell&&!s.retreating,done:s=>s.bell,max:30,glow:"#bell",text:"Ring the bell! People hide in the mansion when they hear it. I will be there already."},{id:"camera",title:"Looking around",when:()=>!0,done:(s,t)=>t.camMoved>26,max:28,text:"Ah. A new governor. I am Barnaby; I come with the house. Hold the left mouse button and drag to move the map. Roll the wheel to zoom. To admire the view, click Look by the small map, then drag.",nag:"Drag to move. Click Look by the small map, then drag, to turn and tilt."},{id:"fishing",title:"Placing buildings",when:()=>!0,done:s=>Ue(s,"fishing"),glow:"#b-fishing",tool:"fishing",at:{x:-13,z:31},text:"The people are hungry, Governor. The last one ignored that. Briefly. Choose the Fishing Hut, then click a green spot by the water. Green is good. Red is the last governor.",nag:"Fishing Hut, bottom of the screen. Then click a green square near the arrow."},{id:"lumber",title:"Timber",when:s=>Ue(s,"fishing"),done:s=>Ue(s,"lumber"),glow:"#b-lumber",tool:"lumber",at:{x:5,z:-3},text:"We will need timber for everything. A Lumber Camp belongs near trees. I have learned this from watching.",nag:"Lumber Camp. Near trees. The arrow is trying to help."},{id:"shacks",title:"Homes",when:s=>Ue(s,"lumber"),done:s=>s.count("shack",!1)>=5,glow:"#b-shack",tool:"shack",at:{x:10,z:10},text:"Build two more shacks and new people will row over to fill them. Hold Shift to place several.",nag:"Two more shacks, Governor. If timber is short, give the lumber camp a moment."},{id:"workers",title:"Workers",when:s=>s.has("fishing")||s.has("lumber"),done:(s,t)=>t.didInspect,max:40,text:"Workers find jobs on their own. Click any finished building to add or remove them.",nag:"Click the fishing hut to see who works there."},{id:"speed",title:"Speeding up",when:s=>s.time>50&&s.phase==="town",done:(s,t)=>t.didSpeed,max:22,glow:"#speeds",text:"If you find governing slow, these buttons make time hurry."},{id:"plantation",title:"Fertile soil",when:s=>s.stage===2,done:s=>Ue(s,"plantation"),glow:"#b-plantation",tool:"plantation",at:{x:Di.x,z:Di.z},text:"They are fed. Now they want rum. Sugar only grows in the dark soil out west. The greener the square, the better the crop.",nag:"Sugar Plantation, on the green squares in the west."},{id:"trade",title:"Selling goods",when:s=>s.stage>=2&&s.phase==="town"&&Ue(s,"tavern")&&(s.res.timber>50||s.res.food>50),done:(s,t)=>t.didTrade,max:24,glow:"#trade",text:"Too many fish? Click the dock and sell some for gold. Auto sells whatever is spare and always keeps some back, unlike the last governor."},{id:"distillery",title:"Supply chains",when:s=>Ue(s,"plantation"),done:s=>Ue(s,"distillery"),glow:"#b-distillery",tool:"distillery",at:{x:-14,z:17},text:"A Distillery turns sugar into rum. Everything passes through the dock, so shorter walks mean more rum.",nag:"Distillery next. Close to the dock is kinder to their feet."},{id:"tavern",title:"The tavern",when:s=>Ue(s,"distillery"),done:s=>Ue(s,"tavern"),glow:"#b-tavern",tool:"tavern",at:{x:11,z:5},text:"A Tavern keeps spirits up. It also hears every rumor before I do, which stings."},{id:"policy",title:"Selling and pouring",when:s=>s.rumMade>0,done:s=>!!s.policy,glow:"#policy",text:"Rum! Selling it pleases the Merchants and pays the bills. Pouring it pleases the Dockworkers. I have a preference.",nag:"Sell, Half or Pour. You can change your mind whenever you like."},{id:"grove",title:"Something else to eat",when:s=>s.time>60&&s.plain>150&&(s.mission>=2||Ue(s,"tavern")),done:s=>Ue(s,"banana"),max:40,glow:"#b-banana",tool:"banana",at:{x:24,z:22},text:"Fish for breakfast, fish for supper. They have begun naming the bones. A Banana Grove would cheer everyone up. It likes low, warm ground."},{id:"people",title:"Homes, jobs and food",when:s=>s.time>120&&(s.homeless>0||s.jobless>3),done:(s,t)=>t.didPeople,max:26,glow:"#pop",text:"Some of them have no bed, or nothing to do, and they tell me about it. Click the people at the top to see who needs what."},{id:"folk",title:"Factions",when:s=>s.time>20&&!!s.policy,done:(s,t)=>t.didFolk,max:24,glow:"#morale",text:"Everyone here wants something different. Click Morale to see who is pleased with you, who is not, and what they want."},{id:"barracks",title:"Barracks",when:s=>s.stage===3,done:s=>Ue(s,"barracks"),glow:"#b-barracks",tool:"barracks",at:{x:27,z:17},text:"We have rum and no guards, which is how one loses rum. A Barracks holds three squads of eight, and the first two come free.",nag:"Barracks, Governor. Soldiers are quite useful in a war."},{id:"station",title:"Stationing squads",when:s=>s.squads.length>0,done:s=>s.squads.some(t=>t.placed),glow:"#squads",text:"Click any soldier to pick up everyone of his kind, then click where they should stand. Otherwise they'll stand in the tavern.",nag:"Click a soldier, then click the ground or a wall. Right-drag selects a mixed group."},{id:"hire",title:"Hiring troops",when:s=>s.has("barracks")&&s.squads.some(t=>t.placed),done:s=>s.regulars>2,max:22,glow:"#hire",text:"Need more soldiers? Hire them on the left, eight at a time. They cost gold up front and wages after. A second Barracks holds three more squads."},{id:"fallback",title:"Fallback point",when:s=>s.stage===3&&s.regulars>0&&s.squads.some(t=>t.placed),done:s=>s.squads.some(t=>t.fallback),max:45,glow:"#squads",text:"Give each squad somewhere to retreat to. Select it, click Set fallback point, then click the map. Fall back now sends them running there.",nag:"Select a squad, click Set fallback point, then click the map."},{id:"wall",title:"Walls",when:s=>s.phase==="prep",done:s=>s.count("wall",!1)>=4,max:60,glow:"#b-wall",text:"Spain is coming. Perhaps a wall? I'd like to stand behind it. Choose Wall and drag to draw a line. A Gate can go right on top of it.",nag:"Drag with the Wall tool. Leave a Gate, or our own people cannot get out."},{id:"cannon",title:"Cannon towers",when:s=>s.phase==="prep"&&s.squads.some(t=>t.placed),done:s=>Ue(s,"cannon"),max:60,glow:"#b-cannon",text:"A Cannon Tower reaches ships as well as men. The yellow circle shows how far."},{id:"powder",title:"Gunpowder",when:s=>Ue(s,"cannon")&&s.res.powder<25,done:(s,t)=>t.didPowder,max:40,glow:"#buypowder",text:"Cannons eat gunpowder. You can buy more with this button. The price depends on how the Smugglers feel about you."},{id:"watchtower",title:"Watchtowers",when:s=>Ue(s,"cannon")||s.phase==="prep"&&s.timer<35,done:s=>Ue(s,"watchtower"),max:45,glow:"#b-watchtower",text:"A Watchtower sees trouble early, and carries the alarm bell to anyone near it. Where you put it is your business."}],Yx=["pause","bell","speed","trade","grove","people","folk","hire","fallback","powder","cannon"],Oa=class{get all(){return[...Ad,...Rd,...ph]}list(t){return t.mission===1?ph:[...t.mission===3?Rd:Ad,...ph.filter(e=>Yx.includes(e.id))]}constructor(){this.on=!0,this.known=new Set,this.cur=null,this.t=0,this.gap=0,this.bark=null,this.seen=[],this.cool={}}say(t,e=7){this.bark={text:t,t:e}}once(t,e,i){this.cool[t]||(this.cool[t]=1,this.say(e,i))}advise(t,e,i,n,r){if(this.cool[t]>0){this.cool[t]-=n;return}r&&!this.bark&&(this.cool[t]=i,this.say(e,7))}replay(t){this.known.delete(t),this.cur=null,this.gap=0,this.forced=t}update(t,e,i){if(this.bark&&(this.bark.t-=t)<=0&&(this.bark=null),e.mission===1&&e.phase==="prep"&&e.timer<30&&this.once("quiet","It seems awfully quiet over on the west side. Probably nothing. It is usually nothing. Once.",8),this.advise("food","The food is nearly gone. I mention it because people get creative.",90,t,e.res.food+e.res.fruit<10&&e.time>40),this.advise("homes","People are sleeping on the beach, Governor. One is in my chair. Build a Shack.",150,t,e.homeless>2&&e.phase!=="siege"),this.advise("jobs","Too many people with nothing to do. They are starting to have ideas. Give them work.",200,t,e.jobless>5&&e.phase!=="siege"),this.advise("morale","They are muttering about you. Not the good kind of muttering.",120,t,e.morale<28),this.advise("wages","The soldiers have not been paid. Nor have I, for six governors.",120,t,e.unpaid>10),this.advise("timber","Short of timber? Click the dock. Smugglers sell anything.",200,t,e.res.timber<6&&e.res.gold>120&&e.phase!=="siege"),!this.on&&!this.forced){this.cur=null;return}let n=this.cur;if(n){this.t+=t;let r=!n.urgent&&this.list(e).find(o=>o.urgent&&!this.known.has(o.id)&&o.when(e,i)&&!o.done(e,i));n.done(e,i)||n.max&&this.t>n.max?(this.known.add(n.id),this.cur=null,this.forced=null,this.gap=n.done(e,i)?.8:2):r&&(this.cur=null,this.gap=0);return}if(!((this.gap-=t)>0||e.phase==="offer"||e.over)){for(let r of this.list(e))if(!this.known.has(r.id)){if(r.done(e,i)&&this.forced!==r.id){this.known.add(r.id);continue}if(!(this.forced?this.forced!==r.id:!r.when(e,i))){this.cur=r,this.t=0,this.seen.includes(r)||this.seen.push(r);return}}}}get line(){if(this.bark)return this.bark.text;let t=this.cur;return t?this.t>40&&t.nag||t.text:null}};var Zx=()=>new Promise((s,t)=>{let e=indexedDB.open("dread-harbor",1);e.onupgradeneeded=()=>e.result.createObjectStore("saves"),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)}),Jr=async(s,t)=>{let e=await Zx();try{return await new Promise((i,n)=>{let r=e.transaction("saves",s),o=t(r.objectStore("saves"));r.oncomplete=()=>i(o.result),r.onerror=r.onabort=()=>n(r.error)})}finally{e.close()}};var Cd=s=>Jr("readwrite",t=>t.put({...s,version:1},"auto")),Pd=()=>Jr("readwrite",s=>s.delete("auto")),Id=async()=>{let s=await Jr("readonly",t=>t.get("auto"));return s?.version===1?s:null},Dd=(s,t)=>Jr("readwrite",e=>e.put({sim:t,version:1},"won"+s)),Ld=async s=>{let t=await Jr("readonly",e=>e.get("won"+s));return t?.version===1?t.sim:null};var ut=s=>document.querySelector(s),Nd=s=>String(s).replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),Gn=s=>`<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`,Ud={gold:Gn('<circle cx="12" cy="12" r="9" fill="#f2b632"/><circle cx="12" cy="12" r="6" fill="none" stroke="#a87310" stroke-width="2"/>'),timber:Gn('<rect x="2" y="8" width="19" height="9" rx="4.5" fill="#a36a35"/><circle cx="18" cy="12.500" r="4.500" fill="#dba765"/><circle cx="18" cy="12.500" r="2" fill="none" stroke="#a36a35"/>'),fruit:Gn('<path d="M5 4q0 13 15 14l1 2Q3 23 3 5z" fill="#f7d23e"/><path d="M3 3h3v3H3z" fill="#6b4a2e"/>'),food:Gn('<path d="M2 12q7-9 14 0l5-4v8l-5-4q-7 9-14 0z" fill="#9cc7dc"/><circle cx="6.500" cy="11" r="1.200" fill="#1d2a2c"/>'),sugar:Gn('<path d="M7 5h10l-2 3q6 5 4 13H5Q3 13 9 8z" fill="#f4ead2"/><path d="M8 8h8" stroke="#a87a44" stroke-width="2"/>'),rum:Gn('<path d="M6 3h12q4 9 0 18H6Q2 12 6 3z" fill="#a8652c"/><path d="M4.500 8h15M4.500 16h15" stroke="#3b3230" stroke-width="2"/>'),powder:Gn('<circle cx="11" cy="14" r="8" fill="#0c0f12" stroke="#6b7a80"/><path d="M16 8l3-4" stroke="#d8c08c" stroke-width="2"/><circle cx="20" cy="3.500" r="2" fill="#ff8a30"/>'),pop:Gn('<circle cx="12" cy="7" r="4.500" fill="#e2b083"/><path d="M3 22q0-10 9-10t9 10z" fill="#3f8fb5"/>')},kd='<svg viewBox="0 0 92 104"><path d="M8 104q2-30 38-30t38 30z" fill="#3a4b63"/><path d="M36 74l10 15 10-15z" fill="#fff3dc"/><path d="M42 80l4 6 4-6 3 12h-14z" fill="#b3282d"/><ellipse cx="46" cy="46" rx="21" ry="29" fill="#e9bb93"/><path d="M22 42Q18 10 46 11t24 31q6 6 2 15-8 1-8-13-3-11-18-11t-18 11q0 14-8 13-4-9 2-15z" fill="#e8e3d8"/><circle cx="37" cy="46" r="7.500" fill="#fff" stroke="#6b4529" stroke-width="2"/><circle cx="55" cy="46" r="7.500" fill="#fff" stroke="#6b4529" stroke-width="2"/><path d="M44.500 46h3" stroke="#6b4529" stroke-width="2"/><circle cx="39" cy="47" r="2.500"/><circle cx="53" cy="47" r="2.500"/><path d="M30 34q6-5 12-1M50 33q6-4 12 1" stroke="#a59d8c" stroke-width="3" fill="none"/><path d="M46 48l-3 10h6" fill="none" stroke="#b9805a" stroke-width="2"/><path d="M39 66q7-4 14 0" stroke="#7a3f2c" stroke-width="2.500" fill="none"/></svg>',Kx='<svg viewBox="0 0 92 104"><path d="M4 104q4-28 42-28t42 28z" fill="#7a1f2b"/><path d="M34 76l12 18 12-18z" fill="#fff3dc"/><path d="M20 40q-10 34 2 48l12-10V40zM72 40q10 34-2 48L58 78V40z" fill="#a83a1e"/><ellipse cx="46" cy="51" rx="19" ry="25" fill="#b97a50"/><path d="M4 36Q14 8 46 8t42 28q-20-9-42-9T4 36z" fill="#1d1b22"/><path d="M4 36q20-9 42-9t42 9" fill="none" stroke="#f2b632" stroke-width="3"/><path d="M66 12q16-14 20 4-8 8-18 5z" fill="#c8372d"/><path d="M28 40l36 8" stroke="#1d1b22" stroke-width="3"/><ellipse cx="54" cy="48" rx="7" ry="6" fill="#1d1b22"/><ellipse cx="37" cy="48" rx="4.500" ry="3" fill="#fff"/><circle cx="38" cy="48" r="2.200" fill="#2d6b45"/><path d="M31 42q6-4 11 0" stroke="#7c2a14" stroke-width="3" fill="none"/><path d="M37 65q10 6 18-3" stroke="#8d1f2c" stroke-width="3.500" fill="none"/><circle cx="26" cy="62" r="3" fill="none" stroke="#f2b632" stroke-width="2"/></svg>',mh=class{constructor(){this.sim=new Mn(1+Math.floor(Math.random()*1e6));let t=null;try{t=localStorage.getItem("dh-quality")}catch{}this.autoQ=!t,this.fpsT=-1.2,this.fpsN=0,t||="medium",this.view=new za(t),ut("#stage").append(this.view.el),this.sound=new Fa,this.guide=new Oa,this.selected=new Set,this.pick=null,this.tool=null,this.rot=0,this.speed=1,this.paused=!1,this.acc=0,this.keys={},this.mouse={x:innerWidth/2,y:innerHeight/2},this.floats=[],this.alerts=[],this.marks=[],this.camMoved=0,this.playing=!1,this.resOn=!0;try{this.resOn=localStorage.getItem("dh-resmap")!=="0"}catch{}this.frames=0,this.html={},this.groups={},this.over=ut("#over"),this.g2=this.over.getContext("2d"),this.buildHud(),this.input(),this.drawMapBase(),this.title(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()}),addEventListener("pagehide",()=>this.save()),this.last=performance.now(),requestAnimationFrame(e=>this.frame(e))}set(t,e){return this.html[t]!==e?(this.html[t]=e,ut(t).innerHTML=e,!0):!1}title(){ut("#modal").className="title",this.view.cam.dist=this.view.now.dist=118,this.view.cam.pitch=this.view.now.pitch=.36,this.level=0;try{let o=localStorage.getItem("dh-level");+localStorage.getItem("dh-won")&&(this.level=1),o!==null&&rn[+o]&&(this.level=+o)}catch{}let t=o=>new Mn(1+Math.floor(Math.random()*1e6),o,this.level),e=0;try{e=+localStorage.getItem("dh-won")||0}catch{}let i=(o,a,l)=>`<button class="mis" data-m="${o}"><small>Mission ${o}${e>=o?", won":""}</small><b>${a}</b><span>${l}</span></button>`;ut("#modal").innerHTML=`<div class="t"><h1>Dread Harbor</h1><p>The last governor fled in the night with the treasury. You found his hat. Nobody questioned it.</p><button class="go" id="cont" hidden></button><div class="lev" role="group" aria-label="Difficulty">${rn.map((o,a)=>`<button data-lv="${a}">${o.name}</button>`).join("")}</div><p id="levd"></p><div class="miss">${i(1,"Under New Management","Feed them, arm them, survive one invasion.")}${i(2,"A Rat in the Rum","There is gold in the volcano. Spain heard.")}${i(3,"Smoke Out the Rat","Find the traitor before the armada finds you.")}</div><label><input type="checkbox" id="teach" checked> Let Barnaby teach me</label><label id="bringl" hidden><input type="checkbox" id="bring" checked> <span></span></label></div>`,document.querySelectorAll(".mis").forEach(o=>o.onclick=()=>{let a=+o.dataset.m;this.begin(this.isles[a]&&ut("#bring").checked?Mn.carry(this.isles[a],this.level,a):t(a))}),this.isles={};let n=Promise.all([1,2].map(o=>Ld(o).catch(()=>null))).then(o=>{o.forEach((c,h)=>{c&&(this.isles[h+2]=c)});let a=ut("#bringl"),l=Object.keys(this.isles);!l.length||!a||(a.hidden=!1,a.lastElementChild.textContent="Bring "+l.map(c=>{let h=this.isles[c],u=h.buildings.filter(d=>d.type==="cannon").length;return`my Mission ${c-1} island to Mission ${c} (${h.villagers.length} people, ${u} cannon tower${u===1?"":"s"})`}).join(" and "))}),r=()=>{document.querySelectorAll("[data-lv]").forEach(o=>{let a=+o.dataset.lv===this.level;o.classList.toggle("on",a),o.setAttribute("aria-pressed",a)}),ut("#levd").textContent=rn[this.level].desc};r(),document.querySelectorAll("[data-lv]").forEach(o=>o.onclick=()=>{this.level=+o.dataset.lv;try{localStorage.setItem("dh-level",this.level)}catch{}r()}),Id().then(o=>{let a=ut("#cont");if(!o||!a)return;let l=Math.floor(o.sim.time-(o.sim.t0||0));a.textContent=`Continue Mission ${o.sim.mission} (${rn[o.sim.level||0].name}), ${Math.floor(l/60)}:${String(l%60).padStart(2,"0")} in`,a.hidden=!1,a.onclick=()=>this.begin(Mn.load(o.sim),o)}).catch(()=>{});try{let o=+sessionStorage.getItem("dh-next");sessionStorage.removeItem("dh-next"),o&&n.then(()=>this.begin(this.isles[o]?Mn.carry(this.isles[o],this.level,o):t(Math.abs(o))))}catch{}}begin(t,e){try{localStorage.setItem("dh-level",t.level)}catch{}let i=this.view,n=t.mission===2,r=t.mission===3;this.sim=t,i.reset(t),this.guide.on=ut("#teach").checked,e&&(this.guide.known=new Set(e.known),this.guide.seen=this.guide.all.filter(o=>e.seen.includes(o.id)),this.guide.on=e.on),ut("#modal").innerHTML="",ut("#modal").className="",ut("#hud").hidden=!1;for(let o in qt)qt[o].mission&&(ut("#b-"+o).hidden=qt[o].mission>t.mission);ut("#bar").classList.toggle("twelve",t.mission>1),ut("#bar").classList.toggle("eleven",t.mission===1),this.playing=!0,this.saveT=0,this.sound.start(),this.sound.mode=t.phase==="siege"?"battle":t.phase==="prep"?"tense":"calm",i.cam.dist=74,i.cam.pitch=.74,i.cam.x=3,i.cam.z=14,i.now.yaw%=Math.PI*2,i.cam.yaw=i.now.yaw>Math.PI?Math.PI*2:0,e?(this.paused=!0,this.toast("Welcome back. Press Pause to carry on.","good"),t.phase==="offer"&&(r?this.trap():this.offer())):t.carried?(this.guide.say(r?"I have not slept, Governor. Spain is building an armada, and somebody HERE is writing to them. Watch for a hood where no hood should be. Trust nobody. Except me. Obviously me.":"Same island, same hat. I have moved my things into the cellar. Someone told Spain where to land last time, Governor, and it was not me. I would like that written down.",11),t.grow>1.02&&this.toast(`Spain has seen your defenses. Their crews are ${Math.round((t.grow-1)*100)}% bigger.`,"bad")):r?this.guide.say("Spain is building an armada, Governor, and somebody HERE is writing to them. Watch for a hood where no hood should be. Trust nobody. Except me. Obviously me.",11):n&&this.guide.say("We won, Governor, and half the town is still standing. Also, someone told Spain exactly where to land. It was not me. I would like that written down.",11)}save(){if(!this.playing||this.sim.over)return Promise.resolve();let t=this.guide;return Cd({sim:this.sim.save(),known:[...t.known],seen:t.seen.map(e=>e.id),on:t.on}).catch(()=>{this.saveBad||(this.saveBad=!0,this.toast("This browser is not letting the game save.","bad"))})}offer(){this.sound.play("horn"),this.setTool(null);let t=i=>{let n=ur[i].ships+this.sim.moreShips;return`${n} warship${n>1?"s":""}`},e=(i,n,r,o,a,l,c)=>`<button class="opt" data-c="${i}"><b>${n}</b>${r}<small class="g">${o}</small><small class="c">${a}</small><small class="f">${l?`<span class="g">Pleases ${l}</span>`:""}${c?`<span class="c">Angers ${c}</span>`:""}</small></button>`;ut("#modal").innerHTML=`<div class="card"><div class="who"><div class="face">${Kx}</div><div><h2>The Smuggler Queen</h2><p>"Nice hat, Governor. See that Spanish merchantman drifting off your harbor? Broken rudder, sleepy crew, belly full of silver. Seems a shame to let it leave."</p></div></div><div class="opts">
      ${e("raid","Raid it","Take everything.","+600 gold, 2 captured cannons","Spain is furious: "+t("raid"),"the Smugglers","the Faithful and the Merchants")}${e("tax","Tax it","A modest harbor fee.","+250 gold","Spain is annoyed: "+t("tax"),"","nobody much")}${e("pass","Let it pass","Wave politely.","A clear conscience",t("pass")+" will come anyway","the Faithful and the Merchants","the Smugglers")}</div></div>`,document.querySelectorAll(".opt").forEach(i=>i.onclick=()=>{this.sim.choose(i.dataset.c),ut("#modal").innerHTML="",this.sound.play("done")})}trap(){this.setTool(null);let t=this.sim,e=this.paused;this.sound.play("win");let i=(n,r,o)=>{let a=t.guard(n),l=ro[n==="dock"?"dock":"beach"],c=(l.ships||l.flank)+(n==="dock"&&t.grow>=1.45?1:0)+t.moreShips;return`<button class="opt" data-c="${n}"><b>${r}</b>${o}<small class="${a.towers?"g":"c"}">${a.towers} cannon tower${a.towers===1?"":"s"} nearby</small><small>${a.men} soldier${a.men===1?"":"s"} there now</small><small class="c">${c} warships</small></button>`};ut("#modal").innerHTML=`<div class="card"><div class="who"><div class="face">${kd}</div><div><h2>Caught!</h2><p>It was <b>${lo[t.traitor]}</b>, all along. "I <i>liked</i> them," says Barnaby. "They still have one letter to send. Spain will land wherever it says. What does it say, Governor?"</p></div></div><div class="opts">${i("dock","The harbor","Up the dock and into the town.")}${i("west","The west beach","A long walk to the mansion.")}${i("north","The north beach","Close to the gold, far from town.")}</div><p>All of them will come to that one place. You get ${oo} seconds to prepare.</p></div>`,document.querySelectorAll(".opt").forEach(n=>n.onclick=()=>{t.setTrap(n.dataset.c),ut("#modal").innerHTML="",this.paused=e,this.sound.play("done")})}notebook(t){let e=this.sim,i=Fh(e),n=e.notes.length,r=Ka(e),o=this.noteWas??=this.paused;this.paused=!0,this.didNotes=!0,ut("#modal").innerHTML=`<div class="card" id="book"><h2>The notebook</h2><p>${n?`Each clue fits two factions. The traitor's faction should fit ${Ee.lies[e.level]?"most of them":"every one"}.`:"No clues yet. The rat drops one after every bit of mischief. Look for a gold question mark."}${Ee.lies[e.level]?" Beware: the rat has started planting false clues. Only what they drop while running is certain.":""}</p>
      ${n?`<ul class="clues">${e.notes.map(({i:l,sure:c})=>`<li><b>${qi[l].what}${c?" <em>certain</em>":""}</b><span>${qi[l].means}</span><small>${qi[l].fits.map(h=>ke[h].name).join(" or ")}</small></li>`).join("")}</ul>`:""}
      <div class="sus">${Object.keys(ke).map(l=>{let c=e.wrong.includes(l);return`<div class="${c?"out":""}"><b>${ke[l].name}</b><span>${c?"Innocent, and furious":`Fits ${i[l]} of ${n}`}</span>${c?"":`<button class="btn ${t===l?"hot":""}" data-acc="${l}" ${r?"disabled":""}>${t===l?"Yes, accuse them":"Accuse"}</button>`}</div>`}).join("")}</div>
      <p>${t?`<b>Are you sure?</b> If ${ke[t].name} are innocent, they will be furious, and Spain comes ${Ee.wrongCost} seconds sooner.`:r?r+".":"Accuse the right faction and you choose where Spain lands. Accuse the wrong one and you will regret it."}</p><button class="go" id="bookx">Close</button></div>`;let a=()=>{ut("#modal").innerHTML="",this.paused=this.noteWas,this.noteWas=null};ut("#bookx").onclick=a,document.querySelectorAll("[data-acc]").forEach(l=>l.onclick=()=>{let c=l.dataset.acc;if(t!==c)return this.notebook(c);a();let h=Oh(e,c);h&&this.toast(h,"bad")})}ending(t){if(Pd().catch(()=>{}),t.won)try{localStorage.setItem("dh-won",Math.max(+localStorage.getItem("dh-won")||0,this.sim.mission))}catch{}let e=t.won?Dd(this.sim.mission,this.sim.save()).then(()=>!0,()=>!1):Promise.resolve(!1);this.setTool(null),this.sound.play(t.won?"win":"lose"),this.sound.mode="calm";let i=this.sim,n=i.mission===2,r=i.mission===3,o=t.medals,a=Math.floor(i.time-i.t0),l=h=>{try{sessionStorage.setItem("dh-next",h)}catch{}e.then(()=>location.reload())},c=(h,u,d)=>`<div class="medal ${h?"on":""}"><b>${u}</b>${d}</div>`;setTimeout(()=>{ut("#modal").innerHTML=`<div class="card"><h2>${t.won?"Victory, somehow":"Your reign is over"}</h2><p><b>Level: ${i.L.name}</b>${t.won&&i.level<rn.length-1?`. ${rn[i.level+1].name} is waiting, on the main menu.`:""}</p><p>${Nd(t.text)}</p><div class="stats"><div><b>${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}</b>in power</div><div><b>${i.kills}</b>attackers beaten</div><div><b>${i.deaths}</b>villagers lost</div><div><b>${i.stats.lost}</b>structures lost</div><div><b>${r?i.foiled:n?i.mined:i.rumMade}</b>${r?"crimes stopped":n?"gold dug up":"rum made"}</div></div>
      ${t.won?`<div class="medals">${c(o.bloodless,"Not a Scratch","Lose no villagers")}${c(o.volunteers,"Professionals Only","Never raise militia")}${r?c(o.sleuth,"Elementary","Catch the traitor with no wrong guesses"):n?c(o.vault,"Not One Nugget","Never lose a gold mine"):c(o.greedy,"Worth It","Win after raiding the ship")}</div>${r?`<p>${i.caught?`<b>${lo[i.traitor]}, is rowed out to Spain, </b>with the bill for the damage. `:`<b>A hooded figure is found asleep in a rowboat.</b> It is ${lo[i.traitor]}. It was the ${Nd(ke[i.traitor].name.replace("The ",""))} all along. `}Barnaby unpacks for the first time in years. "No more armadas, Governor. The Smuggler Queen did mention another island, though. Bigger. Nobody has come back from it."</p>`:n?'<p><b>Barnaby counts the gold twice.</b> "Two thousand, Governor. They knew about the mine, though. They knew which beach. Our rat is still in the rum."</p>':'<p><b>Before he is rowed out, a captured officer laughs.</b> "You think we <i>guessed</i> where to land? Someone in your town drew us a map."</p>'}`:'<p>Barnaby has already begun a letter to the next governor. It starts, "Dear Sir or Madam, about the hat."</p>'}<p id="kept"></p>${t.won&&!r?`<button class="go" id="next">Mission ${i.mission+1}</button> `:""}<button class="${t.won&&!r?"btn":"go"}" id="again">${t.won?"Play again":"Try again"}</button> <button class="btn" id="menu">Main menu</button> <button class="btn" id="about">Look around</button></div>`,ut("#again").onclick=()=>l(i.mission>1&&!i.carried?-i.mission:i.mission),ut("#menu").onclick=()=>e.then(()=>location.reload()),e.then(h=>{let u=ut("#kept");u&&h&&(u.textContent=r?"Your island is kept, whatever comes next.":`Your island is kept. Mission ${i.mission+1} picks up right here.`)}),ut("#next")&&(ut("#next").onclick=()=>l(i.mission+1)),ut("#about").onclick=()=>{ut("#modal").innerHTML="",this.set("#goal",`<h3>${t.won?"Victory":"Defeat"}</h3><button class="go" onclick="location.reload()">New game</button>`)}},t.won?1800:2600)}help(){let t=this.paused;this.paused=!0;let e=(n,r)=>`<div><kbd>${n}</kbd> ${r}</div>`;ut("#modal").innerHTML=`<div class="card"><h2>Help</h2><div class="help">${e("Left drag","move the map")}${e("Wheel","zoom")}${e("Look out from here","click a building first")}${e("Look button","then drag to turn and tilt")}${e("Wheel button drag","also turns and tilts")}${e("Click a soldier","select everyone of that kind")}${e("Click a number","select just that squad")}${e("Right drag","select a group")}${e("Click the map","send selected troops there")}${e("Click an enemy","attack")}${e("Right click","let go, or cancel")}${e("Shift","add to a selection, or place several")}<div><b>Keyboard, if you like it</b></div>${e("Space","pause; orders still work")}${e("W A S D, Q E","move, turn")}${e("1 to 9","select a squad")}${e("Shift + 1 to 9","save a group")}${e("G, F","set fallback, fall back")}${e("R","turn a building")}${e(", and .","slower, faster")}${e("B","alarm bell")}</div>
      <h3 style="margin-top:14px">Barnaby's lessons</h3><div class="les">${this.guide.seen.map(n=>`<button class="btn" data-l="${n.id}">${n.title}</button>`).join("")||"None yet."}</div>
      <button class="btn ${this.guide.on?"on":""}" id="hb">Teaching: ${this.guide.on?"on":"off"}</button> <button class="btn" id="hq">Graphics: ${this.view.q}</button> <button class="btn" id="hs">Sound: ${this.sound.muted?"off":"on"}</button><br><button class="go" id="hc">Back to it</button> <button class="btn" id="hm">Save and go to the menu</button></div>`;let i=()=>{ut("#modal").innerHTML="",this.paused=t};ut("#hc").onclick=i,ut("#hm").onclick=()=>this.save().then(()=>location.reload()),ut("#hb").onclick=()=>{this.guide.on=!this.guide.on,this.paused=t,this.help()},ut("#hq").onclick=()=>{this.setQuality({high:"medium",medium:"low",low:"high"}[this.view.q]),this.paused=t,this.help()},ut("#hs").onclick=()=>{this.sound.mute(!this.sound.muted),this.paused=t,this.help()},document.querySelectorAll("[data-l]").forEach(n=>n.onclick=()=>{this.guide.replay(n.dataset.l),i()})}setQuality(t){this.view.quality(t),this.autoQ=!1;try{localStorage.setItem("dh-quality",t)}catch{}}tune(t){if(!this.autoQ||document.hidden)return;let e=this.view;if(!this.tuned){if(this.frames<25)return;this.tuned=!0;for(let[n,r]of[["high",11],["medium",14],["low",0]]){e.quality(n);let o=e.cost();if(this.cost={...this.cost,[n]:+o.toFixed(1)},o<r)break;n==="low"&&o>18&&(e.lowScale=.7,e.quality("low"))}this.fpsT=-2,this.fpsN=0;return}if(t>.7||(this.fpsT+=t,this.fpsT>0&&this.fpsN++,this.fpsT<4))return;let i=this.fpsN/this.fpsT;this.fpsT=0,this.fpsN=0,this.slow=i<22?(this.slow||0)+1:0,this.slow>=2&&e.q!=="low"&&(this.slow=0,this.fpsT=-2,e.quality(e.q==="high"?"medium":"low"))}buildHud(){let t=o=>{let a=qt[o];return`<button class="b" id="b-${o}" data-t="${o}"><img alt="" src="${this.view.thumb[o]}"><span>${a.name}</span><small></small></button>`},e=o=>Object.keys(qt).filter(a=>qt[a].cat===o).map(t).join("");ut("#bar").innerHTML=e("town")+"<hr>"+e("war"),document.querySelectorAll(".face").forEach(o=>o.innerHTML=kd),ut("#speeds").innerHTML=`<button id="pause" title="Pause (Space)">Pause</button>${[1,2,3].map(o=>`<button data-s="${o}" title="Speed ${o}">${o}x</button>`).join("")}<button id="helpb" title="Help">Help</button>`;let i=o=>{if(o.type==="click"?o.detail!==0:o.button!==0)return;let a=o.target.closest("button");if(!a||a.disabled)return;o.type!=="click"&&o.preventDefault();let l=a.dataset,c=this.sim;if(l.t)this.setTool(this.tool===l.t?null:l.t),this.sound.play("click");else if(l.s)this.speed=+l.s,this.paused=!1,this.didSpeed=!0;else if(a.id==="pause")this.pauseToggle();else if(a.id==="helpb")this.help();else if(a.id==="pop"||a.id==="folkp")this.folk=this.folk==="people"?!1:"people",this.didPeople=!0,this.sound.play("click");else if(a.id==="folkm")this.folk=!0,this.didFolk=!0,this.sound.play("click");else if(a.id==="morale"&&this.folk==="people")this.folk=!0,this.didFolk=!0,this.sound.play("click");else if(a.id==="morale"||a.id==="folkx")this.folk=a.id==="morale"&&!this.folk,this.didFolk=!0,this.sound.play("click");else if(a.id==="look"){o.type==="click"&&this.setLook(!this.looking);return}else if(a.id==="turnl"||a.id==="turnr")this.view.cam.yaw+=(a.id==="turnl"?-1:1)*Math.PI/4,this.camMoved+=10;else if(a.id==="bell")c.toggleBell();else if(l.p)c.policy!==l.p&&this.toast({sell:"Selling the rum. Merchants approve; the Dockworkers go thirsty.",half:"Half sold, half poured. Nobody is thrilled. Nobody is furious.",pour:"Pouring the rum. Dockworkers cheer; Merchants and the Faithful do not."}[l.p]),c.setPolicy(l.p),this.sound.play("coin");else if(l.g){let h=!c.selling[l.g],u=He[l.g];c.setSelling(l.g,h),this.didTrade=!0,this.toast(h?`Selling spare ${u.name.toLowerCase()}: ${u.n} for ${c.cratePrice(l.g)} gold. ${u.keep} always kept back.`:`Keeping all the ${u.name.toLowerCase()}.`),this.sound.play("coin")}else if(a.id==="ready")c.startNow();else if(l.sq){let h=c.squads.find(u=>u.id===+l.sq);h&&this.select([h],o.shiftKey)}else l.do&&this.action(l.do,l);this.hud()};ut("#hud").addEventListener("pointerdown",i),ut("#hud").addEventListener("click",i),ut("#hud").addEventListener("mousedown",o=>o.preventDefault()),ut("#hud").addEventListener("pointerover",o=>{let a=o.target.closest(".b"),l=ut("#tip");if(a){let c=qt[a.dataset.t],h=this.sim.cost(a.dataset.t);l.innerHTML=`<b>${c.name}</b><br>${c.desc}<br><b>${h.gold} gold, ${h.timber} timber</b>${a.dataset.t==="wall"?" each":""}`;let u=a.getBoundingClientRect();l.hidden=!1,l.style.left=Rt(u.left-60,8,innerWidth-260)+"px",l.style.top=u.top-l.offsetHeight-14+"px"}else l.hidden=!0});let n=ut("#map"),r=o=>{let a=n.getBoundingClientRect();this.view.cam.x=(o.clientX-a.left)/a.width*190-95,this.view.cam.z=(o.clientY-a.top)/a.height*150-75,this.camMoved+=30};n.addEventListener("pointerdown",o=>{o.button!==2&&(n.setPointerCapture(o.pointerId),r(o),this.mapDrag=!0)}),n.addEventListener("pointermove",o=>this.mapDrag&&r(o)),n.addEventListener("pointerup",()=>this.mapDrag=!1),n.addEventListener("contextmenu",o=>{o.preventDefault();let a=n.getBoundingClientRect();this.orderAt((o.clientX-a.left)/a.width*190-95,(o.clientY-a.top)/a.height*150-75)})}action(t,e){let i=this.sim,n=this.pick,r="";if(t==="notebook")this.setTool(null),this.notebook();else if(t==="w+")i.setWorkers(n,n.want+1);else if(t==="w-")i.setWorkers(n,Math.min(n.want,i.workersOf(n))-1);else if(t==="repair")i.repair(n)||(r="Not enough timber");else if(t==="repairall")i.repairAll()||(r="Not enough timber");else if(t==="demolish")i.demolish(n),this.pick=null;else if(t==="powder")r=i.buyPowder(),this.didPowder=!0;else if(t==="timber")r=i.buyTimber();else if(t==="dock")this.setTool(null),this.selected.clear(),this.pick=i.dock,this.didTrade=!0;else if(t==="sell")r=i.sellNow(e.k);else if(t==="hire")r=i.hire(e.u);else if(t==="militia")r=i.raiseMilitia();else if(t==="stance")for(let o of this.selected)i.setStance(o,e.v);else if(t==="resmap"){this.resOn=!this.resOn;try{localStorage.setItem("dh-resmap",this.resOn?"1":"0")}catch{}}else if(t==="lookout")this.view.eye?this.setLook(!1):(this.view.lookout(n),this.setLook(!0));else if(t==="turn")this.rot=(this.rot+1)%4;else if(t==="fallset")this.mode="fallback",this.toast("Click where they should fall back to.");else if(t==="fall")this.fallBack();else if(t==="disband"){for(let o of[...this.selected])i.disband(o);this.selected.clear()}r?(this.toast(r,"bad"),this.sound.play("bad")):this.sound.play(t==="powder"||t==="timber"||t==="sell"||t==="hire"?"coin":"click")}toast(t,e="info"){let i=document.createElement("div");i.className="toast "+e,i.textContent=t;let n=ut("#toasts");if(![...n.children].some(r=>r.textContent===t)){for(n.append(i);n.children.length>4;)n.firstChild.remove();setTimeout(()=>i.remove(),e==="bad"?5200:3800)}}hud(){let t=this.sim,e=t.res,i=(h,u,d,f)=>`<div class="r ${f?"low":""}" title="${d}">${Ud[h]}${u}</div>`;this.set("#res",i("gold",Math.floor(e.gold),"Gold")+i("timber",Math.floor(e.timber),"Timber",e.timber<5)+i("food",Math.floor(e.food),"Fish",e.food+e.fruit<10)+i("fruit",Math.floor(e.fruit),"Bananas")+i("sugar",e.sugar,"Sugar")+i("rum",e.rum,"Rum on the dock")+i("powder",e.powder,"Gunpowder",e.powder<5));let n=t.homeless,r=t.idle;this.set("#popw",`<button class="r" id="pop" title="People and beds. Click for homes, jobs and food">${Ud.pop}${t.villagers.length}/${t.housing}${n?`<em class="bad">${n} homeless</em>`:""}${r?`<em class="${t.jobless>ei.spare?"bad":""}">${r} idle</em>`:""}</button>`);let o=(h,u,d,f)=>`<${h==="morale"?"button":"div"} class="meter" id="${h}"><span><b>${u}</b>${Math.round(d)}</span><i><u style="width:${d}%;background:${f}"></u></i></${h==="morale"?"button":"div"}>`;this.set("#mood",o("morale","Morale \u25BE",t.morale,t.morale<30?"#e2554a":t.morale<55?"#f2b632":"#7cc25a")+o("infamy","Infamy",t.infamy,"#e2554a")),this.folkPanel(),ut("#pause").classList.toggle("on",this.paused),ut("#pause").textContent=this.paused?"Paused":"Pause",document.querySelectorAll("[data-s]").forEach(h=>h.classList.toggle("on",+h.dataset.s===this.speed));for(let h in qt)if(qt[h].cat){let u=ut("#b-"+h),d=t.cost(h),f=`${d.gold}g ${d.timber}t`,m=u.lastElementChild;m.textContent!==f&&(m.textContent=f),u.classList.toggle("no",e.gold<d.gold||e.timber<d.timber),u.classList.toggle("on",this.tool===h)}if(!t.over){let h=t.objectives(),u=`<h3>${h.title}</h3><ul>${h.list.map(d=>`<li class="${d.done?"d":""}">${d.text}${d.of>1?` (${d.n}/${d.of})`:""}</li>`).join("")}</ul>`;if(t.phase==="prep"){let d=Math.ceil(t.timer);u+=`<div id="timer">Sails expected in<br><b>${Math.floor(d/60)}:${String(d%60).padStart(2,"0")}</b> <button class="btn" id="ready">I'm ready</button></div>`}t.mission===3&&!t.caught&&(u+=`<div id="notes"><button class="btn" data-do="notebook">Notebook: ${t.notes.length} clue${t.notes.length===1?"":"s"}</button></div>`),(t.has("distillery")||t.policy)&&(u+=`<div id="policy"><b>The rum</b><div>${[["sell","Sell"],["half","Half"],["pour","Pour"]].map(([d,f])=>`<button class="btn ${t.policy===d?"on":""}" data-p="${d}">${f}</button>`).join("")}</div></div>`),(t.has("lumber")||t.has("fishing"))&&(u+='<div id="trade"><button class="btn" data-do="dock">Sell goods at the dock</button></div>'),this.set("#goal",u)}this.set("#squads",(t.has("barracks")&&!t.over?`<div id="hire"><b>Hire troops</b><small>${t.regulars} of ${t.capacity} squads</small>${["musketeer","cutlass"].map(h=>`<button class="btn" data-do="hire" data-u="${h}" ${t.regulars>=t.capacity||e.gold<ps?"disabled":""} title="8 men. ${h==="musketeer"?"Shoot from range, best on walls":"Tough, fight hand to hand"}">${h==="musketeer"?"Musketeers":"Cutlass Crew"}<span>${ps}g</span></button>`).join("")}<small>${t.regulars>=t.capacity?t.count("barracks",!1)<2?"Full. A second barracks holds 3 more.":"That is the most you can have.":`Each squad is 8 men, paid ${no}g a minute.`}</small></div>`:"")+t.squads.map(h=>{let u=h.units.reduce((d,f)=>d+f.hp,0)/((h.type==="militia"?6:8)*Be[h.type].hp)*100;return`<button class="sq ${this.selected.has(h)?"on":""} ${h.routed?"run":""}" data-sq="${h.id}"><em>${h.group}</em><b>${Be[h.type].name}</b><small>${h.units.length} men${h.routed?", running!":h.morale<45?", shaken":""}</small><span><i><u style="width:${u.toFixed(0)}%;background:#7cc25a"></u></i><i><u style="width:${h.morale.toFixed(0)}%;background:#58a9d0"></u></i></span></button>`}).join("")),this.fitSquads(),ut("#bell").classList.toggle("on",t.bell),ut("#bell").textContent=t.bell?"All clear":"Ring bell",this.infoPanel();let a=this.guide.line;ut("#barnaby").hidden=!a,a&&this.set("#barnaby p",a);let l=!this.guide.bark&&this.guide.cur,c=l?l.tool&&this.tool===l.tool?null:l.glow:null;document.querySelectorAll(".glow").forEach(h=>{(!c||!h.matches(c))&&h.classList.remove("glow")}),c&&ut(c)?.classList.add("glow")}people(){let t=this.sim,e=t.villagers.length,i=t.housing,n=t.homeless,r=t.idle,o=t.jobless,a=t.openJobs,l=t.res,c=e*io,h=t.foodPerMin("fishing"),u=t.foodPerMin("banana"),d=h+u-c,f=I=>t.moraleWhy.filter(E=>I.test(E[0])).map(E=>`${E[0]} ${E[1]>0?"+":"\u2212"}${Math.abs(E[1])}`).join(", ")||"No effect on morale",m=(I,E,A="")=>`<li class="${A}">${I}<b>${E}</b></li>`,x=(I,E,A,C,b)=>`<section><header><b>${I}</b><em style="color:${E}">${A}</em></header><ul>${C}</ul><small>${b}</small></section>`,g="#4f9a3a",p="#c8372d",w="#b87a10",M=d<-.5?(l.food+l.fruit)/-d:null,y=t.plain>ei.plainAfter;return`<button class="btn" id="folkx" aria-label="Close">\xD7</button><h3>${e} people</h3><p>What they need from you. All of it counts toward everyone's morale${t.phase==="siege"?", once the shooting stops":""}.</p><button class="btn" id="folkm">Factions and morale</button>`+x("Homes",n?p:g,n?`${n} homeless`:"All housed",m("Beds",i)+m("Sleeping outside",n,n?"n":"y")+m("Morale",f(/outside/)),n?`Build ${Math.ceil(n/qt.shack.houses)} more shack${n>qt.shack.houses?"s":""}.`:"People move in when there is a free bed. A few also come for open jobs, bed or not.")+x("Jobs",o>ei.spare?p:g,o>ei.spare?"Too many idle":"Fine",m("Working",e-r)+m("Idle now",r)+m("Out of work a while",o,o>ei.spare?"n":"y")+m("Open jobs",a)+m("Morale",f(/work/)),`Idle people do the building, so up to ${ei.spare} out of work bothers nobody.`)+x("Food",l.food+l.fruit<=0?p:y||M!=null?w:g,l.food+l.fruit<=0?"Starving":y?"Sick of fish":M!=null?"Running down":"Plenty",m("Fish caught a minute",Math.round(h))+m("Bananas a minute",Math.round(u),u?"y":"")+m("Eaten a minute",Math.round(c))+m("Morale",f(/fish|meals|Food|Starving/)),M!=null?`At this rate the food lasts about ${Math.max(1,Math.round(M))} minute${Math.round(M)>1?"s":""}.`:u?"Fish and bananas keep everyone cheerful.":"Nothing but fish gets old after a few minutes. Try a Banana Grove.")}fitSquads(){let t=this.sim.squads.length,e=[t,innerWidth,innerHeight,ut("#hire")?.offsetHeight].join();if(e===this.fitKey)return;this.fitKey=e;let i=ut("#squads"),n=ut("#bar").getBoundingClientRect().top-i.getBoundingClientRect().top-8;i.classList.remove("slim"),i.style.maxHeight="",(i.offsetHeight>n||t>3)&&i.classList.add("slim"),i.style.maxHeight=Math.max(120,n)+"px",ut("#hud").classList.toggle("army",i.offsetHeight>n-175)}folkPanel(){let t=this.sim,e=ut("#folk");if(e.hidden=!this.folk,!this.folk)return;let i=r=>r>=Wi?"#4f9a3a":r<=Xi?"#c8372d":"#d99a1f",n=r=>r>0?"+"+r:r<0?"\u2212"+-r:"";if(this.folk==="people"){this.set("#folk",this.people());return}this.set("#folk",`<button class="btn" id="folkx" aria-label="Close">\xD7</button><h3>Morale ${Math.round(t.morale)}</h3><p>The average of four factions, by their share of the town. At zero, they put you back in the rowboat.</p><button class="btn" id="folkp">Homes, jobs and food</button>${t.moraleWhy.length?`<p class="all"><b>Felt by everyone:</b> ${t.moraleWhy.map(r=>`${r[0]} ${n(r[1])}`).join(", ")}</p>`:""}`+Object.entries(ke).map(([r,o])=>{let a=t.factions[r];return`<section><header><b>${o.name}</b><small title="Share of the town">${Math.round(o.share*100)}%</small><em style="color:${i(a)}">${a>=Wi?"Happy":a<=Xi?"Angry":"Content"} ${Math.round(a)}</em></header><i><u style="width:${a.toFixed(0)}%;background:${i(a)}"></u></i><ul>${t.wants[r].map(l=>`<li class="${l.ok?"y":l.ok===!1?"n":""}">${l.text}<b>${n(l.n)}</b></li>`).join("")}</ul><small>${o.perk}</small></section>`}).join(""))}lifetime(t){let e=Math.floor(t.made||0),i=e.toLocaleString("en-US"),n={fishing:He.food.gold/He.food.n,banana:He.fruit.gold/He.fruit.n,lumber:He.timber.gold/He.timber.n,distillery:eo}[t.type];return`${i} ${{fishing:"fish",banana:"bananas",lumber:"timber",plantation:"sugar",distillery:"rum",goldmine:"gold",tavern:"rum served"}[t.type]}${n&&e?`, worth about ${Math.round(e*n).toLocaleString("en-US")} gold`:""}`}infoPanel(){let t=this.sim,e=this.pick,i=ut("#info"),n=[...this.selected],r="",o=(l,c,h="",u="")=>`<button class="btn ${u}" data-do="${l}" ${h}>${c}</button>`,a=`<div class="row">${o("powder",`5 gunpowder: ${t.powderPrice}g`,'id="buypowder"')}${o("timber",`${qn.n} timber: ${qn.gold}g`)}</div>`;if(this.tool)r=`<h3>${qt[this.tool].name}</h3><p>${this.tool==="wall"?"Hold the left button and drag a line.":"Click the map to place it."} Right-click to cancel.</p>${this.tool==="wall"?"":`<div class="row">${o("turn","Turn it")}${this.tool==="gate"?"":o("resmap",`Resource map: ${this.resOn?"on":"off"}`,`aria-pressed="${this.resOn}"`,this.resOn?"on":"")}</div>${this.resOn&&this.tool!=="gate"?`<div class="key"><span>Can't build</span><i></i><span>Best</span></div><p>${{fishing:"Greener: more fish, shorter walk to the dock.",lumber:"Greener: thicker trees, shorter walk to the dock.",goldmine:"Greener: more gold a minute. Look for gold showing in the rock.",plantation:"Greener: richer soil, shorter walk to the dock.",distillery:"Greener: closer to the dock.",tavern:"Greener: closer to the dock."}[this.tool]||"Works equally well on any green square."}</p>`:""}`}`;else if(n.length){let l=n[0];r=`<h3>${n.length>1?n.length+" squads":Be[l.type].name}</h3><p>Click the ground, a wall or an enemy to send them. Right-click to let go.</p><div class="row">${[["hold","Hold"],["defend","Defend"],["chase","Chase"]].map(([c,h])=>o("stance",h,`data-v="${c}" title="${{hold:"Stay put and fight what comes",defend:"Fight nearby, then return",chase:"Hunt them down"}[c]}"`,n.every(u=>u.stance===c)?"on":"")).join("")}</div><div class="row">${o("fallset","Set fallback point","",this.mode==="fallback"?"on":"")}${o("fall","Fall back now")}${n.every(c=>c.type==="militia")?o("disband","Send home"):""}</div>`}else if(e){let l=qt[e.type];r=`<h3>${l.name}</h3><p>${l.desc}</p>`,e.done||(r+=`<p>Building: ${Math.floor(e.progress*100)}%</p>`),l.workers&&e.done&&(r+=`<div class="row"><b>Workers ${t.workersOf(e)}/${l.workers}</b>${o("w-","\u2212",'aria-label="Fewer workers"')}${o("w+","+",'aria-label="More workers"')}<small>${t.idle} idle</small></div>`);{let c=e.done&&l.workers?t.output(e.type,e.x,e.z,t.workersOf(e),e.q):null;c!=null&&(r+=`<p>About ${Math.round(c)} ${{fishing:"fish",banana:"bananas",lumber:"timber",plantation:"sugar",distillery:"rum",goldmine:"gold"}[e.type]} a minute at this spot.</p>`)}e.done&&l.workers&&(r+=`<p>Lifetime: <b>${this.lifetime(e)}</b></p>`),e.type==="tavern"&&e.done&&(r+=`<p>Rum in the cellar: ${e.rum}</p>`),e.type==="dock"&&(r+=`<table class="deal">${[["food","Fish"],["fruit","Bananas"],["timber","Lumber"],["rum","Rum"]].map(([c,h])=>{let u=t.batch(c),d=He[c];return`<tr><th>${h}<small>${Math.floor(t.res[c])} in store</small></th><td>${o("sell",`Sell ${u.n}: ${u.gold}g`,`data-k="${c}" ${t.res[c]<u.n||t.phase==="siege"?"disabled":""}`)}</td><td>${d?`<button class="btn ${t.selling[c]?"on":""}" data-g="${c}" aria-pressed="${t.selling[c]}" title="Keeps selling whatever is above ${d.keep}">Auto</button>`:""}</td></tr>`}).join("")}</table><p><small>${t.phase==="siege"?"No buyers during an attack.":`Auto sells the extra for you, keeping ${He.food.keep} fish, ${He.fruit.keep} bananas and ${He.timber.keep} lumber.`}</small></p><b>Buy</b>`),(e.type==="dock"||e.type==="cannon")&&(r+=a),e.type==="barracks"&&e.done&&(r+=`<p>${t.regulars} of ${t.capacity} squads hired. Hire more from the list on the left.</p>`),(e.type==="barracks"||e.type==="mansion")&&(r+=`<div class="row">${o("militia","Raise militia (6 villagers)")}</div>`),e.type==="mansion"&&(r+=`<div class="row">${o("repairall","Repair everything")}</div>`),e.type!=="dock"&&(r+=`<p>Health ${Math.max(0,Math.round(e.hp/e.max*100))}%</p><div class="row">${e.done&&e.hp<e.max?o("repair",`Repair: ${t.repairCost(e)} timber`):""}${e.type!=="mansion"?o("demolish","Demolish","","red"):""}</div>`),e.done&&e.type!=="wall"&&(r+=`<div class="row">${this.view.eye?o("lookout","Back to the map","","on"):o("lookout","Look out from here")}</div>`)}else(t.phase==="prep"||t.phase==="siege")&&(r=`<h3>Supplies</h3>${a}${t.phase==="prep"?`<div class="row">${o("dock","Sell goods for gold")}</div>`:""}`);i.hidden=!r,i.classList.toggle("placing",!!this.tool),i.classList.toggle("trading",!this.tool&&!n.length&&e?.type==="dock"),r&&this.set("#info",r)}setTool(t){this.tool=t,this.mode=null,this.dragWall=null,t&&(this.pick=null,this.selected.clear()),t||(this.view.ghost(null),this.view.loop("range"),this.view.resources(null),this.site=null)}pauseToggle(){this.paused=!this.paused,this.sim.phase==="siege"&&(this.didPause=!0),this.sound.play("click")}select(t,e){e||this.selected.clear();for(let i of t)this.selected.has(i)&&e?this.selected.delete(i):this.selected.add(i);this.pick=null,this.tool&&this.setTool(null),this.sound.play("click")}fallBack(){let t=this.selected.size?[...this.selected]:this.sim.squads;for(let e of t)this.sim.fallBack(e);t.length&&this.sound.play("rout")}input(){let t=this.view.el,e=this.mouse,i=6,n=(r,o)=>{let a=this.view.cam,l=this.view.eye;a.yaw-=r*(l?.004:.006),l?l.tilt=Rt(l.tilt+o*.004,-.9,.5):a.pitch=Rt(a.pitch+o*.005,.04,1.35),this.camMoved+=(Math.abs(r)+Math.abs(o))*.1};ut("#look").addEventListener("pointerdown",r=>{r.button===0&&(e.x=r.clientX,e.y=r.clientY,this.press={b:0,look:!0,x:e.x,y:e.y})}),addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("pointermove",r=>{let o=r.clientX-e.x,a=r.clientY-e.y,l=this.press,c=this.view.cam,h=this.view.now;if(e.x=r.clientX,e.y=r.clientY,e.over=r.target===t,e.over&&(ut("#tip").hidden=!0),!!l&&(!l.drag&&Math.hypot(e.x-l.x,e.y-l.y)>i&&(l.drag=!0),!!l.drag))if(l.look||l.b===0&&this.looking&&!this.dragWall)n(o,a);else if(l.b===0&&!this.dragWall){let u=2*h.dist*Math.tan(this.view.camera.fov*Math.PI/360)/innerHeight,d=o*u,f=a*u/Math.max(.4,Math.sin(h.pitch)),m=h.yaw,x=-(d*Math.cos(m)+f*Math.sin(m)),g=d*Math.sin(m)-f*Math.cos(m);c.x+=x,c.z+=g,h.x+=x,h.z+=g,this.camMoved+=Math.hypot(x,g)}else l.b===1?n(o,a):l.b===2&&(this.box={x:l.x,y:l.y})}),t.addEventListener("pointerdown",r=>{if(this.playing){r.preventDefault(),e.x=r.clientX,e.y=r.clientY,e.over=!0,this.folk=!1,this.press={b:r.button,x:e.x,y:e.y};try{t.setPointerCapture(r.pointerId)}catch{}r.button===0&&this.tool==="wall"&&(this.dragWall=this.aim())}}),addEventListener("pointerup",r=>{let o=this.press;if(!o||o.b!==r.button)return;if(this.press=null,o.look){o.drag||this.setLook(!this.looking);return}if(o.b===0){this.dragWall?this.placeWall(r.shiftKey):o.drag||this.click(r.shiftKey);return}if(o.b!==2)return;let a=this.box;if(this.box=null,!a){this.tool||this.mode?this.setTool(null):(this.selected.clear(),this.pick=null);return}let l=Math.min(a.x,e.x),c=Math.max(a.x,e.x),h=Math.min(a.y,e.y),u=Math.max(a.y,e.y);this.select(this.sim.squads.filter(d=>d.units.some(f=>{let m=this.view.project(f.x,f.y+1,f.z);return m.on&&m.x>l&&m.x<c&&m.y>h&&m.y<u})),r.shiftKey)}),t.addEventListener("wheel",r=>{r.preventDefault();let o=this.view.cam,a=o.dist,l=this.view.ground(e.x,e.y);if(o.dist=Rt(a*Math.exp(Rt(r.deltaY,-240,240)*.0011),18,150),l){let c=1-o.dist/a;o.x+=(l.x-o.x)*c,o.z+=(l.z-o.z)*c}this.camMoved+=8},{passive:!1}),addEventListener("blur",()=>{this.keys={},this.press=this.box=this.dragWall=null}),addEventListener("keyup",r=>{this.keys[r.code]=!1}),addEventListener("keydown",r=>{if(!this.playing||ut("#modal").innerHTML){r.code==="Escape"&&ut("#hc")&&ut("#hc").click();return}if(r.ctrlKey||r.metaKey||r.altKey||(this.keys[r.code]=!0,r.repeat))return;let o=r.code;if(o==="Space")r.preventDefault(),this.pauseToggle();else if(o==="Escape")this.view.eye?this.setLook(!1):this.tool||this.mode?this.setTool(null):(this.selected.clear(),this.pick=null);else if(o==="KeyR")this.rot=(this.rot+1)%4;else if(o==="KeyB")this.sim.toggleBell();else if(o==="KeyF")this.fallBack();else if(o==="KeyG")this.selected.size&&(this.mode="fallback",this.toast("Click where they should fall back to."));else if(o==="Comma")this.speed=Math.max(1,this.speed-1),this.didSpeed=!0;else if(o==="Period")this.speed=Math.min(3,this.speed+1),this.didSpeed=!0;else if(o==="KeyH")this.help();else if(/^Digit[1-9]$/.test(o)){let a=+o[5];if(r.shiftKey)this.selected.size&&(this.groups[a]=[...this.selected],this.toast(`Group ${a} saved.`));else{let l=(this.groups[a]||this.sim.squads.filter(c=>c.group===a)).filter(c=>!c.gone);l.length&&(l.every(c=>this.selected.has(c))&&performance.now()-this.lastSel<450&&(this.view.cam.x=l[0].cx,this.view.cam.z=l[0].cz),this.select(l),this.lastSel=performance.now())}}})}unitAt(t,e,i,n=26){let r=null;for(let o of this.sim.units)if(o.side===t){let a=this.view.project(o.x,o.y+1,o.z),l=Math.hypot(a.x-e,a.y-i);l<n&&(n=l,r=o)}return r&&{u:r,d:n}}badge(t){return this.view.project(t.cx,Math.max(...t.units.map(e=>e.y))+4.2,t.cz)}setLook(t){this.looking=t,t||(this.view.eye=null),ut("#look").classList.toggle("on",t),ut("#look").setAttribute("aria-pressed",t),document.body.classList.toggle("looking",t),this.sound.play("click"),t&&this.toast(this.view.eye?"Drag to look around. Press Esc to go back to the map.":"Drag to turn and tilt. Click Look again to go back to moving the map.")}click(t){let e=this.mouse,i=this.sim,n=this.view,r=this.selected;if(this.tool){let m=this.aim();m&&this.tryPlace(m,t);return}let o=n.ground(e.x,e.y);if(this.mode==="fallback"){if(this.mode=null,o){for(let m of r)i.setFallback(m,o.x,o.z);this.mark(o.x,o.z,"#ffffff"),this.toast("Fallback point set.","good")}return}let a=(m,x)=>{let g=n.project(m.x,xe(m.x,m.z)+x,m.z);return g.on&&Math.hypot(g.x-e.x,g.y-e.y)<22},l=i.clues?.find(m=>a(m,2.6));if(l){zh(i,l.id);return}if(i.rat&&(a(i.rat,1)||a(i.rat,4.4))){let m=kh(i,[...r]);m?(i.rat.seen=!0,this.toast(`${Be[m.type].name} are giving chase!`,"good"),this.sound.play("order")):this.toast("No soldiers to send!","bad");return}let c=i.squads.find(m=>{if(m.cx===void 0)return!1;let x=this.badge(m);return x.on&&Math.hypot(x.x-e.x,x.y-e.y)<14});if(c)return this.select([c],t);let h=r.size?this.unitAt("e",e.x,e.y):null,u=this.unitAt("p",e.x,e.y);if(h&&(!u||h.d<=u.d)){for(let m of r)i.orderAttack(m,h.u),m.placed=!0;this.mark(h.u.x,h.u.z,"#ff5a4a"),this.sound.play("order");return}if(u){let m=i.squads.filter(x=>x.type===u.u.type);if(t||!m.every(x=>r.has(x)))return this.select(m,t)}let d=n.building(i,e.x,e.y),f=!d||["wall","gate","plantation","banana","dock"].includes(d.type);if(r.size&&f){d?.type==="wall"?this.orderAt(d.x,d.z):o&&this.orderAt(o.x,o.z);return}r.clear(),this.pick=d,d&&(this.didInspect=!0,d.type==="dock"&&(this.didTrade=!0),this.sound.play("click"))}mark(t,e,i="#8dff6a"){this.sim.chaser&&this.selected.has(this.sim.squads.find(n=>n.id===this.sim.chaser))&&(this.sim.chaser=null),this.marks.push({x:t,z:e,c:i,t:.7})}orderAt(t,e){let i=[...this.selected];if(!i.length)return;let n=this.sim,r=h=>n.byId(n.occ[h])?.type==="wall",o=[];if(r(le(t,e))&&i.length>1){let h=n.buildings.filter(u=>u.type==="wall").sort((u,d)=>Math.hypot(u.x-t,u.z-e)-Math.hypot(d.x-t,d.z-e));for(let u of h)o.length<i.length&&o.every(d=>Math.hypot(d.x-u.x,d.z-u.z)>=7.5)&&o.push(u)}let a=Math.cos(this.view.now.yaw),l=Math.sin(this.view.now.yaw),c=0;i.forEach((h,u)=>{let d=(u-(i.length-1)/2)*6.5,f=o[u]||{x:t+d*a,z:e-d*l};n.orderMove(h,f.x,f.z)?(h.placed=!0,this.mark(h.x,h.z)):c++}),c===i.length?(this.toast("They are too busy running.","bad"),this.sound.play("bad")):this.sound.play("order")}aim(){let t=this.mouse,e=this.view.ground(t.x,t.y);if(this.tool!=="gate")return e;let i=this.view.building(this.sim,t.x,t.y);if(i?.type!=="wall")return e;let n=(a,l)=>this.sim.byId(this.sim.occ[le(i.x+a,i.z+l)])?.type==="wall",r=n(2,0)+n(-2,0),o=n(0,2)+n(0,-2);return r!==o&&(this.rot=r>o?0:1),{x:i.x,z:i.z}}tryPlace(t,e){let i=this.sim.place(this.tool,t.x,t.z,this.rot);if(!i.ok){this.toast(i.reason,"bad"),this.sound.play("bad");return}e||this.setTool(null)}wallLine(t,e){let i=[],n=Math.floor((t.x+96)/2),r=Math.floor((t.z+76)/2),o=Math.floor((e.x+96)/2),a=Math.floor((e.z+76)/2),l=Math.abs(o-n),c=Math.abs(a-r),h=Math.sign(o-n),u=Math.sign(a-r),d=0,f=0;for(i.push(r*96+n);(d<l||f<c)&&i.length<90;)(.5+d)*c<(.5+f)*l?(n+=h,d++):(r+=u,f++),n>=0&&r>=0&&n<96&&r<76&&i.push(r*96+n);return i}placeWall(){let t=this.view.ground(this.mouse.x,this.mouse.y),e=this.dragWall;if(this.dragWall=null,!t||!e)return;let i=0,n="";for(let r of this.wallLine(e,t)){let o=this.sim.place("wall",be(r),Te(r));o.ok?i++:o.reason!=="Something is already there"&&(n=o.reason)}n&&this.toast(i?`${i} wall sections placed. Some blocked: ${n.toLowerCase()}.`:n,i?"info":"bad")}siteText(t,e,i,n){let r=this.sim,o=r.output(t,e,i),a=o==null?t==="tavern"?n.v[le(e,i)]:null:n.score(o);if(a==null||a<0)return null;let l=a>.8?"Excellent spot":a>.5?"Good spot":a>.22?"Fair spot":"Poor spot";return{v:a,text:l+(o==null?"":`: about ${Math.round(o)} ${{fishing:"fish",banana:"bananas",lumber:"timber",plantation:"sugar",distillery:"rum",goldmine:"gold"}[t]} a minute`)}}updateTool(){let t=this.tool;if(!t)return;let e=this.mouse.over&&this.aim(),i=t!=="wall"&&t!=="gate",n=i?this.sim.resourceMap(t,this.rot):null;if(this.view.resources(this.resOn?n:null),this.site=null,!e){this.view.ghost(null);return}let r=this.sim;if(t==="wall"){let l=this.dragWall?this.wallLine(this.dragWall,e):[le(e.x,e.z)],c=r.res.gold,h=r.res.timber;this.view.ghost({type:"wall",cells:l.map(u=>{let d=r.canPlace("wall",be(u),Te(u),0,!0).ok&&c>=3&&h>=1;return d&&(c-=3,h--),{c:u,ok:d}})});return}let o=r.canPlace(t,e.x,e.z,this.rot),a=r.cellsOf(o.x,o.z,o.w,o.d);this.why=o.ok?"":o.reason,o.ok&&n&&(this.site=this.siteText(t,o.x,o.z,n)),this.view.ghost({type:t,x:o.x,z:o.z,rot:this.rot,ok:o.ok,y:Math.max(...a.map(l=>Qe[l])),cells:a.map(l=>({c:l,ok:o.ok}))}),this.view.loop("range",o.x,o.z,t==="cannon"?Ti.range:t==="watchtower"?32:0)}updateCamKeys(t){let e=this.keys,i=this.view.cam,n=i.dist*.85*t,r=0,o=0;(e.KeyW||e.ArrowUp)&&o--,(e.KeyS||e.ArrowDown)&&o++,(e.KeyA||e.ArrowLeft)&&r--,(e.KeyD||e.ArrowRight)&&r++,(r||o)&&(i.x+=(r*Math.cos(i.yaw)+o*Math.sin(i.yaw))*n,i.z+=(-r*Math.sin(i.yaw)+o*Math.cos(i.yaw))*n,this.camMoved+=n),e.KeyQ&&(i.yaw-=t*1.5,this.camMoved+=t*14),e.KeyE&&(i.yaw+=t*1.5,this.camMoved+=t*14)}near(t){let e=this.view.now;return Rt(1.15-Math.hypot(t.x-e.x,t.z-e.z)/(70+e.dist),.12,1)}handle(t){let e=this.sound,i=this.guide;if(this.view.event(t),t.type==="toast")this.toast(t.text,t.tone),t.at&&t.tone==="bad"&&this.alert(t.at.x,t.at.z);else if(t.type==="float")this.floats.length<40&&this.floats.push({...t,t:0}),t.res==="gold"&&e.play("coin");else if(t.type==="shot")e.play("shot",this.near(t));else if(t.type==="cannon")e.play("cannon",this.near(t));else if(t.type==="boom")e.play(t.wet?"splash":"boom",this.near(t));else if(t.type==="sfx")e.play(t.name,t.x!==void 0?this.near(t):1);else if(t.type==="music")e.mode=t.name;else if(t.type==="stage")this.toast(t.n===2?"Fed, housed, and thirsty.":"Rum is flowing. Now, about defense.","good"),e.play("done");else if(t.type==="offer")setTimeout(()=>this.offer(),900);else if(t.type==="choice"){let n=this.sim.wave.ships;i.say({raid:"You raided Spain. I shall pack. The tavern says a whole squadron is fitting out.",tax:"The tavern says Spain is outfitting warships. It seems taxes offend them.",pass:"Very restrained. The tavern says they are coming anyway, on principle."}[t.id],9),this.toast(`Rumor: ${n} Spanish warship${n>1?"s":""} fitting out`,"bad")}else if(t.type==="ratseen")this.toast("A hooded figure! Click them to give chase.","bad"),this.alert(t.x,t.z,8),e.play("bad");else if(t.type==="sabotage")this.toast(t.text,"bad"),this.alert(t.x,t.z,9),e.play("boom",.5);else if(t.type==="foiled")this.toast("Caught in the act! They dropped something and ran.","good"),e.play("done");else if(t.type==="clue"){let n=qi[t.i];this.toast(`Clue: ${n.what.toLowerCase()}. ${n.fits.map(r=>ke[r].name).join(" or ")}.`,"good"),e.play("coin")}else if(t.type==="wrong")i.say(`It was not ${ke[t.k].name}. They have written a song about you, Governor. It is not a kind song. And the real rat is laughing.`,9),this.toast(`Wrong! ${ke[t.k].name} are furious.`,"bad"),e.play("bad");else if(t.type==="trap")this.save(),setTimeout(()=>this.trap(),500);else if(t.type==="third"){let n=t.side==="north"?"north":"west";this.toast(`More ships in the ${n}!`,"bad"),this.alert(t.x,t.z,14),i.say(`And the ${n} beach as well! That is all of the beaches, Governor. We have run out of beaches.`,7)}else if(t.type==="warn"&&this.sim.mission===3){let n=t.side==="north"?"north":"west",r={x:2,z:50},o=Ei[t.side].at;i.say(t.trap?"The letter is sent. The whole armada, on one beach, expecting nobody. I have never enjoyed anything so much. Move everyone there, Governor.":t.raid?"The armada! Harbor, west AND north, and they know where everything is. We never did find the rat. I am hiding in the rum.":`Sails tonight, on the ${n} beach. Our emptiest one. Somebody told them, Governor.`,11),this.toast(t.trap?"The trap is set. Get ready!":t.raid?"The armada is coming to every beach!":`Night raid coming to the ${n} beach!`,t.trap?"good":"bad"),t.trap!=="dock"&&this.alert(o.x,o.z,14),(t.trap==="dock"||t.raid&&!t.trap)&&this.alert(r.x,r.z,14),t.raid&&!t.trap&&this.alert(Ei.north.at.x,Ei.north.at.z,14),this.save()}else if(t.type==="warn"){i.say(["A fisherman saw one dark sail slip behind the volcano. They mean to land on the NORTH beach tonight, right beside the gold. How did they know?","More ships, Governor. Some for the harbor, some for the north beach. They have read our map again.","The treasure fleet. Warships for the harbor and warships for the mine. I have written my will. You are not in it."][t.raid],11),this.toast(["Night raid coming to the north beach!","Attack coming on both beaches!","The treasure fleet is coming!"][t.raid],"bad");let n=Ei.north.at;this.alert(n.x,n.z,14),t.raid&&this.alert(2,50,14),this.save()}else if(t.type==="repelled")i.say(this.sim.mission===3?"They have gone, for now. Next time they bring the whole armada, unless we find the rat and make them write one more letter.":t.again?"We beat the fleet, but the vault is not full. They will be back until it is, or until we are not.":t.raid===1?"They have gone. I counted the gold, then the people. All in the proper order. Patch things up; they will want another go.":"Twice now! They will send everything they have next. I would build accordingly.",10),this.toast("Attack beaten! Back to work.","good"),e.play("win"),this.save();else if(t.type==="sighted"&&!t.n)this.toast(`Lookout: sails to the ${t.side}!`,"bad");else if(t.type==="sighted")this.toast(`Lookout: ${t.n} sail${t.n>1?"s":""} heading for the harbor!`,"bad"),this.alert(2,55);else if(t.type==="siege")e.mode="battle",this.sim.sighted&&i.say("Here they come. I will be under the desk if you need me.",6);else if(t.type==="west"){if(t.side==="north"){i.say(t.early?"Sails in the NORTH! The watchtower has them!":"They are ashore in the NORTH, and heading for the gold!",8),this.toast("Landing on the north beach!","bad"),this.alert(t.x,t.z,14);return}i.say(t.early?"Sails in the WEST! They're going for the OTHER beach!":"They're on the OTHER beach! They're already IN the sugar!",9),this.toast("Landing on the west beach!","bad"),this.alert(t.x,t.z,14)}else t.type==="over"&&(e.mode="calm",this.ending(t))}alert(t,e,i=7){this.alerts.some(n=>Math.hypot(n.x-t,n.z-e)<10)||this.alerts.push({x:t,z:e,t:i})}drawMapBase(){let t=this.mapBase=document.createElement("canvas");t.width=190,t.height=150;let e=t.getContext("2d"),i=e.createImageData(190,150);for(let n=0;n<150;n++)for(let r=0;r<190;r++){let o=r-95,a=n-75,l=ae(o,a),c=1+(ae(o-1,a)-l)*.12,h=l<-2?[22,92,112]:l<0?[58,160,160]:l<1.5?[236,211,155]:l>19?[84,66,66]:ar(o,a)?[112,112,52]:[98,148,66];l>1&&or(o,a)<1.3&&(h=[201,160,104]);let u=(n*190+r)*4;for(let d=0;d<3;d++)i.data[u+d]=Rt(h[d]*(l>0?c:1),0,255);i.data[u+3]=255}e.putImageData(i,0,0)}drawMap(){let t=ut("#map").getContext("2d"),e=this.sim,i=(a,l)=>[a+95,l+75];t.drawImage(this.mapBase,0,0),t.fillStyle="#a3763f",t.fillRect(95,102,4,23),t.fillRect(87,119,16,6);for(let a of e.buildings)t.fillStyle=a.fire>0?"#ff7a1e":{wall:"#4b4238",gate:"#4b4238",mansion:"#f08a86",cannon:"#22252b",watchtower:"#22252b",goldmine:"#ffc93a"}[a.type]||"#7a3b22",t.fillRect(a.x-a.w/2+95,a.z-a.d/2+75,a.w,a.d);for(let a of e.units){if(a.side==="e"&&e.hidden(a))continue;t.fillStyle=a.side==="e"?"#ff2a1c":this.selected.has(a.sq)?"#b8ff6a":"#fff";let[l,c]=i(a.x,a.z);t.fillRect(l-1,c-1,2.4,2.4)}for(let a of[...e.ships,...e.boats]){if(e.hidden(a)||a.hp!==void 0&&a.hp<=0)continue;let[l,c]=i(a.x,a.z);t.fillStyle="#ff2a1c",t.beginPath(),t.arc(Rt(l,3,187),Rt(c,3,147),a.hp?3.4:1.6,0,7),t.fill()}for(let a of[...e.clues||[],...e.rat?.seen?[e.rat]:[]]){let[l,c]=i(a.x,a.z);t.fillStyle=a===e.rat?"#b06bff":"#ffd35a",t.beginPath(),t.arc(l,c,3.6,0,7),t.fill()}for(let a of this.alerts){let[l,c]=i(a.x,a.z),h=4+performance.now()/60%14;t.strokeStyle="#ff2a1c",t.lineWidth=2,t.beginPath(),t.arc(Rt(l,5,185),Rt(c,5,145),h,0,7),t.stroke()}let n=this.view.now,r=n.dist*.52,o=r*.6;t.save(),t.translate(...i(n.x,n.z)),t.rotate(-n.yaw),t.strokeStyle="#fff",t.lineWidth=1.2,t.strokeRect(-r/2,-o/2,r,o),t.restore()}drawOver(t){let e=this.g2,i=Math.min(devicePixelRatio,2),n=this.view,r=this.sim;if((this.over.width!==Math.round(innerWidth*i)||this.over.height!==Math.round(innerHeight*i))&&(this.over.width=Math.round(innerWidth*i),this.over.height=Math.round(innerHeight*i),this.over.style.width=innerWidth+"px",this.over.style.height=innerHeight+"px"),e.setTransform(i,0,0,i,0,0),e.clearRect(0,0,innerWidth,innerHeight),!this.playing)return;let o=(a,l,c,h,u)=>{e.fillStyle="#0b2529",e.fillRect(a-c/2-1,l-1,c+2,7),e.fillStyle=u,e.fillRect(a-c/2,l,c*Rt(h,0,1),5)};e.textAlign="center";for(let a of r.buildings){let l=a.y+({mansion:15,tavern:11,watchtower:16,cannon:13,gate:9,wall:5.5}[a.type]||6.5)*.85;if(!a.done&&a.type!=="wall"){let c=n.project(a.x,l,a.z);c.on&&o(c.x,c.y,44,a.progress,"#f2b632")}else if(a.done&&a.hp<a.max-1&&(a.type!=="wall"||r.time-(a.hitT??-99)<5||a===this.pick)){let c=n.project(a.x,l,a.z);c.on&&o(c.x,c.y,a.type==="wall"?22:48,a.hp/a.max,a.hp<a.max*.35?"#e2554a":"#7cc25a")}}for(let a of r.ships)if(a.hp>0){let l=n.project(a.x,17,a.z);l.on&&o(l.x,l.y,54,a.hp/a.max,"#e2554a")}e.font="700 14px Georgia,serif";for(let a of r.squads)if(a.cx!==void 0){if(!a.units.length)continue;let l=this.badge(a);if(!l.on)continue;e.fillStyle=a.routed?"#c8372d":this.selected.has(a)?"#f2b632":"#123c43",e.beginPath(),e.arc(l.x,l.y,12,0,7),e.fill(),e.strokeStyle="#0b2529",e.lineWidth=2,e.stroke(),e.fillStyle=this.selected.has(a)?"#1d2a2c":"#fff",e.fillText(a.group,l.x,l.y+5)}this.pick&&!this.pick.gone&&n.project(this.pick.x,xe(this.pick.x,this.pick.z),this.pick.z).on&&!this.tool&&n.loop("pick",this.pick.x,this.pick.z,Math.max(this.pick.w,this.pick.d)*.62),e.font='700 15px "Trebuchet MS",sans-serif';for(let a of this.floats){a.t+=t;let l=n.project(a.x,xe(a.x,a.z)+2.5+a.t*2,a.z);l.on&&(e.globalAlpha=Rt(2.2-a.t*1.3,0,1),e.lineWidth=4,e.strokeStyle="#0b2529",e.fillStyle=a.res==="gold"?"#ffd35a":"#fff",e.strokeText(a.text,l.x,l.y),e.fillText(a.text,l.x,l.y),e.globalAlpha=1)}this.floats=this.floats.filter(a=>a.t<1.7);for(let a of this.marks){a.t-=t;let l=n.project(a.x,xe(a.x,a.z)+.2,a.z);e.strokeStyle=a.c,e.lineWidth=3,e.globalAlpha=Rt(a.t*2,0,1),e.beginPath(),e.ellipse(l.x,l.y,8+a.t*26,4+a.t*14,0,0,7),e.stroke(),e.globalAlpha=1}this.marks=this.marks.filter(a=>a.t>0);for(let a of this.alerts){a.t-=t;let l=n.project(a.x,Math.max(0,ae(a.x,a.z))+3,a.z),c=innerWidth,h=innerHeight,u=l.x,d=l.y;l.behind&&(u=c-u,d=h);let f=!l.on;if(f){let x=c/2,g=h/2,p=u-x,w=d-g,M=Math.min((c/2-240)/Math.max(1,Math.abs(p)),(h/2-190)/Math.max(1,Math.abs(w)));u=x+p*M,d=g+w*M}let m=15+Math.sin(performance.now()/110)*3;if(e.fillStyle="#c8372d",e.beginPath(),e.arc(u,d,m,0,7),e.fill(),e.strokeStyle="#fff",e.lineWidth=2,e.stroke(),e.fillStyle="#fff",e.font="700 19px Georgia,serif",e.fillText("!",u,d+6),f){let x=Math.atan2(d-h/2,u-c/2);e.save(),e.translate(u,d),e.rotate(x),e.beginPath(),e.moveTo(m+14,0),e.lineTo(m+3,-8),e.lineTo(m+3,8),e.fill(),e.restore()}}if(this.alerts=this.alerts.filter(a=>a.t>0),this.box){let a=this.box,l=this.mouse;e.strokeStyle="#8dff6a",e.lineWidth=2,e.strokeRect(a.x,a.y,l.x-a.x,l.y-a.y),e.fillStyle="#8dff6a22",e.fillRect(a.x,a.y,l.x-a.x,l.y-a.y)}this.tool&&this.mouse.over&&this.why&&this.tool!=="wall"&&(e.font='700 14px "Trebuchet MS",sans-serif',e.lineWidth=4,e.strokeStyle="#0b2529",e.strokeText(this.why,this.mouse.x,this.mouse.y-18),e.fillStyle="#ffb3a3",e.fillText(this.why,this.mouse.x,this.mouse.y-18)),this.tool&&this.mouse.over&&this.site&&(e.font='700 15px "Trebuchet MS",sans-serif',e.lineWidth=5,e.strokeStyle="#0b2529",e.strokeText(this.site.text,this.mouse.x,this.mouse.y-22),e.fillStyle=this.site.v>.5?"#a9f08a":this.site.v>.22?"#ffe07a":"#ffb3a3",e.fillText(this.site.text,this.mouse.x,this.mouse.y-22)),this.paused&&!r.over&&(e.font="700 26px Georgia,serif",e.lineWidth=6,e.strokeStyle="#0b2529",e.strokeText("Paused. Orders still work.",innerWidth/2,innerHeight-190),e.fillStyle="#fff3dc",e.fillText("Paused. Orders still work.",innerWidth/2,innerHeight-190));for(let a of r.clues||[]){let l=n.project(a.x,xe(a.x,a.z)+2.6,a.z);if(!l.on)continue;let c=14+Math.sin(performance.now()/160)*2;e.globalAlpha=a.t<15?.55+Math.sin(performance.now()/90)*.4:1,e.fillStyle="#f2b632",e.beginPath(),e.arc(l.x,l.y,c,0,7),e.fill(),e.strokeStyle="#0b2529",e.lineWidth=3,e.stroke(),e.fillStyle="#1d2a2c",e.font="700 19px Georgia,serif",e.fillText("?",l.x,l.y+6),e.globalAlpha=1}if(r.rat?.seen){let a=r.rat,l=n.project(a.x,xe(a.x,a.z)+4.4,a.z);l.on&&(e.fillStyle="#5b2a86",e.beginPath(),e.arc(l.x,l.y,13,0,7),e.fill(),e.strokeStyle="#fff",e.lineWidth=2,e.stroke(),e.fillStyle="#fff",e.font="700 17px Georgia,serif",e.fillText("!",l.x,l.y+6))}}advance(t){for(let e=0;e<t/Dt&&!this.sim.over;e++){this.sim.tick();for(let i of this.sim.drain())this.handle(i);if(this.guide.update(Dt,this.sim,this),this.sim.phase==="offer")break}}frame(t){requestAnimationFrame(n=>this.frame(n));let e=(t-this.last)/1e3,i=Math.min(.1,e);if(this.last=t,this.frames++,this.tune(e),this.playing){if(this.updateCamKeys(i),!this.paused){this.acc+=i*this.speed;let o=0;for(;this.acc>=Dt&&o++<10;)this.acc-=Dt,this.sim.tick();o>=10&&(this.acc=0)}for(let o of this.sim.drain())this.handle(o);this.paused||this.guide.update(i,this.sim,this);for(let o of[...this.selected])o.gone&&this.selected.delete(o);this.pick?.gone&&(this.pick=null),this.view.eye?(this.standing=!0,this.tool&&this.setLook(!1)):this.standing&&(this.standing=!1,this.looking&&this.setLook(!1)),this.updateTool();let n=!this.guide.bark&&this.guide.cur,r=n&&n.at&&this.tool===n.tool;if(!r)this.aimKey=null;else{let o=n.id+this.sim.ver+this.rot;o!==this.aimKey&&(this.aimKey=o,this.aimAt=this.sim.goodSpot(n.tool,n.at.x,n.at.z,this.rot))}this.view.point(r?this.aimAt:null),this.frames%6===0&&(this.hud(),this.drawMap()),(this.saveT+=i)>15&&!this.press&&(this.saveT=0,this.save())}else this.view.cam.yaw+=i*.025;this.view.sync(this.sim,this.paused?1:Rt(this.acc/Dt,0,1),this.paused?i*.001:i,this),this.paused&&this.view.updateCam(i),this.drawOver(i),this.view.render()}};window.game=new mh;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
