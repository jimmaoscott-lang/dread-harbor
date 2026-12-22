(()=>{var Ct=(s,t,e)=>Math.min(e,Math.max(t,s)),ne=(s,t,e)=>s+(t-s)*e,Ye=(s,t,e)=>{let i=Ct((e-s)/(t-s),0,1);return i*i*(3-2*i)},Pe=(s,t)=>{let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},as=(s,t)=>{let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,o=n*n*(3-2*n),a=r*r*(3-2*r);return ne(ne(Pe(e,i),Pe(e+1,i),o),ne(Pe(e,i+1),Pe(e+1,i+1),o),a)},Qs=(s,t)=>as(s,t)*.55+as(s*2.1,t*2.1)*.3+as(s*4.3,t*4.3)*.15;function Pa(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}var Ki=-28,Ji=-34,cs={x:25,z:-14},Ze={x:2,z:30},Ai={x:-44,z:10,rx:15,rz:11};function ch(s,t){let e=Qs(s*.05+9,t*.05+4),i=Math.hypot(s/78,t/56)+(e-.5)*.28,n=Ye(1,.74,i),r=-6+n*9;r=ne(r,-5,Ye(24,13,Math.hypot((s-2)/1.3,t-53)));let o=Math.hypot(s-Ki,t-Ji),a=Math.atan2(t-Ji,s-Ki),l=1+(as(a*3.2+20,o*.06)-.5)*.5*Ye(3,14,o),c=46*Math.pow(Math.max(0,1-o/40),1.55)*l;o<7&&(c=Math.min(c,28+o*.55));let h=Ye(24,11,Math.hypot(s-25,t+13))*9;return r+(c+h)*n+(Qs(s*.13,t*.13)-.5)*1.3*n}var pd=ch(25,-13);function le(s,t){let e=ch(s,t),i=Math.hypot(s-25,t+13);return i<19?ne(e,pd,Ye(19,12,i)):e}var md=[[[2,27],[2,21],[3,12],[1,4],[8,1],[17,3],[25,0],[25,-4]],[[3,12],[-10,13],[-20,9],[-32,9],[-42,12]],[[3,12],[16,13],[30,13],[44,6],[52,2]]];function tr(s,t){let e=99;for(let i of md)for(let n=0;n<i.length-1;n++){let[r,o]=i[n],[a,l]=i[n+1],c=a-r,h=l-o,u=Ct(((s-r)*c+(t-o)*h)/(c*c+h*h),0,1);e=Math.min(e,Math.hypot(s-r-c*u,t-o-h*u))}return e}var er=(s,t)=>Math.hypot((s-Ai.x)/Ai.rx,(t-Ai.z)/Ai.rz)<1,ni=2,be=96,hs=76,ir=-96,nr=-76,Ke=be*hs,se=(s,t)=>Ct(Math.floor((t-nr)/ni),0,hs-1)*be+Ct(Math.floor((s-ir)/ni),0,be-1),Ee=s=>ir+(s%be+.5)*ni,Ae=s=>nr+(Math.floor(s/be)+.5)*ni,gd=1.53,ji=new Uint8Array(Ke),sr=new Uint8Array(Ke),$e=new Float32Array(Ke);for(let s=0;s<Ke;s++)$e[s]=le(Ee(s),Ae(s));for(let s=0;s<Ke;s++){let t=Ee(s),e=Ae(s);if(t>0&&t<4&&e>26&&e<50||t>-8&&t<8&&e>44&&e<50){sr[s]=1,ji[s]=1;continue}let i=s%be,n=Math.floor(s/be);i<1||n<1||i>be-2||n>hs-2||$e[s]<.35||(ji[s]=Math.max(Math.abs($e[s+1]-$e[s-1]),Math.abs($e[s+be]-$e[s-be]))<5.6?1:0)}var we=(s,t)=>sr[se(s,t)]?Math.max(gd,le(s,t)):le(s,t);function Ri(s,t,e,i){for(let n=0;n<=1;n+=.005){let r=ne(s,e,n),o=ne(t,i,n);if(le(r,o)>.55&&ji[se(r,o)])return{x:r,z:o}}return{x:e,z:i}}var Yr=[[12,-36,13,1],[-46,-17,10,.72],[-6,-21,9,.45]],xd=(s,t)=>s>-2&&s<25&&t<-17&&Math.hypot((s-11)/14,(t+33)/18)<1||Math.hypot(s+46,t+15)<7.5||Math.hypot(s+6,t+19)<6.5,On=[],ls=[];{let s=Pa(41),t=(e,i)=>e+s()*(i-e);for(let e=0;e<9e3;e++){let i=t(-80,80),n=t(-58,52),r=le(i,n),o=Math.hypot(i-Ki,n-Ji);tr(i,n)<2.4||Math.hypot(i-25,n+13)<13.5||Math.hypot(i-32,n)<8||sr[se(i,n)]||Math.hypot(i-2,n-26)<6||(r>.7&&r<2.3&&ls.length<170&&s()<.3?ls.push([i,n,t(.65,1.1),t(-.1,.1)]):r>2.4&&r<19&&On.length<1050&&(Qs(i*.08,n*.08)>.47||r>6)&&!(n>-3&&i>-30&&i<42)&&!er(i,n)&&On.push([i,n,t(.65,1.25)*(o<30?.85:1),0]))}}for(let s of[On,ls])s.splice(0,s.length,...s.filter(t=>!xd(t[0],t[1])));var Ia=(s,t,e)=>{let i=0;for(let n of On)(n[0]-s)**2+(n[1]-t)**2<e*e&&i++;return i},Da=(s,t)=>Ct(1.3-.72*Math.hypot((s-Ai.x)/Ai.rx,(t-Ai.z)/Ai.rz)+(as(s*.11+3,t*.11+8)-.5)*.35,0,1),La=(s,t)=>{let e=0;for(let[i,n,r,o]of Yr)e=Math.max(e,o*Ct(1.5*(1-Math.hypot(s-i,t-n)/r),0,1));return e},hh=(s,t)=>Ct(Ia(s,t,13)/45,0,1),uh=(s,t)=>{let e=0,i=0;for(let n=6;n<=15;n+=4.5)for(let r=0;r<6.28;r+=.52){let o=s+Math.cos(r)*n,a=t+Math.sin(r)*n;i++,le(o,a)<-.2&&(e+=.45+1.1*as(o*.045+31,a*.045+17))}return Ct(e/i*2,0,1)};var re={mansion:{name:"Governor's Mansion",w:22,d:12,hp:2100,desc:"Yours, technically. If it falls, so do you."},dock:{name:"Dock",w:4,d:4,hp:99999,desc:"Choose what to sell. Prices are better when the Merchants are happy."},shack:{name:"Shack",cat:"town",w:4,d:4,hp:170,gold:20,timber:20,time:10,houses:4,desc:"Houses 4 villagers. New ones arrive when there is room."},fishing:{name:"Fishing Hut",cat:"town",w:6,d:6,hp:200,gold:30,timber:15,time:12,workers:3,desc:"Catches food. Must be near the water; some waters hold more fish."},lumber:{name:"Lumber Camp",cat:"town",w:8,d:6,hp:220,gold:20,timber:10,time:12,workers:3,desc:"Cuts timber. Must be near trees; the thicker the better."},plantation:{name:"Sugar Plantation",cat:"town",w:10,d:8,hp:240,gold:60,timber:20,time:16,workers:4,desc:"Grows sugar. Needs rich soil, like the dark ground out west."},goldmine:{name:"Gold Mine",cat:"town",mission:2,w:6,d:6,hp:380,gold:140,timber:40,time:22,workers:4,desc:"Digs gold. Only works on a vein; the richest is up north, by the beach."},distillery:{name:"Rum Distillery",cat:"town",w:12,d:6,hp:280,gold:120,timber:30,time:20,workers:3,desc:"Turns sugar into rum."},tavern:{name:"Tavern",cat:"town",w:8,d:8,hp:280,gold:100,timber:30,time:20,workers:1,desc:"Pours rum for morale. Also where rumors start."},wall:{name:"Wall",cat:"war",w:2,d:2,hp:320,gold:3,timber:1,time:3,desc:"Drag to draw a line. Squads can stand on top."},gate:{name:"Gate",cat:"war",w:6,d:2,hp:420,gold:30,timber:15,time:10,desc:"Lets your people through a wall. Keeps Spain out, for a while."},watchtower:{name:"Watchtower",cat:"war",w:4,d:4,hp:200,gold:40,timber:25,time:14,desc:"Spots attackers early and carries the alarm bell to nearby workers."},cannon:{name:"Cannon Tower",cat:"war",w:6,d:6,hp:480,gold:180,timber:30,time:20,desc:"Hits ships and troops. Each shot uses 1 gunpowder."},barracks:{name:"Barracks",cat:"war",w:10,d:8,hp:340,gold:100,timber:35,time:18,desc:"Houses 3 squads of 8. Your first comes with 2 squads free; hire the rest with gold."}},dh=140,Ua={fishing:{res:"food",n:4,t:9},lumber:{res:"timber",n:7,t:10},plantation:{res:"sugar",n:3,t:12},goldmine:{res:"gold",n:16,t:12}},ui={n:3,t:9},fh={gold:500,timber:90,food:40,sugar:0,rum:0,powder:8,cannons:0},Zr=9,ph=1,Kr=8,mh=12,He={musketeer:{name:"Musketeers",hp:55,range:17,dmg:26,reload:3.1,melee:7,mrate:1.1,speed:3.9,size:8},cutlass:{name:"Cutlass Crew",hp:100,range:0,dmg:0,reload:0,melee:17,mrate:.95,speed:4.7,size:8},militia:{name:"Militia",hp:45,range:0,dmg:0,reload:0,melee:9,mrate:1.1,speed:4.3,size:6},marine:{name:"Spanish Marines",hp:66,range:13.5,dmg:18,reload:3.6,melee:6,mrate:1.2,speed:3.1},sailor:{name:"Spanish Sailors",hp:84,range:0,dmg:0,reload:0,melee:13,mrate:1.1,speed:3.6}},Bn={n:10,gold:25},Hn=12,si={timber:{name:"Lumber",n:5,gold:5,keep:60,every:5},food:{name:"Fish",n:5,gold:6,keep:100,every:5}},us=130,gh=3,Jr=2,Na=60,xh=40,rr={raid:{ships:3,crew:16,west:18,gold:600,cannons:2,infamy:80},tax:{ships:2,crew:14,west:12,gold:250,cannons:0,infamy:45},pass:{ships:1,crew:11,west:6,gold:0,cannons:0,infamy:15}},Vn=2e3,Gn=[{at:150,ships:0,crew:0,flank:1,flankCrew:10,flankAt:1,infamy:40,night:!0},{at:800,ships:1,crew:12,flank:1,flankCrew:16,flankAt:20,infamy:65},{at:Vn,ships:2,crew:18,flank:2,flankCrew:17,flankAt:40,infamy:95}],or={gold:420,timber:130,food:140,sugar:0,rum:6,powder:10,cannons:0},Qi=[{name:"Deckhand",desc:"Learn the ropes.",crew:1,ships:[0,0],hp:1,hull:1,tower:0,wait:0},{name:"Captain",desc:"Bigger attacks. Spain will not wait.",crew:1.3,ships:[0,1],hp:1.15,hull:1.35,tower:25,wait:330},{name:"Dread Pirate",desc:"They send everyone. Good luck.",crew:1.6,ships:[1,1],hp:1.3,hull:1.7,tower:45,wait:250}],ds={tower:.035,squad:.05,gold:1/12e3,max:.9,ship:1.45},Wn={hp:620,reload:5,dmg:34,range:62,bombard:16},bi={range:48,dmg:40,splash:2.8,reload:6.5,ship:45},Bi=72,Hi=35,Xn={dockers:{name:"Dockworkers",who:"They haul, fish and build.",share:.4,happy:"Working faster",angry:"Working slowly",perk:"Happy: work faster. Angry: work slowly."},smugglers:{name:"Smugglers",who:"Pirates, though they dislike the word.",share:.2,happy:"Cheap gunpowder",angry:"Gunpowder costs more",perk:"Happy: cheap gunpowder. Angry: costly gunpowder."},faithful:{name:"The Faithful",who:"Do-gooders. They keep a list.",share:.2,happy:"Nursing your wounded",angry:"Not nursing your wounded",perk:"Happy: wounded heal faster. Angry: they barely heal."},merchants:{name:"Merchants",who:"They count things, mostly yours.",share:.2,happy:"Paying more for your goods",angry:"Paying less for your goods",perk:"Happy: goods sell for more. Angry: for less."}};var Ut=.1,vd=0,yd=1,mn=2,jr=3,vh=4,yh=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.42],[1,-1,1.42],[-1,1,1.42],[-1,-1,1.42]],$t=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),Ci={x:cs.x,z:-4};var _h=Ri(-82,9,-40,9),qn={west:{at:_h,lands:[_h,Ri(-82,4,-40,5)],from:s=>[-168,16+s*14,-96,12+s*14],away:[-90,0]},north:{at:Ri(12,-80,12,-30),lands:[Ri(4,-80,4,-30),Ri(12,-80,12,-30),Ri(20,-80,20,-30)],from:s=>[4+s*26,-185-s*6,2+s*24,-73],away:[0,-110]}},_d=[Ri(-13,56,-13,18),Ri(17,56,17,18),Ri(-4,50,-4,18),Ri(9,50,9,18)],gn=class s{constructor(t=11,e=1,i=0){this.level=i,this.townT=0,this.t0=0,this.grow=1,this.carried=!1,this.rs=t>>>0,this.mission=e,this.side=e===2?"north":"west",this.raid=0,this.mined=0,this.minesLost=0,this.time=0,this.phase="town",this.stage=1,this.stageT=0,this.res={...fh},this.morale=60,this.moraleWhy=[],this.infamy=5,this.factions={dockers:60,smugglers:60,faithful:60,merchants:60},this.mood={},this.wants={dockers:[],smugglers:[],faithful:[],merchants:[]},this.policy=null,this.selling={timber:!1,food:!1},this.traded=0,this.rumMade=0,this.rumSold=0,this.choice=null,this.timer=0,this.buildings=[],this.villagers=[],this.squads=[],this.units=[],this.ships=[],this.boats=[],this.balls=[],this.events=[],this.nextId=1,this.occ=new Int32Array(Ke),this.kind=new Uint8Array(Ke),this.ver=1,this.fields=new Map,this.bell=!1,this.sighted=!1,this.westSpotted=!1,this.starving=0,this.deaths=0,this.grief=0,this.unpaid=0,this.usedMilitia=!1,this.freeSquads=!1,this.acc={},this.siegeT=0,this.westSpawned=!1,this.retreating=!1,this.kills=0,this.enemyTotal=0,this.stats={built:0,lost:0},this.addBuilding("mansion",cs.x,cs.z,0,!0),this.dock={id:-1,type:"dock",x:Ze.x,z:Ze.z,w:4,d:4,hp:1,max:1,done:!0,progress:1};for(let[n,r]of[[14,16],[20,17],[-6,8]])this.addBuilding("shack",n,r,0,!0);for(let n=0;n<12;n++)this.addVillager(oe(this,-6,10),oe(this,10,20));e===2&&this.settle()}rnd(){return this.rs=this.rs*1664525+1013904223>>>0,this.rs/4294967296}settle(){this.res={...or},this.infamy=25,this.policy="half",this.rumMade=Hn,this.freeSquads=!0;for(let[e,i,n,r]of[["shack",10,10,1],["shack",24,10,.5],["fishing",-13,31,.6],["lumber",5,-3,1],["distillery",-14,17,.7],["tavern",11,5,.5],["barracks",28,18,1]]){let o=this.nearestSpot(e,i,n),a=this.addBuilding(e,o.x,o.z,0,!0);a.hp=a.max*r}for(let e=0;e<5;e++)this.addVillager(oe(this,-6,10),oe(this,10,20));let t=this.buildings.find(e=>e.type==="barracks");this.spawnSquad("musketeer",t),this.spawnSquad("cutlass",t),this.events=[]}static carry(t,e=0){let i=s.load(t);i.level=e,i.mission=2,i.side="north",i.carried=!0,i.t0=i.time,i.over=!1,i.result=null,i.phase="town",i.stage=1,i.choice=null,i.raid=i.mined=i.minesLost=i.deaths=i.kills=i.enemyTotal=i.siegeT=i.stageT=i.townT=i.timer=i.grief=i.unpaid=i.starving=0,i.infamy=25,i.stats={built:0,lost:0},i.bell=i.retreating=i.sighted=i.westSpotted=i.westSpawned=i.dockLanded=i.firstShot=i.usedMilitia=!1,i.ships=[],i.boats=[],i.balls=[],i.freeSquads=!0,i.policy||="half";for(let n of[...i.squads])n.type==="militia"&&i.disband(n);i.units=i.units.filter(n=>n.side==="p"&&n.hp>0);for(let n of i.units)n.hp=n.max,n.tgt=null;for(let n of i.buildings)n.fire=0;for(let n of i.villagers)n.inside&&(n.inside=!1,n.x=n.px=n.wx=Ci.x+n.jx*3,n.z=n.pz=n.wz=Ci.z+n.jz),n.hp=30;for(let n of i.squads){for(n.morale=100,n.routed=!1,n.attack=null;n.units.length<He[n.type].size;){let r=n.units[0];n.units.push(i.addUnit(n.type,"p",r.x+oe(i,-1,1),r.z+oe(i,-1,1),n))}i.orderMove(n,n.dest.x,n.dest.z)}for(let n of["musketeer","cutlass"])i.squads.length<2&&i.spawnSquad(n,{...Ci,d:4});for(let n in or)i.res[n]=Math.max(i.res[n],or[n]);return i.grow=1+Math.min(ds.max,i.count("cannon",!1)*ds.tower+Math.max(0,i.squads.length-2)*ds.squad+Math.max(0,i.res.gold-or.gold)*ds.gold),i.events=[],i}save(){return structuredClone({...this,events:[],fields:null,rmap:null})}static load(t){let e=Object.assign(Object.create(s.prototype),structuredClone(t));e.fields=new Map,e.rmap=void 0,e.level??=0,e.townT??=0,e.t0??=0,e.grow??=1;for(let i of e.buildings)delete i.cleared;return e}emit(t,e={}){this.events.push({type:t,...e})}say(t,e="info",i){this.emit("toast",{text:t,tone:e,at:i})}get moreShips(){return this.L.ships[this.mission-1]}get L(){return Qi[this.level]}cellsOf(t,e,i,n){let r=[];for(let o=0;o<n/ni;o++)for(let a=0;a<i/ni;a++)r.push(se(t-i/2+(a+.5)*ni,e-n/2+(o+.5)*ni));return r}footprint(t,e,i,n=0){let r=re[t],{w:o,d:a}=r;n%2&&([o,a]=[a,o]);let l=Math.round((e-o/2-ir)/ni)*ni+ir+o/2,c=Math.round((i-a/2-nr)/ni)*ni+nr+a/2;return{x:l,z:c,w:o,d:a}}cost(t){let e=re[t];return{gold:e.gold+(t==="cannon"?this.L.tower*this.count("cannon",!1)-(this.res.cannons>0?dh:0):0),timber:e.timber}}canPlace(t,e,i,n=0,r=!1){let o=this.footprint(t,e,i,n),a=this.cellsOf(o.x,o.z,o.w,o.d),l=f=>({ok:!1,reason:f,...o});if(Math.abs(o.x)>90||Math.abs(o.z)>70)return l("Off the island");let c=99,h=-99,u=t==="wall"||t==="gate";for(let f of a){if(!ji[f])return l($e[f]<.35?"Too wet":"Too steep");if(sr[f])return l("That is the dock");if(this.occ[f]&&!(t==="gate"&&this.byId(this.occ[f])?.type==="wall"))return l("Something is already there");if(!u&&Ee(f)>-1&&Ee(f)<5&&Ae(f)>23)return l("Keep the way to the dock clear");c=Math.min(c,$e[f]),h=Math.max(h,$e[f])}if(!u&&c<(t==="fishing"||t==="watchtower"||t==="cannon"?.5:1.1))return l("Too close to the water");if(h-c>(t==="wall"?9:t==="goldmine"?5:3))return l("Too steep");if(t==="goldmine"&&La(o.x,o.z)<.15)return l("No gold here");if(t==="fishing"){let f=!1;for(let g=0;g<6.28;g+=.4)le(o.x+Math.cos(g)*11,o.z+Math.sin(g)*11)<0&&(f=!0);if(!f)return l("Must be near the water")}if(t==="lumber"&&Ia(o.x,o.z,13)<8)return l("Must be near trees");if(t==="plantation"&&Da(o.x,o.z)<.5)return l("The soil is too poor here");if(t==="barracks"&&this.count("barracks",!1)>=Jr)return l(`${Jr} barracks is the limit`);for(let f of this.units)if(f.side==="e"&&Math.abs(f.x-o.x)<o.w/2+1&&Math.abs(f.z-o.z)<o.d/2+1)return l("The enemy is standing there");let d=this.cost(t);return!r&&(this.res.gold<d.gold||this.res.timber<d.timber)?l(this.res.gold<d.gold?"Not enough gold":"Not enough timber"):{ok:!0,...o}}quality(t,e,i){if(t==="goldmine")return .5+1.1*La(e,i);let n={plantation:Da,lumber:hh,fishing:uh}[t];return n?.6+.7*n(e,i):1}output(t,e,i,n=re[t].workers,r=this.quality(t,e,i)){let o=Ua[t],a=o?o.n:t==="distillery"?ui.n:0;if(!a)return null;let l=re[t],c=this.fieldTo(this.dock),h=l.w/2+1,u=l.d/2+1,d=1/0;for(let[x,m]of[[h,0],[-h,0],[0,u],[0,-u],[h,u],[h,-u],[-h,u],[-h,-u]]){let p=se(e+x,i+m);this.cellCost(p,"f")===1&&(d=Math.min(d,c[p]))}let f=Math.max(0,d*ni-3),g=t==="goldmine";return f<500?n*(g?Math.round(a*r):a)*60/((o?o.t/(g?1:r):ui.t)+2*f/3.1):0}resourceMap(t,e=0){let i=t+e+":"+this.ver;if(this.rmap?.key===i)return this.rmap;let n=new Float32Array(Ke).fill(-1),r=0,o=null,a=t==="tavern"?this.fieldTo(this.dock):null;for(let u=0;u<Ke;u++){if(!ji[u])continue;let d=this.canPlace(t,Ee(u),Ae(u),e,!0);if(!d.ok)continue;let f=a?30/(12+a[u]):this.output(t,d.x,d.z)??1;n[u]=f,f>r&&(r=f,o={x:d.x,z:d.z})}let l=r;for(let u of n)u>=0&&u<l&&(l=u);let c=l>=r?0:Math.max(.2,l/r*.9),h=u=>Ct((u/r-c)/(.96-c),0,1);for(let u=0;u<Ke;u++)n[u]>=0&&(n[u]=r?h(n[u]):0);return this.rmap={key:i,v:n,max:r,best:o,score:h}}goodSpot(t,e,i,n=0){let r=this.resourceMap(t,n).v,o=-1,a=1e9;for(let c=0;c<Ke;c++)if(r[c]>=.6){let h=Math.hypot(Ee(c)-e,Ae(c)-i);h<a&&(a=h,o=c)}if(o<0)return this.nearestSpot(t,e,i,n);let l=this.canPlace(t,Ee(o),Ae(o),n,!0);return{x:l.x,z:l.z}}nearestSpot(t,e,i,n=0,r=30){for(let o=0;o<=r;o+=2)for(let a=0;a<6.28;a+=o?2/o:7){let l=this.canPlace(t,e+Math.cos(a)*o,i+Math.sin(a)*o,n,!0);if(l.ok)return{x:l.x,z:l.z}}return null}place(t,e,i,n=0){if(this.over)return{ok:!1,reason:"The mission is over"};let r=this.canPlace(t,e,i,n);if(!r.ok)return r;let o=this.cost(t);if(this.res.gold-=o.gold,this.res.timber-=o.timber,t==="cannon"&&this.res.cannons>0&&this.res.cannons--,t==="gate")for(let l of this.cellsOf(r.x,r.z,r.w,r.d)){let c=this.byId(this.occ[l]);c&&this.removeBuilding(c,!1)}let a=this.addBuilding(t,r.x,r.z,n);return this.stats.built++,this.emit("sfx",{name:"build"}),{ok:!0,b:a}}addBuilding(t,e,i,n,r=!1){let o=this.footprint(t,e,i,n),a=re[t],l={id:this.nextId++,type:t,rot:n,...o,hp:r?a.hp:a.hp*.3,max:a.hp,progress:r?1:0,done:r,want:a.workers||0,q:this.quality(t,o.x,o.z),rum:0,made:0,cd:0,fire:0,y:0};if(l.cells=this.cellsOf(l.x,l.z,l.w,l.d),l.y=Math.max(...l.cells.map(c=>$e[c])),t==="wall"&&(l.y=Math.round(l.y*2)/2),l.cells.forEach((c,h)=>{this.occ[c]=l.id,this.kind[c]=t==="wall"?mn:t==="gate"?h===1?jr:mn:t==="plantation"?vh:yd}),this.buildings.push(l),this.ver++,t!=="plantation")for(let c of[...this.villagers,...this.units])this.cellCost(se(c.x,c.z),"f")===1/0&&this.rectDist(c,l)===0&&this.nudge(c);return l}nudge(t){let e=this.field("plaza",[se(3,13)],"f"),i=-1,n=1e9;for(let r=0;r<Ke;r++){if(this.cellCost(r,"f")!==1)continue;let o=Math.hypot(Ee(r)-t.x,Ae(r)-t.z)+(e[r]===1/0?40:0);o<n&&(n=o,i=r)}i>=0&&(t.x=Ee(i),t.z=Ae(i),t.wx=t.x,t.wz=t.z)}removeBuilding(t,e){t.gone=!0;for(let i of t.cells)this.occ[i]=0,this.kind[i]=0;this.buildings.splice(this.buildings.indexOf(t),1),this.ver++;for(let i of this.villagers)i.job===t&&(i.job=null,i.state=0);this.emit(e?"collapse":"removed",{b:t})}demolish(t){if(t.type==="mansion"||t.type==="dock"||t.gone)return;let e=re[t.type];this.res.gold+=Math.floor(e.gold*.5),this.res.timber+=Math.floor(e.timber*.5),this.removeBuilding(t,!1)}repairCost(t){return Math.ceil((1-t.hp/t.max)*((re[t.type].timber||40)*.6+2))}repair(t){let e=this.repairCost(t);return!t.done||t.hp>=t.max||this.res.timber<e?!1:(this.res.timber-=e,t.hp=t.max,t.fire=0,this.emit("sfx",{name:"build"}),!0)}repairAll(){let t=0;for(let e of this.buildings)e.done&&e.hp<e.max&&this.repair(e)&&t++;return t}byId(t){return this.buildings.find(e=>e.id===t)}has(t,e=1,i=!0){let n=0;for(let r of this.buildings)r.type===t&&(!i||r.done)&&n++;return n>=e}count(t,e=!0){return this.buildings.filter(i=>i.type===t&&(!e||i.done)).length}cellCost(t,e){if(!ji[t])return 1/0;let i=this.kind[t];return i===vd||i===vh?1:e==="e"?i===mn?13:i===jr?9:16:i===jr?1:i===mn&&e==="w"?1.6:1/0}field(t,e,i){let n=t+i,r=this.fields.get(n);if(r&&r.ver===this.ver)return r.f;this.fields.size>150&&this.fields.clear();let o=new Float32Array(Ke).fill(1/0),a=[],l=[],c=(u,d)=>{let f=a.length;for(a.push(u),l.push(d);f;){let g=f-1>>1;if(l[g]<=d)break;a[f]=a[g],l[f]=l[g],f=g}a[f]=u,l[f]=d},h=()=>{let u=a[0],d=l[0],f=a.pop(),g=l.pop(),x=a.length;if(x){let m=0;for(;;){let p=m*2+1;if(p>=x||(p+1<x&&l[p+1]<l[p]&&p++,l[p]>=g))break;a[m]=a[p],l[m]=l[p],m=p}a[m]=f,l[m]=g}return[u,d]};for(let u of e)o[u]=0,c(u,0);for(;a.length;){let[u,d]=h();if(d>o[u])continue;let f=u%be,g=u/be|0;for(let[x,m,p]of yh){if(f+x<0||f+x>=be||g+m<0||g+m>=hs)continue;let S=u+x+m*be,M=this.cellCost(S,i);if(x&&m&&(this.cellCost(u+x,i)>2||this.cellCost(u+m*be,i)>2))continue;if(M===1/0){d+60<o[S]&&(o[S]=d+60);continue}let v=Math.fround(d+M*p);v<o[S]&&(o[S]=v,c(S,v))}}return this.fields.set(n,{ver:this.ver,f:o}),o}fieldTo(t,e="f"){return t===this.dock?this.field("dock",[se(Ze.x-1,Ze.z),se(Ze.x+1,Ze.z)],e):this.field("b"+t.id,t.cells,e)}rectDist(t,e){return Math.hypot(Math.max(0,Math.abs(t.x-e.x)-e.w/2),Math.max(0,Math.abs(t.z-e.z)-e.d/2))}step(t,e,i,n){let r=se(t.x,t.z),o=r%be,a=r/be|0,l=-1,c=e[r];for(let[h,u]of yh){if(o+h<0||o+h>=be||a+u<0||a+u>=hs)continue;let d=r+h+u*be;!(e[d]<c)||this.cellCost(d,i)===1/0||h&&u&&(this.cellCost(r+h,i)>2||this.cellCost(r+u*be,i)>2)||(c=e[d],l=d)}if(l<0)return e[r]===1/0?"lost":null;if(i==="e"&&this.cellCost(l,i)>2&&this.occ[l]){let h=this.byId(this.occ[l]);if(h&&this.rectDist(t,h)<1.1)return h}return this.toward(t,Ee(l)+t.jx,Ae(l)+t.jz,n),null}toward(t,e,i,n){let r=e-t.x,o=i-t.z,a=Math.hypot(r,o),l=n*Ut;return a<1e-4?!0:(t.yaw=Math.atan2(r,o),t.walk=!0,a<=l?(t.x=e,t.z=i,!0):(t.x+=r/a*l,t.z+=o/a*l,!1))}clearLine(t,e,i){let n=Math.max(1,Math.ceil($t(t,e)));for(let r=0;r<=n;r++)if(this.cellCost(se(t.x+(e.x-t.x)*r/n,t.z+(e.z-t.z)*r/n),i)>2)return!1;return!0}topY(t,e){let i=se(t,e);if(this.kind[i]===mn||this.kind[i]===jr){let n=this.byId(this.occ[i]);if(n&&n.done&&n.type==="wall")return n.y+3.6}return we(t,e)}addVillager(t,e){let i={id:this.nextId++,x:t,z:e,px:t,pz:e,y:we(t,e),yaw:0,hp:30,job:null,state:0,t:oe(this,0,4),carry:null,carryN:0,inside:!1,jx:oe(this,-.6,.6),jz:oe(this,-.6,.6),look:Math.floor(this.rnd()*5),act:"",wx:t,wz:e};return this.villagers.push(i),i}get housing(){return this.buildings.reduce((t,e)=>t+(e.done&&re[e.type].houses||0),0)}get idle(){return this.villagers.filter(t=>!t.job).length}workersOf(t){return this.villagers.filter(e=>e.job===t).length}setWorkers(t,e){t.want=Ct(e,0,re[t.type].workers||0);let i=this.workersOf(t)-t.want;for(let n of this.villagers)i>0&&n.job===t&&(n.job=null,n.state=0,n.carry=null,i--);this.assign()}assign(){let t=this.villagers.filter(i=>!i.job);if(!t.length)return;let e=["fishing","lumber","goldmine","plantation","distillery","tavern"];for(let i=1;i<=4&&t.length;i++)for(let n of e)for(let r of this.buildings){if(r.type!==n||!r.done||!t.length||r.want<i||this.workersOf(r)>=i)continue;let o=0;t.forEach((l,c)=>{$t(l,r)<$t(t[o],r)&&(o=c)});let a=t.splice(o,1)[0];a.job=r,a.state=0,a.carry=null}}goto(t,e,i=3.4){return(e===this.dock?$t(t,Ze)<2.6:this.rectDist(t,e)<2.4)?!0:(this.step(t,this.fieldTo(e),"f",i)==="lost"?(t.lost=(t.lost||0)+Ut,t.lost>6&&!this.lostWarn&&(this.lostWarn=this.time,this.lostSeen=!0,this.say("Workers can't get through. Add a gate or clear a path.","bad",{x:t.x,z:t.z}))):t.lost=0,!1)}hearsBell(t){return this.bell?t.x>-28&&!(this.mission===2&&t.z<-22)?!0:this.buildings.some(e=>e.type==="watchtower"&&e.done&&$t(e,t)<32)||this.units.some(e=>e.side==="e"&&$t(e,t)<9):!1}updateVillager(t){if(t.walk=!1,t.act="",t.t-=Ut,this.hearsBell(t)){if(t.inside)return;this.goto(t,this.buildings[0],4.6)&&(t.inside=!0,t.state=0,t.carry=null);return}t.inside&&(t.inside=!1,t.x=Ci.x+t.jx*3,t.z=Ci.z+t.jz,t.px=t.x,t.pz=t.z);let e=3.1+(this.factions.dockers>=Bi?.5:this.factions.dockers<=Hi?-.5:0),i=t.job;if(!i){let o=null,a=60;for(let l of this.buildings)if(!l.done&&l.type!=="wall"){let c=$t(t,l);c<a&&l.crew<3&&(a=c,o=l)}if(o){o.crew++,this.goto(t,o,e)&&(t.act="hammer",t.yaw=Math.atan2(o.x-t.x,o.z-t.z),o.hammer=(o.hammer||0)+1);return}if(t.t<=0){t.t=oe(this,5,12);let l=this.rnd()*6.28,c=oe(this,3,12),h=Ct(4+Math.cos(l)*c*1.6,-20,30),u=12+Math.sin(l)*c*.7;this.cellCost(se(h,u),"f")===1&&this.clearLine(t,{x:h,z:u},"f")?(t.wx=h,t.wz=u):(this.kind[se(t.x,t.z)]||$t(t,{x:4,z:12})>26)&&(t.home=!0)}if(t.home){let l=this.field("plaza",[se(3,13)],"f");this.step(t,l,"f",e),(l[se(t.x,t.z)]<4||l[se(t.x,t.z)]===1/0)&&(t.home=!1,t.wx=t.x,t.wz=t.z)}else Math.hypot(t.x-t.wx,t.z-t.wz)>.4&&(this.clearLine(t,{x:t.wx,z:t.wz},"f")?this.toward(t,t.wx,t.wz,e*.55):(t.wx=t.x,t.wz=t.z));return}let n=Ua[i.type],r=this.res;if(n)t.state===0&&this.goto(t,i,e)?(t.state=1,t.t=n.t/(i.type==="goldmine"?1:i.q)*oe(this,.85,1.15)):t.state===1?(t.act=i.type==="lumber"?"chop":i.type==="fishing"?"fish":"chop",t.yaw=Math.atan2(i.x-t.x,i.z-t.z),t.t<=0&&(t.state=2,t.carry=n.res,t.carryN=i.type==="goldmine"?Math.round(n.n*i.q):n.n)):t.state===2&&this.goto(t,this.dock,e)&&(r[n.res]+=t.carryN,i.made=(i.made||0)+t.carryN,n.res==="gold"&&(this.mined+=t.carryN),this.emit("float",{x:t.x,z:t.z,text:`+${t.carryN} ${n.res}`,res:n.res}),t.carry=null,t.state=0);else if(i.type==="distillery")t.state===0&&this.goto(t,this.dock,e)?r.sugar>=ui.n?(r.sugar-=ui.n,t.carry="sugar",t.carryN=ui.n,t.state=1):t.act="wait":t.state===1&&this.goto(t,i,e)?(t.state=2,t.carry=null,t.t=ui.t):t.state===2?(t.act="hammer",t.yaw=Math.atan2(i.x-t.x,i.z-t.z),i.busy=1,t.t<=0&&(t.state=3,t.carry="rum",t.carryN=ui.n)):t.state===3&&this.goto(t,this.dock,e)&&(r.rum+=ui.n,this.rumMade+=ui.n,i.made=(i.made||0)+ui.n,this.rumMade===ui.n&&this.say("First rum on the dock!","good",Ze),this.emit("float",{x:t.x,z:t.z,text:`+${ui.n} rum`,res:"rum"}),t.carry=null,t.state=0);else if(i.type==="tavern")if(t.state===0)if(i.rum<6&&r.rum>=2&&(this.policy==="pour"||this.policy==="half")){if(this.goto(t,this.dock,e)){let o=Math.min(4,r.rum);r.rum-=o,t.carry="rum",t.carryN=o,t.state=1}}else this.goto(t,i,e);else t.state===1&&this.goto(t,i,e)&&(i.rum+=t.carryN,t.carry=null,t.state=0)}killVillager(t){let e=this.villagers.indexOf(t);e<0||(this.villagers.splice(e,1),this.deaths++,this.grief+=5,this.emit("death",{x:t.x,z:t.z,y:t.y,kind:"villager"}))}every(t,e){return this.acc[t]=(this.acc[t]||0)+Ut,this.acc[t]>=e?(this.acc[t]-=e,!0):!1}updateTown(){let t=this.res,e=this.villagers.length;if(this.every("assign",1)&&this.assign(),this.every("stipend",60/mh)&&this.phase!=="siege"&&t.gold++,this.every("aid",45)&&t.timber<8&&!this.has("lumber")&&(t.timber+=15,this.say("Driftwood! The tide brings 15 timber.","good",Ze)),t.food-=e*ph/60*Ut,t.food<=0?(t.food=0,this.starving+=Ut):this.starving=Math.max(0,this.starving-Ut*3),this.policy&&this.every("sell",1.2)){let n=this.policy==="pour"?1e9:this.policy==="half"?6:0;t.rum>n&&this.phase!=="siege"&&(t.rum--,t.gold+=this.rumPrice,this.rumSold++,this.rumSold%3===0&&this.emit("float",{x:Ze.x,z:44,text:`+${this.rumPrice*3} gold`,res:"gold"}))}if(this.phase!=="siege")for(let n in si){let r=si[n];if(this.selling[n]&&t[n]>=r.keep+r.n&&this.every("trade"+n,r.every)){let o=this.cratePrice(n);t[n]-=r.n,t.gold+=o,this.traded+=o,this.emit("float",{x:Ze.x+(n==="food"?3:-3),z:44,text:`+${o} gold`,res:"gold"})}}for(let n of this.buildings)n.type==="tavern"&&n.rum>0&&(this.acc["tav"+n.id]=(this.acc["tav"+n.id]||0)+Ut)>9&&(this.acc["tav"+n.id]=0,n.rum--,n.made=(n.made||0)+1);let i=this.squads.filter(n=>n.type!=="militia").length;if(i){let n=i*Kr/60*Ut;t.gold>=n?(t.gold-=n,this.unpaid=Math.max(0,this.unpaid-Ut)):this.unpaid+=Ut}e<this.housing&&this.morale>35&&t.food>5&&this.phase!=="siege"&&this.every("arrive",11)&&(this.addVillager(Ze.x+oe(this,-1,1),46),this.emit("float",{x:Ze.x,z:46,text:"New arrival",res:"pop"})),this.updateMoods(),this.starving>0&&this.every("hungerwarn",25)&&this.say("The people are starving!","bad")}opinions(){let t=this.policy,e=this.choice,i=(l,c,h=0)=>l==null?h:c[l],n=Math.max(0,this.villagers.length-this.housing),r=this.buildings.some(l=>l.type==="tavern"&&l.rum>0),o=this.squads.filter(l=>l.type==="militia").length,a=(l,c,h=c>0?!0:c<0?!1:null)=>({text:l,n:Math.round(c),ok:h});return{dockers:[a("Rum poured in the tavern",this.has("tavern")?t==="sell"||!r?-12:t==="pour"?30:10:0),a("A roof for everyone",n?-Math.min(24,n*3):0,!n),a("No farmers sent to war",-14*o,!o)],smugglers:[a("Steal from Spain",i(e,{raid:32,tax:0,pass:-28}),e?e==="raid":null),a("A tavern to plot in",this.has("tavern")?6:0),a("A cannon tower",this.has("cannon")?4:0)],faithful:[a("No stealing",i(e,{raid:-30,tax:-6,pass:22}),e?e==="pass":null),a("Less drinking",i(t,{pour:-9,half:-3,sell:2})),a("Food in store for the poor",this.res.food>25?6:0),...this.mission===2?[a("Not too much greed: two gold mines at most",this.count("goldmine")>2?-16:0,this.count("goldmine")<=2)]:[]],merchants:[a("Rum sold, not drunk",i(t,{pour:-12,half:5,sell:16})),a("Lumber or fish for sale",this.selling.timber||this.selling.food?5:0),a("Peace with Spain",i(e,{raid:-18,tax:-5,pass:10}),e?e==="pass":null),a("A watchtower over the goods",this.has("watchtower")?6:0),...this.mission===2?[a("A working gold mine",this.has("goldmine")?9:0)]:[]]}}updateMoods(){let t=[],e=(r,o)=>{Math.abs(o)>=.5&&t.push([r,Math.round(o)])};this.res.food>0?e("Food on the table",8):e("Starving",-35-this.starving/3),this.grief>0&&(this.grief=Math.max(0,this.grief-Ut*.06),e("Mourning the dead",-Math.min(45,this.grief))),this.unpaid>5&&e("Unpaid soldiers",-18),this.bell&&e("Alarm bells",-4),this.moraleWhy=t;let i=52+t.reduce((r,o)=>r+o[1],0);this.wants=this.opinions();let n=0;for(let r in Xn){let o=Ct(i+this.wants[r].reduce((u,d)=>u+d.n,0),0,100),a=this.factions[r],l=this.factions[r]=Ct(a+Ct(o-a,-1,1)*Ut*(o<a?.6:.7),0,100);n+=l*Xn[r].share;let c=this.mood[r]||0,h=l>=Bi+(c>0?-3:0)?1:l<=Hi+(c<0?3:0)?-1:0;h!==c&&(this.mood[r]=h,h&&this.say(`${Xn[r].name} are ${h>0?"happy":"angry"}: ${Xn[r][h>0?"happy":"angry"].toLowerCase()}.`,h>0?"good":"bad"))}this.morale=n}updateBuildings(){for(let t of[...this.buildings]){let e=re[t.type];if(!t.done){let i=Ut/e.time*(1+Math.min(3,t.hammer||0)*.35);t.progress+=i,t.hp=Math.min(t.max,t.hp+t.max*.7*i),t.progress>=1&&(t.progress=1,t.done=!0,this.ver++,this.emit("built",{b:t}),this.onBuilt(t))}t.hammer=0,t.crew=0,!(t.fire>0&&(t.fire-=Ut,this.damage(t,5*Ut,!0),t.gone))&&t.type==="cannon"&&t.done&&this.fireCannon(t)}}onBuilt(t){t.type==="barracks"&&!this.freeSquads&&(this.freeSquads=!0,this.spawnSquad("musketeer",t),this.spawnSquad("cutlass",t),this.say("Your first two squads report for duty.","good",t)),t.type!=="wall"&&this.emit("sfx",{name:"done"})}damage(t,e,i){if(!(t.gone||t.type==="dock")&&(t.hp-=e,t.hitT=this.time,!(t.hp>0))){if(this.stats.lost++,this.emit("sfx",{name:"crash"}),t.type==="mansion")return this.emit("collapse",{b:t}),this.finish(!1,"The mansion has fallen. Spain is redecorating.");t.type==="goldmine"&&this.minesLost++,t.type!=="wall"&&this.say(`${re[t.type].name} destroyed!`,"bad",t),this.removeBuilding(t,!0)}}get capacity(){return this.count("barracks")*gh}cratePrice(t){return si[t].gold+(this.factions.merchants>=Bi?1:this.factions.merchants<=Hi?-1:0)}batch(t){return t==="rum"?{n:5,gold:5*this.rumPrice}:{n:10,gold:10/si[t].n*this.cratePrice(t)}}sellNow(t){if(this.phase==="siege")return"No buyers during an attack";let e=this.batch(t);return this.res[t]<e.n?"Not enough to sell":(this.res[t]-=e.n,this.res.gold+=e.gold,this.traded+=e.gold,this.emit("float",{x:Ze.x,z:44,text:`+${e.gold} gold`,res:"gold"}),"")}setSelling(t,e){this.selling[t]=e}get rumPrice(){return Zr+(this.factions.merchants>=Bi?2:this.factions.merchants<=Hi?-2:0)}get regulars(){return this.squads.filter(t=>t.type!=="militia").length}addUnit(t,e,i,n,r){let o=He[t],a=o.hp*(e==="e"?this.L.hp:1),l={id:this.nextId++,type:t,side:e,x:i,z:n,px:i,pz:n,y:we(i,n),yaw:0,hp:a,max:a,sq:r,cd:oe(this,0,1.5),mcd:0,tgt:null,think:oe(this,0,.5),jx:oe(this,-.6,.6),jz:oe(this,-.6,.6),act:"",at:!1};return this.units.push(l),l}spawnSquad(t,e,i){let n={id:this.nextId++,type:t,units:[],x:e.x,z:e.z,dest:null,wall:!1,stance:t==="cutlass"?"defend":"hold",fallback:null,morale:100,routed:!1,group:this.squads.length?Math.max(...this.squads.map(a=>a.group))+1:1},r=i?i.length:He[t].size;for(let a=0;a<r;a++){let l=i?i[a]:{x:e.x+oe(this,-3,3),z:e.z+e.d/2+1.5};n.units.push(this.addUnit(t,"p",l.x,l.z,n))}this.squads.push(n);let o=i?{x:8,z:13}:{x:e.x+(t==="cutlass"?4:-4),z:e.z+e.d/2+4};return this.orderMove(n,o.x,o.z),this.emit("squad",{s:n}),n}hire(t){return this.has("barracks")?this.regulars>=this.capacity?this.count("barracks",!1)<Jr?"Barracks full. Build a second one for 3 more squads":"Both barracks are full":this.res.gold<us?"Not enough gold":(this.res.gold-=us,this.spawnSquad(t,this.buildings.filter(e=>e.type==="barracks"&&e.done).at(-1)),this.say(`${He[t].name} hired: 8 men.`,"good"),""):"Build a barracks first"}raiseMilitia(){let t=this.villagers.filter(n=>!n.inside||this.bell).sort((n,r)=>(n.job?1:0)-(r.job?1:0)),e=He.militia.size;if(t.length<e+4)return"Not enough villagers";let i=t.slice(0,e);for(let n of i)n.inside&&(n.x=Ci.x+n.jx*3,n.z=Ci.z),this.villagers.splice(this.villagers.indexOf(n),1);return this.spawnSquad("militia",Ci,i),this.usedMilitia=!0,this.say("Farmers with pitchforks, at your service.","info"),""}disband(t){if(t.type==="militia"){for(let e of[...t.units])this.addVillager(e.x,e.z),this.units.splice(this.units.indexOf(e),1);t.units=[],this.squads.splice(this.squads.indexOf(t),1),t.gone=!0}}buyPowder(){let t=this.powderPrice;return this.res.gold<t?"Not enough gold":(this.res.gold-=t,this.res.powder+=5,"")}buyTimber(){return this.res.gold<Bn.gold?"Not enough gold":(this.res.gold-=Bn.gold,this.res.timber+=Bn.n,"")}get powderPrice(){return this.factions.smugglers>=Bi?12:this.factions.smugglers<=Hi?32:20}orderMove(t,e,i,n=!0){if(t.routed)return!1;let r=se(e,i),o=a=>this.kind[a]===mn&&this.byId(this.occ[a])?.type==="wall";if(t.wall=o(r),!t.wall&&this.cellCost(r,"f")===1/0){let a=-1,l=1e9;for(let c=0;c<Ke;c++)if(this.cellCost(c,"f")===1){let h=Math.hypot(Ee(c)-e,Ae(c)-i);h<l&&(l=h,a=c)}r=a,e=Ee(r),i=Ae(r)}t.dest={x:e,z:i},t.x=e,t.z=i,t.attack=null,t.cell=r,this.slots(t);for(let a of t.units)a.at=!1,a.tgt=null;return!0}slots(t){let{x:e,z:i}=t.dest,n=[];if(t.wall){let r=new Set([t.cell]),o=[t.cell];for(;o.length&&n.length<t.units.length;){let a=o.shift();n.push([Ee(a)-.45,Ae(a)+.1],[Ee(a)+.45,Ae(a)-.1]);for(let l of[a+1,a-1,a+be,a-be])!r.has(l)&&this.kind[l]===mn&&this.byId(this.occ[l])?.type==="wall"&&(r.add(l),o.push(l))}for(let a=0;n.length<t.units.length;a++)n.push([n[a][0],n[a][1]+.4])}else{let r=new Set;for(let o=0;o<14&&n.length<t.units.length;o++)for(let a=-o;a<=o;a++)for(let l=-o;l<=o;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o||n.length>=t.units.length)continue;let c=e+a*1.55,h=i+l*1.55,u=a+","+l;r.has(u)||this.cellCost(se(c,h),"f")!==1||(r.add(u),n.push([c,h]))}for(;n.length<t.units.length;)n.push([e,i])}t.units.forEach((r,o)=>{r.sx=n[o][0],r.sz=n[o][1]})}orderAttack(t,e){t.routed||(this.orderMove(t,e.x,e.z),t.attack=e)}setStance(t,e){t.stance=e}setFallback(t,e,i){t.fallback={x:e,z:i}}fallBack(t){let e=t.fallback||Ci;this.orderMove(t,e.x,e.z),t.falling=!0}updateSquads(){for(let t of[...this.squads]){if(!t.units.length){this.squads.splice(this.squads.indexOf(t),1),t.gone=!0,this.say(`${He[t.type].name} wiped out!`,"bad",{x:t.x,z:t.z});continue}let e=0,i=0;for(let r of t.units)e+=r.x,i+=r.z;if(t.cx=e/t.units.length,t.cz=i/t.units.length,t.ver!==this.ver){t.ver=this.ver;let r=this.kind[t.cell]===mn&&this.byId(this.occ[t.cell])?.type==="wall";(r!==t.wall||!r&&this.cellCost(t.cell,"f")===1/0)&&this.orderMove(t,t.dest.x,t.dest.z)}let n=this.units.some(r=>r.side==="e"&&Math.hypot(r.x-t.cx,r.z-t.cz)<16);if(n?t.morale=Math.min(100,t.morale+Ut*.5):t.morale=Math.min(100,t.morale+Ut*5),!t.routed&&t.morale<22&&(this.orderMove(t,Ci.x,Ci.z),t.routed=!0,this.say(`${He[t.type].name} are running!`,"bad",{x:t.cx,z:t.cz}),this.emit("sfx",{name:"rout"})),t.routed&&t.morale>65&&(t.routed=!1,this.say(`${He[t.type].name} have rallied.`,"good",{x:t.cx,z:t.cz})),t.attack){if(t.attack.hp<=0||t.attack.gone)t.attack=null;else if(this.every("chase"+t.id,.8)){let r=t.attack;this.orderMove(t,r.x,r.z),t.attack=r}}if(!n&&!this.enemiesOnIsland&&this.every("heal"+t.id,1))for(let r of t.units)r.hp=Math.min(r.max,r.hp+(this.factions.faithful>=Bi?3:this.factions.faithful<=Hi?.3:1.2))}}get enemiesOnIsland(){return this.units.some(t=>t.side==="e")}hurt(t,e,i){if(!(t.hp<=0)&&(t.side==="p"&&t.y>we(t.x,t.z)+2.5&&(e*=.5),t.hp-=e,!(t.hp>0)))if(this.units.splice(this.units.indexOf(t),1),this.emit("death",{x:t.x,z:t.z,y:t.y,kind:t.type,yaw:t.yaw}),t.side==="p"){let n=t.sq;n.units.splice(n.units.indexOf(t),1),n.morale-=n.type==="militia"?17:n.type==="cutlass"?9:11,n.type==="militia"?(this.deaths++,this.grief+=5):this.grief+=1}else this.kills++,i?.sq?.morale!=null&&(i.sq.morale=Math.min(100,i.sq.morale+5))}updateUnit(t){let e=He[t.type];t.walk=!1,t.act="",t.cd-=Ut,t.mcd-=Ut,t.think-=Ut;let i=t.side==="e",n=t.sq;if(t.tgt&&(t.tgt.hp<=0||t.tgt.inside)&&(t.tgt=null),t.think<=0){t.think=.4;let h=null,u=1e9,d=i?Math.max(e.range,8.5):e.range?e.range+(t.y>we(t.x,t.z)+2.5?6:0):n.stance==="hold"?3:n.stance==="defend"?11:28;for(let f of this.units){if(f.side===t.side)continue;let g=$t(t,f);g>d||g>=u||g>2&&!e.range&&Math.abs(f.y-t.y)>2.5&&f.y>we(f.x,f.z)+2||!i&&!e.range&&Math.hypot(f.x-n.dest.x,f.z-n.dest.z)>(n.stance==="hold"?6:n.stance==="defend"?14:60)&&g>2.2||(u=g,h=f)}if(i&&!h)for(let f of this.villagers){if(f.inside)continue;let g=$t(t,f);g<7&&g<u&&(u=g,h=f)}t.tgt=h}let r=t.tgt,o=r?$t(t,r):1e9,a=r?Math.abs(r.y-t.y)<2.6:!1;if(r&&o<1.75&&a){if(t.yaw=Math.atan2(r.x-t.x,r.z-t.z),t.act="melee",t.mcd<=0){t.mcd=e.mrate*oe(this,.85,1.15),t.swing=this.time;let h=e.melee*oe(this,.7,1.3);r.sq!==void 0?this.hurt(r,h,t):(r.hp-=h,r.hp<=0&&this.killVillager(r)),this.every("clash",.3)&&this.emit("sfx",{name:"clash",x:t.x,z:t.z})}return}let l=e.range+(!i&&t.y>we(t.x,t.z)+2.5?6:0);if(i){if(this.retreating){let d=t.home,f=this.field("l"+se(d.x,d.z),[se(d.x,d.z)],"e");if($t(t,d)<3)t.hp=0,this.units.splice(this.units.indexOf(t),1);else{let g=this.step(t,f,"e",e.speed*1.35);g&&g.id&&this.strike(t,g,e)}return}if(r&&e.range&&o<l){this.shoot(t,r,o,l);return}if(r&&o<8.5&&a&&this.clearLine(t,r,"f")){this.toward(t,r.x,r.z,e.speed);return}let h=this.goalFor(t);if(this.rectDist(t,h)<1.6){this.strike(t,h,e);return}let u=this.step(t,this.fieldTo(h,"e"),"e",e.speed);if(u&&u.id)this.strike(t,u,e);else if(t.torch===void 0||this.time-t.torch>7){for(let d of this.buildings)if(d.type!=="wall"&&d.type!=="gate"&&d.type!=="mansion"&&d.fire<=0&&this.rectDist(t,d)<3){d.fire=14,t.torch=this.time,this.emit("sfx",{name:"fire",x:d.x,z:d.z});break}}return}let c=Math.hypot(t.sx-t.x,t.sz-t.z);if(c<.6&&(t.at=!0),r&&e.range&&o<l&&(t.at||c<2.5)&&!n.routed){this.shoot(t,r,o,l);return}if(r&&!e.range&&!n.routed&&(t.at||n.attack||n.stance==="chase"||c<12)&&this.clearLine(t,r,n.wall?"w":"f")){this.toward(t,r.x,r.z,e.speed);return}if(c>.15){let h=e.speed*(n.routed?1.25:1)*(c<1.2?.7:1),u=n.wall?"w":"f",d={x:t.sx,z:t.sz};if(c<9&&this.clearLine(t,d,u))this.toward(t,t.sx,t.sz,h);else{let f=this.step(t,this.field("s"+n.cell,[n.cell],u),u,h);(se(t.x,t.z)===n.cell||!t.walk)&&this.toward(t,t.sx,t.sz,h*.5),f==="lost"&&this.time-(n.lostT||-99)>12&&(n.lostT=this.time,this.lostSeen=!0,this.say(`${He[n.type].name} can't get there. Is a wall in the way?`,"bad",{x:t.x,z:t.z}))}}else r&&(t.yaw=Math.atan2(r.x-t.x,r.z-t.z))}goalFor(t){if(t.grp==="north"){let e=null;for(let i of this.buildings)i.type==="goldmine"&&(!e||$t(i,t)<$t(e,t))&&(e=i);if(e)return e}if(t.grp==="west"&&!t.passed){let e=this.buildings.find(i=>i.type==="plantation");if(e)return e;t.passed=!0}return this.buildings[0]}strike(t,e,i){t.act="melee",t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.mcd<=0&&(t.mcd=i.mrate,t.swing=this.time,this.damage(e,i.melee*.5),e.type!=="wall"&&e.type!=="gate"&&e.type!=="mansion"&&e.fire<=0&&(e.fire=14),this.every("clash",.4)&&this.emit("sfx",{name:"hit",x:t.x,z:t.z}))}shoot(t,e,i,n){if(t.yaw=Math.atan2(e.x-t.x,e.z-t.z),t.act="aim",t.cd>0)return;let r=He[t.type];if(t.cd=r.reload*oe(this,.85,1.15),t.shotT=this.time,this.emit("shot",{x:t.x,z:t.z,y:t.y,tx:e.x,tz:e.z,ty:e.y}),this.rnd()<Ct(1-i/n*.5,.3,.95)){let o=r.dmg*oe(this,.8,1.2);e.sq!==void 0?this.hurt(e,o,t):(e.hp-=o,e.hp<=0&&this.killVillager(e))}}separate(){let t=this.units;for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let n=t[e],r=t[i],o=r.x-n.x,a=r.z-n.z;if(Math.abs(o)>.8||Math.abs(a)>.8||n.side==="p"&&n.at&&r.side==="p"&&r.at)continue;let l=Math.hypot(o,a)||.01;if(l>.8)continue;let c=(.8-l)*.25/l;for(let[h,u]of[[n,-1],[r,1]]){let d=h.x+o*c*u,f=h.z+a*c*u,g=h.side==="e"?"f":h.sq?.wall?"w":"f";this.cellCost(se(d,f),g)<=2&&(h.x=d,h.z=f)}}}fireCannon(t){if(t.cd-=Ut,t.cd>0)return;let e=this.boats.filter(u=>$t(u,t)<bi.range).map(u=>[u,3-$t(u,t)/100]),i=this.units.filter(u=>u.side==="e"&&$t(u,t)<bi.range&&$t(u,t)>5).map(u=>[u,2-$t(u,t)/100]),n=this.ships.filter(u=>u.hp>0&&$t(u,t)<bi.range).map(u=>[u,1-$t(u,t)/100]),r=[...e,...i,...n];if(!r.length)return;if(this.res.powder<1){t.cd=2,this.every("nopowder",6)&&this.say("Cannons are out of gunpowder!","bad",t);return}let o=r.reduce((u,d)=>d[1]>u[1]?d:u)[0],a=oe(this,0,3.4),l=this.rnd()*6.28,c=Ct($t(t,o)/30,.5,1.6),h=o.vx!==void 0?c:0;this.res.powder--,t.cd=bi.reload*oe(this,.9,1.1),t.aim=Math.atan2(o.x-t.x,o.z-t.z),this.ball(t.x,t.y+8.6*.85,t.z,o.x+(o.vx||0)*h+Math.cos(l)*a,o.z+(o.vz||0)*h+Math.sin(l)*a,c,"p")}ball(t,e,i,n,r,o,a){this.balls.push({x:t,y:e,z:i,tx:n,tz:r,ty:Math.max(0,we(n,r)),t:0,T:o,side:a}),this.emit("cannon",{x:t,y:e,z:i,tx:n,tz:r})}updateBalls(){for(let t of[...this.balls]){if(t.t+=Ut,t.t<t.T)continue;this.balls.splice(this.balls.indexOf(t),1);let e={x:t.tx,z:t.tz},i=le(t.tx,t.tz)<0;if(this.emit("boom",{x:t.tx,z:t.tz,y:t.ty,wet:i}),t.side==="p"){for(let n of this.ships)n.hp>0&&$t(n,e)<7&&(n.hp-=bi.ship,n.hp<=0&&(this.say(`A Spanish ship is sinking${n.crew>0?" with troops aboard":""}!`,"good",n),this.emit("sfx",{name:"crash"}),n.sink=0,n.crew=0));for(let n of[...this.boats])$t(n,e)<bi.splash+.6&&(this.boats.splice(this.boats.indexOf(n),1),this.kills+=n.crew.length,this.emit("sunk",{x:n.x,z:n.z}));for(let n of[...this.units])if(n.side==="e"){let r=$t(n,e);r<bi.splash&&this.hurt(n,bi.dmg*(1-r/bi.splash*.5),null)}}else{for(let n of[...this.buildings])this.rectDist(e,n)<1.6&&this.damage(n,Wn.dmg*(n.type==="mansion"?.5:1));for(let n of[...this.units])n.side==="p"&&$t(n,e)<2.4&&this.hurt(n,26,null);for(let n of[...this.villagers])!n.inside&&$t(n,e)<2.2&&(n.hp-=26,n.hp<=0&&this.killVillager(n))}}}sendOff(t){let e=qn[t.grp]?.away||[0,110];t.state="leave",t.tx=t.x+e[0],t.tz=t.z+e[1]}hidden(t){return t.grp&&t.grp!=="dock"&&!this.westSpotted}spawnShip(t,e,i,n,r,o,a){this.ships.push({id:this.nextId++,x:t,z:e,px:t,pz:e,tx:i,tz:n,hp:Wn.hp*this.L.hull,max:Wn.hp*this.L.hull,crew:r,landings:o,grp:a,state:"sail",t:0,cd:2+this.rnd()*3,launch:0,yaw:Math.atan2(i-t,n-e),vx:0,vz:0}),this.enemyTotal+=r}updateShips(){for(let t of[...this.ships]){if(t.px=t.x,t.pz=t.z,t.vx=t.vz=0,t.hp<=0){t.sink+=Ut,t.sink>9&&this.ships.splice(this.ships.indexOf(t),1);continue}if(t.state==="sail"||t.state==="leave"){let e=Math.hypot(t.tx-t.x,t.tz-t.z),i=Math.min(5.2,1+e*.25);if(e<.6){if(t.state==="leave"){this.ships.splice(this.ships.indexOf(t),1);continue}t.state="bombard",t.t=0}else t.vx=(t.tx-t.x)/e*i,t.vz=(t.tz-t.z)/e*i,t.x+=t.vx*Ut,t.z+=t.vz*Ut,t.yaw=Math.atan2(t.vx,t.vz)}else{if(t.t+=Ut,t.cd-=Ut,t.cd<=0){t.cd=Wn.reload*oe(this,.8,1.3);let e=null,i=-1e9;for(let n of this.buildings){let r=$t(n,t);if(r>Wn.range)continue;let o=-r+this.rnd()*30+(n.type==="cannon"?14:n.type==="wall"?-6:0);o>i&&(i=o,e=n)}e&&(this.ball(t.x,3,t.z,e.x+oe(this,-4.5,4.5),e.z+oe(this,-4.5,4.5),Ct($t(t,e)/28,.8,2),"e"),this.firstShot||(this.firstShot=!0,this.sighted||this.say("CANNON FIRE! Nobody saw them coming.","bad",e),this.emit("music",{name:"battle"})))}if(t.t>(t.grp!=="dock"?6:Wn.bombard)&&t.crew>0&&(t.launch-=Ut,t.launch<=0)){t.launch=5;let e=Math.min(5,t.crew),i=t.landings[(t.lc=(t.lc||0)+1)%t.landings.length];t.crew-=e;let n=[];for(let r=0;r<e;r++)n.push(r%5<2?"marine":"sailor");this.boats.push({id:this.nextId++,x:t.x,z:t.z,px:t.x,pz:t.z,l:i,crew:n,grp:t.grp,yaw:0,vx:0,vz:0}),this.emit("sfx",{name:"boats"})}this.retreating&&this.sendOff(t)}}for(let t of[...this.boats]){t.px=t.x,t.pz=t.z;let e=$t(t,t.l),i=5;if(t.vx=(t.l.x-t.x)/e*i,t.vz=(t.l.z-t.z)/e*i,t.yaw=Math.atan2(t.vx,t.vz),e<1.6){this.boats.splice(this.boats.indexOf(t),1),this.emit("landed",{x:t.x,z:t.z,yaw:t.yaw});for(let n of t.crew){let r=this.addUnit(n,"e",t.l.x+oe(this,-1,1),t.l.z+oe(this,-1,1));r.sq=null,r.grp=t.grp,r.home=t.l}t.grp==="dock"&&!this.dockLanded&&(this.dockLanded=!0,this.say("They are landing at the harbor!","bad",t.l),this.emit("sfx",{name:"horn"}));continue}t.x+=t.vx*Ut,t.z+=t.vz*Ut}}setPolicy(t){this.policy=t}choose(t){if(this.phase!=="offer")return;let e=rr[t];this.choice=t,this.res.gold+=e.gold,this.res.cannons+=e.cannons,this.infamy=e.infamy;let i=this.factions,n={raid:{smugglers:25,faithful:-20,merchants:-10},tax:{merchants:-4,faithful:-4},pass:{smugglers:-25,faithful:20,merchants:8}}[t];for(let r in n)i[r]=Ct(i[r]+n[r],0,100);this.phase="prep",this.timer=Na,this.emit("choice",{id:t}),this.emit("music",{name:"tense"})}startNow(){this.phase==="prep"&&(this.timer=Math.min(this.timer,3))}get wave(){let t=this.L.crew*this.grow,e=this.moreShips+(this.grow>=ds.ship?1:0),i=rr[this.choice],n=this.mission===2?Gn[this.raid]:{ships:i.ships,crew:i.crew,flank:1,flankCrew:i.west,flankAt:78};return{...n,ships:n.ships&&n.ships+e,crew:Math.round(n.crew*t),flank:n.flank>1?n.flank+this.moreShips:n.flank,flankCrew:Math.round(n.flankCrew*t)}}get patience(){return this.mission===2&&this.L.wait?Math.max(0,this.L.wait+(this.raid?0:120)-this.townT):null}get night(){return this.mission===2&&!!this.wave?.night&&(this.phase==="prep"||this.phase==="siege")}westTower(){return this.buildings.some(t=>t.type==="watchtower"&&t.done&&$t(t,qn[this.side].at)<38)}spotWest(t){this.westSpotted||(this.westSpotted=!0,this.westEarly=t,this.emit("west",{early:t,side:this.side,x:qn[this.side].at.x,z:qn[this.side].at.z}),this.emit("sfx",{name:"horn"}))}updateMission(){if(this.phase==="town"&&this.mission===2)this.townT+=Ut,(this.mined>=this.wave.at&&this.has("goldmine")||this.patience===0)&&(this.phase="prep",this.timer=Na,this.infamy=this.wave.infamy,this.sighted=this.westSpotted=this.westSpawned=this.dockLanded=this.firstShot=!1,this.emit("warn",{raid:this.raid}),this.emit("music",{name:"tense"}));else if(this.phase==="town")this.stage===1&&this.has("fishing")&&this.has("lumber")&&this.has("shack",5)&&(this.stage=2,this.emit("stage",{n:2})),this.stage===2&&this.has("plantation")&&this.has("distillery")&&this.has("tavern")&&this.policy&&this.rumMade>=Hn&&(this.stage=3,this.emit("stage",{n:3})),this.stage===3&&(this.stageT=this.has("barracks")?this.stageT+Ut:0,this.stageT>(this.squads.some(t=>t.placed)?10:45)&&(this.phase="offer",this.emit("offer")));else if(this.phase==="prep"){if(this.timer-=Ut,this.timer<xh&&!this.sighted&&this.has("watchtower")){this.sighted=!0;let t=this.wave.ships;this.emit("sighted",{n:t}),this.emit("sfx",{name:"horn"})}this.timer<=0&&this.beginSiege()}else if(this.phase==="siege"){this.siegeT+=Ut;let t=this.wave;if(!this.sighted&&this.has("watchtower")&&(this.sighted=!0,this.emit("sighted",{n:t.ships})),!this.westSpawned&&this.siegeT>t.flankAt){this.westSpawned=!0;let n=qn[this.side];for(let r=0;r<t.flank;r++)this.spawnShip(...n.from(r),t.flankCrew,n.lands,this.side)}this.westSpawned&&!this.westSpotted&&(this.westTower()?this.spotWest(!0):this.units.some(n=>n.grp===this.side&&(this.buildings.some(r=>r.fire>0&&$t(r,n)<14)||this.units.some(r=>r.side==="p"&&$t(r,n)<18)||(this.side==="west"?n.x>-24:n.z>-30)))&&this.spotWest(!1));let e=this.units.filter(n=>n.side==="e").length,i=this.boats.length+this.ships.filter(n=>n.crew>0).length;!this.retreating&&this.westSpawned&&!i&&(e<=Math.max(1,Math.floor(this.enemyTotal*.13))||this.siegeT>540)&&(this.retreating=!0,this.say("They are running for the boats!","good"),this.emit("sfx",{name:"cheer"})),this.retreating&&!e&&this.mission===2&&(this.raid<Gn.length-1||this.mined<Vn)?this.repelled():this.retreating&&!e&&(this.bell=!1,this.finish(!0,"Spain retreats. You had it under control the whole time, obviously."))}this.morale<=1&&!this.over&&this.finish(!1,"The villagers put you back in the rowboat. They kept the hat.")}repelled(){this.bell=this.retreating=!1,this.phase="town",this.townT=0;let t=this.raid===Gn.length-1;t||this.raid++,this.stage=this.raid+1;for(let e of this.ships)e.hp>0&&this.sendOff(e);this.emit("repelled",{raid:this.raid,again:t}),this.emit("music",{name:"calm"})}beginSiege(){let t=this.wave;this.phase="siege",this.siegeT=0,this.enemyTotal=0,this.emit("siege"),this.sighted&&(this.bell=!0,this.emit("sfx",{name:"bell"})),(t.ships?t.ships===1?[3]:t.ships===2?[-12,18]:t.ships===3?[-19,3,25]:[-30,-9,12,33]:[]).forEach((i,n)=>this.spawnShip(i*1.6,175+n*7,i,69+n%2*3,t.crew,_d.slice(n%2,n%2+3),"dock"))}toggleBell(){this.bell=!this.bell,this.emit("sfx",{name:this.bell?"bell":"done"})}finish(t,e){this.over||(this.over=!0,this.phase=t?"won":"lost",this.result={won:t,text:e,medals:{bloodless:t&&this.deaths===0,volunteers:t&&!this.usedMilitia,greedy:t&&this.choice==="raid",vault:t&&this.mission===2&&!this.minesLost}},this.emit("over",this.result))}objectives(){let t=(e,i,n)=>({text:n,done:this.has(e,i),n:Math.min(i,this.count(e)),of:i});if(this.mission===2&&this.phase==="town"){let e={text:`Dig up ${Vn} gold`,done:this.mined>=Vn,n:Math.min(Vn,this.mined),of:Vn},i=this.patience,n=i===null?[]:[{text:`Spain comes in ${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}, or sooner`,done:!1}];return this.raid===0?{title:"Strike gold",list:[t("goldmine",1,"Open a gold mine"),{text:"Get the first gold to the dock",done:this.mined>=Gn[0].at,n:Math.min(Gn[0].at,this.mined),of:Gn[0].at},...n]}:{title:"Fill the vault",list:[e,{text:"Guard the mine and the harbor",done:!1},...n]}}return this.mission===2&&this.phase==="prep"?{title:this.raid===0?"Night raid":this.raid===1?"They want the gold":"The treasure fleet",list:[{text:`North beach: ${this.wave.flank} ship${this.wave.flank>1?"s":""}`,done:!1},...this.wave.ships?[{text:`Harbor: ${this.wave.ships} ship${this.wave.ships>1?"s":""}`,done:!1}]:[],{text:"A squad near the mine",done:this.squads.some(e=>e.dest&&e.dest.z<-18)}]}:this.phase==="town"&&this.stage===1?{title:"Get them fed",list:[t("fishing",1,"Build a fishing hut"),t("lumber",1,"Build a lumber camp"),t("shack",5,"Have five shacks")]}:this.phase==="town"&&this.stage===3?{title:"Get them armed",list:[t("barracks",1,"Build a barracks"),{text:"Tell your soldiers where to stand",done:this.squads.some(e=>e.placed)}]}:this.phase==="town"?{title:"Get them drunk",list:[t("plantation",1,"Build a sugar plantation"),t("distillery",1,"Build a distillery"),t("tavern",1,"Build a tavern"),{text:`Make ${Hn} rum`,done:this.rumMade>=Hn,n:Math.min(Hn,this.rumMade),of:Hn},{text:"Decide: sell it or pour it",done:!!this.policy}]}:this.phase==="offer"?{title:"A visitor",list:[{text:"Answer the Smuggler Queen",done:!1}]}:this.phase==="prep"?{title:"Spain is coming",list:[{text:"Station every squad",done:this.squads.length>0&&this.squads.every(e=>e.placed)},t("cannon",1,"Build a cannon tower"),t("watchtower",1,"Build a watchtower"),{text:"Set a fallback point",done:this.squads.some(e=>e.fallback)}]}:this.phase==="siege"?{title:"Hold the island",list:[{text:"Keep the mansion standing",done:!1},{text:this.retreating?"See them off":"Break the landing",done:!1}]}:{title:"Mission complete",list:[]}}tick(){if(this.over){this.time+=Ut,this.balls.length=0;return}if(this.phase!=="offer"){this.time+=Ut,this.lostWarn&&this.time-this.lostWarn>40&&(this.lostWarn=0);for(let t of this.villagers)t.px=t.x,t.pz=t.z;for(let t of this.units)t.px=t.x,t.pz=t.z;for(let t of[...this.villagers])this.updateVillager(t),t.y=we(t.x,t.z);this.updateTown(),this.updateBuildings(),this.updateSquads();for(let t of[...this.units])if(t.hp>0){this.updateUnit(t);let e=t.side==="p"?this.topY(t.x,t.z):we(t.x,t.z);t.y+=Ct(e-t.y,-.9,.7)}this.separate(),this.updateShips(),this.updateBalls(),this.updateMission()}}drain(){let t=this.events;return this.events=[],t}};function oe(s,t,e){return t+s.rnd()*(e-t)}var Md=0,Mh=1,bd=2;var aa=1,la=2,on=3,Rn=0,We=1,ai=2,Ie=0,En=1,ks=2,bh=3,wh=4,Dc=5,Si=100,wd=101,Sd=102,Ed=103,Td=104,Xs=200,Ad=201,Rd=202,Cd=203,gl=204,xl=205,ca=206,Pd=207,ha=208,Id=209,Dd=210,Ld=211,Ud=212,Nd=213,kd=214,vl=0,yl=1,_l=2,zs=3,Ml=4,bl=5,wl=6,Sl=7,Lc=0,zd=1,Fd=2,Tn=0,Uc=1,Nc=2,kc=3,Nr=4,Od=5,zc=6,Fc=7;var Iu=300,Fs=301,Os=302,El=303,Tl=304,ua=306,Li=1e3,es=1001,Al=1002,Xe=1003,Bd=1004;var to=1005;var pi=1006,ka=1007;var cn=1008;var Ui=1009,Du=1010,Lu=1011,Mr=1012,Oc=1013,is=1014,Wi=1015,ze=1016,Bc=1017,Hc=1018,Cn=1020,Uu=35902,Nu=1021,ku=1022,mi=1023,zu=1024,Fu=1025,Ls=1026,Pn=1027,qs=1028,Vc=1029,Ou=1030,Gc=1031;var Wc=1033,Co=33776,Po=33777,Io=33778,Do=33779,Rl=35840,Cl=35841,Pl=35842,Il=35843,Dl=36196,Ll=37492,Ul=37496,Nl=37808,kl=37809,zl=37810,Fl=37811,Ol=37812,Bl=37813,Hl=37814,Vl=37815,Gl=37816,Wl=37817,Xl=37818,ql=37819,$l=37820,Yl=37821,Lo=36492,Zl=36494,Kl=36495,Bu=36283,Jl=36284,jl=36285,Ql=36286;var Uo=2300,tc=2301,za=2302,Sh=2400,Eh=2401,Th=2402;var Hd=3200,Vd=3201;var da=0,Gd=1,wn="",oi="srgb",$s="srgb-linear",fa="linear",te="srgb";var fs=7680;var Ah=519,Wd=512,Xd=513,qd=514,Hu=515,$d=516,Yd=517,Zd=518,Kd=519,ec=35044;var Rh="300 es",hn=2e3,No=2001,In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fa=Math.PI/180,ic=180/Math.PI;function An(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function Qe(s,t,e){return Math.max(t,Math.min(e,s))}function Jd(s,t){return(s%t+t)%t}function Oa(s,t,e){return(1-e)*s+e*t}function Gi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ft=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class s{constructor(t,e,i,n,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=n[0],m=n[3],p=n[6],S=n[1],M=n[4],v=n[7],I=n[2],T=n[5],A=n[8];return r[0]=o*x+a*S+l*I,r[3]=o*m+a*M+l*T,r[6]=o*p+a*v+l*A,r[1]=c*x+h*S+u*I,r[4]=c*m+h*M+u*T,r[7]=c*p+h*v+u*A,r[2]=d*x+f*S+g*I,r[5]=d*m+f*M+g*T,r[8]=d*p+f*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new zt;function Vu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ko(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jd(){let s=ko("canvas");return s.style.display="block",s}var Ch={};function vr(s){s in Ch||(Ch[s]=!0,console.warn(s))}function Qd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function tf(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ef(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qt={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(s.r=un(s.r),s.g=un(s.g),s.b=un(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wn?fa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Us(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ph=[.64,.33,.3,.6,.15,.06],Ih=[.2126,.7152,.0722],Dh=[.3127,.329],Lh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[$s]:{primaries:Ph,whitePoint:Dh,transfer:fa,toXYZ:Lh,fromXYZ:Uh,luminanceCoefficients:Ih,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:Ph,whitePoint:Dh,transfer:te,toXYZ:Lh,fromXYZ:Uh,luminanceCoefficients:Ih,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}});var ps,nc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=ko("canvas")),ps.width=t.width,ps.height=t.height;let i=ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ko("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=un(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(un(e[i]/255)*255):e[i]=un(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nf=0,zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ha(n[o].image)):r.push(Ha(n[o]))}else r=Ha(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ha(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sf=0,li=class s extends In{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=es,n=es,r=pi,o=cn,a=mi,l=Ui,c=s.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=An(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Iu;li.DEFAULT_ANISOTROPY=1;var he=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,I=(p+1)/2,T=(h+d)/4,A=(u+x)/4,C=(g+m)/4;return M>v&&M>I?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=T/i,r=A/i):v>I?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=T/n,r=C/n):I<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(I),i=A/r,n=C/r),this.set(i,n,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends In{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new li(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends sc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fo=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),T=Math.atan2(I,p*S);m=Math.sin(m*T)/I,a=Math.sin(a*T)/I}let v=a*S;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new P,Nh=new xi,Ni=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),io.subVectors(this.max,ar),ms.subVectors(t.a,ar),gs.subVectors(t.b,ar),xs.subVectors(t.c,ar),xn.subVectors(gs,ms),vn.subVectors(xs,gs),$n.subVectors(ms,xs);let e=[0,-xn.z,xn.y,0,-vn.z,vn.y,0,-$n.z,$n.y,xn.z,0,-xn.x,vn.z,0,-vn.x,$n.z,0,-$n.x,-xn.y,xn.x,0,-vn.y,vn.x,0,-$n.y,$n.x,0];return!Ga(e,ms,gs,xs,io)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,ms,gs,xs,io))?!1:(no.crossVectors(xn,vn),e=[no.x,no.y,no.z],Ga(e,ms,gs,xs,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},tn=[new P,new P,new P,new P,new P,new P,new P,new P],Pi=new P,eo=new Ni,ms=new P,gs=new P,xs=new P,xn=new P,vn=new P,$n=new P,ar=new P,io=new P,no=new P,Yn=new P;function Ga(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Yn.fromArray(s,r);let a=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var rf=new Ni,lr=new P,Wa=new P,Dn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(lr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Wa)),this.expandByPoint(lr.copy(t.center).sub(Wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},en=new P,Xa=new P,so=new P,yn=new P,qa=new P,ro=new P,$a=new P,br=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,en)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=en.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(en.copy(this.origin).addScaledVector(this.direction,e),en.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Xa.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),yn.copy(this.origin).sub(Xa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(so),a=yn.dot(this.direction),l=-yn.dot(so),c=yn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Xa).addScaledVector(so,d),f}intersectSphere(t,e){en.subVectors(t.center,this.origin);let i=en.dot(this.direction),n=en.dot(en)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,en)!==null}intersectTriangle(t,e,i,n,r){qa.subVectors(e,t),ro.subVectors(i,t),$a.crossVectors(qa,ro);let o=this.direction.dot($a),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yn.subVectors(this.origin,t);let l=a*this.direction.dot(ro.crossVectors(yn,ro));if(l<0)return null;let c=a*this.direction.dot(qa.cross(yn));if(c<0||l+c>o)return null;let h=-a*yn.dot($a);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class s{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(of,t,af)}lookAt(t,e,i){let n=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),_n.crossVectors(i,di),_n.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),_n.crossVectors(i,di)),_n.normalize(),oo.crossVectors(di,_n),n[0]=_n.x,n[4]=oo.x,n[8]=di.x,n[1]=_n.y,n[5]=oo.y,n[9]=di.y,n[2]=_n.z,n[6]=oo.z,n[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],S=i[3],M=i[7],v=i[11],I=i[15],T=n[0],A=n[4],C=n[8],b=n[12],y=n[1],R=n[5],k=n[9],F=n[13],G=n[2],Z=n[6],W=n[10],j=n[14],V=n[3],Q=n[7],ot=n[11],gt=n[15];return r[0]=o*T+a*y+l*G+c*V,r[4]=o*A+a*R+l*Z+c*Q,r[8]=o*C+a*k+l*W+c*ot,r[12]=o*b+a*F+l*j+c*gt,r[1]=h*T+u*y+d*G+f*V,r[5]=h*A+u*R+d*Z+f*Q,r[9]=h*C+u*k+d*W+f*ot,r[13]=h*b+u*F+d*j+f*gt,r[2]=g*T+x*y+m*G+p*V,r[6]=g*A+x*R+m*Z+p*Q,r[10]=g*C+x*k+m*W+p*ot,r[14]=g*b+x*F+m*j+p*gt,r[3]=S*T+M*y+v*G+I*V,r[7]=S*A+M*R+v*Z+I*Q,r[11]=S*C+M*k+v*W+I*ot,r[15]=S*b+M*F+v*j+I*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-n*c*u-r*a*d+i*c*d+n*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-n*o*f+n*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,I=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,T=e*S+i*M+n*v+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=S*A,t[1]=(x*d*r-u*m*r-x*n*f+i*m*f+u*n*p-i*d*p)*A,t[2]=(a*m*r-x*l*r+x*n*c-i*m*c-a*n*p+i*l*p)*A,t[3]=(u*l*r-a*d*r-u*n*c+i*d*c+a*n*f-i*l*f)*A,t[4]=M*A,t[5]=(h*m*r-g*d*r+g*n*f-e*m*f-h*n*p+e*d*p)*A,t[6]=(g*l*r-o*m*r-g*n*c+e*m*c+o*n*p-e*l*p)*A,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*f+e*l*f)*A,t[8]=v*A,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*A,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*A,t[12]=I*A,t[13]=(h*x*n-g*u*n+g*i*d-e*x*d-h*i*m+e*u*m)*A,t[14]=(g*a*n-o*x*n-g*i*l+e*x*l+o*i*m-e*a*m)*A,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,M=l*h,v=l*u,I=i.x,T=i.y,A=i.z;return n[0]=(1-(x+p))*I,n[1]=(f+v)*I,n[2]=(g-M)*I,n[3]=0,n[4]=(f-v)*T,n[5]=(1-(d+p))*T,n[6]=(m+S)*T,n[7]=0,n[8]=(g+M)*A,n[9]=(m-S)*A,n[10]=(1-(d+x))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=vs.set(n[0],n[1],n[2]).length(),o=vs.set(n[4],n[5],n[6]).length(),a=vs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Ii.copy(this);let c=1/r,h=1/o,u=1/a;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,e.setFromRotationMatrix(Ii),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=hn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),f,g;if(a===hn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===No)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=hn){let l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-r),d=(e+t)*c,f=(i+n)*h,g,x;if(a===hn)g=(o+r)*u,x=-2*u;else if(a===No)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},vs=new P,Ii=new Gt,of=new P(0,0,0),af=new P(1,1,1),_n=new P,oo=new P,di=new P,kh=new Gt,zh=new xi,qe=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lf=0,Fh=new P,ys=new xi,nn=new Gt,ao=new P,cr=new P,cf=new P,hf=new xi,Oh=new P(1,0,0),Bh=new P(0,1,0),Hh=new P(0,0,1),Vh={type:"added"},uf={type:"removed"},_s={type:"childadded",child:null},Ya={type:"childremoved",child:null},_e=class s extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new qe,i=new xi,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Gt},normalMatrix:{value:new zt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(Bh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(Bh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ao.copy(t):ao.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(cr,ao,this.up):nn.lookAt(ao,cr,this.up),this.quaternion.setFromRotationMatrix(nn),n&&(nn.extractRotation(n.matrixWorld),ys.setFromRotationMatrix(nn),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vh),_s.child=t,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};_e.DEFAULT_UP=new P(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=new P,sn=new P,Za=new P,rn=new P,Ms=new P,bs=new P,Gh=new P,Ka=new P,Ja=new P,ja=new P,Qa=new he,tl=new he,el=new he,Sn=class s{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Di.subVectors(t,e),n.cross(Di);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Di.subVectors(n,e),sn.subVectors(i,e),Za.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(sn),l=Di.dot(Za),c=sn.dot(sn),h=sn.dot(Za),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rn.x),l.addScaledVector(o,rn.y),l.addScaledVector(a,rn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Qa.setScalar(0),tl.setScalar(0),el.setScalar(0),Qa.fromBufferAttribute(t,e),tl.fromBufferAttribute(t,i),el.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Qa,r.x),o.addScaledVector(tl,r.y),o.addScaledVector(el,r.z),o}static isFrontFacing(t,e,i,n){return Di.subVectors(i,e),sn.subVectors(t,e),Di.cross(sn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),Di.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;Ms.subVectors(n,i),bs.subVectors(r,i),Ka.subVectors(t,i);let l=Ms.dot(Ka),c=bs.dot(Ka);if(l<=0&&c<=0)return e.copy(i);Ja.subVectors(t,n);let h=Ms.dot(Ja),u=bs.dot(Ja);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Ms,o);ja.subVectors(t,r);let f=Ms.dot(ja),g=bs.dot(ja);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(bs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Gh.subVectors(r,n),a=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(Gh,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Ms,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},lo={h:0,s:0,l:0};function il(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var mt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=qt.workingColorSpace){if(t=Jd(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=il(o,r,t+1/3),this.g=il(o,r,t),this.b=il(o,r,t-1/3)}return qt.toWorkingColorSpace(this,n),this}setStyle(t,e=oi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let i=Gu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return qt.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Qe(Ge.r*255,0,255))*65536+Math.round(Qe(Ge.g*255,0,255))*256+Math.round(Qe(Ge.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(Ge.copy(this),e);let i=Ge.r,n=Ge.g,r=Ge.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=oi){qt.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,n=Ge.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Mn),this.setHSL(Mn.h+t,Mn.s+e,Mn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mn),t.getHSL(lo);let i=Oa(Mn.h,lo.h,e),n=Oa(Mn.s,lo.s,e),r=Oa(Mn.l,lo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new mt;mt.NAMES=Gu;var df=0,ki=class extends In{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=An(),this.name="",this.blending=En,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=xl,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==En&&(i.blending=this.blending),this.side!==Rn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gl&&(i.blendSrc=this.blendSrc),this.blendDst!==xl&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ln=ff();function ff(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:o,offsetTable:a}}function pf(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Qe(s,-65504,65504),ln.floatView[0]=s;let t=ln.uint32View[0],e=t>>23&511;return ln.baseTable[e]+((t&8388607)>>ln.shiftTable[e])}function mf(s){let t=s>>10;return ln.uint32View[0]=ln.mantissaTable[ln.offsetTable[t]+(s&1023)]+ln.exponentTable[t],ln.floatView[0]}var Wu={toHalfFloat:pf,fromHalfFloat:mf},Re=new P,co=new ft,Te=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ec,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}};var Oo=class extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Bo=class extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}},gf=0,wi=new Gt,nl=new _e,ws=new P,fi=new Ni,hr=new Ni,Ue=new P,fe=class s extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?Bo:Oo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(fi.min,hr.min),fi.expandByPoint(Ue),Ue.addVectors(fi.max,hr.max),fi.expandByPoint(Ue)):(fi.expandByPoint(hr.min),fi.expandByPoint(hr.max))}fi.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ue.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),Ue.add(ws)),n=Math.max(n,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new P,l[C]=new P;let c=new P,h=new P,u=new P,d=new ft,f=new ft,g=new ft,x=new P,m=new P;function p(C,b,y){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(x),a[b].add(x),a[y].add(x),l[C].add(m),l[b].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,b=S.length;C<b;++C){let y=S[C],R=y.start,k=y.count;for(let F=R,G=R+k;F<G;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new P,v=new P,I=new P,T=new P;function A(C){I.fromBufferAttribute(n,C),T.copy(I);let b=a[C];M.copy(b),M.sub(I.multiplyScalar(I.dot(b))).normalize(),v.crossVectors(T,b);let R=v.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,b=S.length;C<b;++C){let y=S[C],R=y.start,k=y.count;for(let F=R,G=R+k;F<G;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Te(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wh=new Gt,Zn=new br,ho=new Dn,Xh=new P,uo=new P,fo=new P,po=new P,sl=new P,mo=new P,qh=new P,go=new P,ae=class extends _e{constructor(t=new fe,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(sl.fromBufferAttribute(u,t),o?mo.addScaledVector(sl,h):mo.addScaledVector(sl.sub(e),h))}e.add(mo)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),Zn.copy(t.ray).recast(t.near),!(ho.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(ho,Xh)===null||Zn.origin.distanceToSquared(Xh)>(t.far-t.near)**2))&&(Wh.copy(r).invert(),Zn.copy(t.ray).applyMatrix4(Wh),!(i.boundingBox!==null&&Zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,I=M;v<I;v+=3){let T=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);n=xo(this,p,t,i,c,h,u,T,A,C),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);n=xo(this,o,t,i,c,h,u,S,M,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,I=M;v<I;v+=3){let T=v,A=v+1,C=v+2;n=xo(this,p,t,i,c,h,u,T,A,C),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=m,M=m+1,v=m+2;n=xo(this,o,t,i,c,h,u,S,M,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function xf(s,t,e,i,n,r,o,a){let l;if(t.side===We?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Rn,a),l===null)return null;go.copy(a),go.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:s}}function xo(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,uo),s.getVertexPosition(l,fo),s.getVertexPosition(c,po);let h=xf(s,t,e,i,uo,fo,po,qh);if(h){let u=new P;Sn.getBarycoord(qh,uo,fo,po,u),n&&(h.uv=Sn.getInterpolatedAttribute(n,a,l,c,u,new ft)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,a,l,c,u,new ft)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Sn.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}var vi=class s extends fe{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(x,m,p,S,M,v,I,T,A,C,b){let y=v/A,R=I/C,k=v/2,F=I/2,G=T/2,Z=A+1,W=C+1,j=0,V=0,Q=new P;for(let ot=0;ot<W;ot++){let gt=ot*R-F;for(let Dt=0;Dt<Z;Dt++){let Yt=Dt*y-k;Q[x]=Yt*S,Q[m]=gt*M,Q[p]=G,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Dt/A),u.push(1-ot/C),j+=1}}for(let ot=0;ot<C;ot++)for(let gt=0;gt<A;gt++){let Dt=d+gt+Z*ot,Yt=d+gt+Z*(ot+1),X=d+(gt+1)+Z*(ot+1),tt=d+(gt+1)+Z*ot;l.push(Dt,Yt,tt),l.push(Yt,X,tt),V+=6}a.addGroup(f,V,b),f+=V,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let i=Bs(s[e]);for(let n in i)t[n]=i[n]}return t}function vf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Xu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var ci={clone:Bs,merge:je},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ho=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bn=new P,$h=new ft,Yh=new ft,Ne=class extends Ho{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Yh),e.subVectors(Yh,$h)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,Es=1,oc=class extends _e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ne(Ss,Es,t,e);n.layers=this.layers,this.add(n);let r=new Ne(Ss,Es,t,e);r.layers=this.layers,this.add(r);let o=new Ne(Ss,Es,t,e);o.layers=this.layers,this.add(o);let a=new Ne(Ss,Es,t,e);a.layers=this.layers,this.add(a);let l=new Ne(Ss,Es,t,e);l.layers=this.layers,this.add(l);let c=new Ne(Ss,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Vo=class extends li{constructor(t,e,i,n,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ac=class extends Ce{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Vo(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new vi(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:Ie});r.uniforms.tEquirect.value=e;let o=new ae(n,r),a=e.minFilter;return e.minFilter===cn&&(e.minFilter=pi),new oc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},rl=new P,Mf=new P,bf=new zt,an=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=rl.subVectors(i,e).cross(Mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(rl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bf.getNormalMatrix(t),n=this.coplanarPoint(rl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new Dn,vo=new P,Sr=class{constructor(t=new an,e=new an,i=new an,n=new an,r=new an,o=new an){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hn){let i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],x=n[10],m=n[11],p=n[12],S=n[13],M=n[14],v=n[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+o,d+h,m+g,v+S).normalize(),i[3].setComponents(l-o,d-h,m-g,v-S).normalize(),i[4].setComponents(l-a,d-u,m-x,v-M).normalize(),e===hn)i[5].setComponents(l+a,d+u,m+x,v+M).normalize();else if(e===No)i[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(vo.x=n.normal.x>0?t.max.x:t.min.x,vo.y=n.normal.y>0?t.max.y:t.min.y,vo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qu(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wf(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var yi=class s extends fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let M=S+c*p,v=S+c*(p+1),I=S+1+c*(p+1),T=S+1+c*p;f.push(M,v,T),f.push(v,I,T)}this.setIndex(f),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,Yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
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
#endif`,bp=`struct PhysicalMaterial {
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
}`,wp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Km=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,tg=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Sf,alphahash_pars_fragment:Ef,alphamap_fragment:Tf,alphamap_pars_fragment:Af,alphatest_fragment:Rf,alphatest_pars_fragment:Cf,aomap_fragment:Pf,aomap_pars_fragment:If,batching_pars_vertex:Df,batching_vertex:Lf,begin_vertex:Uf,beginnormal_vertex:Nf,bsdfs:kf,iridescence_fragment:zf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Vf,color_fragment:Gf,color_pars_fragment:Wf,color_pars_vertex:Xf,color_vertex:qf,common:$f,cube_uv_reflection_fragment:Yf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:Kf,displacementmap_vertex:Jf,emissivemap_fragment:jf,emissivemap_pars_fragment:Qf,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:ip,envmap_common_pars_fragment:np,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:op,fog_vertex:ap,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:up,lightmap_pars_fragment:dp,lights_lambert_fragment:fp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:yp,lights_phong_pars_fragment:_p,lights_physical_fragment:Mp,lights_physical_pars_fragment:bp,lights_fragment_begin:wp,lights_fragment_maps:Sp,lights_fragment_end:Ep,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Cp,map_fragment:Pp,map_pars_fragment:Ip,map_particle_fragment:Dp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Np,morphinstance_vertex:kp,morphcolor_vertex:zp,morphnormal_vertex:Fp,morphtarget_pars_vertex:Op,morphtarget_vertex:Bp,normal_fragment_begin:Hp,normal_fragment_maps:Vp,normal_pars_fragment:Gp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:Kp,opaque_fragment:Jp,packing:jp,premultiplied_alpha_fragment:Qp,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:im,roughnessmap_fragment:nm,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:am,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:xm,transmission_pars_fragment:vm,uv_pars_fragment:ym,uv_pars_vertex:_m,uv_vertex:Mm,worldpos_vertex:bm,background_vert:wm,background_frag:Sm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distanceRGBA_vert:Im,distanceRGBA_frag:Dm,equirect_vert:Lm,equirect_frag:Um,linedashed_vert:Nm,linedashed_frag:km,meshbasic_vert:zm,meshbasic_frag:Fm,meshlambert_vert:Om,meshlambert_frag:Bm,meshmatcap_vert:Hm,meshmatcap_frag:Vm,meshnormal_vert:Gm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:$m,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:Km,points_vert:Jm,points_frag:jm,shadow_vert:Qm,shadow_frag:tg,sprite_vert:eg,sprite_frag:ig},rt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Vi={basic:{uniforms:je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:je([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:je([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new mt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:je([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:je([rt.points,rt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:je([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:je([rt.common,rt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:je([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:je([rt.sprite,rt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:je([rt.common,rt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:je([rt.lights,rt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Vi.physical={uniforms:je([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var yo={r:0,b:0,g:0},Jn=new qe,ng=new Gt;function sg(s,t,e,i,n,r,o){let a=new mt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function x(S){let M=!1,v=g(S);v===null?p(a,l):v&&v.isColor&&(p(v,1),M=!0);let I=s.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===ua)?(h===void 0&&(h=new ae(new vi(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:Bs(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Jn.copy(M.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(Jn)),h.material.toneMapped=qt.getTransfer(v.colorSpace)!==te,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ae(new yi(2,2),new ue({name:"BackgroundMaterial",uniforms:Bs(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=qt.getTransfer(v.colorSpace)!==te,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(yo,Xu(s)),i.buffers.color.setClear(yo.r,yo.g,yo.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:m}}function rg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(y,R,k,F,G){let Z=!1,W=u(F,k,R);r!==W&&(r=W,c(r.object)),Z=f(y,F,k,G),Z&&g(y,F,k,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(y,R,k,F),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,R,k){let F=k.wireframe===!0,G=i[y.id];G===void 0&&(G={},i[y.id]=G);let Z=G[R.id];Z===void 0&&(Z={},G[R.id]=Z);let W=Z[F];return W===void 0&&(W=d(l()),Z[F]=W),W}function d(y){let R=[],k=[],F=[];for(let G=0;G<e;G++)R[G]=0,k[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,R,k,F){let G=r.attributes,Z=R.attributes,W=0,j=k.getAttributes();for(let V in j)if(j[V].location>=0){let ot=G[V],gt=Z[V];if(gt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),ot===void 0||ot.attribute!==gt||gt&&ot.data!==gt.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function g(y,R,k,F){let G={},Z=R.attributes,W=0,j=k.getAttributes();for(let V in j)if(j[V].location>=0){let ot=Z[V];ot===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));let gt={};gt.attribute=ot,ot&&ot.data&&(gt.data=ot.data),G[V]=gt,W++}r.attributes=G,r.attributesNum=W,r.index=F}function x(){let y=r.newAttributes;for(let R=0,k=y.length;R<k;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){let k=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;k[y]=1,F[y]===0&&(s.enableVertexAttribArray(y),F[y]=1),G[y]!==R&&(s.vertexAttribDivisor(y,R),G[y]=R)}function S(){let y=r.newAttributes,R=r.enabledAttributes;for(let k=0,F=R.length;k<F;k++)R[k]!==y[k]&&(s.disableVertexAttribArray(k),R[k]=0)}function M(y,R,k,F,G,Z,W){W===!0?s.vertexAttribIPointer(y,R,k,G,Z):s.vertexAttribPointer(y,R,k,F,G,Z)}function v(y,R,k,F){x();let G=F.attributes,Z=k.getAttributes(),W=R.defaultAttributeValues;for(let j in Z){let V=Z[j];if(V.location>=0){let Q=G[j];if(Q===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){let ot=Q.normalized,gt=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let Yt=Dt.buffer,X=Dt.type,tt=Dt.bytesPerElement,pt=X===s.INT||X===s.UNSIGNED_INT||Q.gpuType===Oc;if(Q.isInterleavedBufferAttribute){let it=Q.data,bt=it.stride,Tt=Q.offset;if(it.isInstancedInterleavedBuffer){for(let Pt=0;Pt<V.locationSize;Pt++)p(V.location+Pt,it.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)m(V.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let Pt=0;Pt<V.locationSize;Pt++)M(V.location+Pt,gt/V.locationSize,X,ot,bt*tt,(Tt+gt/V.locationSize*Pt)*tt,pt)}else{if(Q.isInstancedBufferAttribute){for(let it=0;it<V.locationSize;it++)p(V.location+it,Q.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let it=0;it<V.locationSize;it++)m(V.location+it);s.bindBuffer(s.ARRAY_BUFFER,Yt);for(let it=0;it<V.locationSize;it++)M(V.location+it,gt/V.locationSize,X,ot,gt*tt,gt/V.locationSize*it*tt,pt)}}else if(W!==void 0){let ot=W[j];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(V.location,ot);break;case 3:s.vertexAttrib3fv(V.location,ot);break;case 4:s.vertexAttrib4fv(V.location,ot);break;default:s.vertexAttrib1fv(V.location,ot)}}}}S()}function I(){C();for(let y in i){let R=i[y];for(let k in R){let F=R[k];for(let G in F)h(F[G].object),delete F[G];delete R[k]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;let R=i[y.id];for(let k in R){let F=R[k];for(let G in F)h(F[G].object),delete F[G];delete R[k]}delete i[y.id]}function A(y){for(let R in i){let k=i[R];if(k[y.id]===void 0)continue;let F=k[y.id];for(let G in F)h(F[G].object),delete F[G];delete k[y.id]}}function C(){b(),o=!0,r!==n&&(r=n,c(r.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function og(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ag(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==mi&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ui&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Wi&&!C)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:I,maxSamples:T}}function lg(s){let t=this,e=null,i=0,n=!1,r=!1,o=new an,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,M=S*4,v=p.clippingState||null;l.value=v,v=h(g,d,M,f);for(let I=0;I!==M;++I)v[I]=e[I];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function cg(s){let t=new WeakMap;function e(o,a){return a===El?o.mapping=Fs:a===Tl&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===El||a===Tl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ac(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Hs=class extends Ho{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ds=4,Zh=[.125,.215,.35,.446,.526,.582],ts=20,ol=new Hs,Kh=new mt,al=null,ll=0,cl=0,hl=!1,Qn=(1+Math.sqrt(5))/2,Ts=1/Qn,Jh=[new P(-Qn,Ts,0),new P(Qn,Ts,0),new P(-Ts,0,Qn),new P(Ts,0,Qn),new P(0,Qn,-Ts),new P(0,Qn,Ts),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Go=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){al=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(al,ll,cl),this._renderer.xr.enabled=hl,t.scissorTest=!1,_o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),al=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:ze,format:mi,colorSpace:$s,depthBuffer:!1},n=jh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(r)),this._blurMaterial=ug(r,t,e)}return n}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,ol)}_sceneToCubeUV(t,e,i,n){let a=new Ne(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Kh),h.toneMapping=Tn,h.autoClear=!1;let f=new ti({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),g=new ae(new vi,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Kh),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;_o(n,S*M,p>2?M:0,M,M),h.setRenderTarget(n),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Fs||t.mapping===Os;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;_o(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ol)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(n-r-1)%Jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ts-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);let p=[],S=0;for(let A=0;A<ts;++A){let C=A/x,b=Math.exp(-C*C/2);p.push(b),A===0?S+=b:A<m&&(S+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let v=this._sizeLods[n],I=3*v*(n>M-Ds?n-M+Ds:0),T=4*(this._cubeSize-v);_o(e,I,T,3*v,2*v),l.setRenderTarget(e),l.render(u,ol)}};function hg(s){let t=[],e=[],i=[],n=s,r=s-Ds+1+Zh.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let l=1/a;o>s-Ds?l=Zh[o-s+Ds-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,C=T>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];S.set(b,x*g*T),M.set(d,m*g*T);let y=[T,T,T,T,T,T];v.set(y,p*g*T)}let I=new fe;I.setAttribute("position",new Te(S,x)),I.setAttribute("uv",new Te(M,m)),I.setAttribute("faceIndex",new Te(v,p)),t.push(I),n>Ds&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function jh(s,t,e){let i=new Ce(s,t,e);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _o(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function ug(s,t,e){let i=new Float32Array(ts),n=new P(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ie,depthTest:!1,depthWrite:!1})}function Qh(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ie,depthTest:!1,depthWrite:!1})}function tu(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ie,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function dg(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===El||l===Tl,h=l===Fs||l===Os;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Go(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Go(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function fg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&vr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function pg(s,t,e,i){let n={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let M=0,v=S.length;M<v;M+=3){let I=S[M+0],T=S[M+1],A=S[M+2];d.push(I,T,T,A,A,I)}}else if(g!==void 0){let S=g.array;x=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){let I=M+0,T=M+1,A=M+2;d.push(I,T,T,A,A,I)}}else return;let m=new(Vu(d)?Bo:Oo)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mg(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function xg(s,t,e){let i=new WeakMap,n=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,I=1;v>t.maxTextureSize&&(I=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*I*4*u),A=new Fo(T,v,I,u);A.type=Wi,A.needsUpdate=!0;let C=M*4;for(let y=0;y<u;y++){let R=m[y],k=p[y],F=S[y],G=v*I*4*y;for(let Z=0;Z<R.count;Z++){let W=Z*C;f===!0&&(n.fromBufferAttribute(R,Z),T[G+W+0]=n.x,T[G+W+1]=n.y,T[G+W+2]=n.z,T[G+W+3]=0),g===!0&&(n.fromBufferAttribute(k,Z),T[G+W+4]=n.x,T[G+W+5]=n.y,T[G+W+6]=n.z,T[G+W+7]=0),x===!0&&(n.fromBufferAttribute(F,Z),T[G+W+8]=n.x,T[G+W+9]=n.y,T[G+W+10]=n.z,T[G+W+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new ft(v,I)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function vg(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Vs=class extends li{constructor(t,e,i,n,r,o,a,l,c,h=Ls){if(h!==Ls&&h!==Pn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ls&&(i=is),i===void 0&&h===Pn&&(i=Cn),super(null,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Xe,this.minFilter=l!==void 0?l:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$u=new li,eu=new Vs(1,1),Yu=new Fo,Zu=new rc,Ku=new Vo,iu=[],nu=[],su=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function Ys(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=iu[n];if(r===void 0&&(r=new Float32Array(n),iu[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function pa(s,t){let e=nu[t];e===void 0&&(e=new Int32Array(t),nu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function wg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,i))return;ou.set(i),s.uniformMatrix2fv(this.addr,!1,ou),Le(e,i)}}function Sg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,i))return;ru.set(i),s.uniformMatrix3fv(this.addr,!1,ru),Le(e,i)}}function Eg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,i))return;su.set(i),s.uniformMatrix4fv(this.addr,!1,su),Le(e,i)}}function Tg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function Pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Ug(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(eu.compareFunction=Hu,r=eu):r=$u,e.setTexture2D(t||r,n)}function Ng(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Zu,n)}function kg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ku,n)}function zg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Yu,n)}function Fg(s){switch(s){case 5126:return yg;case 35664:return _g;case 35665:return Mg;case 35666:return bg;case 35674:return wg;case 35675:return Sg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Ig;case 36295:return Dg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return zg}}function Og(s,t){s.uniform1fv(this.addr,t)}function Bg(s,t){let e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function Hg(s,t){let e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function Vg(s,t){let e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function Gg(s,t){let e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Wg(s,t){let e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Xg(s,t){let e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qg(s,t){s.uniform1iv(this.addr,t)}function $g(s,t){s.uniform2iv(this.addr,t)}function Yg(s,t){s.uniform3iv(this.addr,t)}function Zg(s,t){s.uniform4iv(this.addr,t)}function Kg(s,t){s.uniform1uiv(this.addr,t)}function Jg(s,t){s.uniform2uiv(this.addr,t)}function jg(s,t){s.uniform3uiv(this.addr,t)}function Qg(s,t){s.uniform4uiv(this.addr,t)}function t0(s,t,e){let i=this.cache,n=t.length,r=pa(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||$u,r[o])}function e0(s,t,e){let i=this.cache,n=t.length,r=pa(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Zu,r[o])}function i0(s,t,e){let i=this.cache,n=t.length,r=pa(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Ku,r[o])}function n0(s,t,e){let i=this.cache,n=t.length,r=pa(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Yu,r[o])}function s0(s){switch(s){case 5126:return Og;case 35664:return Bg;case 35665:return Hg;case 35666:return Vg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return $g;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Kg;case 36294:return Jg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return n0}}var lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}},cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s0(e.type)}},hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},ul=/(\w+)(\])?(\[|\.)?/g;function au(s,t){s.seq.push(t),s.map[t.id]=t}function r0(s,t,e){let i=s.name,n=i.length;for(ul.lastIndex=0;;){let r=ul.exec(i),o=ul.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){au(e,c===void 0?new lc(a,s,t):new cc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new hc(a),au(e,u)),e=u}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);r0(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function lu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var o0=37297,a0=0;function l0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var cu=new zt;function c0(s){qt._getMatrix(cu,qt.workingColorSpace,s);let t=`mat3( ${cu.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case fa:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function hu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+l0(s.getShaderSource(t),o)}else return n}function h0(s,t){let e=c0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u0(s,t){let e;switch(t){case Uc:e="Linear";break;case Nc:e="Reinhard";break;case kc:e="Cineon";break;case Nr:e="ACESFilmic";break;case zc:e="AgX";break;case Fc:e="Neutral";break;case Od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new P;function d0(){qt.getLuminanceCoefficients(Mo);let s=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function p0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function m0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function yr(s){return s!==""}function uu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function du(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(s){return s.replace(g0,v0)}var x0=new Map;function v0(s,t){let e=Ft[t];if(e===void 0){let i=x0.get(t);if(i!==void 0)e=Ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(s){return s.replace(y0,_0)}function _0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function pu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function M0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===aa?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===la?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===on&&(t="SHADOWMAP_TYPE_VSM"),t}function b0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function S0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Lc:t="ENVMAP_BLENDING_MULTIPLY";break;case zd:t="ENVMAP_BLENDING_MIX";break;case Fd:t="ENVMAP_BLENDING_ADD";break}return t}function E0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function T0(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=M0(e),c=b0(e),h=w0(e),u=S0(e),d=E0(e),f=f0(e),g=p0(r),x=n.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(yr).join(`
`),p.length>0&&(p+=`
`)):(m=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),p=[pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Tn?u0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,h0("linearToOutputTexel",e.outputColorSpace),d0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),o=uc(o),o=uu(o,e),o=du(o,e),a=uc(a),a=uu(a,e),a=du(a,e),o=fu(o),a=fu(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+m+o,v=S+p+a,I=lu(n,n.VERTEX_SHADER,M),T=lu(n,n.FRAGMENT_SHADER,v);n.attachShader(x,I),n.attachShader(x,T),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function A(R){if(s.debug.checkShaderErrors){let k=n.getProgramInfoLog(x).trim(),F=n.getShaderInfoLog(I).trim(),G=n.getShaderInfoLog(T).trim(),Z=!0,W=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,I,T);else{let j=hu(n,I,"vertex"),V=hu(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+j+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||G==="")&&(W=!1);W&&(R.diagnostics={runnable:Z,programLog:k,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:p}})}n.deleteShader(I),n.deleteShader(T),C=new Ns(n,x),b=m0(n,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(x,o0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var A0=0,dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fc(t),e.set(t,i)),i}},fc=class{constructor(t){this.id=A0++,this.code=t,this.usedTimes=0}};function R0(s,t,e,i,n,r,o){let a=new wr,l=new dc,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,f=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,k,F){let G=k.fog,Z=F.geometry,W=b.isMeshStandardMaterial?k.environment:null,j=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),V=j&&j.mapping===ua?j.image.height:null,Q=g[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gt=ot!==void 0?ot.length:0,Dt=0;Z.morphAttributes.position!==void 0&&(Dt=1),Z.morphAttributes.normal!==void 0&&(Dt=2),Z.morphAttributes.color!==void 0&&(Dt=3);let Yt,X,tt,pt;if(Q){let ie=Vi[Q];Yt=ie.vertexShader,X=ie.fragmentShader}else Yt=b.vertexShader,X=b.fragmentShader,l.update(b),tt=l.getVertexShaderID(b),pt=l.getFragmentShaderID(b);let it=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Tt=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,me=!!b.map,Wt=!!b.matcap,xe=!!j,L=!!b.aoMap,Oe=!!b.lightMap,Ht=!!b.bumpMap,Vt=!!b.normalMap,Et=!!b.displacementMap,ee=!!b.emissiveMap,St=!!b.metalnessMap,E=!!b.roughnessMap,_=b.anisotropy>0,z=b.clearcoat>0,$=b.dispersion>0,K=b.iridescence>0,q=b.sheen>0,xt=b.transmission>0,st=_&&!!b.anisotropyMap,at=z&&!!b.clearcoatMap,Ot=z&&!!b.clearcoatNormalMap,J=z&&!!b.clearcoatRoughnessMap,ut=K&&!!b.iridescenceMap,At=K&&!!b.iridescenceThicknessMap,Rt=q&&!!b.sheenColorMap,dt=q&&!!b.sheenRoughnessMap,Xt=!!b.specularMap,It=!!b.specularColorMap,Zt=!!b.specularIntensityMap,D=xt&&!!b.transmissionMap,nt=xt&&!!b.thicknessMap,H=!!b.gradientMap,Y=!!b.alphaMap,ht=b.alphaTest>0,lt=!!b.alphaHash,Nt=!!b.extensions,Se=Tn;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Se=s.toneMapping);let Be={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Yt,fragmentShader:X,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&F.instanceColor!==null,instancingMorph:Tt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:$s,alphaToCoverage:!!b.alphaToCoverage,map:me,matcap:Wt,envMap:xe,envMapMode:xe&&j.mapping,envMapCubeUVHeight:V,aoMap:L,lightMap:Oe,bumpMap:Ht,normalMap:Vt,displacementMap:d&&Et,emissiveMap:ee,normalMapObjectSpace:Vt&&b.normalMapType===Gd,normalMapTangentSpace:Vt&&b.normalMapType===da,metalnessMap:St,roughnessMap:E,anisotropy:_,anisotropyMap:st,clearcoat:z,clearcoatMap:at,clearcoatNormalMap:Ot,clearcoatRoughnessMap:J,dispersion:$,iridescence:K,iridescenceMap:ut,iridescenceThicknessMap:At,sheen:q,sheenColorMap:Rt,sheenRoughnessMap:dt,specularMap:Xt,specularColorMap:It,specularIntensityMap:Zt,transmission:xt,transmissionMap:D,thicknessMap:nt,gradientMap:H,opaque:b.transparent===!1&&b.blending===En&&b.alphaToCoverage===!1,alphaMap:Y,alphaTest:ht,alphaHash:lt,combine:b.combine,mapUv:me&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Oe&&x(b.lightMap.channel),bumpMapUv:Ht&&x(b.bumpMap.channel),normalMapUv:Vt&&x(b.normalMap.channel),displacementMapUv:Et&&x(b.displacementMap.channel),emissiveMapUv:ee&&x(b.emissiveMap.channel),metalnessMapUv:St&&x(b.metalnessMap.channel),roughnessMapUv:E&&x(b.roughnessMap.channel),anisotropyMapUv:st&&x(b.anisotropyMap.channel),clearcoatMapUv:at&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:At&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(b.sheenRoughnessMap.channel),specularMapUv:Xt&&x(b.specularMap.channel),specularColorMapUv:It&&x(b.specularColorMap.channel),specularIntensityMapUv:Zt&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:nt&&x(b.thicknessMap.channel),alphaMapUv:Y&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Vt||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(me||Y),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:me&&b.map.isVideoTexture===!0&&qt.getTransfer(b.map.colorSpace)===te,decodeVideoTextureEmissive:ee&&b.emissiveMap.isVideoTexture===!0&&qt.getTransfer(b.emissiveMap.colorSpace)===te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ai,flipSided:b.side===We,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Nt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&b.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(S(y,b),M(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function S(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let y=g[b.type],R;if(y){let k=Vi[y];R=ci.clone(k.uniforms)}else R=b.uniforms;return R}function I(b,y){let R;for(let k=0,F=h.length;k<F;k++){let G=h[k];if(G.cacheKey===y){R=G,++R.usedTimes;break}}return R===void 0&&(R=new T0(s,y,b,r),h.push(R)),R}function T(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function C0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function P0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function mu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||P0),i.length>1&&i.sort(d||mu),n.length>1&&n.sort(d||mu)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function I0(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new gu,s.set(i,[o])):n>=r.length?(o=new gu,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function D0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new mt};break;case"SpotLight":e={position:new P,direction:new P,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function L0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var U0=0;function N0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function k0(s){let t=new D0,e=L0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let n=new P,r=new Gt,o=new Gt;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,M=0,v=0,I=0,T=0,A=0;c.sort(N0);for(let b=0,y=c.length;b<y;b++){let R=c[b],k=R.color,F=R.intensity,G=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],F);A++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,V=e.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=R.shadow.matrix,S++}i.directional[f]=W,f++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(k).multiplyScalar(F),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[x]=W;let j=R.shadow;if(R.map&&(i.spotLightMap[I]=R.map,I++,j.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[x]=j.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=Z,v++}x++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(k).multiplyScalar(F),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=W,m++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let j=R.shadow,V=e.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=W,g++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(F),W.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==I||C.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+I-T,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=I,C.numLightProbes=A,i.version=U0++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let M=c[p];if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function xu(s){let t=new k0(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function z0(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new xu(s),t.set(n,[a])):r>=o.length?(a=new xu(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var pc=class extends ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mc=class extends ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},F0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O0=`uniform sampler2D shadow_pass;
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
}`;function B0(s,t,e){let i=new Sr,n=new ft,r=new ft,o=new he,a=new pc({depthPacking:Vd}),l=new mc,c={},h=e.maxTextureSize,u={[Rn]:We,[We]:Rn,[ai]:ai},d=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:F0,fragmentShader:O0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let p=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Ie),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==on&&this.type===on,G=p===on&&this.type!==on;for(let Z=0,W=T.length;Z<W;Z++){let j=T[Z],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let Q=V.getFrameExtents();if(n.multiply(Q),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Q.x),n.x=r.x*Q.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Q.y),n.y=r.y*Q.y,V.mapSize.y=r.y)),V.map===null||F===!0||G===!0){let gt=this.type!==on?{minFilter:Xe,magFilter:Xe}:{};V.map!==null&&V.map.dispose(),V.map=new Ce(n.x,n.y,gt),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let ot=V.getViewportCount();for(let gt=0;gt<ot;gt++){let Dt=V.getViewport(gt);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),k.viewport(o),V.updateMatrices(j,gt),i=V.getFrustum(),v(A,C,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===on&&S(V,C),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,y,R)};function S(T,A){let C=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ce(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,C,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,C,f,x,null)}function M(T,A,C,b){let y=null,R=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=C.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=y.uuid,F=A.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let Z=G[F];Z===void 0&&(Z=y.clone(),G[F]=Z,A.addEventListener("dispose",I)),y=Z}if(y.visible=A.visible,y.wireframe=A.wireframe,b===on?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let k=s.properties.get(y);k.light=C}return y}function v(T,A,C,b,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===on)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let F=t.update(T),G=T.material;if(Array.isArray(G)){let Z=F.groups;for(let W=0,j=Z.length;W<j;W++){let V=Z[W],Q=G[V.materialIndex];if(Q&&Q.visible){let ot=M(T,Q,b,y);T.onBeforeShadow(s,T,A,C,F,ot,V),s.renderBufferDirect(C,null,F,ot,T,V),T.onAfterShadow(s,T,A,C,F,ot,V)}}}else if(G.visible){let Z=M(T,G,b,y);T.onBeforeShadow(s,T,A,C,F,Z,null),s.renderBufferDirect(C,null,F,Z,T,null),T.onAfterShadow(s,T,A,C,F,Z,null)}}let k=T.children;for(let F=0,G=k.length;F<G;F++)v(k[F],A,C,b,y)}function I(T){T.target.removeEventListener("dispose",I);for(let C in c){let b=c[C],y=T.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var H0={[vl]:yl,[_l]:wl,[Ml]:Sl,[zs]:bl,[yl]:vl,[wl]:_l,[Sl]:Ml,[bl]:zs};function V0(s,t){function e(){let D=!1,nt=new he,H=null,Y=new he(0,0,0,0);return{setMask:function(ht){H!==ht&&!D&&(s.colorMask(ht,ht,ht,ht),H=ht)},setLocked:function(ht){D=ht},setClear:function(ht,lt,Nt,Se,Be){Be===!0&&(ht*=Se,lt*=Se,Nt*=Se),nt.set(ht,lt,Nt,Se),Y.equals(nt)===!1&&(s.clearColor(ht,lt,Nt,Se),Y.copy(nt))},reset:function(){D=!1,H=null,Y.set(-1,0,0,0)}}}function i(){let D=!1,nt=!1,H=null,Y=null,ht=null;return{setReversed:function(lt){if(nt!==lt){let Nt=t.get("EXT_clip_control");nt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let Se=ht;ht=null,this.setClear(Se)}nt=lt},getReversed:function(){return nt},setTest:function(lt){lt?it(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(lt){H!==lt&&!D&&(s.depthMask(lt),H=lt)},setFunc:function(lt){if(nt&&(lt=H0[lt]),Y!==lt){switch(lt){case vl:s.depthFunc(s.NEVER);break;case yl:s.depthFunc(s.ALWAYS);break;case _l:s.depthFunc(s.LESS);break;case zs:s.depthFunc(s.LEQUAL);break;case Ml:s.depthFunc(s.EQUAL);break;case bl:s.depthFunc(s.GEQUAL);break;case wl:s.depthFunc(s.GREATER);break;case Sl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Y=lt}},setLocked:function(lt){D=lt},setClear:function(lt){ht!==lt&&(nt&&(lt=1-lt),s.clearDepth(lt),ht=lt)},reset:function(){D=!1,H=null,Y=null,ht=null,nt=!1}}}function n(){let D=!1,nt=null,H=null,Y=null,ht=null,lt=null,Nt=null,Se=null,Be=null;return{setTest:function(ie){D||(ie?it(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(ie){nt!==ie&&!D&&(s.stencilMask(ie),nt=ie)},setFunc:function(ie,Ei,Yi){(H!==ie||Y!==Ei||ht!==Yi)&&(s.stencilFunc(ie,Ei,Yi),H=ie,Y=Ei,ht=Yi)},setOp:function(ie,Ei,Yi){(lt!==ie||Nt!==Ei||Se!==Yi)&&(s.stencilOp(ie,Ei,Yi),lt=ie,Nt=Ei,Se=Yi)},setLocked:function(ie){D=ie},setClear:function(ie){Be!==ie&&(s.clearStencil(ie),Be=ie)},reset:function(){D=!1,nt=null,H=null,Y=null,ht=null,lt=null,Nt=null,Se=null,Be=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,M=null,v=null,I=null,T=null,A=new mt(0,0,0),C=0,b=!1,y=null,R=null,k=null,F=null,G=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=j>=2);let Q=null,ot={},gt=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),Yt=new he().fromArray(gt),X=new he().fromArray(Dt);function tt(D,nt,H,Y){let ht=new Uint8Array(4),lt=s.createTexture();s.bindTexture(D,lt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<H;Nt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(nt+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return lt}let pt={};pt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(zs),Ht(!1),Vt(Mh),it(s.CULL_FACE),L(Ie);function it(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function bt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Tt(D,nt){return u[D]!==nt?(s.bindFramebuffer(D,nt),u[D]=nt,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=nt),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function Pt(D,nt){let H=f,Y=!1;if(D){H=d.get(nt),H===void 0&&(H=[],d.set(nt,H));let ht=D.textures;if(H.length!==ht.length||H[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Nt=ht.length;lt<Nt;lt++)H[lt]=s.COLOR_ATTACHMENT0+lt;H.length=ht.length,Y=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,Y=!0);Y&&s.drawBuffers(H)}function me(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let Wt={[Si]:s.FUNC_ADD,[wd]:s.FUNC_SUBTRACT,[Sd]:s.FUNC_REVERSE_SUBTRACT};Wt[Ed]=s.MIN,Wt[Td]=s.MAX;let xe={[Xs]:s.ZERO,[Ad]:s.ONE,[Rd]:s.SRC_COLOR,[gl]:s.SRC_ALPHA,[Dd]:s.SRC_ALPHA_SATURATE,[ha]:s.DST_COLOR,[ca]:s.DST_ALPHA,[Cd]:s.ONE_MINUS_SRC_COLOR,[xl]:s.ONE_MINUS_SRC_ALPHA,[Id]:s.ONE_MINUS_DST_COLOR,[Pd]:s.ONE_MINUS_DST_ALPHA,[Ld]:s.CONSTANT_COLOR,[Ud]:s.ONE_MINUS_CONSTANT_COLOR,[Nd]:s.CONSTANT_ALPHA,[kd]:s.ONE_MINUS_CONSTANT_ALPHA};function L(D,nt,H,Y,ht,lt,Nt,Se,Be,ie){if(D===Ie){x===!0&&(bt(s.BLEND),x=!1);return}if(x===!1&&(it(s.BLEND),x=!0),D!==Dc){if(D!==m||ie!==b){if((p!==Si||v!==Si)&&(s.blendEquation(s.FUNC_ADD),p=Si,v=Si),ie)switch(D){case En:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ks:s.blendFunc(s.ONE,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case En:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ks:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,M=null,I=null,T=null,A.set(0,0,0),C=0,m=D,b=ie}return}ht=ht||nt,lt=lt||H,Nt=Nt||Y,(nt!==p||ht!==v)&&(s.blendEquationSeparate(Wt[nt],Wt[ht]),p=nt,v=ht),(H!==S||Y!==M||lt!==I||Nt!==T)&&(s.blendFuncSeparate(xe[H],xe[Y],xe[lt],xe[Nt]),S=H,M=Y,I=lt,T=Nt),(Se.equals(A)===!1||Be!==C)&&(s.blendColor(Se.r,Se.g,Se.b,Be),A.copy(Se),C=Be),m=D,b=!1}function Oe(D,nt){D.side===ai?bt(s.CULL_FACE):it(s.CULL_FACE);let H=D.side===We;nt&&(H=!H),Ht(H),D.blending===En&&D.transparent===!1?L(Ie):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Y=D.stencilWrite;a.setTest(Y),Y&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ee(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function Vt(D){D!==Md?(it(s.CULL_FACE),D!==R&&(D===Mh?s.cullFace(s.BACK):D===bd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),R=D}function Et(D){D!==k&&(W&&s.lineWidth(D),k=D)}function ee(D,nt,H){D?(it(s.POLYGON_OFFSET_FILL),(F!==nt||G!==H)&&(s.polygonOffset(nt,H),F=nt,G=H)):bt(s.POLYGON_OFFSET_FILL)}function St(D){D?it(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function E(D){D===void 0&&(D=s.TEXTURE0+Z-1),Q!==D&&(s.activeTexture(D),Q=D)}function _(D,nt,H){H===void 0&&(Q===null?H=s.TEXTURE0+Z-1:H=Q);let Y=ot[H];Y===void 0&&(Y={type:void 0,texture:void 0},ot[H]=Y),(Y.type!==D||Y.texture!==nt)&&(Q!==H&&(s.activeTexture(H),Q=H),s.bindTexture(D,nt||pt[D]),Y.type=D,Y.texture=nt)}function z(){let D=ot[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ot(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(D){Yt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Yt.copy(D))}function dt(D){X.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Xt(D,nt){let H=c.get(nt);H===void 0&&(H=new WeakMap,c.set(nt,H));let Y=H.get(D);Y===void 0&&(Y=s.getUniformBlockIndex(nt,D.name),H.set(D,Y))}function It(D,nt){let Y=c.get(nt).get(D);l.get(nt)!==Y&&(s.uniformBlockBinding(nt,Y,D.__bindingPointIndex),l.set(nt,Y))}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,ot={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,M=null,v=null,I=null,T=null,A=new mt(0,0,0),C=0,b=!1,y=null,R=null,k=null,F=null,G=null,Yt.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:bt,bindFramebuffer:Tt,drawBuffers:Pt,useProgram:me,setBlending:L,setMaterial:Oe,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Et,setPolygonOffset:ee,setScissorTest:St,activeTexture:E,bindTexture:_,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:K,texImage2D:ut,texImage3D:At,updateUBOMapping:Xt,uniformBlockBinding:It,texStorage2D:Ot,texStorage3D:J,texSubImage2D:q,texSubImage3D:xt,compressedTexSubImage2D:st,compressedTexSubImage3D:at,scissor:Rt,viewport:dt,reset:Zt}}function vu(s,t,e,i){let n=G0(i);switch(e){case Nu:return s*t;case zu:return s*t;case Fu:return s*t*2;case qs:return s*t/n.components*n.byteLength;case Vc:return s*t/n.components*n.byteLength;case Ou:return s*t*2/n.components*n.byteLength;case Gc:return s*t*2/n.components*n.byteLength;case ku:return s*t*3/n.components*n.byteLength;case mi:return s*t*4/n.components*n.byteLength;case Wc:return s*t*4/n.components*n.byteLength;case Co:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Il:return Math.max(s,16)*Math.max(t,8)/4;case Rl:case Pl:return Math.max(s,8)*Math.max(t,8)/2;case Dl:case Ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Lo:case Zl:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bu:case Jl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jl:case Ql:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G0(s){switch(s){case Ui:case Du:return{byteLength:1,components:1};case Mr:case Lu:case ze:return{byteLength:2,components:1};case Bc:case Hc:return{byteLength:2,components:4};case is:case Oc:case Wi:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function W0(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return f?new OffscreenCanvas(E,_):ko("canvas")}function x(E,_,z){let $=1,K=St(E);if((K.width>z||K.height>z)&&($=z/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor($*K.width),xt=Math.floor($*K.height);u===void 0&&(u=g(q,xt));let st=_?g(q,xt):u;return st.width=q,st.height=xt,st.getContext("2d").drawImage(E,0,0,q,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+xt+")."),st}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(E,_,z,$,K=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=_;if(_===s.RED&&(z===s.FLOAT&&(q=s.R32F),z===s.HALF_FLOAT&&(q=s.R16F),z===s.UNSIGNED_BYTE&&(q=s.R8)),_===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.R8UI),z===s.UNSIGNED_SHORT&&(q=s.R16UI),z===s.UNSIGNED_INT&&(q=s.R32UI),z===s.BYTE&&(q=s.R8I),z===s.SHORT&&(q=s.R16I),z===s.INT&&(q=s.R32I)),_===s.RG&&(z===s.FLOAT&&(q=s.RG32F),z===s.HALF_FLOAT&&(q=s.RG16F),z===s.UNSIGNED_BYTE&&(q=s.RG8)),_===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RG8UI),z===s.UNSIGNED_SHORT&&(q=s.RG16UI),z===s.UNSIGNED_INT&&(q=s.RG32UI),z===s.BYTE&&(q=s.RG8I),z===s.SHORT&&(q=s.RG16I),z===s.INT&&(q=s.RG32I)),_===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(q=s.RGB16UI),z===s.UNSIGNED_INT&&(q=s.RGB32UI),z===s.BYTE&&(q=s.RGB8I),z===s.SHORT&&(q=s.RGB16I),z===s.INT&&(q=s.RGB32I)),_===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),z===s.UNSIGNED_INT&&(q=s.RGBA32UI),z===s.BYTE&&(q=s.RGBA8I),z===s.SHORT&&(q=s.RGBA16I),z===s.INT&&(q=s.RGBA32I)),_===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),_===s.RGBA){let xt=K?fa:qt.getTransfer($);z===s.FLOAT&&(q=s.RGBA32F),z===s.HALF_FLOAT&&(q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(q=xt===te?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(E,_){let z;return E?_===null||_===is||_===Cn?z=s.DEPTH24_STENCIL8:_===Wi?z=s.DEPTH32F_STENCIL8:_===Mr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===is||_===Cn?z=s.DEPTH_COMPONENT24:_===Wi?z=s.DEPTH_COMPONENT32F:_===Mr&&(z=s.DEPTH_COMPONENT16),z}function I(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Xe&&E.minFilter!==pi?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function T(E){let _=E.target;_.removeEventListener("dispose",T),C(_),_.isVideoTexture&&h.delete(_)}function A(E){let _=E.target;_.removeEventListener("dispose",A),y(_)}function C(E){let _=i.get(E);if(_.__webglInit===void 0)return;let z=E.source,$=d.get(z);if($){let K=$[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(E),Object.keys($).length===0&&d.delete(z)}i.remove(E)}function b(E){let _=i.get(E);s.deleteTexture(_.__webglTexture);let z=E.source,$=d.get(z);delete $[_.__cacheKey],o.memory.textures--}function y(E){let _=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let K=0;K<_.__webglFramebuffer[$].length;K++)s.deleteFramebuffer(_.__webglFramebuffer[$][K]);else s.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)s.deleteFramebuffer(_.__webglFramebuffer[$]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=E.textures;for(let $=0,K=z.length;$<K;$++){let q=i.get(z[$]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(z[$])}i.remove(E)}let R=0;function k(){R=0}function F(){let E=R;return E>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+n.maxTextures),R+=1,E}function G(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Z(E,_){let z=i.get(E);if(E.isVideoTexture&&Et(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,E,_);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+_)}function W(E,_){let z=i.get(E);if(E.version>0&&z.__version!==E.version){X(z,E,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+_)}function j(E,_){let z=i.get(E);if(E.version>0&&z.__version!==E.version){X(z,E,_);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+_)}function V(E,_){let z=i.get(E);if(E.version>0&&z.__version!==E.version){tt(z,E,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+_)}let Q={[Li]:s.REPEAT,[es]:s.CLAMP_TO_EDGE,[Al]:s.MIRRORED_REPEAT},ot={[Xe]:s.NEAREST,[Bd]:s.NEAREST_MIPMAP_NEAREST,[to]:s.NEAREST_MIPMAP_LINEAR,[pi]:s.LINEAR,[ka]:s.LINEAR_MIPMAP_NEAREST,[cn]:s.LINEAR_MIPMAP_LINEAR},gt={[Wd]:s.NEVER,[Kd]:s.ALWAYS,[Xd]:s.LESS,[Hu]:s.LEQUAL,[qd]:s.EQUAL,[Zd]:s.GEQUAL,[$d]:s.GREATER,[Yd]:s.NOTEQUAL};function Dt(E,_){if(_.type===Wi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===pi||_.magFilter===ka||_.magFilter===to||_.magFilter===cn||_.minFilter===pi||_.minFilter===ka||_.minFilter===to||_.minFilter===cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,Q[_.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Q[_.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Q[_.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ot[_.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ot[_.minFilter]),_.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,gt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Xe||_.minFilter!==to&&_.minFilter!==cn||_.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Yt(E,_){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",T));let $=_.source,K=d.get($);K===void 0&&(K={},d.set($,K));let q=G(_);if(q!==E.__cacheKey){K[q]===void 0&&(K[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[q].usedTimes++;let xt=K[E.__cacheKey];xt!==void 0&&(K[E.__cacheKey].usedTimes--,xt.usedTimes===0&&b(_)),E.__cacheKey=q,E.__webglTexture=K[q].texture}return z}function X(E,_,z){let $=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=s.TEXTURE_3D);let K=Yt(E,_),q=_.source;e.bindTexture($,E.__webglTexture,s.TEXTURE0+z);let xt=i.get(q);if(q.version!==xt.__version||K===!0){e.activeTexture(s.TEXTURE0+z);let st=qt.getPrimaries(qt.workingColorSpace),at=_.colorSpace===wn?null:qt.getPrimaries(_.colorSpace),Ot=_.colorSpace===wn||st===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let J=x(_.image,!1,n.maxTextureSize);J=ee(_,J);let ut=r.convert(_.format,_.colorSpace),At=r.convert(_.type),Rt=M(_.internalFormat,ut,At,_.colorSpace,_.isVideoTexture);Dt($,_);let dt,Xt=_.mipmaps,It=_.isVideoTexture!==!0,Zt=xt.__version===void 0||K===!0,D=q.dataReady,nt=I(_,J);if(_.isDepthTexture)Rt=v(_.format===Pn,_.type),Zt&&(It?e.texStorage2D(s.TEXTURE_2D,1,Rt,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,Rt,J.width,J.height,0,ut,At,null));else if(_.isDataTexture)if(Xt.length>0){It&&Zt&&e.texStorage2D(s.TEXTURE_2D,nt,Rt,Xt[0].width,Xt[0].height);for(let H=0,Y=Xt.length;H<Y;H++)dt=Xt[H],It?D&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,dt.width,dt.height,ut,At,dt.data):e.texImage2D(s.TEXTURE_2D,H,Rt,dt.width,dt.height,0,ut,At,dt.data);_.generateMipmaps=!1}else It?(Zt&&e.texStorage2D(s.TEXTURE_2D,nt,Rt,J.width,J.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,J.width,J.height,ut,At,J.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,J.width,J.height,0,ut,At,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){It&&Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,Rt,Xt[0].width,Xt[0].height,J.depth);for(let H=0,Y=Xt.length;H<Y;H++)if(dt=Xt[H],_.format!==mi)if(ut!==null)if(It){if(D)if(_.layerUpdates.size>0){let ht=vu(dt.width,dt.height,_.format,_.type);for(let lt of _.layerUpdates){let Nt=dt.data.subarray(lt*ht/dt.data.BYTES_PER_ELEMENT,(lt+1)*ht/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,lt,dt.width,dt.height,1,ut,Nt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,dt.width,dt.height,J.depth,ut,dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,Rt,dt.width,dt.height,J.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,dt.width,dt.height,J.depth,ut,At,dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,H,Rt,dt.width,dt.height,J.depth,0,ut,At,dt.data)}else{It&&Zt&&e.texStorage2D(s.TEXTURE_2D,nt,Rt,Xt[0].width,Xt[0].height);for(let H=0,Y=Xt.length;H<Y;H++)dt=Xt[H],_.format!==mi?ut!==null?It?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(s.TEXTURE_2D,H,Rt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?D&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,dt.width,dt.height,ut,At,dt.data):e.texImage2D(s.TEXTURE_2D,H,Rt,dt.width,dt.height,0,ut,At,dt.data)}else if(_.isDataArrayTexture)if(It){if(Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,Rt,J.width,J.height,J.depth),D)if(_.layerUpdates.size>0){let H=vu(J.width,J.height,_.format,_.type);for(let Y of _.layerUpdates){let ht=J.data.subarray(Y*H/J.data.BYTES_PER_ELEMENT,(Y+1)*H/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,J.width,J.height,1,ut,At,ht)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,At,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,J.width,J.height,J.depth,0,ut,At,J.data);else if(_.isData3DTexture)It?(Zt&&e.texStorage3D(s.TEXTURE_3D,nt,Rt,J.width,J.height,J.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,At,J.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,J.width,J.height,J.depth,0,ut,At,J.data);else if(_.isFramebufferTexture){if(Zt)if(It)e.texStorage2D(s.TEXTURE_2D,nt,Rt,J.width,J.height);else{let H=J.width,Y=J.height;for(let ht=0;ht<nt;ht++)e.texImage2D(s.TEXTURE_2D,ht,Rt,H,Y,0,ut,At,null),H>>=1,Y>>=1}}else if(Xt.length>0){if(It&&Zt){let H=St(Xt[0]);e.texStorage2D(s.TEXTURE_2D,nt,Rt,H.width,H.height)}for(let H=0,Y=Xt.length;H<Y;H++)dt=Xt[H],It?D&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,ut,At,dt):e.texImage2D(s.TEXTURE_2D,H,Rt,ut,At,dt);_.generateMipmaps=!1}else if(It){if(Zt){let H=St(J);e.texStorage2D(s.TEXTURE_2D,nt,Rt,H.width,H.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,At,J)}else e.texImage2D(s.TEXTURE_2D,0,Rt,ut,At,J);m(_)&&p($),xt.__version=q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function tt(E,_,z){if(_.image.length!==6)return;let $=Yt(E,_),K=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+z);let q=i.get(K);if(K.version!==q.__version||$===!0){e.activeTexture(s.TEXTURE0+z);let xt=qt.getPrimaries(qt.workingColorSpace),st=_.colorSpace===wn?null:qt.getPrimaries(_.colorSpace),at=_.colorSpace===wn||xt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Ot=_.isCompressedTexture||_.image[0].isCompressedTexture,J=_.image[0]&&_.image[0].isDataTexture,ut=[];for(let Y=0;Y<6;Y++)!Ot&&!J?ut[Y]=x(_.image[Y],!0,n.maxCubemapSize):ut[Y]=J?_.image[Y].image:_.image[Y],ut[Y]=ee(_,ut[Y]);let At=ut[0],Rt=r.convert(_.format,_.colorSpace),dt=r.convert(_.type),Xt=M(_.internalFormat,Rt,dt,_.colorSpace),It=_.isVideoTexture!==!0,Zt=q.__version===void 0||$===!0,D=K.dataReady,nt=I(_,At);Dt(s.TEXTURE_CUBE_MAP,_);let H;if(Ot){It&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Xt,At.width,At.height);for(let Y=0;Y<6;Y++){H=ut[Y].mipmaps;for(let ht=0;ht<H.length;ht++){let lt=H[ht];_.format!==mi?Rt!==null?It?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht,0,0,lt.width,lt.height,Rt,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht,Xt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht,0,0,lt.width,lt.height,Rt,dt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht,Xt,lt.width,lt.height,0,Rt,dt,lt.data)}}}else{if(H=_.mipmaps,It&&Zt){H.length>0&&nt++;let Y=St(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Xt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(J){It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ut[Y].width,ut[Y].height,Rt,dt,ut[Y].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xt,ut[Y].width,ut[Y].height,0,Rt,dt,ut[Y].data);for(let ht=0;ht<H.length;ht++){let Nt=H[ht].image[Y].image;It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht+1,0,0,Nt.width,Nt.height,Rt,dt,Nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht+1,Xt,Nt.width,Nt.height,0,Rt,dt,Nt.data)}}else{It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Rt,dt,ut[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Xt,Rt,dt,ut[Y]);for(let ht=0;ht<H.length;ht++){let lt=H[ht];It?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht+1,0,0,Rt,dt,lt.image[Y]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ht+1,Xt,Rt,dt,lt.image[Y])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),q.__version=K.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function pt(E,_,z,$,K,q){let xt=r.convert(z.format,z.colorSpace),st=r.convert(z.type),at=M(z.internalFormat,xt,st,z.colorSpace),Ot=i.get(_),J=i.get(z);if(J.__renderTarget=_,!Ot.__hasExternalTextures){let ut=Math.max(1,_.width>>q),At=Math.max(1,_.height>>q);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,q,at,ut,At,_.depth,0,xt,st,null):e.texImage2D(K,q,at,ut,At,0,xt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Vt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,K,J.__webglTexture,0,Ht(_)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,K,J.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(E,_,z){if(s.bindRenderbuffer(s.RENDERBUFFER,E),_.depthBuffer){let $=_.depthTexture,K=$&&$.isDepthTexture?$.type:null,q=v(_.stencilBuffer,K),xt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=Ht(_);Vt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,q,_.width,_.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,q,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,q,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,E)}else{let $=_.textures;for(let K=0;K<$.length;K++){let q=$[K],xt=r.convert(q.format,q.colorSpace),st=r.convert(q.type),at=M(q.internalFormat,xt,st,q.colorSpace),Ot=Ht(_);z&&Vt(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,at,_.width,_.height):Vt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot,at,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,at,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let K=$.__webglTexture,q=Ht(_);if(_.depthTexture.format===Ls)Vt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(_.depthTexture.format===Pn)Vt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Tt(E){let _=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=$}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");bt(_.__webglFramebuffer,E)}else if(z){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=s.createRenderbuffer(),it(_.__webglDepthbuffer[$],E,!1);else{let K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),it(_.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,K)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(E,_,z){let $=i.get(E);_!==void 0&&pt($.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Tt(E)}function me(E){let _=E.texture,z=i.get(E),$=i.get(_);E.addEventListener("dispose",A);let K=E.textures,q=E.isWebGLCubeRenderTarget===!0,xt=K.length>1;if(xt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=_.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[st]=[];for(let at=0;at<_.mipmaps.length;at++)z.__webglFramebuffer[st][at]=s.createFramebuffer()}else z.__webglFramebuffer[st]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let st=0;st<_.mipmaps.length;st++)z.__webglFramebuffer[st]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(xt)for(let st=0,at=K.length;st<at;st++){let Ot=i.get(K[st]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&Vt(E)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let st=0;st<K.length;st++){let at=K[st];z.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[st]);let Ot=r.convert(at.format,at.colorSpace),J=r.convert(at.type),ut=M(at.internalFormat,Ot,J,at.colorSpace,E.isXRRenderTarget===!0),At=Ht(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,ut,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,z.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),it(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Dt(s.TEXTURE_CUBE_MAP,_);for(let st=0;st<6;st++)if(_.mipmaps&&_.mipmaps.length>0)for(let at=0;at<_.mipmaps.length;at++)pt(z.__webglFramebuffer[st][at],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else pt(z.__webglFramebuffer[st],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(_)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let st=0,at=K.length;st<at;st++){let Ot=K[st],J=i.get(Ot);e.bindTexture(s.TEXTURE_2D,J.__webglTexture),Dt(s.TEXTURE_2D,Ot),pt(z.__webglFramebuffer,E,Ot,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,0),m(Ot)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(st=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,$.__webglTexture),Dt(st,_),_.mipmaps&&_.mipmaps.length>0)for(let at=0;at<_.mipmaps.length;at++)pt(z.__webglFramebuffer[at],E,_,s.COLOR_ATTACHMENT0,st,at);else pt(z.__webglFramebuffer,E,_,s.COLOR_ATTACHMENT0,st,0);m(_)&&p(st),e.unbindTexture()}E.depthBuffer&&Tt(E)}function Wt(E){let _=E.textures;for(let z=0,$=_.length;z<$;z++){let K=_[z];if(m(K)){let q=S(E),xt=i.get(K).__webglTexture;e.bindTexture(q,xt),p(q),e.unbindTexture()}}}let xe=[],L=[];function Oe(E){if(E.samples>0){if(Vt(E)===!1){let _=E.textures,z=E.width,$=E.height,K=s.COLOR_BUFFER_BIT,q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(E),st=_.length>1;if(st)for(let at=0;at<_.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let at=0;at<_.length;at++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[at]);let Ot=i.get(_[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ot,0)}s.blitFramebuffer(0,0,z,$,0,0,z,$,K,s.NEAREST),l===!0&&(xe.length=0,L.length=0,xe.push(s.COLOR_ATTACHMENT0+at),E.depthBuffer&&E.resolveDepthBuffer===!1&&(xe.push(q),L.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let at=0;at<_.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,xt.__webglColorRenderbuffer[at]);let Ot=i.get(_[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function Ht(E){return Math.min(n.maxSamples,E.samples)}function Vt(E){let _=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Et(E){let _=o.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function ee(E,_){let z=E.colorSpace,$=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==$s&&z!==wn&&(qt.getTransfer(z)===te?($!==mi||K!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function St(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Pt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Vt}function X0(s,t){function e(i,n=wn){let r,o=qt.getTransfer(n);if(i===Ui)return s.UNSIGNED_BYTE;if(i===Bc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Hc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return s.BYTE;if(i===Lu)return s.SHORT;if(i===Mr)return s.UNSIGNED_SHORT;if(i===Oc)return s.INT;if(i===is)return s.UNSIGNED_INT;if(i===Wi)return s.FLOAT;if(i===ze)return s.HALF_FLOAT;if(i===Nu)return s.ALPHA;if(i===ku)return s.RGB;if(i===mi)return s.RGBA;if(i===zu)return s.LUMINANCE;if(i===Fu)return s.LUMINANCE_ALPHA;if(i===Ls)return s.DEPTH_COMPONENT;if(i===Pn)return s.DEPTH_STENCIL;if(i===qs)return s.RED;if(i===Vc)return s.RED_INTEGER;if(i===Ou)return s.RG;if(i===Gc)return s.RG_INTEGER;if(i===Wc)return s.RGBA_INTEGER;if(i===Co||i===Po||i===Io||i===Do)if(o===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Cl||i===Pl||i===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Ll||i===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dl||i===Ll)return o===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===kl||i===zl||i===Fl||i===Ol||i===Bl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===$l||i===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lo||i===Zl||i===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Lo)return o===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bu||i===Jl||i===jl||i===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var gc=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},gi=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},q0={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y0=`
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

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new li,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ue({vertexShader:$0,fragmentShader:Y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vc=class extends In{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new xc,m=e.getContextAttributes(),p=null,S=null,M=[],v=[],I=new ft,T=null,A=new Ne;A.viewport=new he;let C=new Ne;C.viewport=new he;let b=[A,C],y=new gc,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=M[X];return tt===void 0&&(tt=new _r,M[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=M[X];return tt===void 0&&(tt=new _r,M[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=M[X];return tt===void 0&&(tt=new _r,M[X]=tt),tt.getHandSpace()};function F(X){let tt=v.indexOf(X.inputSource);if(tt===-1)return;let pt=M[tt];pt!==void 0&&(pt.update(X.inputSource,X.frame,c||o),pt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Z);for(let X=0;X<M.length;X++){let tt=v[X];tt!==null&&(v[X]=null,M[X].disconnect(tt))}R=null,k=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,S=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),n.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ce(f.framebufferWidth,f.framebufferHeight,{format:mi,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,pt=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Pn:Ls,pt=m.stencil?Cn:is);let bt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(bt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Ce(d.textureWidth,d.textureHeight,{format:mi,type:Ui,depthTexture:new Vs(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Yt.setContext(n),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(X){for(let tt=0;tt<X.removed.length;tt++){let pt=X.removed[tt],it=v.indexOf(pt);it>=0&&(v[it]=null,M[it].disconnect(pt))}for(let tt=0;tt<X.added.length;tt++){let pt=X.added[tt],it=v.indexOf(pt);if(it===-1){for(let Tt=0;Tt<M.length;Tt++)if(Tt>=v.length){v.push(pt),it=Tt;break}else if(v[Tt]===null){v[Tt]=pt,it=Tt;break}if(it===-1)break}let bt=M[it];bt&&bt.connect(pt)}}let W=new P,j=new P;function V(X,tt,pt){W.setFromMatrixPosition(tt.matrixWorld),j.setFromMatrixPosition(pt.matrixWorld);let it=W.distanceTo(j),bt=tt.projectionMatrix.elements,Tt=pt.projectionMatrix.elements,Pt=bt[14]/(bt[10]-1),me=bt[14]/(bt[10]+1),Wt=(bt[9]+1)/bt[5],xe=(bt[9]-1)/bt[5],L=(bt[8]-1)/bt[0],Oe=(Tt[8]+1)/Tt[0],Ht=Pt*L,Vt=Pt*Oe,Et=it/(-L+Oe),ee=Et*-L;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ee),X.translateZ(Et),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),bt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let St=Pt+Et,E=me+Et,_=Ht-ee,z=Vt+(it-ee),$=Wt*me/E*St,K=xe*me/E*St;X.projectionMatrix.makePerspective(_,z,$,K,St,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let tt=X.near,pt=X.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),y.near=C.near=A.near=tt,y.far=C.far=A.far=pt,(R!==y.near||k!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,k=y.far),A.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,y.layers.mask=A.layers.mask|C.layers.mask;let it=X.parent,bt=y.cameras;Q(y,it);for(let Tt=0;Tt<bt.length;Tt++)Q(bt[Tt],it);bt.length===2?V(y,A,C):y.projectionMatrix.copy(A.projectionMatrix),ot(X,y,it)};function ot(X,tt,pt){pt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(pt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ic*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let gt=null;function Dt(X,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let it=!1;pt.length!==y.cameras.length&&(y.cameras.length=0,it=!0);for(let Tt=0;Tt<pt.length;Tt++){let Pt=pt[Tt],me=null;if(f!==null)me=f.getViewport(Pt);else{let xe=u.getViewSubImage(d,Pt);me=xe.viewport,Tt===0&&(t.setRenderTargetTextures(S,xe.colorTexture,d.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(S))}let Wt=b[Tt];Wt===void 0&&(Wt=new Ne,Wt.layers.enable(Tt),Wt.viewport=new he,b[Tt]=Wt),Wt.matrix.fromArray(Pt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Pt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(me.x,me.y,me.width,me.height),Tt===0&&(y.matrix.copy(Wt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),it===!0&&y.cameras.push(Wt)}let bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Tt=u.getDepthInformation(pt[0]);Tt&&Tt.isValid&&Tt.texture&&x.init(t,Tt,n.renderState)}}for(let pt=0;pt<M.length;pt++){let it=v[pt],bt=M[pt];it!==null&&bt!==void 0&&bt.update(it,tt,c||o)}gt&&gt(X,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Yt=new qu;Yt.setAnimationLoop(Dt),this.setAnimationLoop=function(X){gt=X},this.dispose=function(){}}},jn=new qe,Z0=new Gt;function K0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,S,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),M=S.envMap,v=S.envMapRotation;M&&(m.envMap.value=M,jn.copy(v),jn.x*=-1,jn.y*=-1,jn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),m.envMapRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(jn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function J0(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let v=M.program;i.uniformBlockBinding(S,v)}function c(S,M){let v=n[S.id];v===void 0&&(g(S),v=h(S),n[S.id]=v,S.addEventListener("dispose",m));let I=M.program;i.updateUBOMapping(S,I);let T=t.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){let M=u();S.__bindingPointIndex=M;let v=s.createBuffer(),I=S.__size,T=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,I,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let M=n[S.id],v=S.uniforms,I=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,A=v.length;T<A;T++){let C=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,y=C.length;b<y;b++){let R=C[b];if(f(R,T,b,I)===!0){let k=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],G=0;for(let Z=0;Z<F.length;Z++){let W=F[Z],j=x(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,k+G,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,M,v,I){let T=S.value,A=M+"_"+v;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let C=I[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return I[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(S){let M=S.uniforms,v=0,I=16;for(let A=0,C=M.length;A<C;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,R=b.length;y<R;y++){let k=b[y],F=Array.isArray(k.value)?k.value:[k.value];for(let G=0,Z=F.length;G<Z;G++){let W=F[G],j=x(W),V=v%I,Q=V%j.boundary,ot=V+Q;v+=Q,ot!==0&&I-ot<j.storage&&(v+=I-ot),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=j.storage}}}let T=v%I;return T>0&&(v+=I-T),S.__size=v,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function p(){for(let S in n)s.deleteBuffer(n[S]);o=[],n={},r={}}return{bind:l,update:c,dispose:p}}var Wo=class{constructor(t={}){let{canvas:e=jd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Tn,this.toneMappingExposure=1;let v=this,I=!1,T=0,A=0,C=null,b=-1,y=null,R=new he,k=new he,F=null,G=new mt(0),Z=0,W=e.width,j=e.height,V=1,Q=null,ot=null,gt=new he(0,0,W,j),Dt=new he(0,0,W,j),Yt=!1,X=new Sr,tt=!1,pt=!1,it=new Gt,bt=new Gt,Tt=new P,Pt=new he,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function xe(){return C===null?V:1}let L=i;function Oe(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),L===null){let U="webgl2";if(L=Oe(U,w),L===null)throw Oe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ht,Vt,Et,ee,St,E,_,z,$,K,q,xt,st,at,Ot,J,ut,At,Rt,dt,Xt,It,Zt,D;function nt(){Ht=new fg(L),Ht.init(),It=new X0(L,Ht),Vt=new ag(L,Ht,t,It),Et=new V0(L,Ht),Vt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),ee=new gg(L),St=new C0,E=new W0(L,Ht,Et,St,Vt,It,ee),_=new cg(v),z=new dg(v),$=new wf(L),Zt=new rg(L,$),K=new pg(L,$,ee,Zt),q=new vg(L,K,$,ee),Rt=new xg(L,Vt,E),J=new lg(St),xt=new R0(v,_,z,Ht,Vt,Zt,J),st=new K0(v,St),at=new I0,Ot=new z0(Ht),At=new sg(v,_,z,Et,q,f,l),ut=new B0(v,q,Vt),D=new J0(L,ee,Vt,Et),dt=new og(L,Ht,ee),Xt=new mg(L,Ht,ee),ee.programs=xt.programs,v.capabilities=Vt,v.extensions=Ht,v.properties=St,v.renderLists=at,v.shadowMap=ut,v.state=Et,v.info=ee}nt();let H=new vc(v,L);this.xr=H,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(W,j,!1))},this.getSize=function(w){return w.set(W,j)},this.setSize=function(w,U,O=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,j=U,e.width=Math.floor(w*V),e.height=Math.floor(U*V),O===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(W*V,j*V).floor()},this.setDrawingBufferSize=function(w,U,O){W=w,j=U,V=O,e.width=Math.floor(w*O),e.height=Math.floor(U*O),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,U,O,B){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,U,O,B),Et.viewport(R.copy(gt).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,U,O,B){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,U,O,B),Et.scissor(k.copy(Dt).multiplyScalar(V).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(w){Et.setScissorTest(Yt=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(w=!0,U=!0,O=!0){let B=0;if(w){let N=!1;if(C!==null){let et=C.texture.format;N=et===Wc||et===Gc||et===Vc}if(N){let et=C.texture.type,ct=et===Ui||et===is||et===Mr||et===Cn||et===Bc||et===Hc,yt=At.getClearColor(),_t=At.getClearAlpha(),Lt=yt.r,kt=yt.g,Mt=yt.b;ct?(g[0]=Lt,g[1]=kt,g[2]=Mt,g[3]=_t,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Lt,x[1]=kt,x[2]=Mt,x[3]=_t,L.clearBufferiv(L.COLOR,0,x))}else B|=L.COLOR_BUFFER_BIT}U&&(B|=L.DEPTH_BUFFER_BIT),O&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),at.dispose(),Ot.dispose(),St.dispose(),_.dispose(),z.dispose(),q.dispose(),Zt.dispose(),D.dispose(),xt.dispose(),H.dispose(),H.removeEventListener("sessionstart",eh),H.removeEventListener("sessionend",ih),Fn.stop()};function Y(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=ee.autoReset,U=ut.enabled,O=ut.autoUpdate,B=ut.needsUpdate,N=ut.type;nt(),ee.autoReset=w,ut.enabled=U,ut.autoUpdate=O,ut.needsUpdate=B,ut.type=N}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){let U=w.target;U.removeEventListener("dispose",Nt),Se(U)}function Se(w){Be(w),St.remove(w)}function Be(w){let U=St.get(w).programs;U!==void 0&&(U.forEach(function(O){xt.releaseProgram(O)}),w.isShaderMaterial&&xt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,O,B,N,et){U===null&&(U=me);let ct=N.isMesh&&N.matrixWorld.determinant()<0,yt=ud(w,U,O,B,N);Et.setMaterial(B,ct);let _t=O.index,Lt=1;if(B.wireframe===!0){if(_t=K.getWireframeAttribute(O),_t===void 0)return;Lt=2}let kt=O.drawRange,Mt=O.attributes.position,Kt=kt.start*Lt,ge=(kt.start+kt.count)*Lt;et!==null&&(Kt=Math.max(Kt,et.start*Lt),ge=Math.min(ge,(et.start+et.count)*Lt)),_t!==null?(Kt=Math.max(Kt,0),ge=Math.min(ge,_t.count)):Mt!=null&&(Kt=Math.max(Kt,0),ge=Math.min(ge,Mt.count));let ve=ge-Kt;if(ve<0||ve===1/0)return;Zt.setup(N,B,yt,O,_t);let ii,jt=dt;if(_t!==null&&(ii=$.get(_t),jt=Xt,jt.setIndex(ii)),N.isMesh)B.wireframe===!0?(Et.setLineWidth(B.wireframeLinewidth*xe()),jt.setMode(L.LINES)):jt.setMode(L.TRIANGLES);else if(N.isLine){let wt=B.linewidth;wt===void 0&&(wt=1),Et.setLineWidth(wt*xe()),N.isLineSegments?jt.setMode(L.LINES):N.isLineLoop?jt.setMode(L.LINE_LOOP):jt.setMode(L.LINE_STRIP)}else N.isPoints?jt.setMode(L.POINTS):N.isSprite&&jt.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)jt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let wt=N._multiDrawStarts,Zi=N._multiDrawCounts,Qt=N._multiDrawCount,Ti=_t?$.get(_t).bytesPerElement:1,os=St.get(B).currentProgram.getUniforms();for(let hi=0;hi<Qt;hi++)os.setValue(L,"_gl_DrawID",hi),jt.render(wt[hi]/Ti,Zi[hi])}else if(N.isInstancedMesh)jt.renderInstances(Kt,ve,N.count);else if(O.isInstancedBufferGeometry){let wt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Zi=Math.min(O.instanceCount,wt);jt.renderInstances(Kt,ve,Zi)}else jt.render(Kt,ve)};function ie(w,U,O){w.transparent===!0&&w.side===ai&&w.forceSinglePass===!1?(w.side=We,w.needsUpdate=!0,$r(w,U,O),w.side=Rn,w.needsUpdate=!0,$r(w,U,O),w.side=ai):$r(w,U,O)}this.compile=function(w,U,O=null){O===null&&(O=w),p=Ot.get(O),p.init(U),M.push(p),O.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==O&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let B=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let et=N.material;if(et)if(Array.isArray(et))for(let ct=0;ct<et.length;ct++){let yt=et[ct];ie(yt,O,N),B.add(yt)}else ie(et,O,N),B.add(et)}),M.pop(),p=null,B},this.compileAsync=function(w,U,O=null){let B=this.compile(w,U,O);return new Promise(N=>{function et(){if(B.forEach(function(ct){St.get(ct).currentProgram.isReady()&&B.delete(ct)}),B.size===0){N(w);return}setTimeout(et,10)}Ht.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Ei=null;function Yi(w){Ei&&Ei(w)}function eh(){Fn.stop()}function ih(){Fn.start()}let Fn=new qu;Fn.setAnimationLoop(Yi),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(w){Ei=w,H.setAnimationLoop(w),w===null?Fn.stop():Fn.start()},H.addEventListener("sessionstart",eh),H.addEventListener("sessionend",ih),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(U),U=H.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,U,C),p=Ot.get(w,M.length),p.init(U),M.push(p),bt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(bt),pt=this.localClippingEnabled,tt=J.init(this.clippingPlanes,pt),m=at.get(w,S.length),m.init(),S.push(m),H.enabled===!0&&H.isPresenting===!0){let et=v.xr.getDepthSensingMesh();et!==null&&Ca(et,U,-1/0,v.sortObjects)}Ca(w,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,ot),Wt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Wt&&At.addToRenderList(m,w),this.info.render.frame++,tt===!0&&J.beginShadows();let O=p.state.shadowsArray;ut.render(O,w,U),tt===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let et=U.cameras;if(N.length>0)for(let ct=0,yt=et.length;ct<yt;ct++){let _t=et[ct];sh(B,N,w,_t)}Wt&&At.render(w);for(let ct=0,yt=et.length;ct<yt;ct++){let _t=et[ct];nh(m,w,_t,_t.viewport)}}else N.length>0&&sh(B,N,w,U),Wt&&At.render(w),nh(m,w,U);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(v,w,U),Zt.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],tt===!0&&J.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ca(w,U,O,B){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)O=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){B&&Pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(bt);let ct=q.update(w),yt=w.material;yt.visible&&m.push(w,ct,yt,O,Pt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let ct=q.update(w),yt=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pt.copy(w.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Pt.copy(ct.boundingSphere.center)),Pt.applyMatrix4(w.matrixWorld).applyMatrix4(bt)),Array.isArray(yt)){let _t=ct.groups;for(let Lt=0,kt=_t.length;Lt<kt;Lt++){let Mt=_t[Lt],Kt=yt[Mt.materialIndex];Kt&&Kt.visible&&m.push(w,ct,Kt,O,Pt.z,Mt)}}else yt.visible&&m.push(w,ct,yt,O,Pt.z,null)}}let et=w.children;for(let ct=0,yt=et.length;ct<yt;ct++)Ca(et[ct],U,O,B)}function nh(w,U,O,B){let N=w.opaque,et=w.transmissive,ct=w.transparent;p.setupLightsView(O),tt===!0&&J.setGlobalState(v.clippingPlanes,O),B&&Et.viewport(R.copy(B)),N.length>0&&qr(N,U,O),et.length>0&&qr(et,U,O),ct.length>0&&qr(ct,U,O),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function sh(w,U,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new Ce(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?ze:Ui,minFilter:cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let et=p.state.transmissionRenderTarget[B.id],ct=B.viewport||R;et.setSize(ct.z,ct.w);let yt=v.getRenderTarget();v.setRenderTarget(et),v.getClearColor(G),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&At.render(O);let _t=v.toneMapping;v.toneMapping=Tn;let Lt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),tt===!0&&J.setGlobalState(v.clippingPlanes,B),qr(w,O,B),E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Mt=0,Kt=U.length;Mt<Kt;Mt++){let ge=U[Mt],ve=ge.object,ii=ge.geometry,jt=ge.material,wt=ge.group;if(jt.side===ai&&ve.layers.test(B.layers)){let Zi=jt.side;jt.side=We,jt.needsUpdate=!0,rh(ve,O,B,ii,jt,wt),jt.side=Zi,jt.needsUpdate=!0,kt=!0}}kt===!0&&(E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et))}v.setRenderTarget(yt),v.setClearColor(G,Z),Lt!==void 0&&(B.viewport=Lt),v.toneMapping=_t}function qr(w,U,O){let B=U.isScene===!0?U.overrideMaterial:null;for(let N=0,et=w.length;N<et;N++){let ct=w[N],yt=ct.object,_t=ct.geometry,Lt=B===null?ct.material:B,kt=ct.group;yt.layers.test(O.layers)&&rh(yt,U,O,_t,Lt,kt)}}function rh(w,U,O,B,N,et){w.onBeforeRender(v,U,O,B,N,et),w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(v,U,O,B,w,et),N.transparent===!0&&N.side===ai&&N.forceSinglePass===!1?(N.side=We,N.needsUpdate=!0,v.renderBufferDirect(O,U,B,N,w,et),N.side=Rn,N.needsUpdate=!0,v.renderBufferDirect(O,U,B,N,w,et),N.side=ai):v.renderBufferDirect(O,U,B,N,w,et),w.onAfterRender(v,U,O,B,N,et)}function $r(w,U,O){U.isScene!==!0&&(U=me);let B=St.get(w),N=p.state.lights,et=p.state.shadowsArray,ct=N.state.version,yt=xt.getParameters(w,N.state,et,U,O),_t=xt.getProgramCacheKey(yt),Lt=B.programs;B.environment=w.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(w.isMeshStandardMaterial?z:_).get(w.envMap||B.environment),B.envMapRotation=B.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",Nt),Lt=new Map,B.programs=Lt);let kt=Lt.get(_t);if(kt!==void 0){if(B.currentProgram===kt&&B.lightsStateVersion===ct)return ah(w,yt),kt}else yt.uniforms=xt.getUniforms(w),w.onBeforeCompile(yt,v),kt=xt.acquireProgram(yt,_t),Lt.set(_t,kt),B.uniforms=yt.uniforms;let Mt=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=J.uniform),ah(w,yt),B.needsLights=fd(w),B.lightsStateVersion=ct,B.needsLights&&(Mt.ambientLightColor.value=N.state.ambient,Mt.lightProbe.value=N.state.probe,Mt.directionalLights.value=N.state.directional,Mt.directionalLightShadows.value=N.state.directionalShadow,Mt.spotLights.value=N.state.spot,Mt.spotLightShadows.value=N.state.spotShadow,Mt.rectAreaLights.value=N.state.rectArea,Mt.ltc_1.value=N.state.rectAreaLTC1,Mt.ltc_2.value=N.state.rectAreaLTC2,Mt.pointLights.value=N.state.point,Mt.pointLightShadows.value=N.state.pointShadow,Mt.hemisphereLights.value=N.state.hemi,Mt.directionalShadowMap.value=N.state.directionalShadowMap,Mt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Mt.spotShadowMap.value=N.state.spotShadowMap,Mt.spotLightMatrix.value=N.state.spotLightMatrix,Mt.spotLightMap.value=N.state.spotLightMap,Mt.pointShadowMap.value=N.state.pointShadowMap,Mt.pointShadowMatrix.value=N.state.pointShadowMatrix),B.currentProgram=kt,B.uniformsList=null,kt}function oh(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Ns.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function ah(w,U){let O=St.get(w);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function ud(w,U,O,B,N){U.isScene!==!0&&(U=me),E.resetTextureUnits();let et=U.fog,ct=B.isMeshStandardMaterial?U.environment:null,yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$s,_t=(B.isMeshStandardMaterial?z:_).get(B.envMap||ct),Lt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,kt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Mt=!!O.morphAttributes.position,Kt=!!O.morphAttributes.normal,ge=!!O.morphAttributes.color,ve=Tn;B.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ve=v.toneMapping);let ii=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,jt=ii!==void 0?ii.length:0,wt=St.get(B),Zi=p.state.lights;if(tt===!0&&(pt===!0||w!==y)){let Mi=w===y&&B.id===b;J.setState(B,w,Mi)}let Qt=!1;B.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Zi.state.version||wt.outputColorSpace!==yt||N.isBatchedMesh&&wt.batching===!1||!N.isBatchedMesh&&wt.batching===!0||N.isBatchedMesh&&wt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&wt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&wt.instancing===!1||!N.isInstancedMesh&&wt.instancing===!0||N.isSkinnedMesh&&wt.skinning===!1||!N.isSkinnedMesh&&wt.skinning===!0||N.isInstancedMesh&&wt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&wt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&wt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&wt.instancingMorph===!1&&N.morphTexture!==null||wt.envMap!==_t||B.fog===!0&&wt.fog!==et||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==Lt||wt.vertexTangents!==kt||wt.morphTargets!==Mt||wt.morphNormals!==Kt||wt.morphColors!==ge||wt.toneMapping!==ve||wt.morphTargetsCount!==jt)&&(Qt=!0):(Qt=!0,wt.__version=B.version);let Ti=wt.currentProgram;Qt===!0&&(Ti=$r(B,U,N));let os=!1,hi=!1,Js=!1,ye=Ti.getUniforms(),Oi=wt.uniforms;if(Et.useProgram(Ti.program)&&(os=!0,hi=!0,Js=!0),B.id!==b&&(b=B.id,hi=!0),os||y!==w){Et.buffers.depth.getReversed()?(it.copy(w.projectionMatrix),tf(it),ef(it),ye.setValue(L,"projectionMatrix",it)):ye.setValue(L,"projectionMatrix",w.projectionMatrix),ye.setValue(L,"viewMatrix",w.matrixWorldInverse);let fn=ye.map.cameraPosition;fn!==void 0&&fn.setValue(L,Tt.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&ye.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ye.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,hi=!0,Js=!0)}if(N.isSkinnedMesh){ye.setOptional(L,N,"bindMatrix"),ye.setOptional(L,N,"bindMatrixInverse");let Mi=N.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),ye.setValue(L,"boneTexture",Mi.boneTexture,E))}N.isBatchedMesh&&(ye.setOptional(L,N,"batchingTexture"),ye.setValue(L,"batchingTexture",N._matricesTexture,E),ye.setOptional(L,N,"batchingIdTexture"),ye.setValue(L,"batchingIdTexture",N._indirectTexture,E),ye.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&ye.setValue(L,"batchingColorTexture",N._colorsTexture,E));let js=O.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0)&&Rt.update(N,O,Ti),(hi||wt.receiveShadow!==N.receiveShadow)&&(wt.receiveShadow=N.receiveShadow,ye.setValue(L,"receiveShadow",N.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Oi.envMap.value=_t,Oi.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(Oi.envMapIntensity.value=U.environmentIntensity),hi&&(ye.setValue(L,"toneMappingExposure",v.toneMappingExposure),wt.needsLights&&dd(Oi,Js),et&&B.fog===!0&&st.refreshFogUniforms(Oi,et),st.refreshMaterialUniforms(Oi,B,V,j,p.state.transmissionRenderTarget[w.id]),Ns.upload(L,oh(wt),Oi,E)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ns.upload(L,oh(wt),Oi,E),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ye.setValue(L,"center",N.center),ye.setValue(L,"modelViewMatrix",N.modelViewMatrix),ye.setValue(L,"normalMatrix",N.normalMatrix),ye.setValue(L,"modelMatrix",N.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Mi=B.uniformsGroups;for(let fn=0,pn=Mi.length;fn<pn;fn++){let lh=Mi[fn];D.update(lh,Ti),D.bind(lh,Ti)}}return Ti}function dd(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function fd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,U,O){St.get(w.texture).__webglTexture=U,St.get(w.depthTexture).__webglTexture=O;let B=St.get(w);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let O=St.get(w);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,O=0){C=w,T=U,A=O;let B=!0,N=null,et=!1,ct=!1;if(w){let _t=St.get(w);if(_t.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(L.FRAMEBUFFER,null),B=!1;else if(_t.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(_t.__hasExternalTextures)E.rebindTextures(w,St.get(w.texture).__webglTexture,St.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Mt=w.depthTexture;if(_t.__boundDepthTexture!==Mt){if(Mt!==null&&St.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ct=!0);let kt=St.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?N=kt[U][O]:N=kt[U],et=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?N=St.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[O]:N=kt,R.copy(w.viewport),k.copy(w.scissor),F=w.scissorTest}else R.copy(gt).multiplyScalar(V).floor(),k.copy(Dt).multiplyScalar(V).floor(),F=Yt;if(Et.bindFramebuffer(L.FRAMEBUFFER,N)&&B&&Et.drawBuffers(w,N),Et.viewport(R),Et.scissor(k),Et.setScissorTest(F),et){let _t=St.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,O)}else if(ct){let _t=St.get(w.texture),Lt=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.__webglTexture,O||0,Lt)}b=-1},this.readRenderTargetPixels=function(w,U,O,B,N,et,ct){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(yt=yt[ct]),yt){Et.bindFramebuffer(L.FRAMEBUFFER,yt);try{let _t=w.texture,Lt=_t.format,kt=_t.type;if(!Vt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-B&&O>=0&&O<=w.height-N&&L.readPixels(U,O,B,N,It.convert(Lt),It.convert(kt),et)}finally{let _t=C!==null?St.get(C).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(w,U,O,B,N,et,ct){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ct!==void 0&&(yt=yt[ct]),yt){let _t=w.texture,Lt=_t.format,kt=_t.type;if(!Vt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-B&&O>=0&&O<=w.height-N){Et.bindFramebuffer(L.FRAMEBUFFER,yt);let Mt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),L.readPixels(U,O,B,N,It.convert(Lt),It.convert(kt),0);let Kt=C!==null?St.get(C).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,Kt);let ge=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Qd(L,ge,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(Mt),L.deleteSync(ge),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,O=0){w.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let B=Math.pow(2,-O),N=Math.floor(w.image.width*B),et=Math.floor(w.image.height*B),ct=U!==null?U.x:0,yt=U!==null?U.y:0;E.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,O,0,0,ct,yt,N,et),Et.unbindTexture()},this.copyTextureToTexture=function(w,U,O=null,B=null,N=0){w.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,O=null);let et,ct,yt,_t,Lt,kt,Mt,Kt,ge,ve=w.isCompressedTexture?w.mipmaps[N]:w.image;O!==null?(et=O.max.x-O.min.x,ct=O.max.y-O.min.y,yt=O.isBox3?O.max.z-O.min.z:1,_t=O.min.x,Lt=O.min.y,kt=O.isBox3?O.min.z:0):(et=ve.width,ct=ve.height,yt=ve.depth||1,_t=0,Lt=0,kt=0),B!==null?(Mt=B.x,Kt=B.y,ge=B.z):(Mt=0,Kt=0,ge=0);let ii=It.convert(U.format),jt=It.convert(U.type),wt;U.isData3DTexture?(E.setTexture3D(U,0),wt=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),wt=L.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let Zi=L.getParameter(L.UNPACK_ROW_LENGTH),Qt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ti=L.getParameter(L.UNPACK_SKIP_PIXELS),os=L.getParameter(L.UNPACK_SKIP_ROWS),hi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ve.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ve.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_t),L.pixelStorei(L.UNPACK_SKIP_ROWS,Lt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,kt);let Js=w.isDataArrayTexture||w.isData3DTexture,ye=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Oi=St.get(w),js=St.get(U),Mi=St.get(Oi.__renderTarget),fn=St.get(js.__renderTarget);Et.bindFramebuffer(L.READ_FRAMEBUFFER,Mi.__webglFramebuffer),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let pn=0;pn<yt;pn++)Js&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(w).__webglTexture,N,kt+pn),w.isDepthTexture?(ye&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(U).__webglTexture,N,ge+pn),L.blitFramebuffer(_t,Lt,et,ct,Mt,Kt,et,ct,L.DEPTH_BUFFER_BIT,L.NEAREST)):ye?L.copyTexSubImage3D(wt,N,Mt,Kt,ge+pn,_t,Lt,et,ct):L.copyTexSubImage2D(wt,N,Mt,Kt,ge+pn,_t,Lt,et,ct);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ye?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(wt,N,Mt,Kt,ge,et,ct,yt,ii,jt,ve.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(wt,N,Mt,Kt,ge,et,ct,yt,ii,ve.data):L.texSubImage3D(wt,N,Mt,Kt,ge,et,ct,yt,ii,jt,ve):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,N,Mt,Kt,et,ct,ii,jt,ve.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,N,Mt,Kt,ve.width,ve.height,ii,ve.data):L.texSubImage2D(L.TEXTURE_2D,N,Mt,Kt,et,ct,ii,jt,ve);L.pixelStorei(L.UNPACK_ROW_LENGTH,Zi),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ti),L.pixelStorei(L.UNPACK_SKIP_ROWS,os),L.pixelStorei(L.UNPACK_SKIP_IMAGES,hi),N===0&&U.generateMipmaps&&L.generateMipmap(wt),Et.unbindTexture()},this.copyTextureToTexture3D=function(w,U,O=null,B=null,N=0){return w.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,O,B,N)},this.initRenderTarget=function(w){St.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),Et.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,Et.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var Xo=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Er=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Je=new P,Tr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ar=class extends ki{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},As,ur=new P,Rs=new P,Cs=new P,Ps=new ft,dr=new ft,Ju=new Gt,bo=new P,fr=new P,wo=new P,yu=new ft,dl=new ft,_u=new ft,$o=class extends _e{constructor(t=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qo(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Tr(i,3,0,!1)),As.setAttribute("uv",new Tr(i,2,3,!1))}this.geometry=As,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;So(bo.set(-.5,-.5,0),Cs,o,Rs,n,r),So(fr.set(.5,-.5,0),Cs,o,Rs,n,r),So(wo.set(.5,.5,0),Cs,o,Rs,n,r),yu.set(0,0),dl.set(1,0),_u.set(1,1);let a=t.ray.intersectTriangle(bo,fr,wo,!1,ur);if(a===null&&(So(fr.set(-.5,.5,0),Cs,o,Rs,n,r),dl.set(0,1),a=t.ray.intersectTriangle(bo,wo,fr,!1,ur),a===null))return;let l=t.ray.origin.distanceTo(ur);l<t.near||l>t.far||e.push({distance:l,point:ur.clone(),uv:Sn.getInterpolation(ur,bo,fr,wo,yu,dl,_u,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function So(s,t,e,i,n,r){Ps.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(dr.x=r*Ps.x-n*Ps.y,dr.y=n*Ps.x+r*Ps.y):dr.copy(Ps),s.copy(t),s.x+=dr.x,s.y+=dr.y,s.applyMatrix4(Ju)}var Xi=class extends li{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Xe,h=Xe,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends Te{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new Gt,Mu=new Gt,Eo=[],bu=new Ni,j0=new Gt,pr=new ae,mr=new Dn,zi=class extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,j0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),bu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),mr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(i),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Is),Mu.multiplyMatrices(i,Is),pr.matrixWorld=Mu,pr.raycast(t,Eo);for(let o=0,a=Eo.length;o<a;o++){let l=Eo[o];l.instanceId=r,l.object=this,e.push(l)}Eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(n*this.count),n,this.count,qs,Wi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cr=class extends ki{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yo=new P,Zo=new P,wu=new Gt,gr=new br,To=new Dn,fl=new P,Su=new P,Ko=class extends _e{constructor(t=new fe,e=new Cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Yo.fromBufferAttribute(e,n-1),Zo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Yo.distanceTo(Zo);t.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(n),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;wu.copy(n).invert(),gr.copy(t.ray).applyMatrix4(wu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),S=h.getX(x+1),M=Ao(this,t,gr,l,p,S);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Ao(this,t,gr,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Ao(this,t,gr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Ao(this,t,gr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ao(s,t,e,i,n,r){let o=s.geometry.attributes.position;if(Yo.fromBufferAttribute(o,n),Zo.fromBufferAttribute(o,r),e.distanceSqToSegment(Yo,Zo,fl,Su)>i)return;fl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(fl);if(!(l<t.near||l>t.far))return{distance:l,point:Su.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}var Jo=class extends li{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jo=class s extends fe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(a,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pe=class s extends fe{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(f,2));function S(){let v=new P,I=new P,T=0,A=(e-t)/i;for(let C=0;C<=r;C++){let b=[],y=C/r,R=y*(e-t)+t;for(let k=0;k<=n;k++){let F=k/n,G=F*l+a,Z=Math.sin(G),W=Math.cos(G);I.x=R*Z,I.y=-y*i+m,I.z=R*W,u.push(I.x,I.y,I.z),v.set(Z,A,W).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-y),b.push(g++)}x.push(b)}for(let C=0;C<n;C++)for(let b=0;b<r;b++){let y=x[b][C],R=x[b+1][C],k=x[b+1][C+1],F=x[b][C+1];(t>0||b!==0)&&(h.push(y,R,F),T+=3),(e>0||b!==r-1)&&(h.push(R,k,F),T+=3)}c.addGroup(p,T,0),p+=T}function M(v){let I=g,T=new ft,A=new P,C=0,b=v===!0?t:e,y=v===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let R=g;for(let k=0;k<=n;k++){let G=k/n*l+a,Z=Math.cos(G),W=Math.sin(G);A.x=b*W,A.y=m*y,A.z=b*Z,u.push(A.x,A.y,A.z),d.push(0,y,0),T.x=Z*.5+.5,T.y=W*.5*y+.5,f.push(T.x,T.y),g++}for(let k=0;k<n;k++){let F=I+k,G=R+k;v===!0?h.push(G,G+1,F):h.push(G+1,G,F),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_i=class s extends pe{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pr=class s extends fe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new P,v=new P,I=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],v),f(e[T+2],I),l(M,v,I,S)}function l(S,M,v,I){let T=I+1,A=[];for(let C=0;C<=T;C++){A[C]=[];let b=S.clone().lerp(v,C/T),y=M.clone().lerp(v,C/T),R=T-C;for(let k=0;k<=R;k++)k===0&&C===T?A[C][k]=b:A[C][k]=b.clone().lerp(y,k/R)}for(let C=0;C<T;C++)for(let b=0;b<2*(T-C)-1;b++){let y=Math.floor(b/2);b%2===0?(d(A[C][y+1]),d(A[C+1][y]),d(A[C][y])):(d(A[C][y+1]),d(A[C+1][y+1]),d(A[C+1][y]))}}function c(S){let M=new P;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(S),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let S=new P;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let v=m(S)/2/Math.PI+.5,I=p(S)/Math.PI+.5;o.push(v,1-I)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let M=o[S+0],v=o[S+2],I=o[S+4],T=Math.max(M,v,I),A=Math.min(M,v,I);T>.9&&A<.1&&(M<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),I<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,M){let v=S*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){let S=new P,M=new P,v=new P,I=new P,T=new ft,A=new ft,C=new ft;for(let b=0,y=0;b<r.length;b+=9,y+=6){S.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),I.copy(S).add(M).add(v).divideScalar(3);let R=m(I);x(T,y+0,S,R),x(A,y+2,M,R),x(C,y+4,v,R)}}function x(S,M,v,I){I<0&&S.x===1&&(o[M]=S.x-1),v.x===0&&v.z===0&&(o[M]=I/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Ln=class s extends Pr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Un=class s extends Pr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Gs=class s extends Pr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Qo=class s extends fe{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/n,f=new P,g=new ft;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let S=p+m,M=S,v=S+i+1,I=S+i+2,T=S+1;a.push(M,v,T),a.push(v,I,T)}}this.setIndex(a),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ke=class s extends fe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let S=[],M=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){let T=I/e;u.x=-t*Math.cos(n+T*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(n+T*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+v,1-M),S.push(c++)}h.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){let M=h[p][S+1],v=h[p][S],I=h[p+1][S],T=h[p+1][S+1];(p!==0||o>0)&&f.push(M,v,T),(p!==i-1||l<Math.PI)&&f.push(v,I,T)}this.setIndex(f),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ir=class s extends fe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){let x=g/n*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){let x=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,S=(n+1)*f+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ta=class extends ue{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},dn=class extends ki{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ea=class extends ki{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Nn=class extends ki{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ro(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Q0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ws=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends Ws{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eh:r=t,a=2*e-i;break;case Th:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:o=t,l=2*i-e;break;case Th:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+S*o[c+I]+M*o[l+I]+v*o[u+I];return r}},_c=class extends Ws{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Mc=class extends Ws{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Fi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Uo:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Q0(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===za,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=tc;var ns=class extends Fi{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Uo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Fi{};bc.prototype.ValueTypeName="color";var wc=class extends Fi{};wc.prototype.ValueTypeName="number";var Sc=class extends Ws{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)xi.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends Fi{InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Fi{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Uo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Fi{};Ec.prototype.ValueTypeName="vector";var Tc=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},tx=new Tc,Ac=class{constructor(t){this.manager=t!==void 0?t:tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lr=class extends Dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pl=new Gt,Eu=new P,Tu=new P,na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Au=new Gt,xr=new P,ml=new P,Rc=class extends na{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),xr.setFromMatrixPosition(t.matrixWorld),i.position.copy(xr),ml.copy(i.position),ml.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ml),i.updateMatrixWorld(),n.makeTranslation(-xr.x,-xr.y,-xr.z),Au.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au)}},sa=class extends Dr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Rc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Cc=class extends na{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Cc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ra=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ru(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ru();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Ru(){return performance.now()}var qc="\\[\\]\\.:\\/",ex=new RegExp("["+qc+"]","g"),$c="[^"+qc+"]",ix="[^"+qc.replace("\\.","")+"]",nx=/((?:WC+[\/:])*)/.source.replace("WC",$c),sx=/(WCOD+)?/.source.replace("WCOD",ix),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),ax=new RegExp("^"+nx+sx+rx+ox+"$"),lx=["material","materials","bones","map"],Pc=class{constructor(t,e,i){let n=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(t){let e=ax.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);lx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Pc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var Cu=new Gt,oa=class{constructor(t,e,i=0,n=1/0){this.ray=new br(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(t,e=!0,i=[]){return Ic(t,this,i,e),i.sort(Pu),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Ic(t[n],this,i,e);return i.sort(Pu),i}};function Pu(s,t){return s.distance-t.distance}function Ic(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ic(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Yc(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new fe,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Qu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Qu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Qu(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Te(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var kn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cx=new Hs(-1,1,1,-1,0,1),Zc=class extends fe{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}},hx=new Zc,qi=class{constructor(t){this._mesh=new ae(hx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ma=class extends ei{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ci.clone(t.uniforms),this.material=new ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new qi(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var kr=class extends ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},ga=class extends ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xa=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ft);this._width=i.width,this._height=i.height,e=new Ce(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ma(kn),this.copyPass.material.blending=Ie,this.clock=new ra}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}kr!==void 0&&(o instanceof kr?i=!0:o instanceof ga&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var va=class extends ei{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new mt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var zr={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ft},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Gt},cameraProjectionMatrixInverse:{value:new Gt},cameraWorldMatrix:{value:new Gt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new P(-1,-1,-1)},sceneBoxMax:{value:new P(1,1,1)}},vertexShader:`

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
		}`},Fr={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ya={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function td(s=5){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=ux(t),i=e.length,n=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new P(Math.cos(l),Math.sin(l),0).normalize();n[o*4]=(c.x*.5+.5)*255,n[o*4+1]=(c.y*.5+.5)*255,n[o*4+2]=127,n[o*4+3]=255}let r=new Xi(n,t,t);return r.wrapS=Li,r.wrapT=Li,r.needsUpdate=!0,r}function ux(s){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,i=Array(e).fill(0),n=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(n===-1&&r===t?(r=t-2,n=0):(r===t&&(r=0),n<0&&(n=t-1)),i[n*t+r]!==0){r-=2,n++;continue}else i[n*t+r]=o++;r++,n--}return i}var Or={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Kc(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ft},cameraProjectionMatrixInverse:{value:new Gt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Kc(s,t,e){let i=dx(s,t,e),n="vec3[SAMPLES](";for(let r=0;r<s;r++){let o=i[r];n+=`vec3(${o.x}, ${o.y}, ${o.z})${r<s-1?",":")"}`}return n}function dx(s,t,e){let i=[];for(let n=0;n<s;n++){let r=2*Math.PI*t*n/s,o=Math.pow(n/(s-1),e);i.push(new P(Math.cos(r),Math.sin(r),o))}return i}var _a=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}dot4(t,e,i,n,r){return t[0]*e+t[1]*i+t[2]*n+t[3]*r}noise(t,e){let i,n,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,g=t-d,x=e-f,m,p;g>x?(m=1,p=0):(m=0,p=1);let S=g-m+h,M=x-p+h,v=g-1+2*h,I=x-1+2*h,T=l&255,A=c&255,C=this.perm[T+this.perm[A]]%12,b=this.perm[T+m+this.perm[A+p]]%12,y=this.perm[T+1+this.perm[A+1]]%12,R=.5-g*g-x*x;R<0?i=0:(R*=R,i=R*R*this.dot(this.grad3[C],g,x));let k=.5-S*S-M*M;k<0?n=0:(k*=k,n=k*k*this.dot(this.grad3[b],S,M));let F=.5-v*v-I*I;return F<0?r=0:(F*=F,r=F*F*this.dot(this.grad3[y],v,I)),70*(i+n+r)}noise3d(t,e,i){let n,r,o,a,c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(i+c),f=1/6,g=(h+u+d)*f,x=h-g,m=u-g,p=d-g,S=t-x,M=e-m,v=i-p,I,T,A,C,b,y;S>=M?M>=v?(I=1,T=0,A=0,C=1,b=1,y=0):S>=v?(I=1,T=0,A=0,C=1,b=0,y=1):(I=0,T=0,A=1,C=1,b=0,y=1):M<v?(I=0,T=0,A=1,C=0,b=1,y=1):S<v?(I=0,T=1,A=0,C=0,b=1,y=1):(I=0,T=1,A=0,C=1,b=1,y=0);let R=S-I+f,k=M-T+f,F=v-A+f,G=S-C+2*f,Z=M-b+2*f,W=v-y+2*f,j=S-1+3*f,V=M-1+3*f,Q=v-1+3*f,ot=h&255,gt=u&255,Dt=d&255,Yt=this.perm[ot+this.perm[gt+this.perm[Dt]]]%12,X=this.perm[ot+I+this.perm[gt+T+this.perm[Dt+A]]]%12,tt=this.perm[ot+C+this.perm[gt+b+this.perm[Dt+y]]]%12,pt=this.perm[ot+1+this.perm[gt+1+this.perm[Dt+1]]]%12,it=.6-S*S-M*M-v*v;it<0?n=0:(it*=it,n=it*it*this.dot3(this.grad3[Yt],S,M,v));let bt=.6-R*R-k*k-F*F;bt<0?r=0:(bt*=bt,r=bt*bt*this.dot3(this.grad3[X],R,k,F));let Tt=.6-G*G-Z*Z-W*W;Tt<0?o=0:(Tt*=Tt,o=Tt*Tt*this.dot3(this.grad3[tt],G,Z,W));let Pt=.6-j*j-V*V-Q*Q;return Pt<0?a=0:(Pt*=Pt,a=Pt*Pt*this.dot3(this.grad3[pt],j,V,Q)),32*(n+r+o+a)}noise4d(t,e,i,n){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,g,x=(t+e+i+n)*l,m=Math.floor(t+x),p=Math.floor(e+x),S=Math.floor(i+x),M=Math.floor(n+x),v=(m+p+S+M)*c,I=m-v,T=p-v,A=S-v,C=M-v,b=t-I,y=e-T,R=i-A,k=n-C,F=b>y?32:0,G=b>R?16:0,Z=y>R?8:0,W=b>k?4:0,j=y>k?2:0,V=R>k?1:0,Q=F+G+Z+W+j+V,ot=o[Q][0]>=3?1:0,gt=o[Q][1]>=3?1:0,Dt=o[Q][2]>=3?1:0,Yt=o[Q][3]>=3?1:0,X=o[Q][0]>=2?1:0,tt=o[Q][1]>=2?1:0,pt=o[Q][2]>=2?1:0,it=o[Q][3]>=2?1:0,bt=o[Q][0]>=1?1:0,Tt=o[Q][1]>=1?1:0,Pt=o[Q][2]>=1?1:0,me=o[Q][3]>=1?1:0,Wt=b-ot+c,xe=y-gt+c,L=R-Dt+c,Oe=k-Yt+c,Ht=b-X+2*c,Vt=y-tt+2*c,Et=R-pt+2*c,ee=k-it+2*c,St=b-bt+3*c,E=y-Tt+3*c,_=R-Pt+3*c,z=k-me+3*c,$=b-1+4*c,K=y-1+4*c,q=R-1+4*c,xt=k-1+4*c,st=m&255,at=p&255,Ot=S&255,J=M&255,ut=a[st+a[at+a[Ot+a[J]]]]%32,At=a[st+ot+a[at+gt+a[Ot+Dt+a[J+Yt]]]]%32,Rt=a[st+X+a[at+tt+a[Ot+pt+a[J+it]]]]%32,dt=a[st+bt+a[at+Tt+a[Ot+Pt+a[J+me]]]]%32,Xt=a[st+1+a[at+1+a[Ot+1+a[J+1]]]]%32,It=.6-b*b-y*y-R*R-k*k;It<0?h=0:(It*=It,h=It*It*this.dot4(r[ut],b,y,R,k));let Zt=.6-Wt*Wt-xe*xe-L*L-Oe*Oe;Zt<0?u=0:(Zt*=Zt,u=Zt*Zt*this.dot4(r[At],Wt,xe,L,Oe));let D=.6-Ht*Ht-Vt*Vt-Et*Et-ee*ee;D<0?d=0:(D*=D,d=D*D*this.dot4(r[Rt],Ht,Vt,Et,ee));let nt=.6-St*St-E*E-_*_-z*z;nt<0?f=0:(nt*=nt,f=nt*nt*this.dot4(r[dt],St,E,_,z));let H=.6-$*$-K*K-q*q-xt*xt;return H<0?g=0:(H*=H,g=H*H*this.dot4(r[Xt],$,K,q,xt)),27*(h+u+d+f+g)}};var Br=class s extends ei{constructor(t,e,i,n,r,o,a){super(),this.width=i!==void 0?i:512,this.height=n!==void 0?n:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=td(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ce(this.width,this.height,{type:ze}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ue({defines:Object.assign({},zr.defines),uniforms:ci.clone(zr.uniforms),vertexShader:zr.vertexShader,fragmentShader:zr.fragmentShader,blending:Ie,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ea,this.normalMaterial.blending=Ie,this.pdMaterial=new ue({defines:Object.assign({},Or.defines),uniforms:ci.clone(Or.uniforms),vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ue({defines:Object.assign({},Fr.defines),uniforms:ci.clone(Fr.uniforms),vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader,blending:Ie}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ue({uniforms:ci.clone(kn.uniforms),vertexShader:kn.vertexShader,fragmentShader:kn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ha,blendDst:Xs,blendEquation:Si,blendSrcAlpha:ca,blendDstAlpha:Xs,blendEquationAlpha:Si}),this.blendMaterial=new ue({uniforms:ci.clone(ya.uniforms),vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Dc,blendSrc:ha,blendDst:Xs,blendEquation:Si,blendSrcAlpha:ca,blendDstAlpha:Xs,blendEquationAlpha:Si}),this.fsQuad=new qi(null),this.originalClearColor=new mt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Vs,this.depthTexture.format=Pn,this.depthTexture.type=Cn,this.normalRenderTarget=new Ce(this.width,this.height,{minFilter:Xe,magFilter:Xe,type:ze,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Kc(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ie,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,n,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,i,n,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,r=e.clearAlpha||r,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){let n=e.get(i);i.visible=n}),e.clear()}generateNoise(t=64){let e=new _a,i=t*t*4,n=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;n[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,n[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,n[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,n[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new Xi(n,t,t,mi,Ui);return r.wrapS=Li,r.wrapT=Li,r.needsUpdate=!0,r}};Br.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ed={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Zs=class s extends ei{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ce(r,o,{type:ze}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ce(r,o,{type:ze});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Ce(r,o,{type:ze});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=ed;this.highPassUniforms=ci.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ft(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=kn;this.copyUniforms=ci.clone(h.uniforms),this.blendMaterial=new ue({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ks,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new mt,this.oldClearAlpha=1,this.basic=new ti,this.fsQuad=new qi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new ft(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Zs.BlurDirectionX=new ft(1,0);Zs.BlurDirectionY=new ft(0,1);var id={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ma=class extends ei{constructor(){super();let t=id;this.uniforms=ci.clone(t.uniforms),this.material=new ta({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sd=Pa(7),Jt=(s,t)=>s+sd()*(t-s),zn=s=>s[Math.floor(sd()*s.length)],Hr=new Nn({vertexColors:!0,flatShading:!0,side:ai}),Vr=new Nn({vertexColors:!0,flatShading:!0}),Jc=new dn({color:"#ffbf3a",roughness:.28,metalness:.65,emissive:"#7a4300",emissiveIntensity:.55}),fx=new dn({color:"#e0803f",roughness:.3,metalness:.6,emissive:"#5a2008",emissiveIntensity:.5}),jc=new ti({color:new mt(3.2,1.75,.6)}),de=class{constructor(){this.p=[],this.g=[],this.gold=[],this.cop=[]}add(t,e,i=0,n=0,r=0,o=0,a=0,l=0,c=.05,h=this.p){let u=t.index?t.toNonIndexed():t;u.deleteAttribute("uv"),u.applyMatrix4(new Gt().compose(new P(i,n,r),new xi().setFromEuler(new qe(o,a,l,"YXZ")),new P(1,1,1))),u.computeVertexNormals();let d=new mt(e),f=u.attributes.position.count,g=new Float32Array(f*3),x=1+Jt(-c,c)*2;for(let m=0;m<f;m++)g[m*3]=d.r*x,g[m*3+1]=d.g*x,g[m*3+2]=d.b*x;return u.setAttribute("color",new Te(g,3)),h.push(u),this}box(t,e,i,n,r=0,o=0,a=0,l=0,c=0,h=0,u){return this.add(new vi(t,e,i),n,r,o+e/2,a,l,c,h,u)}cyl(t,e,i,n,r=0,o=0,a=0,l=8,c=0,h=0,u=0){return this.add(new pe(t,e,i,l),n,r,o+i/2,a,c,h,u)}beam(t,e,i,n,r,o,a,l){let c=new P(t,e,i),h=new P(n,r,o),u=h.clone().sub(c),d=u.length(),f=new qe().setFromQuaternion(new xi().setFromUnitVectors(new P(0,1,0),u.normalize()),"YXZ");return c.add(h).multiplyScalar(.5),this.add(new pe(a,a,d,5),l,c.x,c.y,c.z,f.x,f.y,f.z)}win(t,e,i,n=0,r=.55,o=.75){let a=Math.sin(n),l=Math.cos(n);return this.box(r+.22,o+.22,.1,"#4a2f1d",t,e-.11,i,0,n),this.add(new vi(r,o,.08),"#fff",t+a*.05,e+o/2,i+l*.05,0,n,0,0,this.g),this.box(.07,o,.06,"#4a2f1d",t+a*.1,e,i+l*.1,0,n)}lantern(t,e,i,n=.17){return this.add(new Un(n,1),"#fff",t,e,i,0,0,0,0,this.g),this.box(n*2,.07,n*2,"#2a2020",t,e+n,i)}roof(t,e,i,n,r,o,a,l=.45,c=5,h=0){for(let u of[1,-1])for(let d=0;d<c;d++){let f=e/2+l,g=Math.hypot(f,i),x=(d+.5)/c,m=Math.atan2(i,f);this.box(t+l*2+Jt(-.12,.12),.17,g/c*1.22,n,r+Jt(-.05,.05),o+i*(1-x)+h*Math.sin(x*3),a+u*f*x,u*m+u*.06,0,Jt(-.012,.012),.09)}this.box(t+l*2+.15,.22,.3,n,r,o+i,a,0,0,0,.1);for(let u of[1,-1]){let d=new fe,f=r+u*t/2;d.setAttribute("position",new Bt([f,o,a-e/2,f,o,a+e/2,f,o+i*e/(e+l*2)+.1,a],3)),this.add(d,"#a88560")}return this}frame(t,e,i,n,r=0,o=0,a=0,l="#5b3a24"){this.box(t,e,i,n,r,o,a);for(let c of[1,-1])for(let h of[1,-1])this.box(.26,e,.26,l,r+c*t/2,o,a+h*i/2);return this.box(t+.15,.2,i+.15,l,r,o+e-.2,a),this.box(t+.15,.18,i+.15,l,r,o,a),this}barrel(t,e,i,n=1){return this.cyl(.3*n,.3*n,.75*n,"#8a5a30",t,e,i,9),this.cyl(.33*n,.33*n,.09*n,"#3b3230",t,e+.15*n,i,9),this.cyl(.33*n,.33*n,.09*n,"#3b3230",t,e+.5*n,i,9)}crate(t,e,i,n=.7){return this.box(n,n,n,"#b08048",t,e,i,0,Jt(-.5,.5))}flag(t,e,i,n,r="#1b1b22",o=1.6){this.cyl(.06,.08,n,"#5b3a24",t,e,i,6);let a=new yi(o,o*.6,6,1),l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,Math.sin((l.getX(c)+o/2)*3.2)*.14);return this.add(a,r,t+o/2+.05,e+n-o*.32,i)}group(){this.built||(this.built=[[this.p,Hr,1],[this.g,jc,0],[this.gold,Jc,1],[this.cop,fx,1]].filter(e=>e[0].length).map(([e,i,n])=>[Yc(e),i,n]));let t=new gi;for(let[e,i,n]of this.built){let r=new ae(e,i);r.castShadow=r.receiveShadow=!!n,t.add(r)}return t}geometry(){return Yc(this.p)}},nd=["#e9a35c","#5fb0a6","#e27d6b","#f0cf7a","#8cb6cf","#c98f5a"],px=["#9c4a33","#b98a4a","#6e6a68","#a65b34","#577f78"],Ks=["#b9a88c","#ad9c82","#c4b497","#a3937b"],$i={mansion(){let s=new de,t="#f08a86",e="#fff3dc",i="#2f8f8a";s.box(21,1.2,11,"#cdb891",0,-.6,0),s.box(20,.3,10,e,0,.6,0);for(let r of[-1,1]){s.box(6,5,7,t,r*6.3,.9,-.5),s.box(6.4,.35,7.4,e,r*6.3,5.9,-.5),s.box(6.2,.22,7.2,e,r*6.3,3.3,-.5),s.roof(6,7,2,i,r*6.3,6.2,-.5,.35);for(let o of[-1.9,0,1.9])s.win(r*6.3+o,1.5,3.02,0,.7,1.2),s.win(r*6.3+o,4,3.02,0,.7,1.2);for(let o of[-2.5,-.5,1.5])s.win(r*9.32,1.5,o,r*Math.PI/2,.7,1.2),s.win(r*9.32,4,o,r*Math.PI/2,.7,1.2);s.cyl(1.25,1.25,8.6,t,r*9.4,.9,3,12),s.cyl(1.5,1.5,.3,e,r*9.4,8.3,3,12),s.add(new _i(1.65,2.6,12),i,r*9.4,9.9,3),s.add(new ke(.28,10,8),"#fff",r*9.4,11.3,3,0,0,0,0,s.gold),s.win(r*9.4,6.4,4.24,0,.6,1.1)}s.box(7.4,7.4,8,"#f69c92",0,.9,0),s.box(8,.45,8.6,e,0,8.3,0);for(let r=-2;r<=2;r++)s.cyl(.27,.33,5.6,e,r*1.55,.9,5.2,10),s.box(.8,.3,.8,e,r*1.55,6.3,5.2);s.box(7.8,.5,2.4,e,0,6.55,4.6);{let r=new fe;r.setAttribute("position",new Bt([-4,7.05,5.7,4,7.05,5.7,0,9,5.7],3)),s.add(r,e)}s.add(new pe(.6,.6,.15,16),"#fff",0,7.7,5.75,Math.PI/2,0,0,0,s.gold),s.box(1.5,2.8,.15,"#5a2b2b",0,.9,4.02);for(let r of[-2.3,2.3])s.win(r,1.5,4.03,0,.9,1.7);for(let r of[-2.3,0,2.3])s.win(r,4.6,4.03,0,.8,1.3);s.cyl(2.9,2.9,1.6,t,0,8.7,0,16),s.cyl(3.15,3.15,.3,e,0,10.2,0,16);for(let r=0;r<8;r++)s.win(Math.sin(r*.785)*2.88,9.05,Math.cos(r*.785)*2.88,r*.785,.5,.8);s.add(new ke(2.95,20,10,0,6.3,0,Math.PI/2),"#fff",0,10.5,0,0,0,0,0,s.gold),s.add(new _i(.3,1.7,8),"#fff",0,14,0,0,0,0,0,s.gold),s.flag(0,14.3,0,3.2,"#c02336",2.4);for(let r=0;r<5;r++)s.box(6-r*.3,.28,.6,e,0,.7-r*.28,6.2+r*.55);s.box(2,1.6,2,"#d8c7a4",6.4,-.2,7.6),s.box(2.4,.25,2.4,e,6.4,1.4,7.6);let n=(r,o,a,l,c=0,h=0)=>s.add(r,"#fff",6.4+o,a,7.6+l,c,0,h,0,s.gold);for(let r of[-1,1])n(new pe(.2,.24,1.4,8),r*.28,2.35,0);n(new pe(.6,.5,1.5,10),0,3.6,0),n(new ke(.42,12,10),0,4.75,0),n(new pe(.75,.75,.12,3),0,5.05,0),n(new _i(.5,.5,8),0,5.3,0),n(new pe(.14,.14,1.4,6),.85,4.5,0,0,-.7),n(new vi(.1,2.2,.1),1.4,5.9,0,0,-.15),n(new pe(.14,.14,1.1,6),-.75,3.7,0,0,-.6);for(let r of[-9,-6,9.6])s.cyl(.1,.12,2,"#3a3030",r,0,8,6),s.lantern(r,2.2,8,.24);return s},tavern(){let s=new de,t="#5b3a24";s.box(8,1,6.4,"#8c8074",0,-.6,0),s.frame(7.4,3,5.6,"#e6c48c",0,.4,0),s.box(8.4,.3,6.8,t,0,3.4,.2),s.frame(8,2.7,6.2,"#eccf9b",.1,3.6,.15);for(let e of[-2.7,-.9,.9,2.7])s.beam(e-.7,3.8,3.32,e+.7,6.1,3.32,.09,t);s.roof(8,6.2,3.7,"#7b3f86",.1,6.3,.15,.6,6,.12),s.frame(2.2,1.7,2.2,"#eccf9b",-1.8,7,2.6),s.win(-1.8,7.4,3.75,0,.8,.9),s.add(new _i(2,1.6,4),"#7b3f86",-1.8,9.4,2.6,0,.785),s.box(1.5,2.2,.15,"#3a2114",0,.5,2.85);for(let e of[-2.4,2.4])s.win(e,1.2,2.84,0,1.2,1.1);for(let e of[-2.8,0,2.8])s.win(e,4.3,3.28,0,.9,1.1);for(let e of[-1.4,1.4])s.win(4.14,4.3,e,Math.PI/2,.9,1.1),s.win(3.74,1.2,e,Math.PI/2,.9,1);s.box(1.1,4.2,1.1,"#9a5a44",2.9,6.6,-1.4),s.box(1.4,.3,1.4,"#6e4334",2.9,10.7,-1.4),s.box(.18,.18,2.2,t,3.9,3.1,4.1),s.cyl(.55,.5,1.1,"#c98a3c",3.9,1.7,4.8,10),s.cyl(.62,.6,.3,"#fff6e0",3.9,2.7,4.8,10),s.add(new Ir(.33,.09,6,10),"#c98a3c",4.5,2.25,4.8);for(let e of[-3.6,-1.1,1.1])s.lantern(e,3,3.6,.2);for(let[e,i]of[[-4.6,3.4],[-4.6,2.5],[-5.3,3],[5,1]])s.barrel(e,0,i,1.2);s.barrel(-4.8,.9,2.9,1.2);for(let e of[-2.6,1.8]){s.cyl(.8,.8,.12,"#a06d3c",e,.85,5.3,10),s.cyl(.12,.12,.85,t,e,0,5.3);for(let i=0;i<4;i++)s.cyl(.22,.22,.5,t,e+Math.cos(i*1.57+.5)*1.2,0,5.3+Math.sin(i*1.57+.5)*1.2,7)}return s},distillery(){let s=new de,t="#b2563c";s.box(8.4,1,6.4,"#8c8074",0,-.6,0),s.box(7.6,4,5.6,t,0,.4,0);for(let i=1;i<4;i+=.8)s.box(7.7,.1,5.7,"#8d4230",0,i,0);s.roof(7.6,5.6,2.4,"#4f6470",0,4.4,0,.4),s.box(2.2,2.6,.15,"#4a2f1d",-1.6,.4,2.85);for(let i of[.8,2.6])s.win(i,1.8,2.83,0,.9,1.1);s.cyl(.65,1,9.5,"#a24c36",-2.6,.4,-2,10),s.cyl(.85,.75,.5,"#5d3a30",-2.6,9.7,-2,10);let e=(i,n,r,o,a=0)=>s.add(i,"#fff",n,r,o,0,0,a,0,s.cop);s.cyl(1.7,1.8,.8,"#7b6e66",6.3,0,1,12),e(new ke(1.6,16,12),6.3,2.2,1),e(new pe(.28,.75,2.2,12),6.3,4.4,1),e(new Ir(.9,.22,8,12,Math.PI),5.4,5.4,1),e(new pe(.22,.22,1.8,8),4.5,4.6,1);for(let[i,n,r]of[[-4.8,0,2],[-4.8,0,1.2],[-4.8,0,.4],[-5.6,0,1.6],[-5.6,0,.8],[-4.9,.85,1.5],[-4.9,.85,.8],[3.6,0,4],[4.4,0,4.2]])s.barrel(i,n,r,1.15);return s.lantern(-.1,3,3,.2),s},barracks(){let s=new de;s.box(10,1,5.6,"#8c8074",0,-.5,0),s.box(9.4,3.2,5,"#c9bda4",0,.5,0),s.box(9.6,.3,5.2,"#8c8074",0,.5,0),s.roof(9.4,5,2.3,"#a5302f",0,3.7,0,.5),s.box(1.6,2.2,.15,"#4a2f1d",0,.5,2.55);for(let t of[-3.5,-2,2,3.5])s.win(t,1.6,2.53,0,.6,1);for(let t of[-4.4,4.4])s.flag(t,.5,3.2,6,"#c02336",1.7);for(let t of[-3,3])s.box(.12,1.9,.12,"#5b3a24",t,0,5),s.box(1.2,.12,.12,"#5b3a24",t,1.3,5),s.cyl(.3,.3,.9,"#d9b768",t,.8,5),s.add(new ke(.24,8,6),"#d9b768",t,1.95,5);return s.lantern(0,3.1,2.9,.2),s},lumber(){let s=new de;for(let t of[-1,1])for(let e of[-1,1])s.box(.35,3,.35,"#5b3a24",t*3,0,e*2);s.roof(6.5,4.4,1.7,"#8c6a3c",0,3,0,.5),s.box(4.5,.25,1,"#a87a44",0,1,0),s.add(new pe(.9,.9,.06,18),"#c7ccd0",.6,1.3,0,Math.PI/2);for(let[t,e]of[[4,.4],[3,1.05],[2,1.7]])for(let i=0;i<t;i++)s.add(new pe(.36,.36,4,8),"#8a5a30",-5.5,e,(i-(t-1)/2)*.75,0,0,Math.PI/2,.12);return s},goldmine(){let s=new de,t=["#6f645c","#7d7066","#5f554f","#8a7c6e"];for(let[e,i,n,r]of[[-1.7,1,-1.5,2],[1.7,.9,-1.6,2.1],[0,1.9,-1.9,2.2],[-2.3,.4,.2,1.3],[2.3,.4,.1,1.35],[-.9,3.1,-1.7,1.3],[1.1,2.9,-1.8,1.4]])s.add(new Ln(r,0),zn(t),e,i,n,Jt(0,3),Jt(0,3),0,.12);s.box(2,2.5,1.4,"#17110f",0,0,.05,0,0,0,0);for(let e of[-1,1])s.box(.34,2.9,.4,"#6b4529",e*1.15,0,.95,0,0,e*.05);s.box(3.1,.4,.5,"#7d5230",0,2.8,.95),s.beam(-1.1,1.9,1,-.4,2.8,1,.1,"#6b4529"),s.beam(1.1,1.9,1,.4,2.8,1,.1,"#6b4529");for(let e of[-.42,.42])s.box(.09,.1,3,"#55585e",e,.06,2,0,0,0,0);for(let e=0;e<5;e++)s.box(1.3,.07,.2,"#5b3a24",0,0,.8+e*.55);s.box(1.15,.7,1.3,"#7d5230",0,.42,2.3),s.box(1.25,.1,1.4,"#3b3230",0,1.06,2.3);for(let e of[-.45,.45])for(let i of[1.9,2.7])s.add(new pe(.24,.24,.1,10),"#33343a",e*1.25,.28,i,0,0,Math.PI/2);for(let e=0;e<9;e++)s.add(new Ln(Jt(.17,.3),0),"#fff",Jt(-.4,.4),1.2+Jt(0,.25),2.3+Jt(-.45,.45),Jt(0,3),0,0,0,s.gold);for(let[e,i,n]of[[-1.9,1.9,-.1],[2.1,1.7,-.1],[.3,3.7,-.7],[-2.6,.9,1.1],[2.7,.8,.9]])s.add(new Gs(.27,0),"#fff",e,i,n,.5,.6,.2,0,s.gold);return s.crate(-2.1,0,2.1),s.barrel(2.2,0,2.2),s.lantern(1.5,2.2,1.3,.2),s},fishing(){let s=new de;for(let t of[-1.6,0,1.6])for(let e of[-1.5,1.5,4])s.cyl(.14,.16,4,"#5b3a24",t,-3,e,6);s.box(4.2,.2,7,"#93683c",0,.9,1.4),s.frame(3.4,2.1,2.8,"#7fb3c4",0,1.1,-.3),s.roof(3.4,2.8,1.6,"#c79a4e",0,3.2,-.3,.5,4,.08),s.win(.8,1.8,1.12),s.box(.8,1.5,.1,"#4a2f1d",-.7,1.1,1.13),s.beam(-2,1,4.6,-2,3,4.6,.07,"#5b3a24"),s.beam(2,1,4.6,2,3,4.6,.07,"#5b3a24"),s.beam(-2,2.9,4.6,2,2.9,4.6,.05,"#5b3a24");for(let t=0;t<6;t++)s.add(new _i(.16,.7,4),"#c9d6dc",-1.6+t*.64,2.45,4.6);return s.lantern(-1.8,2.7,1.4,.16),s},watchtower(){let s=new de;for(let t of[-1,1])for(let e of[-1,1])s.beam(t*2,-.5,e*2,t*1.1,11,e*1.1,.19,"#6b4529");for(let t=0;t<4;t++){let e=t*2.7+.3,i=2-e*.082,n=2-(e+2.6)*.082;for(let r of[-1,1])s.beam(-i,e,r*i,n,e+2.6,r*n,.09,"#855a34"),s.beam(r*i,e,i,r*n,e+2.6,-n,.09,"#855a34")}s.box(3.8,.3,3.8,"#93683c",0,11,0);for(let t of[-1,1])s.box(3.8,.7,.12,"#855a34",0,11.3,t*1.85),s.box(.12,.7,3.8,"#855a34",t*1.85,11.3,0);for(let t of[-1,1])for(let e of[-1,1])s.box(.16,2.3,.16,"#6b4529",t*1.6,11.3,e*1.6);return s.add(new _i(3.1,1.9,4),"#b98a4a",0,14.5,0,0,.785),s.lantern(0,13,0,.38),s.flag(0,15.2,0,2.2,"#c02336",1.7),s},dock(){let s=new de;for(let t=0;t<40;t++)s.box(4.2+Jt(-.15,.2),.18,.52,"#a3763f",Jt(-.05,.05),0,t*.56,0,Jt(-.02,.02),0,.12);for(let t=0;t<26;t++)s.box(.52,.18,3.4,"#a3763f",-7+t*.56,.02,20,0,0,0,.12);for(let t=0;t<6;t++)for(let e of[-2,2])s.cyl(.2,.22,6.4,"#5b3a24",e,-5.4,t*4+.5,7);for(let t of[-7,-4,4,7])for(let e of[18.5,21.6])s.cyl(.2,.22,6.4,"#5b3a24",t,-5.4,e,7);for(let[t,e]of[[-2,5],[2,11],[-2,16.5],[-6.8,21.4],[6.8,21.4]])s.cyl(.07,.09,2.2,"#3a3030",t,0,e,6),s.lantern(t,2.35,e,.22);s.box(.45,5,.45,"#6b4529",-5,.2,19.4),s.beam(-5,5,19.4,-8.6,7.2,20.6,.17,"#6b4529"),s.beam(-5,2.6,19.4,-7,6.1,20,.11,"#6b4529"),s.beam(-8.6,7.2,20.6,-8.6,3.4,20.6,.04,"#d8c08c"),s.crate(-8.6,2.5,20.6,1);for(let[t,e,i]of[[1.3,.2,14],[1.4,.2,13],[1.3,.9,13.5],[-1.4,.2,9],[4.6,.2,20.6],[5.3,.2,19.6]])s.crate(t,e,i,.8);for(let t of[7,7.8,8.6])s.barrel(1.4,.2,t);return s.barrel(3.2,.2,19.3),s.barrel(3.9,.2,19.2),s},shack(s=0){let t=new de,e=Jt(3,3.8),i=Jt(2.7,3.2),n=Jt(2,2.5),r=s%4===0;for(let a of[-1,1])for(let l of[-1,1])t.box(.24,1.6,.24,"#5b3a24",a*e*.45,-1,l*i*.45);t.box(e+.4,.18,i+1.3,"#93683c",0,.5,.45),t.frame(e,n,i,nd[s%6],0,.65,0);let o=.65+n;return r&&(t.frame(e*.9,1.9,i*.95,nd[(s+2)%6],.15,o,.1),o+=1.9,t.win(.15,o-1.4,i*.475+.12,0,.6,.75)),t.roof(e,i,Jt(1.3,1.8),px[s%5],.1,o,0,.4,4,.06),t.box(.8,1.5,.1,"#4a2f1d",-e*.22,.65,i/2+.03),t.win(e*.22,1.3,i/2+.02),t.win(e/2+.02,1.3,0,Math.PI/2),t.box(1,.6,.08,"#b08048",-e*.1,1.6,-i/2-.04,0,0,.2),s%2?t.barrel(e/2+.5,0,.8):t.crate(e/2+.6,0,.7),s%3===0&&t.lantern(-e*.45,2.2,i/2+.35,.15),t},cannonBase(s=2.35,t=0){let e=new de;for(let i=-2;i<7;i++)e.add(new pe(s+(6-i)*.05,s+(7-i)*.05,1,14),zn(Ks),0,i+.5,0,0,i*.3);e.cyl(s+.55,s+.1,.7,"#8f8069",0,7,0,14);for(let i=0;i<10;i++)e.box(.95,.85,.45,zn(Ks),Math.sin(i*.628)*(s+.3),7.7,Math.cos(i*.628)*(s+.3),0,i*.628);if(e.win(0,4.4,s+.13,0,.35,1),t)for(let i of[-.55,.55]){let n=Math.sin(i),r=Math.cos(i);e.box(.9,.55,1.4,"#6b4529",n*1.2,7.7,r*1.2,0,i),e.add(new pe(.24,.38,3,10),"#26262c",n*2.1,8.6,r*2.1,1.48,i,0)}return e.flag(0,7.7,-s+.5,4.4,"#1b1b22",1.8),e},plantation(){let s=new de;for(let t=-3;t<=3;t++)s.box(9.6,.22,.55,"#7a5230",0,-.05,t*1.1);for(let[t,e]of[[-5,-4],[5,-4],[-5,4],[5,4],[0,4],[0,-4]])s.box(.2,1.1,.2,"#6b4529",t*.97,0,e*.97);for(let t of[-3.9,3.9])s.box(9.7,.12,.1,"#93683c",0,.75,t);return s.frame(2.4,1.7,2,"#e9a35c",-3.4,.1,-2.6),s.roof(2.4,2,1.1,"#b98a4a",-3.4,1.8,-2.6,.35,3),s.win(-3.1,.8,-1.58),s.crate(-1.6,0,-3.1),s.crate(-1.5,0,-2.3,.6),s},gate(){let s=new de;for(let t of[-1,1]){for(let e=-2;e<6;e++)s.box(2,1,2.3,zn(Ks),t*2,e,0);s.box(2.4,.3,2.7,"#8f8069",t*2,6,0),s.win(t*2,4,1.17,0,.4,.9),s.lantern(t*1.3,3.1,1.5,.2),s.add(new _i(1.6,2,4),"#a5302f",t*2,7.3,0,0,.785)}s.box(2.2,1.6,1.9,"#ad9c82",0,4,0),s.box(2.4,.3,2.2,"#8f8069",0,5.6,0);for(let t=-2;t<=2;t++)s.box(.1,1.2,.1,"#3a3030",t*.42,3.05,.5);s.add(new ke(.45,10,8),"#f4ead2",0,4.9,1.02),s.box(.45,.3,.35,"#f4ead2",0,4.3,1.1);for(let t of[-1,1])s.add(new ke(.12,6,5),"#17131a",t*.17,4.9,1.42),s.beam(-t*.85,4.2,1.04,t*.85,5.35,1.04,.08,"#f4ead2");return s},wall(){let s=new de;for(let t=-3;t<4;t++)s.box(1.02,1,2,zn(Ks),-.5,t,0),s.box(1.02,1,2,zn(Ks),.5,t,0);s.box(2.04,.2,2.12,"#8f8069",0,4,0);for(let t of[-.72,.72])for(let e of[-.8,.8])s.box(.5,.7,.4,zn(Ks),t,4.2,e);return s},cannonGun(){let s=new de;s.box(1,.55,1.6,"#6b4529",0,0,0),s.add(new pe(.26,.4,3.1,10),"#26262c",0,.85,.8,1.5);for(let t of[-1,1])s.add(new pe(.35,.35,.18,10),"#3b2a1c",t*.6,.3,.3,0,0,Math.PI/2);return s},rowboat(){let s=new de;s.add(new ke(1,10,6,0,6.3,Math.PI/2,Math.PI/2).scale(.8,.75,1.9),"#a86b3a",0,.55,0),s.box(1.2,.1,.3,"#d4a566",0,.4,.5),s.box(1.2,.1,.3,"#d4a566",0,.4,-.5);for(let t of[-1,1])s.beam(t*.6,.6,0,t*2,.1,-.5,.05,"#d4a566");return s},rubble(){let s=new de;for(let t=0;t<16;t++)s.box(Jt(.3,1.1),Jt(.2,.6),Jt(.3,1.1),zn(["#8c8074","#5b3a24","#6e6a68","#93683c","#3a3030"]),Jt(-2,2),-.1,Jt(-2,2),Jt(-.4,.4),Jt(0,3),Jt(-.4,.4));return s},scaffold(){let s=new de;for(let t of[-1,1])for(let e of[-1,1])s.cyl(.035,.035,1,"#a87a44",t*.5,0,e*.5,5);for(let t of[.35,.75])for(let e of[-.5,.5])s.box(1,.015,.03,"#c79a4e",0,t,e),s.box(.03,.015,1,"#c79a4e",e,t,0);return s}};function ba({L:s=15,W:t=4.2,hull:e="#6b3f26",band:i="#d9a441",sail:n="#24222b",flag:r="#1b1b22",skull:o=!0,masts:a=3}){let l=new de,c=16,h=[];for(let u=0;u<=c;u++){let d=u/c,f=(d-.5)*s,g=t/2*Math.pow(Math.sin(Math.PI*Ct(d*.86+.13,0,1)),.55)*(d>.985?.05:1),x=2.2+Math.pow(Math.abs(d-.52)*2,2)*1.2+(d<.24?1.2:0);h.push([[f,-.9,0],[f,-.2,g*.72],[f,1.2,g],[f,1.6,g*1.01],[f,x,g*.9]])}for(let u=0;u<c;u++)for(let d=0;d<4;d++)for(let f of[1,-1]){let g=h[u][d],x=h[u+1][d],m=h[u+1][d+1],p=h[u][d+1],S=v=>[v[0],v[1],v[2]*f],M=new fe;M.setAttribute("position",new Bt([g,x,m,g,m,p].flatMap(S),3)),l.add(M,d===2?i:e,0,0,0,0,0,0,.05)}l.box(s*.84,.15,t*.8,"#a3763f",-.2,1.75,0),l.box(s*.2,1.3,t*.74,e,-s*.385,1.9,0),l.box(s*.22,.15,t*.8,"#a3763f",-s*.385,3.2,0);for(let u of[-.9,0,.9])l.win(-s*.5-.03,2.2,u*t*.24,-Math.PI/2,.5,.6);for(let u=0;u<5;u++)for(let d of[1,-1])l.add(new pe(.14,.17,.9,7),"#1c1c20",-s*.22+u*s*.12,1.05,d*t*.52,Math.PI/2);return l.beam(s*.42,2.6,0,s*.7,4.6,0,.13,"#8a5a30"),l.lantern(-s*.53,4.2,0,.26),(a===3?[-.27,.03,.3]:[.04]).forEach((u,d)=>{let f=a===3?[8.5,11.5,9.5][d]:9,g=u*s;l.cyl(.1,.2,f,"#8a5a30",g,1.8,0,8);for(let[x,m,p]of[[.3,1.55,.36],[.68,1.15,.27]]){let S=t*m,M=f*p,v=new yi(S,M,8,6),I=v.attributes.position;for(let T=0;T<I.count;T++){let A=I.getX(T)/S*2,C=I.getY(T)/M*2;I.setZ(T,(1-A*A*.7)*(1-C*C)*.95),I.setX(T,I.getX(T)*(1-C*.1))}l.add(v,n,g+.15,1.8+f*x+M/2,0,0,Math.PI/2,0,.03),l.beam(g,1.8+f*x+M,-S*.5,g,1.8+f*x+M,S*.5,.08,"#8a5a30")}for(let x of[1,-1])l.beam(g-.8,2.2,x*t*.46,g,f*.95+1.8,0,.025,"#2e2620");l.flag(g,1.8+f,0,1.2,r,1.5)}),l}var Gr=new de;for(let s=0;s<6;s++)Gr.add(new pe(.15-s*.01,.2-s*.012,.95,6),s%2?"#9a7348":"#84603b",s*s*.035,s*.88+.4,0,0,0,-.07*s);for(let s=0;s<9;s++){let t=new yi(2.9,.75,6,2),e=t.attributes.position;for(let i=0;i<e.count;i++){let n=e.getX(i)/2.9+.5,r=e.getY(i);e.setXYZ(i,n*2.7,Math.sin(n*2.5)*.85-n*n*1.75-Math.abs(r)*.5,r*(Math.sin(Math.min(1,n*1.15+.12)*2.95)+.05))}Gr.add(t,s%2?"#4f9a3a":"#3b8434",1,5.25,0,0,s*.698,0,.1)}for(let s=0;s<3;s++)Gr.add(new Un(.17,0),"#5a3a22",1+Math.cos(s*2.1)*.22,5.05,Math.sin(s*2.1)*.22);var wa=new de;wa.cyl(.14,.24,1.6,"#6b4a2e");for(let[s,t,e,i,n,r=1]of[[0,2.3,0,1.2,"#2f7d38"],[.8,1.9,.3,.85,"#3d8f3c",0],[-.7,2,-.4,.9,"#27692f",0],[.1,3.1,-.1,.8,"#4a9c40"]])wa.add(new Un(i*(r?1:1.12),r),n,s,t,e);var Sa=new de;for(let s=0;s<5;s++)Sa.cyl(.05,.06,Jt(1.4,2),s%2?"#a9c24c":"#7fae3c",Jt(-.25,.25),0,Jt(-.25,.25),4,Jt(-.15,.15),0,Jt(-.15,.15));for(let s=0;s<6;s++)Sa.box(.1,.05,1.1,"#93c24a",0,1.3+s*.1,0,.6,s,0);var gx={tavern:[0,-1,.86],distillery:[-.9,0,.84],barracks:[0,-1.2,.96],lumber:[1.4,0,.74],fishing:[0,-1.2,.85],mansion:[0,0,1],shack:[0,-.2,.95]},Ea=Gt,Wr=P,xx={villager:[["#c8453a","#e8dcc0","#3f6f9e","#d9a441","#5a8a4a"],"straw"],musketeer:[["#1f8f8a"],"tricorn","musket"],cutlass:[["#b3282d"],"bandana","cutlass"],militia:[["#8a6a3c"],"straw","fork"],marine:[["#f4e7b0"],"shako","musket"],sailor:[["#e9eef5"],"cap","cutlass"]};function vx(){let t=new Uint8Array(262144),e=512/64;for(let n=0;n<512;n++)for(let r=0;r<512;r++){let o=r/e,a=n/e,l=Math.floor(o),c=Math.floor(a),h=Ye(0,1,o-l),u=Ye(0,1,a-c),d=(f,g)=>Pe(f%64,g%64);t[n*512+r]=255*ne(ne(d(l,c),d(l+1,c),h),ne(d(l,c+1),d(l+1,c+1),h),u)}let i=new Xi(t,512,512,qs);return i.wrapS=i.wrapT=Li,i.minFilter=cn,i.magFilter=pi,i.generateMipmaps=!0,i.unpackAlignment=1,i.needsUpdate=!0,i}var Ta=class{constructor(t="medium"){let e=this.renderer=new Wo({antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=la,e.toneMapping=Nr,e.toneMappingExposure=1.02,this.el=e.domElement,this.el.id="world",this.scene=new Er,this.scene.fog=new Xo("#f3b98c",130,420),this.camera=new Ne(36,1,1,1200),this.cam={x:3,z:12,dist:88,yaw:.12,pitch:.62},this.now={...this.cam},this.shake=0,this.time=0,this.mood=0,this.meshes=new Map,this.shipM=new Map,this.boatM=new Map,this.kits={},this.corpses=[],this.parts=[],this.tracers=[],this.rubbles=[],this.fx=new gi,this.scene.add(this.fx),this.light(),this.sky(),this.terrain(),this.water(),this.volcano(),this.plants(),this.veins(),this.clouds(),this.people(),this.overlays(),this.decor(),this.thumbs(),this.quality(t),addEventListener("resize",()=>this.resize())}light(){let t=this.SUN=new Wr(75,52,48),e=this.sun=new Ur("#ffd09a",3.6);e.position.copy(t),e.castShadow=!0,Object.assign(e.shadow.camera,{left:-85,right:85,top:75,bottom:-70,near:1,far:260}),e.shadow.bias=-4e-4,e.shadow.normalBias=.12,this.hemi=new Lr("#a9cdf2","#7a6548",1.25),this.scene.add(e,this.hemi);let i=(n,r,o,a,l,c="#ff9b45")=>{let h=new sa(c,a,l,1.8);return h.position.set(n,r,o),this.scene.add(h),h};i(cs.x,le(25,-14)+3.5,-5,50,18),this.crater=i(Ki,38,Ji+2,420,34,"#ff5a1a"),i(1,4.2,47,22,11),this.tavernL=i(0,-50,0,0,13),this.blast=i(0,-50,0,0,24,"#ffb060")}sky(){this.skyU={mood:{value:0},night:{value:0}},this.nightK=0;let t=new ae(new ke(700,40,24),new ue({side:We,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float mood;uniform float night;void main(){float y=max(p.y,0.);
        vec3 c=mix(vec3(.95,.50,.27),vec3(.86,.42,.36),smoothstep(0.,.10,y));c=mix(c,vec3(.30,.36,.56),smoothstep(.07,.27,y));c=mix(c,vec3(.07,.17,.36),smoothstep(.22,.7,y));
        vec3 d=mix(vec3(.62,.26,.16),vec3(.20,.13,.19),smoothstep(0.,.16,y));d=mix(d,vec3(.05,.06,.12),smoothstep(.12,.5,y));
        vec3 nt=mix(vec3(.10,.16,.27),vec3(.012,.025,.07),smoothstep(0.,.35,y));
        vec3 g=floor(p*150.);float st=fract(sin(dot(g,vec3(12.9,78.2,37.7)))*43758.5);nt+=vec3(.9,.95,1.)*step(.9965,st)*smoothstep(.03,.2,y)*(.4+.6*fract(st*999.));
        float mn=dot(p,normalize(vec3(-.45,.38,-.8)));nt+=vec3(.95,.95,.82)*smoothstep(.9988,.9991,mn)+vec3(.12,.16,.22)*smoothstep(.97,1.,mn);
        gl_FragColor=vec4(mix(mix(c,d,mood),nt,night),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`}));t.renderOrder=-1,this.scene.add(t)}terrain(){let t=new yi(190,150,230,182);t.rotateX(-Math.PI/2);let e=t.attributes.position;for(let u=0;u<e.count;u++){let d=e.getX(u)+(Pe(u,1)-.5)*.35,f=e.getZ(u)+(Pe(u,2)-.5)*.35;e.setXYZ(u,d,le(d,f),f)}let i=[],n=t.index.array;for(let u=0;u<n.length;u+=3)Math.max(e.getY(n[u]),e.getY(n[u+1]),e.getY(n[u+2]))>-1.2&&i.push(n[u],n[u+1],n[u+2]);t.setIndex(i),t=t.toNonIndexed(),t.deleteAttribute("uv"),t.computeVertexNormals();let r=t.attributes.position,o=t.attributes.normal,a=new Float32Array(r.count*3),l=new mt,c=new mt;for(let u=0;u<r.count;u+=3){let d=(r.getX(u)+r.getX(u+1)+r.getX(u+2))/3,f=(r.getY(u)+r.getY(u+1)+r.getY(u+2))/3,g=(r.getZ(u)+r.getZ(u+1)+r.getZ(u+2))/3,x=Qs(d*.16,g*.16),m=Math.hypot(d-Ki,g-Ji);l.set("#5f9a38").lerp(c.set("#8fb845"),Ye(.35,.65,x)).lerp(c.set("#2f7436"),Ye(5,15,f)*.8),er(d,g)&&l.lerp(c.set("#5d5a26"),.55),l.lerp(c.set("#8d7b64"),Ye(.8,.62,o.getY(u))*.9),l.lerp(c.set("#4a3f42"),Ye(17,26,f+x*7)*(m<40?1:0)),l.lerp(c.set("#2a2226"),Ye(27,34,f)*(m<14?1:0)),l.lerp(c.set("#f0d79c"),Ye(2,1.2,f+(x-.5))),l.lerp(c.set("#c9a068"),Ye(1.7,1,tr(d,g)+(x-.5)*.8)*.9),l.multiplyScalar(1+(Pe(u,5)-.5)*.1);for(let p=0;p<3;p++)l.toArray(a,(u+p)*3)}t.setAttribute("color",new Te(a,3));let h=new ae(t,Vr);h.receiveShadow=h.castShadow=!0,this.scene.add(h)}water(){let t=this.SUN,e=256,i=new Uint16Array(e*e);for(let o=0;o<e;o++)for(let a=0;a<e;a++)i[o*e+a]=Wu.toHalfFloat(le((a+.5)/e*190-95,(o+.5)/e*150-75));let n=new Xi(i,e,e,qs,ze);n.minFilter=n.magFilter=pi,n.needsUpdate=!0;let r=new ae(new yi(1600,1600).rotateX(-Math.PI/2),new ue({uniforms:{t:{value:3},hm:{value:n},sun:{value:t.clone().normalize()},mood:{value:0},night:{value:0},nm:{value:vx()}},vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec3 w;uniform float t;uniform sampler2D hm;uniform vec3 sun;uniform float mood;uniform float night;uniform sampler2D nm;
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
      }`}));this.waterU=r.material.uniforms,this.scene.add(r)}volcano(){let t=new ti({color:new mt(4.2,.95,.12),side:ai}),e=this.scene;this.lava=t;let i=new ae(new jo(6.2,24).rotateX(-Math.PI/2),t);i.position.set(Ki,30.6,Ji),e.add(i);for(let[n,r,o]of[[1.05,25,1.25],[1.75,17,.8]]){let a=[],l=[],c=n;for(let u=0;u<=90;u++){let d=u/90,f=ne(7.2,r,d);c=n+Math.sin(d*9)*.09+Math.sin(d*21)*.02;let g=Ki+Math.cos(c)*f,x=Ji+Math.sin(c)*f,m=o*(1-d*.7)*(1+.18*Math.sin(u*.5)),p=-Math.sin(c),S=Math.cos(c);for(let M of[-1,0,1]){let v=g+p*m*M,I=x+S*m*M;a.push(v,Math.max(le(v,I),le(g,x))+.25,I)}if(u){let M=u*3;l.push(M-3,M,M-2,M-2,M,M+1,M-2,M+1,M-1,M-1,M+1,M+2)}}let h=new fe;h.setAttribute("position",new Bt(a,3)),h.setIndex(l),e.add(new ae(h,t))}}scatter(t,e,i=Hr){let n=new zi(t.geometry(),i,e.length),r=new _e,o=new mt;return e.forEach(([a,l,c,h=0],u)=>{r.position.set(a,le(a,l)-.1,l),r.rotation.set(h,Pe(u,3)*6.28,h),r.scale.setScalar(c),r.updateMatrix(),n.setMatrixAt(u,r.matrix);let d=.8+Pe(u,4)*.4;n.setColorAt(u,o.setRGB(d,d,d))}),n.castShadow=n.receiveShadow=!0,this.scene.add(n),n}veins(){let t=(n,r,o)=>{let a=new zi(n,r,o);return a.castShadow=!0,a.visible=!1,this.scene.add(a),a},e=new _e,i=30*Yr.length;this.oreM=[t(new Ln(.55,0),new Nn({color:"#75695f",flatShading:!0}),i),t(new Gs(.26,0),Jc,i)],this.ore=[],Yr.forEach(([n,r,o,a],l)=>{for(let c=0;c<30;c++){let h=Pe(c,l+20)*6.28,u=Math.sqrt(Pe(l+30,c))*o*.8,d=n+Math.cos(h)*u,f=r+Math.sin(h)*u,g=le(d,f),x=g<.8||Pe(c,l+50)>.4+a*.6?0:.7+Pe(c,l+40)*.8,m=l*30+c;this.ore.push([d,f]),e.position.set(d,g+.1,f),e.rotation.set(c,c*2,0),e.scale.setScalar(x),e.updateMatrix(),this.oreM[0].setMatrixAt(m,e.matrix),e.position.y+=.5*x,e.position.x+=.25,e.updateMatrix(),this.oreM[1].setMatrixAt(m,e.matrix)}})}reset(t){for(let e of[this.meshes,this.shipM,this.boatM]){for(let i of e.values())this.scene.remove(i),i.scaf&&this.scene.remove(i.scaf);e.clear()}for(let e of[...this.rubbles,...this.beached])this.scene.remove(e);this.rubbles=[],this.beached=[],this.corpses=[],this.eye=null,this.resKey=null;for(let e of this.oreM)e.visible=t.mission===2}plants(){this.palmM=this.scatter(Gr,ls),this.treeM=this.scatter(wa,On,Vr)}clearTrees(t){let e=new Ea().makeScale(0,0,0);for(let[i,n]of[[On,this.treeM],[ls,this.palmM],[this.ore,this.oreM[0]],[this.ore,this.oreM[1]]]){let r=!1;i.forEach((o,a)=>{Math.abs(o[0]-t.x)<t.w/2+1.3&&Math.abs(o[1]-t.z)<t.d/2+1.3&&(n.setMatrixAt(a,e),r=!0)}),r&&(n.instanceMatrix.needsUpdate=!0)}}clouds(){let t=[];[[-190,62,-330,1.5],[150,70,-350,1.7],[40,88,-380,1.2],[235,48,-330,1.1],[-60,50,-400,1.2],[-320,70,-100,1.6],[320,66,40,1.4],[-120,74,360,1.5],[160,60,340,1.3]].forEach(([n,r,o,a],l)=>{for(let c=0;c<16;c++){let h=Pe(c,l),u=Pe(l+9,c),d=1-Math.abs(c%8-3.5)/4.4,f=c>7?1:0;t.push([n+(c%8-3.5)*9*a+(h-.5)*7,r+f*d*5*a+(u-.5)*3,o+(u-.5)*16,(6+h*5)*a*(.45+d*.65)])}}),this.cloudMat=new dn({color:"#ffd8c0",emissive:"#c8705c",emissiveIntensity:.35,roughness:1,fog:!1,flatShading:!1});let e=new zi(new Un(1,3),this.cloudMat,t.length),i=new _e;t.forEach(([n,r,o,a],l)=>{i.position.set(n,r,o),i.scale.set(a*1.25,a*.72,a),i.updateMatrix(),e.setMatrixAt(l,i.matrix)}),e.frustumCulled=!1,this.scene.add(e)}people(){let t=(e,i=220,n=!1)=>{let r=new de;e(r);let o=new zi(r.geometry(),Vr,i);return o.castShadow=!0,o.frustumCulled=!1,o.count=0,n&&o.setColorAt(0,new mt("#fff")),this.scene.add(o),o};this.P={torso:t(e=>{e.cyl(.17,.24,.44,"#fff",0,.36,0,8),e.box(.4,.07,.3,"#4a3020",0,.4,0,0,0,0,0)},220,!0),head:t(e=>{e.add(new ke(.17,9,7),"#d19a6c",0,.95,0)}),leg:t(e=>e.box(.13,.38,.15,"#4b3a30",0,-.36,0),440),arm:t(e=>{e.box(.1,.34,.12,"#fff",0,-.33,0,0,0,0,0),e.box(.1,.09,.11,"#d19a6c",0,-.41,0)},440,!0),straw:t(e=>{e.cyl(.31,.31,.04,"#e3c474",0,1.03,0,10),e.cyl(.11,.17,.16,"#e3c474",0,1.05,0,8)}),tricorn:t(e=>{e.add(new pe(.32,.24,.1,3),"#1d1b22",0,1.07,0,0,Math.PI),e.cyl(.12,.17,.12,"#1d1b22",0,1.08,0,8)}),bandana:t(e=>{e.add(new ke(.185,9,5,0,6.3,0,1.4),"#e8b62e",0,.98,0),e.box(.08,.16,.05,"#e8b62e",.05,.82,-.17)}),shako:t(e=>{e.cyl(.19,.17,.27,"#27366b",0,1.02,0,9),e.cyl(.2,.2,.04,"#e8c34a",0,1.27,0,9),e.cyl(.03,.05,.16,"#d3202c",0,1.3,0,5)}),cap:t(e=>{e.cyl(.2,.17,.1,"#d3202c",0,1.05,0,9)}),musket:t(e=>{e.box(.05,.07,.95,"#6b4529",0,0,.1),e.cyl(.02,.025,.8,"#33343a",0,-.4,.55,6,Math.PI/2)}),cutlass:t(e=>{e.box(.035,.08,.62,"#dfe5ea",0,0,.36),e.box(.12,.12,.05,"#d9a441",0,-.02,.05)}),fork:t(e=>{e.box(.04,.04,1.2,"#8a5a30",0,0,.3);for(let i of[-.09,0,.09])e.box(.02,.02,.25,"#555",i,0,1)}),hammer:t(e=>{e.box(.04,.04,.45,"#8a5a30",0,0,.2),e.box(.18,.1,.1,"#777c84",0,-.03,.42)}),rod:t(e=>e.box(.025,.025,1.5,"#8a5a30",0,0,.7),40),rum:t(e=>{e.cyl(.19,.19,.42,"#8a5a30",0,-.21,0,9),e.cyl(.205,.205,.05,"#3b3230",0,.08,0,9),e.cyl(.205,.205,.05,"#3b3230",0,-.13,0,9)}),sugar:t(e=>e.add(new ke(.24,7,5).scale(1.2,.8,1),"#f1e8d2",0,0,0)),timber:t(e=>{for(let i of[-.12,.1])e.add(new pe(.09,.09,1.1,7),"#9a6a3a",i,0,0,Math.PI/2)}),gold:t(e=>{e.box(.42,.22,.32,"#7d5230",0,-.12,0);for(let[i,n]of[[-.1,0],[.09,.05],[0,-.07]])e.add(new Ln(.11,0),"#ffc93a",i,.13,n)}),food:t(e=>{e.box(.42,.2,.3,"#a87a44",0,-.12,0);for(let i of[-.1,.08])e.add(new _i(.07,.34,4),"#a9c4d4",i,.1,0,1.3)})},this.tmp={a:new Ea,b:new Ea,c:new Ea,q:new xi,e:new qe,v:new Wr,s:new Wr,col:new mt}}inst(t,e,i){let n=this.P[t];n.count>=n.instanceMatrix.count||(n.setMatrixAt(n.count,e),i&&n.setColorAt(n.count,this.tmp.col.set(i)),n.count++)}joint(t,e,i,n,r,o=0){let a=this.tmp;return a.b.makeRotationFromEuler(a.e.set(r,0,o)),a.b.setPosition(e,i,n),a.c.multiplyMatrices(t,a.b)}person(t,e,i,n,r,o,a=0){let l=this.tmp,c=xx[t],h=c[0][(e.look||0)%c[0].length],u=1.8,d=e.walk&&!a,f=this.time*(t==="villager"?9:11)+e.id*1.7,g=d?Math.sin(f):0;l.q.setFromEuler(l.e.set(-a*1.5,o,0,"YXZ")),l.a.compose(l.v.set(i,n+(d?Math.abs(Math.cos(f))*.06:0)+a*.15,r),l.q,l.s.setScalar(u));let x=l.a;this.inst("torso",x,h),this.inst("head",x),this.inst(c[1],x),this.inst("leg",this.joint(x,.09,.38,0,g*.75)),this.inst("leg",this.joint(x,-.09,.38,0,-g*.75));let m=-g*.6,p=g*.6,S=c[2],M=this.simTime-(e.swing??-9);e.carry?(m=p=-2.75,this.inst(e.carry,this.joint(x,0,1.32,0,0)),S=null):e.act==="melee"?p=M<.3?-2.4+M*6:-1.6:e.act==="aim"?p=m=-1.5:S==="musket"?p=-.95:e.act==="hammer"||e.act==="chop"?(p=-1.4+Math.sin(this.time*8+e.id)*.9,S="hammer"):e.act==="fish"&&(p=m=-1.1+Math.sin(this.time*1.5+e.id)*.15,S="rod"),this.inst("arm",this.joint(x,.23,.78,0,m,.1),h);let v=this.joint(x,-.23,.78,0,p,-.1);this.inst("arm",v,h),S&&!a&&(l.b.makeRotationX(e.act==="aim"?1.5:S==="musket"?-.2:1.1),l.b.setPosition(0,-.36,0),l.b.premultiply(v),this.inst(S,l.b))}overlays(){let t=(l,c)=>new ti({color:l,transparent:!0,opacity:c,depthWrite:!1,side:ai,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4}),e=(l,c,h)=>{let u=new zi(l,c,h);return u.count=0,u.frustumCulled=!1,this.fx.add(u),u},i=new Qo(.42,.56,18).rotateX(-Math.PI/2);this.rings=e(i,t("#8dff6a",.95),80),this.foeRings=e(i,t("#ff3b2e",.75),120),this.cellsOK=e(new yi(1.86,1.86).rotateX(-Math.PI/2),t("#6dff7a",.45),300),this.cellsBad=e(new yi(1.86,1.86).rotateX(-Math.PI/2),t("#ff4a3a",.5),300),this.ballM=new zi(new ke(.34,10,8),new dn({color:"#1a1a1e",roughness:.5}),40),this.ballM.count=0,this.ballM.frustumCulled=!1,this.scene.add(this.ballM),this.loops={};for(let[l,c]of[["range","#ffe28a"],["soil","#ffe28a"],["pick","#ffffff"]]){let h=new fe;h.setAttribute("position",new Te(new Float32Array(291),3));let u=new Ko(h,new Cr({color:c,fog:!1,depthTest:!1,transparent:!0,opacity:.9}));u.frustumCulled=!1,u.visible=!1,this.fx.add(u),this.loops[l]=u}this.arrow=new ae(new _i(.9,2,4).rotateX(Math.PI),new ti({color:new mt(2.4,1.7,.3),fog:!1})),this.arrow.visible=!1,this.fx.add(this.arrow),this.flags=[];let n=new de;n.flag(0,0,0,3.2,"#ffffff",1.4),this.flagKit=n;for(let l=0;l<9;l++){let c=n.group();c.visible=!1,this.scene.add(c),this.flags.push(c)}this.ghostMat=new ti({color:"#8dff9a",transparent:!0,opacity:.45,depthWrite:!1});let r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d");for(let l=0;l<26;l++){let c=l*2.4,h=30*Math.sqrt(l/26),u=64+Math.cos(c)*h,d=64+Math.sin(c)*h,f=o.createRadialGradient(u,d,0,u,d,30),g=255-Math.max(0,d-50)*1.6|0;f.addColorStop(0,`rgba(${g},${g},${g},.34)`),f.addColorStop(1,`rgba(${g},${g},${g},0)`),o.fillStyle=f,o.fillRect(0,0,128,128)}let a=new Jo(r);a.colorSpace=oi;for(let l=0;l<340;l++){let c=new $o(new Ar({map:a,transparent:!0,depthWrite:!1,fog:!1}));c.visible=!1,this.fx.add(c),this.parts.push({s:c,life:0})}this.partI=0;for(let l=0;l<24;l++){let c=new ae(new vi(.05,.05,1),new ti({color:new mt(3,2.2,1),transparent:!0}));c.visible=!1,this.fx.add(c),this.tracers.push({m:c,t:0})}}puff(t,e,i,n={}){let r=this.parts[this.partI=(this.partI+1)%this.parts.length],o=a=>(Math.random()-.5)*a;Object.assign(r,{life:n.life||2,max:n.life||2,vx:(n.vx||0)+o(n.spread||.5),vy:(n.vy??1.2)+o(.4),vz:(n.vz||0)+o(n.spread||.5),r0:n.r0||.8,r1:n.r1||2.4,op:n.op||.7,g:n.g||0}),r.s.position.set(t+o(n.jit||.4),e,i+o(n.jit||.4)),r.s.material.color.set(n.color||"#cfc4bb"),n.hot&&r.s.material.color.multiplyScalar(n.hot),r.s.material.blending=n.add?ks:En,r.s.material.rotation=Math.random()*6,r.s.visible=!0}loop(t,e,i,n,r=n){let o=this.loops[t];if(!n){o.visible=!1;return}let a=o.geometry.attributes.position;for(let l=0;l<97;l++){let c=l/96*Math.PI*2,h=e+Math.cos(c)*n,u=i+Math.sin(c)*r;a.setXYZ(l,h,Math.max(.2,we(h,u))+.35,u)}a.needsUpdate=!0,o.visible=!0}model(t,e=0){let i=t+(t==="shack"?e%6:"");this.kits[i]||(this.kits[i]=t==="shack"?$i.shack(e%6):t==="cannon"?$i.cannonBase():$i[t]());let n=this.kits[i].group(),r=new gi,o=gx[t];o&&(n.position.set(o[0],0,o[1]),n.scale.setScalar(o[2])),r.add(n);let a=re[t];if(["tavern","distillery","barracks","mansion","lumber"].includes(t)){let h=new ae(this.box1||=new vi(1,1,1),this.stone||=new dn({color:"#8c8074",roughness:.95}));h.scale.set(a.w*.94,3,a.d*.9),h.position.y=-1.52,h.receiveShadow=!0,r.add(h)}if(t==="goldmine"){let h=new ae(this.box1||=new vi(1,1,1),this.dirt||=new Nn({color:"#7b6a57"}));h.scale.set(6,7,6),h.position.y=-3.5,h.receiveShadow=h.castShadow=!0,r.add(h)}if(t==="plantation"){this.caneG||=Sa.geometry();let h=[];for(let f=-3;f<=3;f++)for(let g=0;g<11;g++){let x=-4.6+g*.9,m=f*1.1;x<-1&&m<-1||h.push([x,m])}let u=new zi(this.caneG,Hr,h.length),d=new _e;h.forEach(([f,g],x)=>{d.position.set(f+(Pe(x,7)-.5)*.3,0,g),d.rotation.y=x,d.scale.setScalar(.8+Pe(x,8)*.35),d.updateMatrix(),u.setMatrixAt(x,d.matrix)}),u.castShadow=u.receiveShadow=!0,r.add(u)}if(t==="cannon"){this.kits.gun||=$i.cannonGun();let h=this.kits.gun.group();h.position.y=7.7,r.add(h),r.gun=h}let l=new gi,c=t==="gate"?1:t==="plantation"?.94:.85;return r.scale.set(c,.85,c),l.add(r),l.gun=r.gun,l}decor(){let t=(r,o,a,l,c,h=1)=>{let u=r.group();return u.position.set(o,a,l),u.rotation.y=c,u.scale.setScalar(h),this.scene.add(u),u};t($i.dock(),2,1.35,27,0),this.pirate=t(ba({}),17,0,43.5,-.62),this.sloop=t(ba({L:9,W:2.8,hull:"#8a5a34",band:"#4fa79c",sail:"#f3e3c0",flag:"#c02336",masts:1}),-12,0,43,2.5),this.spanish=ba({hull:"#4a3530",band:"#e8dcc0",sail:"#f7ecd6",flag:"#c9252b"}),this.boatKit=$i.rowboat(),this.rubbleKit=$i.rubble(),this.scaffoldKit=$i.scaffold(),this.merchant=t(this.spanish,-6,0,78,1.35,.95),this.merchant.visible=!1,this.beached=[],this.wallM=new zi($i.wall().geometry(),Vr,700),this.wallM.count=0,this.wallM.castShadow=this.wallM.receiveShadow=!0,this.wallM.frustumCulled=!1,this.wallM.setColorAt(0,new mt("#fff")),this.scene.add(this.wallM);let e=new de,i=(r,o,a)=>{let l=le(r,o);a((c,h,u,d,f=0,g=0,x=0,...m)=>e.box(c*1.3,h*1.3,u*1.3,d,r+f*1.3,l+g*1.3,o+x*1.3,...m),r,l,o)};for(let[r,o,a]of[[6.5,14.5,"#d9534a"],[7,10.6,"#3f8fb5"]])i(r,o,l=>{for(let c of[-1,1])for(let h of[-.6,.6])l(.1,1.7,.1,"#6b4529",c,0,h);l(2.3,.12,1.5,"#a87a44",0,.8,0);for(let c=0;c<5;c++)l(.48,.06,1.8,c%2?"#fff3dc":a,-.96+c*.48,1.72,0,.12);for(let c=0;c<4;c++)l(.3,.22,.3,["#e8b62e","#7fae3c","#d9534a","#e88a3c"][c],-.8+c*.5,.92,0)});i(-3,14.6,r=>{r(1.6,.15,1,"#93683c",0,.5,0);for(let o of[-1,1])e.add(new pe(.55,.55,.13,12),"#5b3a24",-3,le(-3,14.6)+.55,14.6+o*.75,Math.PI/2);r(.6,.5,.6,"#b08048",-.2,.65,0),r(1.4,.07,.07,"#6b4529",1.4,.5,.3),r(1.4,.07,.07,"#6b4529",1.4,.5,-.3)});let n=e.group();this.scene.add(n),this.decorG=n}thumbs(){let t=this.renderer,e=new Er,i=new Ne(30,1.3,.1,200);this.thumb={},t.setPixelRatio(1),t.setSize(156,120),t.setClearColor(0,0);let n=new Ur("#ffe2b8",3.4);n.position.set(5,8,7),e.add(n,new Lr("#cfe4ff","#8a7558",1.8)),e.background=new mt("#2c5a63");for(let r of Object.keys(re)){if(r==="dock")continue;let o=r==="wall"?new gi:this.model(r,1);if(r==="wall")for(let h=-1;h<=1;h++){let u=new ae(this.wallM.geometry,Hr);u.position.x=h*2,o.add(u)}e.add(o);let a=re[r],l=Math.max(a.w,a.d,{watchtower:13,cannon:11,wall:6,gate:7,shack:5.5}[r]||0)*1.35,c={watchtower:7.5,cannon:5,gate:3.6,mansion:6,tavern:4}[r]||2.2;i.position.set(l*.8,c+l*.75,l*1.35),i.lookAt(0,c,0),t.render(e,i),this.thumb[r]=this.el.toDataURL("image/png"),e.remove(o)}}quality(t){this.q=t;let e=t==="high",i=t==="low";if(this.renderer.setPixelRatio(i?Math.min(devicePixelRatio,1)*(this.lowScale||1):Math.min(devicePixelRatio,e?1.5:1)),this.renderer.shadowMap.type=e?la:aa,this.renderer.shadowMap.autoUpdate=!1,this.shadowEvery=e?2:i?5:3,this.sun.shadow.mapSize.setScalar(e?4096:2048),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.scene.traverse(n=>{if(n.material)for(let r of[n.material].flat())r.needsUpdate=!0}),this.glow=i?.5:1,jc.color.setRGB(3.2*this.glow,1.75*this.glow,.6*this.glow*(i?.7:1)),this.composer?.dispose(),this.composer=null,!i){let n=this.composer=new xa(this.renderer,new Ce(4,4,{type:ze,samples:e?4:2}));if(n.addPass(new va(this.scene,this.camera)),e){let r=new Br(this.scene,this.camera,4,4);r.updateGtaoMaterial({radius:1.6,distanceExponent:1.5,thickness:1.5,scale:1.1}),r.blendIntensity=.85;let o=r.overrideVisibility.bind(r);r.overrideVisibility=()=>{o(),this.fx.visible=!1},n.addPass(r)}n.addPass(new Zs(new ft(4,4),.38,.55,1.05)),n.addPass(new Ma)}this.resize()}resize(){let t=innerWidth,e=innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e))}lookout(t){let e=this.cam,i=t.y??Math.max(0,le(t.x,t.z)),n=t.type==="mansion",r=n||t.type==="dock"?Math.PI:Math.atan2(-t.x,-t.z),o={tavern:9,distillery:7,watchtower:15,cannon:9,gate:7,wall:4.8,barracks:6,plantation:2,dock:3}[t.type]||5.5;e.x=Ct(t.x,-80,80),e.z=Ct(t.z,-50,75),this.eye={b:t,x:t.x,y:n?i+8:i+o*.85+2.5,z:n?t.z+t.d/2+3:t.z,yaw:r,tilt:-.1,ny:r,nt:-.1,cx:e.x,cz:e.z,cd:e.dist,cy:e.yaw}}updateCam(t){let e=this.cam,i=this.now,n=1-Math.exp(-t*10);e.x=Ct(e.x,-80,80),e.z=Ct(e.z,-50,75),e.dist=Ct(e.dist,18,150),e.pitch=Ct(e.pitch,.04,1.35);for(let f of["x","z","dist","yaw","pitch"])i[f]+=(e[f]-i[f])*n;let r=Ct(le(i.x,i.z),0,12),o=Math.cos(i.pitch)*i.dist,a=i.x+Math.sin(i.yaw)*o,l=i.z+Math.cos(i.yaw)*o,c=r+Math.sin(i.pitch)*i.dist;c=Math.max(c,le(a,l)+4),this.shake=Math.max(0,this.shake-t*1.6);let h=this.shake*.5;this.camera.position.set(a+(Math.random()-.5)*h,c+(Math.random()-.5)*h,l),this.camera.lookAt(i.x,r+2,i.z);let u=this.eye;u&&(u.yaw-=e.yaw-u.cy,e.yaw=u.cy,u.b.gone||e.x!==u.cx||e.z!==u.cz||e.dist!==u.cd?u=this.eye=null:(u.ny+=(u.yaw-u.ny)*n,u.nt+=(u.tilt-u.nt)*n,this.lastEye=u)),this.up=this.lastEye?Ct((this.up||0)+(u?1:-1)*Math.max(0,t)*1.8,0,1):0;let d=36+16*this.up;if(d!==this.camera.fov&&(this.camera.fov=d,this.camera.updateProjectionMatrix()),this.up){let f=this.lastEye,g=this.up*this.up*(3-2*this.up),x=this.camera.quaternion.clone(),m=this.camera.position.clone(),p=Math.cos(f.nt);this.camera.position.set(f.x,f.y,f.z),this.camera.lookAt(f.x-Math.sin(f.ny)*p,f.y+Math.sin(f.nt),f.z-Math.cos(f.ny)*p),this.camera.quaternion.slerpQuaternions(x,this.camera.quaternion.clone(),g),this.camera.position.lerpVectors(m,this.camera.position.clone(),g)}this.camera.updateMatrixWorld()}ray(t,e){let i=this.rc||=new oa;return i.setFromCamera(new ft(t/innerWidth*2-1,1-e/innerHeight*2),this.camera),i.ray}ground(t,e){let i=this.ray(t,e),n=new Wr,r=0;for(let o=2;o<500;o+=1.2){if(i.at(o,n),n.y<=Math.max(0,we(n.x,n.z))){let a=r,l=o;for(let c=0;c<10;c++){let h=(a+l)/2;i.at(h,n),n.y<=Math.max(0,we(n.x,n.z))?l=h:a=h}return i.at(l,n),{x:n.x,z:n.z}}r=o}return null}building(t,e,i){let n=this.ray(e,i),r=new Ni,o=new Wr,a=null,l=1e9,c={mansion:12,tavern:9,distillery:6,watchtower:15,cannon:9,wall:4.8,gate:7,barracks:5,plantation:2};for(let u of t.buildings){let d=u.type==="wall"||u.type==="gate"?0:.06*Math.min(u.w,u.d);if(r.min.set(u.x-u.w/2+d,u.y-1,u.z-u.d/2+d),r.max.set(u.x+u.w/2-d,u.y+(c[u.type]||4.5)*.85,u.z+u.d/2-d),n.intersectBox(r,o)){let f=o.distanceTo(this.camera.position);f<l&&(l=f,a=u)}}let h=this.ground(e,i);return!a&&h&&Math.abs(h.x-2)<7&&h.z>27&&h.z<50&&(Math.abs(h.x-2)<2.5||h.z>44)?t.dock:a}project(t,e,i){let n=this.tmp.v.set(t,e,i).project(this.camera);return{x:(n.x+1)/2*innerWidth,y:(1-n.y)/2*innerHeight,on:n.z<1&&Math.abs(n.x)<1.05&&Math.abs(n.y)<1.05,behind:n.z>1}}event(t){if(t.type==="shot"){let e=t.tx-t.x,i=t.tz-t.z,n=Math.hypot(e,i)||1,r=t.y+1.5;this.puff(t.x+e/n,r,t.z+i/n,{life:1.1,r0:.5,r1:1.7,vx:e/n*1.4,vz:i/n*1.4,vy:.4,op:.75,color:"#efe9e0"}),this.puff(t.x+e/n,r,t.z+i/n,{life:.1,r0:1,r1:1.2,color:"#ffb84a",hot:3,add:!0,op:1,jit:0});let o=this.tracers.find(a=>a.t<=0);o&&(o.t=.09,o.m.position.set((t.x+t.tx)/2,(r+t.ty+1)/2,(t.z+t.tz)/2),o.m.scale.z=n*.8,o.m.lookAt(t.tx,t.ty+1,t.tz),o.m.visible=!0)}else if(t.type==="cannon"){let e=t.tx-t.x,i=t.tz-t.z,n=Math.hypot(e,i)||1;for(let r=0;r<6;r++)this.puff(t.x+e/n*2,t.y,t.z+i/n*2,{life:1.8,r0:1,r1:3.6,vx:e/n*(2+r),vz:i/n*(2+r),vy:.5,op:.8,color:"#e9e2d8"});this.puff(t.x+e/n*2,t.y,t.z+i/n*2,{life:.14,r0:2.5,r1:3,color:"#ffa040",hot:4,add:!0,op:1})}else if(t.type==="boom")if(t.wet)for(let e=0;e<9;e++)this.puff(t.x,.4,t.z,{life:1,r0:.7,r1:2,vy:7,g:13,spread:3,op:.85,color:"#e8f6f8"});else{for(let i=0;i<8;i++)this.puff(t.x,t.y+.6,t.z,{life:1.6,r0:1,r1:3.4,vy:2.4,spread:4,op:.8,color:i%2?"#6d5f55":"#a08d78"});for(let i=0;i<3;i++)this.puff(t.x,t.y+.8,t.z,{life:.25,r0:2,r1:3.4,color:"#ff8a30",hot:4,add:!0,op:1});this.blast.position.set(t.x,t.y+3,t.z),this.blast.intensity=160;let e=Math.hypot(t.x-this.now.x,t.z-this.now.z);e<45&&(this.shake=Math.min(1,this.shake+.5*(1-e/45)))}else if(t.type==="death")this.corpses.push({...t,t:0,id:Math.random()*99|0,yaw:t.yaw||Math.random()*6}),this.puff(t.x,(t.y||0)+.8,t.z,{life:.6,r0:.4,r1:1.2,color:"#a8372c",op:.6});else if(t.type==="collapse"){let e=t.b;for(let i=0;i<16;i++)this.puff(e.x+(Math.random()-.5)*e.w,e.y+1,e.z+(Math.random()-.5)*e.d,{life:2.6,r0:1.4,r1:5,vy:1.6,spread:3,op:.85,color:"#a99a88"});if(e.type!=="wall"){let i=this.rubbleKit.group();i.position.set(e.x,e.y,e.z),i.scale.set(e.w/4.5,1,e.d/4.5),this.scene.add(i),this.rubbles.push(i)}this.shake=Math.min(1,this.shake+.3)}else if(t.type==="landed"){let e=this.boatKit.group();e.position.set(t.x,Math.max(0,le(t.x,t.z)),t.z),e.rotation.y=t.yaw,e.scale.setScalar(1.6),this.scene.add(e),this.beached.push(e)}else if(t.type==="sunk")for(let e=0;e<10;e++)this.puff(t.x,.5,t.z,{life:1.2,r0:.6,r1:2.2,vy:6,g:12,spread:4,color:e%3?"#e8f6f8":"#7a5636"});else if(t.type==="built")for(let e=0;e<6;e++)this.puff(t.b.x+(Math.random()-.5)*t.b.w,t.b.y+.5,t.b.z+(Math.random()-.5)*t.b.d,{life:1,r0:.7,r1:2,color:"#e8d9b8",op:.5})}sync(t,e,i,n){this.time+=i,this.simTime=t.time;let r=this.time;this.waterU.t.value=3+r,this.updateCam(i);let o=t.phase==="siege"?1:t.phase==="prep"?.25:0;this.mood+=(o-this.mood)*Math.min(1,i*.4);let a=this.mood;this.skyU.mood.value=a,this.sun.intensity=ne(3.6,2.3,a),this.sun.color.set("#ffd09a").lerp(this.tmp.col.set("#ff9a62"),a),this.hemi.intensity=ne(1.25,.95,a),this.scene.fog.color.set("#f3b98c").lerp(this.tmp.col.set("#6d3d38"),a),this.waterU.mood.value=a,this.cloudMat.color.set("#ffd8c0").lerp(this.tmp.col.set("#6a4a50"),a),this.cloudMat.emissiveIntensity=ne(.35,.12,a),this.nightK+=((t.night?1:0)-this.nightK)*Math.min(1,i*.5);let l=this.nightK<.002?0:this.nightK,c=(d,f)=>d.lerp(this.tmp.col.set(f),l);this.skyU.night.value=this.waterU.night.value=l,this.sun.intensity=ne(this.sun.intensity,1.25,l),c(this.sun.color,"#a9c4ff"),this.hemi.intensity=ne(this.hemi.intensity,.95,l),c(this.hemi.color.set("#a9cdf2"),"#5f82c4"),c(this.scene.fog.color,"#1b2a44"),c(this.cloudMat.color,"#28344f"),this.cloudMat.emissiveIntensity*=1-l*.9,this.crater.intensity=420+Math.sin(r*3)*60,this.blast.intensity*=Math.exp(-i*9),this.lava.color.setRGB(4.2+Math.sin(r*2)*.5,.95+Math.sin(r*2.3)*.12,.12).multiplyScalar(this.glow);let h=(d,f)=>{d.position.y=Math.sin(r*.9+f)*.16,d.rotation.z=Math.sin(r*.7+f)*.022};h(this.pirate,0),h(this.sloop,2),this.merchant.visible=t.phase==="offer"||this.merchant.visible&&this.merchant.position.x<160,this.merchant.visible&&(h(this.merchant,4),t.phase!=="offer"&&(this.merchant.position.x+=i*7)),this.syncBuildings(t,i),this.syncPeople(t,e,i,n),this.syncShips(t,e,i),Math.random()<i*3.4&&this.puff(Ki,33,Ji,{life:14,r0:5,r1:19,vx:-2.6-Math.random(),vy:2.6,spread:.8,jit:4,op:.5,color:a>.5?"#4a3a42":"#6d5560"});for(let d of this.parts){if(d.life<=0)continue;if(d.life-=i,d.life<=0){d.s.visible=!1;continue}let f=1-d.life/d.max;d.vy-=d.g*i,d.s.position.x+=d.vx*i,d.s.position.y+=d.vy*i,d.s.position.z+=d.vz*i,d.s.scale.setScalar(ne(d.r0,d.r1,Math.sqrt(f))*1.5),d.s.material.opacity=d.op*Math.min(1,f*8+.3)*(1-f)}for(let d of this.tracers)d.t>0&&(d.t-=i,d.t<=0&&(d.m.visible=!1));let u=this.obj||=new _e;this.ballM.count=Math.min(40,t.balls.length),t.balls.slice(0,40).forEach((d,f)=>{let g=Math.min(1,(d.t+e*.1)/d.T);u.position.set(ne(d.x,d.tx,g),ne(d.y,d.ty,g)+Math.sin(g*Math.PI)*d.T*5,ne(d.z,d.tz,g)),u.scale.setScalar(1),u.rotation.set(0,0,0),u.updateMatrix(),this.ballM.setMatrixAt(f,u.matrix)}),this.ballM.instanceMatrix.needsUpdate=!0}syncBuildings(t,e){let i=this.time,n=0,r=this.obj||=new _e,o=this.tmp.col,a=null;for(let l of t.buildings){if(l.type==="wall"){l.cleared||(l.cleared=!0,this.clearTrees(l)),r.position.set(l.x,l.y-(1-l.progress)*3.6,l.z),r.rotation.set(0,0,0),r.scale.set(1,3.6/4.2,1),r.updateMatrix(),this.wallM.setMatrixAt(n,r.matrix);let u=.45+.55*l.hp/l.max;this.wallM.setColorAt(n++,o.setRGB(u,u,u));continue}let c=this.meshes.get(l.id);if(!c&&(c=this.model(l.type,l.id),c.position.set(l.x,l.y,l.z),c.rotation.y=l.rot*Math.PI/2,this.scene.add(c),this.meshes.set(l.id,c),this.clearTrees(l),!l.done)){let u=this.scaffoldKit.group();u.scale.set(l.w*.88,Math.min(7,3+re[l.type].time*.17),l.d*.88),u.position.set(l.x,l.y,l.z),this.scene.add(u),c.scaf=u}if(!l.done)c.scale.set(1,.08+.92*l.progress,1);else{c.scaf&&(this.scene.remove(c.scaf),c.scaf=null,c.pop=.35),c.pop=Math.max(0,(c.pop||0)-e);let u=1+Math.sin(c.pop*9)*c.pop*.35;c.scale.set(1,u,1)}if(c.gun&&l.aim!==void 0){let u=l.aim-c.rotation.y-c.gun.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),c.gun.rotation.y+=u*Math.min(1,e*8)}let h=l.done&&l.hp<l.max*.55;if((l.fire>0||h)&&Math.random()<e*(l.fire>0?9:2)){let u=l.x+(Math.random()-.5)*l.w*.7,d=l.z+(Math.random()-.5)*l.d*.7,f=l.y+2+Math.random()*2;this.puff(u,f+1,d,{life:2.6,r0:1,r1:3.6,vx:-.8,vy:2.4,color:"#3a3335",op:.65}),l.fire>0&&(this.puff(u,f,d,{life:.6,r0:1.5,r1:.6,vy:2.6,color:"#ff7a1e",hot:3,add:!0,op:.95}),this.puff(u,f-.6,d,{life:.5,r0:1.2,r1:.4,vy:2,color:"#ffc23a",hot:3,add:!0,op:.9}))}if(l.done&&l.type==="tavern"&&(a=l,Math.random()<e*1.6&&this.puff(l.x+2.4*.85,l.y+9.6*.85,l.z-2*.85,{life:3,r0:.4,r1:1.7,vx:-.8,vy:1.2,op:.45})),l.done&&l.type==="distillery"&&l.busy&&(l.busy=Math.max(0,l.busy-e*.3),Math.random()<e*3)){let u=l.rot*Math.PI/2,d=-3.1*.85,f=-1.7*.85;this.puff(l.x+d*Math.cos(u)+f*Math.sin(u),l.y+8.8*.85,l.z-d*Math.sin(u)+f*Math.cos(u),{life:4,r0:.6,r1:2.8,vx:-1.2,vy:1.5,op:.55,color:"#a8979a"})}l.done&&l.type==="goldmine"&&Math.random()<e*.8&&this.puff(l.x+(Math.random()-.5)*3,l.y+2.6,l.z+1,{life:.5,r0:.15,r1:.5,vy:.3,color:"#ffd860",hot:3,add:!0,op:.9}),l.done&&l.type==="mansion"&&c.scaf&&(c.scaf=null)}for(let[l,c]of this.meshes)t.buildings.some(h=>h.id===l)||(this.scene.remove(c),c.scaf&&this.scene.remove(c.scaf),this.meshes.delete(l));this.wallM.count=n,this.wallM.instanceMatrix.needsUpdate=!0,this.wallM.instanceColor&&(this.wallM.instanceColor.needsUpdate=!0),a?(this.tavernL.position.set(a.x,a.y+3,a.z+4.4),this.tavernL.intensity=a.rum>0?45:14):this.tavernL.intensity=0}syncPeople(t,e,i,n){for(let h in this.P)this.P[h].count=0;let r=0,o=0,a=this.obj,l=n?.selected;for(let h of t.villagers)h.inside||this.person("villager",h,ne(h.px,h.x,e),h.y,ne(h.pz,h.z,e),h.yaw);for(let h of t.units){let u=ne(h.px,h.x,e),d=ne(h.pz,h.z,e),f=()=>(a.position.set(u,h.y+.12,d),a.rotation.set(0,0,0),a.scale.setScalar(1.6),a.updateMatrix(),a.matrix);this.person(h.type,h,u,h.y,d,h.yaw),h.side==="e"?o<120&&this.foeRings.setMatrixAt(o++,f()):l?.has(h.sq)&&r<80&&this.rings.setMatrixAt(r++,f())}this.rings.count=r,this.foeRings.count=o,this.rings.instanceMatrix.needsUpdate=this.foeRings.instanceMatrix.needsUpdate=!0;for(let h of this.corpses)h.t+=i,this.person(h.kind,h,h.x,we(h.x,h.z)-Math.max(0,h.t-12)*.15,h.z,h.yaw,Math.min(1,h.t*3));this.corpses=this.corpses.filter(h=>h.t<16);for(let h in this.P)this.P[h].instanceMatrix.needsUpdate=!0,this.P[h].instanceColor&&(this.P[h].instanceColor.needsUpdate=!0);let c=0;if(l){for(let h of l)if(h.fallback&&c<9){let u=this.flags[c++];u.visible=!0,u.position.set(h.fallback.x,we(h.fallback.x,h.fallback.z),h.fallback.z)}}for(;c<9;)this.flags[c++].visible=!1}syncShips(t,e,i){let n=new Set;for(let o of t.ships){n.add(o.id);let a=this.shipM.get(o.id);a||(a=this.spanish.group(),a.scale.setScalar(1.15),a.rotation.y=o.yaw-Math.PI/2,this.scene.add(a),this.shipM.set(o.id,a));let l=o.hp<=0?o.sink:0;a.position.set(ne(o.px,o.x,e),Math.sin(this.time+o.id)*.15-l*1.1,ne(o.pz,o.z,e));let h=(o.state==="bombard"?o.yaw:o.yaw-Math.PI/2)-a.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),a.rotation.y+=h*Math.min(1,i*.8),a.rotation.z=Math.sin(this.time*.7+o.id)*.025+l*.07,a.rotation.x=l*.05,o.hp>0&&o.hp<o.max*.6&&Math.random()<i*5&&this.puff(o.x,4,o.z,{life:2.6,r0:1,r1:4,vy:2.4,color:"#3a3335"})}for(let[o,a]of this.shipM)n.has(o)||(this.scene.remove(a),this.shipM.delete(o));let r=new Set;for(let o of t.boats){r.add(o.id);let a=this.boatM.get(o.id);a||(a=this.boatKit.group(),a.scale.setScalar(1.6),this.scene.add(a),this.boatM.set(o.id,a));let l=ne(o.px,o.x,e),c=ne(o.pz,o.z,e);a.position.set(l,.1+Math.sin(this.time*2+o.id)*.1,c),a.rotation.y=o.yaw,o.crew.forEach((h,u)=>{let d=(u-(o.crew.length-1)/2)*1;this.person(h,{id:u},l+Math.sin(o.yaw)*d,.35,c+Math.cos(o.yaw)*d,o.yaw)})}for(let[o,a]of this.boatM)r.has(o)||(this.scene.remove(a),this.boatM.delete(o))}ghost(t){let e=this.obj||=new _e,i=0,n=0;if(t)for(let{c:o,ok:a}of t.cells){let l=a?this.cellsOK:this.cellsBad,c=a?i++:n++;if(c>=300)break;e.position.set(Ee(o),Math.max(.15,we(Ee(o),Ae(o)))+.3,Ae(o)),e.rotation.set(0,0,0),e.scale.setScalar(1),e.updateMatrix(),l.setMatrixAt(c,e.matrix)}this.cellsOK.count=Math.min(300,i),this.cellsBad.count=Math.min(300,n),this.cellsOK.instanceMatrix.needsUpdate=this.cellsBad.instanceMatrix.needsUpdate=!0;let r=t&&t.type!=="wall"?t.type:null;this.ghostT!==r&&(this.ghostG&&this.fx.remove(this.ghostG),this.ghostG=null,this.ghostT=r,r&&(this.ghostG=this.model(r,1),this.ghostG.traverse(o=>{o.isMesh&&(o.material=this.ghostMat,o.castShadow=!1)}),this.fx.add(this.ghostG))),this.ghostG&&(this.ghostG.position.set(t.x,t.y,t.z),this.ghostG.rotation.y=t.rot*Math.PI/2,this.ghostMat.color.set(t.ok?"#8dff9a":"#ff6a5a"))}resources(t){if(!t){this.resM&&(this.resM.visible=!1),this.resKey=null;return}if(!this.resM){let n=[],r=[];this.resC=[];for(let a=0;a<ji.length;a++){if($e[a]<.2)continue;let l=Ee(a),c=Ae(a),h=n.length/3;this.resC.push(a);for(let[u,d]of[[-.92,-.92],[-.92,.92],[.92,.92],[.92,-.92]])n.push(l+u,le(l+u,c+d)+.3,c+d);r.push(h,h+1,h+2,h,h+2,h+3)}let o=new fe;o.setAttribute("position",new Bt(n,3)),o.setAttribute("color",new Te(new Float32Array(n.length/3*4),4)),o.setIndex(r),this.resM=new ae(o,new ti({vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})),this.resM.renderOrder=1,this.resM.frustumCulled=!1,this.fx.add(this.resM)}if(this.resM.visible=!0,this.resKey===t.key)return;this.resKey=t.key;let e=this.resM.geometry.attributes.color,i=[[.86,.22,.12],[.95,.55,.1],[.96,.86,.2],[.5,.8,.2],[.1,.72,.25]];this.resC.forEach((n,r)=>{let o=t.v[n],a=.88,l=.1,c=.1,h=.56;if(o>=0){let u=Math.min(3.999,o*4),d=u|0,f=u-d;[a,l,c]=i[d].map((g,x)=>g+(i[d+1][x]-g)*f),h=.62}for(let u=0;u<4;u++)e.setXYZW(r*4+u,a*a,l*l,c*c,h)}),e.needsUpdate=!0}point(t){this.arrow.visible=!!t,t?(this.arrow.position.set(t.x,Math.max(0,we(t.x,t.z))+(t.h||4)+Math.sin(this.time*5)*.6,t.z),this.arrow.rotation.y=this.time*2,this.loop("pick",t.x,t.z,2.5+Math.sin(this.time*4)*.4)):this.loop("pick")}cost(t=5){let e=this.renderer.getContext(),i=new Uint8Array(4),n=()=>{this.renderer.setRenderTarget(null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,i)};for(let o=0;o<4;o++)this.render();n();let r=performance.now();for(let o=0;o<t;o++)this.render();return n(),(performance.now()-r)/t}render(){this.fx.visible=!0,this.tick=(this.tick||0)+1,(this.tick%this.shadowEvery===0||this.tick<4)&&(this.renderer.shadowMap.needsUpdate=!0),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}};var Aa=class{constructor(){this.muted=!1,this.mode="calm",this.last={}}start(){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createGain(),this.out.gain.value=this.muted?0:.5;let i=e.createDynamicsCompressor();this.out.connect(i),i.connect(e.destination);let n=this.noiseB=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=n.getChannelData(0);for(let u=0;u<r.length;u++)r[u]=Math.random()*2-1;let o=e.createBufferSource(),a=e.createBiquadFilter(),l=e.createGain(),c=e.createOscillator(),h=e.createGain();o.buffer=n,o.loop=!0,a.type="lowpass",a.frequency.value=420,l.gain.value=.05,c.frequency.value=.11,h.gain.value=.03,c.connect(h),h.connect(l.gain),o.connect(a),a.connect(l),l.connect(this.out),o.start(),c.start(),this.beat=0,this.next=e.currentTime+.3,this.timer=setInterval(()=>this.music(),120)}mute(t){this.muted=t,this.out&&(this.out.gain.value=t?0:.5)}tone(t,e,i,n,r="triangle",o=0){let a=this.ctx,l=a.createOscillator(),c=a.createGain();l.type=r,l.frequency.setValueAtTime(t,e),o&&l.frequency.exponentialRampToValueAtTime(Math.max(20,t*o),e+i),c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(n,e+.012),c.gain.exponentialRampToValueAtTime(5e-4,e+i),l.connect(c),c.connect(this.out),l.start(e),l.stop(e+i+.02)}noise(t,e,i,n,r="lowpass",o=.7){let a=this.ctx,l=a.createBufferSource(),c=a.createBiquadFilter(),h=a.createGain();l.buffer=this.noiseB,c.type=r,c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(Math.max(60,n*.25),t+e),c.Q.value=o,h.gain.setValueAtTime(i,t),h.gain.exponentialRampToValueAtTime(5e-4,t+e),l.connect(c),c.connect(h),h.connect(this.out),l.start(t,Math.random()),l.stop(t+e)}music(){let t=this.ctx;if(!(!t||t.state!=="running"))for(;this.next<t.currentTime+.4;){let e=this.next,i=this.beat++,n=(i>>3)%8,r=i%8;if(this.mode==="calm"){let o=[146.8,146.8,174.6,130.8,146.8,196,130.8,146.8][n],a=[[0,3,7,10],[12,10,7,5],[4,7,12,9],[7,4,2,0]][n%4];r===0&&this.tone(o/2,e,.9,.12),r===4&&this.tone(o*.75,e,.6,.07),r%2===0&&Math.random()<.8&&this.tone(o*2*2**(a[r/2]/12),e,.55,.055,"triangle"),this.next+=.25}else this.mode==="tense"?(r===0&&(this.tone(73.4,e,2,.12,"sawtooth"),this.tone(n%2?77.8:110,e,2,.035,"sawtooth")),(r===0||r===3)&&this.noise(e,.25,.16,160),this.next+=.3):((r%2===0||r===3||r===7)&&this.noise(e,.2,r===0?.4:.2,r===0?170:260),r===0&&this.tone(55,e,.3,.2,"sine",.5),(r===0||r===3||r===6)&&this.tone([73.4,73.4,87.3,65.4][n%4]*(r===6?1.5:1),e,.32,.06,"sawtooth"),this.next+=.19)}}play(t,e=1){let i=this.ctx;if(!i||this.muted||i.state!=="running")return;let n=i.currentTime;if(n-(this.last[t]||-9)<(t==="shot"?.03:.07))return;this.last[t]=n;let r=(...a)=>this.noise(...a),o=(...a)=>this.tone(...a);switch(t){case"click":o(620,n,.06,.08,"square");break;case"order":o(440,n,.08,.1),o(660,n+.06,.1,.1);break;case"bad":o(180,n,.18,.12,"square",.7);break;case"build":for(let a=0;a<3;a++)r(n+a*.1,.06,.3,1700,"bandpass",3);break;case"done":o(523,n,.2,.1),o(784,n+.1,.3,.1);break;case"shot":r(n,.16,.3*e,2600),o(170,n,.07,.12*e,"square",.4);break;case"cannon":r(n,.7,.75*e,620),o(95,n,.5,.5*e,"sine",.35);break;case"boom":r(n,.55,.6*e,420),o(70,n,.4,.4*e,"sine",.4);break;case"splash":r(n,.5,.22*e,1300);break;case"clash":o(1500+Math.random()*900,n,.1,.05*e,"square",.8),r(n,.05,.1*e,4200,"highpass");break;case"hit":r(n,.1,.22*e,700);break;case"crash":r(n,1.1,.6*e,850),o(60,n,.8,.3,"sine",.5);break;case"fire":r(n,.8,.22*e,1500,"bandpass");break;case"bell":for(let a=0;a<6;a++)o(660,n+a*.45,.8,.15,"sine"),o(1580,n+a*.45,.4,.05,"sine");break;case"horn":o(146,n,1.1,.16,"sawtooth"),o(220,n+.25,1,.1,"sawtooth");break;case"coin":o(1200,n,.07,.05,"square"),o(1700,n+.06,.1,.05,"square");break;case"rout":o(330,n,.5,.12,"sawtooth",.5);break;case"cheer":case"win":[392,523,659,784].forEach((a,l)=>o(a,n+l*.13,.5,.13));break;case"lose":[330,294,247,196].forEach((a,l)=>o(a,n+l*.24,.6,.13));break}}};var Fe=(s,t)=>s.buildings.some(e=>e.type===t),rd=[{id:"goldmine",title:"Gold mines",when:s=>s.mission===2&&s.time>12,done:s=>Fe(s,"goldmine"),glow:"#b-goldmine",tool:"goldmine",at:{x:12,z:-34},text:"There is gold in the volcano, Governor. Choose the Gold Mine and look for green. The best vein is up north, beside a beach with no walls and a lovely view of Spain.",nag:"Gold Mine, on a vein. The arrow shows the richest one. The one behind the town is poorer, and safer."},{id:"repair",title:"Repairs",when:s=>Fe(s,"goldmine"),done:s=>!s.buildings.some(t=>t.done&&t.hp<t.max*.9),max:30,text:"Spain left dents. Click the mansion and choose Repair everything. It costs timber, but less than starting again."},{id:"split",title:"Two beaches",when:s=>s.phase==="prep"&&s.raid===0,done:s=>s.squads.some(t=>t.dest&&t.dest.z<-18),max:50,glow:"#squads",text:"The mine is a long way from the harbor. Send a squad up there now, Governor; it cannot walk as fast as you can worry."},{id:"northtower",title:"Watching the north",when:s=>s.mission===2&&s.raid>0,done:s=>s.westTower(),max:35,glow:"#b-watchtower",text:"The miners cannot hear our bell from up there. A watchtower by the north beach would carry it, and spot sails early."}],Qc=[{id:"pause",urgent:!0,title:"Pausing",when:(s,t)=>s.phase==="siege"&&s.siegeT>14,done:(s,t)=>t.didPause,max:26,glow:"#pause",text:"You can pause time, Governor. I don't ask how. Click Pause, give your orders, then click it again.",nag:"Pause stops everything. You can still give orders."},{id:"bell",urgent:!0,title:"Alarm bell",when:s=>s.phase==="siege"&&s.dockLanded&&!s.bell&&!s.retreating,done:s=>s.bell,max:30,glow:"#bell",text:"Ring the bell! People hide in the mansion when they hear it. I will be there already."},{id:"camera",title:"Looking around",when:()=>!0,done:(s,t)=>t.camMoved>26,max:28,text:"Ah. A new governor. I am Barnaby; I come with the house. Hold the left mouse button and drag to move the map. Roll the wheel to zoom. To admire the view, click Look by the small map, then drag.",nag:"Drag to move. Click Look by the small map, then drag, to turn and tilt."},{id:"fishing",title:"Placing buildings",when:()=>!0,done:s=>Fe(s,"fishing"),glow:"#b-fishing",tool:"fishing",at:{x:-13,z:31},text:"The people are hungry, Governor. The last one ignored that. Briefly. Choose the Fishing Hut, then click a green spot by the water. Green is good. Red is the last governor.",nag:"Fishing Hut, bottom of the screen. Then click a green square near the arrow."},{id:"lumber",title:"Timber",when:s=>Fe(s,"fishing"),done:s=>Fe(s,"lumber"),glow:"#b-lumber",tool:"lumber",at:{x:5,z:-3},text:"We will need timber for everything. A Lumber Camp belongs near trees. I have learned this from watching.",nag:"Lumber Camp. Near trees. The arrow is trying to help."},{id:"shacks",title:"Homes",when:s=>Fe(s,"lumber"),done:s=>s.count("shack",!1)>=5,glow:"#b-shack",tool:"shack",at:{x:10,z:10},text:"Build two more shacks and new people will row over to fill them. Hold Shift to place several.",nag:"Two more shacks, Governor. If timber is short, give the lumber camp a moment."},{id:"workers",title:"Workers",when:s=>s.has("fishing")||s.has("lumber"),done:(s,t)=>t.didInspect,max:40,text:"Workers find jobs on their own. Click any finished building to add or remove them.",nag:"Click the fishing hut to see who works there."},{id:"speed",title:"Speeding up",when:s=>s.time>50&&s.phase==="town",done:(s,t)=>t.didSpeed,max:22,glow:"#speeds",text:"If you find governing slow, these buttons make time hurry."},{id:"plantation",title:"Fertile soil",when:s=>s.stage===2,done:s=>Fe(s,"plantation"),glow:"#b-plantation",tool:"plantation",at:{x:Ai.x,z:Ai.z},text:"They are fed. Now they want rum. Sugar only grows in the dark soil out west. The greener the square, the better the crop.",nag:"Sugar Plantation, on the green squares in the west."},{id:"trade",title:"Selling goods",when:s=>s.stage>=2&&s.phase==="town"&&Fe(s,"tavern")&&(s.res.timber>50||s.res.food>50),done:(s,t)=>t.didTrade,max:24,glow:"#trade",text:"Too many fish? Click the dock and sell some for gold. Auto sells whatever is spare and always keeps some back, unlike the last governor."},{id:"distillery",title:"Supply chains",when:s=>Fe(s,"plantation"),done:s=>Fe(s,"distillery"),glow:"#b-distillery",tool:"distillery",at:{x:-14,z:17},text:"A Distillery turns sugar into rum. Everything passes through the dock, so shorter walks mean more rum.",nag:"Distillery next. Close to the dock is kinder to their feet."},{id:"tavern",title:"The tavern",when:s=>Fe(s,"distillery"),done:s=>Fe(s,"tavern"),glow:"#b-tavern",tool:"tavern",at:{x:11,z:5},text:"A Tavern keeps spirits up. It also hears every rumor before I do, which stings."},{id:"policy",title:"Selling and pouring",when:s=>s.rumMade>0,done:s=>!!s.policy,glow:"#policy",text:"Rum! Selling it pleases the Merchants and pays the bills. Pouring it pleases the Dockworkers. I have a preference.",nag:"Sell, Half or Pour. You can change your mind whenever you like."},{id:"folk",title:"Factions",when:s=>s.time>20&&!!s.policy,done:(s,t)=>t.didFolk,max:24,glow:"#morale",text:"Everyone here wants something different. Click Morale to see who is pleased with you, who is not, and what they want."},{id:"barracks",title:"Barracks",when:s=>s.stage===3,done:s=>Fe(s,"barracks"),glow:"#b-barracks",tool:"barracks",at:{x:27,z:17},text:"We have rum and no guards, which is how one loses rum. A Barracks holds three squads of eight, and the first two come free.",nag:"Barracks, Governor. Soldiers are quite useful in a war."},{id:"station",title:"Stationing squads",when:s=>s.squads.length>0,done:s=>s.squads.some(t=>t.placed),glow:"#squads",text:"Click any soldier to pick up everyone of his kind, then click where they should stand. Otherwise they'll stand in the tavern.",nag:"Click a soldier, then click the ground or a wall. Right-drag selects a mixed group."},{id:"hire",title:"Hiring troops",when:s=>s.has("barracks")&&s.squads.some(t=>t.placed),done:s=>s.regulars>2,max:22,glow:"#hire",text:"Need more soldiers? Hire them on the left, eight at a time. They cost gold up front and wages after. A second Barracks holds three more squads."},{id:"fallback",title:"Fallback point",when:s=>s.stage===3&&s.regulars>0&&s.squads.some(t=>t.placed),done:s=>s.squads.some(t=>t.fallback),max:45,glow:"#squads",text:"Give each squad somewhere to retreat to. Select it, click Set fallback point, then click the map. Fall back now sends them running there.",nag:"Select a squad, click Set fallback point, then click the map."},{id:"wall",title:"Walls",when:s=>s.phase==="prep",done:s=>s.count("wall",!1)>=4,max:60,glow:"#b-wall",text:"Spain is coming. Perhaps a wall? I'd like to stand behind it. Choose Wall and drag to draw a line. A Gate can go right on top of it.",nag:"Drag with the Wall tool. Leave a Gate, or our own people cannot get out."},{id:"cannon",title:"Cannon towers",when:s=>s.phase==="prep"&&s.squads.some(t=>t.placed),done:s=>Fe(s,"cannon"),max:60,glow:"#b-cannon",text:"A Cannon Tower reaches ships as well as men. The yellow circle shows how far."},{id:"powder",title:"Gunpowder",when:s=>Fe(s,"cannon")&&s.res.powder<25,done:(s,t)=>t.didPowder,max:40,glow:"#buypowder",text:"Cannons eat gunpowder. You can buy more with this button. The price depends on how the Smugglers feel about you."},{id:"watchtower",title:"Watchtowers",when:s=>Fe(s,"cannon")||s.phase==="prep"&&s.timer<35,done:s=>Fe(s,"watchtower"),max:45,glow:"#b-watchtower",text:"A Watchtower sees trouble early, and carries the alarm bell to anyone near it. Where you put it is your business."}],yx=["pause","bell","speed","trade","folk","hire","fallback","powder","cannon"],Ra=class{get all(){return[...rd,...Qc]}list(t){return t.mission===2?[...rd,...Qc.filter(e=>yx.includes(e.id))]:Qc}constructor(){this.on=!0,this.known=new Set,this.cur=null,this.t=0,this.gap=0,this.bark=null,this.seen=[],this.cool={}}say(t,e=7){this.bark={text:t,t:e}}once(t,e,i){this.cool[t]||(this.cool[t]=1,this.say(e,i))}advise(t,e,i,n,r){if(this.cool[t]>0){this.cool[t]-=n;return}r&&!this.bark&&(this.cool[t]=i,this.say(e,7))}replay(t){this.known.delete(t),this.cur=null,this.gap=0,this.forced=t}update(t,e,i){if(this.bark&&(this.bark.t-=t)<=0&&(this.bark=null),e.mission===1&&e.phase==="prep"&&e.timer<30&&this.once("quiet","It seems awfully quiet over on the west side. Probably nothing. It is usually nothing. Once.",8),this.advise("food","The food is nearly gone. I mention it because people get creative.",90,t,e.res.food<10&&e.time>40),this.advise("morale","They are muttering about you. Not the good kind of muttering.",120,t,e.morale<28),this.advise("wages","The soldiers have not been paid. Nor have I, for six governors.",120,t,e.unpaid>10),this.advise("timber","Short of timber? Click the dock. Smugglers sell anything.",200,t,e.res.timber<6&&e.res.gold>120&&e.phase!=="siege"),!this.on&&!this.forced){this.cur=null;return}let n=this.cur;if(n){this.t+=t;let r=!n.urgent&&this.list(e).find(o=>o.urgent&&!this.known.has(o.id)&&o.when(e,i)&&!o.done(e,i));n.done(e,i)||n.max&&this.t>n.max?(this.known.add(n.id),this.cur=null,this.forced=null,this.gap=n.done(e,i)?.8:2):r&&(this.cur=null,this.gap=0);return}if(!((this.gap-=t)>0||e.phase==="offer"||e.over)){for(let r of this.list(e))if(!this.known.has(r.id)){if(r.done(e,i)&&this.forced!==r.id){this.known.add(r.id);continue}if(!(this.forced?this.forced!==r.id:!r.when(e,i))){this.cur=r,this.t=0,this.seen.includes(r)||this.seen.push(r);return}}}}get line(){if(this.bark)return this.bark.text;let t=this.cur;return t?this.t>40&&t.nag||t.text:null}};var _x=()=>new Promise((s,t)=>{let e=indexedDB.open("dread-harbor",1);e.onupgradeneeded=()=>e.result.createObjectStore("saves"),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)}),Xr=async(s,t)=>{let e=await _x();try{return await new Promise((i,n)=>{let r=e.transaction("saves",s),o=t(r.objectStore("saves"));r.oncomplete=()=>i(o.result),r.onerror=r.onabort=()=>n(r.error)})}finally{e.close()}};var od=s=>Xr("readwrite",t=>t.put({...s,version:1},"auto")),ad=()=>Xr("readwrite",s=>s.delete("auto")),ld=async()=>{let s=await Xr("readonly",t=>t.get("auto"));return s?.version===1?s:null},cd=(s,t)=>Xr("readwrite",e=>e.put({sim:t,version:1},"won"+s)),hd=async s=>{let t=await Xr("readonly",e=>e.get("won"+s));return t?.version===1?t.sim:null};var vt=s=>document.querySelector(s),Mx=s=>String(s).replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),rs=s=>`<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`,bx={gold:rs('<circle cx="12" cy="12" r="9" fill="#f2b632"/><circle cx="12" cy="12" r="6" fill="none" stroke="#a87310" stroke-width="2"/>'),timber:rs('<rect x="2" y="8" width="19" height="9" rx="4.5" fill="#a36a35"/><circle cx="18" cy="12.500" r="4.500" fill="#dba765"/><circle cx="18" cy="12.500" r="2" fill="none" stroke="#a36a35"/>'),food:rs('<path d="M2 12q7-9 14 0l5-4v8l-5-4q-7 9-14 0z" fill="#9cc7dc"/><circle cx="6.500" cy="11" r="1.200" fill="#1d2a2c"/>'),sugar:rs('<path d="M7 5h10l-2 3q6 5 4 13H5Q3 13 9 8z" fill="#f4ead2"/><path d="M8 8h8" stroke="#a87a44" stroke-width="2"/>'),rum:rs('<path d="M6 3h12q4 9 0 18H6Q2 12 6 3z" fill="#a8652c"/><path d="M4.500 8h15M4.500 16h15" stroke="#3b3230" stroke-width="2"/>'),powder:rs('<circle cx="11" cy="14" r="8" fill="#0c0f12" stroke="#6b7a80"/><path d="M16 8l3-4" stroke="#d8c08c" stroke-width="2"/><circle cx="20" cy="3.500" r="2" fill="#ff8a30"/>'),pop:rs('<circle cx="12" cy="7" r="4.500" fill="#e2b083"/><path d="M3 22q0-10 9-10t9 10z" fill="#3f8fb5"/>')},wx='<svg viewBox="0 0 92 104"><path d="M8 104q2-30 38-30t38 30z" fill="#3a4b63"/><path d="M36 74l10 15 10-15z" fill="#fff3dc"/><path d="M42 80l4 6 4-6 3 12h-14z" fill="#b3282d"/><ellipse cx="46" cy="46" rx="21" ry="29" fill="#e9bb93"/><path d="M22 42Q18 10 46 11t24 31q6 6 2 15-8 1-8-13-3-11-18-11t-18 11q0 14-8 13-4-9 2-15z" fill="#e8e3d8"/><circle cx="37" cy="46" r="7.500" fill="#fff" stroke="#6b4529" stroke-width="2"/><circle cx="55" cy="46" r="7.500" fill="#fff" stroke="#6b4529" stroke-width="2"/><path d="M44.500 46h3" stroke="#6b4529" stroke-width="2"/><circle cx="39" cy="47" r="2.500"/><circle cx="53" cy="47" r="2.500"/><path d="M30 34q6-5 12-1M50 33q6-4 12 1" stroke="#a59d8c" stroke-width="3" fill="none"/><path d="M46 48l-3 10h6" fill="none" stroke="#b9805a" stroke-width="2"/><path d="M39 66q7-4 14 0" stroke="#7a3f2c" stroke-width="2.500" fill="none"/></svg>',Sx='<svg viewBox="0 0 92 104"><path d="M4 104q4-28 42-28t42 28z" fill="#7a1f2b"/><path d="M34 76l12 18 12-18z" fill="#fff3dc"/><path d="M20 40q-10 34 2 48l12-10V40zM72 40q10 34-2 48L58 78V40z" fill="#a83a1e"/><ellipse cx="46" cy="51" rx="19" ry="25" fill="#b97a50"/><path d="M4 36Q14 8 46 8t42 28q-20-9-42-9T4 36z" fill="#1d1b22"/><path d="M4 36q20-9 42-9t42 9" fill="none" stroke="#f2b632" stroke-width="3"/><path d="M66 12q16-14 20 4-8 8-18 5z" fill="#c8372d"/><path d="M28 40l36 8" stroke="#1d1b22" stroke-width="3"/><ellipse cx="54" cy="48" rx="7" ry="6" fill="#1d1b22"/><ellipse cx="37" cy="48" rx="4.500" ry="3" fill="#fff"/><circle cx="38" cy="48" r="2.200" fill="#2d6b45"/><path d="M31 42q6-4 11 0" stroke="#7c2a14" stroke-width="3" fill="none"/><path d="M37 65q10 6 18-3" stroke="#8d1f2c" stroke-width="3.500" fill="none"/><circle cx="26" cy="62" r="3" fill="none" stroke="#f2b632" stroke-width="2"/></svg>',th=class{constructor(){this.sim=new gn(1+Math.floor(Math.random()*1e6));let t=null;try{t=localStorage.getItem("dh-quality")}catch{}this.autoQ=!t,this.fpsT=-1.2,this.fpsN=0,t||="medium",this.view=new Ta(t),vt("#stage").append(this.view.el),this.sound=new Aa,this.guide=new Ra,this.selected=new Set,this.pick=null,this.tool=null,this.rot=0,this.speed=1,this.paused=!1,this.acc=0,this.keys={},this.mouse={x:innerWidth/2,y:innerHeight/2},this.floats=[],this.alerts=[],this.marks=[],this.camMoved=0,this.playing=!1,this.resOn=!0;try{this.resOn=localStorage.getItem("dh-resmap")!=="0"}catch{}this.frames=0,this.html={},this.groups={},this.over=vt("#over"),this.g2=this.over.getContext("2d"),this.buildHud(),this.input(),this.drawMapBase(),this.title(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()}),addEventListener("pagehide",()=>this.save()),this.last=performance.now(),requestAnimationFrame(e=>this.frame(e))}set(t,e){return this.html[t]!==e?(this.html[t]=e,vt(t).innerHTML=e,!0):!1}title(){vt("#modal").className="title",this.view.cam.dist=this.view.now.dist=118,this.view.cam.pitch=this.view.now.pitch=.36,this.level=0;try{let o=localStorage.getItem("dh-level");+localStorage.getItem("dh-won")&&(this.level=1),o!==null&&Qi[+o]&&(this.level=+o)}catch{}let t=o=>new gn(1+Math.floor(Math.random()*1e6),o,this.level),e=0;try{e=+localStorage.getItem("dh-won")||0}catch{}let i=(o,a,l)=>`<button class="mis" data-m="${o}"><small>Mission ${o}${e>=o?", won":""}</small><b>${a}</b><span>${l}</span></button>`;vt("#modal").innerHTML=`<div class="t"><h1>Dread Harbor</h1><p>The last governor fled in the night with the treasury. You found his hat. Nobody questioned it.</p><button class="go" id="cont" hidden></button><div class="lev" role="group" aria-label="Difficulty">${Qi.map((o,a)=>`<button data-lv="${a}">${o.name}</button>`).join("")}</div><p id="levd"></p><div class="miss">${i(1,"Under New Management","Feed them, arm them, survive one invasion.")}${i(2,"A Rat in the Rum","There is gold in the volcano. Spain heard.")}</div><label><input type="checkbox" id="teach" checked> Let Barnaby teach me</label><label id="bringl" hidden><input type="checkbox" id="bring" checked> <span></span></label></div>`,document.querySelectorAll(".mis").forEach(o=>o.onclick=()=>this.begin(+o.dataset.m==2&&this.island&&vt("#bring").checked?gn.carry(this.island,this.level):t(+o.dataset.m)));let n=hd(1).catch(()=>null).then(o=>{this.island=o;let a=vt("#bringl");if(!o||!a)return;let l=o.buildings.filter(c=>c.type==="cannon").length;a.hidden=!1,a.lastElementChild.textContent=`Bring my Mission 1 island to Mission 2 (${o.villagers.length} people, ${l} cannon tower${l===1?"":"s"})`}),r=()=>{document.querySelectorAll("[data-lv]").forEach(o=>{let a=+o.dataset.lv===this.level;o.classList.toggle("on",a),o.setAttribute("aria-pressed",a)}),vt("#levd").textContent=Qi[this.level].desc};r(),document.querySelectorAll("[data-lv]").forEach(o=>o.onclick=()=>{this.level=+o.dataset.lv;try{localStorage.setItem("dh-level",this.level)}catch{}r()}),ld().then(o=>{let a=vt("#cont");if(!o||!a)return;let l=Math.floor(o.sim.time-(o.sim.t0||0));a.textContent=`Continue Mission ${o.sim.mission} (${Qi[o.sim.level||0].name}), ${Math.floor(l/60)}:${String(l%60).padStart(2,"0")} in`,a.hidden=!1,a.onclick=()=>this.begin(gn.load(o.sim),o)}).catch(()=>{});try{let o=+sessionStorage.getItem("dh-next");sessionStorage.removeItem("dh-next"),o&&n.then(()=>this.begin(o===2&&this.island?gn.carry(this.island,this.level):t(Math.abs(o))))}catch{}}begin(t,e){try{localStorage.setItem("dh-level",t.level)}catch{}let i=this.view,n=t.mission===2;this.sim=t,i.reset(t),this.guide.on=vt("#teach").checked,e&&(this.guide.known=new Set(e.known),this.guide.seen=this.guide.all.filter(r=>e.seen.includes(r.id)),this.guide.on=e.on),vt("#modal").innerHTML="",vt("#modal").className="",vt("#hud").hidden=!1;for(let r in re)re[r].mission&&(vt("#b-"+r).hidden=re[r].mission!==t.mission);vt("#bar").classList.toggle("twelve",n),vt("#bar").classList.toggle("eleven",!n),this.playing=!0,this.saveT=0,this.sound.start(),this.sound.mode=t.phase==="siege"?"battle":t.phase==="prep"?"tense":"calm",i.cam.dist=74,i.cam.pitch=.74,i.cam.x=3,i.cam.z=14,i.now.yaw%=Math.PI*2,i.cam.yaw=i.now.yaw>Math.PI?Math.PI*2:0,e?(this.paused=!0,this.toast("Welcome back. Press Pause to carry on.","good"),t.phase==="offer"&&this.offer()):t.carried?(this.guide.say("Same island, same hat. I have moved my things into the cellar. Someone told Spain where to land last time, Governor, and it was not me. I would like that written down.",11),t.grow>1.02&&this.toast(`Spain has seen your defenses. Their crews are ${Math.round((t.grow-1)*100)}% bigger.`,"bad")):n&&this.guide.say("We won, Governor, and half the town is still standing. Also, someone told Spain exactly where to land. It was not me. I would like that written down.",11)}save(){if(!this.playing||this.sim.over)return Promise.resolve();let t=this.guide;return od({sim:this.sim.save(),known:[...t.known],seen:t.seen.map(e=>e.id),on:t.on}).catch(()=>{this.saveBad||(this.saveBad=!0,this.toast("This browser is not letting the game save.","bad"))})}offer(){this.sound.play("horn"),this.setTool(null);let t=i=>{let n=rr[i].ships+this.sim.moreShips;return`${n} warship${n>1?"s":""}`},e=(i,n,r,o,a,l,c)=>`<button class="opt" data-c="${i}"><b>${n}</b>${r}<small class="g">${o}</small><small class="c">${a}</small><small class="f">${l?`<span class="g">Pleases ${l}</span>`:""}${c?`<span class="c">Angers ${c}</span>`:""}</small></button>`;vt("#modal").innerHTML=`<div class="card"><div class="who"><div class="face">${Sx}</div><div><h2>The Smuggler Queen</h2><p>"Nice hat, Governor. See that Spanish merchantman drifting off your harbor? Broken rudder, sleepy crew, belly full of silver. Seems a shame to let it leave."</p></div></div><div class="opts">
      ${e("raid","Raid it","Take everything.","+600 gold, 2 captured cannons","Spain is furious: "+t("raid"),"the Smugglers","the Faithful and the Merchants")}${e("tax","Tax it","A modest harbor fee.","+250 gold","Spain is annoyed: "+t("tax"),"","nobody much")}${e("pass","Let it pass","Wave politely.","A clear conscience",t("pass")+" will come anyway","the Faithful and the Merchants","the Smugglers")}</div></div>`,document.querySelectorAll(".opt").forEach(i=>i.onclick=()=>{this.sim.choose(i.dataset.c),vt("#modal").innerHTML="",this.sound.play("done")})}ending(t){if(ad().catch(()=>{}),t.won)try{localStorage.setItem("dh-won",Math.max(+localStorage.getItem("dh-won")||0,this.sim.mission))}catch{}let e=t.won?cd(this.sim.mission,this.sim.save()).then(()=>!0,()=>!1):Promise.resolve(!1);this.setTool(null),this.sound.play(t.won?"win":"lose"),this.sound.mode="calm";let i=this.sim,n=i.mission===2,r=t.medals,o=Math.floor(i.time-i.t0),a=c=>{try{sessionStorage.setItem("dh-next",c)}catch{}e.then(()=>location.reload())},l=(c,h,u)=>`<div class="medal ${c?"on":""}"><b>${h}</b>${u}</div>`;setTimeout(()=>{vt("#modal").innerHTML=`<div class="card"><h2>${t.won?"Victory, somehow":"Your reign is over"}</h2><p><b>Level: ${i.L.name}</b>${t.won&&i.level<Qi.length-1?`. ${Qi[i.level+1].name} is waiting, on the main menu.`:""}</p><p>${Mx(t.text)}</p><div class="stats"><div><b>${Math.floor(o/60)}:${String(o%60).padStart(2,"0")}</b>in power</div><div><b>${i.kills}</b>attackers beaten</div><div><b>${i.deaths}</b>villagers lost</div><div><b>${i.stats.lost}</b>structures lost</div><div><b>${n?i.mined:i.rumMade}</b>${n?"gold dug up":"rum made"}</div></div>
      ${t.won?`<div class="medals">${l(r.bloodless,"Not a Scratch","Lose no villagers")}${l(r.volunteers,"Professionals Only","Never raise militia")}${n?l(r.vault,"Not One Nugget","Never lose a gold mine"):l(r.greedy,"Worth It","Win after raiding the ship")}</div>${n?'<p><b>Barnaby counts the gold twice.</b> "Two thousand, Governor. They knew about the mine, though. They knew which beach. Our rat is still in the rum."</p>':'<p><b>Before he is rowed out, a captured officer laughs.</b> "You think we <i>guessed</i> where to land? Someone in your town drew us a map."</p>'}`:'<p>Barnaby has already begun a letter to the next governor. It starts, "Dear Sir or Madam, about the hat."</p>'}<p id="kept"></p>${t.won&&!n?'<button class="go" id="next">Mission 2</button> ':""}<button class="${t.won&&!n?"btn":"go"}" id="again">${t.won?"Play again":"Try again"}</button> <button class="btn" id="menu">Main menu</button> <button class="btn" id="about">Look around</button></div>`,vt("#again").onclick=()=>a(n&&!i.carried?-2:i.mission),vt("#menu").onclick=()=>e.then(()=>location.reload()),e.then(c=>{let h=vt("#kept");h&&c&&(h.textContent=n?"Your island is kept for the next mission.":"Your island is kept. Mission 2 picks up right here.")}),vt("#next")&&(vt("#next").onclick=()=>a(2)),vt("#about").onclick=()=>{vt("#modal").innerHTML="",this.set("#goal",`<h3>${t.won?"Victory":"Defeat"}</h3><button class="go" onclick="location.reload()">New game</button>`)}},t.won?1800:2600)}help(){let t=this.paused;this.paused=!0;let e=(n,r)=>`<div><kbd>${n}</kbd> ${r}</div>`;vt("#modal").innerHTML=`<div class="card"><h2>Help</h2><div class="help">${e("Left drag","move the map")}${e("Wheel","zoom")}${e("Look out from here","click a building first")}${e("Look button","then drag to turn and tilt")}${e("Wheel button drag","also turns and tilts")}${e("Click a soldier","select everyone of that kind")}${e("Click a number","select just that squad")}${e("Right drag","select a group")}${e("Click the map","send selected troops there")}${e("Click an enemy","attack")}${e("Right click","let go, or cancel")}${e("Shift","add to a selection, or place several")}<div><b>Keyboard, if you like it</b></div>${e("Space","pause; orders still work")}${e("W A S D, Q E","move, turn")}${e("1 to 9","select a squad")}${e("Shift + 1 to 9","save a group")}${e("G, F","set fallback, fall back")}${e("R","turn a building")}${e(", and .","slower, faster")}${e("B","alarm bell")}</div>
      <h3 style="margin-top:14px">Barnaby's lessons</h3><div class="les">${this.guide.seen.map(n=>`<button class="btn" data-l="${n.id}">${n.title}</button>`).join("")||"None yet."}</div>
      <button class="btn ${this.guide.on?"on":""}" id="hb">Teaching: ${this.guide.on?"on":"off"}</button> <button class="btn" id="hq">Graphics: ${this.view.q}</button> <button class="btn" id="hs">Sound: ${this.sound.muted?"off":"on"}</button><br><button class="go" id="hc">Back to it</button> <button class="btn" id="hm">Save and go to the menu</button></div>`;let i=()=>{vt("#modal").innerHTML="",this.paused=t};vt("#hc").onclick=i,vt("#hm").onclick=()=>this.save().then(()=>location.reload()),vt("#hb").onclick=()=>{this.guide.on=!this.guide.on,this.paused=t,this.help()},vt("#hq").onclick=()=>{this.setQuality({high:"medium",medium:"low",low:"high"}[this.view.q]),this.paused=t,this.help()},vt("#hs").onclick=()=>{this.sound.mute(!this.sound.muted),this.paused=t,this.help()},document.querySelectorAll("[data-l]").forEach(n=>n.onclick=()=>{this.guide.replay(n.dataset.l),i()})}setQuality(t){this.view.quality(t),this.autoQ=!1;try{localStorage.setItem("dh-quality",t)}catch{}}tune(t){if(!this.autoQ||document.hidden)return;let e=this.view;if(!this.tuned){if(this.frames<25)return;this.tuned=!0;for(let[n,r]of[["high",11],["medium",14],["low",0]]){e.quality(n);let o=e.cost();if(this.cost={...this.cost,[n]:+o.toFixed(1)},o<r)break;n==="low"&&o>18&&(e.lowScale=.7,e.quality("low"))}this.fpsT=-2,this.fpsN=0;return}if(t>.7||(this.fpsT+=t,this.fpsT>0&&this.fpsN++,this.fpsT<4))return;let i=this.fpsN/this.fpsT;this.fpsT=0,this.fpsN=0,this.slow=i<22?(this.slow||0)+1:0,this.slow>=2&&e.q!=="low"&&(this.slow=0,this.fpsT=-2,e.quality(e.q==="high"?"medium":"low"))}buildHud(){let t=o=>{let a=re[o];return`<button class="b" id="b-${o}" data-t="${o}"><img alt="" src="${this.view.thumb[o]}"><span>${a.name}</span><small></small></button>`},e=o=>Object.keys(re).filter(a=>re[a].cat===o).map(t).join("");vt("#bar").innerHTML=e("town")+"<hr>"+e("war"),document.querySelectorAll(".face").forEach(o=>o.innerHTML=wx),vt("#speeds").innerHTML=`<button id="pause" title="Pause (Space)">Pause</button>${[1,2,3].map(o=>`<button data-s="${o}" title="Speed ${o}">${o}x</button>`).join("")}<button id="helpb" title="Help">Help</button>`;let i=o=>{if(o.type==="click"?o.detail!==0:o.button!==0)return;let a=o.target.closest("button");if(!a||a.disabled)return;o.type!=="click"&&o.preventDefault();let l=a.dataset,c=this.sim;if(l.t)this.setTool(this.tool===l.t?null:l.t),this.sound.play("click");else if(l.s)this.speed=+l.s,this.paused=!1,this.didSpeed=!0;else if(a.id==="pause")this.pauseToggle();else if(a.id==="helpb")this.help();else if(a.id==="morale"||a.id==="folkx")this.folk=a.id==="morale"&&!this.folk,this.didFolk=!0,this.sound.play("click");else if(a.id==="look"){o.type==="click"&&this.setLook(!this.looking);return}else if(a.id==="turnl"||a.id==="turnr")this.view.cam.yaw+=(a.id==="turnl"?-1:1)*Math.PI/4,this.camMoved+=10;else if(a.id==="bell")c.toggleBell();else if(l.p)c.policy!==l.p&&this.toast({sell:"Selling the rum. Merchants approve; the Dockworkers go thirsty.",half:"Half sold, half poured. Nobody is thrilled. Nobody is furious.",pour:"Pouring the rum. Dockworkers cheer; Merchants and the Faithful do not."}[l.p]),c.setPolicy(l.p),this.sound.play("coin");else if(l.g){let h=!c.selling[l.g],u=si[l.g];c.setSelling(l.g,h),this.didTrade=!0,this.toast(h?`Selling spare ${u.name.toLowerCase()}: ${u.n} for ${c.cratePrice(l.g)} gold. ${u.keep} always kept back.`:`Keeping all the ${u.name.toLowerCase()}.`),this.sound.play("coin")}else if(a.id==="ready")c.startNow();else if(l.sq){let h=c.squads.find(u=>u.id===+l.sq);h&&this.select([h],o.shiftKey)}else l.do&&this.action(l.do,l);this.hud()};vt("#hud").addEventListener("pointerdown",i),vt("#hud").addEventListener("click",i),vt("#hud").addEventListener("mousedown",o=>o.preventDefault()),vt("#hud").addEventListener("pointerover",o=>{let a=o.target.closest(".b"),l=vt("#tip");if(a){let c=re[a.dataset.t],h=this.sim.cost(a.dataset.t);l.innerHTML=`<b>${c.name}</b><br>${c.desc}<br><b>${h.gold} gold, ${h.timber} timber</b>${a.dataset.t==="wall"?" each":""}`;let u=a.getBoundingClientRect();l.hidden=!1,l.style.left=Ct(u.left-60,8,innerWidth-260)+"px",l.style.top=u.top-l.offsetHeight-14+"px"}else l.hidden=!0});let n=vt("#map"),r=o=>{let a=n.getBoundingClientRect();this.view.cam.x=(o.clientX-a.left)/a.width*190-95,this.view.cam.z=(o.clientY-a.top)/a.height*150-75,this.camMoved+=30};n.addEventListener("pointerdown",o=>{o.button!==2&&(n.setPointerCapture(o.pointerId),r(o),this.mapDrag=!0)}),n.addEventListener("pointermove",o=>this.mapDrag&&r(o)),n.addEventListener("pointerup",()=>this.mapDrag=!1),n.addEventListener("contextmenu",o=>{o.preventDefault();let a=n.getBoundingClientRect();this.orderAt((o.clientX-a.left)/a.width*190-95,(o.clientY-a.top)/a.height*150-75)})}action(t,e){let i=this.sim,n=this.pick,r="";if(t==="w+")i.setWorkers(n,n.want+1);else if(t==="w-")i.setWorkers(n,Math.min(n.want,i.workersOf(n))-1);else if(t==="repair")i.repair(n)||(r="Not enough timber");else if(t==="repairall")i.repairAll()||(r="Not enough timber");else if(t==="demolish")i.demolish(n),this.pick=null;else if(t==="powder")r=i.buyPowder(),this.didPowder=!0;else if(t==="timber")r=i.buyTimber();else if(t==="dock")this.setTool(null),this.selected.clear(),this.pick=i.dock,this.didTrade=!0;else if(t==="sell")r=i.sellNow(e.k);else if(t==="hire")r=i.hire(e.u);else if(t==="militia")r=i.raiseMilitia();else if(t==="stance")for(let o of this.selected)i.setStance(o,e.v);else if(t==="resmap"){this.resOn=!this.resOn;try{localStorage.setItem("dh-resmap",this.resOn?"1":"0")}catch{}}else if(t==="lookout")this.view.eye?this.setLook(!1):(this.view.lookout(n),this.setLook(!0));else if(t==="turn")this.rot=(this.rot+1)%4;else if(t==="fallset")this.mode="fallback",this.toast("Click where they should fall back to.");else if(t==="fall")this.fallBack();else if(t==="disband"){for(let o of[...this.selected])i.disband(o);this.selected.clear()}r?(this.toast(r,"bad"),this.sound.play("bad")):this.sound.play(t==="powder"||t==="timber"||t==="sell"||t==="hire"?"coin":"click")}toast(t,e="info"){let i=document.createElement("div");i.className="toast "+e,i.textContent=t;let n=vt("#toasts");if(![...n.children].some(r=>r.textContent===t)){for(n.append(i);n.children.length>4;)n.firstChild.remove();setTimeout(()=>i.remove(),e==="bad"?5200:3800)}}hud(){let t=this.sim,e=t.res,i=(l,c,h,u)=>`<div class="r ${u?"low":""}" title="${h}">${bx[l]}${c}</div>`;this.set("#res",i("gold",Math.floor(e.gold),"Gold")+i("timber",Math.floor(e.timber),"Timber",e.timber<5)+i("food",Math.floor(e.food),"Food",e.food<10)+i("sugar",e.sugar,"Sugar")+i("rum",e.rum,"Rum on the dock")+i("powder",e.powder,"Gunpowder",e.powder<5)+i("pop",`${t.villagers.length}/${t.housing}`,`Villagers and homes. ${t.idle} idle`));let n=(l,c,h,u)=>`<${l==="morale"?"button":"div"} class="meter" id="${l}"><span><b>${c}</b>${Math.round(h)}</span><i><u style="width:${h}%;background:${u}"></u></i></${l==="morale"?"button":"div"}>`;this.set("#mood",n("morale","Morale \u25BE",t.morale,t.morale<30?"#e2554a":t.morale<55?"#f2b632":"#7cc25a")+n("infamy","Infamy",t.infamy,"#e2554a")),this.folkPanel(),vt("#pause").classList.toggle("on",this.paused),vt("#pause").textContent=this.paused?"Paused":"Pause",document.querySelectorAll("[data-s]").forEach(l=>l.classList.toggle("on",+l.dataset.s===this.speed));for(let l in re)if(re[l].cat){let c=vt("#b-"+l),h=t.cost(l),u=`${h.gold}g ${h.timber}t`,d=c.lastElementChild;d.textContent!==u&&(d.textContent=u),c.classList.toggle("no",e.gold<h.gold||e.timber<h.timber),c.classList.toggle("on",this.tool===l)}if(!t.over){let l=t.objectives(),c=`<h3>${l.title}</h3><ul>${l.list.map(h=>`<li class="${h.done?"d":""}">${h.text}${h.of>1?` (${h.n}/${h.of})`:""}</li>`).join("")}</ul>`;if(t.phase==="prep"){let h=Math.ceil(t.timer);c+=`<div id="timer">Sails expected in<br><b>${Math.floor(h/60)}:${String(h%60).padStart(2,"0")}</b> <button class="btn" id="ready">I'm ready</button></div>`}(t.has("distillery")||t.policy)&&(c+=`<div id="policy"><b>The rum</b><div>${[["sell","Sell"],["half","Half"],["pour","Pour"]].map(([h,u])=>`<button class="btn ${t.policy===h?"on":""}" data-p="${h}">${u}</button>`).join("")}</div></div>`),(t.has("lumber")||t.has("fishing"))&&(c+='<div id="trade"><button class="btn" data-do="dock">Sell goods at the dock</button></div>'),this.set("#goal",c)}this.set("#squads",t.squads.map(l=>{let c=l.units.reduce((h,u)=>h+u.hp,0)/((l.type==="militia"?6:8)*He[l.type].hp)*100;return`<button class="sq ${this.selected.has(l)?"on":""} ${l.routed?"run":""}" data-sq="${l.id}"><em>${l.group}</em><b>${He[l.type].name}</b><small>${l.units.length} men${l.routed?", running!":l.morale<45?", shaken":""}</small><span><i><u style="width:${c.toFixed(0)}%;background:#7cc25a"></u></i><i><u style="width:${l.morale.toFixed(0)}%;background:#58a9d0"></u></i></span></button>`}).join("")+(t.has("barracks")&&!t.over?`<div id="hire"><b>Hire troops</b><small>${t.regulars} of ${t.capacity} squads</small>${["musketeer","cutlass"].map(l=>`<button class="btn" data-do="hire" data-u="${l}" ${t.regulars>=t.capacity||e.gold<us?"disabled":""} title="8 men. ${l==="musketeer"?"Shoot from range, best on walls":"Tough, fight hand to hand"}">${l==="musketeer"?"Musketeers":"Cutlass Crew"}<span>${us}g</span></button>`).join("")}<small>${t.regulars>=t.capacity?t.count("barracks",!1)<2?"Full. A second barracks holds 3 more.":"Both barracks are full.":`Each squad is 8 men, paid ${Kr}g a minute.`}</small></div>`:"")),vt("#bell").classList.toggle("on",t.bell),vt("#bell").textContent=t.bell?"All clear":"Ring bell",this.infoPanel();let r=this.guide.line;vt("#barnaby").hidden=!r,r&&this.set("#barnaby p",r);let o=!this.guide.bark&&this.guide.cur,a=o?o.tool&&this.tool===o.tool?null:o.glow:null;document.querySelectorAll(".glow").forEach(l=>{(!a||!l.matches(a))&&l.classList.remove("glow")}),a&&vt(a)?.classList.add("glow")}folkPanel(){let t=this.sim,e=vt("#folk");if(e.hidden=!this.folk,!this.folk)return;let i=r=>r>=Bi?"#4f9a3a":r<=Hi?"#c8372d":"#d99a1f",n=r=>r>0?"+"+r:r<0?"\u2212"+-r:"";this.set("#folk",`<button class="btn" id="folkx" aria-label="Close">\xD7</button><h3>Morale ${Math.round(t.morale)}</h3><p>The average of four factions, by their share of the town. At zero, they put you back in the rowboat.</p>${t.moraleWhy.length?`<p class="all"><b>Felt by everyone:</b> ${t.moraleWhy.map(r=>`${r[0]} ${n(r[1])}`).join(", ")}</p>`:""}`+Object.entries(Xn).map(([r,o])=>{let a=t.factions[r];return`<section><header><b>${o.name}</b><small title="Share of the town">${Math.round(o.share*100)}%</small><em style="color:${i(a)}">${a>=Bi?"Happy":a<=Hi?"Angry":"Content"} ${Math.round(a)}</em></header><i><u style="width:${a.toFixed(0)}%;background:${i(a)}"></u></i><ul>${t.wants[r].map(l=>`<li class="${l.ok?"y":l.ok===!1?"n":""}">${l.text}<b>${n(l.n)}</b></li>`).join("")}</ul><small>${o.perk}</small></section>`}).join(""))}lifetime(t){let e=Math.floor(t.made||0),i=e.toLocaleString("en-US"),n={fishing:si.food.gold/si.food.n,lumber:si.timber.gold/si.timber.n,distillery:Zr}[t.type];return`${i} ${{fishing:"fish",lumber:"timber",plantation:"sugar",distillery:"rum",goldmine:"gold",tavern:"rum served"}[t.type]}${n&&e?`, worth about ${Math.round(e*n).toLocaleString("en-US")} gold`:""}`}infoPanel(){let t=this.sim,e=this.pick,i=vt("#info"),n=[...this.selected],r="",o=(l,c,h="",u="")=>`<button class="btn ${u}" data-do="${l}" ${h}>${c}</button>`,a=`<div class="row">${o("powder",`5 gunpowder: ${t.powderPrice}g`,'id="buypowder"')}${o("timber",`${Bn.n} timber: ${Bn.gold}g`)}</div>`;if(this.tool)r=`<h3>${re[this.tool].name}</h3><p>${this.tool==="wall"?"Hold the left button and drag a line.":"Click the map to place it."} Right-click to cancel.</p>${this.tool==="wall"?"":`<div class="row">${o("turn","Turn it")}${this.tool==="gate"?"":o("resmap",`Resource map: ${this.resOn?"on":"off"}`,`aria-pressed="${this.resOn}"`,this.resOn?"on":"")}</div>${this.resOn&&this.tool!=="gate"?`<div class="key"><span>Can't build</span><i></i><span>Best</span></div><p>${{fishing:"Greener: more fish, shorter walk to the dock.",lumber:"Greener: thicker trees, shorter walk to the dock.",goldmine:"Greener: more gold a minute. Look for gold showing in the rock.",plantation:"Greener: richer soil, shorter walk to the dock.",distillery:"Greener: closer to the dock.",tavern:"Greener: closer to the dock."}[this.tool]||"Works equally well on any green square."}</p>`:""}`}`;else if(n.length){let l=n[0];r=`<h3>${n.length>1?n.length+" squads":He[l.type].name}</h3><p>Click the ground, a wall or an enemy to send them. Right-click to let go.</p><div class="row">${[["hold","Hold"],["defend","Defend"],["chase","Chase"]].map(([c,h])=>o("stance",h,`data-v="${c}" title="${{hold:"Stay put and fight what comes",defend:"Fight nearby, then return",chase:"Hunt them down"}[c]}"`,n.every(u=>u.stance===c)?"on":"")).join("")}</div><div class="row">${o("fallset","Set fallback point","",this.mode==="fallback"?"on":"")}${o("fall","Fall back now")}${n.every(c=>c.type==="militia")?o("disband","Send home"):""}</div>`}else if(e){let l=re[e.type];r=`<h3>${l.name}</h3><p>${l.desc}</p>`,e.done||(r+=`<p>Building: ${Math.floor(e.progress*100)}%</p>`),l.workers&&e.done&&(r+=`<div class="row"><b>Workers ${t.workersOf(e)}/${l.workers}</b>${o("w-","\u2212",'aria-label="Fewer workers"')}${o("w+","+",'aria-label="More workers"')}<small>${t.idle} idle</small></div>`);{let c=e.done&&l.workers?t.output(e.type,e.x,e.z,t.workersOf(e),e.q):null;c!=null&&(r+=`<p>About ${Math.round(c)} ${{fishing:"fish",lumber:"timber",plantation:"sugar",distillery:"rum",goldmine:"gold"}[e.type]} a minute at this spot.</p>`)}e.done&&l.workers&&(r+=`<p>Lifetime: <b>${this.lifetime(e)}</b></p>`),e.type==="tavern"&&e.done&&(r+=`<p>Rum in the cellar: ${e.rum}</p>`),e.type==="dock"&&(r+=`<table class="deal">${[["food","Fish"],["timber","Lumber"],["rum","Rum"]].map(([c,h])=>{let u=t.batch(c),d=si[c];return`<tr><th>${h}<small>${Math.floor(t.res[c])} in store</small></th><td>${o("sell",`Sell ${u.n}: ${u.gold}g`,`data-k="${c}" ${t.res[c]<u.n||t.phase==="siege"?"disabled":""}`)}</td><td>${d?`<button class="btn ${t.selling[c]?"on":""}" data-g="${c}" aria-pressed="${t.selling[c]}" title="Keeps selling whatever is above ${d.keep}">Auto</button>`:""}</td></tr>`}).join("")}</table><p><small>${t.phase==="siege"?"No buyers during an attack.":`Auto sells the extra for you, keeping ${si.food.keep} fish and ${si.timber.keep} lumber.`}</small></p><b>Buy</b>`),(e.type==="dock"||e.type==="cannon")&&(r+=a),e.type==="barracks"&&e.done&&(r+=`<p>${t.regulars} of ${t.capacity} squads hired. Hire more from the list on the left.</p>`),(e.type==="barracks"||e.type==="mansion")&&(r+=`<div class="row">${o("militia","Raise militia (6 villagers)")}</div>`),e.type==="mansion"&&(r+=`<div class="row">${o("repairall","Repair everything")}</div>`),e.type!=="dock"&&(r+=`<p>Health ${Math.max(0,Math.round(e.hp/e.max*100))}%</p><div class="row">${e.done&&e.hp<e.max?o("repair",`Repair: ${t.repairCost(e)} timber`):""}${e.type!=="mansion"?o("demolish","Demolish","","red"):""}</div>`),e.done&&e.type!=="wall"&&(r+=`<div class="row">${this.view.eye?o("lookout","Back to the map","","on"):o("lookout","Look out from here")}</div>`)}else(t.phase==="prep"||t.phase==="siege")&&(r=`<h3>Supplies</h3>${a}${t.phase==="prep"?`<div class="row">${o("dock","Sell goods for gold")}</div>`:""}`);i.hidden=!r,i.classList.toggle("placing",!!this.tool),i.classList.toggle("trading",!this.tool&&!n.length&&e?.type==="dock"),r&&this.set("#info",r)}setTool(t){this.tool=t,this.mode=null,this.dragWall=null,t&&(this.pick=null,this.selected.clear()),t||(this.view.ghost(null),this.view.loop("range"),this.view.resources(null),this.site=null)}pauseToggle(){this.paused=!this.paused,this.sim.phase==="siege"&&(this.didPause=!0),this.sound.play("click")}select(t,e){e||this.selected.clear();for(let i of t)this.selected.has(i)&&e?this.selected.delete(i):this.selected.add(i);this.pick=null,this.tool&&this.setTool(null),this.sound.play("click")}fallBack(){let t=this.selected.size?[...this.selected]:this.sim.squads;for(let e of t)this.sim.fallBack(e);t.length&&this.sound.play("rout")}input(){let t=this.view.el,e=this.mouse,i=6,n=(r,o)=>{let a=this.view.cam,l=this.view.eye;a.yaw-=r*(l?.004:.006),l?l.tilt=Ct(l.tilt+o*.004,-.9,.5):a.pitch=Ct(a.pitch+o*.005,.04,1.35),this.camMoved+=(Math.abs(r)+Math.abs(o))*.1};vt("#look").addEventListener("pointerdown",r=>{r.button===0&&(e.x=r.clientX,e.y=r.clientY,this.press={b:0,look:!0,x:e.x,y:e.y})}),addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("pointermove",r=>{let o=r.clientX-e.x,a=r.clientY-e.y,l=this.press,c=this.view.cam,h=this.view.now;if(e.x=r.clientX,e.y=r.clientY,e.over=r.target===t,e.over&&(vt("#tip").hidden=!0),!!l&&(!l.drag&&Math.hypot(e.x-l.x,e.y-l.y)>i&&(l.drag=!0),!!l.drag))if(l.look||l.b===0&&this.looking&&!this.dragWall)n(o,a);else if(l.b===0&&!this.dragWall){let u=2*h.dist*Math.tan(this.view.camera.fov*Math.PI/360)/innerHeight,d=o*u,f=a*u/Math.max(.4,Math.sin(h.pitch)),g=h.yaw,x=-(d*Math.cos(g)+f*Math.sin(g)),m=d*Math.sin(g)-f*Math.cos(g);c.x+=x,c.z+=m,h.x+=x,h.z+=m,this.camMoved+=Math.hypot(x,m)}else l.b===1?n(o,a):l.b===2&&(this.box={x:l.x,y:l.y})}),t.addEventListener("pointerdown",r=>{if(this.playing){r.preventDefault(),e.x=r.clientX,e.y=r.clientY,e.over=!0,this.folk=!1,this.press={b:r.button,x:e.x,y:e.y};try{t.setPointerCapture(r.pointerId)}catch{}r.button===0&&this.tool==="wall"&&(this.dragWall=this.aim())}}),addEventListener("pointerup",r=>{let o=this.press;if(!o||o.b!==r.button)return;if(this.press=null,o.look){o.drag||this.setLook(!this.looking);return}if(o.b===0){this.dragWall?this.placeWall(r.shiftKey):o.drag||this.click(r.shiftKey);return}if(o.b!==2)return;let a=this.box;if(this.box=null,!a){this.tool||this.mode?this.setTool(null):(this.selected.clear(),this.pick=null);return}let l=Math.min(a.x,e.x),c=Math.max(a.x,e.x),h=Math.min(a.y,e.y),u=Math.max(a.y,e.y);this.select(this.sim.squads.filter(d=>d.units.some(f=>{let g=this.view.project(f.x,f.y+1,f.z);return g.on&&g.x>l&&g.x<c&&g.y>h&&g.y<u})),r.shiftKey)}),t.addEventListener("wheel",r=>{r.preventDefault();let o=this.view.cam,a=o.dist,l=this.view.ground(e.x,e.y);if(o.dist=Ct(a*Math.exp(Ct(r.deltaY,-240,240)*.0011),18,150),l){let c=1-o.dist/a;o.x+=(l.x-o.x)*c,o.z+=(l.z-o.z)*c}this.camMoved+=8},{passive:!1}),addEventListener("blur",()=>{this.keys={},this.press=this.box=this.dragWall=null}),addEventListener("keyup",r=>{this.keys[r.code]=!1}),addEventListener("keydown",r=>{if(!this.playing||vt("#modal").innerHTML){r.code==="Escape"&&vt("#hc")&&vt("#hc").click();return}if(r.ctrlKey||r.metaKey||r.altKey||(this.keys[r.code]=!0,r.repeat))return;let o=r.code;if(o==="Space")r.preventDefault(),this.pauseToggle();else if(o==="Escape")this.view.eye?this.setLook(!1):this.tool||this.mode?this.setTool(null):(this.selected.clear(),this.pick=null);else if(o==="KeyR")this.rot=(this.rot+1)%4;else if(o==="KeyB")this.sim.toggleBell();else if(o==="KeyF")this.fallBack();else if(o==="KeyG")this.selected.size&&(this.mode="fallback",this.toast("Click where they should fall back to."));else if(o==="Comma")this.speed=Math.max(1,this.speed-1),this.didSpeed=!0;else if(o==="Period")this.speed=Math.min(3,this.speed+1),this.didSpeed=!0;else if(o==="KeyH")this.help();else if(/^Digit[1-9]$/.test(o)){let a=+o[5];if(r.shiftKey)this.selected.size&&(this.groups[a]=[...this.selected],this.toast(`Group ${a} saved.`));else{let l=(this.groups[a]||this.sim.squads.filter(c=>c.group===a)).filter(c=>!c.gone);l.length&&(l.every(c=>this.selected.has(c))&&performance.now()-this.lastSel<450&&(this.view.cam.x=l[0].cx,this.view.cam.z=l[0].cz),this.select(l),this.lastSel=performance.now())}}})}unitAt(t,e,i,n=26){let r=null;for(let o of this.sim.units)if(o.side===t){let a=this.view.project(o.x,o.y+1,o.z),l=Math.hypot(a.x-e,a.y-i);l<n&&(n=l,r=o)}return r&&{u:r,d:n}}badge(t){return this.view.project(t.cx,Math.max(...t.units.map(e=>e.y))+4.2,t.cz)}setLook(t){this.looking=t,t||(this.view.eye=null),vt("#look").classList.toggle("on",t),vt("#look").setAttribute("aria-pressed",t),document.body.classList.toggle("looking",t),this.sound.play("click"),t&&this.toast(this.view.eye?"Drag to look around. Press Esc to go back to the map.":"Drag to turn and tilt. Click Look again to go back to moving the map.")}click(t){let e=this.mouse,i=this.sim,n=this.view,r=this.selected;if(this.tool){let d=this.aim();d&&this.tryPlace(d,t);return}let o=n.ground(e.x,e.y);if(this.mode==="fallback"){if(this.mode=null,o){for(let d of r)i.setFallback(d,o.x,o.z);this.mark(o.x,o.z,"#ffffff"),this.toast("Fallback point set.","good")}return}let a=i.squads.find(d=>{if(d.cx===void 0)return!1;let f=this.badge(d);return f.on&&Math.hypot(f.x-e.x,f.y-e.y)<14});if(a)return this.select([a],t);let l=r.size?this.unitAt("e",e.x,e.y):null,c=this.unitAt("p",e.x,e.y);if(l&&(!c||l.d<=c.d)){for(let d of r)i.orderAttack(d,l.u),d.placed=!0;this.mark(l.u.x,l.u.z,"#ff5a4a"),this.sound.play("order");return}if(c){let d=i.squads.filter(f=>f.type===c.u.type);if(t||!d.every(f=>r.has(f)))return this.select(d,t)}let h=n.building(i,e.x,e.y),u=!h||["wall","gate","plantation","dock"].includes(h.type);if(r.size&&u){h?.type==="wall"?this.orderAt(h.x,h.z):o&&this.orderAt(o.x,o.z);return}r.clear(),this.pick=h,h&&(this.didInspect=!0,h.type==="dock"&&(this.didTrade=!0),this.sound.play("click"))}mark(t,e,i="#8dff6a"){this.marks.push({x:t,z:e,c:i,t:.7})}orderAt(t,e){let i=[...this.selected];if(!i.length)return;let n=this.sim,r=h=>n.byId(n.occ[h])?.type==="wall",o=[];if(r(se(t,e))&&i.length>1){let h=n.buildings.filter(u=>u.type==="wall").sort((u,d)=>Math.hypot(u.x-t,u.z-e)-Math.hypot(d.x-t,d.z-e));for(let u of h)o.length<i.length&&o.every(d=>Math.hypot(d.x-u.x,d.z-u.z)>=7.5)&&o.push(u)}let a=Math.cos(this.view.now.yaw),l=Math.sin(this.view.now.yaw),c=0;i.forEach((h,u)=>{let d=(u-(i.length-1)/2)*6.5,f=o[u]||{x:t+d*a,z:e-d*l};n.orderMove(h,f.x,f.z)?(h.placed=!0,this.mark(h.x,h.z)):c++}),c===i.length?(this.toast("They are too busy running.","bad"),this.sound.play("bad")):this.sound.play("order")}aim(){let t=this.mouse,e=this.view.ground(t.x,t.y);if(this.tool!=="gate")return e;let i=this.view.building(this.sim,t.x,t.y);if(i?.type!=="wall")return e;let n=(a,l)=>this.sim.byId(this.sim.occ[se(i.x+a,i.z+l)])?.type==="wall",r=n(2,0)+n(-2,0),o=n(0,2)+n(0,-2);return r!==o&&(this.rot=r>o?0:1),{x:i.x,z:i.z}}tryPlace(t,e){let i=this.sim.place(this.tool,t.x,t.z,this.rot);if(!i.ok){this.toast(i.reason,"bad"),this.sound.play("bad");return}e||this.setTool(null)}wallLine(t,e){let i=[],n=Math.floor((t.x+96)/2),r=Math.floor((t.z+76)/2),o=Math.floor((e.x+96)/2),a=Math.floor((e.z+76)/2),l=Math.abs(o-n),c=Math.abs(a-r),h=Math.sign(o-n),u=Math.sign(a-r),d=0,f=0;for(i.push(r*96+n);(d<l||f<c)&&i.length<90;)(.5+d)*c<(.5+f)*l?(n+=h,d++):(r+=u,f++),n>=0&&r>=0&&n<96&&r<76&&i.push(r*96+n);return i}placeWall(){let t=this.view.ground(this.mouse.x,this.mouse.y),e=this.dragWall;if(this.dragWall=null,!t||!e)return;let i=0,n="";for(let r of this.wallLine(e,t)){let o=this.sim.place("wall",Ee(r),Ae(r));o.ok?i++:o.reason!=="Something is already there"&&(n=o.reason)}n&&this.toast(i?`${i} wall sections placed. Some blocked: ${n.toLowerCase()}.`:n,i?"info":"bad")}siteText(t,e,i,n){let r=this.sim,o=r.output(t,e,i),a=o==null?t==="tavern"?n.v[se(e,i)]:null:n.score(o);if(a==null||a<0)return null;let l=a>.8?"Excellent spot":a>.5?"Good spot":a>.22?"Fair spot":"Poor spot";return{v:a,text:l+(o==null?"":`: about ${Math.round(o)} ${{fishing:"fish",lumber:"timber",plantation:"sugar",distillery:"rum",goldmine:"gold"}[t]} a minute`)}}updateTool(){let t=this.tool;if(!t)return;let e=this.mouse.over&&this.aim(),i=t!=="wall"&&t!=="gate",n=i?this.sim.resourceMap(t,this.rot):null;if(this.view.resources(this.resOn?n:null),this.site=null,!e){this.view.ghost(null);return}let r=this.sim;if(t==="wall"){let l=this.dragWall?this.wallLine(this.dragWall,e):[se(e.x,e.z)],c=r.res.gold,h=r.res.timber;this.view.ghost({type:"wall",cells:l.map(u=>{let d=r.canPlace("wall",Ee(u),Ae(u),0,!0).ok&&c>=3&&h>=1;return d&&(c-=3,h--),{c:u,ok:d}})});return}let o=r.canPlace(t,e.x,e.z,this.rot),a=r.cellsOf(o.x,o.z,o.w,o.d);this.why=o.ok?"":o.reason,o.ok&&n&&(this.site=this.siteText(t,o.x,o.z,n)),this.view.ghost({type:t,x:o.x,z:o.z,rot:this.rot,ok:o.ok,y:Math.max(...a.map(l=>$e[l])),cells:a.map(l=>({c:l,ok:o.ok}))}),this.view.loop("range",o.x,o.z,t==="cannon"?bi.range:t==="watchtower"?32:0)}updateCamKeys(t){let e=this.keys,i=this.view.cam,n=i.dist*.85*t,r=0,o=0;(e.KeyW||e.ArrowUp)&&o--,(e.KeyS||e.ArrowDown)&&o++,(e.KeyA||e.ArrowLeft)&&r--,(e.KeyD||e.ArrowRight)&&r++,(r||o)&&(i.x+=(r*Math.cos(i.yaw)+o*Math.sin(i.yaw))*n,i.z+=(-r*Math.sin(i.yaw)+o*Math.cos(i.yaw))*n,this.camMoved+=n),e.KeyQ&&(i.yaw-=t*1.5,this.camMoved+=t*14),e.KeyE&&(i.yaw+=t*1.5,this.camMoved+=t*14)}near(t){let e=this.view.now;return Ct(1.15-Math.hypot(t.x-e.x,t.z-e.z)/(70+e.dist),.12,1)}handle(t){let e=this.sound,i=this.guide;if(this.view.event(t),t.type==="toast")this.toast(t.text,t.tone),t.at&&t.tone==="bad"&&this.alert(t.at.x,t.at.z);else if(t.type==="float")this.floats.length<40&&this.floats.push({...t,t:0}),t.res==="gold"&&e.play("coin");else if(t.type==="shot")e.play("shot",this.near(t));else if(t.type==="cannon")e.play("cannon",this.near(t));else if(t.type==="boom")e.play(t.wet?"splash":"boom",this.near(t));else if(t.type==="sfx")e.play(t.name,t.x!==void 0?this.near(t):1);else if(t.type==="music")e.mode=t.name;else if(t.type==="stage")this.toast(t.n===2?"Fed, housed, and thirsty.":"Rum is flowing. Now, about defense.","good"),e.play("done");else if(t.type==="offer")setTimeout(()=>this.offer(),900);else if(t.type==="choice"){let n=this.sim.wave.ships;i.say({raid:"You raided Spain. I shall pack. The tavern says a whole squadron is fitting out.",tax:"The tavern says Spain is outfitting warships. It seems taxes offend them.",pass:"Very restrained. The tavern says they are coming anyway, on principle."}[t.id],9),this.toast(`Rumor: ${n} Spanish warship${n>1?"s":""} fitting out`,"bad")}else if(t.type==="warn"){i.say(["A fisherman saw one dark sail slip behind the volcano. They mean to land on the NORTH beach tonight, right beside the gold. How did they know?","More ships, Governor. Some for the harbor, some for the north beach. They have read our map again.","The treasure fleet. Warships for the harbor and warships for the mine. I have written my will. You are not in it."][t.raid],11),this.toast(["Night raid coming to the north beach!","Attack coming on both beaches!","The treasure fleet is coming!"][t.raid],"bad");let n=qn.north.at;this.alert(n.x,n.z,14),t.raid&&this.alert(2,50,14),this.save()}else if(t.type==="repelled")i.say(t.again?"We beat the fleet, but the vault is not full. They will be back until it is, or until we are not.":t.raid===1?"They have gone. I counted the gold, then the people. All in the proper order. Patch things up; they will want another go.":"Twice now! They will send everything they have next. I would build accordingly.",10),this.toast("Attack beaten! Back to work.","good"),e.play("win"),this.save();else if(t.type==="sighted"&&!t.n)this.toast("Lookout: sails to the north!","bad");else if(t.type==="sighted")this.toast(`Lookout: ${t.n} sail${t.n>1?"s":""} heading for the harbor!`,"bad"),this.alert(2,55);else if(t.type==="siege")e.mode="battle",this.sim.sighted&&i.say("Here they come. I will be under the desk if you need me.",6);else if(t.type==="west"){if(t.side==="north"){i.say(t.early?"Sails in the NORTH! The watchtower has them!":"They are ashore in the NORTH, and heading for the gold!",8),this.toast("Landing on the north beach!","bad"),this.alert(t.x,t.z,14);return}i.say(t.early?"Sails in the WEST! They're going for the OTHER beach!":"They're on the OTHER beach! They're already IN the sugar!",9),this.toast("Second landing on the west beach!","bad"),this.alert(t.x,t.z,14)}else t.type==="over"&&(e.mode="calm",this.ending(t))}alert(t,e,i=7){this.alerts.some(n=>Math.hypot(n.x-t,n.z-e)<10)||this.alerts.push({x:t,z:e,t:i})}drawMapBase(){let t=this.mapBase=document.createElement("canvas");t.width=190,t.height=150;let e=t.getContext("2d"),i=e.createImageData(190,150);for(let n=0;n<150;n++)for(let r=0;r<190;r++){let o=r-95,a=n-75,l=le(o,a),c=1+(le(o-1,a)-l)*.12,h=l<-2?[22,92,112]:l<0?[58,160,160]:l<1.5?[236,211,155]:l>19?[84,66,66]:er(o,a)?[112,112,52]:[98,148,66];l>1&&tr(o,a)<1.3&&(h=[201,160,104]);let u=(n*190+r)*4;for(let d=0;d<3;d++)i.data[u+d]=Ct(h[d]*(l>0?c:1),0,255);i.data[u+3]=255}e.putImageData(i,0,0)}drawMap(){let t=vt("#map").getContext("2d"),e=this.sim,i=(a,l)=>[a+95,l+75];t.drawImage(this.mapBase,0,0),t.fillStyle="#a3763f",t.fillRect(95,102,4,23),t.fillRect(87,119,16,6);for(let a of e.buildings)t.fillStyle=a.fire>0?"#ff7a1e":{wall:"#4b4238",gate:"#4b4238",mansion:"#f08a86",cannon:"#22252b",watchtower:"#22252b",goldmine:"#ffc93a"}[a.type]||"#7a3b22",t.fillRect(a.x-a.w/2+95,a.z-a.d/2+75,a.w,a.d);for(let a of e.units){if(a.side==="e"&&e.hidden(a))continue;t.fillStyle=a.side==="e"?"#ff2a1c":this.selected.has(a.sq)?"#b8ff6a":"#fff";let[l,c]=i(a.x,a.z);t.fillRect(l-1,c-1,2.4,2.4)}for(let a of[...e.ships,...e.boats]){if(e.hidden(a)||a.hp!==void 0&&a.hp<=0)continue;let[l,c]=i(a.x,a.z);t.fillStyle="#ff2a1c",t.beginPath(),t.arc(Ct(l,3,187),Ct(c,3,147),a.hp?3.4:1.6,0,7),t.fill()}for(let a of this.alerts){let[l,c]=i(a.x,a.z),h=4+performance.now()/60%14;t.strokeStyle="#ff2a1c",t.lineWidth=2,t.beginPath(),t.arc(Ct(l,5,185),Ct(c,5,145),h,0,7),t.stroke()}let n=this.view.now,r=n.dist*.52,o=r*.6;t.save(),t.translate(...i(n.x,n.z)),t.rotate(-n.yaw),t.strokeStyle="#fff",t.lineWidth=1.2,t.strokeRect(-r/2,-o/2,r,o),t.restore()}drawOver(t){let e=this.g2,i=Math.min(devicePixelRatio,2),n=this.view,r=this.sim;if((this.over.width!==Math.round(innerWidth*i)||this.over.height!==Math.round(innerHeight*i))&&(this.over.width=Math.round(innerWidth*i),this.over.height=Math.round(innerHeight*i),this.over.style.width=innerWidth+"px",this.over.style.height=innerHeight+"px"),e.setTransform(i,0,0,i,0,0),e.clearRect(0,0,innerWidth,innerHeight),!this.playing)return;let o=(a,l,c,h,u)=>{e.fillStyle="#0b2529",e.fillRect(a-c/2-1,l-1,c+2,7),e.fillStyle=u,e.fillRect(a-c/2,l,c*Ct(h,0,1),5)};e.textAlign="center";for(let a of r.buildings){let l=a.y+({mansion:15,tavern:11,watchtower:16,cannon:13,gate:9,wall:5.5}[a.type]||6.5)*.85;if(!a.done&&a.type!=="wall"){let c=n.project(a.x,l,a.z);c.on&&o(c.x,c.y,44,a.progress,"#f2b632")}else if(a.done&&a.hp<a.max-1&&(a.type!=="wall"||r.time-(a.hitT??-99)<5||a===this.pick)){let c=n.project(a.x,l,a.z);c.on&&o(c.x,c.y,a.type==="wall"?22:48,a.hp/a.max,a.hp<a.max*.35?"#e2554a":"#7cc25a")}}for(let a of r.ships)if(a.hp>0){let l=n.project(a.x,17,a.z);l.on&&o(l.x,l.y,54,a.hp/a.max,"#e2554a")}e.font="700 14px Georgia,serif";for(let a of r.squads)if(a.cx!==void 0){if(!a.units.length)continue;let l=this.badge(a);if(!l.on)continue;e.fillStyle=a.routed?"#c8372d":this.selected.has(a)?"#f2b632":"#123c43",e.beginPath(),e.arc(l.x,l.y,12,0,7),e.fill(),e.strokeStyle="#0b2529",e.lineWidth=2,e.stroke(),e.fillStyle=this.selected.has(a)?"#1d2a2c":"#fff",e.fillText(a.group,l.x,l.y+5)}this.pick&&!this.pick.gone&&n.project(this.pick.x,we(this.pick.x,this.pick.z),this.pick.z).on&&!this.tool&&n.loop("pick",this.pick.x,this.pick.z,Math.max(this.pick.w,this.pick.d)*.62),e.font='700 15px "Trebuchet MS",sans-serif';for(let a of this.floats){a.t+=t;let l=n.project(a.x,we(a.x,a.z)+2.5+a.t*2,a.z);l.on&&(e.globalAlpha=Ct(2.2-a.t*1.3,0,1),e.lineWidth=4,e.strokeStyle="#0b2529",e.fillStyle=a.res==="gold"?"#ffd35a":"#fff",e.strokeText(a.text,l.x,l.y),e.fillText(a.text,l.x,l.y),e.globalAlpha=1)}this.floats=this.floats.filter(a=>a.t<1.7);for(let a of this.marks){a.t-=t;let l=n.project(a.x,we(a.x,a.z)+.2,a.z);e.strokeStyle=a.c,e.lineWidth=3,e.globalAlpha=Ct(a.t*2,0,1),e.beginPath(),e.ellipse(l.x,l.y,8+a.t*26,4+a.t*14,0,0,7),e.stroke(),e.globalAlpha=1}this.marks=this.marks.filter(a=>a.t>0);for(let a of this.alerts){a.t-=t;let l=n.project(a.x,Math.max(0,le(a.x,a.z))+3,a.z),c=innerWidth,h=innerHeight,u=l.x,d=l.y;l.behind&&(u=c-u,d=h);let f=!l.on;if(f){let x=c/2,m=h/2,p=u-x,S=d-m,M=Math.min((c/2-240)/Math.max(1,Math.abs(p)),(h/2-190)/Math.max(1,Math.abs(S)));u=x+p*M,d=m+S*M}let g=15+Math.sin(performance.now()/110)*3;if(e.fillStyle="#c8372d",e.beginPath(),e.arc(u,d,g,0,7),e.fill(),e.strokeStyle="#fff",e.lineWidth=2,e.stroke(),e.fillStyle="#fff",e.font="700 19px Georgia,serif",e.fillText("!",u,d+6),f){let x=Math.atan2(d-h/2,u-c/2);e.save(),e.translate(u,d),e.rotate(x),e.beginPath(),e.moveTo(g+14,0),e.lineTo(g+3,-8),e.lineTo(g+3,8),e.fill(),e.restore()}}if(this.alerts=this.alerts.filter(a=>a.t>0),this.box){let a=this.box,l=this.mouse;e.strokeStyle="#8dff6a",e.lineWidth=2,e.strokeRect(a.x,a.y,l.x-a.x,l.y-a.y),e.fillStyle="#8dff6a22",e.fillRect(a.x,a.y,l.x-a.x,l.y-a.y)}this.tool&&this.mouse.over&&this.why&&this.tool!=="wall"&&(e.font='700 14px "Trebuchet MS",sans-serif',e.lineWidth=4,e.strokeStyle="#0b2529",e.strokeText(this.why,this.mouse.x,this.mouse.y-18),e.fillStyle="#ffb3a3",e.fillText(this.why,this.mouse.x,this.mouse.y-18)),this.tool&&this.mouse.over&&this.site&&(e.font='700 15px "Trebuchet MS",sans-serif',e.lineWidth=5,e.strokeStyle="#0b2529",e.strokeText(this.site.text,this.mouse.x,this.mouse.y-22),e.fillStyle=this.site.v>.5?"#a9f08a":this.site.v>.22?"#ffe07a":"#ffb3a3",e.fillText(this.site.text,this.mouse.x,this.mouse.y-22)),this.paused&&!r.over&&(e.font="700 26px Georgia,serif",e.lineWidth=6,e.strokeStyle="#0b2529",e.strokeText("Paused. Orders still work.",innerWidth/2,innerHeight-190),e.fillStyle="#fff3dc",e.fillText("Paused. Orders still work.",innerWidth/2,innerHeight-190))}advance(t){for(let e=0;e<t/Ut&&!this.sim.over;e++){this.sim.tick();for(let i of this.sim.drain())this.handle(i);if(this.guide.update(Ut,this.sim,this),this.sim.phase==="offer")break}}frame(t){requestAnimationFrame(n=>this.frame(n));let e=(t-this.last)/1e3,i=Math.min(.1,e);if(this.last=t,this.frames++,this.tune(e),this.playing){if(this.updateCamKeys(i),!this.paused){this.acc+=i*this.speed;let o=0;for(;this.acc>=Ut&&o++<10;)this.acc-=Ut,this.sim.tick();o>=10&&(this.acc=0)}for(let o of this.sim.drain())this.handle(o);this.paused||this.guide.update(i,this.sim,this);for(let o of[...this.selected])o.gone&&this.selected.delete(o);this.pick?.gone&&(this.pick=null),this.view.eye?(this.standing=!0,this.tool&&this.setLook(!1)):this.standing&&(this.standing=!1,this.looking&&this.setLook(!1)),this.updateTool();let n=!this.guide.bark&&this.guide.cur,r=n&&n.at&&this.tool===n.tool;if(!r)this.aimKey=null;else{let o=n.id+this.sim.ver+this.rot;o!==this.aimKey&&(this.aimKey=o,this.aimAt=this.sim.goodSpot(n.tool,n.at.x,n.at.z,this.rot))}this.view.point(r?this.aimAt:null),this.frames%6===0&&(this.hud(),this.drawMap()),(this.saveT+=i)>15&&!this.press&&(this.saveT=0,this.save())}else this.view.cam.yaw+=i*.025;this.view.sync(this.sim,this.paused?1:Ct(this.acc/Ut,0,1),this.paused?i*.001:i,this),this.paused&&this.view.updateCam(i),this.drawOver(i),this.view.render()}};window.game=new th;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
