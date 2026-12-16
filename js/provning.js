/* Mörkervalv · Valvets prövning (v594+, Muse)
   Touch (Robin 2026-12-15 15:50): flytande joystick — centret sätts
   där vänster tumme landar på vänster sida, släpp återgår till
   viloläget. Ljudeffekter för hopp/dubbelhopp/dash/block/landning/
   checkpoint/mål/skada via spelets SFX-motor (respekterar SETG.sfx);
   gamla snd('jump'/'roll'/'block') var tysta — nycklarna saknades.
   Touch (Robin 2026-12-15 15:39): joystick på vänster hand, större
   hoppknapp, och touch-hopp kapas aldrig av variabel hopphöjd — ett
   tryck ger fullt hopp (pointerleave släppte dessutom tidigt när
   fingret gled, så knapparna använder pointer capture nu).
   v608 (Robin 2026-12-15 11:19): checkpoints står aldrig på rörlig
   eller fallande mark — pvFixCps flyttar dem till fast mark (helst
   'mark') i generering, importLevel och vid banstart, och respawn
   landar aldrig på en rörlig/fallande plattform.
   v597 (Robin 2026-12-15 00:10): fyrkant är block på riktigt — spelets
   ommappade getGamepads (PADDEF i 11-start) gör intern knapp 2 till
   fysisk LT; fysisk fyrkant är intern knapp 10 (parera). D-pad likaså
   (intern 8/9). Block fungerar även i luften. Leaderboard-data delas
   med TOPPLISTA-panelens nya Prövning-kategori via PV.fetchLB/lbFor.
   v596 (Robin 23:50): 10 historiebanor som berättar Mörkervalvs historia
   i ordning (Valvet/Lindbyn/Kronstad/djupet/eld/is/invasion/Ärkedemonen/
   Nidhögg). Progression i hero.pv.unlocked/cleared: målgång låser upp
   nästa bana, inträde startar alltid på högsta upplåsta, tidigare banor
   spelas om via 🗺-banvalet. Berättelsetext vid start (intro) och mål
   (outro) per bana, eget tema/miljö per bana, stigande svårighet.
   v595 (Robin 23:25): party-multiplayer (instans-id ur party-id, presence +
   WebRTC-mesh mot partyt, placering vid mål), kamera utzoomad med
   landningsskugga och tydligare plattformskanter, leaderboard top 10 +
   egen rank. Egen bana: LEVELS är datadriven — se PV.importLevel nedan.
   Integrerad 2D-plattformszon. Bygger vidare på ChatGPT:s fristående
   plattformsmotor (fristående prototyp, borttagen 2026-12-16) men körs inne i spelet:
   portal i Kronstad -> sidovy, befintlig karaktärsrenderare (drawHero),
   progression i hero.pv (sparas med hjältens vanliga save/Firebase).
   Arkitektur: LEVELS[] är datadriven — nya banor (ruiner, eldgrottan,
   flytande öar, isberget, veckoutmaningar, ghost/multiplayer) läggs som
   nya poster med samma fält. Belöningar är små och dagstakade i hero.pv
   så de inte kan dupliceras genom omladdning; inga värdefulla belöningar
   ges enbart på klientdata. Firebase-regler orörda. */
(function(){
'use strict';
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const PV={on:false,level:null,p:null,cam:{x:0,y:0},t:0,deaths:0,cp:0,done:false,winT:0,keys:{},touch:{},joy:{x:0,id:null,cx:0,cy:0},padPrev:{},ret:null,parts:[],shake:0,msg:'',msgT:0,reward:null,ghost:[],ghostRec:[],ghostT:0,inst:'',peers:{},place:0,lb:null,presT:0,view:.82,levelIdx:0};
window.PV=PV;

/* Ljudeffekter (Robin 15:50): egna SFX-nycklar i spelets ljudmotor.
   sndAt kollar SETG.sfx, så ljudinställningen respekteras. */
function pvSnd(k,v){try{if(typeof sndAt==='function')sndAt(k,null,null,v?{v}:null);
 else if(typeof snd==='function')snd(k)}catch(e){}}
if(typeof SFX!=='undefined'&&typeof aTone==='function'&&typeof aNoise==='function'){
 SFX.pvjump=t=>{aNoise(t,.16,{f:500,f2:1600,q:1.4,v:.10,a:.02});
  aTone(t,300,.18,{type:'triangle',v:.07,f2:640})};
 SFX.pvdjump=t=>{aNoise(t,.18,{f:800,f2:2600,q:1.6,v:.10,a:.015});
  aTone(t,440,.2,{type:'triangle',v:.07,f2:980});
  aTone(t+.05,1320,.22,{v:.035,rv:.3})};
 SFX.pvdash=t=>{aNoise(t,.22,{f:2400,f2:500,q:1.2,v:.16,a:.015});
  aNoise(t+.03,.16,{f:900,f2:300,q:1,v:.08,a:.01})};
 SFX.pvblockup=t=>{aNoise(t,.08,{f:1800,f2:900,q:2,v:.05,a:.005});
  aTone(t,660,.1,{type:'triangle',v:.03,f2:520})};
 SFX.pvblock=t=>{aNoise(t,.12,{ft:'highpass',f:2400,q:1,v:.14,a:.003});
  [880,1318,1760].forEach((f,i)=>aTone(t,f,.28-i*.05,{type:'triangle',v:.05,rv:.25}))};
 SFX.pvland=(t,o)=>{const v=o&&o.v?o.v:1;
  aNoise(t,.13,{ft:'lowpass',f:420,f2:140,q:.8,v:.22*v,a:.004});
  aTone(t,95,.14,{v:.13*v,f2:48})};
 SFX.pvcp=t=>{[0,4,7,12].forEach((n,i)=>aTone(t+i*.07,659*2**(n/12),.5,
  {type:'triangle',v:.055,rv:.4}))};
 SFX.pvgoal=t=>{[0,4,7,12,16,19,24].forEach((n,i)=>aTone(t+i*.09,523*2**(n/12),
  i===6?1.4:.55,{type:'triangle',v:.07,rv:.5}));
  aNoise(t+.5,.8,{f:6000,q:2,v:.035,a:.15,rv:.5})};
 SFX.pvstomp=t=>{aNoise(t,.1,{ft:'lowpass',f:900,f2:300,q:.9,v:.2,a:.003});
  aTone(t,220,.16,{type:'triangle',v:.1,f2:520})};
 if(typeof GAP!=='undefined')Object.assign(GAP,{pvjump:90,pvdjump:90,
  pvdash:120,pvblockup:150,pvblock:120,pvland:110,pvcp:300,pvgoal:600,
  pvstomp:120});}

/* ---------- banor (datadrivna, förberedda för fler) ---------- */
function L1(){
 const P=[]; // plattformar {x,y,w,h,kind,mv:{dx,dy,per,ph},fall}
 const G=(x,y,w,kind)=>P.push({x,y,w,h:90,kind:kind||'mark'});
 const F=(x,y,w,kind)=>P.push({x,y,w,h:22,kind:kind||'sten'});
 const M=(x,y,w,dx,dy,per)=>P.push({x,y,w,h:20,kind:'tra',mv:{dx,dy,per,ph:(x%628)/100},ox:x,oy:y,px:x,py:y});
 const D=(x,y,w)=>P.push({x,y,w,h:18,kind:'fall',fall:0,oy:y});
 // Sektion 1: Förtrollade skogen, mjuk start
 G(-200,470,900);F(760,390,150);F(980,320,140);G(1180,470,520);
 F(1450,380,130);D(1640,350,110);D(1800,320,110);G(1960,470,460);
 // checkpoint 1 vid 2150
 M(2480,400,120,0,-110,3.2);F(2680,300,150,'ruin');F(2900,360,130);
 G(3080,470,420); // spikar på marken här
 F(3560,380,140);M(3760,340,120,170,0,3.6);F(4080,330,150,'ruin');
 G(4280,470,380); // checkpoint 2 vid 4400, pendelyxa
 D(4720,390,110);D(4890,340,110);D(5060,300,110);F(5240,330,160,'ruin');
 M(5460,380,120,0,-130,3.0);F(5660,270,140);G(5860,470,420); // checkpoint 3 vid 6000
 F(6340,380,130);M(6520,330,120,190,-60,3.4);F(6880,300,140,'ruin');
 D(7080,350,110);D(7250,320,110);G(7420,470,700);
 // andra halvan: svårare, mot målet
 M(8180,400,120,190,0,3.4);F(8560,320,140,'ruin');D(8760,350,110);D(8930,310,110);
 G(9100,470,520);F(9680,380,130);M(9860,330,120,0,-140,2.9);F(10060,250,140,'ruin');
 D(10260,320,110);D(10430,360,110);G(10600,470,1300); // mål vid 11600
 // hemlig väg: höga plattformar över sektion 2 med kista
 F(3150,250,120,'tra');F(3340,190,120,'tra');F(4400,240,120,'tra');F(4590,180,120,'tra');
 return {id:'skog',n:'Förtrollade skogen',len:12100,goal:11600,spawn:{x:80,y:400},
  plats:P,
  spikes:[{x:3220,y:470,w:90},{x:5960,y:470,w:80},{x:7560,y:470,w:70},{x:9480,y:470,w:70},{x:10900,y:470,w:80}],
  axes:[{x:4580,y:300,len:130,per:2.6},{x:6950,y:210,len:140,per:2.3},{x:9580,y:300,len:120,per:2.4},{x:11200,y:300,len:140,per:2.2}],
  rocks:[{x:2050,y:120,per:3.4},{x:5300,y:110,per:3.0},{x:6600,y:100,per:2.8},{x:9200,y:110,per:2.7},{x:10800,y:100,per:2.6}],
  mobs:[{x:1350,y:470,a:1220,b:1620,sp:55},{x:3200,y:470,a:3120,b:3450,sp:70},
        {x:4550,y:470,a:4480,b:4640,sp:80},{x:6150,y:470,a:6080,b:6240,sp:90},
        {x:7600,y:470,a:7480,b:7780,sp:95},{x:9500,y:470,a:9380,b:9600,sp:100},{x:11100,y:470,a:10700,b:11450,sp:105}],
  cps:[2150,4320,9250], /* fast mark; 4400 hade hemlig plattform ovanför */
  chests:[{id:'skog1',x:3380,y:150},{id:'skog2',x:4630,y:140}],
  falls:[900,4200,7100,8800,10750]};
}
/* ---------- 10 historiebanor (v596, Robin 23:50) ----------
   Berättar Mörkervalvs historia i ordning, efter lore-introt och
   huvudberättelsen: Valvet och de gamla kungarna -> Lindbyn -> Kronstad
   -> sigillen spricker -> Valvets djup -> Brandgapet -> Isdrottningen
   -> demoninvasionen -> Ärkedemonens sal -> Nidhögg. Varje bana har
   eget tema, intro/outro och stigande svårighet (diff 0..1 styr gap,
   plattformsbredd, faror och monstertakt). Layouten genereras
   deterministiskt ur seed så alla spelare (och multiplayer) får samma
   bana; hoppavstånden hålls inom dubbelhoppets räckvidd (gap <= ~190,
   stigning <= 140) och verifieras i probe. */
function pvRng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;
 let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;
 return((t^t>>>14)>>>0)/4294967296}}
/* Checkpoint-regel (Robin 2026-12-15 11:19): en checkpoint får aldrig
   stå på mark som rör sig fram och tillbaka eller faller. Flytta varje
   checkpoint till närmaste fasta mark (helst kind 'mark', annars annan
   fast plattform), på en plats utan plattform ovanför (respawn ska
   landa på marken, inte på en hemlig plattform) och utan spikar. */
function pvCpSpot(L,target,minX){
 const plats=L.plats||[],spikes=L.spikes||[],mobs=L.mobs||[],axes=L.axes||[];
 const fixed=plats.filter(pl=>pl&&!pl.mv&&pl.kind!=='fall'&&pl.w>=90);
 /* redan på fast mark utan plattform ovanför/spikar: ligg kvar exakt
    (regeln ska vara idempotent när den körs igen vid banstart) */
 const cur=fixed.find(pl=>target>=pl.x+20&&target<=pl.x+pl.w-50&&
  (!L.goal||target<L.goal-100)&&
  !plats.some(q=>q!==pl&&target+14>q.x&&target+14<q.x+q.w&&q.y<pl.y-10)&&
  !spikes.some(q=>target+28>q.x&&target<q.x+q.w&&Math.abs(q.y-pl.y)<40));
 if(cur)return Math.round(target);
 /* fast mark föredras, men inte till priset av en checkpoint långt
    från sin plats i banan: icke-mark får 300 px avståndspåslag */
 const score=pl=>{const d=target<pl.x?pl.x-target:target>pl.x+pl.w?target-(pl.x+pl.w):0;
  return d+(pl.kind==='mark'?0:300)};
 const cand=fixed.slice().sort((a,b)=>score(a)-score(b));
 const bestScore=cand.length?score(cand[0]):0;
 /* monster/yxa-undvikande får flytta checkpointen högst ~450 px extra;
    annars vinner närmaste fasta mark (respawn har 1 s osårbarhet) */
 for(const strict of[2,1,0])for(const pl of cand){
  if(strict>0&&score(pl)>bestScore+450)continue;
  const lo=Math.max(pl.x+30,minX);
  let hi=pl.x+pl.w-60;
  if(L.goal)hi=Math.min(hi,L.goal-160); /* aldrig förbi målet */
  if(hi<lo)continue;
  const tries=[clamp(target,lo,hi),lo,hi];
  for(let cx=lo;cx<=hi;cx+=20)tries.push(cx);
  tries.sort((a,b)=>Math.abs(a-target)-Math.abs(b-target));
  for(const cx of tries){
   const overhead=plats.some(q=>q!==pl&&cx+14>q.x&&cx+14<q.x+q.w&&q.y<pl.y-10);
   const spiked=spikes.some(q=>cx+28>q.x&&cx<q.x+q.w&&Math.abs(q.y-pl.y)<40);
   if(overhead||spiked)continue;
   if(strict>=1&&mobs.some(m=>cx+14>m.a-50&&cx+14<m.b+50&&Math.abs(m.y-pl.y)<60))continue;
   if(strict>=2&&axes.some(a=>Math.abs(cx+14-a.x)<90))continue;
   return Math.round(cx)}}
 return null}
function pvFixCps(L){
 if(!L||!Array.isArray(L.cps))return L?L.cps:[];
 let prev=-1e9;
 L.cps=L.cps.slice().sort((a,b)=>a-b).map(cx=>{
  const fixed=pvCpSpot(L,cx,prev+300);
  const out=fixed==null?cx:fixed;prev=out;return out});
 return L.cps}
PV.fixCps=pvFixCps;
function genLevel(cfg){
 const rnd=pvRng(cfg.seed),diff=cfg.diff,P=[],nodes=[];
 const add=(x,y,w,h,kind,mv)=>{const pl={x,y,w,h,kind:kind||'sten'};
  if(mv){pl.mv=mv;pl.ox=x;pl.oy=y;pl.px=x;pl.py=y}
  if(kind==='fall'){pl.fall=0;pl.oy=y}P.push(pl);nodes.push(pl);return pl};
 add(-200,470,900,90,'mark');
 let x=700,y=470,i=0;
 const kinds=cfg.theme.kinds||['sten','ruin','tra'];
 while(x<cfg.len-1500){i++;
  const gap=64+diff*76+rnd()*46;                 /* 64..186 */
  const w=Math.round(268-diff*104+rnd()*46);      /* 164..314, smalare senare */
  const dy=Math.round((rnd()*2-1)*(62+diff*66));  /* stigning max ~128 */
  y=i%4===0?470:clamp(y+dy,238,470); /* regelbunden mark: monster/spikar/checkpoints */
  const nx=x+gap;
  if(i%6===3){ /* rörlig plattform: vänta på närmaste läge */
   const vert=rnd()<.5;
   add(nx,y,Math.max(118,w-70),20,'tra',
    vert?{dx:0,dy:-(86+diff*44),per:3.4-diff*.7,ph:(nx%628)/100}
        :{dx:104+diff*66,dy:0,per:3.6-diff*.7,ph:(nx%628)/100});
  }else if(i%8===5){ /* fallande kedja om två */
   add(nx,y,112,18,'fall');
   add(nx+196,clamp(y-44,238,470),112,18,'fall');
   x=nx+196+112;y=nodes[nodes.length-1].y;continue;
  }else if(y>=452){add(nx,470,Math.max(w,300),90,'mark');y=470}
  else add(nx,y,w,22,kinds[i%kinds.length]);
  x=nx+nodes[nodes.length-1].w}
 add(cfg.len-1300,470,1300,90,'mark');
 /* checkpoints vid 30/58/85 % — flyttas till fast mark av pvFixCps
    nedan (aldrig rörlig/fallande plattform, Robin 11:19) */
 const cps=[.3,.58,.85].map(f=>Math.round(cfg.len*f));
 const spikes=[],axes=[],rocks=[],mobs=[],chests=[];
 nodes.forEach((pl,j)=>{if(j<2||j>=nodes.length-1)return;
  const cx=pl.x+pl.w/2;
  if(pl.h>40&&pl.w>=300){
   if(rnd()<.34+diff*.4)spikes.push({x:cx-40,y:470,w:80});
   if(rnd()<.72)mobs.push({x:cx,y:470,a:pl.x+34,b:pl.x+pl.w-34,
    sp:Math.round(52+diff*62+rnd()*14)});
  }
  if(j>3&&rnd()<.10+diff*.18)axes.push({x:cx,y:pl.y-168,len:126,
   per:Math.round((2.9-diff*.8)*10)/10});
  if(j>2&&rnd()<.08+diff*.14)rocks.push({x:cx,y:104,per:Math.round((3.6-diff)*10)/10});
 });
 /* hemlig väg: två höga plattformar med kista (dubbelhopp upp) */
 [0.36,0.72].forEach((f,k)=>{const tx=cfg.len*f;
  let base=nodes[1];for(const pl of nodes)if(Math.abs(pl.x-tx)<Math.abs(base.x-tx))base=pl;
  const sy=Math.max(120,base.y-152);
  P.push({x:base.x+16,y:sy,w:124,h:18,kind:'tra'});
  chests.push({id:cfg.id+(k+1),x:base.x+78,y:sy-38})});
 const L={id:cfg.id,n:cfg.n,len:cfg.len,goal:cfg.len-520,spawn:{x:80,y:400},
  plats:P,spikes,axes,rocks,mobs,cps,chests,
  falls:cfg.theme.falls?[.18,.47,.76].map(f=>Math.round(cfg.len*f)):[],
  theme:cfg.theme,intro:cfg.intro,outro:cfg.outro};
 pvFixCps(L);return L;
}
const TH={
 skog:{sky:['#1d3a4a','#3d6b5a','#9fc98a'],sun:'#fff0b4',layer:['#2c4f4a','#23443a','#183528'],top:'#6fae4e',top2:'#a8e07c',body:'#4d5a42',accent:'#a5d477',part:'255,238,150',mob:'#3f6b35',falls:1,kinds:['sten','ruin','tra']},
 natt:{sky:['#0a1026','#1c2a4a','#3a4a6b'],sun:'#e8efff',layer:['#16223c','#101a30','#0a1224'],top:'#3f6b4e',top2:'#6fae7c',body:'#2c3a34',accent:'#7ab88a',part:'200,220,255',mob:'#4a5a7a',stars:1,kinds:['tra','sten','ruin']},
 vag:{sky:['#3a4a6b','#c98a5a','#f2d49a'],sun:'#ffe9a0',layer:['#5a5a4a','#4a4a3a','#33332a'],top:'#8aa84e',top2:'#c4e07c',body:'#5d5a42',accent:'#c4d477',part:'255,220,150',mob:'#6b5a35',kinds:['sten','tra','ruin']},
 stad:{shape:'city',sky:['#2a2a3d','#5a4a5d','#c98a6b'],sun:'#ffd9a0',layer:['#3d3548','#2e2838','#201c28'],top:'#8a6a4e',top2:'#c49a6b',body:'#4a4250',accent:'#d4a477',part:'255,200,140',mob:'#5a4a6b',kinds:['ruin','sten','tra']},
 djup:{shape:'cave',sky:['#050a12','#0d1a24','#16303a'],sun:'#9ad8e8',layer:['#0d2028','#08161e','#050e14'],top:'#2e6b6b',top2:'#5ab8a8',body:'#22343a',accent:'#6ad8c4',part:'150,240,220',mob:'#3a6b6b',falls:1,kinds:['ruin','sten','sten']},
 eld:{shape:'peak',sky:['#1a0505','#4a1208','#8a2c10'],sun:'#ffb060',layer:['#38100a','#280a06','#180604'],top:'#8a3a1e',top2:'#e07a3a',body:'#3d2018',accent:'#ff9a4a',part:'255,160,80',mob:'#8a3a2a',lava:1,kinds:['sten','ruin','sten']},
 is:{shape:'peak',sky:['#274a6b','#6ba8c9','#d8f0fa'],sun:'#ffffff',layer:['#4a7a9a','#35607e','#22465e'],top:'#eaf6ff',top2:'#ffffff',body:'#5a7a94',accent:'#bfe8ff',part:'255,255,255',mob:'#7ab8d8',falls:1,kinds:['sten','ruin','sten']},
 demon:{shape:'peak',sky:['#12061e','#2e0f3d','#5d1a4a'],sun:'#e08aff',layer:['#2a1038','#1c0a28','#12061a'],top:'#6b2e5a',top2:'#b85a9a',body:'#33203a',accent:'#e07ac4',part:'230,150,255',mob:'#7a2e6b',stars:1,kinds:['ruin','sten','ruin']},
 sal:{shape:'cave',sky:['#160408','#380a10','#6b1420'],sun:'#ff8a5a',layer:['#300a10','#20060a','#140406'],top:'#7a2e2e',top2:'#c45a4a',body:'#3a1e22',accent:'#ff7a5a',part:'255,140,100',mob:'#8a2e3a',lava:1,kinds:['ruin','ruin','sten']},
 drake:{shape:'peak',sky:['#1c0a14','#4a1428','#a83a3a'],sun:'#ffcf8a',layer:['#3d1420','#2a0e16','#1a080e'],top:'#8a4a3a',top2:'#e09a6b',body:'#40262a',accent:'#ffb07a',part:'255,190,130',mob:'#a83a2e',lava:1,stars:1,kinds:['sten','ruin','tra']}};
const STORY_LEVELS=[
 {id:'skog',n:'Förtrollade skogen',make:()=>{const L=L1();L.theme=TH.skog;
   L.intro=['Kapitel 1 · Långt innan Kronstads murar restes fanns Valvet,',
    'en port djupt under jorden mellan vår värld och Avgrunden.'];
   L.outro=['De gamla kungarna byggde gyllene städer ovanpå porten —',
    'och trodde att sten och guld kunde hålla mörkret borta.'];return L}},
 {id:'lindnatt',n:'Lindbyns natt',seed:1103,len:8200,diff:.16,theme:TH.natt,
  intro:['Kapitel 2 · Lindbyn var här före murarna, före portalerna.',
   'Mormor Astas bröd, Torvalds hammare — och vargar vid staketet.'],
  outro:['Vargkungen Gråtand föll, och byn sov tryggt igen.',
   'Men Gamle Ebbe viskade om vingarna under Kronstad.']},
 {id:'kronvag',n:'Vägen till Kronstad',seed:2207,len:8800,diff:.26,theme:TH.vag,
  intro:['Kapitel 3 · De överlevande byggde Kronstad på ruinerna.',
   'Siaren Ilvara svor att hålla vakt över sigillen.'],
  outro:['Kronstads portar öppnades för dig.',
   'Ilvara hade kallat — och hon väntade inte förgäves.']},
 {id:'sigill',n:'Sigillen spricker',seed:3311,len:9300,diff:.36,theme:TH.stad,
  intro:['Kapitel 4 · Nu har sigillen spruckit. Kylan sprider sig',
   'från Rimdalen, och demoner kryper upp ur Brandgapet.'],
  outro:['Glödängarna rensades, men mörkret sipprade vidare.',
   'Under ängarna väntade Valvets djup.']},
 {id:'djupet',n:'Valvets djup',seed:4417,len:9900,diff:.46,theme:TH.djup,
  intro:['Kapitel 5 · Fem våningar ner, förbi Gravkungens tron.',
   'Varje steg ekade av något som andades längre ner.'],
  outro:['Gravkungen var bara en väktare.',
   'Den verkliga kylan kom norrifrån.']},
 {id:'brand',n:'Brandgapets eld',seed:5521,len:10300,diff:.56,theme:TH.eld,
  intro:['Kapitel 6 · I Brandgapet smider demonerna vapen åt',
   'Ärkedemonens armé. Eldfjället vaknade inte av sig självt.'],
  outro:['Elden släcktes för den här gången.',
   'Men i norr samlade Isdrottningen sina väktare.']},
 {id:'isborg',n:'Isdrottningens palats',seed:6637,len:10700,diff:.65,theme:TH.is,
  intro:['Kapitel 7 · Isdrottningen Skadi lämnade sin kista,',
   'och evig vinter hotade att frysa hela dalen.'],
  outro:['Skadi återvände till sin sömn.',
   'Då öppnades himlen — och demonerna föll över zonerna.']},
 {id:'invasion',n:'Demoninvasionen',seed:7741,len:11200,diff:.73,theme:TH.demon,
  intro:['Kapitel 8 · Varje timme öppnades portalen. Mal\'Zareth',
   'ledde invasionen, och zoner föll i ockupation.'],
  outro:['Portalen stängdes, zonerna befriades.',
   'Kvar stod bara väktarna i Ärkedemonens sal.']},
 {id:'sal',n:'Ärkedemonens sal',seed:8857,len:11700,diff:.83,theme:TH.sal,
  intro:['Kapitel 9 · Gravvaktaren, Frostdrottningen, Själaslukaren —',
   'och bakom dem Ärkedemonen, som bröt sigillen.'],
  outro:['Ärkedemonen föll. Men med honom fallen vaknade',
   'den sista väktaren, som vaktat porten i tusen år.']},
 {id:'nid',n:'Nidhöggs näste',seed:9961,len:12400,diff:.93,theme:TH.drake,
  intro:['Kapitel 10 · Ur askan steg Nidhögg, draken som gnager',
   'på världens rötter. Nu har hon lämnat porten.'],
  outro:['Nidhögg är fälld och sigillen håller igen, för den här gången.',
   'Ditt namn sjungs av barden i hela Kronstad. Tack, hjälte.']}];
const LEVELS=STORY_LEVELS.map(c=>({id:c.id,n:c.n,
 make:c.make||(()=>genLevel(c))}));
PV.LEVELS=LEVELS;
/* Egen bana (Robin kan designa): samma format som L1() returnerar.
   Plattform: {x,y,w,h,kind:'mark|sten|tra|ruin|fall',mv:{dx,dy,per,ph},ox,oy,px,py}
   plus spikes/axes/rocks/mobs/cps/chests/falls/goal/spawn/len.
   PV.importLevel(obj) validerar och startar den direkt; lägg den i LEVELS
   (eller skicka skiss/beskrivning till Baxter) för att göra den permanent.
   Exempel: PV.importLevel({id:'min',n:'Min bana',len:3000,goal:2600,
     spawn:{x:80,y:400},plats:[{x:-200,y:470,w:1200,h:90,kind:'mark'},
     {x:1100,y:380,w:140,h:22,kind:'sten'}],spikes:[],axes:[],rocks:[],
     mobs:[],cps:[1500],chests:[],falls:[]}) */
PV.importLevel=function(o){if(!o||!Array.isArray(o.plats)||!o.plats.length)return false;
 const L=Object.assign({id:'custom',n:'Egen bana',len:3000,goal:2600,spawn:{x:80,y:400},
  spikes:[],axes:[],rocks:[],mobs:[],cps:[],chests:[],falls:[]},o);
 L.plats=L.plats.map(q=>Object.assign({h:22,kind:'sten'},q));
 pvFixCps(L); /* checkpoint aldrig på rörlig/fallande mark (Robin 11:19) */
 L.theme=L.theme||TH.skog;L.intro=L.intro||['Egen bana'];L.outro=L.outro||[];
 LEVELS.push({id:L.id,n:L.n,custom:1,make:()=>JSON.parse(JSON.stringify(L))});
 pvEnter(LEVELS.length-1);return true};

/* ---------- progression i hero.pv ---------- */
function pvData(){if(!hero.pv||typeof hero.pv!=='object')hero.pv={};
 const d=hero.pv;d.best=d.best||{};d.runs=d.runs||0;d.deaths=d.deaths||0;
 d.first=d.first||0;d.chests=Array.isArray(d.chests)?d.chests:[];d.rd=d.rd||'';
 d.cleared=d.cleared&&typeof d.cleared==='object'?d.cleared:{};
 d.unlocked=clamp(Math.floor(d.unlocked||0),0,9);
 /* migrering: klarad bana (rekord finns) låser upp nästa */
 LEVELS.slice(0,10).forEach((e,i)=>{if(d.best[e.id]>0){d.cleared[e.id]=1;
  d.unlocked=Math.max(d.unlocked,Math.min(9,i+1))}});
 return d}
function pvHighest(){return clamp(pvData().unlocked,0,9)}
PV.highest=pvHighest;
PV.data=pvData;

/* ---------- portal i Kronstad + travel-intercept ---------- */
try{ZN.provning='Valvets prövning';PCOL.provning='#7dffc8'}catch(e){}
const _pg=postGen;postGen=function(Zn){const r=_pg.apply(this,arguments);
 try{const z=r&&r.M?r:Zn;if(z&&z.z==='stad'&&!z.pvPortal){z.pvPortal=1;
  const s=(typeof openSpot==='function'&&openSpot(z,33.5*T,44.5*T))||{x:33.5*T,y:44.5*T};
  z.portals.push({x:s.x,y:s.y,to:'provning'});
  z.labels.push({x:s.x,y:s.y-72,t:'Valvets prövning · hinderbana'})}}catch(e){}
 return r};
const _tr=travel;travel=function(to,o){if(to==='provning'){pvEnter();return}return _tr.apply(this,arguments)};

function pvEnter(idx){if(!hero)return;
 const d=pvData(),hi=pvHighest();
 let li=(typeof idx==='number')?idx:hi;              /* start på högsta upplåsta */
 if(!(LEVELS[li]&&LEVELS[li].custom))li=clamp(li,0,hi);
 if(PV.on&&typeof idx!=='number')return;
 const keepInst=PV.on?PV.inst:'';
 if(!PV.on)PV.ret={x:P.x,y:P.y};
 PV.on=true;try{ACT=null;if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}catch(e){}PV.levelIdx=li;PV.level=LEVELS[li].make();pvFixCps(PV.level);
 PV.level.idx=li;
 PV.t=0;PV.deaths=0;PV.cp=0;PV.done=false;PV.winT=0;PV.reward=null;PV.ghostRec=[];PV.ghostT=0;
 /* multiplayer: samma instans-id för hela partyt (som raid), solo = eget id;
    banbyte inne i prövningen behåller instansen så partyt kan följa med */
 PV.inst=keepInst||((P.party&&P.party.mem&&P.party.mem.length>1)
  ?'pv#'+hash('party:'+P.party.id).toString(36)
  :'pv#s'+hash('solo:'+(typeof myLab!=='undefined'?myLab:'me')+':'+Date.now()).toString(36));
 PV.peers={};PV.place=0;PV.presT=0;pvWriteLB();pvLoadLB();
 PV.ghost=(d.ghost&&d.ghost[PV.level.id])||[];
 PV.p={x:PV.level.spawn.x,y:PV.level.spawn.y,vx:0,vy:0,w:28,h:52,dir:1,ground:false,
  coyote:0,buf:0,jumps:0,dashT:0,dashCd:0,block:false,inv:0,wk:0,landT:0,dead:0};
 PV.cam.x=0;PV.cam.y=0;PV.parts=[];PV.msg='';PV.msgT=0;
 document.body.classList.add('pv-on');pvUI(true);pvLvlBtn();
 if(ui){ui.querySelector('#pvLb').hidden=true;ui.querySelector('#pvLevels').hidden=true}
 try{msg('Valvets prövning · Bana '+(li+1)+'/10 · '+PV.level.n+
  (P.party&&P.party.mem.length>1?' · party-instans '+PV.inst.split('#')[1]:''))}catch(e){}
 try{snd('portal')}catch(e){}}
PV.enter=pvEnter;PV.startLevel=i=>pvEnter(i);
function pvExit(){if(!PV.on)return;PV.on=false;PV.peers={};document.body.classList.remove('pv-on');pvUI(false);
 portalCd=1.2;if(PV.ret){P.x=PV.ret.x;P.y=PV.ret.y+40}
 try{presT=-1e9;pushPresence(performance.now())}catch(e){} /* presence tillbaka till Kronstad direkt */
 try{msg('Tillbaka i Kronstad')}catch(e){}try{save()}catch(e){}}
PV.exit=pvExit;

/* ---------- UI-overlay (HUD + touch) ---------- */
let ui=null;
function pvUI(show){if(!ui){ui=document.createElement('div');ui.id='pvUI';
 ui.innerHTML='<style>#pvUI{position:fixed;inset:0;z-index:60;pointer-events:none;font-family:inherit}'
 +'#pvLbBtn,#pvLvlBtn,#pvExit,#pvLb,#pvLevels{z-index:2}'
 +'#pvHud{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);background:rgba(10,24,18,.72);border:1px solid #7dffc866;border-radius:12px;padding:6px 14px;color:#eafff2;font-weight:700;text-shadow:0 1px 3px #000;white-space:nowrap}'
 +'#pvLbBtn{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);left:10px;pointer-events:auto;background:rgba(10,24,18,.8);border:1px solid #7dffc8;border-radius:12px;color:#eafff2;padding:10px 14px;font-weight:700}'
 +'#pvLvlBtn{position:absolute;top:calc(env(safe-area-inset-top,0px) + 56px);left:10px;pointer-events:auto;background:rgba(10,24,18,.8);border:1px solid #ffe98a;border-radius:12px;color:#fff6d8;padding:10px 14px;font-weight:700}'
 +'#pvLevels{position:absolute;top:56px;left:50%;transform:translateX(-50%);background:rgba(10,24,18,.95);border:1px solid #ffe98a;border-radius:14px;padding:10px 14px;color:#eafff2;pointer-events:auto;width:min(430px,92vw);max-height:calc(100vh - 70px);overflow:auto;font-size:14px}'
 +'.pvLvlRow{display:flex;width:100%;justify-content:space-between;gap:8px;background:rgba(255,255,255,.06);border:1px solid #7dffc855;border-radius:10px;color:#eafff2;padding:8px 10px;margin:5px 0;font-weight:700;text-align:left}'
 +'.pvLvlRow:disabled{opacity:.45}'
 +'.pvLvlRow.cur{border-color:#ffe98a;background:rgba(255,233,138,.14)}'
 +'#pvLb{position:absolute;top:56px;left:50%;transform:translateX(-50%);background:rgba(10,24,18,.94);border:1px solid #7dffc8;border-radius:14px;padding:10px 18px;color:#eafff2;pointer-events:auto;min-width:min(340px,88vw);max-height:calc(100vh - 70px);overflow:auto;font-size:14px;line-height:1.4}'
 +'#pvExit{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);right:10px;pointer-events:auto;background:rgba(10,24,18,.8);border:1px solid #7dffc8;border-radius:12px;color:#eafff2;padding:10px 14px;font-weight:700}'
 +'.pvBtn{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);width:64px;height:64px;border-radius:50%;background:rgba(10,24,18,.55);border:2px solid #7dffc899;color:#eafff2;font-size:26px;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}'
 +'.pvJump{width:96px;height:96px;font-size:36px;background:rgba(16,60,38,.65);border-color:#7dffc8}'
 +'#pvJoyZone{position:absolute;left:0;bottom:0;width:46%;height:78%;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}'
 +'#pvJoy{position:absolute;left:18px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);width:128px;height:128px;border-radius:50%;background:rgba(10,24,18,.35);border:2px solid #7dffc855;pointer-events:none;opacity:.75}'
 +'#pvJoy.pvJoyOn{background:rgba(10,24,18,.55);border-color:#7dffc8;opacity:1}'
 +'#pvJoy .pvJoyA{position:absolute;top:50%;transform:translateY(-50%);color:#7dffc8aa;font-size:20px}'
 +'#pvKnob{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:rgba(125,255,200,.28);border:2px solid #7dffc8}'
 +'@media (orientation:portrait){.pvBtn,#pvJoyZone{display:none!important}}'
 +'body.pv-on>*:not(#pvUI):not(#cv):not(#portraitChat):not(#pnl){visibility:hidden!important}'
 +'body.pv-on #pnl{z-index:65}'
 +'@media (orientation:portrait){.pvBtn{width:62px;height:62px}#pvHud{left:8px;transform:none;max-width:58vw;white-space:normal;font-size:13px}}'
 +'</style><div id="pvHud"></div><button id="pvLbBtn">🏆 Topplista</button><button id="pvLvlBtn">🗺 Bana 1/10</button><div id="pvLb" hidden></div><div id="pvLevels" hidden></div><button id="pvExit">✕ Kronstad</button>'
 +'<div id="pvJoyZone"><div id="pvJoy"><span class="pvJoyA" style="left:10px">◀</span><span class="pvJoyA" style="right:10px">▶</span><div id="pvKnob"></div></div></div>'
 +'<button class="pvBtn" data-k="block" style="right:122px;bottom:calc(env(safe-area-inset-bottom,0px) + 88px);font-size:20px">🛡</button>'
 +'<button class="pvBtn" data-k="dash" style="right:122px;font-size:20px">💨</button>'
 +'<button class="pvBtn pvJump" data-k="jump" style="right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px)">↑</button>';
 document.body.appendChild(ui);
 ui.querySelector('#pvExit').onclick=()=>pvExit();
 ui.querySelector('#pvLbBtn').onclick=()=>{const e=ui.querySelector('#pvLb');
  ui.querySelector('#pvLevels').hidden=true;
  e.hidden=!e.hidden;if(!e.hidden){pvLoadLB();pvLbRender()}};
 ui.querySelector('#pvLvlBtn').onclick=()=>{const e=ui.querySelector('#pvLevels');
  ui.querySelector('#pvLb').hidden=true;
  e.hidden=!e.hidden;if(!e.hidden)pvLevelsRender()};
 ui.querySelectorAll('.pvBtn').forEach(b=>{const k=b.dataset.k;
  const on=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){ }
   PV.touch[k]=true;if(k==='jump'&&PV.p){PV.p.buf=.12;PV.p.touchJump=true}
   if(k==='dash'&&PV.p)PV.p.dashBuf=.12;if(k==='block')pvSnd('pvblockup')};
  const off=e=>{e.preventDefault();PV.touch[k]=false};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);
  b.addEventListener('pointercancel',off)});
 const zone=ui.querySelector('#pvJoyZone'),joy=ui.querySelector('#pvJoy'),
  knob=ui.querySelector('#pvKnob');
 /* Flytande joystick (Robin 15:50): centret där vänster tumme landar
    på vänster sida (zonen), knob följer, släpp = viloläge nere vänster. */
 const joyReset=()=>{PV.joy.x=0;PV.joy.id=null;PV.joy.cx=0;PV.joy.cy=0;
  knob.style.transform='';joy.classList.remove('pvJoyOn');
  joy.style.left='';joy.style.top='';joy.style.bottom=''};
 PV.joyReset=joyReset;
 const joySet=e=>{let dx=(e.clientX-PV.joy.cx)/64,dy=(e.clientY-PV.joy.cy)/64;
  dx=clamp(dx,-1,1);dy=clamp(dy,-1,1);
  PV.joy.x=Math.abs(dx)<.12?0:dx;
  knob.style.transform='translate('+(dx*36)+'px,'+(dy*24)+'px)'};
 zone.addEventListener('pointerdown',e=>{if(PV.joy.id!==null)return;
  e.preventDefault();PV.joy.id=e.pointerId;
  try{zone.setPointerCapture(e.pointerId)}catch(_){ }
  const zr=zone.getBoundingClientRect();
  PV.joy.cx=clamp(e.clientX,68,zr.right-12);
  PV.joy.cy=clamp(e.clientY,zr.top+68,innerHeight-68);
  joy.style.left=(PV.joy.cx-zr.left-64)+'px';
  joy.style.top=(PV.joy.cy-zr.top-64)+'px';joy.style.bottom='auto';
  joy.classList.add('pvJoyOn');joySet(e)});
 zone.addEventListener('pointermove',e=>{if(PV.joy.id===e.pointerId)joySet(e)});
 const joyOff=e=>{if(PV.joy.id===e.pointerId)joyReset()};
 zone.addEventListener('pointerup',joyOff);
 zone.addEventListener('pointercancel',joyOff);
 const touch=('ontouchstart'in window)||navigator.maxTouchPoints>0;
 ui.querySelectorAll('.pvBtn').forEach(b=>b.style.display=touch?'':'none');
 zone.style.display=touch?'':'none';
 }
 ui.style.display=show?'':'none'}

function pvLvlBtn(){const b=ui&&ui.querySelector('#pvLvlBtn');
 if(b)b.textContent='🗺 Bana '+(PV.levelIdx+1)+'/10'}
function pvLevelsRender(){const e=ui&&ui.querySelector('#pvLevels');if(!e)return;
 const d=pvData(),hi=pvHighest(),esc=s=>String(s).replace(/[<>&"]/g,'');
 e.innerHTML='<b>📜 Valvets prövning — Mörkervalvs historia</b>'+
  '<div style="margin:4px 0 8px;color:#b8d8c4">Du startar alltid på högsta upplåsta bana ('+
  (hi+1)+'/10). Klara en bana för att låsa upp nästa; tidigare banor kan spelas om.<br>Handkontroll: ✕ hopp · ◯ dash · ▢ block. PC: Space hopp · Shift dash · F block.</div>'+
  LEVELS.slice(0,10).map((lv,i)=>{const locked=i>hi,cl=d.cleared[lv.id],best=d.best[lv.id];
   return '<button class="pvLvlRow'+(i===PV.levelIdx?' cur':'')+'" data-i="'+i+'"'+
    (locked?' disabled':'')+'><span>'+(locked?'🔒':cl?'✅':'▶️')+' '+(i+1)+'. '+esc(lv.n)+'</span>'+
    '<span>'+(locked?'Låst':best?best.toFixed(1)+' s':'')+'</span></button>'}).join('');
 e.querySelectorAll('.pvLvlRow').forEach(b=>b.onclick=()=>{
  e.hidden=true;pvEnter(+b.dataset.i)})}
PV.levelsRender=pvLevelsRender;

/* ---------- input ---------- */
/* capture + stopPropagation: huvudspelets tangenthanterare (Space=
   interagera, F=interagera, Shift=rulla m.fl.) far aldrig se
   hinderbanans tangenter — Space oppna SPELARE-panelen for Robin
   2026-12-15 17:06 i stallet for att hoppa. preventDefault pa keyup
   stoppar ocksa fokuserad knapp fran att aktiveras av Space. */
addEventListener('keydown',e=>{if(!PV.on)return;
 const m={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',ShiftLeft:'dash',ShiftRight:'dash',KeyF:'block',KeyS:'block',ArrowDown:'block'};
 if(e.code==='Escape'){e.preventDefault();e.stopPropagation();pvExit();return}
 if(m[e.code]){e.preventDefault();e.stopPropagation();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();if(m[e.code]==='jump'&&!PV.keys.jump&&PV.p){PV.p.buf=.12;PV.p.touchJump=false}if(m[e.code]==='dash'&&!PV.keys.dash&&PV.p)PV.p.dashBuf=.12;PV.keys[m[e.code]]=true}},true);
addEventListener('keyup',e=>{if(!PV.on)return;const m={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',ShiftLeft:'dash',ShiftRight:'dash',KeyF:'block',KeyS:'block',ArrowDown:'block'};
 if(m[e.code]){e.preventDefault();e.stopPropagation();PV.keys[m[e.code]]=false}},true);
addEventListener('blur',()=>{PV.keys={};PV.touch={};if(PV.joyReset)PV.joyReset()});
function padInput(){let gp=null;try{gp=(typeof padPick==='function'?padPick():null)}catch(e){gp=null}
 if(!gp)try{const ps=navigator.getGamepads?navigator.getGamepads():[];
 for(const q of ps)if(q&&q.connected){gp=q;break}}catch(e){}
 if(!gp)return{dir:0,ax:0,jump:false,dash:false,block:false};
 /* buttons/axes kan vara array-like (Safari/Backbone) — normalisera,
    annars blir BT tom och ingen knapp fungerar (Robin 2026-12-15). */
 const AX=gp.axes&&gp.axes.length!=null?gp.axes:[],BT=gp.buttons&&gp.buttons.length!=null?gp.buttons:[];
 const ax=AX[0]||0;
 const b=i=>!!(BT[i]&&(BT[i].pressed||BT[i].value>.5));
 /* getGamepads är ommappad av spelet (PADDEF i 11-start): intern knapp
    = åtgärd. Fysisk fyrkant (2) är intern 10 (parera), fysisk pil
    vänster/höger (14/15) är intern 8/9, X (0) hopp, Cirkel (1) dash.
    Fysiska knappar accepteras också som fallback om ommappningen av
    någon anledning inte är aktiv på enheten — då fungerade förut bara
    spak/X/Cirkel, inte fyrkant/pilar. */
 const dir=(ax>.2||b(9)||b(15)?1:0)-(ax<-.2||b(8)||b(14)?1:0);
 const jump=b(0),dash=b(1),block=b(10)||b(2);
 if(jump&&!PV.padPrev.jump&&PV.p){PV.p.buf=.12;PV.p.touchJump=false}
 if(dash&&!PV.padPrev.dash&&PV.p)PV.p.dashBuf=.12;
 PV.padPrev={jump,dash,block};
 return{dir,ax:Math.abs(ax)>.2?Math.max(-1,Math.min(1,ax)):0,jump,dash,block}}
/* ---------- multiplayer (party-instans) + leaderboard ---------- */
function pvPartyIds(){return (P.party&&P.party.mem)?P.party.mem.map(m=>m.p):[]}
function pvSendPresence(){const p=PV.p;if(!p||typeof room==='undefined'||!room||!room.presence)return;
 const now=performance.now();if(now-PV.presT<66)return;PV.presT=now;
 try{room.presence({z:'provning',ri:PV.inst,n:hero.name,c:hero.cls,r:hero.race,l:hero.lvl,
  x:Math.round(p.x),y:Math.round(p.y),f:p.dir,hp:1,sw:Math.round(p.wk),lk:LKF,
  gn:hero.guild?hero.guild.n:'',gid:hero.guild?hero.guild.id:'',ar:hero.ar,u:uid||'',
  pv:{i:PV.inst,lv:PV.level.id,x:Math.round(p.x),y:Math.round(p.y),dir:p.dir,
   wk:Math.round(p.wk*10)/10,air:p.ground?0:1,dead:p.dead>0?1:0,
   done:PV.done?1:0,fin:PV.done&&PV.reward?PV.reward.t:0,t:Math.round(PV.t*10)/10,cp:PV.cp,
   dash:p.dashT>0?1:0,blk:p.block?1:0}}).catch(()=>{})}catch(e){}}
function pvSyncPeers(dt){const ids=pvPartyIds(),seen={};
 if(typeof peers!=='undefined')for(const q of peers.values()){
  const d=q&&q._pres&&q._pres.pv;if(!d||d.i!==PV.inst||d.lv!==PV.level.id)continue;
  if(ids.length>1&&!ids.includes(q.id))continue; /* bara partyt, även om id krockar */
  seen[q.id]=1;let r=PV.peers[q.id];
  const tx=Number.isFinite(q.tx)?q.tx:d.x,ty=Number.isFinite(q.ty)?q.ty:d.y;
  if(!r)r=PV.peers[q.id]={x:tx,y:ty,n:q.n,c:q.c,r:q.r,lk:q.lk,_pvFig:1};
  r.tx=tx;r.ty=ty;r.dir=d.dir<0?-1:1;r.wk=d.wk||0;r.air=!!d.air;r.dead=!!d.dead;
  r.done=!!d.done;r.fin=d.fin||0;r.t=d.t||0;r.cp=d.cp||0;r.dash=!!d.dash;r.blk=!!d.blk;r.n=q.n;r.c=q.c;r.r=q.r;r.lk=q.lk;
  const k=Math.min(1,dt*10);r.x+=(tx-r.x)*k;r.y+=(ty-r.y)*k}
 for(const id in PV.peers)if(!seen[id])delete PV.peers[id]}
function pvWriteLB(){pvLbCache=null;try{if(typeof db!=='undefined'&&db&&typeof uid!=='undefined'&&uid&&hero){
 const d=pvData();db.doc('provning/'+uid+'_'+hero.id).set({n:hero.name,lv:hero.lvl,best:d.best,runs:d.runs,t:Date.now()})}}catch(e){}}
/* Delad leaderboard-hämtning: banans 🏆-panel och TOPPLISTA-panelens
   Prövning-kategori (11-start) läser samma provning/-docs, cachat 20 s. */
let pvLbCache=null,pvLbCacheT=0,pvLbPromise=null;
async function pvFetchLB(){
 if(pvLbCache&&performance.now()-pvLbCacheT<20000)return pvLbCache;
 if(pvLbPromise)return pvLbPromise;
 pvLbPromise=(async()=>{
  if(typeof db==='undefined'||!db)throw 0;
  const s=await db.collection('provning').limit(400).get();
  pvLbCache=s.docs.map(doc=>({id:doc.id,d:doc.data()||{}}));
  pvLbCacheT=performance.now();return pvLbCache;
 })().finally(()=>{pvLbPromise=null});
 return pvLbPromise}
PV.fetchLB=pvFetchLB;
function pvLbFor(lv,docs){
 const rows=[];
 for(const doc of docs||[]){const d=doc.d||{},b=d.best&&d.best[lv];
  if(typeof b==='number'&&b>0)rows.push({id:doc.id,n:String(d.n||'Vandrare').slice(0,16),t:b})}
 const meId=(typeof uid!=='undefined'&&uid&&typeof hero!=='undefined'&&hero)?uid+'_'+hero.id:'';
 /* egen tid räknas även om docen inte hunnit skrivas/läsas */
 try{const own=hero&&hero.pv&&hero.pv.best&&hero.pv.best[lv];
  if(meId&&typeof own==='number'&&own>0&&!rows.some(r=>r.id===meId))
   rows.push({id:meId,n:String(hero.name||'Du').slice(0,16),t:own})}catch(e){}
 rows.sort((a,b)=>a.t-b.t);
 const i=meId?rows.findIndex(r=>r.id===meId):-1;
 return{rows:rows.slice(0,10),rank:i>=0?i+1:0,total:rows.length,
  me:i>=0?rows[i]:null,lv}}
PV.lbFor=pvLbFor;
async function pvLoadLB(){const lv=PV.level?PV.level.id:'skog';
 try{PV.lb=pvLbFor(lv,await pvFetchLB())}
 catch(e){PV.lb={rows:[],rank:0,total:0,me:null,lv,err:1}}
 pvLbRender()}
PV.loadLB=pvLoadLB;
function pvLbRender(){const e=ui&&ui.querySelector('#pvLb');if(!e||e.hidden)return;
 const lb=PV.lb,esc=s=>String(s).replace(/[<>&"]/g,'');
 if(!lb){e.innerHTML='<b>🏆 Topplista</b><br>Laddar…';return}
 let h='<b>🏆 Topplista · Bana '+(PV.levelIdx+1)+'/10 '+esc(PV.level?PV.level.n:'')+'</b><br>';
 if(lb.err)h+='Kunde inte läsa topplistan just nu.';
 else if(!lb.rows.length)h+='Ingen har klarat banan än — bli först!';
 else h+=lb.rows.map((r,i)=>'<div'+(lb.me&&r.id===lb.me.id?' style="color:#ffe98a;font-weight:800"':'')+'>'
   +(i+1)+'. '+esc(r.n)+' · '+r.t.toFixed(1)+' s</div>').join('');
 if(lb.rank>10&&lb.me)h+='<div style="border-top:1px solid #7dffc866;margin-top:6px;padding-top:6px;color:#ffe98a;font-weight:800">'
  +lb.rank+'. '+esc(lb.me.n)+' (du) · '+lb.me.t.toFixed(1)+' s</div>';
 else if(lb.rank>0&&lb.rank<=10)h+='<div style="margin-top:6px">Din rank: '+lb.rank+' av '+lb.total+'</div>';
 else if(!lb.err)h+='<div style="margin-top:6px">Du har ingen tid än — klara banan!</div>';
 e.innerHTML=h}

/* ---------- fysik ---------- */
const GRAV=1500,MAXV=275;
function platPos(pl,t){if(pl.mv){const s=Math.sin(t*6.283/pl.mv.per+pl.mv.ph);
  return{x:pl.ox+pl.mv.dx*s,y:pl.oy+pl.mv.dy*s}}return{x:pl.x,y:pl.y+(pl.fallY||0)}}
function pvDie(why){const p=PV.p;if(p.inv>0||PV.done)return;
 if(p.block&&why!=='fall'){p.inv=1;p.vx=-p.dir*260;p.vy=-260;PV.shake=.25;
  pvSnd('pvblock');pvSay('Blockerat!');return}
 PV.deaths++;p.dead=.6;p.vx=p.vy=0;PV.shake=.35;pvSnd('hurt')}
function pvSay(s){PV.msg=s;PV.msgT=2.2}
function pvRespawn(){const p=PV.p,L=PV.level;
 const cx=PV.cp>0?L.cps[PV.cp-1]:L.spawn.x;
 p.x=cx;p.y=300;
 let gy=1e9; /* landa aldrig på rörlig/fallande plattform om fast mark finns under */
 for(const pass of[0,1]){for(const pl of L.plats){if(pl.gone)continue;
   if(pass===0&&(pl.mv||pl.kind==='fall'))continue;
   const px=pl.cx!=null?pl.cx:pl.x,py=pl.cy!=null?pl.cy:pl.y;
   if(cx+14>px&&cx+14<px+pl.w&&py<gy)gy=py}
  if(gy<1e9)break}
 if(gy<1e9)p.y=gy-p.h-6;
 p.vx=p.vy=0;p.jumps=0;p.inv=1;p.dead=0;
 for(const pl of L.plats)if(pl.kind==='fall'){pl.fall=0;pl.fallY=0;pl.gone=0}
 PV.cam.x=Math.max(0,cx-300)}
const pvPortrait=()=>innerHeight>innerWidth;
function pvStep(dt){const L=PV.level,p=PV.p;if(!L||!p)return;
 pvSendPresence();pvSyncPeers(dt);
 /* stående läge öppnar portrait-chatten som vanligt (exempt i pv-on-CSS).
    Solo pausas banan under chatten; i multiplayer pausas ingenting —
    banan/tiden fortsätter för alla (Robin 23:31). */
 if(pvPortrait()&&!(P.party&&P.party.mem&&P.party.mem.length>1))return;
 if(PV.done){PV.winT+=dt;pvParts(dt);return}
 PV.t+=dt;PV.msgT=Math.max(0,PV.msgT-dt);PV.shake=Math.max(0,PV.shake-dt);
 // ghost-inspelning (personligt rekord, förberett för ghost racing)
 PV.ghostT+=dt;if(PV.ghostT>.12){PV.ghostT=0;PV.ghostRec.push([Math.round(p.x),Math.round(p.y),p.dashT>0?1:0,p.block?1:0])}
 if(p.dead>0){p.dead-=dt;if(p.dead<=0)pvRespawn();return}
 const pad=padInput();
 const joyX=PV.joy?PV.joy.x:0;
 const dir=(joyX>.12?1:joyX<-.12?-1:0)||((PV.keys.right?1:0)-(PV.keys.left?1:0))||pad.dir;
 const jumpHeld=!!(PV.keys.jump||PV.touch.jump||pad.jump);
 p.block=!!(PV.keys.block||PV.touch.block||pad.block)&&p.dashT<=0; /* fyrkant/F/🛡: block även i luften */
 if(p.block&&!p.blockPrev)pvSnd('pvblockup');p.blockPrev=p.block;
 if(dir&&!p.block)p.dir=dir;
 // rörliga plattformar: bär spelaren
 for(const pl of L.plats){const pos=platPos(pl,PV.t);
  if(pl.mv){const dx=pos.x-pl.px,dy=pos.y-pl.py;
   if(p.stand===pl){p.x+=dx;p.y+=dy}pl.px=pos.x;pl.py=pos.y}
  pl.cx=pos.x;pl.cy=pos.y}
 // acceleration/inbromsning
 const target=(p.block&&p.ground)?0:(Math.abs(joyX)>.12?joyX*MAXV:Math.abs(pad.ax||0)>.2?pad.ax*MAXV:dir*MAXV),rate=p.ground?(dir?2600:3000):1700;
 p.vx+=clamp(target-p.vx,-rate*dt,rate*dt);
 // dash/roll
 p.dashCd=Math.max(0,p.dashCd-dt);p.dashBuf=Math.max(0,(p.dashBuf||0)-dt);
 if((PV.keys.dash||PV.touch.dash||pad.dash||p.dashBuf>0)&&p.dashCd<=0&&p.dashT<=0){
  p.dashBuf=0;p.dashT=.18;p.dashCd=.8;p.vx=p.dir*540;pvSnd('pvdash')}
 if(p.dashT>0){p.dashT-=dt;p.vy=Math.min(p.vy,60)}
 // hopp: coyote + buffer + dubbelhopp + variabel höjd
 p.coyote=p.ground?.1:Math.max(0,p.coyote-dt);p.buf=Math.max(0,p.buf-dt);
 if(p.buf>0&&(p.ground||p.coyote>0)){p.vy=-625;p.jumps=1;p.ground=false;p.coyote=0;p.buf=0;
  pvSnd('pvjump');pvDust(p.x+14,p.y+p.h,6)}
 else if(p.buf>0&&p.jumps===1){p.vy=-565;p.jumps=2;p.buf=0;
  pvSnd('pvdjump');pvRing(p.x+14,p.y+p.h)}
 if(p.jumpHeldPrev&&!jumpHeld&&p.vy<-240&&!p.touchJump)p.vy=-240;
 if(p.vy>=-240)p.touchJump=false;p.jumpHeldPrev=jumpHeld
 p.vy=Math.min(900,p.vy+GRAV*dt*(p.dashT>0?.25:1));
 p.inv=Math.max(0,p.inv-dt);p.landT=Math.max(0,p.landT-dt);
 const wasGround=p.ground,fallV=p.vy;
 // X-axel
 p.x+=p.vx*dt;p.x=clamp(p.x,0,L.len);
 for(const pl of L.plats){if(pl.gone)continue;
  if(p.x<pl.cx+pl.w&&p.x+p.w>pl.cx&&p.y<pl.cy+pl.h&&p.y+p.h>pl.cy){
   if(pl.h<=24)continue; // tunna plattformar är envägs uppifrån
   if(p.vx>0)p.x=pl.cx-p.w;else if(p.vx<0)p.x=pl.cx+pl.w;p.vx=0}}
 // Y-axel
 const prevB=p.y+p.h;p.y+=p.vy*dt;p.ground=false;const stand0=p.stand;p.stand=null;
 for(const pl of L.plats){if(pl.gone)continue;
  if(p.x+p.w>pl.cx+2&&p.x<pl.cx+pl.w-2){
   if(p.vy>=0&&prevB<=pl.cy+14&&p.y+p.h>=pl.cy){
    p.y=pl.cy-p.h;if(!wasGround&&fallV>260)pvSnd('pvland',clamp(fallV/900,.35,1));
    if(!wasGround&&fallV>420){p.landT=.18;pvDust(p.x+14,pl.cy,8)}
    p.vy=0;p.ground=true;p.jumps=0;p.stand=pl;
    if(pl.kind==='fall'&&!pl.fall)pl.fall=.001;
   }else if(p.vy<0&&pl.h>24&&p.y<pl.cy+pl.h&&p.y+p.h>pl.cy+pl.h-14&&prevB-p.h>=pl.cy+pl.h-14){
    p.y=pl.cy+pl.h;p.vy=0}}}
 // fallande plattformar
 for(const pl of L.plats)if(pl.kind==='fall'&&pl.fall){
  pl.fall+=dt;if(pl.fall>.55){pl.fallY=(pl.fallY||0)+dt*420;if(pl.fall>1.4)pl.gone=1}}
 if(p.ground)p.wk+=Math.abs(p.vx)*dt*.055;
 // checkpoints
 L.cps.forEach((cx,i)=>{if(p.x>=cx&&PV.cp<i+1){PV.cp=i+1;pvSay('Checkpoint '+(i+1)+' / 3');
  pvSnd('pvcp')}});
 // hemliga kistor (en gång per hjälte)
 const d=pvData();
 for(const c of L.chests){if(!d.chests.includes(c.id)&&Math.abs(p.x+14-c.x)<42&&Math.abs(p.y+26-c.y)<60){
  d.chests.push(c.id);hero.gold+=75;dirty=1;pvSay('Hemlig kista! +75 guld');try{snd('coin')}catch(e){}try{save()}catch(e){}}}
 // faror
 if(p.y>760)pvDie('fall');
 for(const s of L.spikes)if(p.x+p.w>s.x+6&&p.x<s.x+s.w-6&&p.y+p.h>s.y-16&&p.y+p.h<s.y+30)pvDie('spik');
 for(const a of L.axes){const ang=Math.sin(PV.t*6.283/a.per)*.95;
  const ax=a.x+Math.sin(ang)*a.len,ay=a.y+Math.cos(ang)*a.len;
  if(Math.hypot(p.x+14-ax,p.y+26-ay)<46)pvDie('yxa')}
 for(const r of L.rocks){const ph=(PV.t+r.x)%r.per,ry=ph<.7?r.y:r.y+(ph-.7)*620;
  r.cy=ry;if(ph>=.7&&ry<560&&Math.abs(p.x+14-r.x)<30&&Math.abs(p.y+20-ry)<42)pvDie('sten')}
 for(const m of L.mobs){if(m.dead)continue;
  m.x+=m.sp*(m.dir||1)*dt;if(m.x<m.a){m.x=m.a;m.dir=1}if(m.x>m.b){m.x=m.b;m.dir=-1}
  if(Math.abs(p.x+14-m.x)<34&&p.y+p.h>m.y-44&&p.y<m.y){
   if(p.vy>180&&p.y+p.h<m.y-18){m.dead=1;p.vy=-520;p.jumps=1;pvSay('Trampad!');pvSnd('pvstomp')}
   else pvDie('monster')}}
 // mål
 if(p.x>=L.goal&&!PV.done)pvFinish();
 // kamera (v595): utzoomad (view .82) + mer framför/ovanför så nästa
 // plattform syns i hoppet; följer snabbare vertikalt vid fall/stigning
 const vw=W/PV.view,vh=H/PV.view;
 const tx=clamp(p.x-vw*.38+p.dir*90+p.vx*.32,0,Math.max(0,L.len-vw*.92));
 PV.cam.x+=(tx-PV.cam.x)*Math.min(1,dt*4.5);
 PV.cam.y+=(clamp(p.y-vh*.58,-300,260)-PV.cam.y)*Math.min(1,dt*(Math.abs(p.vy)>300?6:3.5));
 pvParts(dt);
 const hud=ui&&ui.querySelector('#pvHud');
 if(hud){const best=d.best[L.id];
  let h='📜 '+(PV.levelIdx+1)+'/10 '+L.n+' · ⏱ '+PV.t.toFixed(1)+' s · 💀 '+PV.deaths+
   (best?' · Rekord '+best.toFixed(1)+' s':'')+' · Checkpoint '+PV.cp+'/3';
  const prs=Object.values(PV.peers);
  if(prs.length){const esc=s=>String(s).replace(/[<>&"]/g,'');
   const all=[{n:hero.name,x:p.x,done:PV.done,me:1}].concat(prs).sort((a,b)=>(b.done-a.done)||(b.x-a.x));
   h+='<br>'+all.map((r,i)=>(i+1)+'. '+esc(r.n)+(r.me?' (du)':'')+' '+(r.done?'🏁':Math.round(clamp(r.x/L.goal,0,1)*100)+'%')).join(' · ')}
  hud.innerHTML=h}}
function pvFinish(){PV.done=true;PV.winT=0;const L=PV.level,d=pvData();
 const t=Math.round(PV.t*10)/10;d.runs++;d.deaths+=PV.deaths;
 if(!d.first)d.first=Date.now();
 d.cleared[L.id]=1;
 const wasUnlocked=d.unlocked;
 if(PV.levelIdx<10)d.unlocked=Math.max(d.unlocked,Math.min(9,PV.levelIdx+1));
 const isBest=!d.best[L.id]||t<d.best[L.id];
 if(isBest){d.best[L.id]=t;d.ghost=d.ghost||{};d.ghost[L.id]=PV.ghostRec.slice(0,900)}
 // Belöning: liten och dagstakad (en gång/dag) — kan inte dupliceras
 // genom omladdning eftersom flaggan sparas i hero innan utbetalning.
 let rew=null;const today=new Date().toISOString().slice(0,10);
 if(d.rd!==today){d.rd=today;const gold=120+hero.lvl*2,xp=40+hero.lvl*2;
  hero.gold+=gold;try{gainXp(xp)}catch(e){}
  rew={gold,xp};dirty=1}
 if(!hero.unl.includes('ti:valvmastare')){hero.unl.push('ti:valvmastare');
  rew=rew||{};rew.title='Valvmästaren';dirty=1}
 PV.place=1+Object.values(PV.peers).filter(r=>r.done).length;
 PV.reward={t,isBest,rew,place:PV.place,party:1+Object.keys(PV.peers).length,
  idx:PV.levelIdx,next:PV.levelIdx<9?PV.levelIdx+1:-1,
  unlockedNew:d.unlocked>wasUnlocked,outro:L.outro||[]};
 pvSnd('pvgoal');try{save()}catch(e){}
 pvWriteLB();setTimeout(pvLoadLB,600)}
function pvDust(x,y,n){const q=typeof GQ==='function'?GQ():1;if(q<1)return;
 for(let i=0;i<n;i++)PV.parts.push({x,y,vx:(Math.random()-.5)*90,vy:-Math.random()*60,t:.5,c:'rgba(220,240,200,'})}
function pvRing(x,y){for(let i=0;i<10;i++){const a=i/10*6.28;
 PV.parts.push({x,y,vx:Math.cos(a)*90,vy:Math.sin(a)*30,t:.4,c:'rgba(160,255,220,'})}}
function pvParts(dt){for(const q of PV.parts){q.x+=q.vx*dt;q.y+=q.vy*dt;q.t-=dt}
 PV.parts=PV.parts.filter(q=>q.t>0).slice(-160)}

/* ---------- rendering ---------- */
function pvDraw(now){const L=PV.level,p=PV.p,tm=now/1000;
 const vw=W/PV.view,vh=H/PV.view;g.save();g.setTransform(DPR*ZOOM*PV.view,0,0,DPR*ZOOM*PV.view,0,0);
 const shx=PV.shake?(Math.random()-.5)*10*PV.shake:0,shy=PV.shake?(Math.random()-.5)*8*PV.shake:0;
 // himmel + solstrimmor
 const THM=L.theme||TH.skog;
 const sky=g.createLinearGradient(0,0,0,vh);sky.addColorStop(0,THM.sky[0]);
 sky.addColorStop(.55,THM.sky[1]);sky.addColorStop(1,THM.sky[2]);
 g.fillStyle=sky;g.fillRect(0,0,vw,vh);
 if(THM.stars){g.fillStyle='rgba(255,255,255,.8)';
  for(let i=0;i<70;i++){const sx=(i*137-PV.cam.x*.04)%(vw+20),sy=(i*53)%Math.max(80,vh*.55);
   g.globalAlpha=.35+.55*Math.abs(Math.sin(tm*1.4+i));g.fillRect(sx<0?sx+vw+20:sx,sy,2,2)}g.globalAlpha=1}
 g.fillStyle=THM.sun;g.globalAlpha=.92;g.beginPath();g.arc(vw*.78,86,34,0,7);g.fill();g.globalAlpha=1;
 if(THM.lava){const lg=g.createLinearGradient(0,vh-120,0,vh);
  lg.addColorStop(0,'rgba(255,90,30,0)');lg.addColorStop(1,'rgba(255,90,30,.4)');
  g.fillStyle=lg;g.fillRect(0,vh-120,vw,120)}
 g.save();g.globalAlpha=.10;g.fillStyle='#fff3b0';
 for(let i=0;i<5;i++){const x=((i*260-PV.cam.x*.05)%(vw+300)+vw+300)%(vw+300)-150;
  g.beginPath();g.moveTo(x,0);g.lineTo(x+70,0);g.lineTo(x+230,vh);g.lineTo(x+90,vh);g.fill()}
 g.restore();
 // parallax: berg/ruiner, träd i tre lager
 pvLayer(.12,THM.layer[0],190,1.6,tm);pvLayer(.28,THM.layer[1],250,1.15,tm);pvLayer(.5,THM.layer[2],320,.8,tm);
 // vattenfall
 for(const fx of L.falls){const x=fx-PV.cam.x;if(x<-120||x>vw+120)continue;
  const grd=g.createLinearGradient(x,120,x,470);grd.addColorStop(0,'rgba(180,230,255,.0)');
  grd.addColorStop(.3,'rgba(180,230,255,.55)');grd.addColorStop(1,'rgba(220,250,255,.75)');
  g.fillStyle=grd;g.fillRect(x-16,120,32,350);
  g.fillStyle='rgba(255,255,255,.5)';
  for(let i=0;i<6;i++){const yy=140+((tm*260+i*57)%320);g.fillRect(x-12+(i%3)*9,yy,3,26)}
  g.beginPath();g.ellipse(x,478,52,10,0,0,7);g.fillStyle='rgba(200,240,255,.35)';g.fill()}
 g.save();g.translate(-PV.cam.x+shx,-PV.cam.y+shy);
 // plattformar: mossa/sten/trä/ruin, rundade former — inga nakna fyrkanter
 for(const pl of L.plats){if(pl.gone)continue;const x=pl.cx,y=pl.cy;
  if(x+pl.w<PV.cam.x-60||x>PV.cam.x+vw+60)continue;
  const shake=pl.kind==='fall'&&pl.fall&&pl.fall<.55?Math.sin(tm*70)*1.6:0;
  g.save();g.translate(shake,0);
  const body=pl.kind==='tra'?'#6a4a2c':pl.kind==='fall'?'#7a6a4a':THM.body;
  g.fillStyle=body;pvRound(x,y,pl.w,pl.h,10);g.fill();
  g.fillStyle='rgba(0,0,0,.22)';pvRound(x,y+pl.h*.55,pl.w,pl.h*.45,10);g.fill();
  if(pl.h<=24){g.fillStyle='rgba(0,0,0,.35)';pvRound(x+3,y+pl.h+3,pl.w,9,5);g.fill()} /* skugga: plattformen lyfter från bakgrunden */
  g.fillStyle=THM.top;pvRound(x-2,y-4,pl.w+4,13,7);g.fill();
  g.fillStyle=THM.top2;pvRound(x-2,y-7,pl.w+4,8,4);g.fill();
  g.strokeStyle='rgba(230,255,200,.75)';g.lineWidth=2;g.beginPath();g.moveTo(x,y-6);g.lineTo(x+pl.w,y-6);g.stroke();
  g.strokeStyle=THM.accent;g.lineWidth=1.6;
  for(let gx=x+6;gx<x+pl.w-4;gx+=15){const sw=Math.sin(tm*2.2+gx*.05)*2.4;
   g.beginPath();g.moveTo(gx,y-4);g.quadraticCurveTo(gx+sw,y-11,gx+sw*1.6,y-15-(gx%5));g.stroke()}
  if(pl.kind==='ruin'){g.strokeStyle='rgba(30,34,28,.55)';g.lineWidth=2;
   for(let gx=x+18;gx<x+pl.w-8;gx+=34){g.beginPath();g.moveTo(gx,y+8);g.lineTo(gx,y+pl.h-4);g.stroke()}}
  if(pl.kind==='tra'){g.strokeStyle='rgba(40,24,10,.6)';
   g.beginPath();g.moveTo(x+4,y+pl.h/2);g.lineTo(x+pl.w-4,y+pl.h/2);g.stroke()}
  // rötter under markplattformar
  if(pl.h>40){g.strokeStyle='rgba(52,38,24,.8)';g.lineWidth=4;
   for(let gx=x+26;gx<x+pl.w-10;gx+=74){g.beginPath();g.moveTo(gx,y+16);
    g.quadraticCurveTo(gx-12,y+44,gx-20,y+78);g.stroke()}}
  g.restore()}
 // spikar
 for(const s of L.spikes){g.fillStyle='#cfd6d2';
  for(let x=s.x;x<s.x+s.w;x+=14){g.beginPath();g.moveTo(x,s.y);g.lineTo(x+7,s.y-26);
   g.lineTo(x+14,s.y);g.fill()}g.fillStyle='#8a4a3a';g.fillRect(s.x,s.y-3,s.w,4)}
 // pendelyxor
 for(const a of L.axes){const ang=Math.sin(PV.t*6.283/a.per)*.95;
  const ax=a.x+Math.sin(ang)*a.len,ay=a.y+Math.cos(ang)*a.len;
  g.strokeStyle='#3a2c1c';g.lineWidth=5;g.beginPath();g.moveTo(a.x,a.y-90);g.lineTo(ax,ay);g.stroke();
  g.save();g.translate(ax,ay);g.rotate(ang);
  g.fillStyle='#c9d4dc';g.beginPath();g.moveTo(0,-34);g.quadraticCurveTo(38,-16,34,22);
  g.quadraticCurveTo(14,34,0,30);g.quadraticCurveTo(-14,34,-34,22);
  g.quadraticCurveTo(-38,-16,0,-34);g.fill();
  g.fillStyle='#7a4a2c';g.fillRect(-4,-40,8,74);g.restore()}
 // fallande stenar + varningsskugga
 for(const r of L.rocks){const ph=(PV.t+r.x)%r.per;
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(r.x,466,26,6,0,0,7);g.fill();
  if(ph>=.7&&(r.cy||0)<560){g.fillStyle='#6d6a62';g.beginPath();
   g.arc(r.x,r.cy,21,0,7);g.fill();g.fillStyle='#8b877c';g.beginPath();
   g.arc(r.x-6,(r.cy||0)-6,9,0,7);g.fill()}}
 // checkpoints
 L.cps.forEach((cx,i)=>{const on=PV.cp>i;
  g.fillStyle='#5a4630';g.fillRect(cx-3,392,6,78);
  g.fillStyle=on?'#7dff8a':'#d9b052';g.beginPath();g.moveTo(cx+3,394);
  g.lineTo(cx+40,406+Math.sin(tm*4+i)*3);g.lineTo(cx+3,420);g.fill();
  if(on){g.fillStyle='rgba(140,255,170,.25)';g.beginPath();g.arc(cx,430,44,0,7);g.fill()}});
 // hemliga kistor
 const d=pvData();
 for(const c of L.chests){if(d.chests.includes(c.id))continue;pvChest(c.x,c.y,0,tm)}
 // monster (patrullerande skogsvarelser)
 for(const m of L.mobs){if(m.dead)continue;const bob=Math.abs(Math.sin(tm*7+m.x*.02))*3;
  g.save();g.translate(m.x,m.y-bob);g.scale(m.dir||1,1);
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(0,bob,24,5,0,0,7);g.fill();
  g.fillStyle=THM.mob;g.beginPath();g.ellipse(0,-24,25,21,0,0,7);g.fill();
  g.fillStyle=THM.top;g.beginPath();g.ellipse(4,-32,17,14,0,0,7);g.fill();
  g.fillStyle='#d8e8b0';for(let i=-1;i<2;i++){g.beginPath();
   g.moveTo(i*11-4,-46);g.lineTo(i*11,-58);g.lineTo(i*11+4,-46);g.fill()}
  g.fillStyle='#fff';g.beginPath();g.arc(11,-34,5,0,7);g.fill();
  g.fillStyle='#1a2416';g.beginPath();g.arc(13,-34,2.4,0,7);g.fill();
  g.strokeStyle='#2c4d24';g.lineWidth=5;g.beginPath();
  g.moveTo(-10,-6);g.lineTo(-12,0);g.moveTo(12,-6);g.lineTo(14,0);g.stroke();
  g.restore()}
 // mål: stor skattkista + portalbåge
 pvChest(L.goal+30,430,PV.done?Math.min(1,PV.winT*1.4):0,tm,1.7);
 g.strokeStyle='rgba(255,220,130,.8)';g.lineWidth=4;
 g.beginPath();g.arc(L.goal+30,430,86,Math.PI,0);g.stroke();
 // partymedlemmar i samma instans (multiplayer)
 for(const id in PV.peers){const r=PV.peers[id];if(r.dead)continue;
  g.save();g.globalAlpha=.96;
  const lk=Object.assign({},r.lk);delete lk.mo;delete lk.fo;delete lk.st;delete lk.em;delete lk.cp;
  g.translate(r.x+14,r.y+52);g.scale(1.18,1.18);
  if(r.dash)g.rotate(r.dir*.5);
  g.translate(-(r.x+14),-(r.y+52));
  drawHero(r.x+14,r.y+52,r.c,r.r,lk,r.dir>0?0:Math.PI,r.air?r.wk+.9:r.wk,0,0,0,0,tm,r);
  g.restore();
  if(r.blk)pvBlockArc(r.x+14,r.y+26,r.dir);
  g.font='800 13px system-ui';g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.7)';
  const lbl=r.n+(r.done?' 🏁':'');g.strokeText(lbl,r.x+14,r.y-16);
  g.fillStyle='#b8ffd8';g.fillText(lbl,r.x+14,r.y-16);g.textAlign='left'}
 // landningsskugga: visar var spelaren landar
 if(p&&!p.ground&&p.dead<=0){let gy=1e9;for(const pl of L.plats){if(pl.gone)continue;
   if(p.x+14>pl.cx&&p.x+14<pl.cx+pl.w&&pl.cy>=p.y+p.h-4&&pl.cy<gy)gy=pl.cy}
  if(gy<1e9){g.fillStyle='rgba(0,0,0,.38)';g.beginPath();
   g.ellipse(p.x+14,gy+3,20,5,0,0,7);g.fill();
   g.strokeStyle='rgba(255,255,200,.55)';g.lineWidth=1.6;g.beginPath();
   g.ellipse(p.x+14,gy+3,20,5,0,0,7);g.stroke()}}
 // ghost (personligt rekord)
 if(PV.ghost&&PV.ghost.length){const gi=Math.min(PV.ghost.length-1,Math.floor(PV.t/.12));
  const gp=PV.ghost[gi];if(gp){g.save();g.globalAlpha=.32;
   g.translate(gp[0]+14,gp[1]+52);g.scale(1.18,1.18);g.translate(-(gp[0]+14),-(gp[1]+52));
   const gn=PV.ghost[gi+1]||gp,gdir=gn[0]<gp[0]?-1:1;
   if(gp[2]){g.translate(gp[0]+14,gp[1]+52);g.rotate(gdir*.5);g.translate(-(gp[0]+14),-(gp[1]+52))}
   pvHero(gp[0]+14,gp[1]+52,gdir,gn[0]!==gp[0]?PV.t*14:0,tm,true);
   if(gp[3])pvBlockArc(gp[0]+14,gp[1]+26,gdir);
   g.restore()}}
 // spelaren: befintlig renderare, utrustning/transmog/frisyr/skägg
 if(p.dead<=0||PV.done){const squash=p.landT>0?.86:1;
  g.save();g.translate(p.x+14,p.y+p.h);g.scale(1.18,1.18*squash);
  if(p.dashT>0)g.rotate(p.dir*.5);
  else if(!p.ground)g.rotate(clamp(p.vy,-600,900)*.00016*p.dir);
  g.translate(-(p.x+14),-(p.y+p.h));
  if(p.inv>0&&Math.floor(tm*14)%2)g.globalAlpha=.45;
  pvHero(p.x+14,p.y+p.h,p.dir,p.wk,tm,false);
  g.restore();
  if(p.block)pvBlockArc(p.x+14,p.y+26,p.dir)}
 // partiklar + eldflugor
 for(const q of PV.parts){g.fillStyle=q.c+Math.max(0,q.t)+')';
  g.beginPath();g.arc(q.x,q.y,3,0,7);g.fill()}
 g.restore();
 const q=typeof GQ==='function'?GQ():1,n=q>=2?34:q>=1?20:8;
 for(let i=0;i<n;i++){const x=(i*173-PV.cam.x*.7+Math.sin(tm*.8+i)*22)%(vw+40);
  const y=90+(i*83)%Math.max(120,vh-180)+Math.cos(tm+i)*9;
  g.fillStyle='rgba('+THM.part+','+(.35+.35*Math.sin(tm*2.4+i))+')';
  g.beginPath();g.arc(x<0?x+vw+40:x,y,2,0,7);g.fill()}
 // meddelande
 if(PV.msgT>0){g.font='800 22px Cinzel,serif';g.textAlign='center';
  g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.65)';
  g.strokeText(PV.msg,vw/2,92);g.fillStyle='#eaffd8';g.fillText(PV.msg,vw/2,92);g.textAlign='left'}
 if(!PV.done&&PV.t<7&&L.intro)pvStoryCard(vw,vh,L.intro,PV.t);
 if(PV.done)pvWinPanel(vw,vh,tm);
 g.restore()}
function pvBlockArc(cx,cy,dir){const a0=dir>0?-.95:Math.PI-.95,a1=dir>0?.95:Math.PI+.95;
 g.fillStyle='rgba(120,200,255,.20)';g.beginPath();g.moveTo(cx,cy);
 g.arc(cx,cy,42,a0,a1);g.closePath();g.fill();
 g.strokeStyle='rgba(170,225,255,.95)';g.lineWidth=3.5;
 g.beginPath();g.arc(cx,cy,42,a0,a1);g.stroke();
 g.font='800 15px system-ui';g.textAlign='center';g.fillText('🛡',cx+dir*40,cy+4);g.textAlign='left'}
const pvGhostRef={_pvFig:1}; /* ghosten ritas med nya spelarfiguren (Robin 2026-12-15) */
function pvHero(x,feetY,dir,wk,tm,ghost){
 const lk=Object.assign({},LK,{ap:hero.app});delete lk.mo;delete lk.fo;
 delete lk.st;delete lk.em;delete lk.cp;delete lk.rl;delete lk.sk;delete lk.sw;
 const p=PV.p,air=p&&!p.ground&&!ghost;if(!ghost){P._backAt=tm-10;P._backBlend=1;P._backTick=tm}
 // springanimation via wk; i luften fryst benställning + lutning i pvDraw
 drawHero(x,feetY,hero.cls,hero.race,lk,dir>0?0:Math.PI,air?wk+.9:wk,0,0,0,0,tm,ghost?pvGhostRef:P)}
function pvRound(x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();
 g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);
 g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function pvLayer(f,col,baseY,sc,tm){const vw=W,vh=H;g.fillStyle=col;
 const shape=(PV.level&&PV.level.theme&&PV.level.theme.shape)||'tree';
 const gap=170*sc,off=(PV.cam.x*f)%gap;
 for(let x=-gap-off;x<vw+gap;x+=gap){const i=Math.round((x+PV.cam.x*f)/gap);
  const h=(150+((i*37)%70))*sc,y=vh*.28+baseY*.55,cx=x+gap/2;
  if(shape==='city'){ /* Kronstad: torn och tak */
   const bw=gap*.62,bh=h*1.15;
   g.fillRect(cx-bw/2,y-bh,bw,vh-y+bh);
   g.beginPath();g.moveTo(cx-bw/2-8,y-bh);g.lineTo(cx,y-bh-44*sc);g.lineTo(cx+bw/2+8,y-bh);g.fill();
   g.fillRect(cx-7*sc,y-bh-92*sc,14*sc,54*sc);
   g.beginPath();g.moveTo(cx-13*sc,y-bh-90*sc);g.lineTo(cx,y-bh-126*sc);g.lineTo(cx+13*sc,y-bh-90*sc);g.fill();
  }else if(shape==='cave'){ /* djup/sal: stalaktiter + pelare */
   g.beginPath();g.moveTo(cx-gap/2,0);g.lineTo(cx-gap/2+26*sc,h*.9);g.lineTo(cx-gap/2+52*sc,0);g.fill();
   g.beginPath();g.moveTo(cx+gap/2-52*sc,0);g.lineTo(cx+gap/2-24*sc,h*1.1);g.lineTo(cx+gap/2,0);g.fill();
   g.fillRect(cx-13*sc,y-h*.2,26*sc,vh-y+h*.2);
   g.beginPath();g.ellipse(cx,y-h*.22,44*sc,26*sc,0,0,7);g.fill();
  }else if(shape==='peak'){ /* eld/is/demon/drake: toppar */
   g.beginPath();g.moveTo(cx-gap*.62,vh);g.lineTo(cx,y-h*1.25);g.lineTo(cx+gap*.62,vh);g.fill();
   g.beginPath();g.moveTo(cx-20*sc,y-h*1.25+34*sc);g.lineTo(cx,y-h*1.25);
   g.lineTo(cx+20*sc,y-h*1.25+34*sc);g.lineTo(cx+7*sc,y-h*1.25+24*sc);
   g.lineTo(cx,y-h*1.25+38*sc);g.lineTo(cx-8*sc,y-h*1.25+23*sc);g.fill();
  }else{ /* skog/by/väg: träd */
   g.fillRect(cx-7*sc,y-h*.35,14*sc,vh-y+h*.35);
   g.beginPath();g.ellipse(cx,y-h*.42,58*sc,74*sc,0,0,7);g.fill();
   g.beginPath();g.ellipse(cx-38*sc,y-h*.3,38*sc,48*sc,0,0,7);g.fill();
   g.beginPath();g.ellipse(cx+38*sc,y-h*.3,38*sc,48*sc,0,0,7);g.fill()}}}
function pvChest(x,y,open,tm,s){s=s||1;g.save();g.translate(x,y);g.scale(s,s);
 if(open>0){const grd=g.createRadialGradient(0,-26,4,0,-26,90);
  grd.addColorStop(0,'rgba(255,230,150,'+(.85*open)+')');grd.addColorStop(1,'rgba(255,230,150,0)');
  g.fillStyle=grd;g.beginPath();g.arc(0,-26,90,0,7);g.fill();
  for(let i=0;i<14;i++){const a=i/14*6.28+tm*2,r=26+open*54;
   g.fillStyle='#ffe98a';g.beginPath();g.arc(Math.cos(a)*r,-30+Math.sin(a)*r*.55,2.6,0,7);g.fill()}}
 g.fillStyle='#7a4a22';pvRound(-30,-34,60,36,6);g.fill();
 g.fillStyle='#96602e';pvRound(-30,-34,60,12,6);g.fill();
 g.save();g.translate(-30,-34);g.rotate(-open*1.9);
 g.fillStyle='#8a5628';pvRound(0,-16,60,18,8);g.fill();
 g.fillStyle='#c9963c';g.fillRect(0,-16,60,5);g.restore();
 g.fillStyle='#f3c45d';g.fillRect(-5,-38,10,16);
 g.fillStyle='#fff0aa';g.beginPath();g.arc(0,-29,3.4,0,7);g.fill();
 g.restore()}
function pvStoryCard(vw,vh,lines,t){const a=t<.5?t*2:t>6?Math.max(0,7-t):1;
 g.save();g.globalAlpha=a*.96;const w=Math.min(620,vw-28),x=(vw-w)/2,y=100;
 g.fillStyle='rgba(8,14,20,.78)';pvRound(x,y,w,86,14);g.fill();
 g.strokeStyle='rgba(255,233,138,.75)';g.lineWidth=1.6;pvRound(x,y,w,86,14);g.stroke();
 g.textAlign='center';g.fillStyle='#ffe98a';g.font='800 17px Cinzel,serif';
 g.fillText(lines[0]||'',vw/2,y+34);
 g.fillStyle='#eafff2';g.font='600 15px system-ui';
 if(lines[1])g.fillText(lines[1],vw/2,y+60);
 g.restore();g.textAlign='left'}
function pvWinPanel(vw,vh,tm){const r=PV.reward||{};
 g.fillStyle='rgba(6,18,12,.66)';g.fillRect(0,0,vw,vh);
 const w=Math.min(560,vw-32),x=(vw-w)/2,y=vh/2-150;
 g.fillStyle='rgba(16,36,26,.94)';pvRound(x,y,w,300,18);g.fill();
 g.strokeStyle='#7dffc8';g.lineWidth=2;pvRound(x,y,w,300,18);g.stroke();
 g.textAlign='center';g.fillStyle='#ffe98a';g.font='800 30px Cinzel,serif';
 g.fillText('Bana '+((r.idx||0)+1)+'/10 avklarad!',vw/2,y+46);
 g.fillStyle='#eafff2';g.font='700 19px system-ui';
 g.fillText('Tid '+((r.t||0).toFixed(1))+' s'+(r.isBest?' · nytt rekord!':'')+' · Fall '+PV.deaths+
  (r.party>1?' · Placering '+r.place+' av '+r.party:''),vw/2,y+84);
 let ly=y+122;
 if(r.rew&&r.rew.gold){g.fillText('Skattkistan: +'+r.rew.gold+' guld · +'+r.rew.xp+' EXP',vw/2,ly);ly+=32}
 else{g.fillStyle='#b8d8c4';g.font='600 16px system-ui';
  g.fillText('Dagens belöning redan hämtad — kör för rekordet!',vw/2,ly);ly+=32}
 if(r.rew&&r.rew.title){g.fillStyle='#ffe98a';g.font='800 20px Cinzel,serif';
  g.fillText('Ny titel: '+r.rew.title,vw/2,ly);ly+=34}
 if(r.outro&&r.outro.length){g.fillStyle='#ffe9b8';g.font='italic 600 15px system-ui';
  r.outro.forEach((ln,i)=>g.fillText(ln,vw/2,ly+i*22));ly+=r.outro.length*22+8}
 g.fillStyle='#b8d8c4';g.font='600 16px system-ui';
 g.fillText(r.next>=0?('Nästa bana upplåst: tryck N · R spela om · Esc Kronstad')
  :'Alla 10 banor klara — du är Valvmästare! · R spela om · Esc Kronstad',vw/2,y+272);
 g.textAlign='left'}
addEventListener('keydown',e=>{if(!PV.on||!PV.done)return;
 if(e.code==='KeyR')pvEnter(PV.levelIdx);
 else if((e.code==='KeyN'||e.code==='Enter')&&PV.levelIdx<9)pvEnter(PV.levelIdx+1)});

/* ---------- koppla in i spel-loopen ---------- */
const _upd=update;update=function(dt,now){if(PV.on){pvStep(Math.min(dt,.033));return}
 return _upd.apply(this,arguments)};
const _dr=draw;draw=function(now){if(PV.on){pvDraw(now);return}
 return _dr.apply(this,arguments)};
PV.step=pvStep;PV.draw=pvDraw;PV.finish=pvFinish;
})();
