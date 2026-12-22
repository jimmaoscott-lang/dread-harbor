(()=>{var vt=(n,t,e)=>Math.min(e,Math.max(t,n)),Kt=(n,t,e)=>n+(t-n)*e,ni=(n,t,e)=>{let i=vt((e-n)/(t-n),0,1);return i*i*(3-2*i)},Le=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},gs=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return Kt(Kt(Le(e,i),Le(e+1,i),o),Kt(Le(e,i+1),Le(e+1,i+1),o),a)},fr=(n,t)=>gs(n,t)*.55+gs(n*2.1,t*2.1)*.3+gs(n*4.3,t*4.3)*.15;function il(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var on=-28,an=-34,ys={x:25,z:-14},Pe={x:2,z:30},Ni={x:-44,z:10,rx:15,rz:11};function Wh(n,t){let e=fr(n*.05+9,t*.05+4),i=Math.hypot(n/78,t/56)+(e-.5)*.28,s=ni(1,.74,i),r=-6+s*9;r=Kt(r,-5,ni(24,13,Math.hypot((n-2)/1.3,t-53)));let o=Math.hypot(n-on,t-an),a=Math.atan2(t-an,n-on),l=1+(gs(a*3.2+20,o*.06)-.5)*.5*ni(3,14,o),c=46*Math.pow(Math.max(0,1-o/40),1.55)*l;o<7&&(c=Math.min(c,28+o*.55));let h=ni(24,11,Math.hypot(n-25,t+13))*9;return r+(c+h)*s+(fr(n*.13,t*.13)-.5)*1.3*s}var gf=Wh(25,-13);function ce(n,t){let e=Wh(n,t),i=Math.hypot(n-25,t+13);return i<19?Kt(e,gf,ni(19,12,i)):e}var xf=[[[2,27],[2,21],[3,12],[1,4],[8,1],[17,3],[25,0],[25,-4]],[[3,12],[-10,13],[-20,9],[-32,9],[-42,12]],[[3,12],[16,13],[30,13],[44,6],[52,2]]];function pr(n,t){let e=99;for(let i of xf)for(let s=0;s<i.length-1;s++){let[r,o]=i[s],[a,l]=i[s+1],c=a-r,h=l-o,u=vt(((n-r)*c+(t-o)*h)/(c*c+h*h),0,1);e=Math.min(e,Math.hypot(n-r-c*u,t-o-h*u))}return e}var nl=(n,t)=>vt(1.15-(ce(n,t)-1)/9,0,1),mr=(n,t)=>Math.hypot((n-Ni.x)/Ni.rx,(t-Ni.z)/Ni.rz)<1,ui=2,Ee=96,vs=76,gr=-96,xr=-76,Ye=Ee*vs,he=(n,t)=>vt(Math.floor((t-xr)/ui),0,vs-1)*Ee+vt(Math.floor((n-gr)/ui),0,Ee-1),Se=n=>gr+(n%Ee+.5)*ui,Ae=n=>xr+(Math.floor(n/Ee)+.5)*ui,yf=1.53,ln=new Uint8Array(Ye),yr=new Uint8Array(Ye),ii=new Float32Array(Ye);for(let n=0;n<Ye;n++)ii[n]=ce(Se(n),Ae(n));for(let n=0;n<Ye;n++){let t=Se(n),e=Ae(n);if(t>0&&t<4&&e>26&&e<50||t>-8&&t<8&&e>44&&e<50){yr[n]=1,ln[n]=1;continue}let i=n%Ee,s=Math.floor(n/Ee);i<1||s<1||i>Ee-2||s>vs-2||ii[n]<.35||(ln[n]=Math.max(Math.abs(ii[n+1]-ii[n-1]),Math.abs(ii[n+Ee]-ii[n-Ee]))<5.6?1:0)}var ve=(n,t)=>yr[he(n,t)]?Math.max(yf,ce(n,t)):ce(n,t);function Ui(n,t,e,i){for(let s=0;s<=1;s+=.005){let r=Kt(n,e,s),o=Kt(t,i,s);if(ce(r,o)>.55&&ln[he(r,o)])return{x:r,z:o}}return{x:e,z:i}}var fo=[[12,-36,13,1],[-46,-17,10,.72],[-6,-21,9,.45]],vf=(n,t)=>n>-2&&n<25&&t<-17&&Math.hypot((n-11)/14,(t+33)/18)<1||Math.hypot(n+46,t+15)<7.5||Math.hypot(n+6,t+19)<6.5,Kn=[],xs=[];{let n=il(41),t=(e,i)=>e+n()*(i-e);for(let e=0;e<9e3;e++){let i=t(-80,80),s=t(-58,52),r=ce(i,s),o=Math.hypot(i-on,s-an);pr(i,s)<2.4||Math.hypot(i-25,s+13)<13.5||Math.hypot(i-32,s)<8||yr[he(i,s)]||Math.hypot(i-2,s-26)<6||(r>.7&&r<2.3&&xs.length<170&&n()<.3?xs.push([i,s,t(.65,1.1),t(-.1,.1)]):r>2.4&&r<19&&Kn.length<1050&&(fr(i*.08,s*.08)>.47||r>6)&&!(s>-3&&i>-30&&i<42)&&!mr(i,s)&&Kn.push([i,s,t(.65,1.25)*(o<30?.85:1),0]))}}for(let n of[Kn,xs])n.splice(0,n.length,...n.filter(t=>!vf(t[0],t[1])));var sl=(n,t,e)=>{let i=0;for(let s of Kn)(s[0]-n)**2+(s[1]-t)**2<e*e&&i++;return i},rl=(n,t)=>vt(1.3-.72*Math.hypot((n-Ni.x)/Ni.rx,(t-Ni.z)/Ni.rz)+(gs(n*.11+3,t*.11+8)-.5)*.35,0,1),ol=(n,t)=>{let e=0;for(let[i,s,r,o]of fo)e=Math.max(e,o*vt(1.5*(1-Math.hypot(n-i,t-s)/r),0,1));return e},$h=(n,t)=>vt(sl(n,t,13)/45,0,1),Xh=(n,t)=>{let e=0,i=0;for(let s=6;s<=15;s+=4.5)for(let r=0;r<6.28;r+=.52){let o=n+Math.cos(r)*s,a=t+Math.sin(r)*s;i++,ce(o,a)<-.2&&(e+=.45+1.1*gs(o*.045+31,a*.045+17))}return vt(e/i*2,0,1)};var qt={mansion:{name:"Governor's Mansion",w:22,d:12,hp:2100,desc:"Yours, technically. If it falls, so do you."},dock:{name:"Dock",w:4,d:4,hp:99999,desc:"Choose what to sell. Prices are better when the Merchants are happy."},shack:{name:"Shack",cat:"town",w:4,d:4,hp:170,gold:20,timber:20,time:10,houses:4,desc:"Houses 4 villagers. New ones arrive when there is room."},fishing:{name:"Fishing Hut",cat:"town",w:6,d:6,hp:200,gold:30,timber:15,time:12,workers:3,desc:"Catches food. Must be near the water; some waters hold more fish."},banana:{name:"Banana Grove",cat:"town",w:8,d:8,hp:200,gold:35,timber:15,time:12,workers:3,desc:"Grows something to eat that is not fish. Likes low, warm ground."},lumber:{name:"Lumber Camp",cat:"town",w:8,d:6,hp:220,gold:20,timber:10,time:12,workers:3,desc:"Cuts timber. Must be near trees; the thicker the better."},plantation:{name:"Sugar Plantation",cat:"town",w:10,d:8,hp:240,gold:60,timber:20,time:16,workers:4,desc:"Grows sugar. Needs rich soil, like the dark ground out west."},goldmine:{name:"Gold Mine",cat:"town",mission:2,w:6,d:6,hp:380,gold:140,timber:40,time:22,workers:4,desc:"Digs gold. Only works on a vein; the richest is up north, by the beach."},distillery:{name:"Rum Distillery",cat:"town",w:12,d:6,hp:280,gold:120,timber:30,time:20,workers:3,desc:"Turns sugar into rum."},tavern:{name:"Tavern",cat:"town",w:8,d:8,hp:280,gold:100,timber:30,time:20,workers:1,desc:"Pours rum for morale. Also where rumors start."},cove:{name:"Pirate Cove",cat:"town",mission:4,w:8,d:8,hp:420,gold:150,timber:50,time:20,desc:"Home to a captain and crew who go raiding on their own. Must be near the water. One is plenty."},wall:{name:"Wall",cat:"war",w:2,d:2,hp:320,gold:3,timber:1,time:3,desc:"Drag to draw a line. Squads can stand on top."},gate:{name:"Gate",cat:"war",w:6,d:2,hp:420,gold:30,timber:15,time:10,desc:"Lets your people through a wall. Keeps Spain out, for a while."},watchtower:{name:"Watchtower",cat:"war",w:4,d:4,hp:200,gold:40,timber:25,time:14,desc:"Spots attackers early and carries the alarm bell to nearby workers."},cannon:{name:"Cannon Tower",cat:"war",w:6,d:6,hp:480,gold:180,timber:30,time:20,desc:"Hits ships and troops. Each shot uses 1 gunpowder."},barracks:{name:"Barracks",cat:"war",w:10,d:8,hp:340,gold:100,timber:35,time:18,desc:"Houses 3 squads of 8. Your first comes with 2 squads free; hire the rest with gold."}},qh=140,al={fishing:{res:"food",n:4,t:9},banana:{res:"fruit",n:4,t:10},lumber:{res:"timber",n:7,t:10},plantation:{res:"sugar",n:3,t:12},goldmine:{res:"gold",n:16,t:12}},vi={n:3,t:9},Yh={gold:500,timber:90,food:40,fruit:0,sugar:0,rum:0,powder:8,cannons:0},po=9,mo=1,go=8,Zh=12,ze={musketeer:{name:"Musketeers",hp:55,range:17,dmg:26,reload:3.1,melee:7,mrate:1.1,speed:3.9,size:8},cutlass:{name:"Cutlass Crew",hp:100,range:0,dmg:0,reload:0,melee:17,mrate:.95,speed:4.7,size:8},militia:{name:"Militia",hp:45,range:0,dmg:0,reload:0,melee:9,mrate:1.1,speed:4.3,size:6},marine:{name:"Spanish Marines",hp:66,range:13.5,dmg:18,reload:3.6,melee:6,mrate:1.2,speed:3.1},sailor:{name:"Spanish Sailors",hp:84,range:0,dmg:0,reload:0,melee:13,mrate:1.1,speed:3.6}},Jn={n:10,gold:25},Qn=12,Ge={timber:{name:"Lumber",n:5,gold:5,keep:60,every:5},food:{name:"Fish",n:5,gold:6,keep:100,every:5},fruit:{name:"Bananas",n:5,gold:5,keep:60,every:5}},si={home:2.5,homeMax:20,idleAfter:90,spare:3,job:2,jobMax:12,plainAfter:240,plainEvery:30,plainMax:10,variety:4,campers:4,seek:20},_s=130,jh=3,xo=2,ll=60,Kh=40,vr={raid:{ships:3,crew:16,west:18,gold:600,cannons:2,infamy:80},tax:{ships:2,crew:14,west:12,gold:250,cannons:0,infamy:45},pass:{ships:1,crew:11,west:6,gold:0,cannons:0,infamy:15}},ts=2e3,es=[{at:150,ships:0,crew:0,flank:1,flankCrew:10,flankAt:1,infamy:40,night:!0},{at:800,ships:1,crew:12,flank:1,flankCrew:16,flankAt:20,infamy:65},{at:ts,ships:2,crew:18,flank:2,flankCrew:17,flankAt:40,infamy:95}],Ce={first:45,every:[62,55,48],speed:3.3,work:4,eyes:14,tower:32,grab:2.2,clueTime:100,lies:[0,.2,.3],need:3,calm:40,wrongCost:60},cl=[{ships:0,crew:0,flank:2,flankCrew:11,flankAt:1,infamy:60,night:!0,after:[210,190,170]},{ships:2,crew:16,flank:2,flankCrew:15,flankAt:20,third:2,thirdCrew:15,thirdAt:45,infamy:100,after:[480,400,340]}],yo={dock:{ships:4,crew:18,flank:0,flankCrew:0,flankAt:1,infamy:100},beach:{ships:0,crew:0,flank:4,flankCrew:18,flankAt:1,infamy:100}},vo=100,cn=2500,Xt={spain:{name:"Spain",adj:"Spanish",color:"#c9252b",coat:"#f4e7b0",rival:"england",start:40,guard:.9,haul:{gold:330},prize:"Treasure galleons. Rich, and guarded.",style:"Storms the harbor with marines.",wave:{ships:2,crew:15}},england:{name:"England",adj:"English",color:"#27366b",coat:"#c8372d",rival:"spain",start:25,guard:.65,haul:{gold:170,powder:20},prize:"Navy supply ships. Gold and gunpowder.",style:"Many ships, a long bombardment.",wave:{ships:3,crew:9}},france:{name:"France",adj:"French",color:"#3f6fb5",coat:"#5b86c9",rival:"dutch",start:25,guard:.5,haul:{gold:110,fruit:40,timber:50},prize:"Plantation ships. Bananas, timber, some gold.",style:"Lands on the west beach, behind you.",wave:{ships:0,side:"west",flank:2,flankCrew:13}},dutch:{name:"The Dutch",adj:"Dutch",color:"#e07a1f",coat:"#e07a1f",rival:"france",start:15,guard:.3,haul:{gold:80,food:60,timber:40},prize:"Fat, slow traders. Easy, but it adds up.",style:"Hires night raiders for the north beach.",wave:{ships:0,side:"north",flank:2,flankCrew:11,night:!0}}},ee={men:12,min:6,fit:75,rest:12,hand:6,leg:13,captain:80,worth:{gold:1,powder:4,timber:1,food:1.2,fruit:1},bold:[{name:"Careful",haul:.65,odds:.12,anger:9,time:52},{name:"Bold",haul:1,odds:0,anger:16,time:62},{name:"Reckless",haul:1.5,odds:-.16,anger:27,time:74}],gift:100,giftMore:90,soothe:18,trade:12,cool:.5,grudge:[.4,.6,.8],finalPrep:90},ki={maud:{name:"Black Maud",who:"Greedy. Big hauls, but sometimes ignores your list and robs Spain.",haul:1.25,odds:0,luck:.2,rogue:.25},cobb:{name:"Careful Cobb",who:"Checks everything twice. Fewer disasters, smaller hauls.",haul:.85,odds:.12,luck:.1,rogue:0},finch:{name:"Lucky Finch",who:"Could bring back anything. Has.",haul:1.05,odds:-.04,luck:.7,rogue:0}},_r={gold:420,timber:130,food:140,fruit:0,sugar:0,rum:6,powder:10,cannons:0},hn=[{name:"Deckhand",desc:"Learn the ropes.",crew:1,ships:[0,0,0,0],hp:1,hull:1,tower:0,wait:0},{name:"Captain",desc:"Bigger attacks. Spain will not wait.",crew:1.3,ships:[0,1,0,0],hp:1.15,hull:1.35,tower:25,wait:330},{name:"Dread Pirate",desc:"They send everyone. Good luck.",crew:1.6,ships:[1,1,1,1],hp:1.3,hull:1.7,tower:45,wait:250}],bs={tower:.035,squad:.05,gold:1/12e3,max:.9,ship:1.45},is={hp:620,reload:5,dmg:34,range:62,bombard:16},Ci={range:48,dmg:40,splash:2.8,reload:6.5,ship:45},Yi=72,Zi=35,He={dockers:{name:"Dockworkers",who:"They haul, fish and build.",share:.4,happy:"Working faster",angry:"Working slowly",perk:"Happy: work faster. Angry: work slowly."},smugglers:{name:"Smugglers",who:"Pirates, though they dislike the word.",share:.2,happy:"Cheap gunpowder",angry:"Gunpowder costs more",perk:"Happy: cheap gunpowder. Angry: costly gunpowder."},faithful:{name:"The Faithful",who:"Do-gooders. They keep a list.",share:.2,happy:"Nursing your wounded",angry:"Not nursing your wounded",perk:"Happy: wounded heal faster. Angry: they barely heal."},merchants:{name:"Merchants",who:"They count things, mostly yours.",share:.2,happy:"Paying more for your goods",angry:"Paying less for your goods",perk:"Happy: goods sell for more. Angry: for less."}};var Ms=.1,ws=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),ji=[{fits:["dockers","smugglers"],what:"A boot print in fresh tar",means:"Someone who works around boats."},{fits:["dockers","faithful"],what:"A glove, darned three times",means:"Someone who mends things. The others would buy new, or steal new."},{fits:["dockers","merchants"],what:"Half a cargo list",means:"Someone who loads the crates, or counts them."},{fits:["smugglers","faithful"],what:"A candle burned down to the end",means:"Someone who is up at midnight, praying or worse."},{fits:["smugglers","merchants"],what:"A shiny Spanish coin",means:"Someone who asks what a thing pays."},{fits:["faithful","merchants"],what:"A note in lovely handwriting",means:"Someone who can write."}],bo={dockers:"Old Nettle, who runs the crane",smugglers:"Quill, the Smuggler Queen's bookkeeper",faithful:"Deacon Crumb, keeper of the list",merchants:"Penny Farthingale, of the counting house"};function hl(n){let t=Object.keys(He);n.traitor=t[Math.floor(n.rnd()*t.length)],n.bag=ji.map((e,i)=>i).filter(e=>ji[e].fits.includes(n.traitor)).sort(()=>n.rnd()-.5),n.rat=null,n.ratT=Ce.first,n.clues=[],n.notes=[],n.strikes=0,n.foiled=0,n.wrong=[],n.caught=!1,n.trapAt=null,n.accT=0,n.chaser=null}var _f=n=>{let t=[],e=n.buildings.filter(i=>i.done&&qt[i.type].cat&&i.type!=="wall"&&i.type!=="gate");for(let i of e)i.type!=="cannon"&&i.fire<=0&&t.push({kind:"fire",b:i});for(let i of e)i.type==="cannon"&&i.hp>i.max*.5&&t.push({kind:"tower",b:i});return n.res.powder>=10&&t.push({kind:"powder"},{kind:"powder"}),n.res.food+n.res.fruit>=60&&t.push({kind:"food"},{kind:"food"}),n.res.gold>=150&&t.push({kind:"gold"},{kind:"gold"}),t},Jh=(n,t)=>t.target?n.byId(t.target):n.dock;function bf(n){let t=_f(n),e=[...new Set(t.map(h=>h.kind))].filter(h=>h!==n.lastJob);if(!e.length){n.ratT=10;return}let i=e[Math.floor(n.rnd()*e.length)],s=t.filter(h=>h.kind===i),r=s[Math.floor(n.rnd()*s.length)],o=r.b||n.dock,a=n.fieldTo(o),l=n.buildings.filter(h=>h.type==="shack"&&h.done&&h!==o).map(h=>{let u=n.openCell(h.x,h.z);return{...u,far:a[u.c]}}).filter(h=>h.far>7&&h.far<90),c=l[Math.floor(n.rnd()*l.length)];if(!c){n.ratT=8;return}n.lastJob=i,n.rat={id:n.nextId++,x:c.x,z:c.z,px:c.x,pz:c.z,y:0,yaw:0,look:0,kind:i,target:r.b?r.b.id:0,t:0,work:0,seen:!1,jx:0,jz:0},n.chaser=null}function _o(n,t){n.emit("puff",{x:n.rat.x,z:n.rat.z}),n.rat=null,n.chaser=null,n.ratT=t}function Qh(n,t){if(!t&&n.rnd()<Ce.lies[n.level]){let i=ji.map((s,r)=>r).filter(s=>!ji[s].fits.includes(n.traitor));return i[Math.floor(n.rnd()*i.length)]}let e=n.bag.shift();return n.bag.push(e),e}function tu(n,t,e){n.notes.push({i:t,sure:e}),n.emit("clue",{i:t,sure:e})}function Mf(n){let t=n.rat,e=Jh(n,t),i=n.res,s;if(t.kind==="fire")e.fire=18,s=`Someone set fire to the ${qt[e.type].name}!`;else if(t.kind==="tower")n.damage(e,e.max*.4,!0),s="Someone wrecked a Cannon Tower!";else if(t.kind==="powder"){let r=Math.ceil(i.powder*.5);i.powder-=r,s=`Someone tipped ${r} gunpowder into the sea!`}else if(t.kind==="food"){let r=Math.floor(Math.min(120,i.food*.4)),o=Math.floor(Math.min(80,i.fruit*.4));i.food-=r,i.fruit-=o,s=`Someone spoiled ${r+o} food!`}else{let r=Math.floor(Math.min(350,i.gold*.25));i.gold-=r,s=`Someone stole ${r} gold!`}n.strikes++,n.clues.push({id:n.nextId++,x:t.x,z:t.z,i:Qh(n,!1),t:Ce.clueTime}),n.emit("sabotage",{kind:t.kind,text:s,x:t.x,z:t.z}),_o(n,Ce.every[n.level])}function eu(n){n.accT=Math.max(0,n.accT-Ms);for(let s of[...n.clues])(s.t-=Ms)<=0&&(n.clues.splice(n.clues.indexOf(s),1),n.say("A clue was trampled before anyone picked it up.","bad"));if(n.caught)return;let t=n.rat;if(!t){(n.ratT-=Ms)<=0&&bf(n);return}t.px=t.x,t.pz=t.z,t.t+=Ms,t.walk=!1,t.act="";let e=Jh(n,t);if(!e||t.t>70)return _o(n,15);let i=n.units.filter(s=>s.side==="p"&&s.hp>0);if(i.some(s=>ws(s,t)<Ce.grab))return n.foiled++,n.emit("foiled",{x:t.x,z:t.z}),tu(n,Qh(n,!0),!0),_o(n,Ce.every[n.level]*1.25);if(!t.seen&&(i.some(s=>ws(s,t)<Ce.eyes)||n.buildings.some(s=>s.type==="watchtower"&&s.done&&ws(s,t)<Ce.tower))&&(t.seen=!0,n.emit("ratseen",{x:t.x,z:t.z})),n.chaser){let s=n.squads.find(r=>r.id===n.chaser);!s||s.routed?n.chaser=null:n.every("chase",.6)&&n.orderMove(s,t.x,t.z)}(e===n.dock?ws(t,e)<3:n.rectDist(t,e)<2.4)?(t.act="hammer",t.yaw=Math.atan2(e.x-t.x,e.z-t.z),(t.work+=Ms)>Ce.work&&Mf(n)):n.step(t,n.fieldTo(e),"f",Ce.speed)==="lost"&&(t.lost=(t.lost||0)+Ms)>3&&_o(n,10)}function iu(n,t=[]){if(!n.rat)return null;let e=(t.length?t:n.squads).filter(s=>!s.routed&&s.units.length),i=e.sort((s,r)=>ws({x:s.cx,z:s.cz},n.rat)-ws({x:r.cx,z:r.cz},n.rat))[0];return i?(n.chaser=i.id,n.orderMove(i,n.rat.x,n.rat.z),i.placed=!0,i):null}function nu(n,t){let e=n.clues.find(i=>i.id===t);return e?(n.clues.splice(n.clues.indexOf(e),1),tu(n,e.i,!1),!0):!1}var su=n=>Object.fromEntries(Object.keys(He).map(t=>[t,n.notes.filter(e=>ji[e.i].fits.includes(t)).length]));function ul(n){return n.caught?"The traitor is caught":n.phase!=="town"?"Not during an attack":n.notes.length<Ce.need?`You need ${Ce.need} clues first`:n.accT>0?`The town needs ${Math.ceil(n.accT)} seconds to calm down`:""}function ru(n,t){let e=ul(n);return e||(n.wrong.includes(t)?"You already tried them":t===n.traitor?(n.caught=!0,n.rat=null,n.clues=[],n.chaser=null,n.phase="offer",n.emit("trap"),""):(n.wrong.push(t),n.factions[t]=vt(n.factions[t]-35,4,100),n.accT=Ce.calm,n.townT+=Ce.wrongCost,n.emit("wrong",{k:t}),""))}var Ss=.1,zi=Object.keys(Xt),Mr=(n,t,e)=>t+n.rnd()*(e-t),un={x:17,z:43.5},ou={x:118,z:150};function fl(n){n.temper=Object.fromEntries(zi.map(t=>[t,Xt[t].start])),n.robbed=Object.fromEntries(zi.map(t=>[t,0])),n.gifts=Object.fromEntries(zi.map(t=>[t,0])),n.demand=null,n.askT=60,n.crew=null,n.lent=[],n.plunder=0,n.trips=0,n.best=0,n.foes=[],n.final=n.famous=!1,n.reports=[]}var Ts=n=>n<30?"Calm":n<55?"Annoyed":n<80?"Angry":"Furious",Mo=n=>Math.round(Object.keys(n).reduce((t,e)=>t+n[e]*ee.worth[e],0)),wo=n=>n.map(t=>Xt[t].name).join(" and ");function pl(n,t){let e=n.crew,i=Object.keys(ki).filter(r=>r!==e?.captain);if(!t){if(n.res.gold<ee.captain)return"Not enough gold";if(e.state!=="port")return"They are at sea";n.res.gold-=ee.captain}let s=i[Math.floor(n.rnd()*i.length)];return e?e.captain=s:n.crew={captain:s,state:"port",t:0,rest:8,men:ee.men,hull:100,bold:1,sail:!0,leave:Object.fromEntries(zi.map(r=>[r,!1])),target:null,long:0,...un,px:un.x,pz:un.z,yaw:0},n.emit("captain",{captain:s}),""}function So(n,t,e=n.crew.bold,i=n.squads.filter(s=>s.aboard).length){let s=n.crew;return vt(1.03-Xt[t].guard*.42-(100-s.hull)/260-(ee.men-s.men)*.025+ee.bold[e].odds+i*.09+ki[s.captain].odds,.1,.97)}var To=n=>{let t=n.crew;return t.sail?n.phase!=="town"?"Not while a fleet is coming":t.hull<ee.fit?"Patching the ship":t.men<ee.min?"Looking for hands":t.rest>0?"Resting":zi.every(e=>t.leave[e])?"Nobody left on the list to rob":"":"Staying home, as ordered"};function wf(n){let t=n.crew,e=zi.filter(l=>!t.leave[l]),i=ki[t.captain],s=i.rogue&&n.rnd()<i.rogue,r=s?zi:e,o=l=>Mo(Xt[l].haul)*So(n,l)*Mr(n,.6,1.4),a=s?"spain":r.map(l=>[l,o(l)]).sort((l,c)=>c[1]-l[1])[0][0];t.rogue=t.leave[a],t.target=a,t.state="out",t.t=0,t.long=ee.bold[t.bold].time,t.trip=t.bold,t.home=!1,t.result=null,n.trips++,n.lent=n.squads.filter(l=>l.aboard&&!l.routed&&l.units.length);for(let l of n.lent)n.squads.splice(n.squads.indexOf(l),1),n.units=n.units.filter(c=>c.sq!==l),l.attack=null;n.emit("sailed",{target:a,rogue:t.rogue,lent:[...n.lent]})}function Sf(n){let t=n.crew,e=t.target,i=Xt[e],s=ee.bold[t.trip],r=ki[t.captain],o=n.lent.length,a=n.rnd()<So(n,e,t.trip,o),l={},c=(a?1:.2)*s.haul*r.haul*(1+o*.3)*Mr(n,1-r.luck,1+r.luck)/n.L.crew**.35;for(let f in i.haul)l[f]=Math.round(i.haul[f]*c);let h=Math.min(t.men-2,Math.floor(Mr(n,a?0:2,a?2.4:5))),u=Math.round(Mr(n,a?6:28,a?18:46)*(1-o*.1)),d=0;if(!a)for(let f of n.lent)for(let p=0;p<2&&f.units.length>1;p++)f.units.pop(),d++;t.result={ok:a,k:e,haul:l,men:h,dent:u,hurt:d,rogue:t.rogue,value:Mo(l),bonus:a&&n.rnd()<.16?"cannon":a&&n.rnd()<.22?"people":""}}function Tf(n){let t=n.crew,e=t.result;t.state="port",t.rest=ee.rest,t.x=t.px=un.x,t.z=t.pz=un.z,t.target=null;for(let s of n.lent)s.units.forEach((r,o)=>{r.x=r.px=Pe.x-1+o%3,r.z=r.pz=27+Math.floor(o/3),r.hp=Math.max(r.hp,r.max*.5),n.units.push(r)}),s.routed=!1,s.cx=Pe.x,s.cz=27,n.squads.push(s),n.orderMove(s,9,20);if(n.lent=[],!e){n.emit("home",{early:!0});return}for(let s in e.haul)n.res[s]+=e.haul[s];n.plunder+=e.value,n.best=Math.max(n.best,e.value),t.men-=e.men,t.hull=Math.max(12,t.hull-e.dent),n.robbed[e.k]++,n.lastJob={ok:e.ok,t:n.time,bold:t.trip},wr(n,e.k,ee.bold[t.trip].anger*(e.ok?1:.7)*(1+n.level*.12));let i=Xt[e.k].rival;if(wr(n,i,-5),e.bonus==="cannon"&&n.res.cannons++,e.bonus==="people")for(let s=0;s<2;s++)n.addVillager(Pe.x+Mr(n,-1,1),46);n.reports.unshift({...e,at:Math.floor(n.time-n.t0)}),n.reports.length=Math.min(3,n.reports.length),n.emit("home",e)}function wr(n,t,e){let i=Ts(n.temper[t]),s=n.temper[t]=vt(n.temper[t]+e,0,100),r=Ts(s);i!==r&&n.emit("temper",{k:t,now:r,up:e>0})}function au(n){let t=n.crew;return t?.state!=="out"?"They are not at sea":t.result?"They are already on the way home":t.home?"They have heard you":(t.home=!0,t.t=Math.max(t.t,t.long-Math.max(ee.leg,t.t)),"")}var ml=(n,t)=>ee.gift+n.gifts[t]*ee.giftMore;function lu(n,t){let e=ml(n,t);return n.res.gold<e?"Not enough gold":n.phase!=="town"?"Too late for presents":(n.res.gold-=e,n.gifts[t]++,wr(n,t,-ee.soothe),"")}function gl(n){let t=n.demand;return t?n.res.gold<t.gold?"Not enough gold":(n.res.gold-=t.gold,n.demand=null,wr(n,t.k,-ee.soothe),""):"Nobody is asking"}function cu(n){let t=n.foes.length?n.foes:[br(n)[0]],e=t.map(l=>Xt[l].wave),i=l=>e.reduce((c,h)=>c+(h[l]||0),0),s=l=>Math.max(...e.map(c=>c[l]||0)),r=1+n.raid*.06+n.plunder/cn*.35+(n.final?.15:0),o=e.filter(l=>l.side),a=i("ships");return{ships:Math.min(4,a),crew:s("crew")*r,flank:o[0]?.flank||0,flankCrew:(o[0]?.flankCrew||0)*r,flankAt:a&&o[0]?18:1,third:o[1]?.flank||0,thirdCrew:(o[1]?.flankCrew||0)*r,thirdAt:40,infamy:100,night:e.every(l=>l.night)}}var br=n=>[...zi].sort((t,e)=>n.temper[e]-n.temper[t]),hu=(n,t,e=0)=>{if(n.mission!==4)return"spain";let i=n.foes.filter(s=>t==="dock"?Xt[s].wave.ships:Xt[s].wave.side===t);return i[e%i.length]||n.foes[0]||"spain"};function dl(n,t,e){n.foes=t,n.side=t.map(i=>Xt[i].wave.side).find(Boolean)||"west",n.demand=null,n.brace(e)}function uu(n){let t=n.crew,e=n.phase==="town";if(!t&&n.has("cove")&&pl(n,!0),t)if(t.px=t.x,t.pz=t.z,t.state==="port"){if(t.rest=Math.max(0,t.rest-Ss),t.hull<100&&n.has("cove")){let s=n.res.timber>1;t.hull=Math.min(100,t.hull+Ss*(s?1.3:.4)),s&&(n.res.timber-=Ss*.3)}t.men<ee.men&&n.has("cove")&&n.res.gold>20&&n.every("hands",5)&&(t.men++,n.res.gold-=ee.hand),!t.rest&&n.has("cove")&&!To(n)&&wf(n)}else{let s=t.long/2,r=ee.leg;t.long-t.t>r||n.phase!=="siege"||t.t<s?t.t+=Ss:t.waiting||(t.waiting=!0,n.emit("waiting")),n.phase!=="siege"&&(t.waiting=!1),t.t>=s&&!t.result&&!t.home&&Sf(n);let a=vt(Math.min(t.t,t.long-t.t)/r,0,1),l=a*a*(3-2*a);t.x=un.x+(ou.x-un.x)*l,t.z=un.z+(ou.z-un.z)*Math.sqrt(l)*(.6+.4*l);let c=t.x-t.px,h=t.z-t.pz;Math.hypot(c,h)>.001&&(t.yaw=Math.atan2(c,h)),t.t>=t.long&&Tf(n)}if(!e)return;if(n.infamy=Math.max(...zi.map(s=>n.temper[s])),n.every("temper",10))for(let s of zi){let r=Xt[s].start;s==="spain"?n.temper[s]=Math.min(100,n.temper[s]+ee.grudge[n.level]):n.temper[s]>r&&(n.temper[s]=Math.max(r,n.temper[s]-ee.cool))}if(n.every("convoy",40)){let s=zi.filter(r=>n.temper[r]<30).length;s&&(n.res.gold+=s*ee.trade,n.emit("float",{x:Pe.x,z:46,text:`+${s*ee.trade} gold from friendly traders`,res:"gold"}))}if(n.demand){if((n.demand.t-=Ss)<=0){let s=n.demand.k;n.demand=null,wr(n,s,9),n.say(`${Xt[s].name} did not get an answer.`,"bad")}}else if((n.askT-=Ss)<=0){let s=br(n).filter(r=>n.temper[r]>=55&&n.temper[r]<80);if(n.askT=25,s.length){let r=s[0],o=Math.round((40+n.temper[r])*(1+n.level*.2)/5)*5;n.demand={k:r,gold:o,t:45},n.askT=110,n.emit("demand",{k:r,gold:o})}}if(n.townT>15&&n.plunder>=cn&&!n.final)return n.final=!0,dl(n,br(n).filter((s,r)=>r<(n.level?3:2)||n.temper[s]>=55),ee.finalPrep);if(n.townT>20&&!n.famous&&n.plunder>=cn/2)return n.famous=!0,dl(n,br(n).slice(0,1));let i=br(n)[0];n.townT>20&&n.temper[i]>=80&&dl(n,[i])}function du(n){for(let t of n.foes)n.temper[t]=Math.min(n.temper[t],42);n.foes=[]}var fu=n=>n.lent.map(t=>ze[t.type].name).join(" and ");var Pt=.1,Ef=0,Af=1,An=2,Eo=3,pu=4,mu=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.42],[1,-1,1.42],[-1,1,1.42],[-1,-1,1.42]],Yt=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),Oi={x:ys.x,z:-4};var gu=Ui(-82,9,-40,9),Ze={west:{at:gu,lands:[gu,Ui(-82,4,-40,5)],from:n=>[-168,16+n*14,-96,12+n*14],away:[-90,0]},north:{at:Ui(12,-80,12,-30),lands:[Ui(4,-80,4,-30),Ui(12,-80,12,-30),Ui(20,-80,20,-30)],from:n=>[4+n*26,-185-n*6,2+n*24,-73],away:[0,-110]}},Cf=[Ui(-13,56,-13,18),Ui(17,56,17,18),Ui(-4,50,-4,18),Ui(9,50,9,18)],Cn=class n{constructor(t=11,e=1,i=0){this.level=i,this.townT=0,this.t0=0,this.grow=1,this.carried=!1,this.rs=t>>>0,this.mission=e,this.side=e===2?"north":"west",this.raid=0,this.mined=0,this.minesLost=0,this.time=0,this.phase="town",this.stage=1,this.stageT=0,this.res={...Yh},this.morale=60,this.moraleWhy=[],this.infamy=5,this.factions={dockers:60,smugglers:60,faithful:60,merchants:60},this.mood={},this.wants={dockers:[],smugglers:[],faithful:[],merchants:[]},this.policy=null,this.selling={timber:!1,food:!1,fruit:!1},this.traded=0,this.rumMade=0,this.rumSold=0,this.choice=null,this.timer=0,this.buildings=[],this.villagers=[],this.squads=[],this.units=[],this.ships=[],this.boats=[],this.balls=[],this.events=[],this.nextId=1,this.occ=new Int32Array(Ye),this.kind=new Uint8Array(Ye),this.ver=1,this.fields=new Map,this.bell=!1,this.sighted=!1,this.westSpotted=!1,this.starving=0,this.plain=0,this.deaths=0,this.grief=0,this.unpaid=0,this.usedMilitia=!1,this.freeSquads=!1,this.acc={},this.siegeT=0,this.westSpawned=!1,this.retreating=!1,this.kills=0,this.enemyTotal=0,this.stats={built:0,lost:0},this.addBuilding("mansion",ys.x,ys.z,0,!0),this.dock={id:-1,type:"dock",x:Pe.x,z:Pe.z,w:4,d:4,hp:1,max:1,done:!0,progress:1};for(let[s,r]of[[14,16],[20,17],[-6,8]])this.addBuilding("shack",s,r,0,!0);for(let s=0;s<12;s++)this.addVillager(ie(this,-6,10),ie(this,10,20));this.thirdDone=!1,e>=2&&this.settle(),e===3&&(this.side="west",this.digIn(),hl(this)),e===4&&(this.side="west",this.digIn(),fl(this))}rnd(){return this.rs=this.rs*1664525+1013904223>>>0,this.rs/4294967296}settle(){this.res={..._r},this.infamy=25,this.policy="half",this.rumMade=Qn,this.freeSquads=!0;for(let[e,i,s,r]of[["shack",10,10,1],["shack",24,10,.5],["fishing",-13,31,.6],["lumber",5,-3,1],["distillery",-14,17,.7],["tavern",11,5,.5],["barracks",28,18,1]]){let o=this.nearestSpot(e,i,s),a=this.addBuilding(e,o.x,o.z,0,!0);a.hp=a.max*r}for(let e=0;e<5;e++)this.addVillager(ie(this,-6,10),ie(this,10,20));let t=this.buildings.find(e=>e.type==="barracks");this.spawnSquad("musketeer",t),this.spawnSquad("cutlass",t),this.events=[]}digIn(){Object.assign(this.res,{gold:750,timber:200,food:200,fruit:40,powder:45});for(let[t,e,i]of[["shack",16,9],["shack",-8,2],["banana",24,22],["goldmine",-6,-21],["cannon",-8,26],["cannon",12,27],["watchtower",4,4],["plantation",-42,12]]){let s=this.nearestSpot(t,e,i);s&&this.addBuilding(t,s.x,s.z,0,!0)}for(let t of this.buildings)t.hp=t.max;for(let t=0;t<8;t++)this.addVillager(ie(this,-6,10),ie(this,10,20));this.events=[]}openCell(t,e){let i=-1,s=1e9;for(let r=0;r<Ye;r++)if(this.cellCost(r,"f")===1){let o=Math.hypot(Se(r)-t,Ae(r)-e);o<s&&(s=o,i=r)}return{c:i,x:Se(i),z:Ae(i)}}static carry(t,e=0,i=2){let s=n.load(t);s.level=e,s.mission=i,s.side=i===2?"north":"west",s.thirdDone=!1,s.carried=!0,s.t0=s.time,s.over=!1,s.result=null,s.phase="town",s.stage=1,s.choice=null,s.raid=s.mined=s.minesLost=s.deaths=s.kills=s.enemyTotal=s.siegeT=s.stageT=s.townT=s.timer=s.grief=s.unpaid=s.starving=0,s.infamy=25,s.stats={built:0,lost:0},s.rat=null,s.clues=[],s.wrong=[],s.trapAt=null,s.bell=s.retreating=s.sighted=s.westSpotted=s.westSpawned=s.dockLanded=s.firstShot=s.usedMilitia=!1,s.ships=[],s.boats=[],s.balls=[],s.freeSquads=!0,s.policy||="half";for(let r of[...s.squads])r.type==="militia"&&s.disband(r);s.units=s.units.filter(r=>r.side==="p"&&r.hp>0);for(let r of s.units)r.hp=r.max,r.tgt=null;for(let r of s.buildings)r.fire=0;for(let r of s.villagers)r.inside&&(r.inside=!1,r.x=r.px=r.wx=Oi.x+r.jx*3,r.z=r.pz=r.wz=Oi.z+r.jz),r.hp=30;for(let r of s.squads){for(r.morale=100,r.routed=!1,r.attack=null;r.units.length<ze[r.type].size;){let o=r.units[0];r.units.push(s.addUnit(r.type,"p",o.x+ie(s,-1,1),o.z+ie(s,-1,1),r))}s.orderMove(r,r.dest.x,r.dest.z)}for(let r of["musketeer","cutlass"])s.squads.length<2&&s.spawnSquad(r,{...Oi,d:4});for(let r in _r)s.res[r]=Math.max(s.res[r],_r[r]);return s.grow=1+Math.min(bs.max,s.count("cannon",!1)*bs.tower+Math.max(0,s.squads.length-2)*bs.squad+Math.max(0,s.res.gold-_r.gold)*bs.gold),i===3&&hl(s),i===4&&fl(s),s.events=[],s}save(){return structuredClone({...this,events:[],fields:null,rmap:null})}static load(t){let e=Object.assign(Object.create(n.prototype),structuredClone(t));e.fields=new Map,e.rmap=void 0,e.level??=0,e.townT??=0,e.t0??=0,e.grow??=1,e.plain??=0,e.res.fruit??=0,e.selling.fruit??=!1;for(let i of e.buildings)delete i.cleared;return e}emit(t,e={}){this.events.push({type:t,...e})}say(t,e="info",i){this.emit("toast",{text:t,tone:e,at:i})}get moreShips(){return this.L.ships[this.mission-1]}get L(){return hn[this.level]}cellsOf(t,e,i,s){let r=[];for(let o=0;o<s/ui;o++)for(let a=0;a<i/ui;a++)r.push(he(t-i/2+(a+.5)*ui,e-s/2+(o+.5)*ui));return r}footprint(t,e,i,s=0){let r=qt[t],{w:o,d:a}=r;s%2&&([o,a]=[a,o]);let l=Math.round((e-o/2-gr)/ui)*ui+gr+o/2,c=Math.round((i-a/2-xr)/ui)*ui+xr+a/2;return{x:l,z:c,w:o,d:a}}cost(t){let e=qt[t];return{gold:e.gold+(t==="cannon"?this.L.tower*this.count("cannon",!1)-(this.res.cannons>0?qh:0):0),timber:e.timber}}canPlace(t,e,i,s=0,r=!1){let o=this.footprint(t,e,i,s),a=this.cellsOf(o.x,o.z,o.w,o.d),l=f=>({ok:!1,reason:f,...o});if(Math.abs(o.x)>90||Math.abs(o.z)>70)return l("Off the island");let c=99,h=-99,u=t==="wall"||t==="gate";for(let f of a){if(!ln[f])return l(ii[f]<.35?"Too wet":"Too steep");if(yr[f])return l("That is the dock");if(this.occ[f]&&!(t==="gate"&&this.byId(this.occ[f])?.type==="wall"))return l("Something is already there");if(!u&&Se(f)>-1&&Se(f)<5&&Ae(f)>23)return l("Keep the way to the dock clear");c=Math.min(c,ii[f]),h=Math.max(h,ii[f])}if(!u&&c<(t==="fishing"||t==="cove"||t==="watchtower"||t==="cannon"?.5:1.1))return l("Too close to the water");if(h-c>(t==="wall"?9:t==="goldmine"?5:3))return l("Too steep");if(t==="goldmine"&&ol(o.x,o.z)<.15)return l("No gold here");if(t==="cove"&&this.count("cove",!1))return l("One cove is plenty");if(t==="fishing"||t==="cove"){let f=!1;for(let p=0;p<6.28;p+=.4)ce(o.x+Math.cos(p)*11,o.z+Math.sin(p)*(t==="cove"?12:11))<0&&(f=!0);if(!f)return l("Must be near the water")}if(t==="lumber"&&sl(o.x,o.z,13)<8)return l("Must be near trees");if(t==="banana"&&nl(o.x,o.z)<.2)return l("Too high and cold for bananas");if(t==="plantation"&&rl(o.x,o.z)<.5)return l("The soil is too poor here");if(t==="barracks"&&this.count("barracks",!1)>=xo)return l(`${xo} barracks is the limit`);for(let f of this.units)if(f.side==="e"&&Math.abs(f.x-o.x)<o.w/2+1&&Math.abs(f.z-o.z)<o.d/2+1)return l("The enemy is standing there");let d=this.cost(t);return!r&&(this.res.gold<d.gold||this.res.timber<d.timber)?l(this.res.gold<d.gold?"Not enough gold":"Not enough timber"):{ok:!0,...o}}quality(t,e,i){if(t==="goldmine")return .5+1.1*ol(e,i);let s={plantation:rl,banana:nl,lumber:$h,fishing:Xh}[t];return s?.6+.7*s(e,i):1}output(t,e,i,s=qt[t].workers,r=this.quality(t,e,i)){let o=al[t],a=o?o.n:t==="distillery"?vi.n:0;if(!a)return null;let l=qt[t],c=this.fieldTo(this.dock),h=l.w/2+1,u=l.d/2+1,d=1/0;for(let[x,g]of[[h,0],[-h,0],[0,u],[0,-u],[h,u],[h,-u],[-h,u],[-h,-u]]){let m=he(e+x,i+g);this.cellCost(m,"f")===1&&(d=Math.min(d,c[m]))}let f=Math.max(0,d*ui-3),p=t==="goldmine";return f<500?s*(p?Math.round(a*r):a)*60/((o?o.t/(p?1:r):vi.t)+2*f/3.1):0}resourceMap(t,e=0){let i=t+e+":"+this.ver;if(this.rmap?.key===i)return this.rmap;let s=new Float32Array(Ye).fill(-1),r=0,o=null,a=t==="tavern"?this.fieldTo(this.dock):null;for(let u=0;u<Ye;u++){if(!ln[u])continue;let d=this.canPlace(t,Se(u),Ae(u),e,!0);if(!d.ok)continue;let f=a?30/(12+a[u]):this.output(t,d.x,d.z)??1;s[u]=f,f>r&&(r=f,o={x:d.x,z:d.z})}let l=r;for(let u of s)u>=0&&u<l&&(l=u);let c=l>=r?0:Math.max(.2,l/r*.9),h=u=>vt((u/r-c)/(.96-c),0,1);for(let u=0;u<Ye;u++)s[u]>=0&&(s[u]=r?h(s[u]):0);return this.rmap={key:i,v:s,max:r,best:o,score:h}}goodSpot(t,e,i,s=0){let r=this.resourceMap(t,s).v,o=-1,a=1e9;for(let c=0;c<Ye;c++)if(r[c]>=.6){let h=Math.hypot(Se(c)-e,Ae(c)-i);h<a&&(a=h,o=c)}if(o<0)return this.nearestSpot(t,e,i,s);let l=this.canPlace(t,Se(o),Ae(o),s,!0);return{x:l.x,z:l.z}}nearestSpot(t,e,i,s=0,r=30){for(let o=0;o<=r;o+=2)for(let a=0;a<6.28;a+=o?2/o:7){let l=this.canPlace(t,e+Math.cos(a)*o,i+Math.sin(a)*o,s,!0);if(l.ok)return{x:l.x,z:l.z}}return null}place(t,e,i,s=0){if(this.over)return{ok:!1,reason:"The mission is over"};let r=this.canPlace(t,e,i,s);if(!r.ok)return r;let o=this.cost(t);if(this.res.gold-=o.gold,this.res.timber-=o.timber,t==="cannon"&&this.res.cannons>0&&this.res.cannons--,t==="gate")for(let l of this.cellsOf(r.x,r.z,r.w,r.d)){let c=this.byId(this.occ[l]);c&&this.removeBuilding(c,!1)}let a=this.addBuilding(t,r.x,r.z,s);return this.stats.built++,this.emit("sfx",{name:"build"}),{ok:!0,b:a}}addBuilding(t,e,i,s,r=!1){let o=this.footprint(t,e,i,s),a=qt[t],l={id:this.nextId++,type:t,rot:s,...o,hp:r?a.hp:a.hp*.3,max:a.hp,progress:r?1:0,done:r,want:a.workers||0,q:this.quality(t,o.x,o.z),rum:0,made:0,cd:0,fire:0,y:0};if(l.cells=this.cellsOf(l.x,l.z,l.w,l.d),l.y=Math.max(...l.cells.map(c=>ii[c])),t==="wall"&&(l.y=Math.round(l.y*2)/2),l.cells.forEach((c,h)=>{this.occ[c]=l.id,this.kind[c]=t==="wall"?An:t==="gate"?h===1?Eo:An:t==="plantation"||t==="banana"?pu:Af}),this.buildings.push(l),this.ver++,t!=="plantation"&&t!=="banana")for(let c of[...this.villagers,...this.units])this.cellCost(he(c.x,c.z),"f")===1/0&&this.rectDist(c,l)===0&&this.nudge(c);return l}nudge(t){let e=this.field("plaza",[he(3,13)],"f"),i=-1,s=1e9;for(let r=0;r<Ye;r++){if(this.cellCost(r,"f")!==1)continue;let o=Math.hypot(Se(r)-t.x,Ae(r)-t.z)+(e[r]===1/0?40:0);o<s&&(s=o,i=r)}i>=0&&(t.x=Se(i),t.z=Ae(i),t.wx=t.x,t.wz=t.z)}removeBuilding(t,e){t.gone=!0;for(let i of t.cells)this.occ[i]=0,this.kind[i]=0;this.buildings.splice(this.buildings.indexOf(t),1),this.ver++;for(let i of this.villagers)i.job===t&&(i.job=null,i.state=0);this.emit(e?"collapse":"removed",{b:t})}demolish(t){if(t.type==="mansion"||t.type==="dock"||t.gone)return;let e=qt[t.type];this.res.gold+=Math.floor(e.gold*.5),this.res.timber+=Math.floor(e.timber*.5),this.removeBuilding(t,!1)}repairCost(t){return Math.ceil((1-t.hp/t.max)*((qt[t.type].timber||40)*.6+2))}repair(t){let e=this.repairCost(t);return!t.done||t.hp>=t.max||this.res.timber<e?!1:(this.res.timber-=e,t.hp=t.max,t.fire=0,this.emit("sfx",{name:"build"}),!0)}repairAll(){let t=0;for(let e of this.buildings)e.done&&e.hp<e.max&&this.repair(e)&&t++;return t}byId(t){return this.buildings.find(e=>e.id===t)}has(t,e=1,i=!0){let s=0;for(let r of this.buildings)r.type===t&&(!i||r.done)&&s++;return s>=e}count(t,e=!0){return this.buildings.filter(i=>i.type===t&&(!e||i.done)).length}cellCost(t,e){if(!ln[t])return 1/0;let i=this.kind[t];return i===Ef||i===pu?1:e==="e"?i===An?13:i===Eo?9:16:i===Eo?1:i===An&&e==="w"?1.6:1/0}field(t,e,i){let s=t+i,r=this.fields.get(s);if(r&&r.ver===this.ver)return r.f;this.fields.size>150&&this.fields.clear();let o=new Float32Array(Ye).fill(1/0),a=[],l=[],c=(u,d)=>{let f=a.length;for(a.push(u),l.push(d);f;){let p=f-1>>1;if(l[p]<=d)break;a[f]=a[p],l[f]=l[p],f=p}a[f]=u,l[f]=d},h=()=>{let u=a[0],d=l[0],f=a.pop(),p=l.pop(),x=a.length;if(x){let g=0;for(;;){let m=g*2+1;if(m>=x||(m+1<x&&l[m+1]<l[m]&&m++,l[m]>=p))break;a[g]=a[m],l[g]=l[m],g=m}a[g]=f,l[g]=p}return[u,d]};for(let u of e)o[u]=0,c(u,0);for(;a.length;){let[u,d]=h();if(d>o[u])continue;let f=u%Ee,p=u/Ee|0;for(let[x,g,m]of mu){if(f+x<0||f+x>=Ee||p+g<0||p+g>=vs)continue;let M=u+x+g*Ee,b=this.cellCost(M,i);if(x&&g&&(this.cellCost(u+x,i)>2||this.cellCost(u+g*Ee,i)>2))continue;if(b===1/0){d+60<o[M]&&(o[M]=d+60);continue}let y=Math.fround(d+b*m);y<o[M]&&(o[M]=y,c(M,y))}}return this.fields.set(s,{ver:this.ver,f:o}),o}fieldTo(t,e="f"){return t===this.dock?this.field("dock",[he(Pe.x-1,Pe.z),he(Pe.x+1,Pe.z)],e):this.field("b"+t.id,t.cells,e)}rectDist(t,e){return Math.hypot(Math.max(0,Math.abs(t.x-e.x)-e.w/2),Math.max(0,Math.abs(t.z-e.z)-e.d/2))}step(t,e,i,s){let r=he(t.x,t.z),o=r%Ee,a=r/Ee|0,l=-1,c=e[r];for(let[h,u]of mu){if(o+h<0||o+h>=Ee||a+u<0||a+u>=vs)continue;let d=r+h+u*Ee;!(e[d]<c)||this.cellCost(d,i)===1/0||h&&u&&(this.cellCost(r+h,i)>2||this.cellCost(r+u*Ee,i)>2)||(c=e[d],l=d)}if(l<0)return e[r]===1/0?"lost":null;if(i==="e"&&this.cellCost(l,i)>2&&this.occ[l]){let h=this.byId(this.occ[l]);if(h&&this.rectDist(t,h)<1.1)return h}return this.toward(t,Se(l)+t.jx,Ae(l)+t.jz,s),null}toward(t,e,i,s){let r=e-t.x,o=i-t.z,a=Math.hypot(r,o),l=s*Pt;return a<1e-4?!0:(t.yaw=Math.atan2(r,o),t.walk=!0,a<=l?(t.x=e,t.z=i,!0):(t.x+=r/a*l,t.z+=o/a*l,!1))}clearLine(t,e,i){let s=Math.max(1,Math.ceil(Yt(t,e)));for(let r=0;r<=s;r++)if(this.cellCost(he(t.x+(e.x-t.x)*r/s,t.z+(e.z-t.z)*r/s),i)>2)return!1;return!0}topY(t,e){let i=he(t,e);if(this.kind[i]===An||this.kind[i]===Eo){let s=this.byId(this.occ[i]);if(s&&s.done&&s.type==="wall")return s.y+3.6}return ve(t,e)}addVillager(t,e){let i={id:this.nextId++,x:t,z:e,px:t,pz:e,y:ve(t,e),yaw:0,hp:30,job:null,state:0,t:ie(this,0,4),carry:null,carryN:0,inside:!1,jx:ie(this,-.6,.6),jz:ie(this,-.6,.6),look:Math.floor(this.rnd()*5),act:"",wx:t,wz:e};return this.villagers.push(i),i}get housing(){return this.buildings.reduce((t,e)=>t+(e.done&&qt[e.type].houses||0),0)}get homeless(){return Math.max(0,this.villagers.length-this.housing)}get jobless(){return this.villagers.filter(t=>!t.job&&(t.idleT||0)>si.idleAfter).length}get openJobs(){return this.buildings.reduce((t,e)=>t+(e.done&&qt[e.type].workers?Math.max(0,e.want-this.workersOf(e)):0),0)}foodPerMin(t){return this.buildings.reduce((e,i)=>e+(i.type===t&&i.done&&this.output(t,i.x,i.z,this.workersOf(i),i.q)||0),0)}get idle(){return this.villagers.filter(t=>!t.job).length}workersOf(t){return this.villagers.filter(e=>e.job===t).length}setWorkers(t,e){t.want=vt(e,0,qt[t.type].workers||0);let i=this.workersOf(t)-t.want;for(let s of this.villagers)i>0&&s.job===t&&(s.job=null,s.state=0,s.carry=null,i--);this.assign()}assign(){let t=this.villagers.filter(i=>!i.job);if(!t.length)return;let e=["fishing","banana","lumber","goldmine","plantation","distillery","tavern"];for(let i=1;i<=4&&t.length;i++)for(let s of e)for(let r of this.buildings){if(r.type!==s||!r.done||!t.length||r.want<i||this.workersOf(r)>=i)continue;let o=0;t.forEach((l,c)=>{Yt(l,r)<Yt(t[o],r)&&(o=c)});let a=t.splice(o,1)[0];a.job=r,a.state=0,a.carry=null}}goto(t,e,i=3.4){return(e===this.dock?Yt(t,Pe)<2.6:this.rectDist(t,e)<2.4)?!0:(this.step(t,this.fieldTo(e),"f",i)==="lost"?(t.lost=(t.lost||0)+Pt,t.lost>6&&!this.lostWarn&&(this.lostWarn=this.time,this.lostSeen=!0,this.say("Workers can't get through. Add a gate or clear a path.","bad",{x:t.x,z:t.z}))):t.lost=0,!1)}hearsBell(t){return this.bell?t.x>-28&&!(this.mission>=2&&t.z<-22)?!0:this.buildings.some(e=>e.type==="watchtower"&&e.done&&Yt(e,t)<32)||this.units.some(e=>e.side==="e"&&Yt(e,t)<9):!1}updateVillager(t){if(t.walk=!1,t.act="",t.t-=Pt,this.hearsBell(t)){if(t.inside)return;this.goto(t,this.buildings[0],4.6)&&(t.inside=!0,t.state=0,t.carry=null);return}t.inside&&(t.inside=!1,t.x=Oi.x+t.jx*3,t.z=Oi.z+t.jz,t.px=t.x,t.pz=t.z);let e=3.1+(this.factions.dockers>=Yi?.5:this.factions.dockers<=Zi?-.5:0),i=t.job;if(t.idleT=i?0:(t.idleT||0)+Pt,!i){let o=null,a=60;for(let l of this.buildings)if(!l.done&&l.type!=="wall"){let c=Yt(t,l);c<a&&l.crew<3&&(a=c,o=l)}if(o){t.idleT=0,o.crew++,this.goto(t,o,e)&&(t.act="hammer",t.yaw=Math.atan2(o.x-t.x,o.z-t.z),o.hammer=(o.hammer||0)+1);return}if(t.t<=0){t.t=ie(this,5,12);let l=this.rnd()*6.28,c=ie(this,3,12),h=vt(4+Math.cos(l)*c*1.6,-20,30),u=12+Math.sin(l)*c*.7;this.cellCost(he(h,u),"f")===1&&this.clearLine(t,{x:h,z:u},"f")?(t.wx=h,t.wz=u):(this.kind[he(t.x,t.z)]||Yt(t,{x:4,z:12})>26)&&(t.home=!0)}if(t.home){let l=this.field("plaza",[he(3,13)],"f");this.step(t,l,"f",e),(l[he(t.x,t.z)]<4||l[he(t.x,t.z)]===1/0)&&(t.home=!1,t.wx=t.x,t.wz=t.z)}else Math.hypot(t.x-t.wx,t.z-t.wz)>.4&&(this.clearLine(t,{x:t.wx,z:t.wz},"f")?this.toward(t,t.wx,t.wz,e*.55):(t.wx=t.x,t.wz=t.z));return}let s=al[i.type],r=this.res;if(s)t.state===0&&this.goto(t,i,e)?(t.state=1,t.t=s.t/(i.type==="goldmine"?1:i.q)*ie(this,.85,1.15)):t.state===1?(t.act=i.type==="lumber"?"chop":i.type==="fishing"?"fish":"chop",t.yaw=Math.atan2(i.x-t.x,i.z-t.z),t.t<=0&&(t.state=2,t.carry=s.res,t.carryN=i.type==="goldmine"?Math.round(s.n*i.q):s.n)):t.state===2&&this.goto(t,this.dock,e)&&(r[s.res]+=t.carryN,i.made=(i.made||0)+t.carryN,s.res==="gold"&&(this.mined+=t.carryN),this.emit("float",{x:t.x,z:t.z,text:`+${t.carryN} ${{food:"fish",fruit:"bananas"}[s.res]||s.res}`,res:s.res}),t.carry=null,t.state=0);else if(i.type==="distillery")t.state===0&&this.goto(t,this.dock,e)?r.sugar>=vi.n?(r.sugar-=vi.n,t.carry="sugar",t.carryN=vi.n,t.state=1):t.act="wait":t.state===1&&this.goto(t,i,e)?(t.state=2,t.carry=null,t.t=vi.t):t.state===2?(t.act="hammer",t.yaw=Math.atan2(i.x-t.x,i.z-t.z),i.busy=1,t.t<=0&&(t.state=3,t.carry="rum",t.carryN=vi.n)):t.state===3&&this.goto(t,this.dock,e)&&(r.rum+=vi.n,this.rumMade+=vi.n,i.made=(i.made||0)+vi.n,this.rumMade===vi.n&&this.say("First rum on the dock!","good",Pe),this.emit("float",{x:t.x,z:t.z,text:`+${vi.n} rum`,res:"rum"}),t.carry=null,t.state=0);else if(i.type==="tavern")if(t.state===0)if(i.rum<6&&r.rum>=2&&(this.policy==="pour"||this.policy==="half")){if(this.goto(t,this.dock,e)){let o=Math.min(4,r.rum);r.rum-=o,t.carry="rum",t.carryN=o,t.state=1}}else this.goto(t,i,e);else t.state===1&&this.goto(t,i,e)&&(i.rum+=t.carryN,t.carry=null,t.state=0)}killVillager(t){let e=this.villagers.indexOf(t);e<0||(this.villagers.splice(e,1),this.deaths++,this.grief+=5,this.emit("death",{x:t.x,z:t.z,y:t.y,kind:"villager"}))}every(t,e){return this.acc[t]=(this.acc[t]||0)+Pt,this.acc[t]>=e?(this.acc[t]-=e,!0):!1}updateTown(){let t=this.res,e=this.villagers.length;this.every("assign",1)&&this.assign(),this.every("stipend",60/Zh)&&this.phase!=="siege"&&t.gold++,this.every("aid",45)&&t.timber<8&&!this.has("lumber")&&(t.timber+=15,this.say("Driftwood! The tide brings 15 timber.","good",Pe));let i=e*mo/60*Pt,s=Math.min(t.fruit,Math.max(i/2,i-t.food));if(t.fruit-=s,t.food=Math.max(0,t.food-(i-s)),this.plain=s>0&&t.fruit>0?Math.max(0,this.plain-Pt*4):Math.min(si.plainAfter+si.plainEvery*si.plainMax,this.plain+Pt),t.food+t.fruit<=0?this.starving+=Pt:this.starving=Math.max(0,this.starving-Pt*3),this.policy&&this.every("sell",1.2)){let a=this.policy==="pour"?1e9:this.policy==="half"?6:0;t.rum>a&&this.phase!=="siege"&&(t.rum--,t.gold+=this.rumPrice,this.rumSold++,this.rumSold%3===0&&this.emit("float",{x:Pe.x,z:44,text:`+${this.rumPrice*3} gold`,res:"gold"}))}if(this.phase!=="siege")for(let a in Ge){let l=Ge[a];if(this.selling[a]&&t[a]>=l.keep+l.n&&this.every("trade"+a,l.every)){let c=this.cratePrice(a);t[a]-=l.n,t.gold+=c,this.traded+=c,this.emit("float",{x:Pe.x+{food:3,timber:-3,fruit:0}[a],z:44,text:`+${c} gold`,res:"gold"})}}for(let a of this.buildings)a.type==="tavern"&&a.rum>0&&(this.acc["tav"+a.id]=(this.acc["tav"+a.id]||0)+Pt)>9&&(this.acc["tav"+a.id]=0,a.rum--,a.made=(a.made||0)+1);let r=this.regulars;if(r){let a=r*go/60*Pt;t.gold>=a?(t.gold-=a,this.unpaid=Math.max(0,this.unpaid-Pt)):this.unpaid+=Pt}let o=t.food+t.fruit>5&&this.phase!=="siege";e>=this.housing&&this.homeless<si.campers&&this.openJobs>0&&this.morale>45&&o&&this.every("seek",si.seek)&&(this.addVillager(Pe.x+ie(this,-1,1),46),this.emit("float",{x:Pe.x,z:46,text:"Came for work, needs a home",res:"pop"})),e<this.housing&&this.morale>35&&o&&this.every("arrive",11)&&(this.addVillager(Pe.x+ie(this,-1,1),46),this.emit("float",{x:Pe.x,z:46,text:"New arrival",res:"pop"})),this.updateMoods(),this.starving>0&&this.every("hungerwarn",25)&&this.say("The people are starving!","bad")}opinions(){if(this.mission===4)return this.pirateOpinions();let t=this.policy,e=this.choice,i=(a,l,c=0)=>a==null?c:l[a],s=this.buildings.some(a=>a.type==="tavern"&&a.rum>0),r=this.squads.filter(a=>a.type==="militia").length,o=(a,l,c=l>0?!0:l<0?!1:null)=>({text:a,n:Math.round(l),ok:c});return{dockers:[o("Rum poured in the tavern",this.has("tavern")?t==="sell"||!s?-12:t==="pour"?30:10:0),o("No farmers sent to war",-14*r,!r)],smugglers:[o("Steal from Spain",i(e,{raid:32,tax:0,pass:-28}),e?e==="raid":null),o("A tavern to plot in",this.has("tavern")?6:0),o("A cannon tower",this.has("cannon")?4:0)],faithful:[o("No stealing",i(e,{raid:-30,tax:-6,pass:22}),e?e==="pass":null),o("Less drinking",i(t,{pour:-9,half:-3,sell:2})),o("Food in store for the poor",this.res.food+this.res.fruit>25?6:0),...this.mission>=2?[o("Not too much greed: two gold mines at most",this.count("goldmine")>2?-16:0,this.count("goldmine")<=2)]:[]],merchants:[o("Rum sold, not drunk",i(t,{pour:-12,half:5,sell:16})),o("Lumber, fish or bananas for sale",this.selling.timber||this.selling.food||this.selling.fruit?5:0),o("Peace with Spain",i(e,{raid:-18,tax:-5,pass:10}),e?e==="pass":null),o("A watchtower over the goods",this.has("watchtower")?6:0),...this.mission>=2?[o("A working gold mine",this.has("goldmine")?9:0)]:[]]}}pirateOpinions(){let t=this.policy,e=(u,d,f=d>0?!0:d<0?!1:null)=>({text:u,n:Math.round(d),ok:f}),i=(u,d)=>u==null?0:d[u],s=this.buildings.some(u=>u.type==="tavern"&&u.rum>0),r=this.squads.filter(u=>u.type==="militia").length,o=this.lastJob,a=o&&this.time-o.t<200,l=Object.values(this.temper),c=l.filter(u=>u>=55).length,h=l.filter(u=>u<30).length;return{dockers:[e("Rum poured in the tavern",this.has("tavern")?t==="sell"||!s?-12:t==="pour"?30:10:0),e("No farmers sent to war",-14*r,!r)],smugglers:[e("A crew that brings home loot",a?o.ok?22:4:-12),e("A tavern to plot in",this.has("tavern")?6:0)],faithful:[e("No reckless raiding",a?[2,-5,-18][o.bold]:8,!a||!o.bold),e("Less drinking",i(t,{pour:-9,half:-3,sell:2})),e("Food in store for the poor",this.res.food+this.res.fruit>25?6:0)],merchants:[e("Neighbors who still trade with us",h*4-c*7,c?!1:h?!0:null),e("Rum sold, not drunk",i(t,{pour:-12,half:5,sell:16})),e("Lumber, fish or bananas for sale",this.selling.timber||this.selling.food||this.selling.fruit?5:0),e("A watchtower over the goods",this.has("watchtower")?6:0)]}}updateMoods(){let t=[],e=(c,h)=>{Math.abs(h)>=.5&&t.push([c,Math.round(h)])};this.res.food+this.res.fruit>0?e("Food on the table",8):e("Starving",-35-this.starving/3);let i=si,s=this.phase==="siege",r=s?0:this.homeless,o=s?0:Math.max(0,this.jobless-i.spare);r&&e(`${r} sleeping outside`,-Math.min(i.homeMax,r*i.home)),o&&e("Not enough work",-Math.min(i.jobMax,o*i.job)),this.plain>i.plainAfter?e("Sick of fish",-Math.min(i.plainMax,(this.plain-i.plainAfter)/i.plainEvery)):this.plain===0&&e("Good meals",i.variety),this.grief>0&&(this.grief=Math.max(0,this.grief-Pt*.06),e("Mourning the dead",-Math.min(45,this.grief))),this.unpaid>5&&e("Unpaid soldiers",-18),this.bell&&e("Alarm bells",-4),this.moraleWhy=t;let a=52+t.reduce((c,h)=>c+h[1],0);this.wants=this.opinions();for(let c of this.wrong||[])this.wants[c].push({text:"You called them traitors",n:-16,ok:!1});let l=0;for(let c in He){let h=vt(a+this.wants[c].reduce((x,g)=>x+g.n,0),0,100),u=this.factions[c],d=this.factions[c]=vt(u+vt(h-u,-1,1)*Pt*(h<u?.6:.7),0,100);l+=d*He[c].share;let f=this.mood[c]||0,p=d>=Yi+(f>0?-3:0)?1:d<=Zi+(f<0?3:0)?-1:0;p!==f&&(this.mood[c]=p,p&&this.say(`${He[c].name} are ${p>0?"happy":"angry"}: ${He[c][p>0?"happy":"angry"].toLowerCase()}.`,p>0?"good":"bad"))}this.morale=l}updateBuildings(){for(let t of[...this.buildings]){let e=qt[t.type];if(!t.done){let i=Pt/e.time*(1+Math.min(3,t.hammer||0)*.35);t.progress+=i,t.hp=Math.min(t.max,t.hp+t.max*.7*i),t.progress>=1&&(t.progress=1,t.done=!0,this.ver++,this.emit("built",{b:t}),this.onBuilt(t))}t.hammer=0,t.crew=0,!(t.fire>0&&(t.fire-=Pt,this.damage(t,5*Pt,!0),t.gone))&&t.type==="cannon"&&t.done&&this.fireCannon(t)}}onBuilt(t){t.type==="barracks"&&!this.freeSquads&&(this.freeSquads=!0,this.spawnSquad("musketeer",t),this.spawnSquad("cutlass",t),this.say("Your first two squads report for duty.","good",t)),t.type!=="wall"&&this.emit("sfx",{name:"done"})}damage(t,e,i){if(!(t.gone||t.type==="dock")&&(t.hp-=e,t.hitT=this.time,!(t.hp>0))){if(this.stats.lost++,this.emit("sfx",{name:"crash"}),t.type==="mansion")return this.emit("collapse",{b:t}),this.finish(!1,`The mansion has fallen. ${this.enemyName} ${this.foes?.length>1?"are":"is"} redecorating.`);t.type==="goldmine"&&this.minesLost++,t.type!=="wall"&&this.say(`${qt[t.type].name} destroyed!`,"bad",t),this.removeBuilding(t,!0)}}get capacity(){return this.count("barracks")*jh}cratePrice(t){return Ge[t].gold+(this.factions.merchants>=Yi?1:this.factions.merchants<=Zi?-1:0)}batch(t){return t==="rum"?{n:5,gold:5*this.rumPrice}:{n:10,gold:10/Ge[t].n*this.cratePrice(t)}}sellNow(t){if(this.phase==="siege")return"No buyers during an attack";let e=this.batch(t);return this.res[t]<e.n?"Not enough to sell":(this.res[t]-=e.n,this.res.gold+=e.gold,this.traded+=e.gold,this.emit("float",{x:Pe.x,z:44,text:`+${e.gold} gold`,res:"gold"}),"")}setSelling(t,e){this.selling[t]=e}get rumPrice(){return po+(this.factions.merchants>=Yi?2:this.factions.merchants<=Zi?-2:0)}get regulars(){return this.squads.filter(t=>t.type!=="militia").length+(this.lent?.length||0)}addUnit(t,e,i,s,r){let o=ze[t],a=o.hp*(e==="e"?this.L.hp:1),l={id:this.nextId++,type:t,side:e,x:i,z:s,px:i,pz:s,y:ve(i,s),yaw:0,hp:a,max:a,sq:r,cd:ie(this,0,1.5),mcd:0,tgt:null,think:ie(this,0,.5),jx:ie(this,-.6,.6),jz:ie(this,-.6,.6),act:"",at:!1};return this.units.push(l),l}spawnSquad(t,e,i){let s={id:this.nextId++,type:t,units:[],x:e.x,z:e.z,dest:null,wall:!1,stance:t==="cutlass"?"defend":"hold",fallback:null,morale:100,routed:!1,group:this.squads.length?Math.max(...this.squads.map(a=>a.group))+1:1},r=i?i.length:ze[t].size;for(let a=0;a<r;a++){let l=i?i[a]:{x:e.x+ie(this,-3,3),z:e.z+e.d/2+1.5};s.units.push(this.addUnit(t,"p",l.x,l.z,s))}this.squads.push(s);let o=i?{x:8,z:13}:{x:e.x+(t==="cutlass"?4:-4),z:e.z+e.d/2+4};return this.orderMove(s,o.x,o.z),this.emit("squad",{s}),s}hire(t){return this.has("barracks")?this.regulars>=this.capacity?this.count("barracks",!1)<xo?"Barracks full. Build a second one for 3 more squads":"Both barracks are full":this.res.gold<_s?"Not enough gold":(this.res.gold-=_s,this.spawnSquad(t,this.buildings.filter(e=>e.type==="barracks"&&e.done).at(-1)),this.say(`${ze[t].name} hired: 8 men.`,"good"),""):"Build a barracks first"}raiseMilitia(){let t=this.villagers.filter(s=>!s.inside||this.bell).sort((s,r)=>(s.job?1:0)-(r.job?1:0)),e=ze.militia.size;if(t.length<e+4)return"Not enough villagers";let i=t.slice(0,e);for(let s of i)s.inside&&(s.x=Oi.x+s.jx*3,s.z=Oi.z),this.villagers.splice(this.villagers.indexOf(s),1);return this.spawnSquad("militia",Oi,i),this.usedMilitia=!0,this.say("Farmers with pitchforks, at your service.","info"),""}disband(t){if(t.type==="militia"){for(let e of[...t.units])this.addVillager(e.x,e.z),this.units.splice(this.units.indexOf(e),1);t.units=[],this.squads.splice(this.squads.indexOf(t),1),t.gone=!0}}buyPowder(){let t=this.powderPrice;return this.res.gold<t?"Not enough gold":(this.res.gold-=t,this.res.powder+=5,"")}buyTimber(){return this.res.gold<Jn.gold?"Not enough gold":(this.res.gold-=Jn.gold,this.res.timber+=Jn.n,"")}get powderPrice(){return this.factions.smugglers>=Yi?12:this.factions.smugglers<=Zi?32:20}orderMove(t,e,i,s=!0){if(t.routed)return!1;let r=he(e,i),o=a=>this.kind[a]===An&&this.byId(this.occ[a])?.type==="wall";if(t.wall=o(r),!t.wall&&this.cellCost(r,"f")===1/0){let a=-1,l=1e9;for(let c=0;c<Ye;c++)if(this.cellCost(c,"f")===1){let h=Math.hypot(Se(c)-e,Ae(c)-i);h<l&&(l=h,a=c)}r=a,e=Se(r),i=Ae(r)}t.dest={x:e,z:i},t.x=e,t.z=i,t.attack=null,t.cell=r,this.slots(t);for(let a of t.units)a.at=!1,a.tgt=null;return!0}slots(t){let{x:e,z:i}=t.dest,s=[];if(t.wall){let r=new Set([t.cell]),o=[t.cell];for(;o.length&&s.length<t.units.length;){let a=o.shift();s.push([Se(a)-.45,Ae(a)+.1],[Se(a)+.45,Ae(a)-.1]);for(let l of[a+1,a-1,a+Ee,a-Ee])!r.has(l)&&this.kind[l]===An&&this.byId(this.occ[l])?.type==="wall"&&(r.add(l),o.push(l))}for(let a=0;s.length<t.units.length;a++)s.push([s[a][0],s[a][1]+.4])}else{let r=new Set;for(let o=0;o<14&&s.length<t.units.length;o++)for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o||s.length>=t.units.length)continue;let c=e+a*1.55,h=i+l*1.55,u=a+","+l;r.has(u)||this.cellCost(he(c,h),"f")!==1||(r.add(u),s.push([c,h]))}for(;s.length<t.units.length;)s.push([e,i])}t.units.forEach((r,o)=>{r.sx=s[o][0],r.sz=s[o][1]})}orderAttack(t,e){t.routed||(this.orderMove(t,e.x,e.z),t.attack=e)}setStance(t,e){t.stance=e}setFallback(t,e,i){t.fallback={x:e,z:i}}fallBack(t){let e=t.fallback||Oi;this.orderMove(t,e.x,e.z),t.falling=!0}updateSquads(){for(let t of[...this.squads]){if(!t.units.length){this.squads.splice(this.squads.indexOf(t),1),t.gone=!0,this.say(`${ze[t.type].name} wiped out!`,"bad",{x:t.x,z:t.z});continue}let e=0,i=0;for(let r of t.units)e+=r.x,i+=r.z;if(t.cx=e/t.units.length,t.cz=i/t.units.length,t.ver!==this.ver){t.ver=this.ver;let r=this.kind[t.cell]===An&&this.byId(this.occ[t.cell])?.type==="wall";(r!==t.wall||!r&&this.cellCost(t.cell,"f")===1/0)&&this.orderMove(t,t.dest.x,t.dest.z)}let s=this.units.some(r=>r.side==="e"&&Math.hypot(r.x-t.cx,r.z-t.cz)<16);if(s?t.morale=Math.min(100,t.morale+Pt*.5):t.morale=Math.min(100,t.morale+Pt*5),!t.routed&&t.morale<22&&(this.orderMove(t,Oi.x,Oi.z),t.routed=!0,this.say(`${ze[t.type].name} are running!`,"bad",{x:t.cx,z:t.cz}),this.emit("sfx",{name:"rout"})),t.routed&&t.morale>65&&(t.routed=!1,this.say(`${ze[t.type].name} have rallied.`,"good",{x:t.cx,z:t.cz})),t.attack){if(t.attack.hp<=0||t.attack.gone)t.attack=null;else if(this.every("chase"+t.id,.8)){let r=t.attack;this.orderMove(t,r.x,r.z),t.attack=r}}if(!s&&!this.enemiesOnIsland&&this.every("heal"+t.id,1))for(let r of t.units)r.hp=Math.min(r.max,r.hp+(this.factions.faithful>=Yi?3:this.factions.faithful<=Zi?.3:1.2))}}get enemiesOnIsland(){return this.units.some(t=>t.side==="e")}hurt(t,e,i){if(!(t.hp<=0)&&(t.side==="p"&&t.y>ve(t.x,t.z)+2.5&&(e*=.5),t.hp-=e,!(t.hp>0)))if(this.units.splice(this.units.indexOf(t),1),this.emit("death",{x:t.x,z:t.z,y:t.y,kind:t.type,nat:t.nat,yaw:t.yaw}),t.side==="p"){let s=t.sq;s.units.splice(s.units.indexOf(t),1),s.morale-=s.type==="militia"?17:s.type==="cutlass"?9:11,s.type==="militia"?(this.deaths++,this.grief+=5):this.grief+=1}else this.kills++,i?.sq?.morale!=null&&(i.sq.morale=Math.min(100,i.sq.morale+5))}updateUnit(t){let e=ze[t.type];t.walk=!1,t.act="",t.cd-=Pt,t.mcd-=Pt,t.think-=Pt;let i=t.side==="e",s=t.sq;if(t.tgt&&(t.tgt.hp<=0||t.tgt.inside)&&(t.tgt=null),t.think<=0){t.think=.4;let h=null,u=1e9,d=i?Math.max(e.range,8.5):e.range?e.range+(t.y>ve(t.x,t.z)+2.5?6:0):s.stance==="hold"?3:s.stance==="defend"?11:28;for(let f of this.units){if(f.side===t.side)continue;let p=Yt(t,f);p>d||p>=u||p>2&&!e.range&&Math.abs(f.y-t.y)>2.5&&f.y>ve(f.x,f.z)+2||!i&&!e.range&&Math.hypot(f.x-s.dest.x,f.z-s.dest.z)>(s.stance==="hold"?6:s.stance==="defend"?14:60)&&p>2.2||(u=p,h=f)}if(i&&!h)for(let f of this.villagers){if(f.inside)continue;let p=Yt(t,f);p<7&&p<u&&(u=p,h=f)}t.tgt=h}let r=t.tgt,o=r?Yt(t,r):1e9,a=r?Math.abs(r.y-t.y)<2.6:!1;if(r&&o<1.75&&a){if(t.yaw=Math.atan2(r.x-t.x,r.z-t.z),t.act="melee",t.mcd<=0){t.mcd=e.mrate*ie(this,.85,1.15),t.swing=this.time;let h=e.melee*ie(this,.7,1.3);r.sq!==void 0?this.hurt(r,h,t):(r.hp-=h,r.hp<=0&&this.killVillager(r)),this.every("clash",.3)&&this.emit("sfx",{name:"clash",x:t.x,z:t.z})}return}let l=e.range+(!i&&t.y>ve(t.x,t.z)+2.5?6:0);if(i){if(this.retreating){let d=t.home,f=this.field("l"+he(d.x,d.z),[he(d.x,d.z)],"e");if(Yt(t,d)<3)t.hp=0,this.units.splice(this.units.indexOf(t),1);else{let p=this.step(t,f,"e",e.speed*1.35);p&&p.id&&this.strike(t,p,e)}return}if(r&&e.range&&o<l){this.shoot(t,r,o,l);return}if(r&&o<8.5&&a&&this.clearLine(t,r,"f")){this.toward(t,r.x,r.z,e.speed);return}let h=this.goalFor(t);if(this.rectDist(t,h)<1.6){this.strike(t,h,e);return}let u=this.step(t,this.fieldTo(h,"e"),"e",e.speed);if(u&&u.id)this.strike(t,u,e);else if(t.torch===void 0||this.time-t.torch>7){for(let d of this.buildings)if(d.type!=="wall"&&d.type!=="gate"&&d.type!=="mansion"&&d.fire<=0&&this.rectDist(t,d)<3){d.fire=14,t.torch=this.time,this.emit("sfx",{name:"fire",x:d.x,z:d.z});break}}return}let c=Math.hypot(t.sx-t.x,t.sz-t.z);if(c<.6&&(t.at=!0),r&&e.range&&o<l&&(t.at||c<2.5)&&!s.routed){this.shoot(t,r,o,l);return}if(r&&!e.range&&!s.routed&&(t.at||s.attack||s.stance==="chase"||c<12)&&this.clearLine(t,r,s.wall?"w":"f")){this.toward(t,r.x,r.z,e.speed);return}if(c>.15){let h=e.speed*(s.routed?1.25:1)*(c<1.2?.7:1),u=s.wall?"w":"f",d={x:t.sx,z:t.sz};if(c<9&&this.clearLine(t,d,u))this.toward(t,t.sx,t.sz,h);else{let f=this.step(t,this.field("s"+s.cell,[s.cell],u),u,h);(he(t.x,t.z)===s.cell||!t.walk)&&this.toward(t,t.sx,t.sz,h*.5),f==="lost"&&this.time-(s.lostT||-99)>12&&(s.lostT=this.time,this.lostSeen=!0,this.say(`${ze[s.type].name} can't get there. Is a wall in the way?`,"bad",{x:t.x,z:t.z}))}}else r&&(t.yaw=Math.atan2(r.x-t.x,r.z-t.z))}goalFor(t){if(t.grp==="north"){let e=null;for(let i of this.buildings)i.type==="goldmine"&&(!e||Yt(i,t)<Yt(e,t))&&(e=i);if(e)return e}if(t.grp==="west"&&!t.passed){let e=this.buildings.find(i=>i.type==="plantation");if(e)return e;t.passed=!0}return this.buildings[0]}strike(t,e,i){t.act="melee",t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.mcd<=0&&(t.mcd=i.mrate,t.swing=this.time,this.damage(e,i.melee*.5),e.type!=="wall"&&e.type!=="gate"&&e.type!=="mansion"&&e.fire<=0&&(e.fire=14),this.every("clash",.4)&&this.emit("sfx",{name:"hit",x:t.x,z:t.z}))}shoot(t,e,i,s){if(t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.act="aim",t.cd>0)return;let r=ze[t.type];if(t.cd=r.reload*ie(this,.85,1.15),t.shotT=this.time,this.emit("shot",{x:t.x,z:t.z,y:t.y,tx:e.x,tz:e.z,ty:e.y}),this.rnd()<vt(1-i/s*.5,.3,.95)){let o=r.dmg*ie(this,.8,1.2);e.sq!==void 0?this.hurt(e,o,t):(e.hp-=o,e.hp<=0&&this.killVillager(e))}}separate(){let t=this.units;for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let s=t[e],r=t[i],o=r.x-s.x,a=r.z-s.z;if(Math.abs(o)>.8||Math.abs(a)>.8||s.side==="p"&&s.at&&r.side==="p"&&r.at)continue;let l=Math.hypot(o,a)||.01;if(l>.8)continue;let c=(.8-l)*.25/l;for(let[h,u]of[[s,-1],[r,1]]){let d=h.x+o*c*u,f=h.z+a*c*u,p=h.side==="e"?"f":h.sq?.wall?"w":"f";this.cellCost(he(d,f),p)<=2&&(h.x=d,h.z=f)}}}fireCannon(t){if(t.cd-=Pt,t.cd>0)return;let e=this.boats.filter(u=>Yt(u,t)<Ci.range).map(u=>[u,3-Yt(u,t)/100]),i=this.units.filter(u=>u.side==="e"&&Yt(u,t)<Ci.range&&Yt(u,t)>5).map(u=>[u,2-Yt(u,t)/100]),s=this.ships.filter(u=>u.hp>0&&Yt(u,t)<Ci.range).map(u=>[u,1-Yt(u,t)/100]),r=[...e,...i,...s];if(!r.length)return;if(this.res.powder<1){t.cd=2,this.every("nopowder",6)&&this.say("Cannons are out of gunpowder!","bad",t);return}let o=r.reduce((u,d)=>d[1]>u[1]?d:u)[0],a=ie(this,0,3.4),l=this.rnd()*6.28,c=vt(Yt(t,o)/30,.5,1.6),h=o.vx!==void 0?c:0;this.res.powder--,t.cd=Ci.reload*ie(this,.9,1.1),t.aim=Math.atan2(o.x-t.x,o.z-t.z),this.ball(t.x,t.y+8.6*.85,t.z,o.x+(o.vx||0)*h+Math.cos(l)*a,o.z+(o.vz||0)*h+Math.sin(l)*a,c,"p")}ball(t,e,i,s,r,o,a){this.balls.push({x:t,y:e,z:i,tx:s,tz:r,ty:Math.max(0,ve(s,r)),t:0,T:o,side:a}),this.emit("cannon",{x:t,y:e,z:i,tx:s,tz:r})}updateBalls(){for(let t of[...this.balls]){if(t.t+=Pt,t.t<t.T)continue;this.balls.splice(this.balls.indexOf(t),1);let e={x:t.tx,z:t.tz},i=ce(t.tx,t.tz)<0;if(this.emit("boom",{x:t.tx,z:t.tz,y:t.ty,wet:i}),t.side==="p"){for(let s of this.ships)s.hp>0&&Yt(s,e)<7&&(s.hp-=Ci.ship,s.hp<=0&&(this.say(`A ${Xt[s.nat||"spain"].adj} ship is sinking${s.crew>0?" with troops aboard":""}!`,"good",s),this.emit("sfx",{name:"crash"}),s.sink=0,s.crew=0));for(let s of[...this.boats])Yt(s,e)<Ci.splash+.6&&(this.boats.splice(this.boats.indexOf(s),1),this.kills+=s.crew.length,this.emit("sunk",{x:s.x,z:s.z}));for(let s of[...this.units])if(s.side==="e"){let r=Yt(s,e);r<Ci.splash&&this.hurt(s,Ci.dmg*(1-r/Ci.splash*.5),null)}}else{for(let s of[...this.buildings])this.rectDist(e,s)<1.6&&this.damage(s,is.dmg*(s.type==="mansion"?.5:1));for(let s of[...this.units])s.side==="p"&&Yt(s,e)<2.4&&this.hurt(s,26,null);for(let s of[...this.villagers])!s.inside&&Yt(s,e)<2.2&&(s.hp-=26,s.hp<=0&&this.killVillager(s))}}}get enemyName(){return this.foes?.length?wo(this.foes):"Spain"}sendOff(t){let e=Ze[t.grp]?.away||[0,110];t.state="leave",t.tx=t.x+e[0],t.tz=t.z+e[1]}hidden(t){return t.grp===this.side&&!this.westSpotted}spawnShip(t,e,i,s,r,o,a){this.ships.push({id:this.nextId++,x:t,z:e,px:t,pz:e,tx:i,tz:s,hp:is.hp*this.L.hull,max:is.hp*this.L.hull,crew:r,landings:o,grp:a,nat:hu(this,a,this.ships.length),state:"sail",t:0,cd:2+this.rnd()*3,launch:0,yaw:Math.atan2(i-t,s-e),vx:0,vz:0}),this.enemyTotal+=r}updateShips(){for(let t of[...this.ships]){if(t.px=t.x,t.pz=t.z,t.vx=t.vz=0,t.hp<=0){t.sink+=Pt,t.sink>9&&this.ships.splice(this.ships.indexOf(t),1);continue}if(t.state==="sail"||t.state==="leave"){let e=Math.hypot(t.tx-t.x,t.tz-t.z),i=Math.min(5.2,1+e*.25);if(e<.6){if(t.state==="leave"){this.ships.splice(this.ships.indexOf(t),1);continue}t.state="bombard",t.t=0}else t.vx=(t.tx-t.x)/e*i,t.vz=(t.tz-t.z)/e*i,t.x+=t.vx*Pt,t.z+=t.vz*Pt,t.yaw=Math.atan2(t.vx,t.vz)}else{if(t.t+=Pt,t.cd-=Pt,t.cd<=0){t.cd=is.reload*ie(this,.8,1.3);let e=null,i=-1e9;for(let s of this.buildings){let r=Yt(s,t);if(r>is.range)continue;let o=-r+this.rnd()*30+(s.type==="cannon"?14:s.type==="wall"?-6:0);o>i&&(i=o,e=s)}e&&(this.ball(t.x,3,t.z,e.x+ie(this,-4.5,4.5),e.z+ie(this,-4.5,4.5),vt(Yt(t,e)/28,.8,2),"e"),this.firstShot||(this.firstShot=!0,this.sighted||this.say("CANNON FIRE! Nobody saw them coming.","bad",e),this.emit("music",{name:"battle"})))}if(t.t>(t.grp!=="dock"?6:is.bombard)&&t.crew>0&&(t.launch-=Pt,t.launch<=0)){t.launch=5;let e=Math.min(5,t.crew),i=t.landings[(t.lc=(t.lc||0)+1)%t.landings.length];t.crew-=e;let s=[];for(let r=0;r<e;r++)s.push(r%5<2?"marine":"sailor");this.boats.push({id:this.nextId++,x:t.x,z:t.z,px:t.x,pz:t.z,l:i,crew:s,grp:t.grp,nat:t.nat,yaw:0,vx:0,vz:0}),this.emit("sfx",{name:"boats"})}this.retreating&&this.sendOff(t)}}for(let t of[...this.boats]){t.px=t.x,t.pz=t.z;let e=Yt(t,t.l),i=5;if(t.vx=(t.l.x-t.x)/e*i,t.vz=(t.l.z-t.z)/e*i,t.yaw=Math.atan2(t.vx,t.vz),e<1.6){this.boats.splice(this.boats.indexOf(t),1),this.emit("landed",{x:t.x,z:t.z,yaw:t.yaw});for(let s of t.crew){let r=this.addUnit(s,"e",t.l.x+ie(this,-1,1),t.l.z+ie(this,-1,1));r.sq=null,r.grp=t.grp,r.nat=t.nat,r.home=t.l}t.grp==="dock"&&!this.dockLanded&&(this.dockLanded=!0,this.say("They are landing at the harbor!","bad",t.l),this.emit("sfx",{name:"horn"}));continue}t.x+=t.vx*Pt,t.z+=t.vz*Pt}}setPolicy(t){this.policy=t}choose(t){if(this.phase!=="offer")return;let e=vr[t];this.choice=t,this.res.gold+=e.gold,this.res.cannons+=e.cannons,this.infamy=e.infamy;let i=this.factions,s={raid:{smugglers:25,faithful:-20,merchants:-10},tax:{merchants:-4,faithful:-4},pass:{smugglers:-25,faithful:20,merchants:8}}[t];for(let r in s)i[r]=vt(i[r]+s[r],0,100);this.phase="prep",this.timer=ll,this.emit("choice",{id:t}),this.emit("music",{name:"tense"})}startNow(){this.phase==="prep"&&(this.timer=Math.min(this.timer,3))}get wave(){let t=this.L.crew*this.grow,e=this.moreShips+(this.grow>=bs.ship?1:0),i=vr[this.choice],s=this.mission===4?cu(this):this.mission===3?this.trapAt?yo[this.trapAt==="dock"?"dock":"beach"]:cl[this.raid]:this.mission===2?es[this.raid]:{ships:i.ships,crew:i.crew,flank:1,flankCrew:i.west,flankAt:78};return{...s,ships:s.ships&&s.ships+e,crew:Math.round(s.crew*t),flank:s.flank>1?s.flank+this.moreShips:s.flank,flankCrew:Math.round(s.flankCrew*t),third:s.third||0,thirdCrew:Math.round((s.thirdCrew||0)*t)}}get patience(){return this.mission===3?this.trapAt?null:Math.max(0,cl[this.raid].after[this.level]-this.townT):this.mission===2&&this.L.wait?Math.max(0,this.L.wait+(this.raid?0:120)-this.townT):null}get more(){return this.mission===2?this.raid<es.length-1||this.mined<ts:this.mission===3?this.raid===0:this.mission===4&&!this.final}get night(){return this.mission>=2&&!!this.wave?.night&&(this.phase==="prep"||this.phase==="siege")}westTower(){return this.buildings.some(t=>t.type==="watchtower"&&t.done&&Yt(t,Ze[this.side].at)<38)}spotWest(t){this.westSpotted||(this.westSpotted=!0,this.westEarly=t,this.emit("west",{early:t,side:this.side,x:Ze[this.side].at.x,z:Ze[this.side].at.z}),this.emit("sfx",{name:"horn"}))}updateMission(){if(this.mission===4&&(this.phase==="town"&&(this.townT+=Pt),uu(this)),this.mission===3&&(this.phase==="town"?eu(this):this.phase!=="offer"&&(this.rat=null,this.clues=[])),!(this.phase==="town"&&this.mission===4)){if(this.phase==="town"&&this.mission>=2)this.townT+=Pt,(this.mission===3?this.patience===0:this.mined>=this.wave.at&&this.has("goldmine")||this.patience===0)&&(this.mission===3&&(this.side=this.raid?"west":this.weakBeach()),this.brace());else if(this.phase==="town")this.stage===1&&this.has("fishing")&&this.has("lumber")&&this.has("shack",5)&&(this.stage=2,this.emit("stage",{n:2})),this.stage===2&&this.has("plantation")&&this.has("distillery")&&this.has("tavern")&&this.policy&&this.rumMade>=Qn&&(this.stage=3,this.emit("stage",{n:3})),this.stage===3&&(this.stageT=this.has("barracks")?this.stageT+Pt:0,this.stageT>(this.squads.some(t=>t.placed)?10:45)&&(this.phase="offer",this.emit("offer")));else if(this.phase==="prep"){if(this.timer-=Pt,this.timer<Kh&&!this.sighted&&this.has("watchtower")){this.sighted=!0;let t=this.wave.ships;this.emit("sighted",{n:t,side:this.side}),this.emit("sfx",{name:"horn"})}this.timer<=0&&this.beginSiege()}else if(this.phase==="siege"){this.siegeT+=Pt;let t=this.wave;if(!this.sighted&&this.has("watchtower")&&(this.sighted=!0,this.emit("sighted",{n:t.ships,side:this.side})),!this.westSpawned&&this.siegeT>t.flankAt){this.westSpawned=!0;let s=Ze[this.side];for(let r=0;r<t.flank;r++)this.spawnShip(...s.from(r),t.flankCrew,s.lands,this.side)}if(t.third&&!this.thirdDone&&this.siegeT>t.thirdAt){this.thirdDone=!0;let s=this.side==="west"?"north":"west",r=Ze[s];for(let o=0;o<t.third;o++)this.spawnShip(...r.from(o),t.thirdCrew,r.lands,s);this.emit("third",{side:s,x:r.at.x,z:r.at.z}),this.emit("sfx",{name:"horn"})}t.flank&&this.westSpawned&&!this.westSpotted&&(this.westTower()?this.spotWest(!0):this.units.some(s=>s.grp===this.side&&(this.buildings.some(r=>r.fire>0&&Yt(r,s)<14)||this.units.some(r=>r.side==="p"&&Yt(r,s)<18)||(this.side==="west"?s.x>-24:s.z>-30)))&&this.spotWest(!1));let e=this.units.filter(s=>s.side==="e").length,i=this.boats.length+this.ships.filter(s=>s.crew>0).length;!this.retreating&&this.westSpawned&&(this.thirdDone||!t.third)&&!i&&(e<=Math.max(1,Math.floor(this.enemyTotal*.13))||this.siegeT>540)&&(this.retreating=!0,this.say("They are running for the boats!","good"),this.emit("sfx",{name:"cheer"})),this.retreating&&!e&&this.more?this.repelled():this.retreating&&!e&&(this.bell=!1,this.finish(!0,`${this.enemyName} ${this.foes?.length>1?"retreat":"retreats"}. You had it under control the whole time, obviously.`))}}this.morale<=1&&!this.over&&this.finish(!1,"The villagers put you back in the rowboat. They kept the hat.")}repelled(){this.mission===4&&du(this),this.bell=this.retreating=!1,this.phase="town",this.townT=0;let t=this.mission===2&&this.raid===es.length-1;t||this.raid++,this.stage=this.raid+1;for(let e of this.ships)e.hp>0&&this.sendOff(e);this.emit("repelled",{raid:this.raid,again:t}),this.emit("music",{name:"calm"})}brace(t=ll){this.phase="prep",this.timer=t,this.infamy=this.wave.infamy,this.sighted=this.westSpotted=this.westSpawned=this.dockLanded=this.firstShot=this.thirdDone=!1,this.emit("warn",{raid:this.raid,side:this.side,trap:this.trapAt}),this.emit("music",{name:"tense"})}guard(t){let e=t==="dock"?{x:2,z:26}:Ze[t].at;return{towers:this.buildings.filter(i=>i.type==="cannon"&&i.done&&Yt(i,e)<42).length,men:this.units.filter(i=>i.side==="p"&&Yt(i,e)<32).length}}weakBeach(){let t=e=>{let i=this.guard(e);return i.towers*10+i.men};return t("west")<=t("north")?"west":"north"}setTrap(t){this.phase!=="offer"||this.mission!==3||(this.trapAt=t,this.raid=1,this.side=t==="dock"?"west":t,this.brace(vo))}beginSiege(){let t=this.wave;this.phase="siege",this.siegeT=0,this.enemyTotal=0,this.emit("siege"),this.sighted&&(this.bell=!0,this.emit("sfx",{name:"bell"})),(t.ships?t.ships===1?[3]:t.ships===2?[-12,18]:t.ships===3?[-19,3,25]:[-30,-9,12,33]:[]).forEach((i,s)=>this.spawnShip(i*1.6,175+s*7,i,69+s%2*3,t.crew,Cf.slice(s%2,s%2+3),"dock"))}toggleBell(){this.bell=!this.bell,this.emit("sfx",{name:this.bell?"bell":"done"})}finish(t,e){this.over||(this.over=!0,this.phase=t?"won":"lost",this.result={won:t,text:e,medals:{bloodless:t&&this.deaths===0,volunteers:t&&!this.usedMilitia,greedy:t&&this.choice==="raid",vault:t&&this.mission===2&&!this.minesLost,diplomat:t&&this.mission===4&&Object.values(this.temper).filter(i=>i<30).length>=1,sleuth:t&&this.mission===3&&this.caught&&!this.wrong.length}},this.emit("over",this.result))}objectives(){let t=(e,i,s)=>({text:s,done:this.has(e,i),n:Math.min(i,this.count(e)),of:i});if(this.mission===4&&this.phase==="town"){let e={text:`Bring home ${cn.toLocaleString("en-US")} gold in plunder`,done:this.plunder>=cn,n:Math.min(cn,Math.floor(this.plunder)),of:cn},i=Object.keys(Xt).filter(s=>this.temper[s]>=55);return this.crew?{title:"Letters of Marque",list:[e,...i.map(s=>({text:`${Xt[s].name}: ${Ts(this.temper[s]).toLowerCase()}`,done:!1}))]}:{title:"Be a pirate again",list:[t("cove",1,"Build a Pirate Cove"),e]}}if(this.mission===4&&this.phase==="prep"){let e=this.wave,i=(r,o)=>({text:`${r}: ${o} ship${o>1?"s":""}`,done:!1}),s={west:"West beach",north:"North beach"};return{title:this.final?"Everyone at once":`${this.enemyName} ${this.foes[0]==="dutch"?"are":"is"} coming`,list:[...e.ships?[i("Harbor",e.ships)]:[],...e.flank?[i(s[this.side],e.flank)]:[],...e.third?[i(s[this.side==="west"?"north":"west"],e.third)]:[]]}}if(this.mission===3&&this.phase==="offer")return{title:"Caught!",list:[{text:"Choose where Spain lands",done:!1}]};if(this.mission===3&&this.phase==="town"){let e=this.patience,i=this.notes.length,s=`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`;return{title:"Smoke out the rat",list:[{text:"Find clues",done:i>=Ce.need,n:Math.min(i,Ce.need),of:Ce.need},{text:"Name the traitor",done:!1},{text:`${this.raid?"The armada":"A raid"} comes in ${s}`,done:!1}]}}if(this.mission===3&&this.phase==="prep"){let e=this.wave,i={west:"West beach",north:"North beach"},s=(o,a)=>({text:`${o}: ${a} ship${a>1?"s":""}`,done:!1}),r=[];return e.ships&&r.push(s("Harbor",e.ships)),e.flank&&r.push(s(i[this.side],e.flank)),e.third&&r.push(s(i[this.side==="west"?"north":"west"],e.third)),{title:this.trapAt?"Set the trap":this.raid?"The armada":"Night raid",list:r}}if(this.mission===2&&this.phase==="town"){let e={text:`Dig up ${ts} gold`,done:this.mined>=ts,n:Math.min(ts,this.mined),of:ts},i=this.patience,s=i===null?[]:[{text:`Spain comes in ${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}, or sooner`,done:!1}];return this.raid===0?{title:"Strike gold",list:[t("goldmine",1,"Open a gold mine"),{text:"Get the first gold to the dock",done:this.mined>=es[0].at,n:Math.min(es[0].at,this.mined),of:es[0].at},...s]}:{title:"Fill the vault",list:[e,{text:"Guard the mine and the harbor",done:!1},...s]}}return this.mission===2&&this.phase==="prep"?{title:this.raid===0?"Night raid":this.raid===1?"They want the gold":"The treasure fleet",list:[{text:`North beach: ${this.wave.flank} ship${this.wave.flank>1?"s":""}`,done:!1},...this.wave.ships?[{text:`Harbor: ${this.wave.ships} ship${this.wave.ships>1?"s":""}`,done:!1}]:[],{text:"A squad near the mine",done:this.squads.some(e=>e.dest&&e.dest.z<-18)}]}:this.phase==="town"&&this.stage===1?{title:"Get them fed",list:[t("fishing",1,"Build a fishing hut"),t("lumber",1,"Build a lumber camp"),t("shack",5,"Have five shacks")]}:this.phase==="town"&&this.stage===3?{title:"Get them armed",list:[t("barracks",1,"Build a barracks"),{text:"Tell your soldiers where to stand",done:this.squads.some(e=>e.placed)}]}:this.phase==="town"?{title:"Get them drunk",list:[t("plantation",1,"Build a sugar plantation"),t("distillery",1,"Build a distillery"),t("tavern",1,"Build a tavern"),{text:`Make ${Qn} rum`,done:this.rumMade>=Qn,n:Math.min(Qn,this.rumMade),of:Qn},{text:"Decide: sell it or pour it",done:!!this.policy}]}:this.phase==="offer"?{title:"A visitor",list:[{text:"Answer the Smuggler Queen",done:!1}]}:this.phase==="prep"?{title:"Spain is coming",list:[{text:"Station every squad",done:this.squads.length>0&&this.squads.every(e=>e.placed)},t("cannon",1,"Build a cannon tower"),t("watchtower",1,"Build a watchtower"),{text:"Set a fallback point",done:this.squads.some(e=>e.fallback)}]}:this.phase==="siege"?{title:"Hold the island",list:[{text:"Keep the mansion standing",done:!1},{text:this.retreating?"See them off":"Break the landing",done:!1}]}:{title:"Mission complete",list:[]}}tick(){if(this.over){this.time+=Pt,this.balls.length=0;return}if(this.phase!=="offer"){this.time+=Pt,this.lostWarn&&this.time-this.lostWarn>40&&(this.lostWarn=0);for(let t of this.villagers)t.px=t.x,t.pz=t.z;for(let t of this.units)t.px=t.x,t.pz=t.z;for(let t of[...this.villagers])this.updateVillager(t),t.y=ve(t.x,t.z);this.updateTown(),this.updateBuildings(),this.updateSquads();for(let t of[...this.units])if(t.hp>0){this.updateUnit(t);let e=t.side==="p"?this.topY(t.x,t.z):ve(t.x,t.z);t.y+=vt(e-t.y,-.9,.7)}this.separate(),this.updateShips(),this.updateBalls(),this.updateMission()}}drain(){let t=this.events;return this.events=[],t}};function ie(n,t,e){return t+n.rnd()*(e-t)}var Rf=0,xu=1,Pf=2;var Na=1,Ua=2,xn=3,Bn=0,Je=1,pi=2,Oe=0,zn=1,Zs=2,yu=3,vu=4,fh=5,Pi=100,If=101,Lf=102,Df=103,Nf=104,sr=200,Uf=201,kf=202,zf=203,Kl=204,Jl=205,ka=206,Of=207,za=208,Ff=209,Bf=210,Hf=211,Vf=212,Gf=213,Wf=214,Ql=0,tc=1,ec=2,js=3,ic=4,nc=5,sc=6,rc=7,ph=0,$f=1,Xf=2,On=0,mh=1,gh=2,xh=3,Jr=4,qf=5,yh=6,vh=7;var Ad=300,Ks=301,Js=302,oc=303,ac=304,Oa=306,Vi=1e3,us=1001,lc=1002,Qe=1003,Yf=1004;var Co=1005;var Mi=1006,xl=1007;var _n=1008;var Gi=1009,Cd=1010,Rd=1011,Or=1012,_h=1013,ds=1014,Qi=1015,$e=1016,bh=1017,Mh=1018,Hn=1020,Pd=35902,Id=1021,Ld=1022,wi=1023,Dd=1024,Nd=1025,Xs=1026,Vn=1027,rr=1028,wh=1029,Ud=1030,Sh=1031;var Th=1033,ia=33776,na=33777,sa=33778,ra=33779,cc=35840,hc=35841,uc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37808,xc=37809,yc=37810,vc=37811,_c=37812,bc=37813,Mc=37814,wc=37815,Sc=37816,Tc=37817,Ec=37818,Ac=37819,Cc=37820,Rc=37821,oa=36492,Pc=36494,Ic=36495,kd=36283,Lc=36284,Dc=36285,Nc=36286;var aa=2300,Uc=2301,yl=2302,_u=2400,bu=2401,Mu=2402;var Zf=3200,jf=3201;var Fa=0,Kf=1,Un="",fi="srgb",or="srgb-linear",Ba="linear",oe="srgb";var Es=7680;var wu=519,Jf=512,Qf=513,tp=514,zd=515,ep=516,ip=517,np=518,sp=519,kc=35044;var Su="300 es",bn=2e3,la=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vl=Math.PI/180,zc=180/Math.PI;function Fn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function ai(n,t,e){return Math.max(t,Math.min(e,n))}function rp(n,t){return(n%t+t)%t}function _l(n,t,e){return(1-e)*n+e*t}function Ji(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function de(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ai(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],M=s[1],b=s[4],y=s[7],I=s[2],E=s[5],A=s[8];return r[0]=o*x+a*M+l*I,r[3]=o*g+a*b+l*E,r[6]=o*m+a*y+l*A,r[1]=c*x+h*M+u*I,r[4]=c*g+h*b+u*E,r[7]=c*m+h*y+u*A,r[2]=d*x+f*M+p*I,r[5]=d*g+f*b+p*E,r[8]=d*m+f*y+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bl.makeScale(t,e)),this}rotate(t){return this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bl=new zt;function Od(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function op(){let n=ca("canvas");return n.style.display="block",n}var Tu={};function Ur(n){n in Tu||(Tu[n]=!0,console.warn(n))}function ap(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function lp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:or,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(n.r=Mn(n.r),n.g=Mn(n.g),n.b=Mn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(n.r=qs(n.r),n.g=qs(n.g),n.b=qs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Un?Ba:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Eu=[.64,.33,.3,.6,.15,.06],Au=[.2126,.7152,.0722],Cu=[.3127,.329],Ru=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[or]:{primaries:Eu,whitePoint:Cu,transfer:Ba,toXYZ:Ru,fromXYZ:Pu,luminanceCoefficients:Au,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:Eu,whitePoint:Cu,transfer:oe,toXYZ:Ru,fromXYZ:Pu,luminanceCoefficients:Au,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}});var As,Oc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=ca("canvas")),As.width=t.width,As.height=t.height;let i=As.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mn(e[i]/255)*255):e[i]=Mn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,ha=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ml(s[o].image)):r.push(Ml(s[o]))}else r=Ml(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var up=0,mi=class n extends Gn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=us,s=us,r=Mi,o=_n,a=wi,l=Gi,c=n.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Fn(),this.name="",this.source=new ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Ad;mi.DEFAULT_ANISOTROPY=1;var fe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,I=(m+1)/2,E=(h+d)/4,A=(u+x)/4,R=(p+g)/4;return b>y&&b>I?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=A/i):y>I?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=R/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=A/r,s=R/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fc=class extends Gn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new mi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ha(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends Fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ua=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ti=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*x,M=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let I=Math.sqrt(b),E=Math.atan2(I,m*M);g=Math.sin(g*E)/I,a=Math.sin(a*E)/I}let y=a*M;if(l=l*g+d*y,c=c*g+f*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ai(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ai(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wl=new P,Iu=new Ti,Wi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Po.subVectors(this.max,Sr),Cs.subVectors(t.a,Sr),Rs.subVectors(t.b,Sr),Ps.subVectors(t.c,Sr),Rn.subVectors(Rs,Cs),Pn.subVectors(Ps,Rs),ns.subVectors(Cs,Ps);let e=[0,-Rn.z,Rn.y,0,-Pn.z,Pn.y,0,-ns.z,ns.y,Rn.z,0,-Rn.x,Pn.z,0,-Pn.x,ns.z,0,-ns.x,-Rn.y,Rn.x,0,-Pn.y,Pn.x,0,-ns.y,ns.x,0];return!Sl(e,Cs,Rs,Ps,Po)||(e=[1,0,0,0,1,0,0,0,1],!Sl(e,Cs,Rs,Ps,Po))?!1:(Io.crossVectors(Rn,Pn),e=[Io.x,Io.y,Io.z],Sl(e,Cs,Rs,Ps,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},dn=[new P,new P,new P,new P,new P,new P,new P,new P],Fi=new P,Ro=new Wi,Cs=new P,Rs=new P,Ps=new P,Rn=new P,Pn=new P,ns=new P,Sr=new P,Po=new P,Io=new P,ss=new P;function Sl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ss.fromArray(n,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dp=new Wi,Tr=new P,Tl=new P,Wn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Tl)),this.expandByPoint(Tr.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fn=new P,El=new P,Lo=new P,In=new P,Al=new P,Do=new P,Cl=new P,Fr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){El.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),In.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=In.dot(this.direction),l=-In.dot(Lo),c=In.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(El).addScaledVector(Lo,d),f}intersectSphere(t,e){fn.subVectors(t.center,this.origin);let i=fn.dot(this.direction),s=fn.dot(fn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,i,s,r){Al.subVectors(e,t),Do.subVectors(i,t),Cl.crossVectors(Al,Do);let o=this.direction.dot(Cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;In.subVectors(this.origin,t);let l=a*this.direction.dot(Do.crossVectors(In,Do));if(l<0)return null;let c=a*this.direction.dot(Al.cross(In));if(c<0||l+c>o)return null;let h=-a*In.dot(Cl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,pp)}lookAt(t,e,i){let s=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Ln.crossVectors(i,_i),Ln.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Ln.crossVectors(i,_i)),Ln.normalize(),No.crossVectors(_i,Ln),s[0]=Ln.x,s[4]=No.x,s[8]=_i.x,s[1]=Ln.y,s[5]=No.y,s[9]=_i.y,s[2]=Ln.z,s[6]=No.z,s[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],M=i[3],b=i[7],y=i[11],I=i[15],E=s[0],A=s[4],R=s[8],w=s[12],v=s[1],C=s[5],k=s[9],O=s[13],G=s[2],Z=s[6],W=s[10],J=s[14],V=s[3],Q=s[7],at=s[11],xt=s[15];return r[0]=o*E+a*v+l*G+c*V,r[4]=o*A+a*C+l*Z+c*Q,r[8]=o*R+a*k+l*W+c*at,r[12]=o*w+a*O+l*J+c*xt,r[1]=h*E+u*v+d*G+f*V,r[5]=h*A+u*C+d*Z+f*Q,r[9]=h*R+u*k+d*W+f*at,r[13]=h*w+u*O+d*J+f*xt,r[2]=p*E+x*v+g*G+m*V,r[6]=p*A+x*C+g*Z+m*Q,r[10]=p*R+x*k+g*W+m*at,r[14]=p*w+x*O+g*J+m*xt,r[3]=M*E+b*v+y*G+I*V,r[7]=M*A+b*C+y*Z+I*Q,r[11]=M*R+b*k+y*W+I*at,r[15]=M*w+b*O+y*J+I*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=u*g*c-x*d*c+x*l*f-a*g*f-u*l*m+a*d*m,b=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,y=h*x*c-p*u*c+p*a*f-o*x*f-h*a*m+o*u*m,I=p*u*l-h*x*l-p*a*d+o*x*d+h*a*g-o*u*g,E=e*M+i*b+s*y+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=M*A,t[1]=(x*d*r-u*g*r-x*s*f+i*g*f+u*s*m-i*d*m)*A,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*A,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*A,t[4]=b*A,t[5]=(h*g*r-p*d*r+p*s*f-e*g*f-h*s*m+e*d*m)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*A,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*A,t[8]=y*A,t[9]=(p*u*r-h*x*r-p*i*f+e*x*f+h*i*m-e*u*m)*A,t[10]=(o*x*r-p*a*r+p*i*c-e*x*c-o*i*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*A,t[12]=I*A,t[13]=(h*x*s-p*u*s+p*i*d-e*x*d-h*i*g+e*u*g)*A,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,M=l*c,b=l*h,y=l*u,I=i.x,E=i.y,A=i.z;return s[0]=(1-(x+m))*I,s[1]=(f+y)*I,s[2]=(p-b)*I,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+m))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(p+b)*A,s[9]=(g-M)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bi.copy(this);let c=1/r,h=1/o,u=1/a;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=u,Bi.elements[9]*=u,Bi.elements[10]*=u,e.setFromRotationMatrix(Bi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=bn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,p;if(a===bn)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===la)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=bn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,p,x;if(a===bn)p=(o+r)*u,x=-2*u;else if(a===la)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Is=new P,Bi=new Gt,fp=new P(0,0,0),pp=new P(1,1,1),Ln=new P,No=new P,_i=new P,Lu=new Gt,Du=new Ti,ti=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ai(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ai(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ai(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ai(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ai(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ai(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mp=0,Nu=new P,Ls=new Ti,pn=new Gt,Uo=new P,Er=new P,gp=new P,xp=new Ti,Uu=new P(1,0,0),ku=new P(0,1,0),zu=new P(0,0,1),Ou={type:"added"},yp={type:"removed"},Ds={type:"childadded",child:null},Rl={type:"childremoved",child:null},_e=class n extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new ti,i=new Ti,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new zt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Nu.copy(t).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Uo.copy(t):Uo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Er,Uo,this.up):pn.lookAt(Uo,Er,this.up),this.quaternion.setFromRotationMatrix(pn),s&&(pn.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(pn),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_e.DEFAULT_UP=new P(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hi=new P,mn=new P,Pl=new P,gn=new P,Ns=new P,Us=new P,Fu=new P,Il=new P,Ll=new P,Dl=new P,Nl=new fe,Ul=new fe,kl=new fe,kn=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Hi.subVectors(t,e),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Hi.subVectors(s,e),mn.subVectors(i,e),Pl.subVectors(t,e);let o=Hi.dot(Hi),a=Hi.dot(mn),l=Hi.dot(Pl),c=mn.dot(mn),h=mn.dot(Pl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gn.x),l.addScaledVector(o,gn.y),l.addScaledVector(a,gn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Nl.setScalar(0),Ul.setScalar(0),kl.setScalar(0),Nl.fromBufferAttribute(t,e),Ul.fromBufferAttribute(t,i),kl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(t,e,i,s){return Hi.subVectors(i,e),mn.subVectors(t,e),Hi.cross(mn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Hi.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,i),Us.subVectors(r,i),Il.subVectors(t,i);let l=Ns.dot(Il),c=Us.dot(Il);if(l<=0&&c<=0)return e.copy(i);Ll.subVectors(t,s);let h=Ns.dot(Ll),u=Us.dot(Ll);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ns,o);Dl.subVectors(t,r);let f=Ns.dot(Dl),p=Us.dot(Dl);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Us,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Fu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Fu,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(Ns,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},ko={h:0,s:0,l:0};function zl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Zt.workingColorSpace){if(t=rp(t,1),e=ai(e,0,1),i=ai(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=zl(o,r,t+1/3),this.g=zl(o,r,t),this.b=zl(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=fi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fi){let i=Fd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return Zt.fromWorkingColorSpace(Ke.copy(this),t),Math.round(ai(Ke.r*255,0,255))*65536+Math.round(ai(Ke.g*255,0,255))*256+Math.round(ai(Ke.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ke.copy(this),e);let i=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=fi){Zt.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,s=Ke.b;return t!==fi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(ko);let i=_l(Dn.h,ko.h,e),s=_l(Dn.s,ko.s,e),r=_l(Dn.l,ko.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new gt;gt.NAMES=Fd;var vp=0,$i=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Fn(),this.name="",this.blending=zn,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Jl,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zn&&(i.blending=this.blending),this.side!==Bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Jl&&(i.blendDst=this.blendDst),this.blendEquation!==Pi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},li=class extends $i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vn=_p();function _p(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function bp(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ai(n,-65504,65504),vn.floatView[0]=n;let t=vn.uint32View[0],e=t>>23&511;return vn.baseTable[e]+((t&8388607)>>vn.shiftTable[e])}function Mp(n){let t=n>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[t]+(n&1023)]+vn.exponentTable[t],vn.floatView[0]}var Bd={toHalfFloat:bp,fromHalfFloat:Mp},De=new P,zo=new pt,Ie=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}};var da=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fa=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},wp=0,Ri=new Gt,Ol=new _e,ks=new P,bi=new Wi,Ar=new Wi,Ve=new P,me=class n extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Od(t)?fa:da)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,i){return Ri.makeTranslation(t,e,i),this.applyMatrix4(Ri),this}scale(t,e,i){return Ri.makeScale(t,e,i),this.applyMatrix4(Ri),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(bi.min,Ar.min),bi.expandByPoint(Ve),Ve.addVectors(bi.max,Ar.max),bi.expandByPoint(Ve)):(bi.expandByPoint(Ar.min),bi.expandByPoint(Ar.max))}bi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(t,c),Ve.add(ks)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new P,l[R]=new P;let c=new P,h=new P,u=new P,d=new pt,f=new pt,p=new pt,x=new P,g=new P;function m(R,w,v){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[R].add(x),a[w].add(x),a[v].add(x),l[R].add(g),l[w].add(g),l[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){let v=M[R],C=v.start,k=v.count;for(let O=C,G=C+k;O<G;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new P,y=new P,I=new P,E=new P;function A(R){I.fromBufferAttribute(s,R),E.copy(I);let w=a[R];b.copy(w),b.sub(I.multiplyScalar(I.dot(w))).normalize(),y.crossVectors(E,w);let C=y.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,C)}for(let R=0,w=M.length;R<w;++R){let v=M[R],C=v.start,k=v.count;for(let O=C,G=C+k;O<G;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bu=new Gt,rs=new Fr,Oo=new Wn,Hu=new P,Fo=new P,Bo=new P,Ho=new P,Fl=new P,Vo=new P,Vu=new P,Go=new P,ue=class extends _e{constructor(t=new me,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fl.fromBufferAttribute(u,t),o?Vo.addScaledVector(Fl,h):Vo.addScaledVector(Fl.sub(e),h))}e.add(Vo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Oo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Oo,Hu)===null||rs.origin.distanceToSquared(Hu)>(t.far-t.near)**2))&&(Bu.copy(r).invert(),rs.copy(t.ray).applyMatrix4(Bu),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,I=b;y<I;y+=3){let E=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);s=Wo(this,m,t,i,c,h,u,E,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);s=Wo(this,o,t,i,c,h,u,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,I=b;y<I;y+=3){let E=y,A=y+1,R=y+2;s=Wo(this,m,t,i,c,h,u,E,A,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=g,b=g+1,y=g+2;s=Wo(this,o,t,i,c,h,u,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Sp(n,t,e,i,s,r,o,a){let l;if(t.side===Je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Bn,a),l===null)return null;Go.copy(a),Go.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:n}}function Wo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Fo),n.getVertexPosition(l,Bo),n.getVertexPosition(c,Ho);let h=Sp(n,t,e,i,Fo,Bo,Ho,Vu);if(h){let u=new P;kn.getBarycoord(Vu,Fo,Bo,Ho,u),s&&(h.uv=kn.getInterpolatedAttribute(s,a,l,c,u,new pt)),r&&(h.uv1=kn.getInterpolatedAttribute(r,a,l,c,u,new pt)),o&&(h.normal=kn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};kn.getNormal(Fo,Bo,Ho,d.normal),h.face=d,h.barycoord=u}return h}var Ei=class n extends me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function p(x,g,m,M,b,y,I,E,A,R,w){let v=y/A,C=I/R,k=y/2,O=I/2,G=E/2,Z=A+1,W=R+1,J=0,V=0,Q=new P;for(let at=0;at<W;at++){let xt=at*C-O;for(let Dt=0;Dt<Z;Dt++){let Jt=Dt*v-k;Q[x]=Jt*M,Q[g]=xt*b,Q[m]=G,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[m]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Dt/A),u.push(1-at/R),J+=1}}for(let at=0;at<R;at++)for(let xt=0;xt<A;xt++){let Dt=d+xt+Z*at,Jt=d+xt+Z*(at+1),$=d+(xt+1)+Z*(at+1),tt=d+(xt+1)+Z*at;l.push(Dt,Jt,tt),l.push(Jt,$,tt),V+=6}a.addGroup(f,V,w),f+=V,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function oi(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function Tp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var xi={clone:Qs,merge:oi},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends $i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},pa=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new P,Gu=new pt,Wu=new pt,We=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zc*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,Gu,Wu),e.subVectors(Wu,Gu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Os=1,Hc=class extends _e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(zs,Os,t,e);s.layers=this.layers,this.add(s);let r=new We(zs,Os,t,e);r.layers=this.layers,this.add(r);let o=new We(zs,Os,t,e);o.layers=this.layers,this.add(o);let a=new We(zs,Os,t,e);a.layers=this.layers,this.add(a);let l=new We(zs,Os,t,e);l.layers=this.layers,this.add(l);let c=new We(zs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ma=class extends mi{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ks,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vc=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Oe});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===_n&&(e.minFilter=Mi),new Hc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Bl=new P,Cp=new P,Rp=new zt,yn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bl.subVectors(i,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rp.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new Wn,$o=new P,Hr=class{constructor(t=new yn,e=new yn,i=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],M=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,g-f,y-m).normalize(),i[1].setComponents(l+r,d+c,g+f,y+m).normalize(),i[2].setComponents(l+o,d+h,g+p,y+M).normalize(),i[3].setComponents(l-o,d-h,g-p,y-M).normalize(),i[4].setComponents(l-a,d-u,g-x,y-b).normalize(),e===bn)i[5].setComponents(l+a,d+u,g+x,y+b).normalize();else if(e===la)i[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pp(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var gi=class n extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let M=m*d-o;for(let b=0;b<c;b++){let y=b*u-r;p.push(y,-M,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let b=M+c*m,y=M+c*(m+1),I=M+1+c*(m+1),E=M+1+c*m;f.push(b,y,E),f.push(y,I,E)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Rm=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mg=`float getShadowMask() {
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
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define LAMBERT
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,Qg=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,n0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,a0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Ip,alphahash_pars_fragment:Lp,alphamap_fragment:Dp,alphamap_pars_fragment:Np,alphatest_fragment:Up,alphatest_pars_fragment:kp,aomap_fragment:zp,aomap_pars_fragment:Op,batching_pars_vertex:Fp,batching_vertex:Bp,begin_vertex:Hp,beginnormal_vertex:Vp,bsdfs:Gp,iridescence_fragment:Wp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:Zp,color_fragment:jp,color_pars_fragment:Kp,color_pars_vertex:Jp,color_vertex:Qp,common:tm,cube_uv_reflection_fragment:em,defaultnormal_vertex:im,displacementmap_pars_vertex:nm,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:om,colorspace_fragment:am,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:dm,envmap_physical_pars_fragment:wm,envmap_vertex:fm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:xm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:vm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:bm,lights_pars_begin:Mm,lights_toon_fragment:Sm,lights_toon_pars_fragment:Tm,lights_phong_fragment:Em,lights_phong_pars_fragment:Am,lights_physical_fragment:Cm,lights_physical_pars_fragment:Rm,lights_fragment_begin:Pm,lights_fragment_maps:Im,lights_fragment_end:Lm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:km,map_fragment:zm,map_pars_fragment:Om,map_particle_fragment:Fm,map_particle_pars_fragment:Bm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Gm,morphcolor_vertex:Wm,morphnormal_vertex:$m,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:Zm,normal_pars_fragment:jm,normal_pars_vertex:Km,normal_vertex:Jm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:ig,iridescence_pars_fragment:ng,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:og,project_vertex:ag,dithering_fragment:lg,dithering_pars_fragment:cg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:fg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:yg,skinnormal_vertex:vg,specularmap_fragment:_g,specularmap_pars_fragment:bg,tonemapping_fragment:Mg,tonemapping_pars_fragment:wg,transmission_fragment:Sg,transmission_pars_fragment:Tg,uv_pars_fragment:Eg,uv_pars_vertex:Ag,uv_vertex:Cg,worldpos_vertex:Rg,background_vert:Pg,background_frag:Ig,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ng,cube_frag:Ug,depth_vert:kg,depth_frag:zg,distanceRGBA_vert:Og,distanceRGBA_frag:Fg,equirect_vert:Bg,equirect_frag:Hg,linedashed_vert:Vg,linedashed_frag:Gg,meshbasic_vert:Wg,meshbasic_frag:$g,meshlambert_vert:Xg,meshlambert_frag:qg,meshmatcap_vert:Yg,meshmatcap_frag:Zg,meshnormal_vert:jg,meshnormal_frag:Kg,meshphong_vert:Jg,meshphong_frag:Qg,meshphysical_vert:t0,meshphysical_frag:e0,meshtoon_vert:i0,meshtoon_frag:n0,points_vert:s0,points_frag:r0,shadow_vert:o0,shadow_frag:a0,sprite_vert:l0,sprite_frag:c0},rt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Ki={basic:{uniforms:oi([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:oi([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:oi([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:oi([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:oi([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:oi([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:oi([rt.points,rt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:oi([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:oi([rt.common,rt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:oi([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:oi([rt.sprite,rt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:oi([rt.common,rt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:oi([rt.lights,rt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Ki.physical={uniforms:oi([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Xo={r:0,b:0,g:0},as=new ti,h0=new Gt;function u0(n,t,e,i,s,r,o){let a=new gt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function x(M){let b=!1,y=p(M);y===null?m(a,l):y&&y.isColor&&(m(y,1),b=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,b){let y=p(b);y&&(y.isCubeTexture||y.mapping===Oa)?(h===void 0&&(h=new ue(new Ei(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:Qs(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(b.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(as)),h.material.toneMapped=Zt.getTransfer(y.colorSpace)!==oe,(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ue(new gi(2,2),new pe({name:"BackgroundMaterial",uniforms:Qs(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(y.colorSpace)!==oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,b){M.getRGB(Xo,Hd(n)),i.buffers.color.setClear(Xo.r,Xo.g,Xo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:g}}function d0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(v,C,k,O,G){let Z=!1,W=u(O,k,C);r!==W&&(r=W,c(r.object)),Z=f(v,O,k,G),Z&&p(v,O,k,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(v,C,k,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,C,k){let O=k.wireframe===!0,G=i[v.id];G===void 0&&(G={},i[v.id]=G);let Z=G[C.id];Z===void 0&&(Z={},G[C.id]=Z);let W=Z[O];return W===void 0&&(W=d(l()),Z[O]=W),W}function d(v){let C=[],k=[],O=[];for(let G=0;G<e;G++)C[G]=0,k[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,C,k,O){let G=r.attributes,Z=C.attributes,W=0,J=k.getAttributes();for(let V in J)if(J[V].location>=0){let at=G[V],xt=Z[V];if(xt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor)),at===void 0||at.attribute!==xt||xt&&at.data!==xt.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function p(v,C,k,O){let G={},Z=C.attributes,W=0,J=k.getAttributes();for(let V in J)if(J[V].location>=0){let at=Z[V];at===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(at=v.instanceColor));let xt={};xt.attribute=at,at&&at.data&&(xt.data=at.data),G[V]=xt,W++}r.attributes=G,r.attributesNum=W,r.index=O}function x(){let v=r.newAttributes;for(let C=0,k=v.length;C<k;C++)v[C]=0}function g(v){m(v,0)}function m(v,C){let k=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;k[v]=1,O[v]===0&&(n.enableVertexAttribArray(v),O[v]=1),G[v]!==C&&(n.vertexAttribDivisor(v,C),G[v]=C)}function M(){let v=r.newAttributes,C=r.enabledAttributes;for(let k=0,O=C.length;k<O;k++)C[k]!==v[k]&&(n.disableVertexAttribArray(k),C[k]=0)}function b(v,C,k,O,G,Z,W){W===!0?n.vertexAttribIPointer(v,C,k,G,Z):n.vertexAttribPointer(v,C,k,O,G,Z)}function y(v,C,k,O){x();let G=O.attributes,Z=k.getAttributes(),W=C.defaultAttributeValues;for(let J in Z){let V=Z[J];if(V.location>=0){let Q=G[J];if(Q===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor)),Q!==void 0){let at=Q.normalized,xt=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let Jt=Dt.buffer,$=Dt.type,tt=Dt.bytesPerElement,mt=$===n.INT||$===n.UNSIGNED_INT||Q.gpuType===_h;if(Q.isInterleavedBufferAttribute){let it=Q.data,wt=it.stride,At=Q.offset;if(it.isInstancedInterleavedBuffer){for(let It=0;It<V.locationSize;It++)m(V.location+It,it.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let It=0;It<V.locationSize;It++)g(V.location+It);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let It=0;It<V.locationSize;It++)b(V.location+It,xt/V.locationSize,$,at,wt*tt,(At+xt/V.locationSize*It)*tt,mt)}else{if(Q.isInstancedBufferAttribute){for(let it=0;it<V.locationSize;it++)m(V.location+it,Q.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let it=0;it<V.locationSize;it++)g(V.location+it);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let it=0;it<V.locationSize;it++)b(V.location+it,xt/V.locationSize,$,at,xt*tt,xt/V.locationSize*it*tt,mt)}}else if(W!==void 0){let at=W[J];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(V.location,at);break;case 3:n.vertexAttrib3fv(V.location,at);break;case 4:n.vertexAttrib4fv(V.location,at);break;default:n.vertexAttrib1fv(V.location,at)}}}}M()}function I(){R();for(let v in i){let C=i[v];for(let k in C){let O=C[k];for(let G in O)h(O[G].object),delete O[G];delete C[k]}delete i[v]}}function E(v){if(i[v.id]===void 0)return;let C=i[v.id];for(let k in C){let O=C[k];for(let G in O)h(O[G].object),delete O[G];delete C[k]}delete i[v.id]}function A(v){for(let C in i){let k=i[C];if(k[v.id]===void 0)continue;let O=k[v.id];for(let G in O)h(O[G].object),delete O[G];delete k[v.id]}}function R(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function f0(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function p0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==wi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===$e&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Gi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qi&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:I,maxSamples:E}}function m0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new yn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,b=M*4,y=m.clippingState||null;l.value=y,y=h(p,d,b,f);for(let I=0;I!==b;++I)y[I]=e[I];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=f;b!==x;++b,y+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function g0(n){let t=new WeakMap;function e(o,a){return a===oc?o.mapping=Ks:a===ac&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===oc||a===ac)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var tr=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$s=4,$u=[.125,.215,.35,.446,.526,.582],hs=20,Hl=new tr,Xu=new gt,Vl=null,Gl=0,Wl=0,$l=!1,cs=(1+Math.sqrt(5))/2,Fs=1/cs,qu=[new P(-cs,Fs,0),new P(cs,Fs,0),new P(-Fs,0,cs),new P(Fs,0,cs),new P(0,cs,-Fs),new P(0,cs,Fs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vl,Gl,Wl),this._renderer.xr.enabled=$l,t.scissorTest=!1,qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:$e,format:wi,colorSpace:or,depthBuffer:!1},s=Yu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(r)),this._blurMaterial=y0(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Hl)}_sceneToCubeUV(t,e,i,s){let a=new We(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xu),h.toneMapping=On,h.autoClear=!1;let f=new li({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),p=new ue(new Ei,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Xu),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let b=this._cubeSize;qo(s,M*b,m>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ks||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;qo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Hl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qu[(s-r-1)%qu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hs-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let m=[],M=0;for(let A=0;A<hs;++A){let R=A/x,w=Math.exp(-R*R/2);m.push(w),A===0?M+=w:A<g&&(M+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let y=this._sizeLods[s],I=3*y*(s>b-$s?s-b+$s:0),E=4*(this._cubeSize-y);qo(e,I,E,3*y,2*y),l.setRenderTarget(e),l.render(u,Hl)}};function x0(n){let t=[],e=[],i=[],s=n,r=n-$s+1+$u.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-$s?l=$u[o-n+$s-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*f),b=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,R=E>2?0:-1,w=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];M.set(w,x*p*E),b.set(d,g*p*E);let v=[E,E,E,E,E,E];y.set(v,m*p*E)}let I=new me;I.setAttribute("position",new Ie(M,x)),I.setAttribute("uv",new Ie(b,g)),I.setAttribute("faceIndex",new Ie(y,m)),t.push(I),s>$s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yu(n,t,e){let i=new Ne(n,t,e);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function y0(n,t,e){let i=new Float32Array(hs),s=new P(0,1,0);return new pe({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Oe,depthTest:!1,depthWrite:!1})}function Zu(){return new pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Oe,depthTest:!1,depthWrite:!1})}function ju(){return new pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oe,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function v0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===oc||l===ac,h=l===Ks||l===Js;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ga(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ga(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ur("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function b0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let b=0,y=M.length;b<y;b+=3){let I=M[b+0],E=M[b+1],A=M[b+2];d.push(I,E,E,A,A,I)}}else if(p!==void 0){let M=p.array;x=p.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let I=b+0,E=b+1,A=b+2;d.push(I,E,E,A,A,I)}}else return;let g=new(Od(d)?fa:da)(d,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function M0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,d*o,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,i,1)}function u(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*x[M];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function S0(n,t,e){let i=new WeakMap,s=new fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*I*4*u),A=new ua(E,y,I,u);A.type=Qi,A.needsUpdate=!0;let R=b*4;for(let v=0;v<u;v++){let C=g[v],k=m[v],O=M[v],G=y*I*4*v;for(let Z=0;Z<C.count;Z++){let W=Z*R;f===!0&&(s.fromBufferAttribute(C,Z),E[G+W+0]=s.x,E[G+W+1]=s.y,E[G+W+2]=s.z,E[G+W+3]=0),p===!0&&(s.fromBufferAttribute(k,Z),E[G+W+4]=s.x,E[G+W+5]=s.y,E[G+W+6]=s.z,E[G+W+7]=0),x===!0&&(s.fromBufferAttribute(O,Z),E[G+W+8]=s.x,E[G+W+9]=s.y,E[G+W+10]=s.z,E[G+W+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new pt(y,I)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function T0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var er=class extends mi{constructor(t,e,i,s,r,o,a,l,c,h=Xs){if(h!==Xs&&h!==Vn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xs&&(i=ds),i===void 0&&h===Vn&&(i=Hn),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=l!==void 0?l:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gd=new mi,Ku=new er(1,1),Wd=new ua,$d=new Bc,Xd=new ma,Ju=[],Qu=[],td=new Float32Array(16),ed=new Float32Array(9),id=new Float32Array(4);function ar(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ju[s];if(r===void 0&&(r=new Float32Array(s),Ju[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ha(n,t){let e=Qu[t];e===void 0&&(e=new Int32Array(t),Qu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function E0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function C0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function P0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Fe(e,i))return;id.set(i),n.uniformMatrix2fv(this.addr,!1,id),Be(e,i)}}function I0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Fe(e,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),Be(e,i)}}function L0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Fe(e,i))return;td.set(i),n.uniformMatrix4fv(this.addr,!1,td),Be(e,i)}}function D0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function N0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function U0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function k0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function z0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function F0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function H0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ku.compareFunction=zd,r=Ku):r=Gd,e.setTexture2D(t||r,s)}function V0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||$d,s)}function G0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Xd,s)}function W0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wd,s)}function $0(n){switch(n){case 5126:return E0;case 35664:return A0;case 35665:return C0;case 35666:return R0;case 35674:return P0;case 35675:return I0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return N0;case 35668:case 35672:return U0;case 35669:case 35673:return k0;case 5125:return z0;case 36294:return O0;case 36295:return F0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}function X0(n,t){n.uniform1fv(this.addr,t)}function q0(n,t){let e=ar(t,this.size,2);n.uniform2fv(this.addr,e)}function Y0(n,t){let e=ar(t,this.size,3);n.uniform3fv(this.addr,e)}function Z0(n,t){let e=ar(t,this.size,4);n.uniform4fv(this.addr,e)}function j0(n,t){let e=ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function K0(n,t){let e=ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function J0(n,t){let e=ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Q0(n,t){n.uniform1iv(this.addr,t)}function tx(n,t){n.uniform2iv(this.addr,t)}function ex(n,t){n.uniform3iv(this.addr,t)}function ix(n,t){n.uniform4iv(this.addr,t)}function nx(n,t){n.uniform1uiv(this.addr,t)}function sx(n,t){n.uniform2uiv(this.addr,t)}function rx(n,t){n.uniform3uiv(this.addr,t)}function ox(n,t){n.uniform4uiv(this.addr,t)}function ax(n,t,e){let i=this.cache,s=t.length,r=Ha(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gd,r[o])}function lx(n,t,e){let i=this.cache,s=t.length,r=Ha(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$d,r[o])}function cx(n,t,e){let i=this.cache,s=t.length,r=Ha(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xd,r[o])}function hx(n,t,e){let i=this.cache,s=t.length,r=Ha(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wd,r[o])}function ux(n){switch(n){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return Z0;case 35674:return j0;case 35675:return K0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return ix;case 5125:return nx;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}var Gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$0(e.type)}},Wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ux(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function nd(n,t){n.seq.push(t),n.map[t.id]=t}function dx(n,t,e){let i=n.name,s=i.length;for(Xl.lastIndex=0;;){let r=Xl.exec(i),o=Xl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nd(e,c===void 0?new Gc(a,n,t):new Wc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new $c(a),nd(e,u)),e=u}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fx=37297,px=0;function mx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var rd=new zt;function gx(n){Zt._getMatrix(rd,Zt.workingColorSpace,n);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case Ba:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+mx(n.getShaderSource(t),o)}else return s}function xx(n,t){let e=gx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yx(n,t){let e;switch(t){case mh:e="Linear";break;case gh:e="Reinhard";break;case xh:e="Cineon";break;case Jr:e="ACESFilmic";break;case yh:e="AgX";break;case vh:e="Neutral";break;case qf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new P;function vx(){Zt.getLuminanceCoefficients(Yo);let n=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function bx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function kr(n){return n!==""}function ad(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ld(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(n){return n.replace(wx,Tx)}var Sx=new Map;function Tx(n,t){let e=Ot[t];if(e===void 0){let i=Sx.get(t);if(i!==void 0)e=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xc(e)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(n){return n.replace(Ex,Ax)}function Ax(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Cx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Na?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ua?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Rx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ks:case Js:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Px(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Js&&(t="ENVMAP_MODE_REFRACTION"),t}function Ix(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ph:t="ENVMAP_BLENDING_MULTIPLY";break;case $f:t="ENVMAP_BLENDING_MIX";break;case Xf:t="ENVMAP_BLENDING_ADD";break}return t}function Lx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Dx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Cx(e),c=Rx(e),h=Px(e),u=Ix(e),d=Lx(e),f=_x(e),p=bx(r),x=s.createProgram(),g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(kr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(g=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Ot.tonemapping_pars_fragment:"",e.toneMapping!==On?yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,xx("linearToOutputTexel",e.outputColorSpace),vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=Xc(o),o=ad(o,e),o=ld(o,e),a=Xc(a),a=ad(a,e),a=ld(a,e),o=cd(o),a=cd(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=M+g+o,y=M+m+a,I=sd(s,s.VERTEX_SHADER,b),E=sd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,I),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(I).trim(),G=s.getShaderInfoLog(E).trim(),Z=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,E);else{let J=od(s,I,"vertex"),V=od(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+J+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||G==="")&&(W=!1);W&&(C.diagnostics={runnable:Z,programLog:k,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:m}})}s.deleteShader(I),s.deleteShader(E),R=new Ys(s,x),w=Mx(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,fx)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=px++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=E,this}var Nx=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yc(t),e.set(t,i)),i}},Yc=class{constructor(t){this.id=Nx++,this.code=t,this.usedTimes=0}};function Ux(n,t,e,i,s,r,o){let a=new Br,l=new qc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,v,C,k,O){let G=k.fog,Z=O.geometry,W=w.isMeshStandardMaterial?k.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),V=J&&J.mapping===Oa?J.image.height:null,Q=p[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let at=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=at!==void 0?at.length:0,Dt=0;Z.morphAttributes.position!==void 0&&(Dt=1),Z.morphAttributes.normal!==void 0&&(Dt=2),Z.morphAttributes.color!==void 0&&(Dt=3);let Jt,$,tt,mt;if(Q){let le=Ki[Q];Jt=le.vertexShader,$=le.fragmentShader}else Jt=w.vertexShader,$=w.fragmentShader,l.update(w),tt=l.getVertexShaderID(w),mt=l.getFragmentShaderID(w);let it=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),At=O.isInstancedMesh===!0,It=O.isBatchedMesh===!0,xe=!!w.map,Wt=!!w.matcap,be=!!J,D=!!w.aoMap,Xe=!!w.lightMap,Ht=!!w.bumpMap,Vt=!!w.normalMap,Et=!!w.displacementMap,ae=!!w.emissiveMap,Tt=!!w.metalnessMap,T=!!w.roughnessMap,_=w.anisotropy>0,z=w.clearcoat>0,q=w.dispersion>0,j=w.iridescence>0,X=w.sheen>0,yt=w.transmission>0,st=_&&!!w.anisotropyMap,lt=z&&!!w.clearcoatMap,Ft=z&&!!w.clearcoatNormalMap,K=z&&!!w.clearcoatRoughnessMap,dt=j&&!!w.iridescenceMap,Ct=j&&!!w.iridescenceThicknessMap,Rt=X&&!!w.sheenColorMap,ft=X&&!!w.sheenRoughnessMap,$t=!!w.specularMap,Lt=!!w.specularColorMap,Qt=!!w.specularIntensityMap,L=yt&&!!w.transmissionMap,nt=yt&&!!w.thicknessMap,H=!!w.gradientMap,Y=!!w.alphaMap,ut=w.alphaTest>0,ct=!!w.alphaHash,Ut=!!w.extensions,Re=On;w.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Re=n.toneMapping);let qe={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:Jt,fragmentShader:$,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:It,batchingColor:It&&O._colorsTexture!==null,instancing:At,instancingColor:At&&O.instanceColor!==null,instancingMorph:At&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:or,alphaToCoverage:!!w.alphaToCoverage,map:xe,matcap:Wt,envMap:be,envMapMode:be&&J.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:Xe,bumpMap:Ht,normalMap:Vt,displacementMap:d&&Et,emissiveMap:ae,normalMapObjectSpace:Vt&&w.normalMapType===Kf,normalMapTangentSpace:Vt&&w.normalMapType===Fa,metalnessMap:Tt,roughnessMap:T,anisotropy:_,anisotropyMap:st,clearcoat:z,clearcoatMap:lt,clearcoatNormalMap:Ft,clearcoatRoughnessMap:K,dispersion:q,iridescence:j,iridescenceMap:dt,iridescenceThicknessMap:Ct,sheen:X,sheenColorMap:Rt,sheenRoughnessMap:ft,specularMap:$t,specularColorMap:Lt,specularIntensityMap:Qt,transmission:yt,transmissionMap:L,thicknessMap:nt,gradientMap:H,opaque:w.transparent===!1&&w.blending===zn&&w.alphaToCoverage===!1,alphaMap:Y,alphaTest:ut,alphaHash:ct,combine:w.combine,mapUv:xe&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:Xe&&x(w.lightMap.channel),bumpMapUv:Ht&&x(w.bumpMap.channel),normalMapUv:Vt&&x(w.normalMap.channel),displacementMapUv:Et&&x(w.displacementMap.channel),emissiveMapUv:ae&&x(w.emissiveMap.channel),metalnessMapUv:Tt&&x(w.metalnessMap.channel),roughnessMapUv:T&&x(w.roughnessMap.channel),anisotropyMapUv:st&&x(w.anisotropyMap.channel),clearcoatMapUv:lt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ft&&x(w.sheenRoughnessMap.channel),specularMapUv:$t&&x(w.specularMap.channel),specularColorMapUv:Lt&&x(w.specularColorMap.channel),specularIntensityMapUv:Qt&&x(w.specularIntensityMap.channel),transmissionMapUv:L&&x(w.transmissionMap.channel),thicknessMapUv:nt&&x(w.thicknessMap.channel),alphaMapUv:Y&&x(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Vt||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(xe||Y),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Dt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:xe&&w.map.isVideoTexture===!0&&Zt.getTransfer(w.map.colorSpace)===oe,decodeVideoTextureEmissive:ae&&w.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(w.emissiveMap.colorSpace)===oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===pi,flipSided:w.side===Je,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||It)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function m(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)v.push(C),v.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(M(v,w),b(v,w),v.push(n.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function M(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function b(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let v=p[w.type],C;if(v){let k=Ki[v];C=xi.clone(k.uniforms)}else C=w.uniforms;return C}function I(w,v){let C;for(let k=0,O=h.length;k<O;k++){let G=h[k];if(G.cacheKey===v){C=G,++C.usedTimes;break}}return C===void 0&&(C=new Dx(n,v,w,r),h.push(C)),C}function E(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:I,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:R}}function kx(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ud(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function dd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||zx),i.length>1&&i.sort(d||ud),s.length>1&&s.sort(d||ud)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ox(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new dd,n.set(i,[o])):s>=r.length?(o=new dd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Fx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new gt};break;case"SpotLight":e={position:new P,direction:new P,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Bx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hx=0;function Vx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gx(n){let t=new Fx,e=Bx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Gt,o=new Gt;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,M=0,b=0,y=0,I=0,E=0,A=0;c.sort(Vx);for(let w=0,v=c.length;w<v;w++){let C=c[w],k=C.color,O=C.intensity,G=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*O,u+=k.g*O,d+=k.b*O;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],O);A++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=C.shadow.matrix,M++}i.directional[f]=W,f++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(k).multiplyScalar(O),W.distance=G,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[x]=W;let J=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,J.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[x]=J.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=Z,y++}x++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(k).multiplyScalar(O),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=W,g++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=Z,i.pointShadowMatrix[p]=C.shadow.matrix,b++}i.point[p]=W,p++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(O),W.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[m]=W,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==f||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==M||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==I||R.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+I-E,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,R.directionalLength=f,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=M,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=I,R.numLightProbes=A,i.version=Hx++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){let b=c[m];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(b.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function fd(n){let t=new Gx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wx(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new fd(n),t.set(s,[a])):r>=o.length?(a=new fd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zc=class extends $i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jc=class extends $i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`;function qx(n,t,e){let i=new Hr,s=new pt,r=new pt,o=new fe,a=new Zc({depthPacking:jf}),l=new jc,c={},h=e.maxTextureSize,u={[Bn]:Je,[Je]:Bn,[pi]:pi},d=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:$x,fragmentShader:Xx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let m=this.type;this.render=function(E,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),v=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Oe),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=m!==xn&&this.type===xn,G=m===xn&&this.type!==xn;for(let Z=0,W=E.length;Z<W;Z++){let J=E[Z],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();if(s.multiply(Q),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||O===!0||G===!0){let xt=this.type!==xn?{minFilter:Qe,magFilter:Qe}:{};V.map!==null&&V.map.dispose(),V.map=new Ne(s.x,s.y,xt),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let at=V.getViewportCount();for(let xt=0;xt<at;xt++){let Dt=V.getViewport(xt);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),k.viewport(o),V.updateMatrices(J,xt),i=V.getFrustum(),y(A,R,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===xn&&M(V,R),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,v,C)};function M(E,A){let R=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ne(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,R,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,R,f,x,null)}function b(E,A,R,w){let v=null,C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=v.uuid,O=A.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let Z=G[O];Z===void 0&&(Z=v.clone(),G[O]=Z,A.addEventListener("dispose",I)),v=Z}if(v.visible=A.visible,v.wireframe=A.wireframe,w===xn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=n.properties.get(v);k.light=R}return v}function y(E,A,R,w,v){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===xn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let O=t.update(E),G=E.material;if(Array.isArray(G)){let Z=O.groups;for(let W=0,J=Z.length;W<J;W++){let V=Z[W],Q=G[V.materialIndex];if(Q&&Q.visible){let at=b(E,Q,w,v);E.onBeforeShadow(n,E,A,R,O,at,V),n.renderBufferDirect(R,null,O,at,E,V),E.onAfterShadow(n,E,A,R,O,at,V)}}}else if(G.visible){let Z=b(E,G,w,v);E.onBeforeShadow(n,E,A,R,O,Z,null),n.renderBufferDirect(R,null,O,Z,E,null),E.onAfterShadow(n,E,A,R,O,Z,null)}}let k=E.children;for(let O=0,G=k.length;O<G;O++)y(k[O],A,R,w,v)}function I(E){E.target.removeEventListener("dispose",I);for(let R in c){let w=c[R],v=E.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var Yx={[Ql]:tc,[ec]:sc,[ic]:rc,[js]:nc,[tc]:Ql,[sc]:ec,[rc]:ic,[nc]:js};function Zx(n,t){function e(){let L=!1,nt=new fe,H=null,Y=new fe(0,0,0,0);return{setMask:function(ut){H!==ut&&!L&&(n.colorMask(ut,ut,ut,ut),H=ut)},setLocked:function(ut){L=ut},setClear:function(ut,ct,Ut,Re,qe){qe===!0&&(ut*=Re,ct*=Re,Ut*=Re),nt.set(ut,ct,Ut,Re),Y.equals(nt)===!1&&(n.clearColor(ut,ct,Ut,Re),Y.copy(nt))},reset:function(){L=!1,H=null,Y.set(-1,0,0,0)}}}function i(){let L=!1,nt=!1,H=null,Y=null,ut=null;return{setReversed:function(ct){if(nt!==ct){let Ut=t.get("EXT_clip_control");nt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let Re=ut;ut=null,this.setClear(Re)}nt=ct},getReversed:function(){return nt},setTest:function(ct){ct?it(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(ct){H!==ct&&!L&&(n.depthMask(ct),H=ct)},setFunc:function(ct){if(nt&&(ct=Yx[ct]),Y!==ct){switch(ct){case Ql:n.depthFunc(n.NEVER);break;case tc:n.depthFunc(n.ALWAYS);break;case ec:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case ic:n.depthFunc(n.EQUAL);break;case nc:n.depthFunc(n.GEQUAL);break;case sc:n.depthFunc(n.GREATER);break;case rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=ct}},setLocked:function(ct){L=ct},setClear:function(ct){ut!==ct&&(nt&&(ct=1-ct),n.clearDepth(ct),ut=ct)},reset:function(){L=!1,H=null,Y=null,ut=null,nt=!1}}}function s(){let L=!1,nt=null,H=null,Y=null,ut=null,ct=null,Ut=null,Re=null,qe=null;return{setTest:function(le){L||(le?it(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(le){nt!==le&&!L&&(n.stencilMask(le),nt=le)},setFunc:function(le,Li,sn){(H!==le||Y!==Li||ut!==sn)&&(n.stencilFunc(le,Li,sn),H=le,Y=Li,ut=sn)},setOp:function(le,Li,sn){(ct!==le||Ut!==Li||Re!==sn)&&(n.stencilOp(le,Li,sn),ct=le,Ut=Li,Re=sn)},setLocked:function(le){L=le},setClear:function(le){qe!==le&&(n.clearStencil(le),qe=le)},reset:function(){L=!1,nt=null,H=null,Y=null,ut=null,ct=null,Ut=null,Re=null,qe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,b=null,y=null,I=null,E=null,A=new gt(0,0,0),R=0,w=!1,v=null,C=null,k=null,O=null,G=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,J=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=J>=2);let Q=null,at={},xt=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),Jt=new fe().fromArray(xt),$=new fe().fromArray(Dt);function tt(L,nt,H,Y){let ut=new Uint8Array(4),ct=n.createTexture();n.bindTexture(L,ct),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<H;Ut++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(nt,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(nt+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return ct}let mt={};mt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(n.DEPTH_TEST),o.setFunc(js),Ht(!1),Vt(xu),it(n.CULL_FACE),D(Oe);function it(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function wt(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function At(L,nt){return u[L]!==nt?(n.bindFramebuffer(L,nt),u[L]=nt,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=nt),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=nt),!0):!1}function It(L,nt){let H=f,Y=!1;if(L){H=d.get(nt),H===void 0&&(H=[],d.set(nt,H));let ut=L.textures;if(H.length!==ut.length||H[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Ut=ut.length;ct<Ut;ct++)H[ct]=n.COLOR_ATTACHMENT0+ct;H.length=ut.length,Y=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,Y=!0);Y&&n.drawBuffers(H)}function xe(L){return p!==L?(n.useProgram(L),p=L,!0):!1}let Wt={[Pi]:n.FUNC_ADD,[If]:n.FUNC_SUBTRACT,[Lf]:n.FUNC_REVERSE_SUBTRACT};Wt[Df]=n.MIN,Wt[Nf]=n.MAX;let be={[sr]:n.ZERO,[Uf]:n.ONE,[kf]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[Bf]:n.SRC_ALPHA_SATURATE,[za]:n.DST_COLOR,[ka]:n.DST_ALPHA,[zf]:n.ONE_MINUS_SRC_COLOR,[Jl]:n.ONE_MINUS_SRC_ALPHA,[Ff]:n.ONE_MINUS_DST_COLOR,[Of]:n.ONE_MINUS_DST_ALPHA,[Hf]:n.CONSTANT_COLOR,[Vf]:n.ONE_MINUS_CONSTANT_COLOR,[Gf]:n.CONSTANT_ALPHA,[Wf]:n.ONE_MINUS_CONSTANT_ALPHA};function D(L,nt,H,Y,ut,ct,Ut,Re,qe,le){if(L===Oe){x===!0&&(wt(n.BLEND),x=!1);return}if(x===!1&&(it(n.BLEND),x=!0),L!==fh){if(L!==g||le!==w){if((m!==Pi||y!==Pi)&&(n.blendEquation(n.FUNC_ADD),m=Pi,y=Pi),le)switch(L){case zn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFunc(n.ONE,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,b=null,I=null,E=null,A.set(0,0,0),R=0,g=L,w=le}return}ut=ut||nt,ct=ct||H,Ut=Ut||Y,(nt!==m||ut!==y)&&(n.blendEquationSeparate(Wt[nt],Wt[ut]),m=nt,y=ut),(H!==M||Y!==b||ct!==I||Ut!==E)&&(n.blendFuncSeparate(be[H],be[Y],be[ct],be[Ut]),M=H,b=Y,I=ct,E=Ut),(Re.equals(A)===!1||qe!==R)&&(n.blendColor(Re.r,Re.g,Re.b,qe),A.copy(Re),R=qe),g=L,w=!1}function Xe(L,nt){L.side===pi?wt(n.CULL_FACE):it(n.CULL_FACE);let H=L.side===Je;nt&&(H=!H),Ht(H),L.blending===zn&&L.transparent===!1?D(Oe):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let Y=L.stencilWrite;a.setTest(Y),Y&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ae(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(L){v!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),v=L)}function Vt(L){L!==Rf?(it(n.CULL_FACE),L!==C&&(L===xu?n.cullFace(n.BACK):L===Pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),C=L}function Et(L){L!==k&&(W&&n.lineWidth(L),k=L)}function ae(L,nt,H){L?(it(n.POLYGON_OFFSET_FILL),(O!==nt||G!==H)&&(n.polygonOffset(nt,H),O=nt,G=H)):wt(n.POLYGON_OFFSET_FILL)}function Tt(L){L?it(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function T(L){L===void 0&&(L=n.TEXTURE0+Z-1),Q!==L&&(n.activeTexture(L),Q=L)}function _(L,nt,H){H===void 0&&(Q===null?H=n.TEXTURE0+Z-1:H=Q);let Y=at[H];Y===void 0&&(Y={type:void 0,texture:void 0},at[H]=Y),(Y.type!==L||Y.texture!==nt)&&(Q!==H&&(n.activeTexture(H),Q=H),n.bindTexture(L,nt||mt[L]),Y.type=L,Y.texture=nt)}function z(){let L=at[Q];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ft(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(L){Jt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Jt.copy(L))}function ft(L){$.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),$.copy(L))}function $t(L,nt){let H=c.get(nt);H===void 0&&(H=new WeakMap,c.set(nt,H));let Y=H.get(L);Y===void 0&&(Y=n.getUniformBlockIndex(nt,L.name),H.set(L,Y))}function Lt(L,nt){let Y=c.get(nt).get(L);l.get(nt)!==Y&&(n.uniformBlockBinding(nt,Y,L.__bindingPointIndex),l.set(nt,Y))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,at={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,b=null,y=null,I=null,E=null,A=new gt(0,0,0),R=0,w=!1,v=null,C=null,k=null,O=null,G=null,Jt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:wt,bindFramebuffer:At,drawBuffers:It,useProgram:xe,setBlending:D,setMaterial:Xe,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Et,setPolygonOffset:ae,setScissorTest:Tt,activeTexture:T,bindTexture:_,unbindTexture:z,compressedTexImage2D:q,compressedTexImage3D:j,texImage2D:dt,texImage3D:Ct,updateUBOMapping:$t,uniformBlockBinding:Lt,texStorage2D:Ft,texStorage3D:K,texSubImage2D:X,texSubImage3D:yt,compressedTexSubImage2D:st,compressedTexSubImage3D:lt,scissor:Rt,viewport:ft,reset:Qt}}function pd(n,t,e,i){let s=jx(i);switch(e){case Id:return n*t;case Dd:return n*t;case Nd:return n*t*2;case rr:return n*t/s.components*s.byteLength;case wh:return n*t/s.components*s.byteLength;case Ud:return n*t*2/s.components*s.byteLength;case Sh:return n*t*2/s.components*s.byteLength;case Ld:return n*t*3/s.components*s.byteLength;case wi:return n*t*4/s.components*s.byteLength;case Th:return n*t*4/s.components*s.byteLength;case ia:case na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:case dc:return Math.max(n,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(n,8)*Math.max(t,8)/2;case fc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case oa:case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kd:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Dc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jx(n){switch(n){case Gi:case Cd:return{byteLength:1,components:1};case Or:case Rd:case $e:return{byteLength:2,components:1};case bh:case Mh:return{byteLength:2,components:4};case ds:case _h:case Qi:return{byteLength:4,components:1};case Pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Kx(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,_){return f?new OffscreenCanvas(T,_):ca("canvas")}function x(T,_,z){let q=1,j=Tt(T);if((j.width>z||j.height>z)&&(q=z/Math.max(j.width,j.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(q*j.width),yt=Math.floor(q*j.height);u===void 0&&(u=p(X,yt));let st=_?p(X,yt):u;return st.width=X,st.height=yt,st.getContext("2d").drawImage(T,0,0,X,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+yt+")."),st}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function g(T){return T.generateMipmaps}function m(T){n.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,_,z,q,j=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=_;if(_===n.RED&&(z===n.FLOAT&&(X=n.R32F),z===n.HALF_FLOAT&&(X=n.R16F),z===n.UNSIGNED_BYTE&&(X=n.R8)),_===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.R8UI),z===n.UNSIGNED_SHORT&&(X=n.R16UI),z===n.UNSIGNED_INT&&(X=n.R32UI),z===n.BYTE&&(X=n.R8I),z===n.SHORT&&(X=n.R16I),z===n.INT&&(X=n.R32I)),_===n.RG&&(z===n.FLOAT&&(X=n.RG32F),z===n.HALF_FLOAT&&(X=n.RG16F),z===n.UNSIGNED_BYTE&&(X=n.RG8)),_===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RG8UI),z===n.UNSIGNED_SHORT&&(X=n.RG16UI),z===n.UNSIGNED_INT&&(X=n.RG32UI),z===n.BYTE&&(X=n.RG8I),z===n.SHORT&&(X=n.RG16I),z===n.INT&&(X=n.RG32I)),_===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGB8UI),z===n.UNSIGNED_SHORT&&(X=n.RGB16UI),z===n.UNSIGNED_INT&&(X=n.RGB32UI),z===n.BYTE&&(X=n.RGB8I),z===n.SHORT&&(X=n.RGB16I),z===n.INT&&(X=n.RGB32I)),_===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),z===n.UNSIGNED_INT&&(X=n.RGBA32UI),z===n.BYTE&&(X=n.RGBA8I),z===n.SHORT&&(X=n.RGBA16I),z===n.INT&&(X=n.RGBA32I)),_===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),_===n.RGBA){let yt=j?Ba:Zt.getTransfer(q);z===n.FLOAT&&(X=n.RGBA32F),z===n.HALF_FLOAT&&(X=n.RGBA16F),z===n.UNSIGNED_BYTE&&(X=yt===oe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(T,_){let z;return T?_===null||_===ds||_===Hn?z=n.DEPTH24_STENCIL8:_===Qi?z=n.DEPTH32F_STENCIL8:_===Or&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ds||_===Hn?z=n.DEPTH_COMPONENT24:_===Qi?z=n.DEPTH_COMPONENT32F:_===Or&&(z=n.DEPTH_COMPONENT16),z}function I(T,_){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Qe&&T.minFilter!==Mi?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){let _=T.target;_.removeEventListener("dispose",E),R(_),_.isVideoTexture&&h.delete(_)}function A(T){let _=T.target;_.removeEventListener("dispose",A),v(_)}function R(T){let _=i.get(T);if(_.__webglInit===void 0)return;let z=T.source,q=d.get(z);if(q){let j=q[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(T),Object.keys(q).length===0&&d.delete(z)}i.remove(T)}function w(T){let _=i.get(T);n.deleteTexture(_.__webglTexture);let z=T.source,q=d.get(z);delete q[_.__cacheKey],o.memory.textures--}function v(T){let _=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let j=0;j<_.__webglFramebuffer[q].length;j++)n.deleteFramebuffer(_.__webglFramebuffer[q][j]);else n.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)n.deleteFramebuffer(_.__webglFramebuffer[q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=T.textures;for(let q=0,j=z.length;q<j;q++){let X=i.get(z[q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(z[q])}i.remove(T)}let C=0;function k(){C=0}function O(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function G(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Z(T,_){let z=i.get(T);if(T.isVideoTexture&&Et(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(z,T,_);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+_)}function W(T,_){let z=i.get(T);if(T.version>0&&z.__version!==T.version){$(z,T,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+_)}function J(T,_){let z=i.get(T);if(T.version>0&&z.__version!==T.version){$(z,T,_);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+_)}function V(T,_){let z=i.get(T);if(T.version>0&&z.__version!==T.version){tt(z,T,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+_)}let Q={[Vi]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[lc]:n.MIRRORED_REPEAT},at={[Qe]:n.NEAREST,[Yf]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[Mi]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[_n]:n.LINEAR_MIPMAP_LINEAR},xt={[Jf]:n.NEVER,[sp]:n.ALWAYS,[Qf]:n.LESS,[zd]:n.LEQUAL,[tp]:n.EQUAL,[np]:n.GEQUAL,[ep]:n.GREATER,[ip]:n.NOTEQUAL};function Dt(T,_){if(_.type===Qi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Mi||_.magFilter===xl||_.magFilter===Co||_.magFilter===_n||_.minFilter===Mi||_.minFilter===xl||_.minFilter===Co||_.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Q[_.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Q[_.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Q[_.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,at[_.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,at[_.minFilter]),_.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,xt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Qe||_.minFilter!==Co&&_.minFilter!==_n||_.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Jt(T,_){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));let q=_.source,j=d.get(q);j===void 0&&(j={},d.set(q,j));let X=G(_);if(X!==T.__cacheKey){j[X]===void 0&&(j[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[X].usedTimes++;let yt=j[T.__cacheKey];yt!==void 0&&(j[T.__cacheKey].usedTimes--,yt.usedTimes===0&&w(_)),T.__cacheKey=X,T.__webglTexture=j[X].texture}return z}function $(T,_,z){let q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=n.TEXTURE_3D);let j=Jt(T,_),X=_.source;e.bindTexture(q,T.__webglTexture,n.TEXTURE0+z);let yt=i.get(X);if(X.version!==yt.__version||j===!0){e.activeTexture(n.TEXTURE0+z);let st=Zt.getPrimaries(Zt.workingColorSpace),lt=_.colorSpace===Un?null:Zt.getPrimaries(_.colorSpace),Ft=_.colorSpace===Un||st===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let K=x(_.image,!1,s.maxTextureSize);K=ae(_,K);let dt=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type),Rt=b(_.internalFormat,dt,Ct,_.colorSpace,_.isVideoTexture);Dt(q,_);let ft,$t=_.mipmaps,Lt=_.isVideoTexture!==!0,Qt=yt.__version===void 0||j===!0,L=X.dataReady,nt=I(_,K);if(_.isDepthTexture)Rt=y(_.format===Vn,_.type),Qt&&(Lt?e.texStorage2D(n.TEXTURE_2D,1,Rt,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,Rt,K.width,K.height,0,dt,Ct,null));else if(_.isDataTexture)if($t.length>0){Lt&&Qt&&e.texStorage2D(n.TEXTURE_2D,nt,Rt,$t[0].width,$t[0].height);for(let H=0,Y=$t.length;H<Y;H++)ft=$t[H],Lt?L&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,ft.width,ft.height,dt,Ct,ft.data):e.texImage2D(n.TEXTURE_2D,H,Rt,ft.width,ft.height,0,dt,Ct,ft.data);_.generateMipmaps=!1}else Lt?(Qt&&e.texStorage2D(n.TEXTURE_2D,nt,Rt,K.width,K.height),L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,K.width,K.height,dt,Ct,K.data)):e.texImage2D(n.TEXTURE_2D,0,Rt,K.width,K.height,0,dt,Ct,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Lt&&Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Rt,$t[0].width,$t[0].height,K.depth);for(let H=0,Y=$t.length;H<Y;H++)if(ft=$t[H],_.format!==wi)if(dt!==null)if(Lt){if(L)if(_.layerUpdates.size>0){let ut=pd(ft.width,ft.height,_.format,_.type);for(let ct of _.layerUpdates){let Ut=ft.data.subarray(ct*ut/ft.data.BYTES_PER_ELEMENT,(ct+1)*ut/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,ct,ft.width,ft.height,1,dt,Ut)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,ft.width,ft.height,K.depth,dt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,H,Rt,ft.width,ft.height,K.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?L&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,ft.width,ft.height,K.depth,dt,Ct,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,H,Rt,ft.width,ft.height,K.depth,0,dt,Ct,ft.data)}else{Lt&&Qt&&e.texStorage2D(n.TEXTURE_2D,nt,Rt,$t[0].width,$t[0].height);for(let H=0,Y=$t.length;H<Y;H++)ft=$t[H],_.format!==wi?dt!==null?Lt?L&&e.compressedTexSubImage2D(n.TEXTURE_2D,H,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,H,Rt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?L&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,ft.width,ft.height,dt,Ct,ft.data):e.texImage2D(n.TEXTURE_2D,H,Rt,ft.width,ft.height,0,dt,Ct,ft.data)}else if(_.isDataArrayTexture)if(Lt){if(Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Rt,K.width,K.height,K.depth),L)if(_.layerUpdates.size>0){let H=pd(K.width,K.height,_.format,_.type);for(let Y of _.layerUpdates){let ut=K.data.subarray(Y*H/K.data.BYTES_PER_ELEMENT,(Y+1)*H/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,K.width,K.height,1,dt,Ct,ut)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,Ct,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Rt,K.width,K.height,K.depth,0,dt,Ct,K.data);else if(_.isData3DTexture)Lt?(Qt&&e.texStorage3D(n.TEXTURE_3D,nt,Rt,K.width,K.height,K.depth),L&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,Ct,K.data)):e.texImage3D(n.TEXTURE_3D,0,Rt,K.width,K.height,K.depth,0,dt,Ct,K.data);else if(_.isFramebufferTexture){if(Qt)if(Lt)e.texStorage2D(n.TEXTURE_2D,nt,Rt,K.width,K.height);else{let H=K.width,Y=K.height;for(let ut=0;ut<nt;ut++)e.texImage2D(n.TEXTURE_2D,ut,Rt,H,Y,0,dt,Ct,null),H>>=1,Y>>=1}}else if($t.length>0){if(Lt&&Qt){let H=Tt($t[0]);e.texStorage2D(n.TEXTURE_2D,nt,Rt,H.width,H.height)}for(let H=0,Y=$t.length;H<Y;H++)ft=$t[H],Lt?L&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,dt,Ct,ft):e.texImage2D(n.TEXTURE_2D,H,Rt,dt,Ct,ft);_.generateMipmaps=!1}else if(Lt){if(Qt){let H=Tt(K);e.texStorage2D(n.TEXTURE_2D,nt,Rt,H.width,H.height)}L&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ct,K)}else e.texImage2D(n.TEXTURE_2D,0,Rt,dt,Ct,K);g(_)&&m(q),yt.__version=X.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function tt(T,_,z){if(_.image.length!==6)return;let q=Jt(T,_),j=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);let X=i.get(j);if(j.version!==X.__version||q===!0){e.activeTexture(n.TEXTURE0+z);let yt=Zt.getPrimaries(Zt.workingColorSpace),st=_.colorSpace===Un?null:Zt.getPrimaries(_.colorSpace),lt=_.colorSpace===Un||yt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Ft=_.isCompressedTexture||_.image[0].isCompressedTexture,K=_.image[0]&&_.image[0].isDataTexture,dt=[];for(let Y=0;Y<6;Y++)!Ft&&!K?dt[Y]=x(_.image[Y],!0,s.maxCubemapSize):dt[Y]=K?_.image[Y].image:_.image[Y],dt[Y]=ae(_,dt[Y]);let Ct=dt[0],Rt=r.convert(_.format,_.colorSpace),ft=r.convert(_.type),$t=b(_.internalFormat,Rt,ft,_.colorSpace),Lt=_.isVideoTexture!==!0,Qt=X.__version===void 0||q===!0,L=j.dataReady,nt=I(_,Ct);Dt(n.TEXTURE_CUBE_MAP,_);let H;if(Ft){Lt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,nt,$t,Ct.width,Ct.height);for(let Y=0;Y<6;Y++){H=dt[Y].mipmaps;for(let ut=0;ut<H.length;ut++){let ct=H[ut];_.format!==wi?Rt!==null?Lt?L&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,ct.width,ct.height,Rt,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,$t,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,0,0,ct.width,ct.height,Rt,ft,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut,$t,ct.width,ct.height,0,Rt,ft,ct.data)}}}else{if(H=_.mipmaps,Lt&&Qt){H.length>0&&nt++;let Y=Tt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,nt,$t,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(K){Lt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,dt[Y].width,dt[Y].height,Rt,ft,dt[Y].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,$t,dt[Y].width,dt[Y].height,0,Rt,ft,dt[Y].data);for(let ut=0;ut<H.length;ut++){let Ut=H[ut].image[Y].image;Lt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,Ut.width,Ut.height,Rt,ft,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,$t,Ut.width,Ut.height,0,Rt,ft,Ut.data)}}else{Lt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Rt,ft,dt[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,$t,Rt,ft,dt[Y]);for(let ut=0;ut<H.length;ut++){let ct=H[ut];Lt?L&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,0,0,Rt,ft,ct.image[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ut+1,$t,Rt,ft,ct.image[Y])}}}g(_)&&m(n.TEXTURE_CUBE_MAP),X.__version=j.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function mt(T,_,z,q,j,X){let yt=r.convert(z.format,z.colorSpace),st=r.convert(z.type),lt=b(z.internalFormat,yt,st,z.colorSpace),Ft=i.get(_),K=i.get(z);if(K.__renderTarget=_,!Ft.__hasExternalTextures){let dt=Math.max(1,_.width>>X),Ct=Math.max(1,_.height>>X);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,X,lt,dt,Ct,_.depth,0,yt,st,null):e.texImage2D(j,X,lt,dt,Ct,0,yt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),Vt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,j,K.__webglTexture,0,Ht(_)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,j,K.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(T,_,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),_.depthBuffer){let q=_.depthTexture,j=q&&q.isDepthTexture?q.type:null,X=y(_.stencilBuffer,j),yt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=Ht(_);Vt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,X,_.width,_.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,X,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,X,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,T)}else{let q=_.textures;for(let j=0;j<q.length;j++){let X=q[j],yt=r.convert(X.format,X.colorSpace),st=r.convert(X.type),lt=b(X.internalFormat,yt,st,X.colorSpace),Ft=Ht(_);z&&Vt(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,lt,_.width,_.height):Vt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,lt,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,lt,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let j=q.__webglTexture,X=Ht(_);if(_.depthTexture.format===Xs)Vt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(_.depthTexture.format===Vn)Vt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function At(T){let _=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",j)};q.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=q}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");wt(_.__webglFramebuffer,T)}else if(z){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=n.createRenderbuffer(),it(_.__webglDepthbuffer[q],T,!1);else{let j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,X)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),it(_.__webglDepthbuffer,T,!1);else{let q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(T,_,z){let q=i.get(T);_!==void 0&&mt(q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&At(T)}function xe(T){let _=T.texture,z=i.get(T),q=i.get(_);T.addEventListener("dispose",A);let j=T.textures,X=T.isWebGLCubeRenderTarget===!0,yt=j.length>1;if(yt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=_.version,o.memory.textures++),X){z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[st]=[];for(let lt=0;lt<_.mipmaps.length;lt++)z.__webglFramebuffer[st][lt]=n.createFramebuffer()}else z.__webglFramebuffer[st]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let st=0;st<_.mipmaps.length;st++)z.__webglFramebuffer[st]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(yt)for(let st=0,lt=j.length;st<lt;st++){let Ft=i.get(j[st]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Vt(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let st=0;st<j.length;st++){let lt=j[st];z.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[st]);let Ft=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),dt=b(lt.internalFormat,Ft,K,lt.colorSpace,T.isXRRenderTarget===!0),Ct=Ht(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,dt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,z.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),it(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,_);for(let st=0;st<6;st++)if(_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)mt(z.__webglFramebuffer[st][lt],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,lt);else mt(z.__webglFramebuffer[st],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(_)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let st=0,lt=j.length;st<lt;st++){let Ft=j[st],K=i.get(Ft);e.bindTexture(n.TEXTURE_2D,K.__webglTexture),Dt(n.TEXTURE_2D,Ft),mt(z.__webglFramebuffer,T,Ft,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,0),g(Ft)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(st=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,q.__webglTexture),Dt(st,_),_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)mt(z.__webglFramebuffer[lt],T,_,n.COLOR_ATTACHMENT0,st,lt);else mt(z.__webglFramebuffer,T,_,n.COLOR_ATTACHMENT0,st,0);g(_)&&m(st),e.unbindTexture()}T.depthBuffer&&At(T)}function Wt(T){let _=T.textures;for(let z=0,q=_.length;z<q;z++){let j=_[z];if(g(j)){let X=M(T),yt=i.get(j).__webglTexture;e.bindTexture(X,yt),m(X),e.unbindTexture()}}}let be=[],D=[];function Xe(T){if(T.samples>0){if(Vt(T)===!1){let _=T.textures,z=T.width,q=T.height,j=n.COLOR_BUFFER_BIT,X=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(T),st=_.length>1;if(st)for(let lt=0;lt<_.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let lt=0;lt<_.length;lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[lt]);let Ft=i.get(_[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,z,q,0,0,z,q,j,n.NEAREST),l===!0&&(be.length=0,D.length=0,be.push(n.COLOR_ATTACHMENT0+lt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(be.push(X),D.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let lt=0;lt<_.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[lt]);let Ft=i.get(_[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Ht(T){return Math.min(s.maxSamples,T.samples)}function Vt(T){let _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Et(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function ae(T,_){let z=T.colorSpace,q=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==or&&z!==Un&&(Zt.getTransfer(z)===oe?(q!==wi||j!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function Tt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=It,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Vt}function Jx(n,t){function e(i,s=Un){let r,o=Zt.getTransfer(s);if(i===Gi)return n.UNSIGNED_BYTE;if(i===bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cd)return n.BYTE;if(i===Rd)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===_h)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===$e)return n.HALF_FLOAT;if(i===Id)return n.ALPHA;if(i===Ld)return n.RGB;if(i===wi)return n.RGBA;if(i===Dd)return n.LUMINANCE;if(i===Nd)return n.LUMINANCE_ALPHA;if(i===Xs)return n.DEPTH_COMPONENT;if(i===Vn)return n.DEPTH_STENCIL;if(i===rr)return n.RED;if(i===wh)return n.RED_INTEGER;if(i===Ud)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===Th)return n.RGBA_INTEGER;if(i===ia||i===na||i===sa||i===ra)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===hc||i===uc||i===dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fc||i===pc)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===xc||i===yc||i===vc||i===_c||i===bc||i===Mc||i===wc||i===Sc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oa||i===Pc||i===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===oa)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kd||i===Lc||i===Dc||i===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Kc=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Si=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new mi,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pe({vertexShader:ty,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends Gn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=new Jc,g=e.getContextAttributes(),m=null,M=null,b=[],y=[],I=new pt,E=null,A=new We;A.viewport=new fe;let R=new We;R.viewport=new fe;let w=[A,R],v=new Kc,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=b[$];return tt===void 0&&(tt=new zr,b[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=b[$];return tt===void 0&&(tt=new zr,b[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=b[$];return tt===void 0&&(tt=new zr,b[$]=tt),tt.getHandSpace()};function O($){let tt=y.indexOf($.inputSource);if(tt===-1)return;let mt=b[tt];mt!==void 0&&(mt.update($.inputSource,$.frame,c||o),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<b.length;$++){let tt=y[$];tt!==null&&(y[$]=null,b[$].disconnect(tt))}C=null,k=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,M=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ne(f.framebufferWidth,f.framebufferHeight,{format:wi,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,mt=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?Vn:Xs,mt=g.stencil?Hn:ds);let wt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ne(d.textureWidth,d.textureHeight,{format:wi,type:Gi,depthTexture:new er(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z($){for(let tt=0;tt<$.removed.length;tt++){let mt=$.removed[tt],it=y.indexOf(mt);it>=0&&(y[it]=null,b[it].disconnect(mt))}for(let tt=0;tt<$.added.length;tt++){let mt=$.added[tt],it=y.indexOf(mt);if(it===-1){for(let At=0;At<b.length;At++)if(At>=y.length){y.push(mt),it=At;break}else if(y[At]===null){y[At]=mt,it=At;break}if(it===-1)break}let wt=b[it];wt&&wt.connect(mt)}}let W=new P,J=new P;function V($,tt,mt){W.setFromMatrixPosition(tt.matrixWorld),J.setFromMatrixPosition(mt.matrixWorld);let it=W.distanceTo(J),wt=tt.projectionMatrix.elements,At=mt.projectionMatrix.elements,It=wt[14]/(wt[10]-1),xe=wt[14]/(wt[10]+1),Wt=(wt[9]+1)/wt[5],be=(wt[9]-1)/wt[5],D=(wt[8]-1)/wt[0],Xe=(At[8]+1)/At[0],Ht=It*D,Vt=It*Xe,Et=it/(-D+Xe),ae=Et*-D;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ae),$.translateZ(Et),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),wt[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Tt=It+Et,T=xe+Et,_=Ht-ae,z=Vt+(it-ae),q=Wt*xe/T*Tt,j=be*xe/T*Tt;$.projectionMatrix.makePerspective(_,z,q,j,Tt,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Q($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,mt=$.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),v.near=R.near=A.near=tt,v.far=R.far=A.far=mt,(C!==v.near||k!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,k=v.far),A.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,v.layers.mask=A.layers.mask|R.layers.mask;let it=$.parent,wt=v.cameras;Q(v,it);for(let At=0;At<wt.length;At++)Q(wt[At],it);wt.length===2?V(v,A,R):v.projectionMatrix.copy(A.projectionMatrix),at($,v,it)};function at($,tt,mt){mt===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let xt=null;function Dt($,tt){if(h=tt.getViewerPose(c||o),p=tt,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let it=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,it=!0);for(let At=0;At<mt.length;At++){let It=mt[At],xe=null;if(f!==null)xe=f.getViewport(It);else{let be=u.getViewSubImage(d,It);xe=be.viewport,At===0&&(t.setRenderTargetTextures(M,be.colorTexture,d.ignoreDepthValues?void 0:be.depthStencilTexture),t.setRenderTarget(M))}let Wt=w[At];Wt===void 0&&(Wt=new We,Wt.layers.enable(At),Wt.viewport=new fe,w[At]=Wt),Wt.matrix.fromArray(It.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(It.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(xe.x,xe.y,xe.width,xe.height),At===0&&(v.matrix.copy(Wt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),it===!0&&v.cameras.push(Wt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let At=u.getDepthInformation(mt[0]);At&&At.isValid&&At.texture&&x.init(t,At,s.renderState)}}for(let mt=0;mt<b.length;mt++){let it=y[mt],wt=b[mt];it!==null&&wt!==void 0&&wt.update(it,tt,c||o)}xt&&xt($,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),p=null}let Jt=new Vd;Jt.setAnimationLoop(Dt),this.setAnimationLoop=function($){xt=$},this.dispose=function(){}}},ls=new ti,iy=new Gt;function ny(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Hd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),b=M.envMap,y=M.envMapRotation;b&&(g.envMap.value=b,ls.copy(y),ls.x*=-1,ls.y*=-1,ls.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),g.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(ls)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let y=b.program;i.uniformBlockBinding(M,y)}function c(M,b){let y=s[M.id];y===void 0&&(p(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",g));let I=b.program;i.updateUBOMapping(M,I);let E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let b=u();M.__bindingPointIndex=b;let y=n.createBuffer(),I=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],y=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,A=y.length;E<A;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,v=R.length;w<v;w++){let C=R[w];if(f(C,E,w,I)===!0){let k=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],G=0;for(let Z=0;Z<O.length;Z++){let W=O[Z],J=x(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,k+G,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,G),G+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,b,y,I){let E=M.value,A=b+"_"+y;if(I[A]===void 0)return typeof E=="number"||typeof E=="boolean"?I[A]=E:I[A]=E.clone(),!0;{let R=I[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return I[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function p(M){let b=M.uniforms,y=0,I=16;for(let A=0,R=b.length;A<R;A++){let w=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,C=w.length;v<C;v++){let k=w[v],O=Array.isArray(k.value)?k.value:[k.value];for(let G=0,Z=O.length;G<Z;G++){let W=O[G],J=x(W),V=y%I,Q=V%J.boundary,at=V+Q;y+=Q,at!==0&&I-at<J.storage&&(y+=I-at),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=J.storage}}}let E=y%I;return E>0&&(y+=I-E),M.__size=y,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function g(M){let b=M.target;b.removeEventListener("dispose",g);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var xa=class{constructor(t={}){let{canvas:e=op(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fi,this.toneMapping=On,this.toneMappingExposure=1;let y=this,I=!1,E=0,A=0,R=null,w=-1,v=null,C=new fe,k=new fe,O=null,G=new gt(0),Z=0,W=e.width,J=e.height,V=1,Q=null,at=null,xt=new fe(0,0,W,J),Dt=new fe(0,0,W,J),Jt=!1,$=new Hr,tt=!1,mt=!1,it=new Gt,wt=new Gt,At=new P,It=new fe,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function be(){return R===null?V:1}let D=i;function Xe(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ct,!1),D===null){let N="webgl2";if(D=Xe(N,S),D===null)throw Xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ht,Vt,Et,ae,Tt,T,_,z,q,j,X,yt,st,lt,Ft,K,dt,Ct,Rt,ft,$t,Lt,Qt,L;function nt(){Ht=new _0(D),Ht.init(),Lt=new Jx(D,Ht),Vt=new p0(D,Ht,t,Lt),Et=new Zx(D,Ht),Vt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),ae=new w0(D),Tt=new kx,T=new Kx(D,Ht,Et,Tt,Vt,Lt,ae),_=new g0(y),z=new v0(y),q=new Pp(D),Qt=new d0(D,q),j=new b0(D,q,ae,Qt),X=new T0(D,j,q,ae),Rt=new S0(D,Vt,T),K=new m0(Tt),yt=new Ux(y,_,z,Ht,Vt,Qt,K),st=new ny(y,Tt),lt=new Ox,Ft=new Wx(Ht),Ct=new u0(y,_,z,Et,X,f,l),dt=new qx(y,X,Vt),L=new sy(D,ae,Vt,Et),ft=new f0(D,Ht,ae),$t=new M0(D,Ht,ae),ae.programs=yt.programs,y.capabilities=Vt,y.extensions=Ht,y.properties=Tt,y.renderLists=lt,y.shadowMap=dt,y.state=Et,y.info=ae}nt();let H=new Qc(y,D);this.xr=H,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=Ht.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ht.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(W,J,!1))},this.getSize=function(S){return S.set(W,J)},this.setSize=function(S,N,F=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,J=N,e.width=Math.floor(S*V),e.height=Math.floor(N*V),F===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(W*V,J*V).floor()},this.setDrawingBufferSize=function(S,N,F){W=S,J=N,V=F,e.width=Math.floor(S*F),e.height=Math.floor(N*F),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(xt)},this.setViewport=function(S,N,F,B){S.isVector4?xt.set(S.x,S.y,S.z,S.w):xt.set(S,N,F,B),Et.viewport(C.copy(xt).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Dt)},this.setScissor=function(S,N,F,B){S.isVector4?Dt.set(S.x,S.y,S.z,S.w):Dt.set(S,N,F,B),Et.scissor(k.copy(Dt).multiplyScalar(V).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(S){Et.setScissorTest(Jt=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){at=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(S=!0,N=!0,F=!0){let B=0;if(S){let U=!1;if(R!==null){let et=R.texture.format;U=et===Th||et===Sh||et===wh}if(U){let et=R.texture.type,ht=et===Gi||et===ds||et===Or||et===Hn||et===bh||et===Mh,_t=Ct.getClearColor(),bt=Ct.getClearAlpha(),Nt=_t.r,kt=_t.g,Mt=_t.b;ht?(p[0]=Nt,p[1]=kt,p[2]=Mt,p[3]=bt,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Nt,x[1]=kt,x[2]=Mt,x[3]=bt,D.clearBufferiv(D.COLOR,0,x))}else B|=D.COLOR_BUFFER_BIT}N&&(B|=D.DEPTH_BUFFER_BIT),F&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),lt.dispose(),Ft.dispose(),Tt.dispose(),_.dispose(),z.dispose(),X.dispose(),Qt.dispose(),L.dispose(),yt.dispose(),H.dispose(),H.removeEventListener("sessionstart",kh),H.removeEventListener("sessionend",zh),jn.stop()};function Y(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=ae.autoReset,N=dt.enabled,F=dt.autoUpdate,B=dt.needsUpdate,U=dt.type;nt(),ae.autoReset=S,dt.enabled=N,dt.autoUpdate=F,dt.needsUpdate=B,dt.type=U}function ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ut(S){let N=S.target;N.removeEventListener("dispose",Ut),Re(N)}function Re(S){qe(S),Tt.remove(S)}function qe(S){let N=Tt.get(S).programs;N!==void 0&&(N.forEach(function(F){yt.releaseProgram(F)}),S.isShaderMaterial&&yt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,F,B,U,et){N===null&&(N=xe);let ht=U.isMesh&&U.matrixWorld.determinant()<0,_t=ff(S,N,F,B,U);Et.setMaterial(B,ht);let bt=F.index,Nt=1;if(B.wireframe===!0){if(bt=j.getWireframeAttribute(F),bt===void 0)return;Nt=2}let kt=F.drawRange,Mt=F.attributes.position,te=kt.start*Nt,ye=(kt.start+kt.count)*Nt;et!==null&&(te=Math.max(te,et.start*Nt),ye=Math.min(ye,(et.start+et.count)*Nt)),bt!==null?(te=Math.max(te,0),ye=Math.min(ye,bt.count)):Mt!=null&&(te=Math.max(te,0),ye=Math.min(ye,Mt.count));let Me=ye-te;if(Me<0||Me===1/0)return;Qt.setup(U,B,_t,F,bt);let hi,se=ft;if(bt!==null&&(hi=q.get(bt),se=$t,se.setIndex(hi)),U.isMesh)B.wireframe===!0?(Et.setLineWidth(B.wireframeLinewidth*be()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(U.isLine){let St=B.linewidth;St===void 0&&(St=1),Et.setLineWidth(St*be()),U.isLineSegments?se.setMode(D.LINES):U.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else U.isPoints?se.setMode(D.POINTS):U.isSprite&&se.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)se.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))se.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let St=U._multiDrawStarts,rn=U._multiDrawCounts,re=U._multiDrawCount,Di=bt?q.get(bt).bytesPerElement:1,ms=Tt.get(B).currentProgram.getUniforms();for(let yi=0;yi<re;yi++)ms.setValue(D,"_gl_DrawID",yi),se.render(St[yi]/Di,rn[yi])}else if(U.isInstancedMesh)se.renderInstances(te,Me,U.count);else if(F.isInstancedBufferGeometry){let St=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,rn=Math.min(F.instanceCount,St);se.renderInstances(te,Me,rn)}else se.render(te,Me)};function le(S,N,F){S.transparent===!0&&S.side===pi&&S.forceSinglePass===!1?(S.side=Je,S.needsUpdate=!0,uo(S,N,F),S.side=Bn,S.needsUpdate=!0,uo(S,N,F),S.side=pi):uo(S,N,F)}this.compile=function(S,N,F=null){F===null&&(F=S),m=Ft.get(F),m.init(N),b.push(m),F.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),S!==F&&S.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();let B=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let et=U.material;if(et)if(Array.isArray(et))for(let ht=0;ht<et.length;ht++){let _t=et[ht];le(_t,F,U),B.add(_t)}else le(et,F,U),B.add(et)}),b.pop(),m=null,B},this.compileAsync=function(S,N,F=null){let B=this.compile(S,N,F);return new Promise(U=>{function et(){if(B.forEach(function(ht){Tt.get(ht).currentProgram.isReady()&&B.delete(ht)}),B.size===0){U(S);return}setTimeout(et,10)}Ht.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Li=null;function sn(S){Li&&Li(S)}function kh(){jn.stop()}function zh(){jn.start()}let jn=new Vd;jn.setAnimationLoop(sn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(S){Li=S,H.setAnimationLoop(S),S===null?jn.stop():jn.start()},H.addEventListener("sessionstart",kh),H.addEventListener("sessionend",zh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(N),N=H.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,N,R),m=Ft.get(S,b.length),m.init(N),b.push(m),wt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(wt),mt=this.localClippingEnabled,tt=K.init(this.clippingPlanes,mt),g=lt.get(S,M.length),g.init(),M.push(g),H.enabled===!0&&H.isPresenting===!0){let et=y.xr.getDepthSensingMesh();et!==null&&el(et,N,-1/0,y.sortObjects)}el(S,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,at),Wt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Wt&&Ct.addToRenderList(g,S),this.info.render.frame++,tt===!0&&K.beginShadows();let F=m.state.shadowsArray;dt.render(F,S,N),tt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=g.opaque,U=g.transmissive;if(m.setupLights(),N.isArrayCamera){let et=N.cameras;if(U.length>0)for(let ht=0,_t=et.length;ht<_t;ht++){let bt=et[ht];Fh(B,U,S,bt)}Wt&&Ct.render(S);for(let ht=0,_t=et.length;ht<_t;ht++){let bt=et[ht];Oh(g,S,bt,bt.viewport)}}else U.length>0&&Fh(B,U,S,N),Wt&&Ct.render(S),Oh(g,S,N);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(y,S,N),Qt.resetDefaultState(),w=-1,v=null,b.pop(),b.length>0?(m=b[b.length-1],tt===!0&&K.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function el(S,N,F,B){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)F=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){B&&It.setFromMatrixPosition(S.matrixWorld).applyMatrix4(wt);let ht=X.update(S),_t=S.material;_t.visible&&g.push(S,ht,_t,F,It.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){let ht=X.update(S),_t=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),It.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),It.copy(ht.boundingSphere.center)),It.applyMatrix4(S.matrixWorld).applyMatrix4(wt)),Array.isArray(_t)){let bt=ht.groups;for(let Nt=0,kt=bt.length;Nt<kt;Nt++){let Mt=bt[Nt],te=_t[Mt.materialIndex];te&&te.visible&&g.push(S,ht,te,F,It.z,Mt)}}else _t.visible&&g.push(S,ht,_t,F,It.z,null)}}let et=S.children;for(let ht=0,_t=et.length;ht<_t;ht++)el(et[ht],N,F,B)}function Oh(S,N,F,B){let U=S.opaque,et=S.transmissive,ht=S.transparent;m.setupLightsView(F),tt===!0&&K.setGlobalState(y.clippingPlanes,F),B&&Et.viewport(C.copy(B)),U.length>0&&ho(U,N,F),et.length>0&&ho(et,N,F),ht.length>0&&ho(ht,N,F),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Fh(S,N,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[B.id]===void 0&&(m.state.transmissionRenderTarget[B.id]=new Ne(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?$e:Gi,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let et=m.state.transmissionRenderTarget[B.id],ht=B.viewport||C;et.setSize(ht.z,ht.w);let _t=y.getRenderTarget();y.setRenderTarget(et),y.getClearColor(G),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),Wt&&Ct.render(F);let bt=y.toneMapping;y.toneMapping=On;let Nt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),m.setupLightsView(B),tt===!0&&K.setGlobalState(y.clippingPlanes,B),ho(S,F,B),T.updateMultisampleRenderTarget(et),T.updateRenderTargetMipmap(et),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Mt=0,te=N.length;Mt<te;Mt++){let ye=N[Mt],Me=ye.object,hi=ye.geometry,se=ye.material,St=ye.group;if(se.side===pi&&Me.layers.test(B.layers)){let rn=se.side;se.side=Je,se.needsUpdate=!0,Bh(Me,F,B,hi,se,St),se.side=rn,se.needsUpdate=!0,kt=!0}}kt===!0&&(T.updateMultisampleRenderTarget(et),T.updateRenderTargetMipmap(et))}y.setRenderTarget(_t),y.setClearColor(G,Z),Nt!==void 0&&(B.viewport=Nt),y.toneMapping=bt}function ho(S,N,F){let B=N.isScene===!0?N.overrideMaterial:null;for(let U=0,et=S.length;U<et;U++){let ht=S[U],_t=ht.object,bt=ht.geometry,Nt=B===null?ht.material:B,kt=ht.group;_t.layers.test(F.layers)&&Bh(_t,N,F,bt,Nt,kt)}}function Bh(S,N,F,B,U,et){S.onBeforeRender(y,N,F,B,U,et),S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(y,N,F,B,S,et),U.transparent===!0&&U.side===pi&&U.forceSinglePass===!1?(U.side=Je,U.needsUpdate=!0,y.renderBufferDirect(F,N,B,U,S,et),U.side=Bn,U.needsUpdate=!0,y.renderBufferDirect(F,N,B,U,S,et),U.side=pi):y.renderBufferDirect(F,N,B,U,S,et),S.onAfterRender(y,N,F,B,U,et)}function uo(S,N,F){N.isScene!==!0&&(N=xe);let B=Tt.get(S),U=m.state.lights,et=m.state.shadowsArray,ht=U.state.version,_t=yt.getParameters(S,U.state,et,N,F),bt=yt.getProgramCacheKey(_t),Nt=B.programs;B.environment=S.isMeshStandardMaterial?N.environment:null,B.fog=N.fog,B.envMap=(S.isMeshStandardMaterial?z:_).get(S.envMap||B.environment),B.envMapRotation=B.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",Ut),Nt=new Map,B.programs=Nt);let kt=Nt.get(bt);if(kt!==void 0){if(B.currentProgram===kt&&B.lightsStateVersion===ht)return Vh(S,_t),kt}else _t.uniforms=yt.getUniforms(S),S.onBeforeCompile(_t,y),kt=yt.acquireProgram(_t,bt),Nt.set(bt,kt),B.uniforms=_t.uniforms;let Mt=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Mt.clippingPlanes=K.uniform),Vh(S,_t),B.needsLights=mf(S),B.lightsStateVersion=ht,B.needsLights&&(Mt.ambientLightColor.value=U.state.ambient,Mt.lightProbe.value=U.state.probe,Mt.directionalLights.value=U.state.directional,Mt.directionalLightShadows.value=U.state.directionalShadow,Mt.spotLights.value=U.state.spot,Mt.spotLightShadows.value=U.state.spotShadow,Mt.rectAreaLights.value=U.state.rectArea,Mt.ltc_1.value=U.state.rectAreaLTC1,Mt.ltc_2.value=U.state.rectAreaLTC2,Mt.pointLights.value=U.state.point,Mt.pointLightShadows.value=U.state.pointShadow,Mt.hemisphereLights.value=U.state.hemi,Mt.directionalShadowMap.value=U.state.directionalShadowMap,Mt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Mt.spotShadowMap.value=U.state.spotShadowMap,Mt.spotLightMatrix.value=U.state.spotLightMatrix,Mt.spotLightMap.value=U.state.spotLightMap,Mt.pointShadowMap.value=U.state.pointShadowMap,Mt.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=kt,B.uniformsList=null,kt}function Hh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ys.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Vh(S,N){let F=Tt.get(S);F.outputColorSpace=N.outputColorSpace,F.batching=N.batching,F.batchingColor=N.batchingColor,F.instancing=N.instancing,F.instancingColor=N.instancingColor,F.instancingMorph=N.instancingMorph,F.skinning=N.skinning,F.morphTargets=N.morphTargets,F.morphNormals=N.morphNormals,F.morphColors=N.morphColors,F.morphTargetsCount=N.morphTargetsCount,F.numClippingPlanes=N.numClippingPlanes,F.numIntersection=N.numClipIntersection,F.vertexAlphas=N.vertexAlphas,F.vertexTangents=N.vertexTangents,F.toneMapping=N.toneMapping}function ff(S,N,F,B,U){N.isScene!==!0&&(N=xe),T.resetTextureUnits();let et=N.fog,ht=B.isMeshStandardMaterial?N.environment:null,_t=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:or,bt=(B.isMeshStandardMaterial?z:_).get(B.envMap||ht),Nt=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,kt=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Mt=!!F.morphAttributes.position,te=!!F.morphAttributes.normal,ye=!!F.morphAttributes.color,Me=On;B.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Me=y.toneMapping);let hi=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,se=hi!==void 0?hi.length:0,St=Tt.get(B),rn=m.state.lights;if(tt===!0&&(mt===!0||S!==v)){let Ai=S===v&&B.id===w;K.setState(B,S,Ai)}let re=!1;B.version===St.__version?(St.needsLights&&St.lightsStateVersion!==rn.state.version||St.outputColorSpace!==_t||U.isBatchedMesh&&St.batching===!1||!U.isBatchedMesh&&St.batching===!0||U.isBatchedMesh&&St.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&St.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&St.instancing===!1||!U.isInstancedMesh&&St.instancing===!0||U.isSkinnedMesh&&St.skinning===!1||!U.isSkinnedMesh&&St.skinning===!0||U.isInstancedMesh&&St.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&St.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&St.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&St.instancingMorph===!1&&U.morphTexture!==null||St.envMap!==bt||B.fog===!0&&St.fog!==et||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==K.numPlanes||St.numIntersection!==K.numIntersection)||St.vertexAlphas!==Nt||St.vertexTangents!==kt||St.morphTargets!==Mt||St.morphNormals!==te||St.morphColors!==ye||St.toneMapping!==Me||St.morphTargetsCount!==se)&&(re=!0):(re=!0,St.__version=B.version);let Di=St.currentProgram;re===!0&&(Di=uo(B,N,U));let ms=!1,yi=!1,ur=!1,we=Di.getUniforms(),qi=St.uniforms;if(Et.useProgram(Di.program)&&(ms=!0,yi=!0,ur=!0),B.id!==w&&(w=B.id,yi=!0),ms||v!==S){Et.buffers.depth.getReversed()?(it.copy(S.projectionMatrix),lp(it),cp(it),we.setValue(D,"projectionMatrix",it)):we.setValue(D,"projectionMatrix",S.projectionMatrix),we.setValue(D,"viewMatrix",S.matrixWorldInverse);let Tn=we.map.cameraPosition;Tn!==void 0&&Tn.setValue(D,At.setFromMatrixPosition(S.matrixWorld)),Vt.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&we.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,yi=!0,ur=!0)}if(U.isSkinnedMesh){we.setOptional(D,U,"bindMatrix"),we.setOptional(D,U,"bindMatrixInverse");let Ai=U.skeleton;Ai&&(Ai.boneTexture===null&&Ai.computeBoneTexture(),we.setValue(D,"boneTexture",Ai.boneTexture,T))}U.isBatchedMesh&&(we.setOptional(D,U,"batchingTexture"),we.setValue(D,"batchingTexture",U._matricesTexture,T),we.setOptional(D,U,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",U._indirectTexture,T),we.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",U._colorsTexture,T));let dr=F.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0)&&Rt.update(U,F,Di),(yi||St.receiveShadow!==U.receiveShadow)&&(St.receiveShadow=U.receiveShadow,we.setValue(D,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(qi.envMap.value=bt,qi.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&N.environment!==null&&(qi.envMapIntensity.value=N.environmentIntensity),yi&&(we.setValue(D,"toneMappingExposure",y.toneMappingExposure),St.needsLights&&pf(qi,ur),et&&B.fog===!0&&st.refreshFogUniforms(qi,et),st.refreshMaterialUniforms(qi,B,V,J,m.state.transmissionRenderTarget[S.id]),Ys.upload(D,Hh(St),qi,T)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ys.upload(D,Hh(St),qi,T),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&we.setValue(D,"center",U.center),we.setValue(D,"modelViewMatrix",U.modelViewMatrix),we.setValue(D,"normalMatrix",U.normalMatrix),we.setValue(D,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Ai=B.uniformsGroups;for(let Tn=0,En=Ai.length;Tn<En;Tn++){let Gh=Ai[Tn];L.update(Gh,Di),L.bind(Gh,Di)}}return Di}function pf(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function mf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,N,F){Tt.get(S.texture).__webglTexture=N,Tt.get(S.depthTexture).__webglTexture=F;let B=Tt.get(S);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){let F=Tt.get(S);F.__webglFramebuffer=N,F.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,F=0){R=S,E=N,A=F;let B=!0,U=null,et=!1,ht=!1;if(S){let bt=Tt.get(S);if(bt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(D.FRAMEBUFFER,null),B=!1;else if(bt.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(bt.__hasExternalTextures)T.rebindTextures(S,Tt.get(S.texture).__webglTexture,Tt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Mt=S.depthTexture;if(bt.__boundDepthTexture!==Mt){if(Mt!==null&&Tt.has(Mt)&&(S.width!==Mt.image.width||S.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ht=!0);let kt=Tt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?U=kt[N][F]:U=kt[N],et=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?U=Tt.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?U=kt[F]:U=kt,C.copy(S.viewport),k.copy(S.scissor),O=S.scissorTest}else C.copy(xt).multiplyScalar(V).floor(),k.copy(Dt).multiplyScalar(V).floor(),O=Jt;if(Et.bindFramebuffer(D.FRAMEBUFFER,U)&&B&&Et.drawBuffers(S,U),Et.viewport(C),Et.scissor(k),Et.setScissorTest(O),et){let bt=Tt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,F)}else if(ht){let bt=Tt.get(S.texture),Nt=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.__webglTexture,F||0,Nt)}w=-1},this.readRenderTargetPixels=function(S,N,F,B,U,et,ht){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){Et.bindFramebuffer(D.FRAMEBUFFER,_t);try{let bt=S.texture,Nt=bt.format,kt=bt.type;if(!Vt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-B&&F>=0&&F<=S.height-U&&D.readPixels(N,F,B,U,Lt.convert(Nt),Lt.convert(kt),et)}finally{let bt=R!==null?Tt.get(R).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(S,N,F,B,U,et,ht){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){let bt=S.texture,Nt=bt.format,kt=bt.type;if(!Vt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-B&&F>=0&&F<=S.height-U){Et.bindFramebuffer(D.FRAMEBUFFER,_t);let Mt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.bufferData(D.PIXEL_PACK_BUFFER,et.byteLength,D.STREAM_READ),D.readPixels(N,F,B,U,Lt.convert(Nt),Lt.convert(kt),0);let te=R!==null?Tt.get(R).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,te);let ye=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ap(D,ye,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,et),D.deleteBuffer(Mt),D.deleteSync(ye),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,F=0){S.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);let B=Math.pow(2,-F),U=Math.floor(S.image.width*B),et=Math.floor(S.image.height*B),ht=N!==null?N.x:0,_t=N!==null?N.y:0;T.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,F,0,0,ht,_t,U,et),Et.unbindTexture()},this.copyTextureToTexture=function(S,N,F=null,B=null,U=0){S.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,S=arguments[1],N=arguments[2],U=arguments[3]||0,F=null);let et,ht,_t,bt,Nt,kt,Mt,te,ye,Me=S.isCompressedTexture?S.mipmaps[U]:S.image;F!==null?(et=F.max.x-F.min.x,ht=F.max.y-F.min.y,_t=F.isBox3?F.max.z-F.min.z:1,bt=F.min.x,Nt=F.min.y,kt=F.isBox3?F.min.z:0):(et=Me.width,ht=Me.height,_t=Me.depth||1,bt=0,Nt=0,kt=0),B!==null?(Mt=B.x,te=B.y,ye=B.z):(Mt=0,te=0,ye=0);let hi=Lt.convert(N.format),se=Lt.convert(N.type),St;N.isData3DTexture?(T.setTexture3D(N,0),St=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),St=D.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),St=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let rn=D.getParameter(D.UNPACK_ROW_LENGTH),re=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Di=D.getParameter(D.UNPACK_SKIP_PIXELS),ms=D.getParameter(D.UNPACK_SKIP_ROWS),yi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,kt);let ur=S.isDataArrayTexture||S.isData3DTexture,we=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let qi=Tt.get(S),dr=Tt.get(N),Ai=Tt.get(qi.__renderTarget),Tn=Tt.get(dr.__renderTarget);Et.bindFramebuffer(D.READ_FRAMEBUFFER,Ai.__webglFramebuffer),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let En=0;En<_t;En++)ur&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(S).__webglTexture,U,kt+En),S.isDepthTexture?(we&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(N).__webglTexture,U,ye+En),D.blitFramebuffer(bt,Nt,et,ht,Mt,te,et,ht,D.DEPTH_BUFFER_BIT,D.NEAREST)):we?D.copyTexSubImage3D(St,U,Mt,te,ye+En,bt,Nt,et,ht):D.copyTexSubImage2D(St,U,Mt,te,ye+En,bt,Nt,et,ht);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else we?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(St,U,Mt,te,ye,et,ht,_t,hi,se,Me.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(St,U,Mt,te,ye,et,ht,_t,hi,Me.data):D.texSubImage3D(St,U,Mt,te,ye,et,ht,_t,hi,se,Me):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,U,Mt,te,et,ht,hi,se,Me.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,U,Mt,te,Me.width,Me.height,hi,Me.data):D.texSubImage2D(D.TEXTURE_2D,U,Mt,te,et,ht,hi,se,Me);D.pixelStorei(D.UNPACK_ROW_LENGTH,rn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,re),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Di),D.pixelStorei(D.UNPACK_SKIP_ROWS,ms),D.pixelStorei(D.UNPACK_SKIP_IMAGES,yi),U===0&&N.generateMipmaps&&D.generateMipmap(St),Et.unbindTexture()},this.copyTextureToTexture3D=function(S,N,F=null,B=null,U=0){return S.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,S=arguments[2],N=arguments[3],U=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,F,B,U)},this.initRenderTarget=function(S){Tt.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Et.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,Et.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var ya=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vr=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ri=new P,Gr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=de(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ji(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ji(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ji(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ji(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),i=de(i,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wr=class extends $i{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bs,Cr=new P,Hs=new P,Vs=new P,Gs=new pt,Rr=new pt,qd=new Gt,Zo=new P,Pr=new P,jo=new P,md=new pt,ql=new pt,gd=new pt,_a=class extends _e{constructor(t=new Wr){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new va(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Gr(i,3,0,!1)),Bs.setAttribute("uv",new Gr(i,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),qd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Vs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Ko(Zo.set(-.5,-.5,0),Vs,o,Hs,s,r),Ko(Pr.set(.5,-.5,0),Vs,o,Hs,s,r),Ko(jo.set(.5,.5,0),Vs,o,Hs,s,r),md.set(0,0),ql.set(1,0),gd.set(1,1);let a=t.ray.intersectTriangle(Zo,Pr,jo,!1,Cr);if(a===null&&(Ko(Pr.set(-.5,.5,0),Vs,o,Hs,s,r),ql.set(0,1),a=t.ray.intersectTriangle(Zo,jo,Pr,!1,Cr),a===null))return;let l=t.ray.origin.distanceTo(Cr);l<t.near||l>t.far||e.push({distance:l,point:Cr.clone(),uv:kn.getInterpolation(Cr,Zo,Pr,jo,md,ql,gd,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ko(n,t,e,i,s,r){Gs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Rr.x=r*Gs.x-s*Gs.y,Rr.y=s*Gs.x+r*Gs.y):Rr.copy(Gs),n.copy(t),n.x+=Rr.x,n.y+=Rr.y,n.applyMatrix4(qd)}var tn=class extends mi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Qe,h=Qe,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new Gt,xd=new Gt,Jo=[],yd=new Wi,ry=new Gt,Ir=new ue,Lr=new Wn,Ii=class extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ry)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),yd.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),Lr.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),xd.multiplyMatrices(i,Ws),Ir.matrixWorld=xd,Ir.raycast(t,Jo);for(let o=0,a=Jo.length;o<a;o++){let l=Jo[o];l.instanceId=r,l.object=this,e.push(l)}Jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new tn(new Float32Array(s*this.count),s,this.count,rr,Qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Xr=class extends $i{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ba=new P,Ma=new P,vd=new Gt,Dr=new Fr,Qo=new Wn,Yl=new P,_d=new P,wa=class extends _e{constructor(t=new me,e=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ba.fromBufferAttribute(e,s-1),Ma.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ba.distanceTo(Ma);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;vd.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),M=h.getX(x+1),b=ta(this,t,Dr,l,m,M);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=ta(this,t,Dr,l,x,g);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=ta(this,t,Dr,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=ta(this,t,Dr,l,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ta(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ba.fromBufferAttribute(o,s),Ma.fromBufferAttribute(o,r),e.distanceSqToSegment(ba,Ma,Yl,_d)>i)return;Yl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Yl);if(!(l<t.near||l>t.far))return{distance:l,point:_d.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Sa=class extends mi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ta=class n extends me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ge=class n extends me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function M(){let y=new P,I=new P,E=0,A=(e-t)/i;for(let R=0;R<=r;R++){let w=[],v=R/r,C=v*(e-t)+t;for(let k=0;k<=s;k++){let O=k/s,G=O*l+a,Z=Math.sin(G),W=Math.cos(G);I.x=C*Z,I.y=-v*i+g,I.z=C*W,u.push(I.x,I.y,I.z),y.set(Z,A,W).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-v),w.push(p++)}x.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let v=x[w][R],C=x[w+1][R],k=x[w+1][R+1],O=x[w][R+1];(t>0||w!==0)&&(h.push(v,C,O),E+=3),(e>0||w!==r-1)&&(h.push(C,k,O),E+=3)}c.addGroup(m,E,0),m+=E}function b(y){let I=p,E=new pt,A=new P,R=0,w=y===!0?t:e,v=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),p++;let C=p;for(let k=0;k<=s;k++){let G=k/s*l+a,Z=Math.cos(G),W=Math.sin(G);A.x=w*W,A.y=g*v,A.z=w*Z,u.push(A.x,A.y,A.z),d.push(0,v,0),E.x=Z*.5+.5,E.y=W*.5*v+.5,f.push(E.x,E.y),p++}for(let k=0;k<s;k++){let O=I+k,G=C+k;y===!0?h.push(G,G+1,O):h.push(G+1,G,O),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ei=class n extends ge{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class n extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new P,y=new P,I=new P;for(let E=0;E<e.length;E+=3)f(e[E+0],b),f(e[E+1],y),f(e[E+2],I),l(b,y,I,M)}function l(M,b,y,I){let E=I+1,A=[];for(let R=0;R<=E;R++){A[R]=[];let w=M.clone().lerp(y,R/E),v=b.clone().lerp(y,R/E),C=E-R;for(let k=0;k<=C;k++)k===0&&R===E?A[R][k]=w:A[R][k]=w.clone().lerp(v,k/C)}for(let R=0;R<E;R++)for(let w=0;w<2*(E-R)-1;w++){let v=Math.floor(w/2);w%2===0?(d(A[R][v+1]),d(A[R+1][v]),d(A[R][v])):(d(A[R][v+1]),d(A[R+1][v+1]),d(A[R+1][v]))}}function c(M){let b=new P;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let M=new P;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=g(M)/2/Math.PI+.5,I=m(M)/Math.PI+.5;o.push(y,1-I)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],y=o[M+2],I=o[M+4],E=Math.max(b,y,I),A=Math.min(b,y,I);E>.9&&A<.1&&(b<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let M=new P,b=new P,y=new P,I=new P,E=new pt,A=new pt,R=new pt;for(let w=0,v=0;w<r.length;w+=9,v+=6){M.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),E.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),I.copy(M).add(b).add(y).divideScalar(3);let C=g(I);x(E,v+0,M,C),x(A,v+2,b,C),x(R,v+4,y,C)}}function x(M,b,y,I){I<0&&M.x===1&&(o[b]=M.x-1),y.x===0&&y.z===0&&(o[b]=I/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},wn=class n extends qr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var $n=class n extends qr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ir=class n extends qr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ea=class n extends me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new P,p=new pt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let M=m+g,b=M,y=M+i+1,I=M+i+2,E=M+1;a.push(b,y,E),a.push(y,I,E)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ue=class n extends me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let M=[],b=m/i,y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let I=0;I<=e;I++){let E=I/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+y,1-b),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let b=h[m][M+1],y=h[m][M],I=h[m+1][M],E=h[m+1][M+1];(m!==0||o>0)&&f.push(b,y,E),(m!==i-1||l<Math.PI)&&f.push(y,I,E)}this.setIndex(f),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yr=class n extends me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,M=(s+1)*f+p;o.push(x,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Aa=class extends pe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Sn=class extends $i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ca=class extends $i{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Xn=class extends $i{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ea(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function oy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=t,a=2*e-i;break;case Mu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:o=t,l=2*i-e;break;case Mu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+M*o[c+I]+b*o[l+I]+y*o[u+I];return r}},eh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ih=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new th(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case aa:e=this.InterpolantFactoryMethodDiscrete;break;case Uc:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&oy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=Uc;var fs=class extends Xi{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=aa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends Xi{};nh.prototype.ValueTypeName="color";var sh=class extends Xi{};sh.prototype.ValueTypeName="number";var rh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ra=class extends Xi{InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Xi{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=aa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends Xi{};oh.prototype.ValueTypeName="vector";var ah=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},ay=new ah,lh=class{constructor(t){this.manager=t!==void 0?t:ay,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},jr=class extends Zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Zl=new Gt,bd=new P,Md=new P,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(bd),Md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Md),e.updateMatrixWorld(),Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wd=new Gt,Nr=new P,jl=new P,ch=class extends Pa{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Nr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Nr),jl.copy(i.position),jl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(jl),i.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),wd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wd)}},Ia=class extends Zr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hh=class extends Pa{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new hh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var La=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Sd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Sd(){return performance.now()}var Ah="\\[\\]\\.:\\/",ly=new RegExp("["+Ah+"]","g"),Ch="[^"+Ah+"]",cy="[^"+Ah.replace("\\.","")+"]",hy=/((?:WC+[\/:])*)/.source.replace("WC",Ch),uy=/(WCOD+)?/.source.replace("WCOD",cy),dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),py=new RegExp("^"+hy+uy+dy+fy+"$"),my=["material","materials","bones","map"],uh=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ly,"")}static parseTrackName(t){let e=py.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);my.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=uh;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vy=new Float32Array(1);var Td=new Gt,Da=class{constructor(t,e,i=0,s=1/0){this.ray=new Fr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Td.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(t,e=!0,i=[]){return dh(t,this,i,e),i.sort(Ed),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)dh(t[s],this,i,e);return i.sort(Ed),i}};function Ed(n,t){return n.distance-t.distance}function dh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)dh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Rh(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new me,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Zd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Zd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Zd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ie(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var qn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ci=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gy=new tr(-1,1,1,-1,0,1),Ph=class extends me{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}},xy=new Ph,en=class{constructor(t){this._mesh=new ue(xy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Va=class extends ci{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xi.clone(t.uniforms),this.material=new pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new en(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Qr=class extends ci{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ga=class extends ci{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Wa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new pt);this._width=i.width,this._height=i.height,e=new Ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$e}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Va(qn),this.copyPass.material.blending=Oe,this.clock=new La}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qr!==void 0&&(o instanceof Qr?i=!0:o instanceof Ga&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $a=class extends ci{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var to={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new pt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Gt},cameraProjectionMatrixInverse:{value:new Gt},cameraWorldMatrix:{value:new Gt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new P(-1,-1,-1)},sceneBoxMax:{value:new P(1,1,1)}},vertexShader:`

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
		}`},eo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Xa={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function jd(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=yy(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new P(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new tn(s,t,t);return r.wrapS=Vi,r.wrapT=Vi,r.needsUpdate=!0,r}function yy(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var io={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Ih(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new pt},cameraProjectionMatrixInverse:{value:new Gt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Ih(n,t,e){let i=vy(n,t,e),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function vy(n,t,e){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new P(Math.cos(r),Math.sin(r),o))}return i}var qa=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}noise(t,e){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=t-d,x=e-f,g,m;p>x?(g=1,m=0):(g=0,m=1);let M=p-g+h,b=x-m+h,y=p-1+2*h,I=x-1+2*h,E=l&255,A=c&255,R=this.perm[E+this.perm[A]]%12,w=this.perm[E+g+this.perm[A+m]]%12,v=this.perm[E+1+this.perm[A+1]]%12,C=.5-p*p-x*x;C<0?i=0:(C*=C,i=C*C*this.dot(this.grad3[R],p,x));let k=.5-M*M-b*b;k<0?s=0:(k*=k,s=k*k*this.dot(this.grad3[w],M,b));let O=.5-y*y-I*I;return O<0?r=0:(O*=O,r=O*O*this.dot(this.grad3[v],y,I)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a,c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(i+c),f=1/6,p=(h+u+d)*f,x=h-p,g=u-p,m=d-p,M=t-x,b=e-g,y=i-m,I,E,A,R,w,v;M>=b?b>=y?(I=1,E=0,A=0,R=1,w=1,v=0):M>=y?(I=1,E=0,A=0,R=1,w=0,v=1):(I=0,E=0,A=1,R=1,w=0,v=1):b<y?(I=0,E=0,A=1,R=0,w=1,v=1):M<y?(I=0,E=1,A=0,R=0,w=1,v=1):(I=0,E=1,A=0,R=1,w=1,v=0);let C=M-I+f,k=b-E+f,O=y-A+f,G=M-R+2*f,Z=b-w+2*f,W=y-v+2*f,J=M-1+3*f,V=b-1+3*f,Q=y-1+3*f,at=h&255,xt=u&255,Dt=d&255,Jt=this.perm[at+this.perm[xt+this.perm[Dt]]]%12,$=this.perm[at+I+this.perm[xt+E+this.perm[Dt+A]]]%12,tt=this.perm[at+R+this.perm[xt+w+this.perm[Dt+v]]]%12,mt=this.perm[at+1+this.perm[xt+1+this.perm[Dt+1]]]%12,it=.6-M*M-b*b-y*y;it<0?s=0:(it*=it,s=it*it*this.dot3(this.grad3[Jt],M,b,y));let wt=.6-C*C-k*k-O*O;wt<0?r=0:(wt*=wt,r=wt*wt*this.dot3(this.grad3[$],C,k,O));let At=.6-G*G-Z*Z-W*W;At<0?o=0:(At*=At,o=At*At*this.dot3(this.grad3[tt],G,Z,W));let It=.6-J*J-V*V-Q*Q;return It<0?a=0:(It*=It,a=It*It*this.dot3(this.grad3[mt],J,V,Q)),32*(s+r+o+a)}noise4d(t,e,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,x=(t+e+i+s)*l,g=Math.floor(t+x),m=Math.floor(e+x),M=Math.floor(i+x),b=Math.floor(s+x),y=(g+m+M+b)*c,I=g-y,E=m-y,A=M-y,R=b-y,w=t-I,v=e-E,C=i-A,k=s-R,O=w>v?32:0,G=w>C?16:0,Z=v>C?8:0,W=w>k?4:0,J=v>k?2:0,V=C>k?1:0,Q=O+G+Z+W+J+V,at=o[Q][0]>=3?1:0,xt=o[Q][1]>=3?1:0,Dt=o[Q][2]>=3?1:0,Jt=o[Q][3]>=3?1:0,$=o[Q][0]>=2?1:0,tt=o[Q][1]>=2?1:0,mt=o[Q][2]>=2?1:0,it=o[Q][3]>=2?1:0,wt=o[Q][0]>=1?1:0,At=o[Q][1]>=1?1:0,It=o[Q][2]>=1?1:0,xe=o[Q][3]>=1?1:0,Wt=w-at+c,be=v-xt+c,D=C-Dt+c,Xe=k-Jt+c,Ht=w-$+2*c,Vt=v-tt+2*c,Et=C-mt+2*c,ae=k-it+2*c,Tt=w-wt+3*c,T=v-At+3*c,_=C-It+3*c,z=k-xe+3*c,q=w-1+4*c,j=v-1+4*c,X=C-1+4*c,yt=k-1+4*c,st=g&255,lt=m&255,Ft=M&255,K=b&255,dt=a[st+a[lt+a[Ft+a[K]]]]%32,Ct=a[st+at+a[lt+xt+a[Ft+Dt+a[K+Jt]]]]%32,Rt=a[st+$+a[lt+tt+a[Ft+mt+a[K+it]]]]%32,ft=a[st+wt+a[lt+At+a[Ft+It+a[K+xe]]]]%32,$t=a[st+1+a[lt+1+a[Ft+1+a[K+1]]]]%32,Lt=.6-w*w-v*v-C*C-k*k;Lt<0?h=0:(Lt*=Lt,h=Lt*Lt*this.dot4(r[dt],w,v,C,k));let Qt=.6-Wt*Wt-be*be-D*D-Xe*Xe;Qt<0?u=0:(Qt*=Qt,u=Qt*Qt*this.dot4(r[Ct],Wt,be,D,Xe));let L=.6-Ht*Ht-Vt*Vt-Et*Et-ae*ae;L<0?d=0:(L*=L,d=L*L*this.dot4(r[Rt],Ht,Vt,Et,ae));let nt=.6-Tt*Tt-T*T-_*_-z*z;nt<0?f=0:(nt*=nt,f=nt*nt*this.dot4(r[ft],Tt,T,_,z));let H=.6-q*q-j*j-X*X-yt*yt;return H<0?p=0:(H*=H,p=H*H*this.dot4(r[$t],q,j,X,yt)),27*(h+u+d+f+p)}};var no=class n extends ci{constructor(t,e,i,s,r,o,a){super(),this.width=i!==void 0?i:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=jd(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ne(this.width,this.height,{type:$e}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new pe({defines:Object.assign({},to.defines),uniforms:xi.clone(to.uniforms),vertexShader:to.vertexShader,fragmentShader:to.fragmentShader,blending:Oe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ca,this.normalMaterial.blending=Oe,this.pdMaterial=new pe({defines:Object.assign({},io.defines),uniforms:xi.clone(io.uniforms),vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new pe({defines:Object.assign({},eo.defines),uniforms:xi.clone(eo.uniforms),vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader,blending:Oe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new pe({uniforms:xi.clone(qn.uniforms),vertexShader:qn.vertexShader,fragmentShader:qn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:za,blendDst:sr,blendEquation:Pi,blendSrcAlpha:ka,blendDstAlpha:sr,blendEquationAlpha:Pi}),this.blendMaterial=new pe({uniforms:xi.clone(Xa.uniforms),vertexShader:Xa.vertexShader,fragmentShader:Xa.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:fh,blendSrc:za,blendDst:sr,blendEquation:Pi,blendSrcAlpha:ka,blendDstAlpha:sr,blendEquationAlpha:Pi}),this.fsQuad=new en(null),this.originalClearColor=new gt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new er,this.depthTexture.format=Vn,this.depthTexture.type=Hn,this.normalRenderTarget=new Ne(this.width,this.height,{minFilter:Qe,magFilter:Qe,type:$e,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ih(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,i,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){let s=e.get(i);i.visible=s}),e.clear()}generateNoise(t=64){let e=new qa,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new tn(s,t,t,wi,Gi);return r.wrapS=Vi,r.wrapT=Vi,r.needsUpdate=!0,r}};no.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Kd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var lr=class n extends ci{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ne(r,o,{type:$e}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ne(r,o,{type:$e});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Ne(r,o,{type:$e});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Kd;this.highPassUniforms=xi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=qn;this.copyUniforms=xi.clone(h.uniforms),this.blendMaterial=new pe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Zs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new gt,this.oldClearAlpha=1,this.basic=new li,this.fsQuad=new en(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};lr.BlurDirectionX=new pt(1,0);lr.BlurDirectionY=new pt(0,1);var Jd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ya=class extends ci{constructor(){super();let t=Jd;this.uniforms=xi.clone(t.uniforms),this.material=new Aa({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new en(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Jr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var tf=il(7),jt=(n,t)=>n+tf()*(t-n),Yn=n=>n[Math.floor(tf()*n.length)],hr=new Xn({vertexColors:!0,flatShading:!0,side:pi}),so=new Xn({vertexColors:!0,flatShading:!0}),Lh=new Sn({color:"#ffbf3a",roughness:.28,metalness:.65,emissive:"#7a4300",emissiveIntensity:.55}),_y=new Sn({color:"#e0803f",roughness:.3,metalness:.6,emissive:"#5a2008",emissiveIntensity:.5}),Dh=new li({color:new gt(3.2,1.75,.6)}),ne=class{constructor(){this.p=[],this.g=[],this.gold=[],this.cop=[]}add(t,e,i=0,s=0,r=0,o=0,a=0,l=0,c=.05,h=this.p){let u=t.index?t.toNonIndexed():t;u.deleteAttribute("uv"),u.applyMatrix4(new Gt().compose(new P(i,s,r),new Ti().setFromEuler(new ti(o,a,l,"YXZ")),new P(1,1,1))),u.computeVertexNormals();let d=new gt(e),f=u.attributes.position.count,p=new Float32Array(f*3),x=1+jt(-c,c)*2;for(let g=0;g<f;g++)p[g*3]=d.r*x,p[g*3+1]=d.g*x,p[g*3+2]=d.b*x;return u.setAttribute("color",new Ie(p,3)),h.push(u),this}box(t,e,i,s,r=0,o=0,a=0,l=0,c=0,h=0,u){return this.add(new Ei(t,e,i),s,r,o+e/2,a,l,c,h,u)}cyl(t,e,i,s,r=0,o=0,a=0,l=8,c=0,h=0,u=0){return this.add(new ge(t,e,i,l),s,r,o+i/2,a,c,h,u)}beam(t,e,i,s,r,o,a,l){let c=new P(t,e,i),h=new P(s,r,o),u=h.clone().sub(c),d=u.length(),f=new ti().setFromQuaternion(new Ti().setFromUnitVectors(new P(0,1,0),u.normalize()),"YXZ");return c.add(h).multiplyScalar(.5),this.add(new ge(a,a,d,5),l,c.x,c.y,c.z,f.x,f.y,f.z)}win(t,e,i,s=0,r=.55,o=.75){let a=Math.sin(s),l=Math.cos(s);return this.box(r+.22,o+.22,.1,"#4a2f1d",t,e-.11,i,0,s),this.add(new Ei(r,o,.08),"#fff",t+a*.05,e+o/2,i+l*.05,0,s,0,0,this.g),this.box(.07,o,.06,"#4a2f1d",t+a*.1,e,i+l*.1,0,s)}lantern(t,e,i,s=.17){return this.add(new $n(s,1),"#fff",t,e,i,0,0,0,0,this.g),this.box(s*2,.07,s*2,"#2a2020",t,e+s,i)}roof(t,e,i,s,r,o,a,l=.45,c=5,h=0){for(let u of[1,-1])for(let d=0;d<c;d++){let f=e/2+l,p=Math.hypot(f,i),x=(d+.5)/c,g=Math.atan2(i,f);this.box(t+l*2+jt(-.12,.12),.17,p/c*1.22,s,r+jt(-.05,.05),o+i*(1-x)+h*Math.sin(x*3),a+u*f*x,u*g+u*.06,0,jt(-.012,.012),.09)}this.box(t+l*2+.15,.22,.3,s,r,o+i,a,0,0,0,.1);for(let u of[1,-1]){let d=new me,f=r+u*t/2;d.setAttribute("position",new Bt([f,o,a-e/2,f,o,a+e/2,f,o+i*e/(e+l*2)+.1,a],3)),this.add(d,"#a88560")}return this}frame(t,e,i,s,r=0,o=0,a=0,l="#5b3a24"){this.box(t,e,i,s,r,o,a);for(let c of[1,-1])for(let h of[1,-1])this.box(.26,e,.26,l,r+c*t/2,o,a+h*i/2);return this.box(t+.15,.2,i+.15,l,r,o+e-.2,a),this.box(t+.15,.18,i+.15,l,r,o,a),this}barrel(t,e,i,s=1){return this.cyl(.3*s,.3*s,.75*s,"#8a5a30",t,e,i,9),this.cyl(.33*s,.33*s,.09*s,"#3b3230",t,e+.15*s,i,9),this.cyl(.33*s,.33*s,.09*s,"#3b3230",t,e+.5*s,i,9)}crate(t,e,i,s=.7){return this.box(s,s,s,"#b08048",t,e,i,0,jt(-.5,.5))}flag(t,e,i,s,r="#1b1b22",o=1.6){this.cyl(.06,.08,s,"#5b3a24",t,e,i,6);let a=new gi(o,o*.6,6,1),l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,Math.sin((l.getX(c)+o/2)*3.2)*.14);return this.add(a,r,t+o/2+.05,e+s-o*.32,i)}group(){this.built||(this.built=[[this.p,hr,1],[this.g,Dh,0],[this.gold,Lh,1],[this.cop,_y,1]].filter(e=>e[0].length).map(([e,i,s])=>[Rh(e),i,s]));let t=new Si;for(let[e,i,s]of this.built){let r=new ue(e,i);r.castShadow=r.receiveShadow=!!s,t.add(r)}return t}geometry(){return Rh(this.p)}},Qd=["#e9a35c","#5fb0a6","#e27d6b","#f0cf7a","#8cb6cf","#c98f5a"],by=["#9c4a33","#b98a4a","#6e6a68","#a65b34","#577f78"],cr=["#b9a88c","#ad9c82","#c4b497","#a3937b"],nn={mansion(){let n=new ne,t="#f08a86",e="#fff3dc",i="#2f8f8a";n.box(21,1.2,11,"#cdb891",0,-.6,0),n.box(20,.3,10,e,0,.6,0);for(let r of[-1,1]){n.box(6,5,7,t,r*6.3,.9,-.5),n.box(6.4,.35,7.4,e,r*6.3,5.9,-.5),n.box(6.2,.22,7.2,e,r*6.3,3.3,-.5),n.roof(6,7,2,i,r*6.3,6.2,-.5,.35);for(let o of[-1.9,0,1.9])n.win(r*6.3+o,1.5,3.02,0,.7,1.2),n.win(r*6.3+o,4,3.02,0,.7,1.2);for(let o of[-2.5,-.5,1.5])n.win(r*9.32,1.5,o,r*Math.PI/2,.7,1.2),n.win(r*9.32,4,o,r*Math.PI/2,.7,1.2);n.cyl(1.25,1.25,8.6,t,r*9.4,.9,3,12),n.cyl(1.5,1.5,.3,e,r*9.4,8.3,3,12),n.add(new ei(1.65,2.6,12),i,r*9.4,9.9,3),n.add(new Ue(.28,10,8),"#fff",r*9.4,11.3,3,0,0,0,0,n.gold),n.win(r*9.4,6.4,4.24,0,.6,1.1)}n.box(7.4,7.4,8,"#f69c92",0,.9,0),n.box(8,.45,8.6,e,0,8.3,0);for(let r=-2;r<=2;r++)n.cyl(.27,.33,5.6,e,r*1.55,.9,5.2,10),n.box(.8,.3,.8,e,r*1.55,6.3,5.2);n.box(7.8,.5,2.4,e,0,6.55,4.6);{let r=new me;r.setAttribute("position",new Bt([-4,7.05,5.7,4,7.05,5.7,0,9,5.7],3)),n.add(r,e)}n.add(new ge(.6,.6,.15,16),"#fff",0,7.7,5.75,Math.PI/2,0,0,0,n.gold),n.box(1.5,2.8,.15,"#5a2b2b",0,.9,4.02);for(let r of[-2.3,2.3])n.win(r,1.5,4.03,0,.9,1.7);for(let r of[-2.3,0,2.3])n.win(r,4.6,4.03,0,.8,1.3);n.cyl(2.9,2.9,1.6,t,0,8.7,0,16),n.cyl(3.15,3.15,.3,e,0,10.2,0,16);for(let r=0;r<8;r++)n.win(Math.sin(r*.785)*2.88,9.05,Math.cos(r*.785)*2.88,r*.785,.5,.8);n.add(new Ue(2.95,20,10,0,6.3,0,Math.PI/2),"#fff",0,10.5,0,0,0,0,0,n.gold),n.add(new ei(.3,1.7,8),"#fff",0,14,0,0,0,0,0,n.gold),n.flag(0,14.3,0,3.2,"#c02336",2.4);for(let r=0;r<5;r++)n.box(6-r*.3,.28,.6,e,0,.7-r*.28,6.2+r*.55);n.box(2,1.6,2,"#d8c7a4",6.4,-.2,7.6),n.box(2.4,.25,2.4,e,6.4,1.4,7.6);let s=(r,o,a,l,c=0,h=0)=>n.add(r,"#fff",6.4+o,a,7.6+l,c,0,h,0,n.gold);for(let r of[-1,1])s(new ge(.2,.24,1.4,8),r*.28,2.35,0);s(new ge(.6,.5,1.5,10),0,3.6,0),s(new Ue(.42,12,10),0,4.75,0),s(new ge(.75,.75,.12,3),0,5.05,0),s(new ei(.5,.5,8),0,5.3,0),s(new ge(.14,.14,1.4,6),.85,4.5,0,0,-.7),s(new Ei(.1,2.2,.1),1.4,5.9,0,0,-.15),s(new ge(.14,.14,1.1,6),-.75,3.7,0,0,-.6);for(let r of[-9,-6,9.6])n.cyl(.1,.12,2,"#3a3030",r,0,8,6),n.lantern(r,2.2,8,.24);return n},tavern(){let n=new ne,t="#5b3a24";n.box(8,1,6.4,"#8c8074",0,-.6,0),n.frame(7.4,3,5.6,"#e6c48c",0,.4,0),n.box(8.4,.3,6.8,t,0,3.4,.2),n.frame(8,2.7,6.2,"#eccf9b",.1,3.6,.15);for(let e of[-2.7,-.9,.9,2.7])n.beam(e-.7,3.8,3.32,e+.7,6.1,3.32,.09,t);n.roof(8,6.2,3.7,"#7b3f86",.1,6.3,.15,.6,6,.12),n.frame(2.2,1.7,2.2,"#eccf9b",-1.8,7,2.6),n.win(-1.8,7.4,3.75,0,.8,.9),n.add(new ei(2,1.6,4),"#7b3f86",-1.8,9.4,2.6,0,.785),n.box(1.5,2.2,.15,"#3a2114",0,.5,2.85);for(let e of[-2.4,2.4])n.win(e,1.2,2.84,0,1.2,1.1);for(let e of[-2.8,0,2.8])n.win(e,4.3,3.28,0,.9,1.1);for(let e of[-1.4,1.4])n.win(4.14,4.3,e,Math.PI/2,.9,1.1),n.win(3.74,1.2,e,Math.PI/2,.9,1);n.box(1.1,4.2,1.1,"#9a5a44",2.9,6.6,-1.4),n.box(1.4,.3,1.4,"#6e4334",2.9,10.7,-1.4),n.box(.18,.18,2.2,t,3.9,3.1,4.1),n.cyl(.55,.5,1.1,"#c98a3c",3.9,1.7,4.8,10),n.cyl(.62,.6,.3,"#fff6e0",3.9,2.7,4.8,10),n.add(new Yr(.33,.09,6,10),"#c98a3c",4.5,2.25,4.8);for(let e of[-3.6,-1.1,1.1])n.lantern(e,3,3.6,.2);for(let[e,i]of[[-4.6,3.4],[-4.6,2.5],[-5.3,3],[5,1]])n.barrel(e,0,i,1.2);n.barrel(-4.8,.9,2.9,1.2);for(let e of[-2.6,1.8]){n.cyl(.8,.8,.12,"#a06d3c",e,.85,5.3,10),n.cyl(.12,.12,.85,t,e,0,5.3);for(let i=0;i<4;i++)n.cyl(.22,.22,.5,t,e+Math.cos(i*1.57+.5)*1.2,0,5.3+Math.sin(i*1.57+.5)*1.2,7)}return n},distillery(){let n=new ne,t="#b2563c";n.box(8.4,1,6.4,"#8c8074",0,-.6,0),n.box(7.6,4,5.6,t,0,.4,0);for(let i=1;i<4;i+=.8)n.box(7.7,.1,5.7,"#8d4230",0,i,0);n.roof(7.6,5.6,2.4,"#4f6470",0,4.4,0,.4),n.box(2.2,2.6,.15,"#4a2f1d",-1.6,.4,2.85);for(let i of[.8,2.6])n.win(i,1.8,2.83,0,.9,1.1);n.cyl(.65,1,9.5,"#a24c36",-2.6,.4,-2,10),n.cyl(.85,.75,.5,"#5d3a30",-2.6,9.7,-2,10);let e=(i,s,r,o,a=0)=>n.add(i,"#fff",s,r,o,0,0,a,0,n.cop);n.cyl(1.7,1.8,.8,"#7b6e66",6.3,0,1,12),e(new Ue(1.6,16,12),6.3,2.2,1),e(new ge(.28,.75,2.2,12),6.3,4.4,1),e(new Yr(.9,.22,8,12,Math.PI),5.4,5.4,1),e(new ge(.22,.22,1.8,8),4.5,4.6,1);for(let[i,s,r]of[[-4.8,0,2],[-4.8,0,1.2],[-4.8,0,.4],[-5.6,0,1.6],[-5.6,0,.8],[-4.9,.85,1.5],[-4.9,.85,.8],[3.6,0,4],[4.4,0,4.2]])n.barrel(i,s,r,1.15);return n.lantern(-.1,3,3,.2),n},barracks(){let n=new ne;n.box(10,1,5.6,"#8c8074",0,-.5,0),n.box(9.4,3.2,5,"#c9bda4",0,.5,0),n.box(9.6,.3,5.2,"#8c8074",0,.5,0),n.roof(9.4,5,2.3,"#a5302f",0,3.7,0,.5),n.box(1.6,2.2,.15,"#4a2f1d",0,.5,2.55);for(let t of[-3.5,-2,2,3.5])n.win(t,1.6,2.53,0,.6,1);for(let t of[-4.4,4.4])n.flag(t,.5,3.2,6,"#c02336",1.7);for(let t of[-3,3])n.box(.12,1.9,.12,"#5b3a24",t,0,5),n.box(1.2,.12,.12,"#5b3a24",t,1.3,5),n.cyl(.3,.3,.9,"#d9b768",t,.8,5),n.add(new Ue(.24,8,6),"#d9b768",t,1.95,5);return n.lantern(0,3.1,2.9,.2),n},lumber(){let n=new ne;for(let t of[-1,1])for(let e of[-1,1])n.box(.35,3,.35,"#5b3a24",t*3,0,e*2);n.roof(6.5,4.4,1.7,"#8c6a3c",0,3,0,.5),n.box(4.5,.25,1,"#a87a44",0,1,0),n.add(new ge(.9,.9,.06,18),"#c7ccd0",.6,1.3,0,Math.PI/2);for(let[t,e]of[[4,.4],[3,1.05],[2,1.7]])for(let i=0;i<t;i++)n.add(new ge(.36,.36,4,8),"#8a5a30",-5.5,e,(i-(t-1)/2)*.75,0,0,Math.PI/2,.12);return n},goldmine(){let n=new ne,t=["#6f645c","#7d7066","#5f554f","#8a7c6e"];for(let[e,i,s,r]of[[-1.7,1,-1.5,2],[1.7,.9,-1.6,2.1],[0,1.9,-1.9,2.2],[-2.3,.4,.2,1.3],[2.3,.4,.1,1.35],[-.9,3.1,-1.7,1.3],[1.1,2.9,-1.8,1.4]])n.add(new wn(r,0),Yn(t),e,i,s,jt(0,3),jt(0,3),0,.12);n.box(2,2.5,1.4,"#17110f",0,0,.05,0,0,0,0);for(let e of[-1,1])n.box(.34,2.9,.4,"#6b4529",e*1.15,0,.95,0,0,e*.05);n.box(3.1,.4,.5,"#7d5230",0,2.8,.95),n.beam(-1.1,1.9,1,-.4,2.8,1,.1,"#6b4529"),n.beam(1.1,1.9,1,.4,2.8,1,.1,"#6b4529");for(let e of[-.42,.42])n.box(.09,.1,3,"#55585e",e,.06,2,0,0,0,0);for(let e=0;e<5;e++)n.box(1.3,.07,.2,"#5b3a24",0,0,.8+e*.55);n.box(1.15,.7,1.3,"#7d5230",0,.42,2.3),n.box(1.25,.1,1.4,"#3b3230",0,1.06,2.3);for(let e of[-.45,.45])for(let i of[1.9,2.7])n.add(new ge(.24,.24,.1,10),"#33343a",e*1.25,.28,i,0,0,Math.PI/2);for(let e=0;e<9;e++)n.add(new wn(jt(.17,.3),0),"#fff",jt(-.4,.4),1.2+jt(0,.25),2.3+jt(-.45,.45),jt(0,3),0,0,0,n.gold);for(let[e,i,s]of[[-1.9,1.9,-.1],[2.1,1.7,-.1],[.3,3.7,-.7],[-2.6,.9,1.1],[2.7,.8,.9]])n.add(new ir(.27,0),"#fff",e,i,s,.5,.6,.2,0,n.gold);return n.crate(-2.1,0,2.1),n.barrel(2.2,0,2.2),n.lantern(1.5,2.2,1.3,.2),n},fishing(){let n=new ne;for(let t of[-1.6,0,1.6])for(let e of[-1.5,1.5,4])n.cyl(.14,.16,4,"#5b3a24",t,-3,e,6);n.box(4.2,.2,7,"#93683c",0,.9,1.4),n.frame(3.4,2.1,2.8,"#7fb3c4",0,1.1,-.3),n.roof(3.4,2.8,1.6,"#c79a4e",0,3.2,-.3,.5,4,.08),n.win(.8,1.8,1.12),n.box(.8,1.5,.1,"#4a2f1d",-.7,1.1,1.13),n.beam(-2,1,4.6,-2,3,4.6,.07,"#5b3a24"),n.beam(2,1,4.6,2,3,4.6,.07,"#5b3a24"),n.beam(-2,2.9,4.6,2,2.9,4.6,.05,"#5b3a24");for(let t=0;t<6;t++)n.add(new ei(.16,.7,4),"#c9d6dc",-1.6+t*.64,2.45,4.6);return n.lantern(-1.8,2.7,1.4,.16),n},cove(){let n=new ne,t="#5b3a24";n.box(8.6,1.5,8.4,"#7d746b",0,-.7,0),n.box(8.2,.15,8,"#93683c",0,.8,0),n.frame(5.4,3.2,4.6,"#6d4b3a",-.6,.95,-1.2,"#2e2620"),n.roof(5.4,4.6,2.6,"#2f3a44",-.6,4.15,-1.2,.6,5,.1),n.box(2,2.4,.15,"#17110f",-.6,.95,1.15),n.win(-2.5,2.3,1.15),n.win(1.3,2.3,1.15),n.add(new Ue(.5,10,8),"#f1e8d2",-.6,4.05,1.35),n.box(.5,.3,.4,"#f1e8d2",-.6,3.45,1.4);for(let e of[-.19,.19])n.add(new Ue(.13,6,5),"#17110f",-.6+e,4.1,1.78);n.beam(-1.6,3.2,1.35,.4,4.5,1.35,.1,"#f1e8d2"),n.beam(.4,3.2,1.35,-1.6,4.5,1.35,.1,"#f1e8d2"),n.cyl(.12,.17,8.5,"#8a5a30",3.3,.8,-2.6,7),n.flag(3.3,8.6,-2.6,1.4,"#17171d",2.2),n.beam(3,1,2.6,3,5,2.6,.16,t),n.beam(3,4.9,2.6,3,4.4,5,.13,t),n.beam(3,4.4,4.9,3,2.6,4.9,.04,"#d9c9a0"),n.crate(3,2,4.9),n.crate(-3.3,.95,2.7),n.crate(-2.4,.95,3.2),n.barrel(-3.4,.95,1.6),n.barrel(1.6,.95,3),n.barrel(2.2,.95,2.4);for(let e=0;e<6;e++)n.add(new wn(.17,0),"#fff",jt(-.3,.4),1.1,jt(2.6,3.3),jt(0,3),0,0,0,n.gold);return n.lantern(-1.9,3.2,1.5,.2),n.lantern(.7,3.2,1.5,.2),n},watchtower(){let n=new ne;for(let t of[-1,1])for(let e of[-1,1])n.beam(t*2,-.5,e*2,t*1.1,11,e*1.1,.19,"#6b4529");for(let t=0;t<4;t++){let e=t*2.7+.3,i=2-e*.082,s=2-(e+2.6)*.082;for(let r of[-1,1])n.beam(-i,e,r*i,s,e+2.6,r*s,.09,"#855a34"),n.beam(r*i,e,i,r*s,e+2.6,-s,.09,"#855a34")}n.box(3.8,.3,3.8,"#93683c",0,11,0);for(let t of[-1,1])n.box(3.8,.7,.12,"#855a34",0,11.3,t*1.85),n.box(.12,.7,3.8,"#855a34",t*1.85,11.3,0);for(let t of[-1,1])for(let e of[-1,1])n.box(.16,2.3,.16,"#6b4529",t*1.6,11.3,e*1.6);return n.add(new ei(3.1,1.9,4),"#b98a4a",0,14.5,0,0,.785),n.lantern(0,13,0,.38),n.flag(0,15.2,0,2.2,"#c02336",1.7),n},dock(){let n=new ne;for(let t=0;t<40;t++)n.box(4.2+jt(-.15,.2),.18,.52,"#a3763f",jt(-.05,.05),0,t*.56,0,jt(-.02,.02),0,.12);for(let t=0;t<26;t++)n.box(.52,.18,3.4,"#a3763f",-7+t*.56,.02,20,0,0,0,.12);for(let t=0;t<6;t++)for(let e of[-2,2])n.cyl(.2,.22,6.4,"#5b3a24",e,-5.4,t*4+.5,7);for(let t of[-7,-4,4,7])for(let e of[18.5,21.6])n.cyl(.2,.22,6.4,"#5b3a24",t,-5.4,e,7);for(let[t,e]of[[-2,5],[2,11],[-2,16.5],[-6.8,21.4],[6.8,21.4]])n.cyl(.07,.09,2.2,"#3a3030",t,0,e,6),n.lantern(t,2.35,e,.22);n.box(.45,5,.45,"#6b4529",-5,.2,19.4),n.beam(-5,5,19.4,-8.6,7.2,20.6,.17,"#6b4529"),n.beam(-5,2.6,19.4,-7,6.1,20,.11,"#6b4529"),n.beam(-8.6,7.2,20.6,-8.6,3.4,20.6,.04,"#d8c08c"),n.crate(-8.6,2.5,20.6,1);for(let[t,e,i]of[[1.3,.2,14],[1.4,.2,13],[1.3,.9,13.5],[-1.4,.2,9],[4.6,.2,20.6],[5.3,.2,19.6]])n.crate(t,e,i,.8);for(let t of[7,7.8,8.6])n.barrel(1.4,.2,t);return n.barrel(3.2,.2,19.3),n.barrel(3.9,.2,19.2),n},shack(n=0){let t=new ne,e=jt(3,3.8),i=jt(2.7,3.2),s=jt(2,2.5),r=n%4===0;for(let a of[-1,1])for(let l of[-1,1])t.box(.24,1.6,.24,"#5b3a24",a*e*.45,-1,l*i*.45);t.box(e+.4,.18,i+1.3,"#93683c",0,.5,.45),t.frame(e,s,i,Qd[n%6],0,.65,0);let o=.65+s;return r&&(t.frame(e*.9,1.9,i*.95,Qd[(n+2)%6],.15,o,.1),o+=1.9,t.win(.15,o-1.4,i*.475+.12,0,.6,.75)),t.roof(e,i,jt(1.3,1.8),by[n%5],.1,o,0,.4,4,.06),t.box(.8,1.5,.1,"#4a2f1d",-e*.22,.65,i/2+.03),t.win(e*.22,1.3,i/2+.02),t.win(e/2+.02,1.3,0,Math.PI/2),t.box(1,.6,.08,"#b08048",-e*.1,1.6,-i/2-.04,0,0,.2),n%2?t.barrel(e/2+.5,0,.8):t.crate(e/2+.6,0,.7),n%3===0&&t.lantern(-e*.45,2.2,i/2+.35,.15),t},cannonBase(n=2.35,t=0){let e=new ne;for(let i=-2;i<7;i++)e.add(new ge(n+(6-i)*.05,n+(7-i)*.05,1,14),Yn(cr),0,i+.5,0,0,i*.3);e.cyl(n+.55,n+.1,.7,"#8f8069",0,7,0,14);for(let i=0;i<10;i++)e.box(.95,.85,.45,Yn(cr),Math.sin(i*.628)*(n+.3),7.7,Math.cos(i*.628)*(n+.3),0,i*.628);if(e.win(0,4.4,n+.13,0,.35,1),t)for(let i of[-.55,.55]){let s=Math.sin(i),r=Math.cos(i);e.box(.9,.55,1.4,"#6b4529",s*1.2,7.7,r*1.2,0,i),e.add(new ge(.24,.38,3,10),"#26262c",s*2.1,8.6,r*2.1,1.48,i,0)}return e.flag(0,7.7,-n+.5,4.4,"#1b1b22",1.8),e},plantation(){let n=new ne;for(let t=-3;t<=3;t++)n.box(9.6,.22,.55,"#7a5230",0,-.05,t*1.1);for(let[t,e]of[[-5,-4],[5,-4],[-5,4],[5,4],[0,4],[0,-4]])n.box(.2,1.1,.2,"#6b4529",t*.97,0,e*.97);for(let t of[-3.9,3.9])n.box(9.7,.12,.1,"#93683c",0,.75,t);return n.frame(2.4,1.7,2,"#e9a35c",-3.4,.1,-2.6),n.roof(2.4,2,1.1,"#b98a4a",-3.4,1.8,-2.6,.35,3),n.win(-3.1,.8,-1.58),n.crate(-1.6,0,-3.1),n.crate(-1.5,0,-2.3,.6),n},banana(){let n=new ne;n.box(7.6,.16,7.6,"#6d5a30",0,-.06,0);for(let[t,e]of[[-3.8,-3.8],[3.8,-3.8],[-3.8,3.8],[3.8,3.8],[0,-3.8],[-3.8,0],[3.8,0]])n.box(.2,1,.2,"#6b4529",t,0,e);for(let t of[-1,1])n.box(.1,.12,7.6,"#93683c",t*3.8,.7,0);return n.box(7.6,.12,.1,"#93683c",0,.7,-3.8),n.frame(2,1.5,1.8,"#9fd0b8",-2.3,.1,2.2),n.roof(2,1.8,.9,"#b98a4a",-2.3,1.6,2.2,.35,3),n.crate(-.5,0,2.6),n.crate(.3,0,2.9,.6),n.add(new Ue(.34,7,5).scale(1.2,.7,1),"#f2cf3a",-.5,.95,2.6),n},gate(){let n=new ne;for(let t of[-1,1]){for(let e=-2;e<6;e++)n.box(2,1,2.3,Yn(cr),t*2,e,0);n.box(2.4,.3,2.7,"#8f8069",t*2,6,0),n.win(t*2,4,1.17,0,.4,.9),n.lantern(t*1.3,3.1,1.5,.2),n.add(new ei(1.6,2,4),"#a5302f",t*2,7.3,0,0,.785)}n.box(2.2,1.6,1.9,"#ad9c82",0,4,0),n.box(2.4,.3,2.2,"#8f8069",0,5.6,0);for(let t=-2;t<=2;t++)n.box(.1,1.2,.1,"#3a3030",t*.42,3.05,.5);n.add(new Ue(.45,10,8),"#f4ead2",0,4.9,1.02),n.box(.45,.3,.35,"#f4ead2",0,4.3,1.1);for(let t of[-1,1])n.add(new Ue(.12,6,5),"#17131a",t*.17,4.9,1.42),n.beam(-t*.85,4.2,1.04,t*.85,5.35,1.04,.08,"#f4ead2");return n},wall(){let n=new ne;for(let t=-3;t<4;t++)n.box(1.02,1,2,Yn(cr),-.5,t,0),n.box(1.02,1,2,Yn(cr),.5,t,0);n.box(2.04,.2,2.12,"#8f8069",0,4,0);for(let t of[-.72,.72])for(let e of[-.8,.8])n.box(.5,.7,.4,Yn(cr),t,4.2,e);return n},cannonGun(){let n=new ne;n.box(1,.55,1.6,"#6b4529",0,0,0),n.add(new ge(.26,.4,3.1,10),"#26262c",0,.85,.8,1.5);for(let t of[-1,1])n.add(new ge(.35,.35,.18,10),"#3b2a1c",t*.6,.3,.3,0,0,Math.PI/2);return n},rowboat(){let n=new ne;n.add(new Ue(1,10,6,0,6.3,Math.PI/2,Math.PI/2).scale(.8,.75,1.9),"#a86b3a",0,.55,0),n.box(1.2,.1,.3,"#d4a566",0,.4,.5),n.box(1.2,.1,.3,"#d4a566",0,.4,-.5);for(let t of[-1,1])n.beam(t*.6,.6,0,t*2,.1,-.5,.05,"#d4a566");return n},rubble(){let n=new ne;for(let t=0;t<16;t++)n.box(jt(.3,1.1),jt(.2,.6),jt(.3,1.1),Yn(["#8c8074","#5b3a24","#6e6a68","#93683c","#3a3030"]),jt(-2,2),-.1,jt(-2,2),jt(-.4,.4),jt(0,3),jt(-.4,.4));return n},scaffold(){let n=new ne;for(let t of[-1,1])for(let e of[-1,1])n.cyl(.035,.035,1,"#a87a44",t*.5,0,e*.5,5);for(let t of[.35,.75])for(let e of[-.5,.5])n.box(1,.015,.03,"#c79a4e",0,t,e),n.box(.03,.015,1,"#c79a4e",e,t,0);return n}};function ro({L:n=15,W:t=4.2,hull:e="#6b3f26",band:i="#d9a441",sail:s="#24222b",flag:r="#1b1b22",skull:o=!0,masts:a=3}){let l=new ne,c=16,h=[];for(let u=0;u<=c;u++){let d=u/c,f=(d-.5)*n,p=t/2*Math.pow(Math.sin(Math.PI*vt(d*.86+.13,0,1)),.55)*(d>.985?.05:1),x=2.2+Math.pow(Math.abs(d-.52)*2,2)*1.2+(d<.24?1.2:0);h.push([[f,-.9,0],[f,-.2,p*.72],[f,1.2,p],[f,1.6,p*1.01],[f,x,p*.9]])}for(let u=0;u<c;u++)for(let d=0;d<4;d++)for(let f of[1,-1]){let p=h[u][d],x=h[u+1][d],g=h[u+1][d+1],m=h[u][d+1],M=y=>[y[0],y[1],y[2]*f],b=new me;b.setAttribute("position",new Bt([p,x,g,p,g,m].flatMap(M),3)),l.add(b,d===2?i:e,0,0,0,0,0,0,.05)}l.box(n*.84,.15,t*.8,"#a3763f",-.2,1.75,0),l.box(n*.2,1.3,t*.74,e,-n*.385,1.9,0),l.box(n*.22,.15,t*.8,"#a3763f",-n*.385,3.2,0);for(let u of[-.9,0,.9])l.win(-n*.5-.03,2.2,u*t*.24,-Math.PI/2,.5,.6);for(let u=0;u<5;u++)for(let d of[1,-1])l.add(new ge(.14,.17,.9,7),"#1c1c20",-n*.22+u*n*.12,1.05,d*t*.52,Math.PI/2);return l.beam(n*.42,2.6,0,n*.7,4.6,0,.13,"#8a5a30"),l.lantern(-n*.53,4.2,0,.26),(a===3?[-.27,.03,.3]:[.04]).forEach((u,d)=>{let f=a===3?[8.5,11.5,9.5][d]:9,p=u*n;l.cyl(.1,.2,f,"#8a5a30",p,1.8,0,8);for(let[x,g,m]of[[.3,1.55,.36],[.68,1.15,.27]]){let M=t*g,b=f*m,y=new gi(M,b,8,6),I=y.attributes.position;for(let E=0;E<I.count;E++){let A=I.getX(E)/M*2,R=I.getY(E)/b*2;I.setZ(E,(1-A*A*.7)*(1-R*R)*.95),I.setX(E,I.getX(E)*(1-R*.1))}l.add(y,s,p+.15,1.8+f*x+b/2,0,0,Math.PI/2,0,.03),l.beam(p,1.8+f*x+b,-M*.5,p,1.8+f*x+b,M*.5,.08,"#8a5a30")}for(let x of[1,-1])l.beam(p-.8,2.2,x*t*.46,p,f*.95+1.8,0,.025,"#2e2620");l.flag(p,1.8+f,0,1.2,r,1.5)}),l}var oo=new ne;for(let n=0;n<6;n++)oo.add(new ge(.15-n*.01,.2-n*.012,.95,6),n%2?"#9a7348":"#84603b",n*n*.035,n*.88+.4,0,0,0,-.07*n);for(let n=0;n<9;n++){let t=new gi(2.9,.75,6,2),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i)/2.9+.5,r=e.getY(i);e.setXYZ(i,s*2.7,Math.sin(s*2.5)*.85-s*s*1.75-Math.abs(r)*.5,r*(Math.sin(Math.min(1,s*1.15+.12)*2.95)+.05))}oo.add(t,n%2?"#4f9a3a":"#3b8434",1,5.25,0,0,n*.698,0,.1)}for(let n=0;n<3;n++)oo.add(new $n(.17,0),"#5a3a22",1+Math.cos(n*2.1)*.22,5.05,Math.sin(n*2.1)*.22);var Za=new ne;Za.cyl(.14,.24,1.6,"#6b4a2e");for(let[n,t,e,i,s,r=1]of[[0,2.3,0,1.2,"#2f7d38"],[.8,1.9,.3,.85,"#3d8f3c",0],[-.7,2,-.4,.9,"#27692f",0],[.1,3.1,-.1,.8,"#4a9c40"]])Za.add(new $n(i*(r?1:1.12),r),s,n,t,e);var ja=new ne;for(let n=0;n<5;n++)ja.cyl(.05,.06,jt(1.4,2),n%2?"#a9c24c":"#7fae3c",jt(-.25,.25),0,jt(-.25,.25),4,jt(-.15,.15),0,jt(-.15,.15));for(let n=0;n<6;n++)ja.box(.1,.05,1.1,"#93c24a",0,1.3+n*.1,0,.6,n,0);var ao=new ne;ao.cyl(.12,.2,1.7,"#8aa04a",0,0,0,6);for(let n=0;n<7;n++){let t=new gi(1.7,.62,4,2),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=e.getX(i)/1.7+.5,r=e.getY(i);e.setXYZ(i,s*1.6,Math.sin(s*2.4)*.7-s*s*.7-Math.abs(r)*.3,r*(Math.sin(Math.min(1,s+.15)*2.8)+.1))}ao.add(t,n%2?"#7cc043":"#5aa637",0,1.65,0,0,n*.9,0,.08)}for(let n=0;n<6;n++)ao.add(new ei(.08,.36,5),"#f7d23e",.3+Math.cos(n*1.05)*.13,1.32-n%2*.16,.12+Math.sin(n*1.05)*.13,.3,0,2.8);var wy={tavern:[0,-1,.86],distillery:[-.9,0,.84],barracks:[0,-1.2,.96],lumber:[1.4,0,.74],fishing:[0,-1.2,.85],mansion:[0,0,1],shack:[0,-.2,.95]},Ka=Gt,lo=P,Sy={villager:[["#c8453a","#e8dcc0","#3f6f9e","#d9a441","#5a8a4a"],"straw"],musketeer:[["#1f8f8a"],"tricorn","musket"],cutlass:[["#b3282d"],"bandana","cutlass"],militia:[["#8a6a3c"],"straw","fork"],rat:[["#2c2836"],"hood"],marine:[["#f4e7b0"],"shako","musket"],sailor:[["#e9eef5"],"cap","cutlass"]};function Ty(){let t=new Uint8Array(262144),e=512/64;for(let s=0;s<512;s++)for(let r=0;r<512;r++){let o=r/e,a=s/e,l=Math.floor(o),c=Math.floor(a),h=ni(0,1,o-l),u=ni(0,1,a-c),d=(f,p)=>Le(f%64,p%64);t[s*512+r]=255*Kt(Kt(d(l,c),d(l+1,c),h),Kt(d(l,c+1),d(l+1,c+1),h),u)}let i=new tn(t,512,512,rr);return i.wrapS=i.wrapT=Vi,i.minFilter=_n,i.magFilter=Mi,i.generateMipmaps=!0,i.unpackAlignment=1,i.needsUpdate=!0,i}var Ja=class{constructor(t="medium"){let e=this.renderer=new xa({antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Ua,e.toneMapping=Jr,e.toneMappingExposure=1.02,this.el=e.domElement,this.el.id="world",this.scene=new Vr,this.scene.fog=new ya("#f3b98c",130,420),this.camera=new We(36,1,1,1200),this.cam={x:3,z:12,dist:88,yaw:.12,pitch:.62},this.now={...this.cam},this.shake=0,this.time=0,this.mood=0,this.meshes=new Map,this.shipM=new Map,this.boatM=new Map,this.kits={},this.corpses=[],this.parts=[],this.tracers=[],this.rubbles=[],this.fx=new Si,this.scene.add(this.fx),this.light(),this.sky(),this.terrain(),this.water(),this.volcano(),this.plants(),this.veins(),this.clouds(),this.people(),this.overlays(),this.decor(),this.thumbs(),this.quality(t),addEventListener("resize",()=>this.resize())}light(){let t=this.SUN=new lo(75,52,48),e=this.sun=new Kr("#ffd09a",3.6);e.position.copy(t),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-85,right:85,top:75,bottom:-70,near:1,far:260}),e.shadow.bias=-4e-4,e.shadow.normalBias=.12,this.hemi=new jr("#a9cdf2","#7a6548",1.25),this.scene.add(e,this.hemi);let i=(s,r,o,a,l,c="#ff9b45")=>{let h=new Ia(c,a,l,1.8);return h.position.set(s,r,o),this.scene.add(h),h};i(ys.x,ce(25,-14)+3.5,-5,50,18),this.crater=i(on,38,an+2,420,34,"#ff5a1a"),i(1,4.2,47,22,11),this.tavernL=i(0,-50,0,0,13),this.blast=i(0,-50,0,0,24,"#ffb060")}sky(){this.skyU={mood:{value:0},night:{value:0}},this.nightK=0;let t=new ue(new Ue(700,40,24),new pe({side:Je,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float mood;uniform float night;void main(){float y=max(p.y,0.);
        vec3 c=mix(vec3(.95,.50,.27),vec3(.86,.42,.36),smoothstep(0.,.10,y));c=mix(c,vec3(.30,.36,.56),smoothstep(.07,.27,y));c=mix(c,vec3(.07,.17,.36),smoothstep(.22,.7,y));
        vec3 d=mix(vec3(.62,.26,.16),vec3(.20,.13,.19),smoothstep(0.,.16,y));d=mix(d,vec3(.05,.06,.12),smoothstep(.12,.5,y));
        vec3 nt=mix(vec3(.10,.16,.27),vec3(.012,.025,.07),smoothstep(0.,.35,y));
        vec3 g=floor(p*150.);float st=fract(sin(dot(g,vec3(12.9,78.2,37.7)))*43758.5);nt+=vec3(.9,.95,1.)*step(.9965,st)*smoothstep(.03,.2,y)*(.4+.6*fract(st*999.));
        float mn=dot(p,normalize(vec3(-.45,.38,-.8)));nt+=vec3(.95,.95,.82)*smoothstep(.9988,.9991,mn)+vec3(.12,.16,.22)*smoothstep(.97,1.,mn);
        gl_FragColor=vec4(mix(mix(c,d,mood),nt,night),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`}));t.renderOrder=-1,this.scene.add(t)}terrain(){let t=new gi(190,150,230,182);t.rotateX(-Math.PI/2);let e=t.attributes.position;for(let u=0;u<e.count;u++){let d=e.getX(u)+(Le(u,1)-.5)*.35,f=e.getZ(u)+(Le(u,2)-.5)*.35;e.setXYZ(u,d,ce(d,f),f)}let i=[],s=t.index.array;for(let u=0;u<s.length;u+=3)Math.max(e.getY(s[u]),e.getY(s[u+1]),e.getY(s[u+2]))>-1.2&&i.push(s[u],s[u+1],s[u+2]);t.setIndex(i),t=t.toNonIndexed(),t.deleteAttribute("uv"),t.computeVertexNormals();let r=t.attributes.position,o=t.attributes.normal,a=new Float32Array(r.count*3),l=new gt,c=new gt;for(let u=0;u<r.count;u+=3){let d=(r.getX(u)+r.getX(u+1)+r.getX(u+2))/3,f=(r.getY(u)+r.getY(u+1)+r.getY(u+2))/3,p=(r.getZ(u)+r.getZ(u+1)+r.getZ(u+2))/3,x=fr(d*.16,p*.16),g=Math.hypot(d-on,p-an);l.set("#5f9a38").lerp(c.set("#8fb845"),ni(.35,.65,x)).lerp(c.set("#2f7436"),ni(5,15,f)*.8),mr(d,p)&&l.lerp(c.set("#5d5a26"),.55),l.lerp(c.set("#8d7b64"),ni(.8,.62,o.getY(u))*.9),l.lerp(c.set("#4a3f42"),ni(17,26,f+x*7)*(g<40?1:0)),l.lerp(c.set("#2a2226"),ni(27,34,f)*(g<14?1:0)),l.lerp(c.set("#f0d79c"),ni(2,1.2,f+(x-.5))),l.lerp(c.set("#c9a068"),ni(1.7,1,pr(d,p)+(x-.5)*.8)*.9),l.multiplyScalar(1+(Le(u,5)-.5)*.1);for(let m=0;m<3;m++)l.toArray(a,(u+m)*3)}t.setAttribute("color",new Ie(a,3));let h=new ue(t,so);h.receiveShadow=h.castShadow=!0,this.scene.add(h)}water(){let t=this.SUN,e=256,i=new Uint16Array(e*e);for(let o=0;o<e;o++)for(let a=0;a<e;a++)i[o*e+a]=Bd.toHalfFloat(ce((a+.5)/e*190-95,(o+.5)/e*150-75));let s=new tn(i,e,e,rr,$e);s.minFilter=s.magFilter=Mi,s.needsUpdate=!0;let r=new ue(new gi(1600,1600).rotateX(-Math.PI/2),new pe({uniforms:{t:{value:3},hm:{value:s},sun:{value:t.clone().normalize()},mood:{value:0},night:{value:0},nm:{value:Ty()}},vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec3 w;uniform float t;uniform sampler2D hm;uniform vec3 sun;uniform float mood;uniform float night;uniform sampler2D nm;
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
      }`}));this.waterU=r.material.uniforms,this.scene.add(r)}volcano(){let t=new li({color:new gt(4.2,.95,.12),side:pi}),e=this.scene;this.lava=t;let i=new ue(new Ta(6.2,24).rotateX(-Math.PI/2),t);i.position.set(on,30.6,an),e.add(i);for(let[s,r,o]of[[1.05,25,1.25],[1.75,17,.8]]){let a=[],l=[],c=s;for(let u=0;u<=90;u++){let d=u/90,f=Kt(7.2,r,d);c=s+Math.sin(d*9)*.09+Math.sin(d*21)*.02;let p=on+Math.cos(c)*f,x=an+Math.sin(c)*f,g=o*(1-d*.7)*(1+.18*Math.sin(u*.5)),m=-Math.sin(c),M=Math.cos(c);for(let b of[-1,0,1]){let y=p+m*g*b,I=x+M*g*b;a.push(y,Math.max(ce(y,I),ce(p,x))+.25,I)}if(u){let b=u*3;l.push(b-3,b,b-2,b-2,b,b+1,b-2,b+1,b-1,b-1,b+1,b+2)}}let h=new me;h.setAttribute("position",new Bt(a,3)),h.setIndex(l),e.add(new ue(h,t))}}scatter(t,e,i=hr){let s=new Ii(t.geometry(),i,e.length),r=new _e,o=new gt;return e.forEach(([a,l,c,h=0],u)=>{r.position.set(a,ce(a,l)-.1,l),r.rotation.set(h,Le(u,3)*6.28,h),r.scale.setScalar(c),r.updateMatrix(),s.setMatrixAt(u,r.matrix);let d=.8+Le(u,4)*.4;s.setColorAt(u,o.setRGB(d,d,d))}),s.castShadow=s.receiveShadow=!0,this.scene.add(s),s}veins(){let t=(s,r,o)=>{let a=new Ii(s,r,o);return a.castShadow=!0,a.visible=!1,this.scene.add(a),a},e=new _e,i=30*fo.length;this.oreM=[t(new wn(.55,0),new Xn({color:"#75695f",flatShading:!0}),i),t(new ir(.26,0),Lh,i)],this.ore=[],fo.forEach(([s,r,o,a],l)=>{for(let c=0;c<30;c++){let h=Le(c,l+20)*6.28,u=Math.sqrt(Le(l+30,c))*o*.8,d=s+Math.cos(h)*u,f=r+Math.sin(h)*u,p=ce(d,f),x=p<.8||Le(c,l+50)>.4+a*.6?0:.7+Le(c,l+40)*.8,g=l*30+c;this.ore.push([d,f]),e.position.set(d,p+.1,f),e.rotation.set(c,c*2,0),e.scale.setScalar(x),e.updateMatrix(),this.oreM[0].setMatrixAt(g,e.matrix),e.position.y+=.5*x,e.position.x+=.25,e.updateMatrix(),this.oreM[1].setMatrixAt(g,e.matrix)}})}reset(t){for(let e of[this.meshes,this.shipM,this.boatM]){for(let i of e.values())this.scene.remove(i),i.scaf&&this.scene.remove(i.scaf);e.clear()}for(let e of[...this.rubbles,...this.beached])this.scene.remove(e);this.rubbles=[],this.beached=[],this.corpses=[],this.eye=null,this.resKey=null;for(let e of this.oreM)e.visible=t.mission>=2}plants(){this.palmM=this.scatter(oo,xs),this.treeM=this.scatter(Za,Kn,so)}clearTrees(t){let e=new Ka().makeScale(0,0,0);for(let[i,s]of[[Kn,this.treeM],[xs,this.palmM],[this.ore,this.oreM[0]],[this.ore,this.oreM[1]]]){let r=!1;i.forEach((o,a)=>{Math.abs(o[0]-t.x)<t.w/2+1.3&&Math.abs(o[1]-t.z)<t.d/2+1.3&&(s.setMatrixAt(a,e),r=!0)}),r&&(s.instanceMatrix.needsUpdate=!0)}}clouds(){let t=[];[[-190,62,-330,1.5],[150,70,-350,1.7],[40,88,-380,1.2],[235,48,-330,1.1],[-60,50,-400,1.2],[-320,70,-100,1.6],[320,66,40,1.4],[-120,74,360,1.5],[160,60,340,1.3]].forEach(([s,r,o,a],l)=>{for(let c=0;c<16;c++){let h=Le(c,l),u=Le(l+9,c),d=1-Math.abs(c%8-3.5)/4.4,f=c>7?1:0;t.push([s+(c%8-3.5)*9*a+(h-.5)*7,r+f*d*5*a+(u-.5)*3,o+(u-.5)*16,(6+h*5)*a*(.45+d*.65)])}}),this.cloudMat=new Sn({color:"#ffd8c0",emissive:"#c8705c",emissiveIntensity:.35,roughness:1,fog:!1,flatShading:!1});let e=new Ii(new $n(1,3),this.cloudMat,t.length),i=new _e;t.forEach(([s,r,o,a],l)=>{i.position.set(s,r,o),i.scale.set(a*1.25,a*.72,a),i.updateMatrix(),e.setMatrixAt(l,i.matrix)}),e.frustumCulled=!1,this.scene.add(e)}people(){let t=(e,i=220,s=!1)=>{let r=new ne;e(r);let o=new Ii(r.geometry(),so,i);return o.castShadow=!0,o.frustumCulled=!1,o.count=0,s&&o.setColorAt(0,new gt("#fff")),this.scene.add(o),o};this.P={torso:t(e=>{e.cyl(.17,.24,.44,"#fff",0,.36,0,8),e.box(.4,.07,.3,"#4a3020",0,.4,0,0,0,0,0)},220,!0),head:t(e=>{e.add(new Ue(.17,9,7),"#d19a6c",0,.95,0)}),leg:t(e=>e.box(.13,.38,.15,"#4b3a30",0,-.36,0),440),arm:t(e=>{e.box(.1,.34,.12,"#fff",0,-.33,0,0,0,0,0),e.box(.1,.09,.11,"#d19a6c",0,-.41,0)},440,!0),straw:t(e=>{e.cyl(.31,.31,.04,"#e3c474",0,1.03,0,10),e.cyl(.11,.17,.16,"#e3c474",0,1.05,0,8)}),tricorn:t(e=>{e.add(new ge(.32,.24,.1,3),"#1d1b22",0,1.07,0,0,Math.PI),e.cyl(.12,.17,.12,"#1d1b22",0,1.08,0,8)}),hood:t(e=>{e.add(new ei(.27,.5,8),"#2c2836",0,1.02,-.03),e.cyl(.2,.36,.5,"#2c2836",0,.34,-.02,8)},4),bandana:t(e=>{e.add(new Ue(.185,9,5,0,6.3,0,1.4),"#e8b62e",0,.98,0),e.box(.08,.16,.05,"#e8b62e",.05,.82,-.17)}),shako:t(e=>{e.cyl(.19,.17,.27,"#27366b",0,1.02,0,9),e.cyl(.2,.2,.04,"#e8c34a",0,1.27,0,9),e.cyl(.03,.05,.16,"#d3202c",0,1.3,0,5)}),cap:t(e=>{e.cyl(.2,.17,.1,"#d3202c",0,1.05,0,9)}),musket:t(e=>{e.box(.05,.07,.95,"#6b4529",0,0,.1),e.cyl(.02,.025,.8,"#33343a",0,-.4,.55,6,Math.PI/2)}),cutlass:t(e=>{e.box(.035,.08,.62,"#dfe5ea",0,0,.36),e.box(.12,.12,.05,"#d9a441",0,-.02,.05)}),fork:t(e=>{e.box(.04,.04,1.2,"#8a5a30",0,0,.3);for(let i of[-.09,0,.09])e.box(.02,.02,.25,"#555",i,0,1)}),hammer:t(e=>{e.box(.04,.04,.45,"#8a5a30",0,0,.2),e.box(.18,.1,.1,"#777c84",0,-.03,.42)}),rod:t(e=>e.box(.025,.025,1.5,"#8a5a30",0,0,.7),40),rum:t(e=>{e.cyl(.19,.19,.42,"#8a5a30",0,-.21,0,9),e.cyl(.205,.205,.05,"#3b3230",0,.08,0,9),e.cyl(.205,.205,.05,"#3b3230",0,-.13,0,9)}),sugar:t(e=>e.add(new Ue(.24,7,5).scale(1.2,.8,1),"#f1e8d2",0,0,0)),timber:t(e=>{for(let i of[-.12,.1])e.add(new ge(.09,.09,1.1,7),"#9a6a3a",i,0,0,Math.PI/2)}),gold:t(e=>{e.box(.42,.22,.32,"#7d5230",0,-.12,0);for(let[i,s]of[[-.1,0],[.09,.05],[0,-.07]])e.add(new wn(.11,0),"#ffc93a",i,.13,s)}),fruit:t(e=>{e.box(.42,.2,.3,"#a87a44",0,-.12,0);for(let i of[-.12,0,.12])e.add(new ei(.06,.34,5),"#f7d23e",i,.1,0,1.2)}),food:t(e=>{e.box(.42,.2,.3,"#a87a44",0,-.12,0);for(let i of[-.1,.08])e.add(new ei(.07,.34,4),"#a9c4d4",i,.1,0,1.3)})},this.tmp={a:new Ka,b:new Ka,c:new Ka,q:new Ti,e:new ti,v:new lo,s:new lo,col:new gt}}inst(t,e,i){let s=this.P[t];s.count>=s.instanceMatrix.count||(s.setMatrixAt(s.count,e),i&&s.setColorAt(s.count,this.tmp.col.set(i)),s.count++)}joint(t,e,i,s,r,o=0){let a=this.tmp;return a.b.makeRotationFromEuler(a.e.set(r,0,o)),a.b.setPosition(e,i,s),a.c.multiplyMatrices(t,a.b)}person(t,e,i,s,r,o,a=0){let l=this.tmp,c=Sy[t],h=e.nat&&e.nat!=="spain"?Xt[e.nat].coat:c[0][(e.look||0)%c[0].length],u=1.8,d=e.walk&&!a,f=this.time*(t==="villager"?9:11)+e.id*1.7,p=d?Math.sin(f):0;l.q.setFromEuler(l.e.set(-a*1.5,o,0,"YXZ")),l.a.compose(l.v.set(i,s+(d?Math.abs(Math.cos(f))*.06:0)+a*.15,r),l.q,l.s.setScalar(u));let x=l.a;this.inst("torso",x,h),this.inst("head",x),this.inst(c[1],x),this.inst("leg",this.joint(x,.09,.38,0,p*.75)),this.inst("leg",this.joint(x,-.09,.38,0,-p*.75));let g=-p*.6,m=p*.6,M=c[2],b=this.simTime-(e.swing??-9);e.carry?(g=m=-2.75,this.inst(e.carry,this.joint(x,0,1.32,0,0)),M=null):e.act==="melee"?m=b<.3?-2.4+b*6:-1.6:e.act==="aim"?m=g=-1.5:M==="musket"?m=-.95:e.act==="hammer"||e.act==="chop"?(m=-1.4+Math.sin(this.time*8+e.id)*.9,M="hammer"):e.act==="fish"&&(m=g=-1.1+Math.sin(this.time*1.5+e.id)*.15,M="rod"),this.inst("arm",this.joint(x,.23,.78,0,g,.1),h);let y=this.joint(x,-.23,.78,0,m,-.1);this.inst("arm",y,h),M&&!a&&(l.b.makeRotationX(e.act==="aim"?1.5:M==="musket"?-.2:1.1),l.b.setPosition(0,-.36,0),l.b.premultiply(y),this.inst(M,l.b))}overlays(){let t=(l,c)=>new li({color:l,transparent:!0,opacity:c,depthWrite:!1,side:pi,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4}),e=(l,c,h)=>{let u=new Ii(l,c,h);return u.count=0,u.frustumCulled=!1,this.fx.add(u),u},i=new Ea(.42,.56,18).rotateX(-Math.PI/2);this.rings=e(i,t("#8dff6a",.95),80),this.foeRings=e(i,t("#ff3b2e",.75),120),this.cellsOK=e(new gi(1.86,1.86).rotateX(-Math.PI/2),t("#6dff7a",.45),300),this.cellsBad=e(new gi(1.86,1.86).rotateX(-Math.PI/2),t("#ff4a3a",.5),300),this.ballM=new Ii(new Ue(.34,10,8),new Sn({color:"#1a1a1e",roughness:.5}),40),this.ballM.count=0,this.ballM.frustumCulled=!1,this.scene.add(this.ballM),this.loops={};for(let[l,c]of[["range","#ffe28a"],["soil","#ffe28a"],["pick","#ffffff"]]){let h=new me;h.setAttribute("position",new Ie(new Float32Array(291),3));let u=new wa(h,new Xr({color:c,fog:!1,depthTest:!1,transparent:!0,opacity:.9}));u.frustumCulled=!1,u.visible=!1,this.fx.add(u),this.loops[l]=u}this.arrow=new ue(new ei(.9,2,4).rotateX(Math.PI),new li({color:new gt(2.4,1.7,.3),fog:!1})),this.arrow.visible=!1,this.fx.add(this.arrow),this.flags=[];let s=new ne;s.flag(0,0,0,3.2,"#ffffff",1.4),this.flagKit=s;for(let l=0;l<9;l++){let c=s.group();c.visible=!1,this.scene.add(c),this.flags.push(c)}this.ghostMat=new li({color:"#8dff9a",transparent:!0,opacity:.45,depthWrite:!1});let r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d");for(let l=0;l<26;l++){let c=l*2.4,h=30*Math.sqrt(l/26),u=64+Math.cos(c)*h,d=64+Math.sin(c)*h,f=o.createRadialGradient(u,d,0,u,d,30),p=255-Math.max(0,d-50)*1.6|0;f.addColorStop(0,`rgba(${p},${p},${p},.34)`),f.addColorStop(1,`rgba(${p},${p},${p},0)`),o.fillStyle=f,o.fillRect(0,0,128,128)}let a=new Sa(r);a.colorSpace=fi;for(let l=0;l<340;l++){let c=new _a(new Wr({map:a,transparent:!0,depthWrite:!1,fog:!1}));c.visible=!1,this.fx.add(c),this.parts.push({s:c,life:0})}this.partI=0;for(let l=0;l<24;l++){let c=new ue(new Ei(.05,.05,1),new li({color:new gt(3,2.2,1),transparent:!0}));c.visible=!1,this.fx.add(c),this.tracers.push({m:c,t:0})}}puff(t,e,i,s={}){let r=this.parts[this.partI=(this.partI+1)%this.parts.length],o=a=>(Math.random()-.5)*a;Object.assign(r,{life:s.life||2,max:s.life||2,vx:(s.vx||0)+o(s.spread||.5),vy:(s.vy??1.2)+o(.4),vz:(s.vz||0)+o(s.spread||.5),r0:s.r0||.8,r1:s.r1||2.4,op:s.op||.7,g:s.g||0}),r.s.position.set(t+o(s.jit||.4),e,i+o(s.jit||.4)),r.s.material.color.set(s.color||"#cfc4bb"),s.hot&&r.s.material.color.multiplyScalar(s.hot),r.s.material.blending=s.add?Zs:zn,r.s.material.rotation=Math.random()*6,r.s.visible=!0}loop(t,e,i,s,r=s){let o=this.loops[t];if(!s){o.visible=!1;return}let a=o.geometry.attributes.position;for(let l=0;l<97;l++){let c=l/96*Math.PI*2,h=e+Math.cos(c)*s,u=i+Math.sin(c)*r;a.setXYZ(l,h,Math.max(.2,ve(h,u))+.35,u)}a.needsUpdate=!0,o.visible=!0}model(t,e=0){let i=t+(t==="shack"?e%6:"");this.kits[i]||(this.kits[i]=t==="shack"?nn.shack(e%6):t==="cannon"?nn.cannonBase():nn[t]());let s=this.kits[i].group(),r=new Si,o=wy[t];o&&(s.position.set(o[0],0,o[1]),s.scale.setScalar(o[2])),r.add(s);let a=qt[t];if(["tavern","distillery","barracks","mansion","lumber"].includes(t)){let h=new ue(this.box1||=new Ei(1,1,1),this.stone||=new Sn({color:"#8c8074",roughness:.95}));h.scale.set(a.w*.94,3,a.d*.9),h.position.y=-1.52,h.receiveShadow=!0,r.add(h)}if(t==="goldmine"){let h=new ue(this.box1||=new Ei(1,1,1),this.dirt||=new Xn({color:"#7b6a57"}));h.scale.set(6,7,6),h.position.y=-3.5,h.receiveShadow=h.castShadow=!0,r.add(h)}if(t==="plantation"){this.caneG||=ja.geometry();let h=[];for(let f=-3;f<=3;f++)for(let p=0;p<11;p++){let x=-4.6+p*.9,g=f*1.1;x<-1&&g<-1||h.push([x,g])}let u=new Ii(this.caneG,hr,h.length),d=new _e;h.forEach(([f,p],x)=>{d.position.set(f+(Le(x,7)-.5)*.3,0,p),d.rotation.y=x,d.scale.setScalar(.8+Le(x,8)*.35),d.updateMatrix(),u.setMatrixAt(x,d.matrix)}),u.castShadow=u.receiveShadow=!0,r.add(u)}if(t==="banana"){this.banG||=ao.geometry();let h=[[-2.4,-2.5],[-.2,-2.7],[2.2,-2.4],[-2.6,-.4],[-.1,-.3],[2.5,.1],[2.3,2.4]],u=new Ii(this.banG,hr,h.length),d=new _e;h.forEach(([f,p],x)=>{d.position.set(f,0,p),d.rotation.y=x*1.7,d.scale.setScalar(1.15+Le(x,9)*.4),d.updateMatrix(),u.setMatrixAt(x,d.matrix)}),u.castShadow=u.receiveShadow=!0,r.add(u)}if(t==="cannon"){this.kits.gun||=nn.cannonGun();let h=this.kits.gun.group();h.position.y=7.7,r.add(h),r.gun=h}let l=new Si,c=t==="gate"?1:t==="plantation"||t==="banana"?.94:.85;return r.scale.set(c,.85,c),l.add(r),l.gun=r.gun,l}decor(){let t=(r,o,a,l,c,h=1)=>{let u=r.group();return u.position.set(o,a,l),u.rotation.y=c,u.scale.setScalar(h),this.scene.add(u),u};t(nn.dock(),2,1.35,27,0),this.pirate=t(ro({}),17,0,43.5,-.62),this.sloop=t(ro({L:9,W:2.8,hull:"#8a5a34",band:"#4fa79c",sail:"#f3e3c0",flag:"#c02336",masts:1}),-12,0,43,2.5),this.spanish=ro({hull:"#4a3530",band:"#e8dcc0",sail:"#f7ecd6",flag:"#c9252b"}),this.boatKit=nn.rowboat(),this.rubbleKit=nn.rubble(),this.scaffoldKit=nn.scaffold(),this.fleet={},this.merchant=t(this.spanish,-6,0,78,1.35,.95),this.merchant.visible=!1,this.beached=[],this.wallM=new Ii(nn.wall().geometry(),so,700),this.wallM.count=0,this.wallM.castShadow=this.wallM.receiveShadow=!0,this.wallM.frustumCulled=!1,this.wallM.setColorAt(0,new gt("#fff")),this.scene.add(this.wallM);let e=new ne,i=(r,o,a)=>{let l=ce(r,o);a((c,h,u,d,f=0,p=0,x=0,...g)=>e.box(c*1.3,h*1.3,u*1.3,d,r+f*1.3,l+p*1.3,o+x*1.3,...g),r,l,o)};for(let[r,o,a]of[[6.5,14.5,"#d9534a"],[7,10.6,"#3f8fb5"]])i(r,o,l=>{for(let c of[-1,1])for(let h of[-.6,.6])l(.1,1.7,.1,"#6b4529",c,0,h);l(2.3,.12,1.5,"#a87a44",0,.8,0);for(let c=0;c<5;c++)l(.48,.06,1.8,c%2?"#fff3dc":a,-.96+c*.48,1.72,0,.12);for(let c=0;c<4;c++)l(.3,.22,.3,["#e8b62e","#7fae3c","#d9534a","#e88a3c"][c],-.8+c*.5,.92,0)});i(-3,14.6,r=>{r(1.6,.15,1,"#93683c",0,.5,0);for(let o of[-1,1])e.add(new ge(.55,.55,.13,12),"#5b3a24",-3,ce(-3,14.6)+.55,14.6+o*.75,Math.PI/2);r(.6,.5,.6,"#b08048",-.2,.65,0),r(1.4,.07,.07,"#6b4529",1.4,.5,.3),r(1.4,.07,.07,"#6b4529",1.4,.5,-.3)});let s=e.group();this.scene.add(s),this.decorG=s}thumbs(){let t=this.renderer,e=new Vr,i=new We(30,1.3,.1,200);this.thumb={},t.setPixelRatio(1),t.setSize(156,120),t.setClearColor(0,0);let s=new Kr("#ffe2b8",3.4);s.position.set(5,8,7),e.add(s,new jr("#cfe4ff","#8a7558",1.8)),e.background=new gt("#2c5a63");for(let r of Object.keys(qt)){if(r==="dock")continue;let o=r==="wall"?new Si:this.model(r,1);if(r==="wall")for(let h=-1;h<=1;h++){let u=new ue(this.wallM.geometry,hr);u.position.x=h*2,o.add(u)}e.add(o);let a=qt[r],l=Math.max(a.w,a.d,{watchtower:13,cannon:11,wall:6,gate:7,shack:5.5}[r]||0)*1.35,c={watchtower:7.5,cannon:5,gate:3.6,mansion:6,tavern:4}[r]||2.2;i.position.set(l*.8,c+l*.75,l*1.35),i.lookAt(0,c,0),t.render(e,i),this.thumb[r]=this.el.toDataURL("image/png"),e.remove(o)}}quality(t){this.q=t;let e=t==="high",i=t==="low";if(this.renderer.setPixelRatio(i?Math.min(devicePixelRatio,1)*(this.lowScale||1):Math.min(devicePixelRatio,e?1.5:1)),this.renderer.shadowMap.type=e?Ua:Na,this.renderer.shadowMap.autoUpdate=!1,this.shadowEvery=e?2:i?5:3,this.sun.shadow.mapSize.setScalar(e?4096:2048),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.scene.traverse(s=>{if(s.material)for(let r of[s.material].flat())r.needsUpdate=!0}),this.glow=i?.5:1,Dh.color.setRGB(3.2*this.glow,1.75*this.glow,.6*this.glow*(i?.7:1)),this.composer?.dispose(),this.composer=null,!i){let s=this.composer=new Wa(this.renderer,new Ne(4,4,{type:$e,samples:e?4:2}));if(s.addPass(new $a(this.scene,this.camera)),e){let r=new no(this.scene,this.camera,4,4);r.updateGtaoMaterial({radius:1.6,distanceExponent:1.5,thickness:1.5,scale:1.1}),r.blendIntensity=.85;let o=r.overrideVisibility.bind(r);r.overrideVisibility=()=>{o(),this.fx.visible=!1},s.addPass(r)}s.addPass(new lr(new pt(4,4),.38,.55,1.05)),s.addPass(new Ya)}this.resize()}resize(){let t=innerWidth,e=innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e))}lookout(t){let e=this.cam,i=t.y??Math.max(0,ce(t.x,t.z)),s=t.type==="mansion",r=s||t.type==="dock"?Math.PI:Math.atan2(-t.x,-t.z),o={tavern:9,distillery:7,watchtower:15,cannon:9,gate:7,wall:4.8,barracks:6,plantation:2,banana:3.5,dock:3}[t.type]||5.5;e.x=vt(t.x,-80,80),e.z=vt(t.z,-50,75),this.eye={b:t,x:t.x,y:s?i+8:i+o*.85+2.5,z:s?t.z+t.d/2+3:t.z,yaw:r,tilt:-.1,ny:r,nt:-.1,cx:e.x,cz:e.z,cd:e.dist,cy:e.yaw}}updateCam(t){let e=this.cam,i=this.now,s=1-Math.exp(-t*10);e.x=vt(e.x,-80,80),e.z=vt(e.z,-50,75),e.dist=vt(e.dist,18,150),e.pitch=vt(e.pitch,.04,1.35);for(let f of["x","z","dist","yaw","pitch"])i[f]+=(e[f]-i[f])*s;let r=vt(ce(i.x,i.z),0,12),o=Math.cos(i.pitch)*i.dist,a=i.x+Math.sin(i.yaw)*o,l=i.z+Math.cos(i.yaw)*o,c=r+Math.sin(i.pitch)*i.dist;c=Math.max(c,ce(a,l)+4),this.shake=Math.max(0,this.shake-t*1.6);let h=this.shake*.5;this.camera.position.set(a+(Math.random()-.5)*h,c+(Math.random()-.5)*h,l),this.camera.lookAt(i.x,r+2,i.z);let u=this.eye;u&&(u.yaw-=e.yaw-u.cy,e.yaw=u.cy,u.b.gone||e.x!==u.cx||e.z!==u.cz||e.dist!==u.cd?u=this.eye=null:(u.ny+=(u.yaw-u.ny)*s,u.nt+=(u.tilt-u.nt)*s,this.lastEye=u)),this.up=this.lastEye?vt((this.up||0)+(u?1:-1)*Math.max(0,t)*1.8,0,1):0;let d=36+16*this.up;if(d!==this.camera.fov&&(this.camera.fov=d,this.camera.updateProjectionMatrix()),this.up){let f=this.lastEye,p=this.up*this.up*(3-2*this.up),x=this.camera.quaternion.clone(),g=this.camera.position.clone(),m=Math.cos(f.nt);this.camera.position.set(f.x,f.y,f.z),this.camera.lookAt(f.x-Math.sin(f.ny)*m,f.y+Math.sin(f.nt),f.z-Math.cos(f.ny)*m),this.camera.quaternion.slerpQuaternions(x,this.camera.quaternion.clone(),p),this.camera.position.lerpVectors(g,this.camera.position.clone(),p)}this.camera.updateMatrixWorld()}ray(t,e){let i=this.rc||=new Da;return i.setFromCamera(new pt(t/innerWidth*2-1,1-e/innerHeight*2),this.camera),i.ray}ground(t,e){let i=this.ray(t,e),s=new lo,r=0;for(let o=2;o<500;o+=1.2){if(i.at(o,s),s.y<=Math.max(0,ve(s.x,s.z))){let a=r,l=o;for(let c=0;c<10;c++){let h=(a+l)/2;i.at(h,s),s.y<=Math.max(0,ve(s.x,s.z))?l=h:a=h}return i.at(l,s),{x:s.x,z:s.z}}r=o}return null}building(t,e,i){let s=this.ray(e,i),r=new Wi,o=new lo,a=null,l=1e9,c={mansion:12,tavern:9,distillery:6,watchtower:15,cannon:9,wall:4.8,gate:7,barracks:5,plantation:2,banana:3};for(let u of t.buildings){let d=u.type==="wall"||u.type==="gate"?0:.06*Math.min(u.w,u.d);if(r.min.set(u.x-u.w/2+d,u.y-1,u.z-u.d/2+d),r.max.set(u.x+u.w/2-d,u.y+(c[u.type]||4.5)*.85,u.z+u.d/2-d),s.intersectBox(r,o)){let f=o.distanceTo(this.camera.position);f<l&&(l=f,a=u)}}let h=this.ground(e,i);return!a&&h&&Math.abs(h.x-2)<7&&h.z>27&&h.z<50&&(Math.abs(h.x-2)<2.5||h.z>44)?t.dock:a}project(t,e,i){let s=this.tmp.v.set(t,e,i).project(this.camera);return{x:(s.x+1)/2*innerWidth,y:(1-s.y)/2*innerHeight,on:s.z<1&&Math.abs(s.x)<1.05&&Math.abs(s.y)<1.05,behind:s.z>1}}event(t){if(t.type==="shot"){let e=t.tx-t.x,i=t.tz-t.z,s=Math.hypot(e,i)||1,r=t.y+1.5;this.puff(t.x+e/s,r,t.z+i/s,{life:1.1,r0:.5,r1:1.7,vx:e/s*1.4,vz:i/s*1.4,vy:.4,op:.75,color:"#efe9e0"}),this.puff(t.x+e/s,r,t.z+i/s,{life:.1,r0:1,r1:1.2,color:"#ffb84a",hot:3,add:!0,op:1,jit:0});let o=this.tracers.find(a=>a.t<=0);o&&(o.t=.09,o.m.position.set((t.x+t.tx)/2,(r+t.ty+1)/2,(t.z+t.tz)/2),o.m.scale.z=s*.8,o.m.lookAt(t.tx,t.ty+1,t.tz),o.m.visible=!0)}else if(t.type==="cannon"){let e=t.tx-t.x,i=t.tz-t.z,s=Math.hypot(e,i)||1;for(let r=0;r<6;r++)this.puff(t.x+e/s*2,t.y,t.z+i/s*2,{life:1.8,r0:1,r1:3.6,vx:e/s*(2+r),vz:i/s*(2+r),vy:.5,op:.8,color:"#e9e2d8"});this.puff(t.x+e/s*2,t.y,t.z+i/s*2,{life:.14,r0:2.5,r1:3,color:"#ffa040",hot:4,add:!0,op:1})}else if(t.type==="boom")if(t.wet)for(let e=0;e<9;e++)this.puff(t.x,.4,t.z,{life:1,r0:.7,r1:2,vy:7,g:13,spread:3,op:.85,color:"#e8f6f8"});else{for(let i=0;i<8;i++)this.puff(t.x,t.y+.6,t.z,{life:1.6,r0:1,r1:3.4,vy:2.4,spread:4,op:.8,color:i%2?"#6d5f55":"#a08d78"});for(let i=0;i<3;i++)this.puff(t.x,t.y+.8,t.z,{life:.25,r0:2,r1:3.4,color:"#ff8a30",hot:4,add:!0,op:1});this.blast.position.set(t.x,t.y+3,t.z),this.blast.intensity=160;let e=Math.hypot(t.x-this.now.x,t.z-this.now.z);e<45&&(this.shake=Math.min(1,this.shake+.5*(1-e/45)))}else if(t.type==="death")this.corpses.push({...t,t:0,id:Math.random()*99|0,yaw:t.yaw||Math.random()*6}),this.puff(t.x,(t.y||0)+.8,t.z,{life:.6,r0:.4,r1:1.2,color:"#a8372c",op:.6});else if(t.type==="collapse"){let e=t.b;for(let i=0;i<16;i++)this.puff(e.x+(Math.random()-.5)*e.w,e.y+1,e.z+(Math.random()-.5)*e.d,{life:2.6,r0:1.4,r1:5,vy:1.6,spread:3,op:.85,color:"#a99a88"});if(e.type!=="wall"){let i=this.rubbleKit.group();i.position.set(e.x,e.y,e.z),i.scale.set(e.w/4.5,1,e.d/4.5),this.scene.add(i),this.rubbles.push(i)}this.shake=Math.min(1,this.shake+.3)}else if(t.type==="landed"){let e=this.boatKit.group();e.position.set(t.x,Math.max(0,ce(t.x,t.z)),t.z),e.rotation.y=t.yaw,e.scale.setScalar(1.6),this.scene.add(e),this.beached.push(e)}else if(t.type==="sunk")for(let e=0;e<10;e++)this.puff(t.x,.5,t.z,{life:1.2,r0:.6,r1:2.2,vy:6,g:12,spread:4,color:e%3?"#e8f6f8":"#7a5636"});else if(t.type==="built")for(let e=0;e<6;e++)this.puff(t.b.x+(Math.random()-.5)*t.b.w,t.b.y+.5,t.b.z+(Math.random()-.5)*t.b.d,{life:1,r0:.7,r1:2,color:"#e8d9b8",op:.5})}sync(t,e,i,s){this.time+=i,this.simTime=t.time;let r=this.time;this.waterU.t.value=3+r,this.updateCam(i);let o=t.phase==="siege"?1:t.phase==="prep"?.25:0;this.mood+=(o-this.mood)*Math.min(1,i*.4);let a=this.mood;this.skyU.mood.value=a,this.sun.intensity=Kt(3.6,2.3,a),this.sun.color.set("#ffd09a").lerp(this.tmp.col.set("#ff9a62"),a),this.hemi.intensity=Kt(1.25,.95,a),this.scene.fog.color.set("#f3b98c").lerp(this.tmp.col.set("#6d3d38"),a),this.waterU.mood.value=a,this.cloudMat.color.set("#ffd8c0").lerp(this.tmp.col.set("#6a4a50"),a),this.cloudMat.emissiveIntensity=Kt(.35,.12,a),this.nightK+=((t.night?1:0)-this.nightK)*Math.min(1,i*.5);let l=this.nightK<.002?0:this.nightK,c=(d,f)=>d.lerp(this.tmp.col.set(f),l);this.skyU.night.value=this.waterU.night.value=l,this.sun.intensity=Kt(this.sun.intensity,1.25,l),c(this.sun.color,"#a9c4ff"),this.hemi.intensity=Kt(this.hemi.intensity,.95,l),c(this.hemi.color.set("#a9cdf2"),"#5f82c4"),c(this.scene.fog.color,"#1b2a44"),c(this.cloudMat.color,"#28344f"),this.cloudMat.emissiveIntensity*=1-l*.9,this.crater.intensity=420+Math.sin(r*3)*60,this.blast.intensity*=Math.exp(-i*9),this.lava.color.setRGB(4.2+Math.sin(r*2)*.5,.95+Math.sin(r*2.3)*.12,.12).multiplyScalar(this.glow);let h=(d,f)=>{d.position.y=Math.sin(r*.9+f)*.16,d.rotation.z=Math.sin(r*.7+f)*.022};h(this.pirate,0),h(this.sloop,2),this.merchant.visible=t.phase==="offer"||this.merchant.visible&&this.merchant.position.x<160,this.merchant.visible&&(h(this.merchant,4),t.phase!=="offer"&&(this.merchant.position.x+=i*7)),this.syncBuildings(t,i),this.syncPeople(t,e,i,s),this.syncShips(t,e,i),Math.random()<i*3.4&&this.puff(on,33,an,{life:14,r0:5,r1:19,vx:-2.6-Math.random(),vy:2.6,spread:.8,jit:4,op:.5,color:a>.5?"#4a3a42":"#6d5560"});for(let d of this.parts){if(d.life<=0)continue;if(d.life-=i,d.life<=0){d.s.visible=!1;continue}let f=1-d.life/d.max;d.vy-=d.g*i,d.s.position.x+=d.vx*i,d.s.position.y+=d.vy*i,d.s.position.z+=d.vz*i,d.s.scale.setScalar(Kt(d.r0,d.r1,Math.sqrt(f))*1.5),d.s.material.opacity=d.op*Math.min(1,f*8+.3)*(1-f)}for(let d of this.tracers)d.t>0&&(d.t-=i,d.t<=0&&(d.m.visible=!1));let u=this.obj||=new _e;this.ballM.count=Math.min(40,t.balls.length),t.balls.slice(0,40).forEach((d,f)=>{let p=Math.min(1,(d.t+e*.1)/d.T);u.position.set(Kt(d.x,d.tx,p),Kt(d.y,d.ty,p)+Math.sin(p*Math.PI)*d.T*5,Kt(d.z,d.tz,p)),u.scale.setScalar(1),u.rotation.set(0,0,0),u.updateMatrix(),this.ballM.setMatrixAt(f,u.matrix)}),this.ballM.instanceMatrix.needsUpdate=!0}syncBuildings(t,e){let i=this.time,s=0,r=this.obj||=new _e,o=this.tmp.col,a=null;for(let l of t.buildings){if(l.type==="wall"){l.cleared||(l.cleared=!0,this.clearTrees(l)),r.position.set(l.x,l.y-(1-l.progress)*3.6,l.z),r.rotation.set(0,0,0),r.scale.set(1,3.6/4.2,1),r.updateMatrix(),this.wallM.setMatrixAt(s,r.matrix);let u=.45+.55*l.hp/l.max;this.wallM.setColorAt(s++,o.setRGB(u,u,u));continue}let c=this.meshes.get(l.id);if(!c&&(c=this.model(l.type,l.id),c.position.set(l.x,l.y,l.z),c.rotation.y=l.rot*Math.PI/2,this.scene.add(c),this.meshes.set(l.id,c),this.clearTrees(l),!l.done)){let u=this.scaffoldKit.group();u.scale.set(l.w*.88,Math.min(7,3+qt[l.type].time*.17),l.d*.88),u.position.set(l.x,l.y,l.z),this.scene.add(u),c.scaf=u}if(!l.done)c.scale.set(1,.08+.92*l.progress,1);else{c.scaf&&(this.scene.remove(c.scaf),c.scaf=null,c.pop=.35),c.pop=Math.max(0,(c.pop||0)-e);let u=1+Math.sin(c.pop*9)*c.pop*.35;c.scale.set(1,u,1)}if(c.gun&&l.aim!==void 0){let u=l.aim-c.rotation.y-c.gun.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),c.gun.rotation.y+=u*Math.min(1,e*8)}let h=l.done&&l.hp<l.max*.55;if((l.fire>0||h)&&Math.random()<e*(l.fire>0?9:2)){let u=l.x+(Math.random()-.5)*l.w*.7,d=l.z+(Math.random()-.5)*l.d*.7,f=l.y+2+Math.random()*2;this.puff(u,f+1,d,{life:2.6,r0:1,r1:3.6,vx:-.8,vy:2.4,color:"#3a3335",op:.65}),l.fire>0&&(this.puff(u,f,d,{life:.6,r0:1.5,r1:.6,vy:2.6,color:"#ff7a1e",hot:3,add:!0,op:.95}),this.puff(u,f-.6,d,{life:.5,r0:1.2,r1:.4,vy:2,color:"#ffc23a",hot:3,add:!0,op:.9}))}if(l.done&&l.type==="tavern"&&(a=l,Math.random()<e*1.6&&this.puff(l.x+2.4*.85,l.y+9.6*.85,l.z-2*.85,{life:3,r0:.4,r1:1.7,vx:-.8,vy:1.2,op:.45})),l.done&&l.type==="distillery"&&l.busy&&(l.busy=Math.max(0,l.busy-e*.3),Math.random()<e*3)){let u=l.rot*Math.PI/2,d=-3.1*.85,f=-1.7*.85;this.puff(l.x+d*Math.cos(u)+f*Math.sin(u),l.y+8.8*.85,l.z-d*Math.sin(u)+f*Math.cos(u),{life:4,r0:.6,r1:2.8,vx:-1.2,vy:1.5,op:.55,color:"#a8979a"})}l.done&&l.type==="goldmine"&&Math.random()<e*.8&&this.puff(l.x+(Math.random()-.5)*3,l.y+2.6,l.z+1,{life:.5,r0:.15,r1:.5,vy:.3,color:"#ffd860",hot:3,add:!0,op:.9}),l.done&&l.type==="mansion"&&c.scaf&&(c.scaf=null)}for(let[l,c]of this.meshes)t.buildings.some(h=>h.id===l)||(this.scene.remove(c),c.scaf&&this.scene.remove(c.scaf),this.meshes.delete(l));this.wallM.count=s,this.wallM.instanceMatrix.needsUpdate=!0,this.wallM.instanceColor&&(this.wallM.instanceColor.needsUpdate=!0),a?(this.tavernL.position.set(a.x,a.y+3,a.z+4.4),this.tavernL.intensity=a.rum>0?45:14):this.tavernL.intensity=0}syncPeople(t,e,i,s){for(let h in this.P)this.P[h].count=0;let r=0,o=0,a=this.obj,l=s?.selected;if(t.rat){let h=t.rat;this.person("rat",h,Kt(h.px,h.x,e),t.topY(h.x,h.z),Kt(h.pz,h.z,e),h.yaw)}for(let h of t.villagers)h.inside||this.person("villager",h,Kt(h.px,h.x,e),h.y,Kt(h.pz,h.z,e),h.yaw);for(let h of t.units){let u=Kt(h.px,h.x,e),d=Kt(h.pz,h.z,e),f=()=>(a.position.set(u,h.y+.12,d),a.rotation.set(0,0,0),a.scale.setScalar(1.6),a.updateMatrix(),a.matrix);this.person(h.type,h,u,h.y,d,h.yaw),h.side==="e"?o<120&&this.foeRings.setMatrixAt(o++,f()):l?.has(h.sq)&&r<80&&this.rings.setMatrixAt(r++,f())}this.rings.count=r,this.foeRings.count=o,this.rings.instanceMatrix.needsUpdate=this.foeRings.instanceMatrix.needsUpdate=!0;for(let h of this.corpses)h.t+=i,this.person(h.kind,h,h.x,ve(h.x,h.z)-Math.max(0,h.t-12)*.15,h.z,h.yaw,Math.min(1,h.t*3));this.corpses=this.corpses.filter(h=>h.t<16);for(let h in this.P)this.P[h].instanceMatrix.needsUpdate=!0,this.P[h].instanceColor&&(this.P[h].instanceColor.needsUpdate=!0);let c=0;if(l){for(let h of l)if(h.fallback&&c<9){let u=this.flags[c++];u.visible=!0,u.position.set(h.fallback.x,ve(h.fallback.x,h.fallback.z),h.fallback.z)}}for(;c<9;)this.flags[c++].visible=!1}syncShips(t,e,i){let s=t.crew,r=this.pirate;if(s){let l=Kt(s.px,s.x,e),c=Kt(s.pz,s.z,e),h=s.state==="out",u=h&&Math.hypot(s.x-118,s.z-150)<3;r.visible=!u;let d=(h?s.yaw-Math.PI/2:-.62)-r.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),r.rotation.y+=d*Math.min(1,i*(h?2:1)),r.position.set(l,Math.sin(this.time*.9)*.12,c),r.rotation.z=Math.sin(this.time*.7)*(h?.035:.015),s.hull<60&&Math.random()<i*3&&this.puff(l,4,c,{life:2.4,r0:.8,r1:3,vy:2.2,color:"#4a4345"})}else r.visible=!0,r.position.set(17,0,43.5),r.rotation.y=-.62;let o=new Set;for(let l of t.ships){o.add(l.id);let c=this.shipM.get(l.id);c||(c=(!l.nat||l.nat==="spain"?this.spanish:this.fleet[l.nat]||=ro({hull:{england:"#5a3a22",france:"#38465a",dutch:"#6b4a2a"}[l.nat],band:{england:"#e8c34a",france:"#e9eef5",dutch:"#e07a1f"}[l.nat],sail:"#f4efe2",flag:Xt[l.nat].color,skull:!1})).group(),c.scale.setScalar(1.15),c.rotation.y=l.yaw-Math.PI/2,this.scene.add(c),this.shipM.set(l.id,c));let h=l.hp<=0?l.sink:0;c.position.set(Kt(l.px,l.x,e),Math.sin(this.time+l.id)*.15-h*1.1,Kt(l.pz,l.z,e));let d=(l.state==="bombard"?l.yaw:l.yaw-Math.PI/2)-c.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),c.rotation.y+=d*Math.min(1,i*.8),c.rotation.z=Math.sin(this.time*.7+l.id)*.025+h*.07,c.rotation.x=h*.05,l.hp>0&&l.hp<l.max*.6&&Math.random()<i*5&&this.puff(l.x,4,l.z,{life:2.6,r0:1,r1:4,vy:2.4,color:"#3a3335"})}for(let[l,c]of this.shipM)o.has(l)||(this.scene.remove(c),this.shipM.delete(l));let a=new Set;for(let l of t.boats){a.add(l.id);let c=this.boatM.get(l.id);c||(c=this.boatKit.group(),c.scale.setScalar(1.6),this.scene.add(c),this.boatM.set(l.id,c));let h=Kt(l.px,l.x,e),u=Kt(l.pz,l.z,e);c.position.set(h,.1+Math.sin(this.time*2+l.id)*.1,u),c.rotation.y=l.yaw,l.crew.forEach((d,f)=>{let p=(f-(l.crew.length-1)/2)*1;this.person(d,{id:f,nat:l.nat},h+Math.sin(l.yaw)*p,.35,u+Math.cos(l.yaw)*p,l.yaw)})}for(let[l,c]of this.boatM)a.has(l)||(this.scene.remove(c),this.boatM.delete(l))}ghost(t){let e=this.obj||=new _e,i=0,s=0;if(t)for(let{c:o,ok:a}of t.cells){let l=a?this.cellsOK:this.cellsBad,c=a?i++:s++;if(c>=300)break;e.position.set(Se(o),Math.max(.15,ve(Se(o),Ae(o)))+.3,Ae(o)),e.rotation.set(0,0,0),e.scale.setScalar(1),e.updateMatrix(),l.setMatrixAt(c,e.matrix)}this.cellsOK.count=Math.min(300,i),this.cellsBad.count=Math.min(300,s),this.cellsOK.instanceMatrix.needsUpdate=this.cellsBad.instanceMatrix.needsUpdate=!0;let r=t&&t.type!=="wall"?t.type:null;this.ghostT!==r&&(this.ghostG&&this.fx.remove(this.ghostG),this.ghostG=null,this.ghostT=r,r&&(this.ghostG=this.model(r,1),this.ghostG.traverse(o=>{o.isMesh&&(o.material=this.ghostMat,o.castShadow=!1)}),this.fx.add(this.ghostG))),this.ghostG&&(this.ghostG.position.set(t.x,t.y,t.z),this.ghostG.rotation.y=t.rot*Math.PI/2,this.ghostMat.color.set(t.ok?"#8dff9a":"#ff6a5a"))}resources(t){if(!t){this.resM&&(this.resM.visible=!1),this.resKey=null;return}if(!this.resM){let s=[],r=[];this.resC=[];for(let a=0;a<ln.length;a++){if(ii[a]<.2)continue;let l=Se(a),c=Ae(a),h=s.length/3;this.resC.push(a);for(let[u,d]of[[-.92,-.92],[-.92,.92],[.92,.92],[.92,-.92]])s.push(l+u,ce(l+u,c+d)+.3,c+d);r.push(h,h+1,h+2,h,h+2,h+3)}let o=new me;o.setAttribute("position",new Bt(s,3)),o.setAttribute("color",new Ie(new Float32Array(s.length/3*4),4)),o.setIndex(r),this.resM=new ue(o,new li({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.resM.renderOrder=1,this.resM.frustumCulled=!1,this.fx.add(this.resM)}if(this.resM.visible=!0,this.resKey===t.key)return;this.resKey=t.key;let e=this.resM.geometry.attributes.color,i=[[.86,.22,.12],[.95,.55,.1],[.96,.86,.2],[.5,.8,.2],[.1,.72,.25]];this.resC.forEach((s,r)=>{let o=t.v[s],a=.88,l=.1,c=.1,h=.56;if(o>=0){let u=Math.min(3.999,o*4),d=u|0,f=u-d;[a,l,c]=i[d].map((p,x)=>p+(i[d+1][x]-p)*f),h=.62}for(let u=0;u<4;u++)e.setXYZW(r*4+u,a*a,l*l,c*c,h)}),e.needsUpdate=!0}point(t){this.arrow.visible=!!t,t?(this.arrow.position.set(t.x,Math.max(0,ve(t.x,t.z))+(t.h||4)+Math.sin(this.time*5)*.6,t.z),this.arrow.rotation.y=this.time*2,this.loop("pick",t.x,t.z,2.5+Math.sin(this.time*4)*.4)):this.loop("pick")}cost(t=5){let e=this.renderer.getContext(),i=new Uint8Array(4),s=()=>{this.renderer.setRenderTarget(null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i)};for(let o=0;o<4;o++)this.render();s();let r=performance.now();for(let o=0;o<t;o++)this.render();return s(),(performance.now()-r)/t}render(){this.fx.visible=!0,this.tick=(this.tick||0)+1,(this.tick%this.shadowEvery===0||this.tick<4)&&(this.renderer.shadowMap.needsUpdate=!0),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}};var Qa=class{constructor(){this.muted=!1,this.mode="calm",this.last={}}start(){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createGain(),this.out.gain.value=this.muted?0:.5;let i=e.createDynamicsCompressor();this.out.connect(i),i.connect(e.destination);let s=this.noiseB=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=s.getChannelData(0);for(let u=0;u<r.length;u++)r[u]=Math.random()*2-1;let o=e.createBufferSource(),a=e.createBiquadFilter(),l=e.createGain(),c=e.createOscillator(),h=e.createGain();o.buffer=s,o.loop=!0,a.type="lowpass",a.frequency.value=420,l.gain.value=.05,c.frequency.value=.11,h.gain.value=.03,c.connect(h),h.connect(l.gain),o.connect(a),a.connect(l),l.connect(this.out),o.start(),c.start(),this.beat=0,this.next=e.currentTime+.3,this.timer=setInterval(()=>this.music(),120)}mute(t){this.muted=t,this.out&&(this.out.gain.value=t?0:.5)}tone(t,e,i,s,r="triangle",o=0){let a=this.ctx,l=a.createOscillator(),c=a.createGain();l.type=r,l.frequency.setValueAtTime(t,e),o&&l.frequency.exponentialRampToValueAtTime(Math.max(20,t*o),e+i),c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(s,e+.012),c.gain.exponentialRampToValueAtTime(5e-4,e+i),l.connect(c),c.connect(this.out),l.start(e),l.stop(e+i+.02)}noise(t,e,i,s,r="lowpass",o=.7){let a=this.ctx,l=a.createBufferSource(),c=a.createBiquadFilter(),h=a.createGain();l.buffer=this.noiseB,c.type=r,c.frequency.setValueAtTime(s,t),c.frequency.exponentialRampToValueAtTime(Math.max(60,s*.25),t+e),c.Q.value=o,h.gain.setValueAtTime(i,t),h.gain.exponentialRampToValueAtTime(5e-4,t+e),l.connect(c),c.connect(h),h.connect(this.out),l.start(t,Math.random()),l.stop(t+e)}music(){let t=this.ctx;if(!(!t||t.state!=="running"))for(;this.next<t.currentTime+.4;){let e=this.next,i=this.beat++,s=(i>>3)%8,r=i%8;if(this.mode==="calm"){let o=[146.8,146.8,174.6,130.8,146.8,196,130.8,146.8][s],a=[[0,3,7,10],[12,10,7,5],[4,7,12,9],[7,4,2,0]][s%4];r===0&&this.tone(o/2,e,.9,.12),r===4&&this.tone(o*.75,e,.6,.07),r%2===0&&Math.random()<.8&&this.tone(o*2*2**(a[r/2]/12),e,.55,.055,"triangle"),this.next+=.25}else this.mode==="tense"?(r===0&&(this.tone(73.4,e,2,.12,"sawtooth"),this.tone(s%2?77.8:110,e,2,.035,"sawtooth")),(r===0||r===3)&&this.noise(e,.25,.16,160),this.next+=.3):((r%2===0||r===3||r===7)&&this.noise(e,.2,r===0?.4:.2,r===0?170:260),r===0&&this.tone(55,e,.3,.2,"sine",.5),(r===0||r===3||r===6)&&this.tone([73.4,73.4,87.3,65.4][s%4]*(r===6?1.5:1),e,.32,.06,"sawtooth"),this.next+=.19)}}play(t,e=1){let i=this.ctx;if(!i||this.muted||i.state!=="running")return;let s=i.currentTime;if(s-(this.last[t]||-9)<(t==="shot"?.03:.07))return;this.last[t]=s;let r=(...a)=>this.noise(...a),o=(...a)=>this.tone(...a);switch(t){case"click":o(620,s,.06,.08,"square");break;case"order":o(440,s,.08,.1),o(660,s+.06,.1,.1);break;case"bad":o(180,s,.18,.12,"square",.7);break;case"build":for(let a=0;a<3;a++)r(s+a*.1,.06,.3,1700,"bandpass",3);break;case"done":o(523,s,.2,.1),o(784,s+.1,.3,.1);break;case"shot":r(s,.16,.3*e,2600),o(170,s,.07,.12*e,"square",.4);break;case"cannon":r(s,.7,.75*e,620),o(95,s,.5,.5*e,"sine",.35);break;case"boom":r(s,.55,.6*e,420),o(70,s,.4,.4*e,"sine",.4);break;case"splash":r(s,.5,.22*e,1300);break;case"clash":o(1500+Math.random()*900,s,.1,.05*e,"square",.8),r(s,.05,.1*e,4200,"highpass");break;case"hit":r(s,.1,.22*e,700);break;case"crash":r(s,1.1,.6*e,850),o(60,s,.8,.3,"sine",.5);break;case"fire":r(s,.8,.22*e,1500,"bandpass");break;case"bell":for(let a=0;a<6;a++)o(660,s+a*.45,.8,.15,"sine"),o(1580,s+a*.45,.4,.05,"sine");break;case"horn":o(146,s,1.1,.16,"sawtooth"),o(220,s+.25,1,.1,"sawtooth");break;case"coin":o(1200,s,.07,.05,"square"),o(1700,s+.06,.1,.05,"square");break;case"rout":o(330,s,.5,.12,"sawtooth",.5);break;case"cheer":case"win":[392,523,659,784].forEach((a,l)=>o(a,s+l*.13,.5,.13));break;case"lose":[330,294,247,196].forEach((a,l)=>o(a,s+l*.24,.6,.13));break}}};var ke=(n,t)=>n.buildings.some(e=>e.type===t),ef=[{id:"goldmine",title:"Gold mines",when:n=>n.mission===2&&n.time>12,done:n=>ke(n,"goldmine"),glow:"#b-goldmine",tool:"goldmine",at:{x:12,z:-34},text:"There is gold in the volcano, Governor. Choose the Gold Mine and look for green. The best vein is up north, beside a beach with no walls and a lovely view of Spain.",nag:"Gold Mine, on a vein. The arrow shows the richest one. The one behind the town is poorer, and safer."},{id:"repair",title:"Repairs",when:n=>ke(n,"goldmine"),done:n=>!n.buildings.some(t=>t.done&&t.hp<t.max*.9),max:30,text:"Spain left dents. Click the mansion and choose Repair everything. It costs timber, but less than starting again."},{id:"split",title:"Two beaches",when:n=>n.phase==="prep"&&n.raid===0,done:n=>n.squads.some(t=>t.dest&&t.dest.z<-18),max:50,glow:"#squads",text:"The mine is a long way from the harbor. Send a squad up there now, Governor; it cannot walk as fast as you can worry."},{id:"northtower",title:"Watching the north",when:n=>n.mission===2&&n.raid>0,done:n=>n.westTower(),max:35,glow:"#b-watchtower",text:"The miners cannot hear our bell from up there. A watchtower by the north beach would carry it, and spot sails early."}],nf=[{id:"rat",urgent:!0,title:"Catching the rat",when:n=>n.mission===3&&!!n.rat?.seen,done:n=>n.foiled>0||n.clues.length>0,max:16,text:"There! In the hood! Click them and your nearest squad gives chase. Catch them in the act and they always drop an honest clue."},{id:"clue",urgent:!0,title:"Clues",when:n=>n.mission===3&&n.clues.length>0,done:n=>n.notes.length>0,max:60,text:"They left something behind. Click the gold question mark to pick it up, before somebody treads on it."},{id:"notebook",title:"The notebook",when:n=>n.mission===3&&n.notes.length>=3&&n.phase==="town",done:(n,t)=>t.didNotes,glow:"#notes",text:"Three clues! Open the notebook. Each clue fits two factions, and only one faction should fit them all."},{id:"guards",title:"Keeping watch",when:n=>n.mission===3&&n.strikes>0&&n.phase==="town",done:n=>n.foiled>0,max:26,glow:"#b-watchtower",text:"Watchtowers and soldiers spot the rat early. Everything worth ruining is by the dock or in the middle of town. I only mention it."}],sf=[{id:"cove",title:"The Pirate Cove",when:n=>n.mission===4&&n.time-n.t0>10,done:n=>ke(n,"cove"),glow:"#b-cove",tool:"cove",at:{x:30,z:30},text:"We are pirates, Governor. I checked. Yet we have not robbed anyone in weeks. Build a Pirate Cove by the water and a captain will come. They always do.",nag:"Pirate Cove, near the water. The captain is waiting. So is the paperwork."},{id:"table",title:"The captain's table",when:n=>n.mission===4&&!!n.crew,done:(n,t)=>t.didTable,max:60,glow:"#table",text:"They sail on their own. You only say who to rob, who to leave alone, and how bold to be. Open the captain's table to give your orders."},{id:"temper",title:"Angry neighbors",when:n=>n.mission===4&&n.phase==="town"&&Object.values(n.temper).some(t=>t>=55),done:(n,t)=>t.didGift,max:40,glow:"#table",text:"Someone out there is getting cross with us. A gift calms them, for a price that goes up. So does leaving them alone, but where is the fun in that?"}],Nh=[{id:"pause",urgent:!0,title:"Pausing",when:(n,t)=>n.phase==="siege"&&n.siegeT>14,done:(n,t)=>t.didPause,max:26,glow:"#pause",text:"You can pause time, Governor. I don't ask how. Click Pause, give your orders, then click it again.",nag:"Pause stops everything. You can still give orders."},{id:"bell",urgent:!0,title:"Alarm bell",when:n=>n.phase==="siege"&&n.dockLanded&&!n.bell&&!n.retreating,done:n=>n.bell,max:30,glow:"#bell",text:"Ring the bell! People hide in the mansion when they hear it. I will be there already."},{id:"camera",title:"Looking around",when:()=>!0,done:(n,t)=>t.camMoved>26,max:28,text:"Ah. A new governor. I am Barnaby; I come with the house. Hold the left mouse button and drag to move the map. Roll the wheel to zoom. To admire the view, click Look by the small map, then drag.",nag:"Drag to move. Click Look by the small map, then drag, to turn and tilt."},{id:"fishing",title:"Placing buildings",when:()=>!0,done:n=>ke(n,"fishing"),glow:"#b-fishing",tool:"fishing",at:{x:-13,z:31},text:"The people are hungry, Governor. The last one ignored that. Briefly. Choose the Fishing Hut, then click a green spot by the water. Green is good. Red is the last governor.",nag:"Fishing Hut, bottom of the screen. Then click a green square near the arrow."},{id:"lumber",title:"Timber",when:n=>ke(n,"fishing"),done:n=>ke(n,"lumber"),glow:"#b-lumber",tool:"lumber",at:{x:5,z:-3},text:"We will need timber for everything. A Lumber Camp belongs near trees. I have learned this from watching.",nag:"Lumber Camp. Near trees. The arrow is trying to help."},{id:"shacks",title:"Homes",when:n=>ke(n,"lumber"),done:n=>n.count("shack",!1)>=5,glow:"#b-shack",tool:"shack",at:{x:10,z:10},text:"Build two more shacks and new people will row over to fill them. Hold Shift to place several.",nag:"Two more shacks, Governor. If timber is short, give the lumber camp a moment."},{id:"workers",title:"Workers",when:n=>n.has("fishing")||n.has("lumber"),done:(n,t)=>t.didInspect,max:40,text:"Workers find jobs on their own. Click any finished building to add or remove them.",nag:"Click the fishing hut to see who works there."},{id:"speed",title:"Speeding up",when:n=>n.time>50&&n.phase==="town",done:(n,t)=>t.didSpeed,max:22,glow:"#speeds",text:"If you find governing slow, these buttons make time hurry."},{id:"plantation",title:"Fertile soil",when:n=>n.stage===2,done:n=>ke(n,"plantation"),glow:"#b-plantation",tool:"plantation",at:{x:Ni.x,z:Ni.z},text:"They are fed. Now they want rum. Sugar only grows in the dark soil out west. The greener the square, the better the crop.",nag:"Sugar Plantation, on the green squares in the west."},{id:"trade",title:"Selling goods",when:n=>n.stage>=2&&n.phase==="town"&&ke(n,"tavern")&&(n.res.timber>50||n.res.food>50),done:(n,t)=>t.didTrade,max:24,glow:"#trade",text:"Too many fish? Click the dock and sell some for gold. Auto sells whatever is spare and always keeps some back, unlike the last governor."},{id:"distillery",title:"Supply chains",when:n=>ke(n,"plantation"),done:n=>ke(n,"distillery"),glow:"#b-distillery",tool:"distillery",at:{x:-14,z:17},text:"A Distillery turns sugar into rum. Everything passes through the dock, so shorter walks mean more rum.",nag:"Distillery next. Close to the dock is kinder to their feet."},{id:"tavern",title:"The tavern",when:n=>ke(n,"distillery"),done:n=>ke(n,"tavern"),glow:"#b-tavern",tool:"tavern",at:{x:11,z:5},text:"A Tavern keeps spirits up. It also hears every rumor before I do, which stings."},{id:"policy",title:"Selling and pouring",when:n=>n.rumMade>0,done:n=>!!n.policy,glow:"#policy",text:"Rum! Selling it pleases the Merchants and pays the bills. Pouring it pleases the Dockworkers. I have a preference.",nag:"Sell, Half or Pour. You can change your mind whenever you like."},{id:"grove",title:"Something else to eat",when:n=>n.time>60&&n.plain>150&&(n.mission>=2||ke(n,"tavern")),done:n=>ke(n,"banana"),max:40,glow:"#b-banana",tool:"banana",at:{x:24,z:22},text:"Fish for breakfast, fish for supper. They have begun naming the bones. A Banana Grove would cheer everyone up. It likes low, warm ground."},{id:"people",title:"Homes, jobs and food",when:n=>n.time>120&&(n.homeless>0||n.jobless>3),done:(n,t)=>t.didPeople,max:26,glow:"#pop",text:"Some of them have no bed, or nothing to do, and they tell me about it. Click the people at the top to see who needs what."},{id:"folk",title:"Factions",when:n=>n.time>20&&!!n.policy,done:(n,t)=>t.didFolk,max:24,glow:"#morale",text:"Everyone here wants something different. Click Morale to see who is pleased with you, who is not, and what they want."},{id:"barracks",title:"Barracks",when:n=>n.stage===3,done:n=>ke(n,"barracks"),glow:"#b-barracks",tool:"barracks",at:{x:27,z:17},text:"We have rum and no guards, which is how one loses rum. A Barracks holds three squads of eight, and the first two come free.",nag:"Barracks, Governor. Soldiers are quite useful in a war."},{id:"station",title:"Stationing squads",when:n=>n.squads.length>0,done:n=>n.squads.some(t=>t.placed),glow:"#squads",text:"Click any soldier to pick up everyone of his kind, then click where they should stand. Otherwise they'll stand in the tavern.",nag:"Click a soldier, then click the ground or a wall. Right-drag selects a mixed group."},{id:"hire",title:"Hiring troops",when:n=>n.has("barracks")&&n.squads.some(t=>t.placed),done:n=>n.regulars>2,max:22,glow:"#hire",text:"Need more soldiers? Hire them on the left, eight at a time. They cost gold up front and wages after. A second Barracks holds three more squads."},{id:"fallback",title:"Fallback point",when:n=>n.stage===3&&n.regulars>0&&n.squads.some(t=>t.placed),done:n=>n.squads.some(t=>t.fallback),max:45,glow:"#squads",text:"Give each squad somewhere to retreat to. Select it, click Set fallback point, then click the map. Fall back now sends them running there.",nag:"Select a squad, click Set fallback point, then click the map."},{id:"wall",title:"Walls",when:n=>n.phase==="prep",done:n=>n.count("wall",!1)>=4,max:60,glow:"#b-wall",text:"Spain is coming. Perhaps a wall? I'd like to stand behind it. Choose Wall and drag to draw a line. A Gate can go right on top of it.",nag:"Drag with the Wall tool. Leave a Gate, or our own people cannot get out."},{id:"cannon",title:"Cannon towers",when:n=>n.phase==="prep"&&n.squads.some(t=>t.placed),done:n=>ke(n,"cannon"),max:60,glow:"#b-cannon",text:"A Cannon Tower reaches ships as well as men. The yellow circle shows how far."},{id:"powder",title:"Gunpowder",when:n=>ke(n,"cannon")&&n.res.powder<25,done:(n,t)=>t.didPowder,max:40,glow:"#buypowder",text:"Cannons eat gunpowder. You can buy more with this button. The price depends on how the Smugglers feel about you."},{id:"watchtower",title:"Watchtowers",when:n=>ke(n,"cannon")||n.phase==="prep"&&n.timer<35,done:n=>ke(n,"watchtower"),max:45,glow:"#b-watchtower",text:"A Watchtower sees trouble early, and carries the alarm bell to anyone near it. Where you put it is your business."}],Ey=["pause","bell","speed","trade","grove","people","folk","hire","fallback","powder","cannon"],tl=class{get all(){return[...ef,...nf,...sf,...Nh]}list(t){return t.mission===1?Nh:[...t.mission===4?sf:t.mission===3?nf:ef,...Nh.filter(e=>Ey.includes(e.id))]}constructor(){this.on=!0,this.known=new Set,this.cur=null,this.t=0,this.gap=0,this.bark=null,this.seen=[],this.cool={}}say(t,e=7){this.bark={text:t,t:e}}once(t,e,i){this.cool[t]||(this.cool[t]=1,this.say(e,i))}advise(t,e,i,s,r){if(this.cool[t]>0){this.cool[t]-=s;return}r&&!this.bark&&(this.cool[t]=i,this.say(e,7))}replay(t){this.known.delete(t),this.cur=null,this.gap=0,this.forced=t}update(t,e,i){if(this.bark&&(this.bark.t-=t)<=0&&(this.bark=null),e.mission===1&&e.phase==="prep"&&e.timer<30&&this.once("quiet","It seems awfully quiet over on the west side. Probably nothing. It is usually nothing. Once.",8),this.advise("food","The food is nearly gone. I mention it because people get creative.",90,t,e.res.food+e.res.fruit<10&&e.time>40),this.advise("homes","People are sleeping on the beach, Governor. One is in my chair. Build a Shack.",150,t,e.homeless>2&&e.phase!=="siege"),this.advise("jobs","Too many people with nothing to do. They are starting to have ideas. Give them work.",200,t,e.jobless>5&&e.phase!=="siege"),this.advise("morale","They are muttering about you. Not the good kind of muttering.",120,t,e.morale<28),this.advise("wages","The soldiers have not been paid. Nor have I, for six governors.",120,t,e.unpaid>10),this.advise("timber","Short of timber? Click the dock. Smugglers sell anything.",200,t,e.res.timber<6&&e.res.gold>120&&e.phase!=="siege"),!this.on&&!this.forced){this.cur=null;return}let s=this.cur;if(s){this.t+=t;let r=!s.urgent&&this.list(e).find(o=>o.urgent&&!this.known.has(o.id)&&o.when(e,i)&&!o.done(e,i));s.done(e,i)||s.max&&this.t>s.max?(this.known.add(s.id),this.cur=null,this.forced=null,this.gap=s.done(e,i)?.8:2):r&&(this.cur=null,this.gap=0);return}if(!((this.gap-=t)>0||e.phase==="offer"||e.over)){for(let r of this.list(e))if(!this.known.has(r.id)){if(r.done(e,i)&&this.forced!==r.id){this.known.add(r.id);continue}if(!(this.forced?this.forced!==r.id:!r.when(e,i))){this.cur=r,this.t=0,this.seen.includes(r)||this.seen.push(r);return}}}}get line(){if(this.bark)return this.bark.text;let t=this.cur;return t?this.t>40&&t.nag||t.text:null}};var Ay=()=>new Promise((n,t)=>{let e=indexedDB.open("dread-harbor",1);e.onupgradeneeded=()=>e.result.createObjectStore("saves"),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)}),co=async(n,t)=>{let e=await Ay();try{return await new Promise((i,s)=>{let r=e.transaction("saves",n),o=t(r.objectStore("saves"));r.oncomplete=()=>i(o.result),r.onerror=r.onabort=()=>s(r.error)})}finally{e.close()}};var rf=n=>co("readwrite",t=>t.put({...n,version:1},"auto")),of=()=>co("readwrite",n=>n.delete("auto")),af=async()=>{let n=await co("readonly",t=>t.get("auto"));return n?.version===1?n:null},lf=(n,t)=>co("readwrite",e=>e.put({sim:t,version:1},"won"+n)),cf=async n=>{let t=await co("readonly",e=>e.get("won"+n));return t?.version===1?t.sim:null};var ot=n=>document.querySelector(n),hf=n=>String(n).replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),Zn=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`,uf={gold:Zn('<circle cx="12" cy="12" r="9" fill="#f2b632"/><circle cx="12" cy="12" r="6" fill="none" stroke="#a87310" stroke-width="2"/>'),timber:Zn('<rect x="2" y="8" width="19" height="9" rx="4.5" fill="#a36a35"/><circle cx="18" cy="12.500" r="4.500" fill="#dba765"/><circle cx="18" cy="12.500" r="2" fill="none" stroke="#a36a35"/>'),fruit:Zn('<path d="M5 4q0 13 15 14l1 2Q3 23 3 5z" fill="#f7d23e"/><path d="M3 3h3v3H3z" fill="#6b4a2e"/>'),food:Zn('<path d="M2 12q7-9 14 0l5-4v8l-5-4q-7 9-14 0z" fill="#9cc7dc"/><circle cx="6.500" cy="11" r="1.200" fill="#1d2a2c"/>'),sugar:Zn('<path d="M7 5h10l-2 3q6 5 4 13H5Q3 13 9 8z" fill="#f4ead2"/><path d="M8 8h8" stroke="#a87a44" stroke-width="2"/>'),rum:Zn('<path d="M6 3h12q4 9 0 18H6Q2 12 6 3z" fill="#a8652c"/><path d="M4.500 8h15M4.500 16h15" stroke="#3b3230" stroke-width="2"/>'),powder:Zn('<circle cx="11" cy="14" r="8" fill="#0c0f12" stroke="#6b7a80"/><path d="M16 8l3-4" stroke="#d8c08c" stroke-width="2"/><circle cx="20" cy="3.500" r="2" fill="#ff8a30"/>'),pop:Zn('<circle cx="12" cy="7" r="4.500" fill="#e2b083"/><path d="M3 22q0-10 9-10t9 10z" fill="#3f8fb5"/>')},df='<svg viewBox="0 0 92 104"><path d="M8 104q2-30 38-30t38 30z" fill="#3a4b63"/><path d="M36 74l10 15 10-15z" fill="#fff3dc"/><path d="M42 80l4 6 4-6 3 12h-14z" fill="#b3282d"/><ellipse cx="46" cy="46" rx="21" ry="29" fill="#e9bb93"/><path d="M22 42Q18 10 46 11t24 31q6 6 2 15-8 1-8-13-3-11-18-11t-18 11q0 14-8 13-4-9 2-15z" fill="#e8e3d8"/><circle cx="37" cy="46" r="7.500" fill="#fff" stroke="#6b4529" stroke-width="2"/><circle cx="55" cy="46" r="7.500" fill="#fff" stroke="#6b4529" stroke-width="2"/><path d="M44.500 46h3" stroke="#6b4529" stroke-width="2"/><circle cx="39" cy="47" r="2.500"/><circle cx="53" cy="47" r="2.500"/><path d="M30 34q6-5 12-1M50 33q6-4 12 1" stroke="#a59d8c" stroke-width="3" fill="none"/><path d="M46 48l-3 10h6" fill="none" stroke="#b9805a" stroke-width="2"/><path d="M39 66q7-4 14 0" stroke="#7a3f2c" stroke-width="2.500" fill="none"/></svg>',Cy='<svg viewBox="0 0 92 104"><path d="M4 104q4-28 42-28t42 28z" fill="#7a1f2b"/><path d="M34 76l12 18 12-18z" fill="#fff3dc"/><path d="M20 40q-10 34 2 48l12-10V40zM72 40q10 34-2 48L58 78V40z" fill="#a83a1e"/><ellipse cx="46" cy="51" rx="19" ry="25" fill="#b97a50"/><path d="M4 36Q14 8 46 8t42 28q-20-9-42-9T4 36z" fill="#1d1b22"/><path d="M4 36q20-9 42-9t42 9" fill="none" stroke="#f2b632" stroke-width="3"/><path d="M66 12q16-14 20 4-8 8-18 5z" fill="#c8372d"/><path d="M28 40l36 8" stroke="#1d1b22" stroke-width="3"/><ellipse cx="54" cy="48" rx="7" ry="6" fill="#1d1b22"/><ellipse cx="37" cy="48" rx="4.500" ry="3" fill="#fff"/><circle cx="38" cy="48" r="2.200" fill="#2d6b45"/><path d="M31 42q6-4 11 0" stroke="#7c2a14" stroke-width="3" fill="none"/><path d="M37 65q10 6 18-3" stroke="#8d1f2c" stroke-width="3.500" fill="none"/><circle cx="26" cy="62" r="3" fill="none" stroke="#f2b632" stroke-width="2"/></svg>',Uh=class{constructor(){this.sim=new Cn(1+Math.floor(Math.random()*1e6));let t=null;try{t=localStorage.getItem("dh-quality")}catch{}this.autoQ=!t,this.fpsT=-1.2,this.fpsN=0,t||="medium",this.view=new Ja(t),ot("#stage").append(this.view.el),this.sound=new Qa,this.guide=new tl,this.selected=new Set,this.pick=null,this.tool=null,this.rot=0,this.speed=1,this.paused=!1,this.acc=0,this.keys={},this.mouse={x:innerWidth/2,y:innerHeight/2},this.floats=[],this.alerts=[],this.marks=[],this.camMoved=0,this.playing=!1,this.resOn=!0;try{this.resOn=localStorage.getItem("dh-resmap")!=="0"}catch{}this.frames=0,this.html={},this.groups={},this.over=ot("#over"),this.g2=this.over.getContext("2d"),this.buildHud(),this.input(),this.drawMapBase(),this.title(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()}),addEventListener("pagehide",()=>this.save()),this.last=performance.now(),requestAnimationFrame(e=>this.frame(e))}set(t,e){return this.html[t]!==e?(this.html[t]=e,ot(t).innerHTML=e,!0):!1}title(){ot("#modal").className="title",this.view.cam.dist=this.view.now.dist=118,this.view.cam.pitch=this.view.now.pitch=.36,this.level=0;try{let o=localStorage.getItem("dh-level");+localStorage.getItem("dh-won")&&(this.level=1),o!==null&&hn[+o]&&(this.level=+o)}catch{}let t=o=>new Cn(1+Math.floor(Math.random()*1e6),o,this.level),e=0;try{e=+localStorage.getItem("dh-won")||0}catch{}let i=(o,a,l)=>`<button class="mis" data-m="${o}"><small>Mission ${o}${e>=o?", won":""}</small><b>${a}</b><span>${l}</span></button>`;ot("#modal").innerHTML=`<div class="t"><h1>Dread Harbor</h1><p>The last governor fled in the night with the treasury. You found his hat. Nobody questioned it.</p><button class="go" id="cont" hidden></button><div class="lev" role="group" aria-label="Difficulty">${hn.map((o,a)=>`<button data-lv="${a}">${o.name}</button>`).join("")}</div><p id="levd"></p><div class="miss">${i(1,"Under New Management","Feed them, arm them, survive one invasion.")}${i(2,"A Rat in the Rum","There is gold in the volcano. Spain heard.")}${i(3,"Smoke Out the Rat","Find the traitor before the armada finds you.")}${i(4,"Letters of Marque","Your own raiding crew. Four neighbors who mind.")}</div><label><input type="checkbox" id="teach" checked> Let Barnaby teach me</label><label id="bringl" hidden><input type="checkbox" id="bring" checked> <span></span></label></div>`,document.querySelectorAll(".mis").forEach(o=>o.onclick=()=>{let a=+o.dataset.m;this.begin(this.isles[a]&&ot("#bring").checked?Cn.carry(this.isles[a],this.level,a):t(a))}),this.isles={};let s=Promise.all([1,2,3].map(o=>cf(o).catch(()=>null))).then(o=>{o.forEach((h,u)=>{h&&(this.isles[u+2]=h)});let a=ot("#bringl"),l=Object.keys(this.isles);if(!l.length||!a)return;a.hidden=!1;let c=h=>{let u=this.isles[h],d=u.buildings.filter(f=>f.type==="cannon").length;return`${u.villagers.length} people, ${d} cannon tower${d===1?"":"s"}`};a.lastElementChild.textContent=l.length===1?`Bring my Mission ${l[0]-1} island to Mission ${l[0]} (${c(l[0])})`:`Bring the island I won before. ${l.map(h=>`Mission ${h}: ${c(h)}`).join(". ")}`}),r=()=>{document.querySelectorAll("[data-lv]").forEach(o=>{let a=+o.dataset.lv===this.level;o.classList.toggle("on",a),o.setAttribute("aria-pressed",a)}),ot("#levd").textContent=hn[this.level].desc};r(),document.querySelectorAll("[data-lv]").forEach(o=>o.onclick=()=>{this.level=+o.dataset.lv;try{localStorage.setItem("dh-level",this.level)}catch{}r()}),af().then(o=>{let a=ot("#cont");if(!o||!a)return;let l=Math.floor(o.sim.time-(o.sim.t0||0));a.textContent=`Continue Mission ${o.sim.mission} (${hn[o.sim.level||0].name}), ${Math.floor(l/60)}:${String(l%60).padStart(2,"0")} in`,a.hidden=!1,a.onclick=()=>this.begin(Cn.load(o.sim),o)}).catch(()=>{});try{let o=+sessionStorage.getItem("dh-next");sessionStorage.removeItem("dh-next"),o&&s.then(()=>this.begin(this.isles[o]?Cn.carry(this.isles[o],this.level,o):t(Math.abs(o))))}catch{}}begin(t,e){try{localStorage.setItem("dh-level",t.level)}catch{}let i=this.view,s=t.mission===2,r=t.mission===3,o=t.mission===4;this.sim=t,i.reset(t),this.guide.on=ot("#teach").checked,e&&(this.guide.known=new Set(e.known),this.guide.seen=this.guide.all.filter(a=>e.seen.includes(a.id)),this.guide.on=e.on),ot("#modal").innerHTML="",ot("#modal").className="",ot("#hud").hidden=!1;for(let a in qt)qt[a].mission&&(ot("#b-"+a).hidden=qt[a].mission>t.mission);ot("#bar").classList.toggle("twelve",t.mission>1),ot("#bar").classList.toggle("eleven",t.mission===1),ot("#bar").classList.toggle("fourteen",o),this.playing=!0,this.saveT=0,this.sound.start(),this.sound.mode=t.phase==="siege"?"battle":t.phase==="prep"?"tense":"calm",i.cam.dist=74,i.cam.pitch=.74,i.cam.x=3,i.cam.z=14,i.now.yaw%=Math.PI*2,i.cam.yaw=i.now.yaw>Math.PI?Math.PI*2:0,e?(this.paused=!0,this.toast("Welcome back. Press Pause to carry on.","good"),t.phase==="offer"&&(r?this.trap():this.offer())):t.carried?(this.guide.say(o?"The flag still has a skull on it, Governor, and yet we grow bananas. The Smuggler Queen sent a letter. She says there are four rich neighbors out there and nobody is robbing them. I am only passing it on.":r?"I have not slept, Governor. Spain is building an armada, and somebody HERE is writing to them. Watch for a hood where no hood should be. Trust nobody. Except me. Obviously me.":"Same island, same hat. I have moved my things into the cellar. Someone told Spain where to land last time, Governor, and it was not me. I would like that written down.",11),t.grow>1.02&&this.toast(`${o?"Your neighbors have":"Spain has"} seen your defenses. Their crews are ${Math.round((t.grow-1)*100)}% bigger.`,"bad")):o?this.guide.say("The flag still has a skull on it, Governor, and yet we grow bananas. The Smuggler Queen sent a letter. She says there are four rich neighbors out there and nobody is robbing them. I am only passing it on.",12):r?this.guide.say("Spain is building an armada, Governor, and somebody HERE is writing to them. Watch for a hood where no hood should be. Trust nobody. Except me. Obviously me.",11):s&&this.guide.say("We won, Governor, and half the town is still standing. Also, someone told Spain exactly where to land. It was not me. I would like that written down.",11)}save(){if(!this.playing||this.sim.over)return Promise.resolve();let t=this.guide;return rf({sim:this.sim.save(),known:[...t.known],seen:t.seen.map(e=>e.id),on:t.on}).catch(()=>{this.saveBad||(this.saveBad=!0,this.toast("This browser is not letting the game save.","bad"))})}offer(){this.sound.play("horn"),this.setTool(null);let t=i=>{let s=vr[i].ships+this.sim.moreShips;return`${s} warship${s>1?"s":""}`},e=(i,s,r,o,a,l,c)=>`<button class="opt" data-c="${i}"><b>${s}</b>${r}<small class="g">${o}</small><small class="c">${a}</small><small class="f">${l?`<span class="g">Pleases ${l}</span>`:""}${c?`<span class="c">Angers ${c}</span>`:""}</small></button>`;ot("#modal").innerHTML=`<div class="card"><div class="who"><div class="face">${Cy}</div><div><h2>The Smuggler Queen</h2><p>"Nice hat, Governor. See that Spanish merchantman drifting off your harbor? Broken rudder, sleepy crew, belly full of silver. Seems a shame to let it leave."</p></div></div><div class="opts">
      ${e("raid","Raid it","Take everything.","+600 gold, 2 captured cannons","Spain is furious: "+t("raid"),"the Smugglers","the Faithful and the Merchants")}${e("tax","Tax it","A modest harbor fee.","+250 gold","Spain is annoyed: "+t("tax"),"","nobody much")}${e("pass","Let it pass","Wave politely.","A clear conscience",t("pass")+" will come anyway","the Faithful and the Merchants","the Smugglers")}</div></div>`,document.querySelectorAll(".opt").forEach(i=>i.onclick=()=>{this.sim.choose(i.dataset.c),ot("#modal").innerHTML="",this.sound.play("done")})}trap(){this.setTool(null);let t=this.sim,e=this.paused;this.sound.play("win");let i=(s,r,o)=>{let a=t.guard(s),l=yo[s==="dock"?"dock":"beach"],c=(l.ships||l.flank)+(s==="dock"&&t.grow>=1.45?1:0)+t.moreShips;return`<button class="opt" data-c="${s}"><b>${r}</b>${o}<small class="${a.towers?"g":"c"}">${a.towers} cannon tower${a.towers===1?"":"s"} nearby</small><small>${a.men} soldier${a.men===1?"":"s"} there now</small><small class="c">${c} warships</small></button>`};ot("#modal").innerHTML=`<div class="card"><div class="who"><div class="face">${df}</div><div><h2>Caught!</h2><p>It was <b>${bo[t.traitor]}</b>, all along. "I <i>liked</i> them," says Barnaby. "They still have one letter to send. Spain will land wherever it says. What does it say, Governor?"</p></div></div><div class="opts">${i("dock","The harbor","Up the dock and into the town.")}${i("west","The west beach","A long walk to the mansion.")}${i("north","The north beach","Close to the gold, far from town.")}</div><p>All of them will come to that one place. You get ${vo} seconds to prepare.</p></div>`,document.querySelectorAll(".opt").forEach(s=>s.onclick=()=>{t.setTrap(s.dataset.c),ot("#modal").innerHTML="",this.paused=e,this.sound.play("done")})}notebook(t){let e=this.sim,i=su(e),s=e.notes.length,r=ul(e),o=this.noteWas??=this.paused;this.paused=!0,this.didNotes=!0,ot("#modal").innerHTML=`<div class="card" id="book"><h2>The notebook</h2><p>${s?`Each clue fits two factions. The traitor's faction should fit ${Ce.lies[e.level]?"most of them":"every one"}.`:"No clues yet. The rat drops one after every bit of mischief. Look for a gold question mark."}${Ce.lies[e.level]?" Beware: the rat has started planting false clues. Only what they drop while running is certain.":""}</p>
      ${s?`<ul class="clues">${e.notes.map(({i:l,sure:c})=>`<li><b>${ji[l].what}${c?" <em>certain</em>":""}</b><span>${ji[l].means}</span><small>${ji[l].fits.map(h=>He[h].name).join(" or ")}</small></li>`).join("")}</ul>`:""}
      <div class="sus">${Object.keys(He).map(l=>{let c=e.wrong.includes(l);return`<div class="${c?"out":""}"><b>${He[l].name}</b><span>${c?"Innocent, and furious":`Fits ${i[l]} of ${s}`}</span>${c?"":`<button class="btn ${t===l?"hot":""}" data-acc="${l}" ${r?"disabled":""}>${t===l?"Yes, accuse them":"Accuse"}</button>`}</div>`}).join("")}</div>
      <p>${t?`<b>Are you sure?</b> If ${He[t].name} are innocent, they will be furious, and Spain comes ${Ce.wrongCost} seconds sooner.`:r?r+".":"Accuse the right faction and you choose where Spain lands. Accuse the wrong one and you will regret it."}</p><button class="go" id="bookx">Close</button></div>`;let a=()=>{ot("#modal").innerHTML="",this.paused=this.noteWas,this.noteWas=null};ot("#bookx").onclick=a,document.querySelectorAll("[data-acc]").forEach(l=>l.onclick=()=>{let c=l.dataset.acc;if(t!==c)return this.notebook(c);a();let h=ru(e,c);h&&this.toast(h,"bad")})}table(){let t=this.sim,e=t.crew;if(!e)return;this.tableWas==null&&(this.tableWas=this.paused),this.paused=!0,this.didTable=!0;let i=ki[e.captain],s=ot("#tablecard"),r=s?s.scrollTop:0,o=e.state==="out",a=t.phase!=="town",l=To(t),c=o?e.home||e.result?"On the way home":`Out hunting ${Xt[e.target].adj} ships${e.rogue?", against your orders":""}`:t.has("cove")?l||"Ready to sail":"No cove to sail from",h=p=>Object.keys(p).map(x=>`${p[x]} ${{gold:"gold",powder:"gunpowder",timber:"timber",food:"fish",fruit:"bananas"}[x]}`).join(", "),u=p=>p>.85?"very likely":p>.68?"likely":p>.5?"even odds":"risky",d=p=>p<30?"#4f9a3a":p<55?"#d49a1a":p<80?"#d9662a":"#c8372d",f=(p,x,g="",m="")=>`<button class="btn ${m}" data-tb="${p}" ${g}>${x}</button>`;ot("#modal").innerHTML=`<div class="card" id="tablecard"><div class="cap"><div><h2>${i.name}</h2><p>${i.who}</p></div><div class="capr"><b>${c}</b><small>Crew ${e.men} of ${ee.men}. Ship ${Math.round(e.hull)}%.${t.lent.length?` Aboard: ${fu(t)}.`:""}</small>${o?e.home||e.result?"":f("recall","Call them home"):f("captain",`New captain: ${ee.captain}g`,t.res.gold<ee.captain?"disabled":"")}</div></div>
      <div class="ord"><div><b>How bold?</b><div class="row">${ee.bold.map((p,x)=>f("bold",p.name,`data-v="${x}" aria-pressed="${e.bold===x}"`,e.bold===x?"on":"")).join("")}</div><small>${["Smaller hauls, fewer enemies.","Fair hauls, fair trouble.","Biggest hauls. Everyone will hear about it."][e.bold]}</small></div>
      <div><b>Going out?</b><div class="row">${f("sail","Keep raiding",`aria-pressed="${e.sail}"`,e.sail?"on":"")}${f("stay","Stay home",`aria-pressed="${!e.sail}"`,e.sail?"":"on")}</div><small>They never set out during an attack.</small></div>
      <div><b>Lend them squads</b><div class="row">${t.squads.filter(p=>p.type!=="militia").map(p=>f("lend",`${p.group} ${p.type==="musketeer"?"Muskets":"Cutlass"}`,`data-v="${p.id}" aria-pressed="${!!p.aboard}"`,p.aboard?"on":"")).join("")||"<small>No squads here.</small>"}</div><small>Bigger hauls, better odds. They will not be here if a fleet is.</small></div></div>
      ${t.demand?`<div class="dem"><span><b>${Xt[t.demand.k].name} demand${t.demand.k==="dutch"?"":"s"} ${t.demand.gold} gold</b> or things get worse.</span>${f("pay",`Pay ${t.demand.gold}g`,t.res.gold<t.demand.gold?"disabled":"")}</div>`:""}
      <div class="nat">${Object.keys(Xt).map(p=>{let x=Xt[p],g=t.temper[p],m=ml(t,p);return`<div style="border-top-color:${x.color}"><b>${x.name}</b><em style="color:${d(g)}">${Ts(g)}</em><i><u style="width:${g}%;background:${d(g)}"></u></i><p>${x.prize}</p><p>About ${Math.round(Mo(x.haul)*ee.bold[e.bold].haul*i.haul)} gold a trip, ${u(So(t,p))}.</p><p class="sty">${x.style}</p><div class="row">${f("leave",e.leave[p]?"Rob: no":"Rob: yes",`data-v="${p}" aria-pressed="${!e.leave[p]}"`,e.leave[p]?"":"hot")}${f("gift",`Gift ${m}g`,`data-v="${p}" ${t.res.gold<m||a?"disabled":""}`)}</div></div>`}).join("")}</div>
      ${t.reports.length?`<p class="log"><b>Last trip:</b> ${(p=>`${Xt[p.k].adj} ship, ${p.ok?"taken":"got away"}. ${h(p.haul)}.${p.men?` Lost ${p.men} hand${p.men>1?"s":""}.`:""}`)(t.reports[0])}</p>`:""}<button class="go" id="tablex">Done</button></div>`,ot("#tablecard").scrollTop=r,ot("#tablex").onclick=()=>{ot("#modal").innerHTML="",this.paused=this.tableWas,this.tableWas=null},document.querySelectorAll("[data-tb]").forEach(p=>p.onclick=()=>{let x=p.dataset.tb,g=p.dataset.v,m="";if(x==="bold")e.bold=+g;else if(x==="sail")e.sail=!0;else if(x==="stay")e.sail=!1;else if(x==="lend"){let M=t.squads.find(b=>b.id===+g);M&&(M.aboard=!M.aboard)}else x==="leave"?e.leave[g]=!e.leave[g]:x==="gift"?(m=lu(t,g),this.didGift=!0):x==="pay"?(m=gl(t),this.didGift=!0):x==="recall"?m=au(t):x==="captain"&&(m=pl(t));m&&this.toast(m,"bad"),this.sound.play(x==="gift"||x==="pay"||x==="captain"?"coin":"click"),this.table()})}ending(t){if(of().catch(()=>{}),t.won)try{localStorage.setItem("dh-won",Math.max(+localStorage.getItem("dh-won")||0,this.sim.mission))}catch{}let e=t.won?lf(this.sim.mission,this.sim.save()).then(()=>!0,()=>!1):Promise.resolve(!1);this.setTool(null),this.sound.play(t.won?"win":"lose"),this.sound.mode="calm";let i=this.sim,s=i.mission===2,r=i.mission===3,o=i.mission===4,a=t.medals,l=Math.floor(i.time-i.t0),c=u=>{try{sessionStorage.setItem("dh-next",u)}catch{}e.then(()=>location.reload())},h=(u,d,f)=>`<div class="medal ${u?"on":""}"><b>${d}</b>${f}</div>`;setTimeout(()=>{ot("#modal").innerHTML=`<div class="card"><h2>${t.won?"Victory, somehow":"Your reign is over"}</h2><p><b>Level: ${i.L.name}</b>${t.won&&i.level<hn.length-1?`. ${hn[i.level+1].name} is waiting, on the main menu.`:""}</p><p>${hf(t.text)}</p><div class="stats"><div><b>${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}</b>in power</div><div><b>${i.kills}</b>attackers beaten</div><div><b>${i.deaths}</b>villagers lost</div><div><b>${i.stats.lost}</b>structures lost</div><div><b>${o?Math.round(i.plunder).toLocaleString("en-US"):r?i.foiled:s?i.mined:i.rumMade}</b>${o?"gold in plunder":r?"crimes stopped":s?"gold dug up":"rum made"}</div></div>
      ${t.won?`<div class="medals">${h(a.bloodless,"Not a Scratch","Lose no villagers")}${h(a.volunteers,"Professionals Only","Never raise militia")}${o?h(a.diplomat,"Friends Like These","Finish with a neighbor who is still calm"):r?h(a.sleuth,"Elementary","Catch the traitor with no wrong guesses"):s?h(a.vault,"Not One Nugget","Never lose a gold mine"):h(a.greedy,"Worth It","Win after raiding the ship")}</div>${o?`<p><b>The neighbors have a new word for this place.</b> "I had it translated," says Barnaby. "In all four languages it means <i>do not</i>." ${ki[i.crew?.captain||"maud"].name} is already asking about the big island. The one nobody comes back from.</p>`:r?`<p>${i.caught?`<b>${bo[i.traitor]}, is rowed out to Spain, </b>with the bill for the damage. `:`<b>A hooded figure is found asleep in a rowboat.</b> It is ${bo[i.traitor]}. It was the ${hf(He[i.traitor].name.replace("The ",""))} all along. `}Barnaby unpacks for the first time in years. "No more armadas, Governor. The Smuggler Queen did mention another island, though. Bigger. Nobody has come back from it."</p>`:s?'<p><b>Barnaby counts the gold twice.</b> "Two thousand, Governor. They knew about the mine, though. They knew which beach. Our rat is still in the rum."</p>':'<p><b>Before he is rowed out, a captured officer laughs.</b> "You think we <i>guessed</i> where to land? Someone in your town drew us a map."</p>'}`:'<p>Barnaby has already begun a letter to the next governor. It starts, "Dear Sir or Madam, about the hat."</p>'}<p id="kept"></p>${t.won&&!o?`<button class="go" id="next">Mission ${i.mission+1}</button> `:""}<button class="${t.won&&!o?"btn":"go"}" id="again">${t.won?"Play again":"Try again"}</button> <button class="btn" id="menu">Main menu</button> <button class="btn" id="about">Look around</button></div>`,ot("#again").onclick=()=>c(i.mission>1&&!i.carried?-i.mission:i.mission),ot("#menu").onclick=()=>e.then(()=>location.reload()),e.then(u=>{let d=ot("#kept");d&&u&&(d.textContent=o?"Your island is kept, whatever comes next.":`Your island is kept. Mission ${i.mission+1} picks up right here.`)}),ot("#next")&&(ot("#next").onclick=()=>c(i.mission+1)),ot("#about").onclick=()=>{ot("#modal").innerHTML="",this.set("#goal",`<h3>${t.won?"Victory":"Defeat"}</h3><button class="go" onclick="location.reload()">New game</button>`)}},t.won?1800:2600)}help(){let t=this.paused;this.paused=!0;let e=(s,r)=>`<div><kbd>${s}</kbd> ${r}</div>`;ot("#modal").innerHTML=`<div class="card"><h2>Help</h2><div class="help">${e("Left drag","move the map")}${e("Wheel","zoom")}${e("Look out from here","click a building first")}${e("Look button","then drag to turn and tilt")}${e("Wheel button drag","also turns and tilts")}${e("Click a soldier","select everyone of that kind")}${e("Click a number","select just that squad")}${e("Right drag","select a group")}${e("Click the map","send selected troops there")}${e("Click an enemy","attack")}${e("Right click","let go, or cancel")}${e("Shift","add to a selection, or place several")}<div><b>Keyboard, if you like it</b></div>${e("Space","pause; orders still work")}${e("W A S D, Q E","move, turn")}${e("1 to 9","select a squad")}${e("Shift + 1 to 9","save a group")}${e("G, F","set fallback, fall back")}${e("R","turn a building")}${e(", and .","slower, faster")}${e("B","alarm bell")}</div>
      <h3 style="margin-top:14px">Barnaby's lessons</h3><div class="les">${this.guide.seen.map(s=>`<button class="btn" data-l="${s.id}">${s.title}</button>`).join("")||"None yet."}</div>
      <button class="btn ${this.guide.on?"on":""}" id="hb">Teaching: ${this.guide.on?"on":"off"}</button> <button class="btn" id="hq">Graphics: ${this.view.q}</button> <button class="btn" id="hs">Sound: ${this.sound.muted?"off":"on"}</button><br><button class="go" id="hc">Back to it</button> <button class="btn" id="hm">Save and go to the menu</button></div>`;let i=()=>{ot("#modal").innerHTML="",this.paused=t};ot("#hc").onclick=i,ot("#hm").onclick=()=>this.save().then(()=>location.reload()),ot("#hb").onclick=()=>{this.guide.on=!this.guide.on,this.paused=t,this.help()},ot("#hq").onclick=()=>{this.setQuality({high:"medium",medium:"low",low:"high"}[this.view.q]),this.paused=t,this.help()},ot("#hs").onclick=()=>{this.sound.mute(!this.sound.muted),this.paused=t,this.help()},document.querySelectorAll("[data-l]").forEach(s=>s.onclick=()=>{this.guide.replay(s.dataset.l),i()})}setQuality(t){this.view.quality(t),this.autoQ=!1;try{localStorage.setItem("dh-quality",t)}catch{}}tune(t){if(!this.autoQ||document.hidden)return;let e=this.view;if(!this.tuned){if(this.frames<25)return;this.tuned=!0;for(let[s,r]of[["high",11],["medium",14],["low",0]]){e.quality(s);let o=e.cost();if(this.cost={...this.cost,[s]:+o.toFixed(1)},o<r)break;s==="low"&&o>18&&(e.lowScale=.7,e.quality("low"))}this.fpsT=-2,this.fpsN=0;return}if(t>.7||(this.fpsT+=t,this.fpsT>0&&this.fpsN++,this.fpsT<4))return;let i=this.fpsN/this.fpsT;this.fpsT=0,this.fpsN=0,this.slow=i<22?(this.slow||0)+1:0,this.slow>=2&&e.q!=="low"&&(this.slow=0,this.fpsT=-2,e.quality(e.q==="high"?"medium":"low"))}buildHud(){let t=o=>{let a=qt[o];return`<button class="b" id="b-${o}" data-t="${o}"><img alt="" src="${this.view.thumb[o]}"><span>${a.name}</span><small></small></button>`},e=o=>Object.keys(qt).filter(a=>qt[a].cat===o).map(t).join("");ot("#bar").innerHTML=e("town")+"<hr>"+e("war"),document.querySelectorAll(".face").forEach(o=>o.innerHTML=df),ot("#speeds").innerHTML=`<button id="pause" title="Pause (Space)">Pause</button>${[1,2,3].map(o=>`<button data-s="${o}" title="Speed ${o}">${o}x</button>`).join("")}<button id="helpb" title="Help">Help</button>`;let i=o=>{if(o.type==="click"?o.detail!==0:o.button!==0)return;let a=o.target.closest("button");if(!a||a.disabled)return;o.type!=="click"&&o.preventDefault();let l=a.dataset,c=this.sim;if(l.t)this.setTool(this.tool===l.t?null:l.t),this.sound.play("click");else if(l.s)this.speed=+l.s,this.paused=!1,this.didSpeed=!0;else if(a.id==="pause")this.pauseToggle();else if(a.id==="helpb")this.help();else if(a.id==="pop"||a.id==="folkp")this.folk=this.folk==="people"?!1:"people",this.didPeople=!0,this.sound.play("click");else if(a.id==="folkm")this.folk=!0,this.didFolk=!0,this.sound.play("click");else if(a.id==="morale"&&this.folk==="people")this.folk=!0,this.didFolk=!0,this.sound.play("click");else if(a.id==="morale"||a.id==="folkx")this.folk=a.id==="morale"&&!this.folk,this.didFolk=!0,this.sound.play("click");else if(a.id==="look"){o.type==="click"&&this.setLook(!this.looking);return}else if(a.id==="turnl"||a.id==="turnr")this.view.cam.yaw+=(a.id==="turnl"?-1:1)*Math.PI/4,this.camMoved+=10;else if(a.id==="bell")c.toggleBell();else if(l.p)c.policy!==l.p&&this.toast({sell:"Selling the rum. Merchants approve; the Dockworkers go thirsty.",half:"Half sold, half poured. Nobody is thrilled. Nobody is furious.",pour:"Pouring the rum. Dockworkers cheer; Merchants and the Faithful do not."}[l.p]),c.setPolicy(l.p),this.sound.play("coin");else if(l.g){let h=!c.selling[l.g],u=Ge[l.g];c.setSelling(l.g,h),this.didTrade=!0,this.toast(h?`Selling spare ${u.name.toLowerCase()}: ${u.n} for ${c.cratePrice(l.g)} gold. ${u.keep} always kept back.`:`Keeping all the ${u.name.toLowerCase()}.`),this.sound.play("coin")}else if(a.id==="ready")c.startNow();else if(l.sq){let h=c.squads.find(u=>u.id===+l.sq);h&&this.select([h],o.shiftKey)}else l.do&&this.action(l.do,l);this.hud()};ot("#hud").addEventListener("pointerdown",i),ot("#hud").addEventListener("click",i),ot("#hud").addEventListener("mousedown",o=>o.preventDefault()),ot("#hud").addEventListener("pointerover",o=>{let a=o.target.closest(".b"),l=ot("#tip");if(a){let c=qt[a.dataset.t],h=this.sim.cost(a.dataset.t);l.innerHTML=`<b>${c.name}</b><br>${c.desc}<br><b>${h.gold} gold, ${h.timber} timber</b>${a.dataset.t==="wall"?" each":""}`;let u=a.getBoundingClientRect();l.hidden=!1,l.style.left=vt(u.left-60,8,innerWidth-260)+"px",l.style.top=u.top-l.offsetHeight-14+"px"}else l.hidden=!0});let s=ot("#map"),r=o=>{let a=s.getBoundingClientRect();this.view.cam.x=(o.clientX-a.left)/a.width*190-95,this.view.cam.z=(o.clientY-a.top)/a.height*150-75,this.camMoved+=30};s.addEventListener("pointerdown",o=>{o.button!==2&&(s.setPointerCapture(o.pointerId),r(o),this.mapDrag=!0)}),s.addEventListener("pointermove",o=>this.mapDrag&&r(o)),s.addEventListener("pointerup",()=>this.mapDrag=!1),s.addEventListener("contextmenu",o=>{o.preventDefault();let a=s.getBoundingClientRect();this.orderAt((o.clientX-a.left)/a.width*190-95,(o.clientY-a.top)/a.height*150-75)})}action(t,e){let i=this.sim,s=this.pick,r="";if(t==="table")this.setTool(null),this.table();else if(t==="pay")r=gl(i),this.didGift=!0;else if(t==="notebook")this.setTool(null),this.notebook();else if(t==="w+")i.setWorkers(s,s.want+1);else if(t==="w-")i.setWorkers(s,Math.min(s.want,i.workersOf(s))-1);else if(t==="repair")i.repair(s)||(r="Not enough timber");else if(t==="repairall")i.repairAll()||(r="Not enough timber");else if(t==="demolish")i.demolish(s),this.pick=null;else if(t==="powder")r=i.buyPowder(),this.didPowder=!0;else if(t==="timber")r=i.buyTimber();else if(t==="dock")this.setTool(null),this.selected.clear(),this.pick=i.dock,this.didTrade=!0;else if(t==="sell")r=i.sellNow(e.k);else if(t==="hire")r=i.hire(e.u);else if(t==="militia")r=i.raiseMilitia();else if(t==="stance")for(let o of this.selected)i.setStance(o,e.v);else if(t==="resmap"){this.resOn=!this.resOn;try{localStorage.setItem("dh-resmap",this.resOn?"1":"0")}catch{}}else if(t==="lookout")this.view.eye?this.setLook(!1):(this.view.lookout(s),this.setLook(!0));else if(t==="turn")this.rot=(this.rot+1)%4;else if(t==="fallset")this.mode="fallback",this.toast("Click where they should fall back to.");else if(t==="fall")this.fallBack();else if(t==="disband"){for(let o of[...this.selected])i.disband(o);this.selected.clear()}r?(this.toast(r,"bad"),this.sound.play("bad")):this.sound.play(t==="powder"||t==="timber"||t==="sell"||t==="hire"?"coin":"click")}toast(t,e="info"){let i=document.createElement("div");i.className="toast "+e,i.textContent=t;let s=ot("#toasts");if(![...s.children].some(r=>r.textContent===t)){for(s.append(i);s.children.length>4;)s.firstChild.remove();setTimeout(()=>i.remove(),e==="bad"?5200:3800)}}hud(){let t=this.sim,e=t.res,i=(h,u,d,f)=>`<div class="r ${f?"low":""}" title="${d}">${uf[h]}${u}</div>`;this.set("#res",i("gold",Math.floor(e.gold),"Gold")+i("timber",Math.floor(e.timber),"Timber",e.timber<5)+i("food",Math.floor(e.food),"Fish",e.food+e.fruit<10)+i("fruit",Math.floor(e.fruit),"Bananas")+i("sugar",e.sugar,"Sugar")+i("rum",e.rum,"Rum on the dock")+i("powder",e.powder,"Gunpowder",e.powder<5));let s=t.homeless,r=t.idle;this.set("#popw",`<button class="r" id="pop" title="People and beds. Click for homes, jobs and food">${uf.pop}${t.villagers.length}/${t.housing}${s?`<em class="bad">${s} homeless</em>`:""}${r?`<em class="${t.jobless>si.spare?"bad":""}">${r} idle</em>`:""}</button>`);let o=(h,u,d,f)=>`<${h==="morale"?"button":"div"} class="meter" id="${h}"><span><b>${u}</b>${Math.round(d)}</span><i><u style="width:${d}%;background:${f}"></u></i></${h==="morale"?"button":"div"}>`;this.set("#mood",o("morale","Morale \u25BE",t.morale,t.morale<30?"#e2554a":t.morale<55?"#f2b632":"#7cc25a")+o("infamy",t.mission===4?"Angriest":"Infamy",t.infamy,"#e2554a")),this.folkPanel(),ot("#pause").classList.toggle("on",this.paused),ot("#pause").textContent=this.paused?"Paused":"Pause",document.querySelectorAll("[data-s]").forEach(h=>h.classList.toggle("on",+h.dataset.s===this.speed));for(let h in qt)if(qt[h].cat){let u=ot("#b-"+h),d=t.cost(h),f=`${d.gold}g ${d.timber}t`,p=u.lastElementChild;p.textContent!==f&&(p.textContent=f),u.classList.toggle("no",e.gold<d.gold||e.timber<d.timber),u.classList.toggle("on",this.tool===h)}if(!t.over){let h=t.objectives(),u=`<h3>${h.title}</h3><ul>${h.list.map(d=>`<li class="${d.done?"d":""}">${d.text}${d.of>1?` (${d.n}/${d.of})`:""}</li>`).join("")}</ul>`;if(t.phase==="prep"){let d=Math.ceil(t.timer);u+=`<div id="timer">Sails expected in<br><b>${Math.floor(d/60)}:${String(d%60).padStart(2,"0")}</b> <button class="btn" id="ready">I'm ready</button></div>`}t.mission===3&&!t.caught&&(u+=`<div id="notes"><button class="btn" data-do="notebook">Notebook: ${t.notes.length} clue${t.notes.length===1?"":"s"}</button></div>`),t.crew&&(u+=`<div id="table"><button class="btn" data-do="table">Captain's table</button><small>${t.crew.state==="out"?t.crew.waiting?"Waiting out at sea":t.crew.result||t.crew.home?"Sailing home":`Hunting ${Xt[t.crew.target].adj} ships`:To(t)||"Getting ready to sail"}</small></div>`),t.demand&&(u+=`<div id="demand"><b>${Xt[t.demand.k].name}: "${t.demand.gold} gold. Now."</b><button class="btn" data-do="pay" ${e.gold<t.demand.gold?"disabled":""}>Pay</button><small>${Math.ceil(t.demand.t)}s</small></div>`),(t.has("distillery")||t.policy)&&(u+=`<div id="policy"><b>The rum</b><div>${[["sell","Sell"],["half","Half"],["pour","Pour"]].map(([d,f])=>`<button class="btn ${t.policy===d?"on":""}" data-p="${d}">${f}</button>`).join("")}</div></div>`),(t.has("lumber")||t.has("fishing"))&&(u+='<div id="trade"><button class="btn" data-do="dock">Sell goods at the dock</button></div>'),this.set("#goal",u)}this.set("#squads",(t.has("barracks")&&!t.over?`<div id="hire"><b>Hire troops</b><small>${t.regulars} of ${t.capacity} squads</small>${["musketeer","cutlass"].map(h=>`<button class="btn" data-do="hire" data-u="${h}" ${t.regulars>=t.capacity||e.gold<_s?"disabled":""} title="8 men. ${h==="musketeer"?"Shoot from range, best on walls":"Tough, fight hand to hand"}">${h==="musketeer"?"Musketeers":"Cutlass Crew"}<span>${_s}g</span></button>`).join("")}<small>${t.regulars>=t.capacity?t.count("barracks",!1)<2?"Full. A second barracks holds 3 more.":"That is the most you can have.":`Each squad is 8 men, paid ${go}g a minute.`}</small></div>`:"")+t.squads.map(h=>{let u=h.units.reduce((d,f)=>d+f.hp,0)/((h.type==="militia"?6:8)*ze[h.type].hp)*100;return`<button class="sq ${this.selected.has(h)?"on":""} ${h.routed?"run":""}" data-sq="${h.id}"><em>${h.group}</em><b>${ze[h.type].name}</b><small>${h.units.length} men${h.routed?", running!":h.morale<45?", shaken":""}</small><span><i><u style="width:${u.toFixed(0)}%;background:#7cc25a"></u></i><i><u style="width:${h.morale.toFixed(0)}%;background:#58a9d0"></u></i></span></button>`}).join("")),this.fitSquads(),ot("#bell").classList.toggle("on",t.bell),ot("#bell").textContent=t.bell?"All clear":"Ring bell",this.infoPanel();let a=this.guide.line;ot("#barnaby").hidden=!a,a&&this.set("#barnaby p",a);let l=!this.guide.bark&&this.guide.cur,c=l?l.tool&&this.tool===l.tool?null:l.glow:null;document.querySelectorAll(".glow").forEach(h=>{(!c||!h.matches(c))&&h.classList.remove("glow")}),c&&ot(c)?.classList.add("glow")}people(){let t=this.sim,e=t.villagers.length,i=t.housing,s=t.homeless,r=t.idle,o=t.jobless,a=t.openJobs,l=t.res,c=e*mo,h=t.foodPerMin("fishing"),u=t.foodPerMin("banana"),d=h+u-c,f=I=>t.moraleWhy.filter(E=>I.test(E[0])).map(E=>`${E[0]} ${E[1]>0?"+":"\u2212"}${Math.abs(E[1])}`).join(", ")||"No effect on morale",p=(I,E,A="")=>`<li class="${A}">${I}<b>${E}</b></li>`,x=(I,E,A,R,w)=>`<section><header><b>${I}</b><em style="color:${E}">${A}</em></header><ul>${R}</ul><small>${w}</small></section>`,g="#4f9a3a",m="#c8372d",M="#b87a10",b=d<-.5?(l.food+l.fruit)/-d:null,y=t.plain>si.plainAfter;return`<button class="btn" id="folkx" aria-label="Close">\xD7</button><h3>${e} people</h3><p>What they need from you. All of it counts toward everyone's morale${t.phase==="siege"?", once the shooting stops":""}.</p><button class="btn" id="folkm">Factions and morale</button>`+x("Homes",s?m:g,s?`${s} homeless`:"All housed",p("Beds",i)+p("Sleeping outside",s,s?"n":"y")+p("Morale",f(/outside/)),s?`Build ${Math.ceil(s/qt.shack.houses)} more shack${s>qt.shack.houses?"s":""}.`:"People move in when there is a free bed. A few also come for open jobs, bed or not.")+x("Jobs",o>si.spare?m:g,o>si.spare?"Too many idle":"Fine",p("Working",e-r)+p("Idle now",r)+p("Out of work a while",o,o>si.spare?"n":"y")+p("Open jobs",a)+p("Morale",f(/work/)),`Idle people do the building, so up to ${si.spare} out of work bothers nobody.`)+x("Food",l.food+l.fruit<=0?m:y||b!=null?M:g,l.food+l.fruit<=0?"Starving":y?"Sick of fish":b!=null?"Running down":"Plenty",p("Fish caught a minute",Math.round(h))+p("Bananas a minute",Math.round(u),u?"y":"")+p("Eaten a minute",Math.round(c))+p("Morale",f(/fish|meals|Food|Starving/)),b!=null?`At this rate the food lasts about ${Math.max(1,Math.round(b))} minute${Math.round(b)>1?"s":""}.`:u?"Fish and bananas keep everyone cheerful.":"Nothing but fish gets old after a few minutes. Try a Banana Grove.")}fitSquads(){let t=this.sim.squads.length,e=[t,innerWidth,innerHeight,ot("#hire")?.offsetHeight].join();if(e===this.fitKey)return;this.fitKey=e;let i=ot("#squads"),s=ot("#bar").getBoundingClientRect().top-i.getBoundingClientRect().top-8;i.classList.remove("slim"),i.style.maxHeight="",(i.offsetHeight>s||t>3)&&i.classList.add("slim"),i.style.maxHeight=Math.max(120,s)+"px",ot("#hud").classList.toggle("army",i.offsetHeight>s-175)}folkPanel(){let t=this.sim,e=ot("#folk");if(e.hidden=!this.folk,!this.folk)return;let i=r=>r>=Yi?"#4f9a3a":r<=Zi?"#c8372d":"#d99a1f",s=r=>r>0?"+"+r:r<0?"\u2212"+-r:"";if(this.folk==="people"){this.set("#folk",this.people());return}this.set("#folk",`<button class="btn" id="folkx" aria-label="Close">\xD7</button><h3>Morale ${Math.round(t.morale)}</h3><p>The average of four factions, by their share of the town. At zero, they put you back in the rowboat.</p><button class="btn" id="folkp">Homes, jobs and food</button>${t.moraleWhy.length?`<p class="all"><b>Felt by everyone:</b> ${t.moraleWhy.map(r=>`${r[0]} ${s(r[1])}`).join(", ")}</p>`:""}`+Object.entries(He).map(([r,o])=>{let a=t.factions[r];return`<section><header><b>${o.name}</b><small title="Share of the town">${Math.round(o.share*100)}%</small><em style="color:${i(a)}">${a>=Yi?"Happy":a<=Zi?"Angry":"Content"} ${Math.round(a)}</em></header><i><u style="width:${a.toFixed(0)}%;background:${i(a)}"></u></i><ul>${t.wants[r].map(l=>`<li class="${l.ok?"y":l.ok===!1?"n":""}">${l.text}<b>${s(l.n)}</b></li>`).join("")}</ul><small>${o.perk}</small></section>`}).join(""))}lifetime(t){let e=Math.floor(t.made||0),i=e.toLocaleString("en-US"),s={fishing:Ge.food.gold/Ge.food.n,banana:Ge.fruit.gold/Ge.fruit.n,lumber:Ge.timber.gold/Ge.timber.n,distillery:po}[t.type];return`${i} ${{fishing:"fish",banana:"bananas",lumber:"timber",plantation:"sugar",distillery:"rum",goldmine:"gold",tavern:"rum served"}[t.type]}${s&&e?`, worth about ${Math.round(e*s).toLocaleString("en-US")} gold`:""}`}infoPanel(){let t=this.sim,e=this.pick,i=ot("#info"),s=[...this.selected],r="",o=(l,c,h="",u="")=>`<button class="btn ${u}" data-do="${l}" ${h}>${c}</button>`,a=`<div class="row">${o("powder",`5 gunpowder: ${t.powderPrice}g`,'id="buypowder"')}${o("timber",`${Jn.n} timber: ${Jn.gold}g`)}</div>`;if(this.tool)r=`<h3>${qt[this.tool].name}</h3><p>${this.tool==="wall"?"Hold the left button and drag a line.":"Click the map to place it."} Right-click to cancel.</p>${this.tool==="wall"?"":`<div class="row">${o("turn","Turn it")}${this.tool==="gate"?"":o("resmap",`Resource map: ${this.resOn?"on":"off"}`,`aria-pressed="${this.resOn}"`,this.resOn?"on":"")}</div>${this.resOn&&this.tool!=="gate"?`<div class="key"><span>Can't build</span><i></i><span>Best</span></div><p>${{fishing:"Greener: more fish, shorter walk to the dock.",lumber:"Greener: thicker trees, shorter walk to the dock.",goldmine:"Greener: more gold a minute. Look for gold showing in the rock.",plantation:"Greener: richer soil, shorter walk to the dock.",distillery:"Greener: closer to the dock.",tavern:"Greener: closer to the dock."}[this.tool]||"Works equally well on any green square."}</p>`:""}`}`;else if(s.length){let l=s[0];r=`<h3>${s.length>1?s.length+" squads":ze[l.type].name}</h3><p>Click the ground, a wall or an enemy to send them. Right-click to let go.</p><div class="row">${[["hold","Hold"],["defend","Defend"],["chase","Chase"]].map(([c,h])=>o("stance",h,`data-v="${c}" title="${{hold:"Stay put and fight what comes",defend:"Fight nearby, then return",chase:"Hunt them down"}[c]}"`,s.every(u=>u.stance===c)?"on":"")).join("")}</div><div class="row">${o("fallset","Set fallback point","",this.mode==="fallback"?"on":"")}${o("fall","Fall back now")}${s.every(c=>c.type==="militia")?o("disband","Send home"):""}</div>`}else if(e){let l=qt[e.type];r=`<h3>${l.name}</h3><p>${l.desc}</p>`,e.done||(r+=`<p>Building: ${Math.floor(e.progress*100)}%</p>`),l.workers&&e.done&&(r+=`<div class="row"><b>Workers ${t.workersOf(e)}/${l.workers}</b>${o("w-","\u2212",'aria-label="Fewer workers"')}${o("w+","+",'aria-label="More workers"')}<small>${t.idle} idle</small></div>`);{let c=e.done&&l.workers?t.output(e.type,e.x,e.z,t.workersOf(e),e.q):null;c!=null&&(r+=`<p>About ${Math.round(c)} ${{fishing:"fish",banana:"bananas",lumber:"timber",plantation:"sugar",distillery:"rum",goldmine:"gold"}[e.type]} a minute at this spot.</p>`)}e.done&&l.workers&&(r+=`<p>Lifetime: <b>${this.lifetime(e)}</b></p>`),e.type==="cove"&&e.done&&t.crew&&(r+=`<p>${ki[t.crew.captain].name}'s crew. Plunder so far: <b>${Math.round(t.plunder).toLocaleString("en-US")} gold</b>.</p><div class="row">${o("table","Captain's table")}</div>`),e.type==="tavern"&&e.done&&(r+=`<p>Rum in the cellar: ${e.rum}</p>`),e.type==="dock"&&(r+=`<table class="deal">${[["food","Fish"],["fruit","Bananas"],["timber","Lumber"],["rum","Rum"]].map(([c,h])=>{let u=t.batch(c),d=Ge[c];return`<tr><th>${h}<small>${Math.floor(t.res[c])} in store</small></th><td>${o("sell",`Sell ${u.n}: ${u.gold}g`,`data-k="${c}" ${t.res[c]<u.n||t.phase==="siege"?"disabled":""}`)}</td><td>${d?`<button class="btn ${t.selling[c]?"on":""}" data-g="${c}" aria-pressed="${t.selling[c]}" title="Keeps selling whatever is above ${d.keep}">Auto</button>`:""}</td></tr>`}).join("")}</table><p><small>${t.phase==="siege"?"No buyers during an attack.":`Auto sells the extra for you, keeping ${Ge.food.keep} fish, ${Ge.fruit.keep} bananas and ${Ge.timber.keep} lumber.`}</small></p><b>Buy</b>`),(e.type==="dock"||e.type==="cannon")&&(r+=a),e.type==="barracks"&&e.done&&(r+=`<p>${t.regulars} of ${t.capacity} squads hired. Hire more from the list on the left.</p>`),(e.type==="barracks"||e.type==="mansion")&&(r+=`<div class="row">${o("militia","Raise militia (6 villagers)")}</div>`),e.type==="mansion"&&(r+=`<div class="row">${o("repairall","Repair everything")}</div>`),e.type!=="dock"&&(r+=`<p>Health ${Math.max(0,Math.round(e.hp/e.max*100))}%</p><div class="row">${e.done&&e.hp<e.max?o("repair",`Repair: ${t.repairCost(e)} timber`):""}${e.type!=="mansion"?o("demolish","Demolish","","red"):""}</div>`),e.done&&e.type!=="wall"&&(r+=`<div class="row">${this.view.eye?o("lookout","Back to the map","","on"):o("lookout","Look out from here")}</div>`)}else(t.phase==="prep"||t.phase==="siege")&&(r=`<h3>Supplies</h3>${a}${t.phase==="prep"?`<div class="row">${o("dock","Sell goods for gold")}</div>`:""}`);i.hidden=!r,i.classList.toggle("placing",!!this.tool),i.classList.toggle("trading",!this.tool&&!s.length&&e?.type==="dock"),r&&this.set("#info",r)}setTool(t){this.tool=t,this.mode=null,this.dragWall=null,t&&(this.pick=null,this.selected.clear()),t||(this.view.ghost(null),this.view.loop("range"),this.view.resources(null),this.site=null)}pauseToggle(){this.paused=!this.paused,this.sim.phase==="siege"&&(this.didPause=!0),this.sound.play("click")}select(t,e){e||this.selected.clear();for(let i of t)this.selected.has(i)&&e?this.selected.delete(i):this.selected.add(i);this.pick=null,this.tool&&this.setTool(null),this.sound.play("click")}fallBack(){let t=this.selected.size?[...this.selected]:this.sim.squads;for(let e of t)this.sim.fallBack(e);t.length&&this.sound.play("rout")}input(){let t=this.view.el,e=this.mouse,i=6,s=(r,o)=>{let a=this.view.cam,l=this.view.eye;a.yaw-=r*(l?.004:.006),l?l.tilt=vt(l.tilt+o*.004,-.9,.5):a.pitch=vt(a.pitch+o*.005,.04,1.35),this.camMoved+=(Math.abs(r)+Math.abs(o))*.1};ot("#look").addEventListener("pointerdown",r=>{r.button===0&&(e.x=r.clientX,e.y=r.clientY,this.press={b:0,look:!0,x:e.x,y:e.y})}),addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("pointermove",r=>{let o=r.clientX-e.x,a=r.clientY-e.y,l=this.press,c=this.view.cam,h=this.view.now;if(e.x=r.clientX,e.y=r.clientY,e.over=r.target===t,e.over&&(ot("#tip").hidden=!0),!!l&&(!l.drag&&Math.hypot(e.x-l.x,e.y-l.y)>i&&(l.drag=!0),!!l.drag))if(l.look||l.b===0&&this.looking&&!this.dragWall)s(o,a);else if(l.b===0&&!this.dragWall){let u=2*h.dist*Math.tan(this.view.camera.fov*Math.PI/360)/innerHeight,d=o*u,f=a*u/Math.max(.4,Math.sin(h.pitch)),p=h.yaw,x=-(d*Math.cos(p)+f*Math.sin(p)),g=d*Math.sin(p)-f*Math.cos(p);c.x+=x,c.z+=g,h.x+=x,h.z+=g,this.camMoved+=Math.hypot(x,g)}else l.b===1?s(o,a):l.b===2&&(this.box={x:l.x,y:l.y})}),t.addEventListener("pointerdown",r=>{if(this.playing){r.preventDefault(),e.x=r.clientX,e.y=r.clientY,e.over=!0,this.folk=!1,this.press={b:r.button,x:e.x,y:e.y};try{t.setPointerCapture(r.pointerId)}catch{}r.button===0&&this.tool==="wall"&&(this.dragWall=this.aim())}}),addEventListener("pointerup",r=>{let o=this.press;if(!o||o.b!==r.button)return;if(this.press=null,o.look){o.drag||this.setLook(!this.looking);return}if(o.b===0){this.dragWall?this.placeWall(r.shiftKey):o.drag||this.click(r.shiftKey);return}if(o.b!==2)return;let a=this.box;if(this.box=null,!a){this.tool||this.mode?this.setTool(null):(this.selected.clear(),this.pick=null);return}let l=Math.min(a.x,e.x),c=Math.max(a.x,e.x),h=Math.min(a.y,e.y),u=Math.max(a.y,e.y);this.select(this.sim.squads.filter(d=>d.units.some(f=>{let p=this.view.project(f.x,f.y+1,f.z);return p.on&&p.x>l&&p.x<c&&p.y>h&&p.y<u})),r.shiftKey)}),t.addEventListener("wheel",r=>{r.preventDefault();let o=this.view.cam,a=o.dist,l=this.view.ground(e.x,e.y);if(o.dist=vt(a*Math.exp(vt(r.deltaY,-240,240)*.0011),18,150),l){let c=1-o.dist/a;o.x+=(l.x-o.x)*c,o.z+=(l.z-o.z)*c}this.camMoved+=8},{passive:!1}),addEventListener("blur",()=>{this.keys={},this.press=this.box=this.dragWall=null}),addEventListener("keyup",r=>{this.keys[r.code]=!1}),addEventListener("keydown",r=>{if(!this.playing||ot("#modal").innerHTML){r.code==="Escape"&&ot("#hc")&&ot("#hc").click();return}if(r.ctrlKey||r.metaKey||r.altKey||(this.keys[r.code]=!0,r.repeat))return;let o=r.code;if(o==="Space")r.preventDefault(),this.pauseToggle();else if(o==="Escape")this.view.eye?this.setLook(!1):this.tool||this.mode?this.setTool(null):(this.selected.clear(),this.pick=null);else if(o==="KeyR")this.rot=(this.rot+1)%4;else if(o==="KeyB")this.sim.toggleBell();else if(o==="KeyF")this.fallBack();else if(o==="KeyG")this.selected.size&&(this.mode="fallback",this.toast("Click where they should fall back to."));else if(o==="Comma")this.speed=Math.max(1,this.speed-1),this.didSpeed=!0;else if(o==="Period")this.speed=Math.min(3,this.speed+1),this.didSpeed=!0;else if(o==="KeyH")this.help();else if(/^Digit[1-9]$/.test(o)){let a=+o[5];if(r.shiftKey)this.selected.size&&(this.groups[a]=[...this.selected],this.toast(`Group ${a} saved.`));else{let l=(this.groups[a]||this.sim.squads.filter(c=>c.group===a)).filter(c=>!c.gone);l.length&&(l.every(c=>this.selected.has(c))&&performance.now()-this.lastSel<450&&(this.view.cam.x=l[0].cx,this.view.cam.z=l[0].cz),this.select(l),this.lastSel=performance.now())}}})}unitAt(t,e,i,s=26){let r=null;for(let o of this.sim.units)if(o.side===t){let a=this.view.project(o.x,o.y+1,o.z),l=Math.hypot(a.x-e,a.y-i);l<s&&(s=l,r=o)}return r&&{u:r,d:s}}badge(t){return this.view.project(t.cx,Math.max(...t.units.map(e=>e.y))+4.2,t.cz)}setLook(t){this.looking=t,t||(this.view.eye=null),ot("#look").classList.toggle("on",t),ot("#look").setAttribute("aria-pressed",t),document.body.classList.toggle("looking",t),this.sound.play("click"),t&&this.toast(this.view.eye?"Drag to look around. Press Esc to go back to the map.":"Drag to turn and tilt. Click Look again to go back to moving the map.")}click(t){let e=this.mouse,i=this.sim,s=this.view,r=this.selected;if(this.tool){let p=this.aim();p&&this.tryPlace(p,t);return}let o=s.ground(e.x,e.y);if(this.mode==="fallback"){if(this.mode=null,o){for(let p of r)i.setFallback(p,o.x,o.z);this.mark(o.x,o.z,"#ffffff"),this.toast("Fallback point set.","good")}return}let a=(p,x)=>{let g=s.project(p.x,ve(p.x,p.z)+x,p.z);return g.on&&Math.hypot(g.x-e.x,g.y-e.y)<22},l=i.clues?.find(p=>a(p,2.6));if(l){nu(i,l.id);return}if(i.crew&&i.crew.state==="port"){let p=s.project(17,5,43.5);if(p.on&&Math.hypot(p.x-e.x,p.y-e.y)<vt(1500/s.now.dist,14,40)){this.table();return}}if(i.rat&&(a(i.rat,1)||a(i.rat,4.4))){let p=iu(i,[...r]);p?(i.rat.seen=!0,this.toast(`${ze[p.type].name} are giving chase!`,"good"),this.sound.play("order")):this.toast("No soldiers to send!","bad");return}let c=i.squads.find(p=>{if(p.cx===void 0)return!1;let x=this.badge(p);return x.on&&Math.hypot(x.x-e.x,x.y-e.y)<14});if(c)return this.select([c],t);let h=r.size?this.unitAt("e",e.x,e.y):null,u=this.unitAt("p",e.x,e.y);if(h&&(!u||h.d<=u.d)){for(let p of r)i.orderAttack(p,h.u),p.placed=!0;this.mark(h.u.x,h.u.z,"#ff5a4a"),this.sound.play("order");return}if(u){let p=i.squads.filter(x=>x.type===u.u.type);if(t||!p.every(x=>r.has(x)))return this.select(p,t)}let d=s.building(i,e.x,e.y),f=!d||["wall","gate","plantation","banana","dock"].includes(d.type);if(r.size&&f){d?.type==="wall"?this.orderAt(d.x,d.z):o&&this.orderAt(o.x,o.z);return}r.clear(),this.pick=d,d&&(this.didInspect=!0,d.type==="dock"&&(this.didTrade=!0),this.sound.play("click"))}mark(t,e,i="#8dff6a"){this.sim.chaser&&this.selected.has(this.sim.squads.find(s=>s.id===this.sim.chaser))&&(this.sim.chaser=null),this.marks.push({x:t,z:e,c:i,t:.7})}orderAt(t,e){let i=[...this.selected];if(!i.length)return;let s=this.sim,r=h=>s.byId(s.occ[h])?.type==="wall",o=[];if(r(he(t,e))&&i.length>1){let h=s.buildings.filter(u=>u.type==="wall").sort((u,d)=>Math.hypot(u.x-t,u.z-e)-Math.hypot(d.x-t,d.z-e));for(let u of h)o.length<i.length&&o.every(d=>Math.hypot(d.x-u.x,d.z-u.z)>=7.5)&&o.push(u)}let a=Math.cos(this.view.now.yaw),l=Math.sin(this.view.now.yaw),c=0;i.forEach((h,u)=>{let d=(u-(i.length-1)/2)*6.5,f=o[u]||{x:t+d*a,z:e-d*l};s.orderMove(h,f.x,f.z)?(h.placed=!0,this.mark(h.x,h.z)):c++}),c===i.length?(this.toast("They are too busy running.","bad"),this.sound.play("bad")):this.sound.play("order")}aim(){let t=this.mouse,e=this.view.ground(t.x,t.y);if(this.tool!=="gate")return e;let i=this.view.building(this.sim,t.x,t.y);if(i?.type!=="wall")return e;let s=(a,l)=>this.sim.byId(this.sim.occ[he(i.x+a,i.z+l)])?.type==="wall",r=s(2,0)+s(-2,0),o=s(0,2)+s(0,-2);return r!==o&&(this.rot=r>o?0:1),{x:i.x,z:i.z}}tryPlace(t,e){let i=this.sim.place(this.tool,t.x,t.z,this.rot);if(!i.ok){this.toast(i.reason,"bad"),this.sound.play("bad");return}e||this.setTool(null)}wallLine(t,e){let i=[],s=Math.floor((t.x+96)/2),r=Math.floor((t.z+76)/2),o=Math.floor((e.x+96)/2),a=Math.floor((e.z+76)/2),l=Math.abs(o-s),c=Math.abs(a-r),h=Math.sign(o-s),u=Math.sign(a-r),d=0,f=0;for(i.push(r*96+s);(d<l||f<c)&&i.length<90;)(.5+d)*c<(.5+f)*l?(s+=h,d++):(r+=u,f++),s>=0&&r>=0&&s<96&&r<76&&i.push(r*96+s);return i}placeWall(){let t=this.view.ground(this.mouse.x,this.mouse.y),e=this.dragWall;if(this.dragWall=null,!t||!e)return;let i=0,s="";for(let r of this.wallLine(e,t)){let o=this.sim.place("wall",Se(r),Ae(r));o.ok?i++:o.reason!=="Something is already there"&&(s=o.reason)}s&&this.toast(i?`${i} wall sections placed. Some blocked: ${s.toLowerCase()}.`:s,i?"info":"bad")}siteText(t,e,i,s){let r=this.sim,o=r.output(t,e,i),a=o==null?t==="tavern"?s.v[he(e,i)]:null:s.score(o);if(a==null||a<0)return null;let l=a>.8?"Excellent spot":a>.5?"Good spot":a>.22?"Fair spot":"Poor spot";return{v:a,text:l+(o==null?"":`: about ${Math.round(o)} ${{fishing:"fish",banana:"bananas",lumber:"timber",plantation:"sugar",distillery:"rum",goldmine:"gold"}[t]} a minute`)}}updateTool(){let t=this.tool;if(!t)return;let e=this.mouse.over&&this.aim(),i=t!=="wall"&&t!=="gate",s=i?this.sim.resourceMap(t,this.rot):null;if(this.view.resources(this.resOn?s:null),this.site=null,!e){this.view.ghost(null);return}let r=this.sim;if(t==="wall"){let l=this.dragWall?this.wallLine(this.dragWall,e):[he(e.x,e.z)],c=r.res.gold,h=r.res.timber;this.view.ghost({type:"wall",cells:l.map(u=>{let d=r.canPlace("wall",Se(u),Ae(u),0,!0).ok&&c>=3&&h>=1;return d&&(c-=3,h--),{c:u,ok:d}})});return}let o=r.canPlace(t,e.x,e.z,this.rot),a=r.cellsOf(o.x,o.z,o.w,o.d);this.why=o.ok?"":o.reason,o.ok&&s&&(this.site=this.siteText(t,o.x,o.z,s)),this.view.ghost({type:t,x:o.x,z:o.z,rot:this.rot,ok:o.ok,y:Math.max(...a.map(l=>ii[l])),cells:a.map(l=>({c:l,ok:o.ok}))}),this.view.loop("range",o.x,o.z,t==="cannon"?Ci.range:t==="watchtower"?32:0)}updateCamKeys(t){let e=this.keys,i=this.view.cam,s=i.dist*.85*t,r=0,o=0;(e.KeyW||e.ArrowUp)&&o--,(e.KeyS||e.ArrowDown)&&o++,(e.KeyA||e.ArrowLeft)&&r--,(e.KeyD||e.ArrowRight)&&r++,(r||o)&&(i.x+=(r*Math.cos(i.yaw)+o*Math.sin(i.yaw))*s,i.z+=(-r*Math.sin(i.yaw)+o*Math.cos(i.yaw))*s,this.camMoved+=s),e.KeyQ&&(i.yaw-=t*1.5,this.camMoved+=t*14),e.KeyE&&(i.yaw+=t*1.5,this.camMoved+=t*14)}near(t){let e=this.view.now;return vt(1.15-Math.hypot(t.x-e.x,t.z-e.z)/(70+e.dist),.12,1)}handle(t){let e=this.sound,i=this.guide;if(this.view.event(t),t.type==="toast")this.toast(t.text,t.tone),t.at&&t.tone==="bad"&&this.alert(t.at.x,t.at.z);else if(t.type==="float")this.floats.length<40&&this.floats.push({...t,t:0}),t.res==="gold"&&e.play("coin");else if(t.type==="shot")e.play("shot",this.near(t));else if(t.type==="cannon")e.play("cannon",this.near(t));else if(t.type==="boom")e.play(t.wet?"splash":"boom",this.near(t));else if(t.type==="sfx")e.play(t.name,t.x!==void 0?this.near(t):1);else if(t.type==="music")e.mode=t.name;else if(t.type==="stage")this.toast(t.n===2?"Fed, housed, and thirsty.":"Rum is flowing. Now, about defense.","good"),e.play("done");else if(t.type==="offer")setTimeout(()=>this.offer(),900);else if(t.type==="choice"){let s=this.sim.wave.ships;i.say({raid:"You raided Spain. I shall pack. The tavern says a whole squadron is fitting out.",tax:"The tavern says Spain is outfitting warships. It seems taxes offend them.",pass:"Very restrained. The tavern says they are coming anyway, on principle."}[t.id],9),this.toast(`Rumor: ${s} Spanish warship${s>1?"s":""} fitting out`,"bad")}else if(t.type==="captain"){let s=ki[t.captain];i.say(`${s.name} is here about the ship, Governor. ${{maud:"She asked where we keep the gold. Then where Spain keeps theirs.",cobb:"He has counted the lifeboats. Twice. He would like more lifeboats.",finch:"Finch lost a leg at cards and won back two."}[t.captain]}`,10),this.toast(`${s.name} has joined you.`,"good"),e.play("done")}else if(t.type==="sailed"){for(let s of t.lent)this.selected.delete(s);this.toast(t.rogue?`${ki[this.sim.crew.captain].name} ignored you and went after Spain!`:`The crew set out to rob ${Xt[t.target].name.replace("The","the")}.${t.lent.length?` ${t.lent.length} squad${t.lent.length>1?"s":""} aboard.`:""}`,t.rogue?"bad":"info"),e.play("horn",.4)}else if(t.type==="home"){if(t.early){this.toast("The crew came home empty-handed, as ordered.");return}this.toast(t.ok?`Plunder! ${t.value} gold's worth from ${Xt[t.k].name.replace("The","the")}.`:`The ${Xt[t.k].adj} ship fought back. Only ${t.value} gold, and a sorry-looking crew.`,t.ok?"good":"bad"),t.bonus&&this.toast(t.bonus==="cannon"?"They brought back a cannon! The next tower is cheaper.":"Two prisoners asked to stay. The food is better here.","good"),t.hurt&&this.toast(`${t.hurt} of your soldiers did not come back.`,"bad"),this.floats.push({x:17,z:43,text:`+${t.value} plunder`,res:"gold",t:0}),e.play(t.ok?"win":"bad"),this.save()}else if(t.type==="temper")t.up?this.toast(`${Xt[t.k].name} ${t.k==="dutch"?"are":"is"} ${t.now.toLowerCase()}.`,t.now==="Annoyed"?"info":"bad"):this.toast(`${Xt[t.k].name} ${t.k==="dutch"?"are":"is"} ${t.now.toLowerCase()} again.`,"good");else if(t.type==="demand")this.toast(`${Xt[t.k].name} want${t.k==="dutch"?"":"s"} ${t.gold} gold, or else.`,"bad"),i.once("demand",'A letter, Governor. It says "pay", and then it says it again with a different pen. Paying calms them down. Not paying does the other thing.',9),e.play("bad");else if(t.type==="waiting")this.toast("Your ship is waiting out at sea until the fighting stops.");else if(t.type==="warn"&&this.sim.mission===4){let s=this.sim,r=s.wave,o=s.crew?.state==="out";i.say((s.final?`${wo(s.foes)}. Together. They have never agreed on anything before, Governor. We did that.`:{spain:"Spain has had enough of us. Marines, at the harbor. They sent an itemized bill.",england:"The English are coming. A great many ships and a great deal of cannon. They sent a very polite note.",france:"The French mean to land in the WEST, behind us. They have packed lunch.",dutch:"The Dutch have hired people to come in the night, on the NORTH beach. They negotiated a discount."}[s.foes[0]])+(o?" And our crew is still at sea.":""),12),this.toast(s.final?"All of your worst enemies are coming at once!":`${Xt[s.foes[0]].adj} fleet on the way!`,"bad"),r.ships&&this.alert(2,50,14),r.flank&&this.alert(Ze[s.side].at.x,Ze[s.side].at.z,14),r.third&&this.alert(Ze.north.at.x,Ze.north.at.z,14),this.save()}else if(t.type==="ratseen")this.toast("A hooded figure! Click them to give chase.","bad"),this.alert(t.x,t.z,8),e.play("bad");else if(t.type==="sabotage")this.toast(t.text,"bad"),this.alert(t.x,t.z,9),e.play("boom",.5);else if(t.type==="foiled")this.toast("Caught in the act! They dropped something and ran.","good"),e.play("done");else if(t.type==="clue"){let s=ji[t.i];this.toast(`Clue: ${s.what.toLowerCase()}. ${s.fits.map(r=>He[r].name).join(" or ")}.`,"good"),e.play("coin")}else if(t.type==="wrong")i.say(`It was not ${He[t.k].name}. They have written a song about you, Governor. It is not a kind song. And the real rat is laughing.`,9),this.toast(`Wrong! ${He[t.k].name} are furious.`,"bad"),e.play("bad");else if(t.type==="trap")this.save(),setTimeout(()=>this.trap(),500);else if(t.type==="third"){let s=t.side==="north"?"north":"west";this.toast(`More ships in the ${s}!`,"bad"),this.alert(t.x,t.z,14),i.say(`And the ${s} beach as well! That is all of the beaches, Governor. We have run out of beaches.`,7)}else if(t.type==="warn"&&this.sim.mission===3){let s=t.side==="north"?"north":"west",r={x:2,z:50},o=Ze[t.side].at;i.say(t.trap?"The letter is sent. The whole armada, on one beach, expecting nobody. I have never enjoyed anything so much. Move everyone there, Governor.":t.raid?"The armada! Harbor, west AND north, and they know where everything is. We never did find the rat. I am hiding in the rum.":`Sails tonight, on the ${s} beach. Our emptiest one. Somebody told them, Governor.`,11),this.toast(t.trap?"The trap is set. Get ready!":t.raid?"The armada is coming to every beach!":`Night raid coming to the ${s} beach!`,t.trap?"good":"bad"),t.trap!=="dock"&&this.alert(o.x,o.z,14),(t.trap==="dock"||t.raid&&!t.trap)&&this.alert(r.x,r.z,14),t.raid&&!t.trap&&this.alert(Ze.north.at.x,Ze.north.at.z,14),this.save()}else if(t.type==="warn"){i.say(["A fisherman saw one dark sail slip behind the volcano. They mean to land on the NORTH beach tonight, right beside the gold. How did they know?","More ships, Governor. Some for the harbor, some for the north beach. They have read our map again.","The treasure fleet. Warships for the harbor and warships for the mine. I have written my will. You are not in it."][t.raid],11),this.toast(["Night raid coming to the north beach!","Attack coming on both beaches!","The treasure fleet is coming!"][t.raid],"bad");let s=Ze.north.at;this.alert(s.x,s.z,14),t.raid&&this.alert(2,50,14),this.save()}else if(t.type==="repelled")i.say(this.sim.mission===4?"They have gone home to think about it. They will be calmer for a while. Our crew, I notice, is not.":this.sim.mission===3?"They have gone, for now. Next time they bring the whole armada, unless we find the rat and make them write one more letter.":t.again?"We beat the fleet, but the vault is not full. They will be back until it is, or until we are not.":t.raid===1?"They have gone. I counted the gold, then the people. All in the proper order. Patch things up; they will want another go.":"Twice now! They will send everything they have next. I would build accordingly.",10),this.toast("Attack beaten! Back to work.","good"),e.play("win"),this.save();else if(t.type==="sighted"&&!t.n)this.toast(`Lookout: sails to the ${t.side}!`,"bad");else if(t.type==="sighted")this.toast(`Lookout: ${t.n} sail${t.n>1?"s":""} heading for the harbor!`,"bad"),this.alert(2,55);else if(t.type==="siege")e.mode="battle",this.sim.sighted&&i.say("Here they come. I will be under the desk if you need me.",6);else if(t.type==="west"){if(t.side==="north"){i.say(t.early?"Sails in the NORTH! The watchtower has them!":"They are ashore in the NORTH, and heading for the gold!",8),this.toast("Landing on the north beach!","bad"),this.alert(t.x,t.z,14);return}i.say(t.early?"Sails in the WEST! They're going for the OTHER beach!":"They're on the OTHER beach! They're already IN the sugar!",9),this.toast("Landing on the west beach!","bad"),this.alert(t.x,t.z,14)}else t.type==="over"&&(e.mode="calm",this.ending(t))}alert(t,e,i=7){this.alerts.some(s=>Math.hypot(s.x-t,s.z-e)<10)||this.alerts.push({x:t,z:e,t:i})}drawMapBase(){let t=this.mapBase=document.createElement("canvas");t.width=190,t.height=150;let e=t.getContext("2d"),i=e.createImageData(190,150);for(let s=0;s<150;s++)for(let r=0;r<190;r++){let o=r-95,a=s-75,l=ce(o,a),c=1+(ce(o-1,a)-l)*.12,h=l<-2?[22,92,112]:l<0?[58,160,160]:l<1.5?[236,211,155]:l>19?[84,66,66]:mr(o,a)?[112,112,52]:[98,148,66];l>1&&pr(o,a)<1.3&&(h=[201,160,104]);let u=(s*190+r)*4;for(let d=0;d<3;d++)i.data[u+d]=vt(h[d]*(l>0?c:1),0,255);i.data[u+3]=255}e.putImageData(i,0,0)}drawMap(){let t=ot("#map").getContext("2d"),e=this.sim,i=(a,l)=>[a+95,l+75];t.drawImage(this.mapBase,0,0),t.fillStyle="#a3763f",t.fillRect(95,102,4,23),t.fillRect(87,119,16,6);for(let a of e.buildings)t.fillStyle=a.fire>0?"#ff7a1e":{wall:"#4b4238",gate:"#4b4238",mansion:"#f08a86",cannon:"#22252b",watchtower:"#22252b",cove:"#17171d",goldmine:"#ffc93a"}[a.type]||"#7a3b22",t.fillRect(a.x-a.w/2+95,a.z-a.d/2+75,a.w,a.d);for(let a of e.units){if(a.side==="e"&&e.hidden(a))continue;t.fillStyle=a.side==="e"?"#ff2a1c":this.selected.has(a.sq)?"#b8ff6a":"#fff";let[l,c]=i(a.x,a.z);t.fillRect(l-1,c-1,2.4,2.4)}if(e.crew&&e.crew.x<92){let[a,l]=i(e.crew.x,e.crew.z);t.fillStyle="#fff",t.beginPath(),t.arc(vt(a,3,187),vt(l,3,147),3.4,0,7),t.fill(),t.fillStyle="#17171d",t.beginPath(),t.arc(vt(a,3,187),vt(l,3,147),2,0,7),t.fill()}for(let a of[...e.ships,...e.boats]){if(e.hidden(a)||a.hp!==void 0&&a.hp<=0)continue;let[l,c]=i(a.x,a.z);t.fillStyle="#ff2a1c",t.beginPath(),t.arc(vt(l,3,187),vt(c,3,147),a.hp?3.4:1.6,0,7),t.fill()}for(let a of[...e.clues||[],...e.rat?.seen?[e.rat]:[]]){let[l,c]=i(a.x,a.z);t.fillStyle=a===e.rat?"#b06bff":"#ffd35a",t.beginPath(),t.arc(l,c,3.6,0,7),t.fill()}for(let a of this.alerts){let[l,c]=i(a.x,a.z),h=4+performance.now()/60%14;t.strokeStyle="#ff2a1c",t.lineWidth=2,t.beginPath(),t.arc(vt(l,5,185),vt(c,5,145),h,0,7),t.stroke()}let s=this.view.now,r=s.dist*.52,o=r*.6;t.save(),t.translate(...i(s.x,s.z)),t.rotate(-s.yaw),t.strokeStyle="#fff",t.lineWidth=1.2,t.strokeRect(-r/2,-o/2,r,o),t.restore()}drawOver(t){let e=this.g2,i=Math.min(devicePixelRatio,2),s=this.view,r=this.sim;if((this.over.width!==Math.round(innerWidth*i)||this.over.height!==Math.round(innerHeight*i))&&(this.over.width=Math.round(innerWidth*i),this.over.height=Math.round(innerHeight*i),this.over.style.width=innerWidth+"px",this.over.style.height=innerHeight+"px"),e.setTransform(i,0,0,i,0,0),e.clearRect(0,0,innerWidth,innerHeight),!this.playing)return;let o=(a,l,c,h,u)=>{e.fillStyle="#0b2529",e.fillRect(a-c/2-1,l-1,c+2,7),e.fillStyle=u,e.fillRect(a-c/2,l,c*vt(h,0,1),5)};e.textAlign="center";for(let a of r.buildings){let l=a.y+({mansion:15,tavern:11,watchtower:16,cannon:13,gate:9,wall:5.5}[a.type]||6.5)*.85;if(!a.done&&a.type!=="wall"){let c=s.project(a.x,l,a.z);c.on&&o(c.x,c.y,44,a.progress,"#f2b632")}else if(a.done&&a.hp<a.max-1&&(a.type!=="wall"||r.time-(a.hitT??-99)<5||a===this.pick)){let c=s.project(a.x,l,a.z);c.on&&o(c.x,c.y,a.type==="wall"?22:48,a.hp/a.max,a.hp<a.max*.35?"#e2554a":"#7cc25a")}}for(let a of r.ships)if(a.hp>0){let l=s.project(a.x,17,a.z);l.on&&o(l.x,l.y,54,a.hp/a.max,"#e2554a")}e.font="700 14px Georgia,serif";for(let a of r.squads)if(a.cx!==void 0){if(!a.units.length)continue;let l=this.badge(a);if(!l.on)continue;e.fillStyle=a.routed?"#c8372d":this.selected.has(a)?"#f2b632":"#123c43",e.beginPath(),e.arc(l.x,l.y,12,0,7),e.fill(),e.strokeStyle="#0b2529",e.lineWidth=2,e.stroke(),e.fillStyle=this.selected.has(a)?"#1d2a2c":"#fff",e.fillText(a.group,l.x,l.y+5)}this.pick&&!this.pick.gone&&s.project(this.pick.x,ve(this.pick.x,this.pick.z),this.pick.z).on&&!this.tool&&s.loop("pick",this.pick.x,this.pick.z,Math.max(this.pick.w,this.pick.d)*.62),e.font='700 15px "Trebuchet MS",sans-serif';for(let a of this.floats){a.t+=t;let l=s.project(a.x,ve(a.x,a.z)+2.5+a.t*2,a.z);l.on&&(e.globalAlpha=vt(2.2-a.t*1.3,0,1),e.lineWidth=4,e.strokeStyle="#0b2529",e.fillStyle=a.res==="gold"?"#ffd35a":"#fff",e.strokeText(a.text,l.x,l.y),e.fillText(a.text,l.x,l.y),e.globalAlpha=1)}this.floats=this.floats.filter(a=>a.t<1.7);for(let a of this.marks){a.t-=t;let l=s.project(a.x,ve(a.x,a.z)+.2,a.z);e.strokeStyle=a.c,e.lineWidth=3,e.globalAlpha=vt(a.t*2,0,1),e.beginPath(),e.ellipse(l.x,l.y,8+a.t*26,4+a.t*14,0,0,7),e.stroke(),e.globalAlpha=1}this.marks=this.marks.filter(a=>a.t>0);for(let a of this.alerts){a.t-=t;let l=s.project(a.x,Math.max(0,ce(a.x,a.z))+3,a.z),c=innerWidth,h=innerHeight,u=l.x,d=l.y;l.behind&&(u=c-u,d=h);let f=!l.on;if(f){let x=c/2,g=h/2,m=u-x,M=d-g,b=Math.min((c/2-240)/Math.max(1,Math.abs(m)),(h/2-190)/Math.max(1,Math.abs(M)));u=x+m*b,d=g+M*b}let p=15+Math.sin(performance.now()/110)*3;if(e.fillStyle="#c8372d",e.beginPath(),e.arc(u,d,p,0,7),e.fill(),e.strokeStyle="#fff",e.lineWidth=2,e.stroke(),e.fillStyle="#fff",e.font="700 19px Georgia,serif",e.fillText("!",u,d+6),f){let x=Math.atan2(d-h/2,u-c/2);e.save(),e.translate(u,d),e.rotate(x),e.beginPath(),e.moveTo(p+14,0),e.lineTo(p+3,-8),e.lineTo(p+3,8),e.fill(),e.restore()}}if(this.alerts=this.alerts.filter(a=>a.t>0),this.box){let a=this.box,l=this.mouse;e.strokeStyle="#8dff6a",e.lineWidth=2,e.strokeRect(a.x,a.y,l.x-a.x,l.y-a.y),e.fillStyle="#8dff6a22",e.fillRect(a.x,a.y,l.x-a.x,l.y-a.y)}this.tool&&this.mouse.over&&this.why&&this.tool!=="wall"&&(e.font='700 14px "Trebuchet MS",sans-serif',e.lineWidth=4,e.strokeStyle="#0b2529",e.strokeText(this.why,this.mouse.x,this.mouse.y-18),e.fillStyle="#ffb3a3",e.fillText(this.why,this.mouse.x,this.mouse.y-18)),this.tool&&this.mouse.over&&this.site&&(e.font='700 15px "Trebuchet MS",sans-serif',e.lineWidth=5,e.strokeStyle="#0b2529",e.strokeText(this.site.text,this.mouse.x,this.mouse.y-22),e.fillStyle=this.site.v>.5?"#a9f08a":this.site.v>.22?"#ffe07a":"#ffb3a3",e.fillText(this.site.text,this.mouse.x,this.mouse.y-22)),this.paused&&!r.over&&(e.font="700 26px Georgia,serif",e.lineWidth=6,e.strokeStyle="#0b2529",e.strokeText("Paused. Orders still work.",innerWidth/2,innerHeight-190),e.fillStyle="#fff3dc",e.fillText("Paused. Orders still work.",innerWidth/2,innerHeight-190));for(let a of r.clues||[]){let l=s.project(a.x,ve(a.x,a.z)+2.6,a.z);if(!l.on)continue;let c=14+Math.sin(performance.now()/160)*2;e.globalAlpha=a.t<15?.55+Math.sin(performance.now()/90)*.4:1,e.fillStyle="#f2b632",e.beginPath(),e.arc(l.x,l.y,c,0,7),e.fill(),e.strokeStyle="#0b2529",e.lineWidth=3,e.stroke(),e.fillStyle="#1d2a2c",e.font="700 19px Georgia,serif",e.fillText("?",l.x,l.y+6),e.globalAlpha=1}if(r.rat?.seen){let a=r.rat,l=s.project(a.x,ve(a.x,a.z)+4.4,a.z);l.on&&(e.fillStyle="#5b2a86",e.beginPath(),e.arc(l.x,l.y,13,0,7),e.fill(),e.strokeStyle="#fff",e.lineWidth=2,e.stroke(),e.fillStyle="#fff",e.font="700 17px Georgia,serif",e.fillText("!",l.x,l.y+6))}}advance(t){for(let e=0;e<t/Pt&&!this.sim.over;e++){this.sim.tick();for(let i of this.sim.drain())this.handle(i);if(this.guide.update(Pt,this.sim,this),this.sim.phase==="offer")break}}frame(t){requestAnimationFrame(s=>this.frame(s));let e=(t-this.last)/1e3,i=Math.min(.1,e);if(this.last=t,this.frames++,this.tune(e),this.playing){if(this.updateCamKeys(i),!this.paused){this.acc+=i*this.speed;let o=0;for(;this.acc>=Pt&&o++<10;)this.acc-=Pt,this.sim.tick();o>=10&&(this.acc=0)}for(let o of this.sim.drain())this.handle(o);this.paused||this.guide.update(i,this.sim,this);for(let o of[...this.selected])o.gone&&this.selected.delete(o);this.pick?.gone&&(this.pick=null),this.view.eye?(this.standing=!0,this.tool&&this.setLook(!1)):this.standing&&(this.standing=!1,this.looking&&this.setLook(!1)),this.updateTool();let s=!this.guide.bark&&this.guide.cur,r=s&&s.at&&this.tool===s.tool;if(!r)this.aimKey=null;else{let o=s.id+this.sim.ver+this.rot;o!==this.aimKey&&(this.aimKey=o,this.aimAt=this.sim.goodSpot(s.tool,s.at.x,s.at.z,this.rot))}this.view.point(r?this.aimAt:null),this.frames%6===0&&(this.hud(),this.drawMap()),(this.saveT+=i)>15&&!this.press&&(this.saveT=0,this.save())}else this.view.cam.yaw+=i*.025;this.view.sync(this.sim,this.paused?1:vt(this.acc/Pt,0,1),this.paused?i*.001:i,this),this.paused&&this.view.updateCam(i),this.drawOver(i),this.view.render()}};window.game=new Uh;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
