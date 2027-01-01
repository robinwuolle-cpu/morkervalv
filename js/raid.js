/* Mörkervalv · raid.js — raid-instanser, delade monsterhändelser, raidbossar/svårigheter
   Utbruten ur js/2-regler.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/2-regler.js; flytta inte script-taggen. */
/* Raid-instanser (Robin 2026-12-14): Ärkedemonens sal, Isdrottningens palats
   och Nidhöggs näste är egna sessioner med id, som dungeons. Id:t härleds ur
   party-id:t (delat av alla medlemmar) så hela partyt hamnar i samma instans
   oavsett vem som går in först; solo utan party får ett eget id per inträde.
   Presence bär ri, zonrummet blir rooms/z-<zon>_<id>, peers i annan instans
   får effektiv zon '<zon>#<id>' i onPeers och räknas då ingenstans som "här"
   (ritning, bossledare, heal, aggro). Boss/belöning/veckolås per instans via
   befintlig ledarval + lkTake. Ingen gruppskalning (Robins beslut 2026-12-10). */
const RAIDINST_Z=['raid','raid2','drake']; /* RAIDZ finns redan i 10-v11 */
const isRaidZ=z=>RAIDINST_Z.includes(z);
let raidInst=null; /* {z,id} medan man är i en raidinstans */
const raidInstId=z=>(typeof P!=='undefined'&&P.party&&P.party.id)
 ?z+'#'+hash('party:'+P.party.id).toString(36)
 :z+'#s'+hash('solo:'+(typeof myLab!=='undefined'?myLab:'me')+':'+Date.now()+':'+Math.random()).toString(36);
const riOk=ri=>!ri||!!((raidInst&&raidInst.id===ri)||(typeof bgInst!=='undefined'&&bgInst&&bgInst.id===ri)); /* händelse utan ri = äldre klient, släpps igenom; slagfältsmatch (slagfalt.js) räknas som raid-instans */
/* shared monster events */
const dmgBuf=new Map();
function shareDmg(m,d){if(!m.cid||!room)return;dmgBuf.set(m.cid,(dmgBuf.get(m.cid)||0)+d)}
function flushDmg(){if(!room||!dmgBuf.size||!Z)return;for(const [c,d] of dmgBuf)room.emit('mob',{z:Z.z,c,d:Math.round(d)}).catch(()=>{});dmgBuf.clear()}
const mobSeen=new Set();
function onMob(m){const d=m.data||{};if(m.sameTab||!Z||!hero||d.z!==Z.z||!riOk(d.ri))return;if(d._rs!=null){const k=m.peer+':'+d._rs;if(mobSeen.has(k))return;mobSeen.add(k);if(mobSeen.size>400){const a=[...mobSeen];mobSeen.clear();for(const x of a.slice(-200))mobSeen.add(x)}}const c=String(d.c||'').slice(0,40);if(!c)return;const mob=mobs.find(x=>x.cid===c);
 if(d.k){(Z.cs[c]=Z.cs[c]||{}).dead=Date.now()+respawnMs(c);const q=peers.get(m.peer);const pn=P.party&&q&&P.party.mem.some(x=>x.p===m.peer)&&Math.hypot(q.x-P.x,q.y-P.y)<1200;
  if(mob&&!mob.dead){mob.dead=1;fxAdd({k:'puff',x:mob.x,y:mob.y,c:MT[mob.t].col,t:.5,m:.5});if(mob.myDmg>0)reward(mob,1);else if(pn)gainXp(Math.round(mob.xp*.8))}
  else if(!mob&&pn)gainXp(Math.min(20000,num(d.x))*.8);return}
 const dd=Math.max(0,Math.min(1e6,num(d.d)));
 if(mob&&!mob.dead){mob.hp=Math.max(1,mob.hp-dd);mob.hit=.08}
 else{const s=Z.cs[c]=Z.cs[c]||{};s.hp=(s.hp!=null&&Date.now()-s.hpT<60000?s.hp:1e9)-dd;s.hpT=Date.now()}}

/* =================== raid: four bosses, difficulties =================== */
const RB=[{n:'Gravvaktaren',hp:.7,dmg:1,aoe:6,t:0},{n:'Frostdrottningen',hp:.85,dmg:1,aoe:5,deb:'freeze',t:2},{n:'Själaslukaren',hp:.95,dmg:1.1,aoe:7,adds:1,t:2},{n:'Ärkedemonen',hp:1.3,dmg:1.25,aoe:6,t:3}];
const DIFF=[{n:'Normal',hp:1,dmg:1,ilv:0},{n:'Heroisk',hp:2,dmg:1.5,ilv:10},{n:'Mytisk',hp:4,dmg:2.2,ilv:20}];
const BM={x:0,y:0,r:46,boss:1,raidb:1,hp:1,mhp:1,t:3,ph:0,hit:0,lunge:0,el:0,lv:30,dead:1,db:{},st:0};
const B={hp:0,mhp:0,x:0,y:0,tg:'',ao:[],k:0,dead:0,rt:0,aocd:4,aoid:0,init:0,st:0,df:0,pt:0};
let leaderNow=false,lastK=null,meleeCd=0,remoteB=null,addT=8;const aoeSeen=new Map();
function initBoss(n){const rb=RB[B.st],df=DIFF[B.df];B.mhp=Math.round(6000*3.6*rb.hp*df.hp);B.hp=B.mhp;B.x=Z.boss.x;B.y=Z.boss.y;B.dead=0;B.ao=[];B.aocd=4;B.init=1;if(B.st===0)B.pt=0}
function bossState(){return leaderNow?{h:B.hp,m:B.mhp,x:B.x,y:B.y,tg:B.tg,ao:B.ao,k:B.k,dd:B.dead,st:B.st,df:B.df,pt:B.pt}:remoteB}
function raidPlayers(){const a=[{id:myLab,x:P.x,y:P.y,dead:P.dead>0,ro:typeof myRole==='function'?myRole():''}];for(const q of peers.values())if(q.z==='raid')a.push({id:q.id,x:q.x,y:q.y,dead:q.dead,ro:(q.lk&&q.lk.ro)||(q.bot&&q.role)||'dmg'});if(typeof BOTS!=='undefined'&&Z&&Z.z==='raid')for(const b of BOTS)if(!a.some(x=>x.id===b.id))a.push({id:b.id,x:b.x,y:b.y,dead:!!b.dead,ro:b.role==='heal'?'heal':b.role});return a}
function raidUpdate(dt,now){
 const ps=raidPlayers(),lid=ps.map(p=>p.id).filter(id=>!String(id).startsWith('bot:')).sort()[0];const lead=lid===myLab;
 if(lead&&!leaderNow){leaderNow=true;if(remoteB&&remoteB.m){Object.assign(B,{hp:remoteB.h,mhp:remoteB.m,x:remoteB.x,y:remoteB.y,k:remoteB.k,dead:remoteB.dd,st:remoteB.st||0,df:remoteB.df||0,pt:remoteB.pt||0,rt:15,ao:[],init:1})}else if(!B.init)initBoss(ps.length)}
 if(!lead){leaderNow=false;const q=[...peers.values()].find(q=>q.id===lid);remoteB=q&&q.b?q.b:remoteB}
 if(leaderNow){const rb=RB[B.st];
  if(B.dead){B.rt-=dt;if(B.rt<=0){B.st=B.st<3?B.st+1:0;initBoss(ps.length)}}
  else{let best=null,bd=900;for(const p of ps){if(p.dead)continue;const d=Math.hypot(p.x-B.x,p.y-B.y);if(d<bd){bd=d;best=p}}{const tk=ps.find(p=>!p.dead&&p.ro==='tank'&&Math.hypot(p.x-B.x,p.y-B.y)<900);if(tk){best=tk;bd=Math.hypot(tk.x-B.x,tk.y-B.y)}}B.tg=best?best.id:'';
   if(B.hp<B.mhp&&!B.pt)B.pt=Date.now();
   const enr=B.hp<B.mhp*.3,ph2=B.st===3&&B.hp<B.mhp*.6;if(best&&bd>85){const sp=(enr?100:70)*dt;const nx=B.x+(best.x-B.x)/bd*sp,ny=B.y+(best.y-B.y)/bd*sp;if(!blocked(nx,ny,30)){B.x=nx;B.y=ny}}
   B.aocd-=dt;if(B.aocd<=0){B.aocd=enr?3.5:ph2?4.5:rb.aoe;for(const p of ps.slice(0,6))if(!p.dead){B.ao.push({i:++B.aoid+'-'+(myLab||'me').slice(0,4),x:Math.round(p.x),y:Math.round(p.y),t:1.6});if(enr&&B.st===3)B.ao.push({i:++B.aoid+'-'+(myLab||'me').slice(0,4),x:Math.round(p.x+(Math.random()-.5)*200),y:Math.round(p.y+(Math.random()-.5)*200),t:1.9})}}
   for(const a of B.ao)a.t=Math.round((a.t-dt)*100)/100;B.ao=B.ao.filter(a=>a.t>-.3);
   if(B.hp<=0){B.hp=0;B.dead=1;B.k=Date.now();B.rt=B.st<3?15:60;B.ao=[]}}}
 const s=bossState();if(!s||!s.m){BM.dead=1;return}
 const rb=RB[s.st||0]||RB[0],dmul=(DIFF[s.df||0]||DIFF[0]).dmg*rb.dmg;
 BM.dead=s.dd?1:0;BM.mhp=s.m;BM.hp=s.h;BM.st=s.st||0;BM.t=rb.t;
 if(leaderNow){BM.x=B.x;BM.y=B.y}else{BM.x+=(s.x-BM.x)*Math.min(1,dt*8);BM.y+=(s.y-BM.y)*Math.min(1,dt*8);if(Math.hypot(s.x-BM.x,s.y-BM.y)>300){BM.x=s.x;BM.y=s.y}}
 BM.hit-=dt;BM.lunge-=dt;
 if(lastK===null)lastK=s.k||0;
 if(s.dd&&s.k&&s.k!==lastK){lastK=s.k;raidReward(s)}
 if(!s.dd&&P.dead<=0){meleeCd-=dt;const enr=s.h<s.m*.3;
  if(s.tg===myLab&&Math.hypot(BM.x-P.x,BM.y-P.y)<105&&losClear(BM.x,BM.y,P.x,P.y)&&meleeCd<=0){meleeCd=1.6;BM.lunge=.25;fxAdd({k:'arc',x:BM.x,y:BM.y,a:Math.atan2(P.y-BM.y,P.x-BM.x),r:110,t:.25,m:.25,boss:1});hurtP(70*dmul*(enr?1.4:1))}
  for(const a of (s.ao||[])){if(!aoeSeen.has(a.i))aoeSeen.set(a.i,{x:a.x,y:a.y,at:now+Math.max(0,a.t)*1000,done:0,deb:rb.deb,dm:dmul})}
  if(rb.adds){addT-=dt;if(addT<=0){addT=12;for(let i=0;i<2;i++){const a=Math.random()*6.28;const m=mkMobFrom(2,30,P.x+Math.cos(a)*220,P.y+Math.sin(a)*220,{local:1});m.mhp*=(DIFF[s.df||0]||DIFF[0]).hp;m.hp=m.mhp;mobs.push(m)}msg('Skuggor dyker upp!')}}}
 for(const [i,a] of aoeSeen){if(!a.done&&now>=a.at){a.done=1;fxAdd({k:'boom',x:a.x,y:a.y,r:80,t:.45,m:.45,c:a.deb?'frost':''});if(P.dead<=0&&Z.z==='raid'&&Math.hypot(P.x-a.x,P.y-a.y)<78&&losClear(a.x,a.y,P.x,P.y)){hurtP(85*a.dm);if(a.deb)applyPDeb(a.deb)}}if(now-a.at>3000)aoeSeen.delete(i)}}
function hitBoss(d){if(BM.dead)return;BM.hit=.12;if(leaderNow){B.hp-=d}else if(room){room.emit('rdmg',{d:Math.round(d)}).catch(()=>{});BM.hp-=d}}
function raidReward(s){const st=s.st||0,df=s.df||0,ilv=Math.max(26,hero.lvl)+DIFF[df].ilv;cntAdd('rboss');const rb=RB[st];msg(rb.n+' har fallit!');bossFx(BM.x,BM.y,true);const orbs=(st===3?2:1)+df;gainMat('orb',orbs);bpXp(40);pop(P.x,P.y-90,'+'+orbs+' legendarisk orb','#ff8a1e');fxAdd({k:'pillar',x:P.x,y:P.y,t:1.6,m:1.6});setTimeout(()=>msg('+'+orbs+' legendarisk'+(orbs>1?'a orber':' orb')+' · smid i smedjan'),1400);
 const drops=[mkItem(ilv,.35+df*.1,hero.cls,undefined,true),raidSetDrop('r',ilv)];if(Math.random()<[.1,.2,.35][df])drops.push(raidSetDrop('l',ilv));
 if(st===3){hero.raids++;cntAdd('raids');if(df===1)cntAdd('raidH');if(df===2)cntAdd('raidM');hero.gold+=250*(1+df);pop(P.x,P.y-60,'+'+250*(1+df)+' guld','#f2d04a');
  if(s.pt){const t=s.k-s.pt;if(t>0&&(!hero.cnt.rt||t<hero.cnt.rt))hero.cnt.rt=t}
  drops.push(raidSetDrop('r',ilv));if(Math.random()<.3)drops.push(mkPet(['drake','spokkatt','kraka'][Math.random()*3|0]));if(Math.random()<.25+df*.1){drops.push(mkImmortal());setTimeout(()=>msg('Odödlighetens mantel föll!'),2700)}storyProg('raid')}
 for(const it of drops){const a=Math.random()*6.28;loot.push({x:BM.x+Math.cos(a)*50,y:BM.y+40+Math.sin(a)*30,k:'sak',it})}save()}

