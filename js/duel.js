/* Marshmallow Duel-läge (Robin 2026-12-15 20:17): portal i Kronstad,
   kö mot andra spelare eller bottar, 1v1/2v2/3v3 party mot party.
   Plattformsarena över lavagrop, power-ups faller ner (pistol, mina,
   TNT som spränger plattformar, osynlighet, sköld, stövlar, dödskalle),
   knuffa/skjut motståndaren i gropen. Först till 3 rundor.
   Kontroller som hinderbanan: flytande joystick + stora knappar (touch),
   A/D + Space/W + Shift dash + F block + E använd (PC), spak/X/Cirkel/
   fyrkant/Triangel (handkontroll). Multiplayer: kö via events (som
   arenakön), positioner via presence i eget zonrum + WebRTC-mesh mot
   matchens spelare (desired() i 11-start), träffar via events till den
   som träffas (egen figur är auktoritativ), bottar simuleras av värden. */
(function(){
'use strict';
const DU={on:false,queue:false,size:1,mode:'bots',mid:'',host:'',team:0,round:0,score:[0,0],
 phase:'idle',phaseT:0,fighters:[],plats:[],items:[],shots:[],mines:[],parts:[],
 keys:{},touch:{},joy:{x:0,y:0,id:null,cx:0,cy:0},padPrev:{},ret:null,msg:'',msgT:0,
 presT:0,spawnT:0,rng:1,shake:0,queueT:0,fillT:0,qt:{},started:0};
window.DU=DU;
const AW=1280,AH=720,LAVA_Y=640,GRAV=1500,MAXV=280;
const ITEMS={
 gun:{n:'Pistol',icon:'🔫',c:'#ffd25a'},
 mine:{n:'Mina',icon:'💣',c:'#ff8a5a'},
 tnt:{n:'TNT',icon:'🧨',c:'#ff5a5a'},
 invis:{n:'Osynlighet',icon:'👻',c:'#b8c8ff'},
 shield:{n:'Sköld',icon:'🛡️',c:'#7dd8ff'},
 boots:{n:'Stövlar',icon:'🥾',c:'#a8ff9a'},
 skull:{n:'Dödskalle',icon:'💀',c:'#ffffff'}};
const ITEM_KEYS=['gun','gun','mine','tnt','invis','shield','boots','skull'];
function rng(){DU.rng=(DU.rng*1103515245+12345)&0x7fffffff;return DU.rng/0x7fffffff}
function say(s){DU.msg=s;DU.msgT=2.4}
function esc(s){return String(s==null?'':s).replace(/[<>&"]/g,'')}
function myId(){return typeof myLab!=='undefined'?String(myLab):'me'}
function partyId(){return (P.party&&P.party.mem&&P.party.mem.length>1)?String(P.party.id||'party'):''}
function snd2(k){try{if(typeof SETG!=='undefined'&&!SETG.sfx)return;snd(k)}catch(e){}}

/* ---------- portal i Kronstad ---------- */
try{ZN.duel='Marshmallow Duel';PCOL.duel='#ff9ad5'}catch(e){}
const _pg=postGen;postGen=function(Zn){const r=_pg.apply(this,arguments);
 try{const z=r&&r.M?r:Zn;if(z&&z.z==='stad'&&!z.duPortal){z.duPortal=1;
  const s=(typeof openSpot==='function'&&openSpot(z,30.5*T,44.5*T))||{x:30.5*T,y:44.5*T};
  z.portals.push({x:s.x,y:s.y,to:'duel'});
  z.labels.push({x:s.x,y:s.y-72,t:'Marshmallow Duel · duellportal'})}}catch(e){}
 return r};
const _tr=travel;travel=function(to,o){if(to==='duel'){duOpenPanel();return}return _tr.apply(this,arguments)};

/* ---------- UI ---------- */
let ui=null;
function duUI(){if(ui)return ui;
 ui=document.createElement('div');ui.id='duUI';
 ui.innerHTML='<style>'
 +'#duUI{position:fixed;inset:0;z-index:60;pointer-events:none;font-family:inherit}'
 +'#duHud{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);background:rgba(32,10,24,.78);border:1px solid #ff9ad566;border-radius:12px;padding:5px 14px;color:#ffeef7;font-weight:800;font-size:15px;text-shadow:0 1px 3px #000;white-space:nowrap;text-align:center}'
 +'#duExit{position:absolute;top:calc(env(safe-area-inset-top,0px) + 8px);right:10px;pointer-events:auto;background:rgba(32,10,24,.85);border:1px solid #ff9ad5;border-radius:12px;color:#ffeef7;padding:8px 12px;font-weight:700;font-size:15px}'
 +'#duPanel{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(26,10,22,.96);border:2px solid #ff9ad5;border-radius:16px;padding:12px 18px;max-height:94vh;overflow:auto;color:#ffeef7;pointer-events:auto;width:min(440px,92vw);text-align:center;box-shadow:0 8px 40px #000a}'
 +'#duPanel h2{margin:0 0 2px;font-size:21px;color:#ffb8dd}'
 +'#duPanel p{margin:2px 0 8px;opacity:.85;font-size:13px}'
 +'.duRow{display:flex;gap:8px;justify-content:center;margin:8px 0;flex-wrap:wrap}'
 +'.duBtn{pointer-events:auto;background:rgba(255,154,213,.14);border:2px solid #ff9ad588;border-radius:12px;color:#ffeef7;padding:10px 18px;font-weight:800;font-size:16px;cursor:pointer}'
 +'.duBtn.sel{background:#ff9ad5;color:#2a0a1e;border-color:#ffd7ec}'
 +'.duBtn.big{font-size:17px;padding:10px 22px}'
 +'#duQueueInfo{min-height:22px;font-weight:700;color:#ffd7ec}'
 +'.duBtn2{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);width:56px;height:56px;border-radius:50%;background:rgba(32,10,24,.55);border:2px solid #ff9ad599;color:#ffeef7;font-size:24px;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}'
 +'.duJump{width:96px;height:96px;font-size:36px;background:rgba(80,20,56,.65);border-color:#ff9ad5}'
 +'#duJoyZone{position:absolute;left:0;bottom:0;width:46%;height:78%;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}'
 +'#duJoy{position:absolute;left:18px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);width:128px;height:128px;border-radius:50%;background:rgba(32,10,24,.35);border:2px solid #ff9ad555;pointer-events:none;opacity:.75}'
 +'#duJoy.duJoyOn{background:rgba(32,10,24,.55);border-color:#ff9ad5;opacity:1}'
 +'#duJoy .duJoyA{position:absolute;top:50%;transform:translateY(-50%);color:#ff9ad5aa;font-size:20px}'
 +'#duKnob{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:rgba(255,154,213,.28);border:2px solid #ff9ad5}'
 +'@media (orientation:portrait){.duBtn2,#duJoyZone{display:none!important}}'
 +'body.du-on>*:not(#duUI):not(#cv):not(#portraitChat):not(#pnl){visibility:hidden!important}'
 +'body.du-on #pnl{z-index:65}'
 +'</style><div id="duHud" hidden></div><button id="duExit" hidden>✕ Kronstad</button>'
 +'<div id="duPanel" hidden></div>'
 +'<div id="duJoyZone" hidden><div id="duJoy"><span class="duJoyA" style="left:10px">◀</span><span class="duJoyA" style="right:10px">▶</span><div id="duKnob"></div></div></div>'
 +'<button class="duBtn2" data-k="use" style="right:122px;bottom:calc(env(safe-area-inset-bottom,0px) + 146px);font-size:20px" hidden>⚡</button>'
 +'<button class="duBtn2" data-k="block" style="right:122px;bottom:calc(env(safe-area-inset-bottom,0px) + 82px);font-size:18px" hidden>🛡</button>'
 +'<button class="duBtn2" data-k="dash" style="right:122px;font-size:18px" hidden>💨</button>'
 +'<button class="duBtn2 duJump" data-k="jump" style="right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px)" hidden>↑</button>';
 document.body.appendChild(ui);
 ui.querySelector('#duExit').onclick=()=>duExit();
 ui.querySelectorAll('.duBtn2').forEach(b=>{const k=b.dataset.k;
  const on=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(err){}
   DU.touch[k]=true;const me=duMe();
   if(me){if(k==='jump'){me.buf=.12;me.touchJump=true}
    if(k==='dash')me.dashBuf=.12;if(k==='use')me.useBuf=.15}};
  const off=e=>{e.preventDefault();DU.touch[k]=false};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);
  b.addEventListener('pointercancel',off)});
 const zone=ui.querySelector('#duJoyZone'),joy=ui.querySelector('#duJoy'),knob=ui.querySelector('#duKnob');
 const joyReset=()=>{DU.joy.x=0;DU.joy.y=0;DU.joy.id=null;joy.classList.remove('duJoyOn');
  joy.style.left='18px';joy.style.top='auto';joy.style.bottom='calc(env(safe-area-inset-bottom,0px) + 16px)';
  knob.style.transform='translate(0,0)'};
 DU.joyReset=joyReset;
 const joySet=e=>{let dx=(e.clientX-DU.joy.cx)/64,dy=(e.clientY-DU.joy.cy)/64;
  dx=Math.max(-1,Math.min(1,dx));dy=Math.max(-1,Math.min(1,dy));
  DU.joy.x=Math.abs(dx)<.12?0:dx;DU.joy.y=Math.abs(dy)<.12?0:dy;
  knob.style.transform='translate('+(dx*36)+'px,'+(dy*36)+'px)'};
 zone.addEventListener('pointerdown',e=>{if(DU.joy.id!==null)return;
  e.preventDefault();DU.joy.id=e.pointerId;
  const zr=zone.getBoundingClientRect();
  DU.joy.cx=Math.max(68,Math.min(e.clientX,zr.right-12));
  DU.joy.cy=Math.max(zr.top+68,Math.min(e.clientY,innerHeight-68));
  joy.style.left=(DU.joy.cx-zr.left-64)+'px';
  joy.style.top=(DU.joy.cy-zr.top-64)+'px';joy.style.bottom='auto';
  joy.classList.add('duJoyOn');joySet(e)});
 zone.addEventListener('pointermove',e=>{if(DU.joy.id===e.pointerId)joySet(e)});
 const joyOff=e=>{if(DU.joy.id===e.pointerId)joyReset()};
 zone.addEventListener('pointerup',joyOff);zone.addEventListener('pointercancel',joyOff);
 return ui}
function duShowFight(show){duUI();
 ui.querySelector('#duHud').hidden=!show;
 ui.querySelector('#duExit').hidden=!show;
 ui.querySelector('#duJoyZone').hidden=!show;
 ui.querySelectorAll('.duBtn2').forEach(b=>b.hidden=!show);
 if(!show&&DU.joyReset)DU.joyReset()}
function duOpenPanel(){if(!hero||DU.on)return;duUI();duRenderPanel();
 ui.querySelector('#duPanel').hidden=false}
function duClosePanel(){if(ui)ui.querySelector('#duPanel').hidden=true;
 if(DU.queue)duLeaveQueue()}
function duRenderPanel(){const p=ui.querySelector('#duPanel');if(!p)return;
 const partyN=(P.party&&P.party.mem)?P.party.mem.length:1;
 p.innerHTML='<h2>🍡 Marshmallow Duel</h2>'
 +'<p>Knuffa motståndaren i lavagropen! Power-ups faller ner — pistol, mina, TNT, osynlighet, sköld och stövlar. Akta dödskallen. Först till 3 rundor vinner.</p>'
 +'<div class="duRow">'+[1,2,3].map(n=>'<button class="duBtn'+(DU.size===n?' sel':'')+'" data-size="'+n+'">'+n+'v'+n+'</button>').join('')+'</div>'
 +(partyN>1?'<p>Ditt party: '+partyN+' spelare — ni hamnar i samma lag (max lagstorleken).</p>':'')
 +'<div id="duQueueInfo">'+(DU.queue?esc(DU.queueInfo||'I kön…'):'')+'</div>'
 +'<div class="duRow"><button class="duBtn big" id="duBots">🤖 Mot bottar</button>'
 +'<button class="duBtn big" id="duPlayers">'+(DU.queue?'✕ Lämna kön':'⚔️ Mot spelare')+'</button></div>'
 +'<div class="duRow"><button class="duBtn" id="duClose">Stäng</button></div>'
 +'<p style="font-size:12px;opacity:.7">Klättra på stängerna mellan nivåerna — det går inte att hoppa upp!<br>PC: A/D rörelse · Space hopp · W/S klättra · Shift dash · F block · E använd power-up<br>Handkontroll: spak · X hopp · Cirkel dash · Fyrkant block · Triangel använd</p>';
 p.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{DU.size=+b.dataset.size;
  if(DU.queue)duLeaveQueue();duRenderPanel()});
 p.querySelector('#duBots').onclick=()=>{duClosePanel();duStartBotMatch()};
 p.querySelector('#duPlayers').onclick=()=>{if(DU.queue){duLeaveQueue();duRenderPanel()}
  else duJoinQueue()};
 p.querySelector('#duClose').onclick=()=>duClosePanel()}

/* ---------- kö mot spelare (events, som arenakön) ---------- */
let netOn=false;
function duNet(){if(netOn||typeof room==='undefined'||!room||!room.on)return;netOn=true;
 try{
 room.on('duq',m=>{if(m.sameTab)return;const d=m.data||{};
  if(d.q)DU.qt[m.peer]={t:+d.t||0,size:+d.size||1,party:String(d.party||''),
   n:String(d.n||'Någon').slice(0,16),seen:performance.now()};
  else delete DU.qt[m.peer]},()=>{});
 room.on('dum',m=>{if(m.sameTab)return;const d=m.data||{};
  if(!DU.queue||DU.on||d.size!==DU.size||!Array.isArray(d.roster))return;
  if(!d.roster.some(r=>r.id===myId()))return;
  duStartMatch(String(d.mid||''),d.roster,m.peer)},()=>{});
 room.on('duel',m=>duOnEvent(m));
 }catch(e){}}
/* v635 · samma mottagarkontroller oavsett transport: Firebase-event eller
   RTC reliable-kanal (11-start skickar riktade träffar via __rtcSend). */
function duOnEvent(m){if(m.sameTab)return;const d=m.data||{};
  if(!DU.on||d.mid!==DU.mid)return;
  if(d.k==='hit'&&d.to===myId()){const me=duMe();if(me)duApplyHit(me,d)}
  else if(d.k==='bothit'&&DU.host===myId()){const b=DU.fighters[d.bot];
   if(b&&b.bot)duApplyHit(b,d)}
  else if(d.k==='pick'){const it=DU.items.find(i=>i.id===d.item);
   if(it)it.gone=1}
  else if(d.k==='tnt'){duExplode(d.x,d.y,d.team,true)}
  else if(d.k==='mine'){DU.mines.push({x:d.x,y:d.y,team:d.team,arm:.6,from:d.from})}
  else if(d.k==='shot'){DU.shots.push({x:d.x,y:d.y,vx:d.vx,team:d.team,from:d.from,remote:1})}
  else if(d.k==='bump'&&d.to===myId()){const me=duMe();
   if(me&&!me.dead){me.ground=false;me.climb=null;me.vy=-70;me.vx=(d.dir||1)*230;
    me.airFromY=me.y+me.h;snd2('hurt')}}
  else if(d.k==='polefall'&&d.to===myId()){const me=duMe();
   if(me&&me.climb){me.climb=null;me.vy=140;me.vx=(d.dir||1)*170;snd2('hurt')}}
 }
DU.onEvent=duOnEvent;
function duEmit(k,o){try{if(room&&room.emit)room.emit(k,o).catch(()=>{})}catch(e){}}
function duJoinQueue(){duNet();DU.queue=true;DU.queueT=Date.now();DU.fillT=performance.now();
 DU.queueInfo='I kön för '+DU.size+'v'+DU.size+'… bottar fyller ut om 20 s om det behövs.';
 duQueueBeat();duRenderPanel()}
function duLeaveQueue(){if(!DU.queue)return;DU.queue=false;
 duEmit('duq',{q:0});DU.queueInfo=''}
function duQueueBeat(){if(!DU.queue)return;
 duEmit('duq',{q:1,t:DU.queueT,size:DU.size,party:partyId(),n:hero?hero.name:'',l:hero?hero.lvl:1})}
/* lagbygge: grupper (party) hålls ihop, fyll lag med minst medlemmar */
function duBuildTeams(entries,size){
 const groups={};for(const e of entries){const g=e.party||e.id;
  (groups[g]=groups[g]||[]).push(e)}
 const gs=Object.values(groups).sort((a,b)=>Math.min(...a.map(x=>x.t))-Math.min(...b.map(x=>x.t)));
 const teams=[[],[]];
 for(const g of gs){const t=teams[0].length<=teams[1].length?0:1;
  const roomLeft=size-teams[t].length;
  if(roomLeft<=0){const t2=1-t;if(size-teams[t2].length>0)
   teams[t2].push(...g.slice(0,size-teams[t2].length));continue}
  teams[t].push(...g.slice(0,roomLeft))}
 return teams}
function duQueueTick(){if(!DU.queue||DU.on)return;
 const now=performance.now();
 if(now-(DU._beat||0)>2000){DU._beat=now;duQueueBeat()}
 for(const id in DU.qt)if(now-DU.qt[id].seen>6000)delete DU.qt[id];
 const entries=[{id:myId(),t:DU.queueT,party:partyId(),n:hero?hero.name:'Du'}];
 for(const id in DU.qt){const q=DU.qt[id];
  if(q.size===DU.size)entries.push({id,t:q.t,party:q.party,n:q.n})}
 const teams=duBuildTeams(entries,DU.size);
 const full=teams[0].length>=DU.size&&teams[1].length>=DU.size;
 const waited=(now-DU.fillT)/1000;
 DU.queueInfo='I kön för '+DU.size+'v'+DU.size+': '+entries.length+' spelare · lag '+
  teams[0].length+' mot '+teams[1].length+(full?'':' · bottar fyller ut om '+Math.max(0,Math.ceil(20-waited))+' s');
 const info=ui&&ui.querySelector('#duQueueInfo');
 if(info&&!ui.querySelector('#duPanel').hidden)info.textContent=DU.queueInfo;
 if(!full&&waited<20)return;
 /* värden = tidigaste i kön startar matchen åt alla */
 const host=entries.slice().sort((a,b)=>a.t-b.t||(a.id<b.id?-1:1))[0];
 if(host.id!==myId())return;
 const roster=[];
 teams.forEach((tm,t)=>tm.forEach(e=>roster.push({id:e.id,team:t,n:e.n})));
 const mid='du'+hash(roster.map(r=>r.id).sort().join(',')+':'+DU.queueT).toString(36);
 duEmit('dum',{mid,size:DU.size,roster});
 duStartMatch(mid,roster,myId())}

/* ---------- match ---------- */
const BOT_NAMES=['Sockertopp','Karamell','Segråtta','Mjukis','Fluff','Kola','Lakrits','Vanilj','Jordgubb','Citron'];
/* v636 · map som originalet (Robin 21:17 + bild): plattformar i nivåer
   med stänger mellan dem, rosa marshmallowgrop längst ner. Man kan ALDRIG
   hoppa upp på en högre plattform — klättra på stängerna. Enda undantaget:
   hoppa in i en motståndare på plattformen ovanför underifrån, då ramlar
   båda och hopparen snubblar in på den högre plattformen. */
const DU_POLES=[
 {x:288,top:470,bot:580},{x:416,top:360,bot:470},{x:384,top:250,bot:360},
 {x:384,top:140,bot:250},{x:640,top:250,bot:470},
 {x:896,top:470,bot:580},{x:864,top:360,bot:470},{x:928,top:250,bot:360},
 {x:896,top:140,bot:250}];
DU.poles=DU_POLES;
function duArena(){const plats=[];
 const seg=(x,y,w,ind)=>{for(let i=0;i<w;i+=64)plats.push({x:x+i,y,w:Math.min(64,w-i),h:16,alive:1,ind:ind?1:0})};
 seg(320,140,256);seg(704,140,256);                    /* toppen */
 seg(160,250,256);seg(512,250,256);seg(864,250,256);
 seg(224,360,320);seg(736,360,320);
 seg(160,470,320);seg(576,470,128);seg(800,470,320);
 seg(224,580,192,1);seg(864,580,192,1);                /* fasta över gropen */
 return plats}
function duFighter(o){return Object.assign({x:0,y:0,vx:0,vy:0,w:28,h:52,dir:1,team:0,
 name:'?',bot:false,peer:null,dead:false,hp:100,ground:false,jumps:0,coyote:0,buf:0,
 dashT:0,dashCd:0,dashBuf:0,useBuf:0,block:false,inv:0,wk:0,item:null,ammo:0,
 invis:0,shield:0,boots:0,aiT:0,aiDir:0,aiJump:0,tx:0,ty:0,lk:null,c:'krigare',r:'bask',
 touchJump:false,jumpHeldPrev:false,landT:0,climb:null,airFromY:null,stumble:0},o)}
function duStartBotMatch(){const roster=[{id:myId(),team:0,n:hero?hero.name:'Du'}];
 /* partymedlemmar som är online bjuds inte in automatiskt — bottar fyller;
    mot spelare håller partyt ihop via kön */
 duStartMatch('du'+hash('bots:'+myId()+':'+Date.now()).toString(36),roster,myId())}
function duStartMatch(mid,roster,host){if(DU.on||!hero)return;
 DU.queue=false;duEmit('duq',{q:0});
 DU.on=true;DU.mid=mid;DU.host=host;DU.round=0;DU.score=[0,0];
 DU.ret={x:P.x,y:P.y};DU.started=performance.now();
 try{ACT=null;if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}catch(e){}
 const meR=roster.find(r=>r.id===myId());DU.team=meR?meR.team:0;
 DU.fighters=[];
 for(const r of roster){const isMe=r.id===myId();
  DU.fighters.push(duFighter({name:r.n||'Spelare',team:r.team,peer:isMe?null:r.id,
   me:isMe,c:isMe?hero.cls:'krigare',r:isMe?hero.race:'bask'}))}
 /* bottar fyller tomma platser */
 let bi=0;
 for(let t=0;t<2;t++){let n=DU.fighters.filter(f=>f.team===t).length;
  while(n<DU.size){DU.fighters.push(duFighter({name:'🤖 '+BOT_NAMES[bi%BOT_NAMES.length],
   team:t,bot:true,c:['krigare','rogue','magiker','paladin','prast'][bi%5]}));bi++;n++}}
 document.body.classList.add('du-on');duClosePanel();duShowFight(true);
 duNewRound();
 say('Marshmallow Duel · '+DU.size+'v'+DU.size+' · först till 3 rundor!');
 try{snd('portal')}catch(e){}}
function duNewRound(){DU.round++;DU.plats=duArena();DU.items=[];DU.shots=[];DU.mines=[];
 DU.parts=[];DU.spawnT=2.5;DU.phase='count';DU.phaseT=3;
 DU.rng=(parseInt(hash(DU.mid+':'+DU.round).toString(36),36)||12345)&0x7fffffff;
 const spawns={0:[220,300,380],1:[1060,980,900]};
 const cnt={0:0,1:0};
 for(const f of DU.fighters){const i=cnt[f.team]++;
  f.x=spawns[f.team][i%3];f.y=300;f.vx=f.vy=0;f.dir=f.team===0?1:-1;
  f.dead=false;f.hp=100;f.item=null;f.ammo=0;f.invis=0;f.shield=0;f.boots=0;f.inv=1;
  f.climb=null;f.airFromY=null;f.stumble=0;f.y=418;f.tx=f.x;f.ty=f.y}
 say('Runda '+DU.round+' · '+DU.score[0]+' – '+DU.score[1])}
function duExit(){if(!DU.on){duClosePanel();return}
 DU.on=false;DU.phase='idle';document.body.classList.remove('du-on');duShowFight(false);
 /* v635 · svart band nedtill efter duellen (Robin skärmbild 21:09): iOS
    Safari ändrar innerHeight när verktygsfältet visar/döljs utan att alltid
    skicka resize — canvasens backing store blev kvar i duellhöjden och
    huvudspelet täckte inte hela skärmen. Återställ direkt vid exit. */
 try{scrollTo(0,0)}catch(e){}
 requestAnimationFrame(()=>{try{resize()}catch(e){}try{if(typeof fitHud==='function')fitHud()}catch(e){}});
 portalCd=1.2;if(DU.ret){P.x=DU.ret.x;P.y=DU.ret.y+40}
 try{presT=-1e9;pushPresence(performance.now())}catch(e){}
 try{msg('Tillbaka i Kronstad')}catch(e){}try{save()}catch(e){}}
DU.exit=duExit;DU.openPanel=duOpenPanel;
function duMe(){return DU.fighters.find(f=>f.me)||null}
/* båda klättrar på samma stång och krockar: båda ramlar (v636) */
function duPoleCrash(f){if(!f.climb)return;
 for(const o of DU.fighters){
  if(o===f||o.dead||!o.climb||o.climb.x!==f.climb.x||o.climb.top!==f.climb.top)continue;
  if(Math.abs(f.y-o.y)<46){
   const dir=f.x<=o.x?-1:1;
   f.climb=null;f.vy=140;f.vx=dir*170;
   if(o.peer)duEmit('duel',{mid:DU.mid,k:'polefall',to:o.peer,dir:-dir});
   else{o.climb=null;o.vy=140;o.vx=-dir*170}
   say('Stångkrock — båda ramlar!');snd2('hurt');
   break}}}
function duAlive(team){return DU.fighters.filter(f=>f.team===team&&!f.dead).length}

/* ---------- träffar ---------- */
function duApplyHit(f,d){if(f.dead||DU.phase!=='fight')return;
 if(f.shield>0){f.shield=0;snd2('pvblock');duBurst(f.x+14,f.y+26,'#7dd8ff',10);return}
 if(f.block&&Math.sign(d.dir||1)!==f.dir){f.vx=(d.dir||1)*220;f.vy=-180;snd2('pvblock');return}
 const dmg=d.dmg||20,kb=d.kb||420;
 f.hp-=dmg;f.vx=(d.dir||1)*kb;f.vy=-Math.min(420,kb*.55);f.ground=false;
 snd2('hurt');duBurst(f.x+14,f.y+26,'#ffb8dd',12);DU.shake=Math.max(DU.shake,.18);
 if(f.hp<=0)duKill(f,d.from)}
function duKill(f,from){if(f.dead)return;f.dead=true;f.hp=0;
 duBurst(f.x+14,f.y+26,'#ff9ad5',26);snd2('pvgoal');
 say(f.name+' är ute!')}
function duHitTarget(shooter,target,dmg,kb,dir){
 if(target.me){duApplyHit(target,{dmg,kb,dir,from:shooter.name});return}
 if(target.bot){if(DU.host===myId())duApplyHit(target,{dmg,kb,dir,from:shooter.name});
  else duEmit('duel',{mid:DU.mid,k:'bothit',to:DU.host,bot:DU.fighters.indexOf(target),
   dmg,kb,dir,from:shooter.name});return}
 duEmit('duel',{mid:DU.mid,k:'hit',to:target.peer,dmg,kb,dir,from:shooter.name})}
function duBurst(x,y,c,n){for(let i=0;i<n;i++)DU.parts.push({x,y,
 vx:(Math.random()-.5)*360,vy:-Math.random()*300,t:.5+Math.random()*.4,c})}
function duExplode(x,y,team,remote){DU.shake=Math.max(DU.shake,.4);snd2('boom');
 duBurst(x,y,'#ffb35a',30);duBurst(x,y,'#ff5a5a',18);
 for(const pl of DU.plats)if(pl.alive&&!pl.ind&&
  Math.hypot(pl.x+pl.w/2-x,pl.y+9-y)<110)pl.alive=0;
 for(const f of DU.fighters){if(f.dead)continue;
  const d=Math.hypot(f.x+14-x,f.y+26-y);
  if(d<150&&(f.me||f.bot)){const dir=f.x+14>=x?1:-1;
   duApplyHit(f,{dmg:Math.round(45*(1-d/180)),kb:640*(1-d/220),dir,from:'TNT'})}}
 if(!remote)duEmit('duel',{mid:DU.mid,k:'tnt',x:Math.round(x),y:Math.round(y),team})}

/* ---------- power-ups ---------- */
/* v636 · power-up-bubbla som originalet: skjuts in från vänster sida,
   mitten (toppen) eller höger sida, centrerat på skärmen. Den fastnar
   aldrig på en nivå — flyter först ner, sedan upp, och studsar omkring
   som en såpbubbla tills någon tar den. */
const DU_LAUNCH=[{x:36,y:360,vx:170,vy:60},{x:640,y:24,vx:0,vy:150},{x:1244,y:360,vx:-170,vy:60}];
function duSpawnItem(){const kind=ITEM_KEYS[Math.floor(rng()*ITEM_KEYS.length)];
 const L=DU_LAUNCH[Math.floor(rng()*3)];
 DU.items.push({id:DU.round+'_'+Math.round(DU.spawnT*10)+'_'+DU.items.length+'_'+Math.round(L.x),
  kind,x:L.x,y:L.y,vx:L.vx*(0.8+rng()*0.5),vy:L.vy,gone:0,t:rng()*6})}
function duUseItem(f){if(!f.item||f.dead)return;const kind=f.item;
 if(kind==='gun'){if(f.ammo<=0){f.item=null;return}f.ammo--;
  const sx=f.x+14+f.dir*24,sy=f.y+24;
  DU.shots.push({x:sx,y:sy,vx:f.dir*900,team:f.team,from:f.name,owner:f});
  if(f.me)duEmit('duel',{mid:DU.mid,k:'shot',x:Math.round(sx),y:Math.round(sy),vx:f.dir*900,team:f.team,from:f.name});
  snd2('pvdash');if(f.ammo<=0)f.item=null;return}
 f.item=null;
 if(kind==='mine'){DU.mines.push({x:f.x+14,y:f.y+f.h,team:f.team,arm:.6,from:f.name});
  if(f.me)duEmit('duel',{mid:DU.mid,k:'mine',x:Math.round(f.x+14),y:Math.round(f.y+f.h),team:f.team,from:f.name});
  snd2('pvcp')}
 else if(kind==='tnt'){const tx=f.x+14+f.dir*190,ty=f.y+10;
  setTimeout(()=>{if(DU.on)duExplode(tx,ty,f.team,!f.me&&!f.bot)},450);
  duBurst(tx,ty,'#ff5a5a',8);snd2('pvdash')}
 else if(kind==='invis'){f.invis=6;snd2('pvcp')}
 else if(kind==='shield'){f.shield=10;snd2('pvblockup')}
 else if(kind==='boots'){f.boots=12;snd2('pvjump')}}
function duPickup(f,it){it.gone=1;
 if(it.kind==='skull'){if(f.shield>0){f.shield=0;say(f.name+'s sköld tog dödskallen!')}
  else{duKill(f,'dödskallen');return}}
 else{f.item=it.kind;if(it.kind==='gun')f.ammo=3;
  if(f.me)say(ITEMS[it.kind].icon+' '+ITEMS[it.kind].n+' — använd med ⚡/E')}
 snd2('coin');
 if(f.me)duEmit('duel',{mid:DU.mid,k:'pick',item:it.id})}

/* ---------- bottar ---------- */
function duBotThink(f,dt){f.aiT-=dt;
 const foes=DU.fighters.filter(o=>o.team!==f.team&&!o.dead);
 if(!foes.length)return{dir:0,jump:false,dash:false,block:false,use:false,up:false,down:false};
 const foe=foes.sort((a,b)=>Math.hypot(a.x-f.x,a.y-f.y)-Math.hypot(b.x-f.x,b.y-f.y))[0];
 let tx=foe.x,ty=foe.y;
 const it=!f.item&&DU.items.find(i=>!i.gone&&i.kind!=='skull'&&Math.abs(i.x-f.x)<340);
 if(it){tx=it.x-14;ty=it.y}
 if(f.aiT<=0){f.aiT=.18+Math.random()*.15;
  f.aiDir=Math.abs(tx-f.x)<46?0:Math.sign(tx-f.x);
  f.aiJump=(ty<f.y-70&&Math.random()<.8)||(f.y>520&&Math.random()<.9);
  f.aiUse=!!f.item&&Math.random()<.75&&
   (f.item==='gun'?Math.abs(foe.y-f.y)<60&&Math.sign(foe.x-f.x)===f.dir:true);
  f.aiDash=Math.random()<.16&&Math.abs(foe.x-f.x)<260;
  f.aiBlock=Math.random()<.2&&Math.abs(foe.x-f.x)<150}
 /* undvik gropen: hoppa tillbaka mot mitten */
 if(f.y>540&&f.vy>0){f.aiDir=f.x<AW/2?1:-1;f.aiJump=true}
 const use=f.aiUse;f.aiUse=false;
 /* motståndare ovanför: gå till närmaste stång upp och klättra (v636) */
 let up=false,down=false;
 if(f.climb){up=foe.y<=f.y+20;down=!up&&foe.y>f.y+90;
  return{dir:0,jump:false,dash:false,block:false,use,up,down}}
 if(foe.y<f.y-70&&f.ground){
  const feet=f.y+f.h;
  const poles=DU_POLES.filter(p=>Math.abs(p.bot-feet)<8);
  if(poles.length){const p=poles.sort((a,b)=>Math.abs(a.x-f.x-14)-Math.abs(b.x-f.x-14))[0];
   if(Math.abs(p.x-f.x-14)<24){up=true;f.aiDir=Math.sign(p.x-f.x-14)}
   else f.aiDir=Math.sign(p.x-f.x-14)}}
 return{dir:f.aiDir,jump:f.aiJump,dash:f.aiDash,block:f.aiBlock,use,up,down}}

/* ---------- fysik per fighter ---------- */
function duPad(){let gp=null;try{gp=(typeof padPick==='function'?padPick():null)}catch(e){}
 if(!gp)try{const ps=navigator.getGamepads?navigator.getGamepads():[];
  for(const q of ps)if(q&&q.connected){gp=q;break}}catch(e){}
 if(!gp)return{dir:0,ax:0,up:false,down:false,jump:false,dash:false,block:false,use:false};
 const AX=gp.axes&&gp.axes.length!=null?gp.axes:[],BT=gp.buttons&&gp.buttons.length!=null?gp.buttons:[];
 const ax=AX[0]||0,ay=AX[1]||0,b=i=>!!(BT[i]&&(BT[i].pressed||BT[i].value>.5));
 const dir=(ax>.2||b(9)||b(15)?1:0)-(ax<-.2||b(8)||b(14)?1:0);
 const jump=b(0),dash=b(1),block=b(10)||b(2),use=b(3)||b(7);
 const me=duMe();
 if(me){if(jump&&!DU.padPrev.jump){me.buf=.12;me.touchJump=false}
  if(dash&&!DU.padPrev.dash)me.dashBuf=.12;
  if(use&&!DU.padPrev.use)me.useBuf=.15}
 DU.padPrev={jump,dash,block,use};
 return{dir,ax:Math.abs(ax)>.2?Math.max(-1,Math.min(1,ax)):0,up:ay<-.35,down:ay>.35,jump,dash,block,use}}
function duMove(f,input,dt){
 f.invis=Math.max(0,f.invis-dt);f.shield=Math.max(0,f.shield-dt);
 f.boots=Math.max(0,f.boots-dt);f.inv=Math.max(0,f.inv-dt);
 f.landT=Math.max(0,f.landT-dt);f.dashCd=Math.max(0,f.dashCd-dt);
 f.dashBuf=Math.max(0,f.dashBuf-dt);f.useBuf=Math.max(0,f.useBuf-dt);
 f.block=!!input.block&&f.dashT<=0;
 if(input.dir&&!f.block)f.dir=input.dir;
 const target=(f.block&&f.ground)?0:input.dir*MAXV*(input.analog||1);
 const rate=f.ground?(input.dir?2600:3000):1700;
 f.vx+=Math.max(-rate*dt,Math.min(rate*dt,target-f.vx));
 if((input.dash||f.dashBuf>0)&&f.dashCd<=0&&f.dashT<=0){
  f.dashBuf=0;f.dashT=.18;f.dashCd=.9;f.vx=f.dir*560;if(f.me)snd2('pvdash')}
 if(f.dashT>0){f.dashT-=dt;f.vy=Math.min(f.vy,60)}
 f.coyote=f.ground?.1:Math.max(0,f.coyote-dt);f.buf=Math.max(0,f.buf-dt);
 if(input.jump&&!f.jumpHeldPrev)f.buf=.12;
 /* klättra på stänger (v636): upp/ner vid stång fäster, hopp släpper.
    Ingen dubbelhopp längre och hoppet når aldrig nästa nivå (90 px mot
    110 px nivåavstånd; stövlar 118 px men landningsregeln nedan stoppar). */
 const feetY=f.y+f.h;
 if(!f.climb&&(input.up||input.down)){
  for(const p of DU_POLES){
   if(Math.abs(f.x+14-p.x)<22&&feetY>p.top-6&&feetY<p.bot+26&&
      (input.up?feetY>p.top+4:feetY<p.bot-4)){f.climb=p;break}}}
 if(f.climb){
  const p=f.climb;
  if(f.buf>0){f.climb=null;f.buf=0;f.vy=-430;f.vx=(input.dir||f.dir)*300;
   f.airFromY=feetY;if(f.me)snd2('pvjump')}
  else{
   f.x=p.x-14;f.vx=0;f.ground=false;f.airFromY=feetY;
   const cv=(input.down?200:0)-(input.up?200:0);
   f.y+=cv*dt;f.vy=0;f.wk+=Math.abs(cv)*dt*.04;
   if(f.y+f.h<=p.top+2){f.y=p.top-f.h;f.climb=null;f.ground=true;f.jumps=0;f.airFromY=p.top}
   else if(f.y+f.h>=p.bot-2&&input.down){f.y=p.bot-f.h;f.climb=null;f.ground=true;f.jumps=0;f.airFromY=p.bot}
   f.jumpHeldPrev=!!input.jump;
   if(f.useBuf>0||input.use){f.useBuf=0;duUseItem(f)}
   duPoleCrash(f);
   if(f.y>LAVA_Y-6)duKill(f,'marshmallow');
   return}}
 const jumpV=f.boots>0?600:520;
 if(f.buf>0&&(f.ground||f.coyote>0)){f.vy=-jumpV;f.jumps=1;f.ground=false;f.coyote=0;f.buf=0;
  if(f.me)snd2('pvjump')}
 if(f.jumpHeldPrev&&!input.jump&&f.vy<-240&&!f.touchJump)f.vy=-240;
 if(f.vy>=-240)f.touchJump=false;f.jumpHeldPrev=!!input.jump;
 if(f.ground)f.airFromY=feetY;
 f.vy=Math.min(950,f.vy+GRAV*dt*(f.dashT>0?.25:1));
 const wasGround=f.ground,fallV=f.vy;
 f.x+=f.vx*dt;f.x=Math.max(-60,Math.min(AW+60-f.w,f.x));
 const prevB=f.y+f.h;f.y+=f.vy*dt;f.ground=false;
 /* bump underifrån (v636): hoppar man in i motståndare på plattformen
    ovanför ramlar båda — motståndaren knuffas av, hopparen snubblar in
    på den högre plattformen. Enda sättet att komma upp utan stång. */
 if(f.vy<0)for(const o of DU.fighters){
  if(o===f||o.dead||o.team===f.team||o.climb)continue;
  const oFeet=o.y+o.h;
  if(Math.abs(f.x-o.x)<42&&f.y<oFeet+14&&f.y>o.y-10&&oFeet<(f.airFromY||1e9)-40&&(o.ground||(o.peer&&!o.air))){
   const dir=f.x<o.x?1:-1;
   if(o.peer)duEmit('duel',{mid:DU.mid,k:'bump',to:o.peer,dir});
   else{o.ground=false;o.vy=-70;o.vx=dir*230;o.airFromY=oFeet}
   f.y=oFeet-f.h;f.vy=0;f.vx*=.3;f.ground=true;f.jumps=0;f.airFromY=oFeet;
   f.landT=.3;say(f.name+' snubblar upp!');snd2('pvland');
   break}}
 if(!f.ground)for(const pl of DU.plats){if(!pl.alive)continue;
  /* landningsregel: aldrig landa på högre nivå än man lämnade marken från */
  if(f.airFromY!=null&&pl.y<f.airFromY-4)continue;
  if(f.x+f.w>pl.x+2&&f.x<pl.x+pl.w-2&&f.vy>=0&&prevB<=pl.y+14&&f.y+f.h>=pl.y){
   f.y=pl.y-f.h;if(!wasGround&&fallV>420){f.landT=.18;if(f.me)snd2('pvland')}
   f.vy=0;f.ground=true;f.jumps=0;f.airFromY=pl.y}}
 if(f.ground)f.wk+=Math.abs(f.vx)*dt*.055;
 if(f.useBuf>0||input.use){f.useBuf=0;duUseItem(f)}
 /* knuff: spring in i motståndare */
 for(const o of DU.fighters){if(o===f||o.dead||o.team===f.team)continue;
  if(Math.abs(f.x-o.x)<30&&Math.abs(f.y-o.y)<44){
   const dir=f.x<o.x?1:-1;
   if(Math.abs(f.vx)>240||f.dashT>0)duHitTarget(f,o,6,430,dir);
   else if(f.me||f.bot){o.vx+=dir*60*dt*10}}}
 if(f.y>LAVA_Y-6)duKill(f,'marshmallow')}

/* ---------- presence ---------- */
function duSendPresence(){const me=duMe();if(!me||typeof room==='undefined'||!room||!room.presence)return;
 const now=performance.now();if(now-DU.presT<66)return;DU.presT=now;
 const bots=DU.host===myId()?DU.fighters.filter(f=>f.bot).map(f=>({
  x:Math.round(f.x),y:Math.round(f.y),dir:f.dir,dead:f.dead?1:0,hp:Math.round(f.hp),
  wk:Math.round(f.wk*10)/10,air:f.ground?0:1,inv:f.invis>0?1:0,sh:f.shield>0?1:0,
  it:f.item||'',dash:f.dashT>0?1:0,blk:f.block?1:0,cl:f.climb?DU_POLES.indexOf(f.climb):-1})):undefined;
 try{room.presence({z:'duel',ri:DU.mid,n:hero.name,c:hero.cls,r:hero.race,l:hero.lvl,
  x:Math.round(me.x),y:Math.round(me.y),f:me.dir,hp:Math.max(0,me.hp)/100,
  sw:Math.round(me.wk),lk:LKF,gn:hero.guild?hero.guild.n:'',gid:hero.guild?hero.guild.id:'',
  ar:hero.ar,u:uid||'',
  du:{mid:DU.mid,team:me.team,x:Math.round(me.x),y:Math.round(me.y),dir:me.dir,
   dead:me.dead?1:0,hp:Math.round(me.hp),wk:Math.round(me.wk*10)/10,
   air:me.ground?0:1,inv:me.invis>0?1:0,sh:me.shield>0?1:0,it:me.item||'',
   dash:me.dashT>0?1:0,blk:me.block?1:0,cl:me.climb?DU_POLES.indexOf(me.climb):-1,score:DU.score,round:DU.round,bots}
 }).catch(()=>{})}catch(e){}}
function duSyncPeers(dt){if(typeof peers==='undefined')return;
 for(const f of DU.fighters){if(!f.peer)continue;
  const q=peers.get(f.peer),d=q&&q._pres&&q._pres.du;
  if(!d||d.mid!==DU.mid)continue;
  const tx=Number.isFinite(q.tx)?q.tx:d.x,ty=Number.isFinite(q.ty)?q.ty:d.y;
  f.tx=tx;f.ty=ty;f.dir=d.dir<0?-1:1;f.dead=!!d.dead;f.hp=d.hp;
  f.wk=d.wk||0;f.air=!!d.air;f.invis=d.inv?1:0;f.shield=d.sh?1:0;
  f.item=d.it||null;f.dashT=d.dash?.1:0;f.block=!!d.blk;
  f.climb=(d.cl!=null&&d.cl>=0&&DU_POLES[d.cl])?DU_POLES[d.cl]:null;
  f.n=q.n;f.c=q.c;f.r=q.r;f.lk=q.lk;f._pvFig=1;
  const k=Math.min(1,dt*12);f.x+=(tx-f.x)*k;f.y+=(ty-f.y)*k;
  /* värdens bottar följer med i värdens presence */
  if(Array.isArray(d.bots)&&DU.host!==myId()){
   const bots=DU.fighters.filter(b=>b.bot);
   d.bots.forEach((bd,i)=>{const b=bots[i];if(!b)return;
    b.tx=bd.x;b.ty=bd.y;b.dir=bd.dir;b.dead=!!bd.dead;b.hp=bd.hp;b.wk=bd.wk||0;
    b.air=!!bd.air;b.invis=bd.inv?1:0;b.shield=bd.sh?1:0;b.item=bd.it||null;
    b.dashT=bd.dash?.1:0;b.block=!!bd.blk;
    b.climb=(bd.cl!=null&&bd.cl>=0&&DU_POLES[bd.cl])?DU_POLES[bd.cl]:null;
    b.x+=(bd.x-b.x)*k;b.y+=(bd.y-b.y)*k})}}}

/* ---------- steg ---------- */
function duStep(dt){duNet();duQueueTick();
 if(!DU.on)return;
 duSendPresence();duSyncPeers(dt);
 DU.msgT=Math.max(0,DU.msgT-dt);DU.shake=Math.max(0,DU.shake-dt);
 for(const p of DU.parts){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=700*dt}
 DU.parts=DU.parts.filter(p=>p.t>0);
 if(DU.phase==='count'){DU.phaseT-=dt;
  if(DU.phaseT<=0){DU.phase='fight';say('⚔️ Slåss!')}duHud();return}
 if(DU.phase==='roundEnd'||DU.phase==='matchEnd'){DU.phaseT-=dt;
  if(DU.phaseT<=0){if(DU.phase==='matchEnd')duExit();else duNewRound()}
  duHud();return}
 /* power-up-spawn: deterministisk (seed ur match+runda) så alla ser samma */
 DU.spawnT-=dt;if(DU.spawnT<=0){DU.spawnT=5+rng()*3;duSpawnItem()}
 for(const it of DU.items){if(it.gone)continue;
  it.t=(it.t||0)+dt;
  /* såpbubbla: sjunker först, stiger sedan, gungar i sidled */
  it.vy+=Math.sin(it.t*2.1)*560*dt;
  it.vy=Math.max(-175,Math.min(175,it.vy));
  it.vx+=Math.sin(it.t*1.3+2)*60*dt;
  it.vx=Math.max(-230,Math.min(230,it.vx));
  if(Math.abs(it.vx)<95)it.vx=Math.sign(it.vx||1)*95;
  it.x+=it.vx*dt;it.y+=it.vy*dt;
  if(it.x<26){it.x=26;it.vx=Math.abs(it.vx)}
  if(it.x>AW-26){it.x=AW-26;it.vx=-Math.abs(it.vx)}
  if(it.y<26){it.y=26;it.vy=Math.abs(it.vy)}
  if(it.y>LAVA_Y-24){it.y=LAVA_Y-24;it.vy=-Math.abs(it.vy)-40} /* studsar på gropen */
  for(const pl of DU.plats){if(!pl.alive)continue;
   if(it.x>pl.x-14&&it.x<pl.x+pl.w+14&&it.y>pl.y-20&&it.y<pl.y+pl.h+16){
    if(it.vy>0&&it.y<pl.y+4){it.y=pl.y-20;it.vy=-Math.max(Math.abs(it.vy)*.85,110)}
    else if(it.vy<0&&it.y>pl.y+pl.h-4){it.y=pl.y+pl.h+16;it.vy=Math.max(Math.abs(it.vy)*.85,110)}
    else it.vx=-it.vx}}}
 const me=duMe(),pad=duPad();
 for(const f of DU.fighters){if(f.dead)continue;
  if(f.peer)continue; /* andra spelare: presence styr */
  if(f.bot&&DU.host!==myId())continue; /* värden simulerar bottarna */
  let input;
  if(f.me){const joyX=DU.joy.x;
   const dir=(joyX>.12?1:joyX<-.12?-1:0)||
    ((DU.keys.right?1:0)-(DU.keys.left?1:0))||pad.dir;
   input={dir,analog:Math.abs(joyX)>.12?Math.abs(joyX):Math.abs(pad.ax||0)>.2?Math.abs(pad.ax):1,
    up:!!(DU.keys.up||DU.joy.y<-.35||pad.up),down:!!(DU.keys.down||DU.joy.y>.35||pad.down),
    jump:!!(DU.keys.jump||DU.touch.jump||pad.jump),
    dash:!!(DU.keys.dash||DU.touch.dash||pad.dash),
    block:!!(DU.keys.block||DU.touch.block||pad.block),
    use:!!(DU.keys.use||DU.touch.use||pad.use)}}
  else input=duBotThink(f,dt);
  duMove(f,input,dt);
  /* plocka power-up */
  for(const it of DU.items){if(it.gone)continue;
   if(Math.abs(f.x+14-it.x)<38&&Math.abs(f.y+26-it.y)<52)duPickup(f,it)}}
 /* skott */
 for(const s of DU.shots){s.x+=s.vx*dt;
  if(s.x<-40||s.x>AW+40){s.gone=1;continue}
  for(const pl of DU.plats)if(pl.alive&&s.x>pl.x&&s.x<pl.x+pl.w&&
   s.y>pl.y&&s.y<pl.y+pl.h){s.gone=1;break}
  if(s.gone||s.remote)continue;
  for(const f of DU.fighters){if(f.dead||f.team===s.team)continue;
   if(Math.abs(f.x+14-s.x)<20&&s.y>f.y&&s.y<f.y+f.h){
    s.gone=1;duHitTarget(s.owner||{name:s.from},f,34,560,Math.sign(s.vx));break}}}
 DU.shots=DU.shots.filter(s=>!s.gone);
 /* minor */
 for(const m of DU.mines){m.arm-=dt;if(m.arm>0)continue;
  for(const f of DU.fighters){if(f.dead||f.team===m.team)continue;
   if(Math.hypot(f.x+14-m.x,f.y+f.h-m.y)<44){m.gone=1;
    if(f.me||f.bot)duApplyHit(f,{dmg:30,kb:620,dir:f.x+14>=m.x?1:-1,from:m.from});
    else duHitTarget({name:m.from},f,30,620,f.x+14>=m.x?1:-1);
    duBurst(m.x,m.y,'#ffb35a',20);snd2('boom');break}}}
 DU.mines=DU.mines.filter(m=>!m.gone);
 /* rundslut */
 const a0=duAlive(0),a1=duAlive(1);
 if(a0===0||a1===0){const win=a0>0?0:1;
  if(a0===0&&a1===0)say('Oavgjort runda!');
  else{DU.score[win]++;
   say((win===DU.team?'🏆 Ditt lag':'Motståndarlaget')+' tar rundan! '+DU.score[0]+' – '+DU.score[1])}
  if(DU.score[0]>=3||DU.score[1]>=3){DU.phase='matchEnd';DU.phaseT=4;
   const won=DU.score[DU.team]>=3;
   say(won?'🎉 SEGER! '+DU.score[0]+' – '+DU.score[1]:'💀 Förlust '+DU.score[0]+' – '+DU.score[1]);
   if(won){hero.gold+=150;dirty=1;try{gainXp(60)}catch(e){}
    try{save()}catch(e){}snd2('pvgoal')}}
  else{DU.phase='roundEnd';DU.phaseT=2.6}}
 duHud()}
function duRtcHud(){if(!DU.fighters.some(f=>f.peer))return '';
 const v=window.__rtcVal;
 if(v&&Date.now()-v.at<6000)return ' · <span style="color:'+v.color+'">RTC '+v.ms+' ms</span>';
 return ' · <span style="color:#ffd76a">RTC kopplar…</span>'}
function duHud(){const hud=ui&&ui.querySelector('#duHud');if(!hud)return;
 const me=duMe();
 hud.innerHTML='🍡 '+DU.size+'v'+DU.size+' · Runda '+DU.round+
  ' · <span style="color:#7dd8ff">'+DU.score[0]+'</span> – <span style="color:#ff9a9a">'+DU.score[1]+'</span>'+
  (me&&me.item?' · '+ITEMS[me.item].icon+' '+ITEMS[me.item].n+(me.item==='gun'?' ×'+me.ammo:''):'')+
  duRtcHud()+
  (DU.phase==='count'?'<br>Startar om '+Math.ceil(DU.phaseT)+'…':'')}

/* ---------- tangenter ---------- */
const KEYMAP={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',
 Space:'jump',ArrowUp:'up',KeyW:'up',ShiftLeft:'dash',ShiftRight:'dash',
 KeyF:'block',KeyS:'down',ArrowDown:'down',KeyE:'use',KeyJ:'use',KeyX:'use'};
addEventListener('keydown',e=>{if(!DU.on)return;
 if(e.code==='Escape'){duExit();return}
 const k=KEYMAP[e.code];if(!k)return;
 e.preventDefault();e.stopPropagation();
 if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
 const me=duMe();
 if(me){if(k==='jump'&&!DU.keys.jump){me.buf=.12;me.touchJump=false}
  if(k==='dash'&&!DU.keys.dash)me.dashBuf=.12;
  if(k==='use'&&!DU.keys.use)me.useBuf=.15}
 DU.keys[k]=true},true);
addEventListener('keyup',e=>{if(!DU.on)return;const k=KEYMAP[e.code];
 if(k){e.preventDefault();e.stopPropagation();DU.keys[k]=false}},true);
addEventListener('blur',()=>{DU.keys={};DU.touch={};if(DU.joyReset)DU.joyReset()});

/* ---------- ritning ---------- */
function duDraw(now){const tm=now/1000;
 const vw=innerWidth,vh=innerHeight,sc=Math.min(vw/AW,vh/AH);
 g.save();g.setTransform(DPR,0,0,DPR,0,0);
 const grad=g.createLinearGradient(0,0,0,vh);
 grad.addColorStop(0,'#07040c');grad.addColorStop(.6,'#0d0714');grad.addColorStop(1,'#160a18');
 g.fillStyle=grad;g.fillRect(0,0,vw,vh);
 g.translate((vw-AW*sc)/2,(vh-AH*sc)/2);g.scale(sc,sc);
 if(DU.shake>0)g.translate((Math.random()-.5)*DU.shake*26,(Math.random()-.5)*DU.shake*26);
 /* bakgrund: torn + måne */
 g.fillStyle='#ffe9f4';g.beginPath();g.arc(1080,110,44,0,7);g.fill();
 g.fillStyle='rgba(20,8,24,.75)';
 for(let i=-4;i<11;i++){const x=i*200-40,h=180+((Math.abs(i)*67)%140);
  g.fillRect(x,AH-h-60,110,h+60);
  g.beginPath();g.moveTo(x-8,AH-h-60);g.lineTo(x+55,AH-h-130);g.lineTo(x+118,AH-h-60);g.fill()}
 /* marshmallowgrop som originalet: rosa med vit skumkant */
 const lg=g.createLinearGradient(0,LAVA_Y,0,AH);
 lg.addColorStop(0,'#ffd7ec');lg.addColorStop(.25,'#ff9ad5');lg.addColorStop(1,'#e56bb0');
 g.fillStyle=lg;g.fillRect(-2400,LAVA_Y,AW+4800,AH-LAVA_Y+400);
 g.fillStyle='#fff0f8';
 for(let i=0;i<40;i++){const x=-200+i*44+Math.sin(tm*1.6+i*1.7)*7;
  g.beginPath();g.arc(x,LAVA_Y+4+Math.sin(tm*2+i)*3,26,Math.PI,0);g.fill()}
 g.fillStyle='rgba(255,255,255,.35)';
 for(let i=0;i<18;i++){const x=((i*113+Math.sin(tm+i)*14)%AW+AW)%AW;
  g.beginPath();g.ellipse(x,LAVA_Y+30+((i*29)%36),20+((i*13)%24),5,0,0,7);g.fill()}
 g.font='800 20px system-ui';g.textAlign='center';g.fillStyle='rgba(90,10,50,.75)';
 g.fillText('🍡',AW/2,LAVA_Y+40);g.textAlign='left';
 /* plattformar: grå segment med taggar undertill, som originalet */
 for(const pl of DU.plats){if(!pl.alive)continue;
  g.fillStyle=pl.ind?'#3d3d46':'#55555f';g.fillRect(pl.x,pl.y,pl.w,pl.h);
  g.fillStyle='#8a8a96';g.fillRect(pl.x,pl.y,pl.w,4);
  g.fillStyle='#2c2c34';
  for(let x=pl.x+6;x<pl.x+pl.w-4;x+=14){g.beginPath();
   g.moveTo(x,pl.y+pl.h);g.lineTo(x+5,pl.y+pl.h+8);g.lineTo(x+10,pl.y+pl.h);g.fill()}}
 /* stänger mellan nivåerna */
 for(const p of DU_POLES){
  g.strokeStyle='#c9862a';g.lineWidth=4;
  g.beginPath();g.moveTo(p.x,p.top-14);g.lineTo(p.x,p.bot);g.stroke();
  g.strokeStyle='rgba(255,210,130,.8)';g.lineWidth=1.6;
  g.beginPath();g.moveTo(p.x-1,p.top-14);g.lineTo(p.x-1,p.bot);g.stroke();
  g.fillStyle='#9a9aa6';g.beginPath();g.arc(p.x,p.top-18,7,0,7);g.fill();
  g.fillStyle='#c9c9d4';g.beginPath();g.arc(p.x-2,p.top-20,2.6,0,7);g.fill()}
 /* avfyrningsställen för bubblan: vänster, mitten, höger */
 for(const L of DU_LAUNCH){
  g.fillStyle='#3a1a36';g.strokeStyle='#ff9ad5';g.lineWidth=2;
  g.beginPath();g.arc(L.x,L.y,17,0,7);g.fill();g.stroke();
  g.font='15px system-ui';g.textAlign='center';g.fillText('🍡',L.x,L.y+5);g.textAlign='left'}
 /* items */
 for(const it of DU.items){if(it.gone)continue;
  const wob=Math.sin(tm*5+it.x*.05)*2;
  g.fillStyle='rgba(190,225,255,.13)';g.beginPath();g.arc(it.x,it.y,24+wob*.4,0,7);g.fill();
  g.strokeStyle='rgba(210,240,255,.75)';g.lineWidth=2;g.stroke();
  g.fillStyle='rgba(255,255,255,.75)';
  g.beginPath();g.arc(it.x-9,it.y-11,4.5,0,7);g.fill();
  g.font='22px system-ui';g.textAlign='center';
  g.fillText(ITEMS[it.kind].icon,it.x,it.y+8);g.textAlign='left'}
 /* minor */
 for(const m of DU.mines){g.font='20px system-ui';g.textAlign='center';
  g.fillText('💣',m.x,m.y-2);g.textAlign='left';
  if(m.arm<=0&&Math.floor(tm*6)%2){g.fillStyle='#ff3a3a';
   g.beginPath();g.arc(m.x,m.y-16,3.5,0,7);g.fill()}}
 /* skott */
 g.strokeStyle='#ffe98a';g.lineWidth=3;
 for(const s of DU.shots){g.beginPath();g.moveTo(s.x-Math.sign(s.vx)*16,s.y);
  g.lineTo(s.x,s.y);g.stroke()}
 /* fighters */
 for(const f of DU.fighters){if(f.dead)continue;
  if(f.invis>0&&f.team!==DU.team)continue; /* osynlig för motståndare */
  g.save();
  if(f.invis>0)g.globalAlpha=.35;
  const squash=f.landT>0?.86:1;
  g.translate(f.x+14,f.y+f.h);g.scale(1.18,1.18*squash);
  if(f.dashT>0)g.rotate(f.dir*.5);
  else if(!f.ground&&!f.air)g.rotate(Math.max(-.2,Math.min(.2,f.vy*.00016*f.dir)));
  g.translate(-(f.x+14),-(f.y+f.h));
  let lk;
  if(f.me){lk=Object.assign({},LK,{ap:hero.app})}
  else lk=Object.assign({},f.lk||{});
  delete lk.mo;delete lk.fo;delete lk.st;delete lk.em;delete lk.cp;delete lk.rl;delete lk.sk;delete lk.sw;
  if(f.me){P._backAt=tm-10;P._backBlend=1;P._backTick=tm}
  drawHero(f.x+14,f.y+f.h,f.c,f.r,lk,f.dir>0?0:Math.PI,
   (f.air||!f.ground)?f.wk+.9:f.wk,0,0,0,0,tm,f.me?P:f);
  g.restore();
  if(f.shield>0){g.strokeStyle='rgba(125,216,255,.9)';g.lineWidth=3;
   g.beginPath();g.arc(f.x+14,f.y+26,40,0,7);g.stroke();
   g.fillStyle='rgba(125,216,255,.14)';g.fill()}
  if(f.block){g.fillStyle='rgba(120,200,255,.20)';g.beginPath();
   g.moveTo(f.x+14,f.y+26);
   g.arc(f.x+14,f.y+26,42,f.dir>0?-.95:Math.PI-.95,f.dir>0?.95:Math.PI+.95);
   g.closePath();g.fill();g.font='800 15px system-ui';g.textAlign='center';
   g.fillText('🛡',f.x+14+f.dir*40,f.y+30);g.textAlign='left'}
  /* namn + hp + lagfärg */
  g.font='800 13px system-ui';g.textAlign='center';g.lineWidth=4;
  g.strokeStyle='rgba(0,0,0,.7)';
  const lbl=f.name+(f.me?' (du)':'');
  g.strokeText(lbl,f.x+14,f.y-22);
  g.fillStyle=f.team===0?'#aee6ff':'#ffb3b3';g.fillText(lbl,f.x+14,f.y-22);
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(f.x-6,f.y-18,40,6);
  g.fillStyle=f.hp>35?'#7dff8a':'#ff5a5a';
  g.fillRect(f.x-5,f.y-17,38*Math.max(0,f.hp)/100,4);
  if(f.item){g.font='16px system-ui';g.fillText(ITEMS[f.item].icon,f.x+14,f.y-34)}
  g.textAlign='left'}
 for(const p of DU.parts){g.globalAlpha=Math.max(0,p.t*1.6);g.fillStyle=p.c;
  g.beginPath();g.arc(p.x,p.y,3.4,0,7);g.fill()}
 g.globalAlpha=1;
 if(DU.phase==='count'){g.font='900 90px Cinzel,serif';g.textAlign='center';
  g.lineWidth=8;g.strokeStyle='rgba(0,0,0,.7)';
  g.strokeText(Math.ceil(DU.phaseT),AW/2,AH/2);
  g.fillStyle='#ffd7ec';g.fillText(Math.ceil(DU.phaseT),AW/2,AH/2);g.textAlign='left'}
 if(DU.msgT>0){g.font='800 26px Cinzel,serif';g.textAlign='center';
  g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.65)';
  g.strokeText(DU.msg,AW/2,134);g.fillStyle='#ffeef7';g.fillText(DU.msg,AW/2,134);
  g.textAlign='left'}
 g.restore()}

/* ---------- frame-loop ---------- */
const _upd=update;update=function(dt,now){
 if(DU.on||DU.queue){duStep(Math.min(dt,.033));if(DU.on)return}
 return _upd.apply(this,arguments)};
const _dr=draw;draw=function(now){if(DU.on){duDraw(now);return}
 return _dr.apply(this,arguments)};
setInterval(()=>{try{duNet();if(DU.queue&&!DU.on)duQueueTick()}catch(e){}
 /* canvas-vakt: backing store ska alltid matcha innerWidth/Height x DPR,
    annars svart band (iOS verktygsfält/fullskärm utan resize-event) */
 try{if(typeof cv!=='undefined'&&typeof DPR!=='undefined'&&hero&&
   (cv.width!==Math.round(innerWidth*DPR)||cv.height!==Math.round(innerHeight*DPR)))resize()}catch(e){}},1000);
try{if(window.visualViewport)visualViewport.addEventListener('resize',()=>requestAnimationFrame(()=>{try{resize()}catch(e){}}))}catch(e){}
})();
