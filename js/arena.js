/* Mörkervalv · arena.js — arena 1v1: kö, matchning, arenabot
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
/* =================== Arena 1 mot 1: kö, matchning, kolosseum med grindar och strid till döden =================== */
Object.assign(ZN,{ar1:'Kolosseum'});ZLV.ar1=[1,60];PCOL.ar1='#ffb84a';PAL.ar1=Object.assign({},PAL.oken||PAL.stad,{fog:.15});
GEN11.ar1=(Z,R,carve,P2)=>{const N=Z.N,M=Z.M,n=30;M.fill(1);const set=(x,y)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=0};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x+.5-15,y+.5-15)<=10.2)set(x,y);
 for(let y=13;y<=17;y++)for(let x=1;x<=3;x++){set(x,y);set(n-1-x,y)}for(let y=14;y<=16;y++){set(4,y);set(n-5,y)}
 Z.portals=[];Z.sx=AR_SPAWN_W.x;Z.sy=AR_SPAWN_W.y;for(let k=0;k<16;k++){const a=k/16*6.28;Z.torches.push({x:(15+Math.cos(a)*10.6)*T,y:(15+Math.sin(a)*10.6)*T,post:1})}
 Z.gates=[{x:4,y0:14,y1:16},{x:n-5,y0:14,y1:16}];Z.fb=new Set();for(let y=0;y<n;y++)for(let x=0;x<n;x++){const d=Math.hypot(x+.5-15,y+.5-15);if(d>10.2&&d<=14.9&&M[y*N+x]===1){M[y*N+x]=0;Z.fb.add(y*N+x)}}for(const gt of Z.gates)for(let y=gt.y0;y<=gt.y1;y++)Z.fb.add(y*N+gt.x)};
const arE=(k,o)=>{try{if(room&&room.emit)room.emit(k,o).catch(()=>{})}catch(e){}};
const AR={q:0,qT:0,QL:new Map(),pend:null,m:null,on:0,bot:null};
function arRec(){hero.ar1=hero.ar1||{w:0,l:0,r:1000};return hero.ar1}
{const _fh=fixHero;fixHero=function(h){const n=_fh(h);if(n&&h&&h.ar1&&typeof h.ar1==='object')n.ar1={w:Math.max(0,num(h.ar1.w)|0),l:Math.max(0,num(h.ar1.l)|0),r:Math.max(0,Math.min(5000,num(h.ar1.r)|0))||1000};return n}}
// eget kolosseum för varje match
function arZone(key){if(ZONES[key])return ZONES[key];for(const k in ZONES)if(k.startsWith('ar1:')&&(!Z||Z.z!==k))delete ZONES[k];const base=genZone('ar1');try{postGen(base)}catch(e){}base.z=key;ZN[key]='Kolosseum';ZLV[key]=[1,60];PCOL[key]=PCOL.ar1;PAL[key]=PAL.ar1;ZONES[key]=base;return base}
const arIn=()=>!!(Z&&String(Z.z).startsWith('ar1:'));
// nätverk
let arNetOn=0;
function arNet(){if(arNetOn||!room||!room.on)return;arNetOn=1;try{
 room.on('arq',m=>{if(m.sameTab)return;const d=m.data||{};if(d.q)AR.QL.set(m.peer,{t:num(d.t),n:clean(d.n||'').slice(0,16),l:num(d.l)|0,seen:performance.now()});else AR.QL.delete(m.peer)},()=>{});
 room.on('arm',m=>{const d=m.data||{};if(m.sameTab||d.to!==myLab||!hero)return;if(!AR.q||AR.pend||AR.m){arE('ara',{to:m.peer,mid:d.mid,ok:0});return}const q=AR.QL.get(m.peer)||{};AR.pend={mid:String(d.mid).slice(0,24),w:m.peer,n:clean(d.n||q.n||'Någon').slice(0,16),l:num(d.l)|0,side:1,exp:performance.now()+10000,me:0,them:0};arPop()},()=>{});
 room.on('ara',m=>{const d=m.data||{};if(m.sameTab||d.to!==myLab||!AR.pend||AR.pend.mid!==d.mid)return;if(!d.ok){arCancel('Matchningen avbröts · du står kvar i kön',true);return}AR.pend.them=1;arTry()},()=>{});
 room.on('arw',m=>{const d=m.data||{};if(m.sameTab||d.to!==myLab||!AR.m||AR.m.mid!==d.mid)return;arEnd(true)},()=>{})}catch(e){}}
function arJoin(){if(AR.q)return;if(P.party&&P.party.mem.length>1){}AR.q=1;AR.qT=Date.now();AR.qS=0;arNet();msg('Du står i kön till Arena 1 mot 1');arBeat()}
function arLeave(silent){if(!AR.q)return;AR.q=0;arE('arq',{q:0});if(!silent)msg('Du lämnade arenakön')}
function arBeat(){if(!AR.q||!room)return;arE('arq',{q:1,t:AR.qT,n:hero.name,l:hero.lvl})}
// matchning: den med lägst id föreslår matchen
function arMatchTick(){const n=performance.now();for(const [id,v] of AR.QL)if(n-v.seen>7000||!peers.has(id))AR.QL.delete(id);
 if(!AR.q||AR.pend||AR.m)return;const c=[...AR.QL.entries()].sort((a,b)=>a[1].t-b[1].t)[0];if(!c)return;const [id,v]=c;if(String(myLab)<String(id)){const mid=Date.now().toString(36)+Math.random().toString(36).slice(2,6);AR.pend={mid,w:id,n:v.n||'Någon',l:v.l,side:0,exp:n+10000,me:0,them:0};arE('arm',{to:id,mid,n:hero.name,l:hero.lvl});arPop()}}
// rutan: vill du slåss?
let arBox=null;
function arPop(){const p=AR.pend;if(!p)return;
 /* arenan går genom samma kö/ruta som alla inbjudningar (Robin 2026-12-31);
    10 s = brådskande, går före långa inbjudningar och öppen panel */
 askEnqueue({key:'arena',exp:Date.now()+Math.max(0,p.exp-performance.now()),total:10000,
  valid:()=>!!AR.pend,expire:()=>arCancel(AR.pend&&AR.pend.me?'Motståndaren svarade inte':'Tiden gick ut'),
  render:(T2,B)=>{T2.textContent='Arena 1 mot 1';
   B.append(Pp('Vill du slåss mot '+p.n+' (nivå '+p.l+')?',''),el('div',{className:'row'},
    Bt('Ja, slåss!',()=>{if(!AR.pend)return;AR.pend.me=1;arE('ara',{to:AR.pend.w,mid:AR.pend.mid,ok:1});
     const r=$('#askBox .mnb .row');if(r)r.replaceChildren(el('div',{textContent:'Väntar på '+AR.pend.n+' …'}));arTry()},'gold'),
    Bt('Nej',()=>{if(!AR.pend)return;arE('ara',{to:AR.pend.w,mid:AR.pend.mid,ok:0});AR.pend=null;arClose();arLeave()})))}});
 try{snd('warn')}catch(e){}}
function arClose(){askResolve('arena');if(arBox){arBox.remove();arBox=null}}
function arCancel(t,keep){if(AR.pend&&!AR.pend.me&&!keep)arLeave(true);AR.pend=null;arClose();if(t)msg(t)}
function arTry(){const p=AR.pend;if(!p||!p.me||!p.them)return;AR.pend=null;arClose();AR.q=0;arE('arq',{q:0});arStart({mid:p.mid,opp:p.w,n:p.n,side:p.side})}
// matchen börjar
function arStart(o){const key='ar1:'+o.mid;const Zn=arZone(key);const back={z:Z.z,x:P.x,y:P.y};AR.m={mid:o.mid,opp:o.opp,n:o.n,side:o.side,open:performance.now()+30000,state:'wait',back,bot:o.bot||null,gone:0};
 const _sp=o.side?AR_SPAWN_E:AR_SPAWN_W,sx=_sp.x,sy=_sp.y;travel(key,{x:sx,y:sy});if(typeof blocked==='function'&&blocked(P.x,P.y,P.r)){P.x=_sp.x;P.y=_sp.y;}P.hp=S.mhp;P.mp=S.mmp;P.db={};P.stealth=false;P.vanishUntil=0;P.stCdUntil=0;P.cmbUntil=0;P._inCombat=false;P.acd=[0,0,0,0,0];P.scd=0;P.face=o.side?Math.PI:0;for(const gt of Zn.gates)for(let y=gt.y0;y<=gt.y1;y++)Zn.fb.add(y*Zn.N+gt.x);
 msg('Arena 1 mot 1 mot '+o.n);if(o.bot)arSpawnBot(Zn,o.bot)}
function arOpen(){const m=AR.m;if(!m||m.state!=='wait')return;m.state='fight';Z.fb&&Z.gates&&Z.gates.forEach(gt=>{for(let y=gt.y0;y<=gt.y1;y++)Z.fb.delete(y*Z.N+gt.x)});if(!m.bot)P.duel={with:m.opp,n:m.n,ar:1};else for(const b of mobs)if(b.arb){b.aggro=1;b.hx=15*T;b.hy=15*T;b.hold=0}try{snd('boss')}catch(e){}addShake(6)}
function arEnd(win){const m=AR.m;if(!m||m.state==='done')return;m.state='done';P.duel=null;const r=arRec();if(!m.bot){if(win){r.w++;r.r+=15}else{r.l++;r.r=Math.max(0,r.r-10)}}dirty=1;
 m.res=win;m.endT=performance.now();msg(win?'Seger! Du besegrade '+m.n+(m.bot?'':' · rating '+r.r):'Du föll mot '+m.n+(m.bot?'':' · rating '+r.r));try{snd(win?'lvl':'die')}catch(e){}
 setTimeout(()=>{const b=m.back;AR.m=null;mobs=mobs.filter(x=>!x.arb);if(arIn()){travel(b&&okZ(b.z)?b.z:'stad',b&&okZ(b.z)?{x:b.x,y:b.y}:{});P.hp=S.mhp;P.mp=S.mmp}if(P.dead>0){P.dead=0;P.hp=S.mhp}},5000)}
// förlust: du dog i arenan
{const _dl=duelLost;duelLost=function(){const ar=P.duel&&P.duel.ar;if(!ar)return _dl.apply(this,arguments);const m=AR.m;P.duel=null;if(m&&room)arE('arw',{to:m.opp,mid:m.mid});P.hp=0;P.dead=6;P.db={};arEnd(false)}}
{const _di=die;die=function(pvp){if(arIn()&&AR.m){if(AR.m.state==='done')return;P.hp=0;P.dead=6;P.db={};if(!AR.m.bot&&room)arE('arw',{to:AR.m.opp,mid:AR.m.mid});arEnd(false);return}return _di.apply(this,arguments)}}
// varje bildruta
function arTick(dt){if(!hero)return;arNet();const n=performance.now();AR.bt=(AR.bt||0)-dt;if(AR.bt<=0){AR.bt=2.5;arBeat()}arMatchTick();
 if(AR.pend&&(AR.pend.exp-n)<=0&&!(typeof askCur!=='undefined'&&askCur&&askCur.key==='arena'))arCancel(AR.pend.me?'Motståndaren svarade inte':'Tiden gick ut')
 const m=AR.m;if(!m)return;if(!arIn()){if(m.state!=='done'){AR.m=null;P.duel=null}return}
 if(m.state==='wait'&&n>=m.open)arOpen();
 if(m.state==='wait')arWaitClamp();
 if(!m.bot&&m.state!=='done'){const q=peers.get(m.opp);if(!q||q.z!==Z.z){m.gone+=dt;if(m.gone>8){msg(m.n+' lämnade arenan');arEnd(true)}}else m.gone=0}
 mobs=mobs.filter(x=>x.arb);if(m.bot&&m.bref&&!m.bref.dead&&m.bref.hp>0&&!mobs.includes(m.bref))mobs.push(m.bref);if(m.bot){const b=m.bref;if(b&&(b.dead||b.hp<=0)&&m.state!=='done')arEnd(true)}
}
{const _u2=update;update=function(dt){try{_u2.apply(this,arguments)}finally{try{arTick(dt||0)}catch(e){}}}}
// motståndaren blir fiende när grindarna öppnats (skadan går via duellsystemet)
// HUD: nedräkning och status
{const _dw=drawWeather;drawWeather=function(){_dw.apply(this,arguments);try{const t=[];const n=performance.now();
 if(AR.q&&!AR.m){const s=Math.floor((Date.now()-AR.qT)/1000);t.push(['I kön · Arena 1 mot 1 · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),'#ffcf6a',13])}
 const m=AR.m;if(m&&arIn()){if(m.state==='wait'){const s=Math.ceil((m.open-n)/1000);t.push(['Grindarna öppnas om '+s,'#ffcf6a',s<=5?30:20])}else if(m.state==='fight'&&n-m.open<1500)t.push(['STRID!','#ff5a3a',40]);else if(m.state==='done')t.push([m.res?'SEGER':'FÖRLUST',m.res?'#9fe39a':'#ff5a5a',40])}
 g.save();g.textAlign='center';let y=Math.max(150,H*.36);for(const [s,c,fs] of t){g.font='800 '+fs+'px Cinzel,serif';g.lineWidth=Math.max(4,fs/5);g.strokeStyle='#000';g.strokeText(s,W/2,y);g.fillStyle=c;g.fillText(s,W/2,y);y+=fs+8}g.restore()}catch(e){}}}
// kolosseumets utseende: sandmönster, läktare och fällgaller
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);if(!arIn())return;try{arStands(tm);const cx=15*T,cy=15*T;g.save();g.strokeStyle='rgba(120,80,40,.35)';g.lineWidth=3;g.beginPath();g.ellipse(cx,cy,3*T,3*T,0,0,7);g.stroke();g.beginPath();g.ellipse(cx,cy,7*T,7*T,0,0,7);g.stroke();
  g.strokeStyle='rgba(120,30,20,.35)';g.lineWidth=6;for(const a of [.8,-.8]){g.beginPath();g.moveTo(cx-Math.cos(a)*1.8*T,cy-Math.sin(a)*1.8*T);g.lineTo(cx+Math.cos(a)*1.8*T,cy+Math.sin(a)*1.8*T);g.stroke()}
  g.fillStyle='rgba(90,20,15,.25)';g.beginPath();g.arc(cx,cy,.9*T,0,7);g.fill();g.restore()}catch(e){}}}
function arStands(tm){const cx=15*T,cy=15*T,R0=10.35*T,R1=14.5*T;g.save();
 // läktare i ringar
 for(let k=0;k<5;k++){const r=R0+k*(R1-R0)/5;g.strokeStyle=k%2?'#7a6450':'#8a7258';g.lineWidth=(R1-R0)/5;g.beginPath();g.arc(cx,cy,r+(R1-R0)/10,0,7);g.stroke()}
 g.strokeStyle='#4a3a2c';g.lineWidth=4;g.beginPath();g.arc(cx,cy,R0,0,7);g.stroke();
 // yttermur: heldragen stenkant runt hela arenan (samma radier som 3D-muren: 15,0–16,2 rutor)
 g.strokeStyle='#6a5a48';g.lineWidth=1.2*T;g.beginPath();g.arc(cx,cy,15.6*T,0,7);g.stroke();
 g.strokeStyle='#3a2e24';g.lineWidth=3;g.beginPath();g.arc(cx,cy,16.2*T,0,7);g.stroke();
 // publik
 for(let k=0;k<4;k++){const r=R0+(k+.5)*(R1-R0)/5,n=Math.round(r/18);for(let i=0;i<n;i++){const a=i/n*6.283+k*.3;if(Math.abs(Math.cos(a))>.93&&Math.abs(Math.sin(a))<.25)continue;const h=(i*7+k*13)%5,bob=Math.sin(tm*(3+h)+i)*1.6*(AR.m&&AR.m.state==='fight'?1.8:.6),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;
  g.fillStyle=['#8a3a2a','#3a5a8a','#6a6a3a','#5a3a6a','#8a6a3a'][h];g.beginPath();g.ellipse(x,y+2+bob*.3,5,6,0,0,7);g.fill();g.fillStyle='#d8b088';g.beginPath();g.arc(x,y-5+bob,3.6,0,7);g.fill()}}
 // valv och pelare i yttermuren
 for(let i=0;i<24;i++){const a=i/24*6.283,x=cx+Math.cos(a)*(R1+.5*T),y=cy+Math.sin(a)*(R1+.5*T);g.fillStyle='#6a5442';g.fillRect(x-8,y-22,16,30);g.fillStyle='#2a1e16';g.beginPath();g.moveTo(x-5,y+8);g.lineTo(x-5,y-10);g.arc(x,y-10,5,Math.PI,0);g.lineTo(x+5,y+8);g.fill()}
 // baner över grindarna
 for(const s of [-1,1]){const x=cx+s*(R0+4),y=cy-T*1.6;g.fillStyle=s<0?'#8a1a22':'#1a3a7a';g.fillRect(x-7,y,14,26);g.beginPath();g.moveTo(x-7,y+26);g.lineTo(x,y+33);g.lineTo(x+7,y+26);g.fill();g.fillStyle='#d9a441';g.beginPath();g.arc(x,y+11,3.5,0,7);g.fill()}
 g.restore()}
// Grinden: ett delat fallgaller som glider isär — övre halvan upp i väggen, nedre ner i
// väggen — i stället för att hela gallret lyfts rakt upp i luften (där blev en bit av det
// kvar svävande ovanför öppningen under hela matchen). Vid k=0 är gallret helt och ser ut
// som förut (delningen syns inte: stängerna möts mitt i, ingen tvärslå ligger på delningen);
// vid k=1 har båda halvorna glidit ur öppningen och klippts bort av väggen. Samma för båda grindarna.
function arDrawGate(gt,k){const gx=gt.x*T,gy0=gt.y0*T,gy1=(gt.y1+1)*T,ym=(gy0+gy1)/2,up=k*(ym-gy0+10),dn=k*(gy1+10-ym);
 const bars=(y0,y1)=>{g.strokeStyle='#3a3430';g.lineWidth=5;for(let i=0;i<4;i++){const xx=gx+6+i*(T-12)/3;g.beginPath();g.moveTo(xx,y0);g.lineTo(xx,y1);g.stroke()}};
 const cross=(y0,y1)=>{g.strokeStyle='#3a3430';g.lineWidth=4;for(let y=gy0+14;y<gy1;y+=22){if(y<y0||y>y1)continue;g.beginPath();g.moveTo(gx+4,y);g.lineTo(gx+T-4,y);g.stroke()}};
 g.save();g.beginPath();g.rect(gx-4,gy0-8,T+8,gy1-gy0+16);g.clip();
 g.save();g.translate(0,-up);g.fillStyle='#2a2420';g.fillRect(gx+2,gy0-6,T-4,6);bars(gy0,ym);cross(gy0,ym);g.restore();
 g.save();g.translate(0,dn);bars(ym,gy1);cross(ym,gy1);g.fillStyle='#5a5048';for(let i=0;i<4;i++){const xx=gx+6+i*(T-12)/3;g.beginPath();g.moveTo(xx-3,gy1);g.lineTo(xx,gy1+8);g.lineTo(xx+3,gy1);g.fill()}g.restore();
 g.restore()}
{const _vw=v5World;v5World=function(tm){_vw.apply(this,arguments);if(!arIn()||!Z.gates)return;try{const n=performance.now(),m=AR.m,k=m&&m.state!=='wait'?Math.min(1,(n-m.open)/900):0;for(const gt of Z.gates)arDrawGate(gt,k)}catch(e){}}}
// Rummen ritas i v5Floor-fasen (UNDER figurerna): v5World körs efter att hjälten ritats, så
// det opaka stengolvet målade över hjälten som stod i rummet — bara huvudet/namnet stack upp
// ovanför rummets överkant. Wrappern ligger efter läktar-wrappern, så rummen täcker läktarringarna
// i rummet som förut, och hjälten ritas ovanpå rummet efteråt.
{const _flAR=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flAR.apply(this,arguments);if(!arIn())return;try{arDrawRooms()}catch(e){}}}
// öva mot bot
const ARBD={latt:[.6,.6,'Lätt'],normal:[1,1,'Normal'],svar:[1.5,1.4,'Svår']};
function arPractice(dk){if(AR.m){msg('Du är redan i en match');return}arLeave(true);const d=ARBD[dk]||ARBD.normal;const cls=arPveCls();arStart({mid:'solo'+Date.now().toString(36),opp:'bot',n:'Arenakämpen ('+d[2]+')',side:0,bot:{dk,cls}})}
function arSpawnBot(Zn,bo){const d=ARBD[bo.dk]||ARBD.normal,race='bask';const m=mkMobFrom(0,Math.max(1,hero.lvl),AR_SPAWN_E.x,AR_SPAWN_E.y,{});
 Object.assign(m,{arb:1,cls:bo.cls,race,lk:Object.assign({ap:fixAp(defAp(race))},{h:'Hjälm',a:'Pansar',w:bo.cls==='rogue'?'Dolk':bo.cls==='dh'?'Glaiv':bo.cls==='paladin'?'Klubba':'Svärd',sh:bo.cls==='krigare'||bo.cls==='paladin'?2:undefined,d2:bo.cls==='rogue'?3:undefined}),n:'Arenakämpen',r:14,el:0,mhp:S.dmg*28*d[0],dmg:S.mhp*.065*d[1]/Math.max(.2,1-S.def/(S.def+60)),sp:150,aggro:0,hold:1});m.hp=m.mhp;mobs.push(m);if(AR.m)AR.m.bref=m}
// botten står still bakom grinden tills den öppnas
{const _u3=update;update=function(){const m=AR.m;let held=[];if(m&&m.bot&&m.state==='wait')for(const b of mobs)if(b.arb){held.push([b,b.x,b.y]);b.aggro=0}_u3.apply(this,arguments);for(const [b,x,y] of held){b.x=x;b.y=y}}}
{const _dm=drawMob;drawMob=function(m,tm){if(m.arb&&m.stealth&&!m.dead)return; /* osynlig arenabot: ingen figur/namnplatta/HP för motståndaren */if(!m.arb)return _dm.apply(this,arguments);const mv=Math.hypot(m.x-(m._px||m.x),m.y-(m._py||m.y))>.3;m._px=m.x;m._py=m.y;const f=Math.atan2(P.y-m.y,P.x-m.x);
 drawHero(m.x,m.y,m.cls,m.race,m.lk,f,mv?1:0,m.lunge>0?m.lunge:0,0,m.hit>0?1:0,m.dead?1:0,tm,m);g.save();g.font='800 12px "Alegreya Sans",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText(m.n,m.x,m.y-90);g.fillStyle='#ff8a6a';g.fillText(m.n,m.x,m.y-90);g.restore();hpBar(m.x,m.y-85,m.hp/m.mhp)}}
// meny och panel
PANELS.ar1=T2=>{T2.textContent='Arena 1 mot 1';const r=arRec();
 pnlB.append(Pp('Ställ dig i kön. När någon annan också köar får ni frågan om ni vill slåss. Svarar båda ja inom 10 sekunder hamnar ni i Kolosseum, i varsitt rum. Efter 30 sekunder öppnas grindarna och ni slåss till döden.',''),
  kv([['Vinster',r.w],['Förluster',r.l],['Rating',r.r],['Spelare i kön just nu',AR.QL.size+(AR.q?1:0)]]),
  el('div',{className:'row'},AR.q?Bt('Lämna kön',()=>{arLeave();renderPnl()},'red'):Bt('Ställ dig i kön',()=>{arJoin();renderPnl()},'gold',!!AR.m)),
  H3('Öva mot bot'),Pp('Träna i Kolosseum mot en datorstyrd kämpe som speglar dig: samma nivå och gearscore ('+gearScore()+'), lika många utlagda talentpoäng som du — i sin egen klass — och förmågorna väljs efter dem. Ger ingen rating.','small'),
  el('div',{className:'row'},...Object.entries(ARBD).map(([k,d])=>Bt(d[2],()=>{closePnl();arPractice(k)},k==='normal'?'gold':'',!!AR.m))))};
{const _mn=PANELS.meny;PANELS.meny=function(T2){_mn.apply(this,arguments);try{const grp=t=>{const v=[...pnlB.querySelectorAll('.mg')].find(x=>x.textContent===t);return v&&v.nextElementSibling};const tile=(ic,n,f)=>el('button',{type:'button',className:'mt',on:f},el('i',{textContent:ic}),el('span',{textContent:n}));
 const pv=grp('PvP och socialt');if(pv)pv.prepend(tile('⚔️',AR.q?'Arena 1v1 · i kön':'Arena 1 mot 1',()=>openPnl('ar1')));
 const mu=grp('Mest använt');if(mu)mu.append(tile('⚔️','Arena',()=>openPnl('ar1')));
 const av=grp('Äventyr');if(av)av.append(tile('📜','Loren',()=>{closePnl();loreShow()}));
 for(const b of [...pnlB.children])if(b.tagName==='BUTTON'&&b.textContent==='Se loren')b.remove()}catch(e){}}}
// den som loggar ut mitt i en arenamatch hamnar i Kronstad nästa gång
{const _ln=locNow;locNow=function(){if(arIn())return hero.loc||null;return _ln.apply(this,arguments)}}

/* =================== Domens slag: flygande hammare i gyllene lågor, går inte att parera, blockera eller undvika =================== */
for(const a of SPN.paladin||[])if(a.n==='Domens slag'){a.range=420;a.dd=8}
BFI.dom=['kors','#ffd25a',0,'Dom'];BFD.dom=()=>'Märkt av ljuset: tar 10 % mer skada från paladinen.';
const DJ=[],DJseen=new Map();
// skadan kommer fram när hammaren träffar
function djFly(x0,y0,tg,dmg,own){const d=Math.hypot(tg.x-x0,tg.y-y0);DJ.push({x0,y0,tg,tx:tg.x,ty:tg.y,t:0,dur:Math.max(.12,Math.min(.45,d/950)),dmg,own,hit:0,ht:0})}
function djImpact(j){const t=j.tg;j.hit=1;if(!j.own)return;combatHit();stealthBreak('attack');if(t.id){if(room){notePvpHit(t.id);room.emit('pvp',{to:t.id,d:Math.round(j.dmg),ub:1}).catch(()=>{})};pop(t.x,t.y-60,Math.round(j.dmg)+'','#ffd25a')}
 else if(!t.dead){hitMob(t,j.dmg,{});if(!t.dead){t.db=t.db||{};t.db.dom={t:8,dps:0,tk:.5};t.domBy=1}}try{sndAt('hammer',t.x,t.y)}catch(e){}addShake(3)}
{const _cd=castAb;castAb=function(ab){if(!ab||ab.n!=='Domens slag')return _cd.apply(this,arguments);const t=arguments[1]||nearest(ab.range||420);if(!t){msg('Inget mål');return false}
 actBreak();P.face=Math.atan2(t.y-P.y,t.x-P.x);const D=dmgNow()*S.abm*(P.stealth?2:1)*(ab.m||3);djFly(P.x,P.y-40,t,D,1);P.djX=[Math.round(P.x),Math.round(P.y-40),Math.round(t.x),Math.round(t.y)];P.djT=performance.now();
 P.hjX=null;paSet('hj');pop(P.x,P.y-74,ab.n,'#ffd25a');return}}
{const _ld=lkFull;lkFull=function(){const o=_ld.apply(this,arguments);if(P.djX&&performance.now()-(P.djT||0)<500)o.dj=P.djX;return o}}
{const _fd=fixLook;fixLook=function(l){const o=_fd(l);if(l&&Array.isArray(l.dj)&&l.dj.length===4&&l.dj.every(v=>Number.isFinite(+v)))o.dj=l.dj.map(Number);return o}}
// märkt av ljuset: 10 % mer skada från dig
{const _hd=hitMob;hitMob=function(m,d,o){if(m&&m.db&&m.db.dom&&m.domBy&&!(o&&o.dot)){const r=_hd.call(this,m,(+d)*1.1,o);return r}return _hd.apply(this,arguments)}}
// går inte att parera, blockera eller undvika
{const _hp=hurtP;hurtP=function(d,pvp,src){if(!P.unav)return _hp.apply(this,arguments);const sv={par:P.par,ri:P.rollImm,dg:S.dodge,bl:S.block,bd:P.buffs.dodge};P.par=null;P.rollImm=0;S.dodge=0;S.block=0;delete P.buffs.dodge;try{return _hp.apply(this,arguments)}finally{P.par=sv.par;P.rollImm=sv.ri;S.dodge=sv.dg;S.block=sv.bl;if(sv.bd)P.buffs.dodge=sv.bd;P.unav=0}}}
function djTick(dt){for(const q of peers.values()){if(q.z!==Z.z||!q.lk||!q.lk.dj)continue;const k=q.lk.dj.join(',');if(DJseen.get(q.id)===k)continue;DJseen.set(q.id,k);const [x0,y0,x1,y1]=q.lk.dj;djFly(x0,y0,{x:x1,y:y1},0,0)}
 for(const j of DJ){if(!j.hit){if(j.tg&&!j.tg.dead&&j.tg.x!=null){j.tx=j.tg.x;j.ty=j.tg.y}j.t+=dt;if(j.t>=j.dur)djImpact(j)}else j.ht+=dt}for(let i=DJ.length-1;i>=0;i--)if(DJ[i].ht>.6)DJ.splice(i,1)}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{djTick(dt||0)}catch(e){}}}
function drawDj(j,tm){const k=Math.min(1,j.t/j.dur),x=j.x0+(j.tx-j.x0)*k,y=j.y0+(j.ty-30-j.y0)*k-Math.sin(k*Math.PI)*28,ang=Math.atan2(j.ty-30-j.y0,j.tx-j.x0);g.save();g.globalCompositeOperation='lighter';
 if(!j.hit){// lågsvans
  for(let i=1;i<=7;i++){const kk=Math.max(0,k-i*.05),px=j.x0+(j.tx-j.x0)*kk,py=j.y0+(j.ty-30-j.y0)*kk-Math.sin(kk*Math.PI)*28,r=14-i*1.4;const fg=g.createRadialGradient(px,py,0,px,py,r);fg.addColorStop(0,'rgba(255,240,170,'+(.7-i*.08)+')');fg.addColorStop(1,'rgba(255,140,30,0)');g.fillStyle=fg;g.beginPath();g.arc(px+Math.sin(tm*30+i)*2,py+Math.cos(tm*27+i)*2,r,0,7);g.fill()}
  const gl=g.createRadialGradient(x,y,0,x,y,26);gl.addColorStop(0,'rgba(255,250,210,.9)');gl.addColorStop(.5,'rgba(255,180,60,.55)');gl.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=gl;g.beginPath();g.arc(x,y,26,0,7);g.fill();
  g.globalCompositeOperation='source-over';g.translate(x,y);g.rotate(tm*22);g.scale(.85,.85);
  g.fillStyle='#fff2c0';g.strokeStyle='#b8862a';g.lineWidth=1.4;g.fillRect(-2,-4,4,22);g.strokeRect(-2,-4,4,22);const hg=g.createLinearGradient(0,-18,0,-4);hg.addColorStop(0,'#fffbe8');hg.addColorStop(1,'#ffc040');g.fillStyle=hg;g.beginPath();g.roundRect(-12,-18,24,13,3);g.fill();g.stroke();g.fillStyle='#fffdf0';g.fillRect(-1,-17,2,11);g.fillRect(-4,-13,8,2)}
 else{const a=1-j.ht/.6,ix=j.tx,iy=j.ty-30;const fl=g.createRadialGradient(ix,iy,0,ix,iy,60);fl.addColorStop(0,'rgba(255,255,240,'+a+')');fl.addColorStop(.4,'rgba(255,210,100,'+a*.6+')');fl.addColorStop(1,'rgba(255,160,40,0)');g.fillStyle=fl;g.beginPath();g.arc(ix,iy,60,0,7);g.fill();
  g.strokeStyle='rgba(255,240,180,'+a+')';g.lineWidth=2.5;for(let i=0;i<12;i++){const an=i*.5236,r0=10+50*(1-a),r1=r0+20*a;g.beginPath();g.moveTo(ix+Math.cos(an)*r0,iy+Math.sin(an)*r0);g.lineTo(ix+Math.cos(an)*r1,iy+Math.sin(an)*r1);g.stroke()}}
 g.restore()}
// märket ovanför fienden
function drawDom(m,tm){const d=m.db&&m.db.dom;if(!d)return;const y=m.y-m.r*2-44,al=Math.min(1,d.t*2);g.save();g.translate(m.x,y);g.globalAlpha=al;g.globalCompositeOperation='lighter';g.rotate(Math.sin(tm*2)*.1);
 const gl=g.createRadialGradient(0,0,0,0,0,16);gl.addColorStop(0,'rgba(255,240,170,.8)');gl.addColorStop(1,'rgba(255,180,60,0)');g.fillStyle=gl;g.beginPath();g.arc(0,0,16,0,7);g.fill();
 g.strokeStyle='rgba(255,225,120,.95)';g.lineWidth=2;g.beginPath();g.arc(0,0,9,0,7);g.stroke();g.lineWidth=2.4;g.beginPath();g.moveTo(0,-7);g.lineTo(0,7);g.moveTo(-5,-2);g.lineTo(5,-2);g.stroke();g.restore()}
{const _vw=v5World;v5World=function(tm){_vw.apply(this,arguments);try{for(const j of DJ)drawDj(j,tm);for(const m of mobs)if(!m.dead&&m.db&&m.db.dom)drawDom(m,tm)}catch(e){}}}

/* =================== Arenakämpen: en datorstyrd motståndare som spelar som en riktig spelare =================== */
const ABD={latt:{h:.8,d:.75,re:.15,sm:0,n:'Lätt'},normal:{h:1,d:1,re:.45,sm:1,n:'Normal'},svar:{h:3.5,d:2.4,re:.95,sm:2,gcd:.6,acd:.75,mp:3,sp:1.1,cdm:.5,n:'Svår'} /* Robin 2026-12-11: Svår ~5x svårare */};
const ABCL={krigare:{w:'Svärd',h:'Hjälm',a:'Pansar',sh:2,mel:1,cd:.9,pa:1},paladin:{w:'Klubba',h:'Hjälm',a:'Pansar',sh:1,mel:1,cd:.95,pa:1},rogue:{w:'Dolk',h:'Huva',a:'Pansar',mel:1,cd:.55,pa:1,d2:3},dh:{w:'Glaiv',h:'Huva',a:'Pansar',mel:1,cd:.7,pa:1},
 prast:{w:'Stav',h:'Huva',a:'Klädnad',rng:1,cd:1.05,col:'#ffe9a8'},jagare:{w:'Båge',h:'Huva',a:'Pansar',rng:1,cd:1.05,col:'#d8c3a0'},magiker:{w:'Stav',h:'Spetshatt',a:'Klädnad',rng:1,cd:1.1,col:'#9fd8ff'},warlock:{w:'Stav',h:'Huva',a:'Klädnad',rng:1,cd:1.1,col:'#c77dff'},druid:{w:'Stav',h:'Huva',a:'Klädnad',rng:1,cd:1.1,col:'#9be07a'}};
const ABN={krigare:'Krigaren',paladin:'Paladinen',rogue:'Skuggan',dh:'Demonjägaren',jagare:'Jägaren',magiker:'Magikern',warlock:'Häxmästaren',druid:'Druiden',prast:'Prästen'};
const BSH=[];
// skapas i stället för den enkla botten
arSpawnBot=function(Zn,bo){const D=bo.pve?arPveD(bo.pve):(ABD[bo.dk]||ABD.normal),cls=ABCL[bo.cls]?bo.cls:Object.keys(ABCL)[Math.random()*8|0],C=ABCL[cls],race='bask';const m=mkMobFrom(0,Math.max(1,hero.lvl),AR_SPAWN_E.x,AR_SPAWN_E.y,{});
 const mhp=Math.round(S.mhp*D.h),base=S.dmg*D.d,tb=arBotBuild(cls),spN=tb.spec?((SPEC[cls]||[]).find(s=>s.k===tb.spec)||{}).n:'';
 Object.assign(m,{arb:1,ai:1,cls,race,dk:bo.dk,D,C,lk:Object.assign(abGearLook(),{ap:fixAp(defAp(race)),w:C.w,sh:C.sh,d2:C.d2,wr:(LKF&&LKF.wr)||undefined}),n:ABN[cls]+(spN?' · '+spN:'')+' ('+D.n+')',r:14,el:0,mhp,mmp:S.mmp*(D.mp||1),mp:S.mmp*(D.mp||1),base,sp:185*(S.spd||1)*(D.sp||1),aggro:0,hold:1,rewarded:1,xp:0,parLv:0,gs:gearScore(),tal:tb,
  cd:{},gcd:0,acd:.6,rollCd:0,parCd:0,roll:null,rollImm:0,par:null,swing:0,spin:0,lsw:P.swc||0,lac:(P.acd||[]).slice(),str:Math.random()<.5?1:-1,strT:0,cast:null,shield:0,hot:0,fx:0,face:Math.PI});m.kit5=cls==='rogue'?[ABS.rogue.find(a=>a[0]==='Osynlighet'),ABS.rogue.find(a=>a[0]==='Vanish'),...ABS.rogue.filter(a=>a[0]!=='Osynlighet'&&a[0]!=='Vanish').sort(()=>Math.random()-.5).slice(0,3)]:[...ABS[cls]].sort(()=>Math.random()-.5).slice(0,5);m.hp=m.mhp;mobs.push(m);if(AR.m)AR.m.bref=m;
 if(AR.m)AR.m.n=m.n};
// klassens förmågor: [namn, nedkylning, villkor, utförande, talentrad] — talentrad 0-3:
// boten måste ha minst 1 poäng i den raden (arBotBuild) för att använda förmågan
function abDist(m){return Math.hypot(P.x-m.x,P.y-m.y)}
function abHitP(m,d,o){o=o||{};if(P.dead>0)return 0;if(!losClear(m.x,m.y,P.x,P.y))return 0;if(o.ab!==0&&d>m.base*1.05)d*=(S.abm||1);if(!o.nocrit&&Math.random()<(S.crit||.05)){d*=2;fxMark(P,'crit');if(!SETG.lowfx)addShake(3);pop(P.x+(Math.random()-.5)*20,P.y-100,'Kritisk!','#ffd34d')}const was=P.hp;const died=hurtP(d*(o.k||1),false,'arb');if(P.hp<was){m._cmbUntil=performance.now()+5000;if(o.deb)applyPDeb(o.deb)}return died}
function abShot(m,k,spd,dmg,col,o){let tx=P.stealth&&m._lkx!=null?m._lkx:P.x,ty=(P.stealth&&m._lky!=null?m._lky:P.y)-12;if(!P.stealth&&m.D&&m.D.sm>=2){const t=Math.hypot(P.x-m.x,P.y-m.y)/spd;tx+=(m._pvx||0)*t*.85;ty+=(m._pvy||0)*t*.85}const a=Math.atan2(ty-(m.y-30),tx-m.x)+(o&&o.spread||0);BSH.push({x:m.x+Math.cos(a)*18,y:m.y-30+Math.sin(a)*18,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,k,dmg,col,l:1.6,big:o&&o.big,deb:o&&o.deb,a})}
function abPose(m,k,dur){m.lk.pa=k;m.paT=performance.now()+dur*1000;m._paK=null;m._paS=null}
const ABS={
 krigare:[['Storma',10,(m,d)=>d>160&&d<380,m=>{const a=Math.atan2(P.y-m.y,P.x-m.x);m.dash={a,t:.32,hit:0,sp:900};pop(m.x,m.y-80,'Storma!','#ffb1a1')},3],
  ['Virvelvind',8,(m,d)=>d<110,m=>{m.cast={n:'Virvelvind',t:.35,go:m2=>{m2.spin=.6;for(let i=0;i<3;i++)setTimeout(()=>{if(!m2.dead&&abDist(m2)<130)abHitP(m2,m2.base*.8)},i*180)}};pop(m.x,m.y-80,'Virvelvind','#ffb1a1')},0,'burst'],
  ['Sköldslag',12,(m,d)=>d<75,m=>{m.swing=.25;abHitP(m,m.base*1.2,{deb:'stun'});pop(m.x,m.y-80,'Sköldslag!','#ffd34d')},1,'cc'],
  ['Åskknall',9,(m,d)=>d<150,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:150,c:'#ffd34d',t:.5,m:.5});if(abDist(m)<160)abHitP(m,m.base*1.1,{deb:'slow'});pop(m.x,m.y-80,'Åskknall','#ffd34d')},2],
  ['Exekvera',12,(m,d)=>d<80&&P.hp<S.mhp*.35,m=>{m.swing=.3;abHitP(m,m.base*2.6);pop(m.x,m.y-80,'Exekvera!','#ff5a3a')},2,'burst'],
  ['Sköldblock',18,(m,d)=>m.hp<m.mhp*.5,m=>{m.shield=Math.max(m.shield||0,3);pop(m.x,m.y-80,'Sköldblock','#c8d8e8')},3]],
 paladin:[['Gudomlig sköld',60,(m,d)=>m.hp<m.mhp*(m.D.sm>=2?.35:.22),m=>{m.shield=4;m.lk.ds=1;abPose(m,'gs',.5);pop(m.x,m.y-90,'Gudomlig sköld','#ffe08a')},1],
  ['Rättvisans hammare',14,(m,d)=>d<300,m=>{abPose(m,'hj',.45);hjFx(P.x,P.y,P.r||14);setTimeout(()=>{if(!m.dead&&P.dead<=0&&!P.stealth){applyPDeb('stun');abHitP(m,m.base*.8)}},350)},0,'cc'],
  ['Domens slag',8,(m,d)=>d<420,m=>{abPose(m,'hj',.45);const j={x0:m.x,y0:m.y-40,tg:P,tx:P.x,ty:P.y,t:0,dur:Math.max(.12,Math.min(.45,abDist(m)/950)),dmg:0,own:0,hit:0,ht:0};DJ.push(j);setTimeout(()=>{if(!m.dead&&P.dead<=0&&(!P.stealth||Math.hypot(P.x-j.tx,P.y-j.ty)<90)){P.unav=1;abHitP(m,m.base*1.6);P.unav=0}},j.dur*1000)},2,'burst'],
  ['Heligt ljus',12,(m,d)=>m.hp<m.mhp*.55,m=>{abPose(m,'hl',1.3);const v=m.mhp*.18*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'+'+Math.round(v),'#7dff9a',0,'other');if(abDist(m)<115)abHitP(m,m.base*.9)},3,'heal'],
  ['Konsekrering',10,(m,d)=>d<140,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:145,c:'#ffe08a',t:.6,m:.6});if(abDist(m)<150)abHitP(m,m.base*1,{deb:'burn'});pop(m.x,m.y-80,'Konsekrering','#ffe08a')},2],
  ['Läkande hand',9,(m,d)=>m.hp<m.mhp*.7,m=>{abPose(m,'hl',1);const v=m.mhp*.12*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'+'+Math.round(v),'#7dff9a',0,'other')},0,'heal']],
 rogue:[['Osynlighet',5,(m,d)=>!m.stealth&&hero.lvl>=20&&d>120&&!abInCombat(m),m=>{m.stealth=1;m.lk.st=1},null],
  ['Vanish',120,(m,d)=>!m.stealth&&hero.lvl>=30&&abInCombat(m)&&m.hp<m.mhp*.45,m=>{m.stealth=1;m.lk.st=2;m.vanishUntil=performance.now()+3000;m._cmbUntil=0},null],
  ['Skuggsteg',9,(m,d)=>d>90&&d<380,m=>{const a=P.face+Math.PI,nx=P.x+Math.cos(a)*40,ny=P.y+Math.sin(a)*40;fxAdd({k:'puff',x:m.x,y:m.y,c:'#2a2a3a',t:.5,m:.5});if(!blocked(nx,ny,m.r||14)){m.x=nx;m.y=ny}m.acd=0;pop(m.x,m.y-80,'Skuggsteg','#c8c8d8')},3],
  ['Gift',10,(m,d)=>d<90,m=>{m.swing=.25;abHitP(m,m.base*.6,{deb:'poison'});pop(m.x,m.y-80,'Gift',DEBC.poison)},0],
  ['Njurstöt',16,(m,d)=>d<75&&P.hp<S.mhp*.7,m=>{m.swing=.25;abHitP(m,m.base*.7,{deb:'stun'});pop(m.x,m.y-80,'Njurstöt!','#ffd34d')},2,'cc'],
  ['Dolkkast',7,(m,d)=>d>90&&d<380,m=>{abShot(m,'pil',700,m.base*1.3,'#c8c8d8');pop(m.x,m.y-80,'Dolkkast','#c8c8d8')},1],
  ['Fläkta knivar',10,(m,d)=>d<120,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:125,c:DEBC.poison,t:.5,m:.5});if(abDist(m)<130)abHitP(m,m.base*1,{deb:'poison'});pop(m.x,m.y-80,'Fläkta knivar',DEBC.poison)},0],
  ['Undanflykt',20,(m,d)=>m.hp<m.mhp*.4,m=>{m.shield=Math.max(m.shield||0,2.5);m.flee=1;pop(m.x,m.y-80,'Undanflykt','#c8c8d8')},3]],
 dh:[['Kaosrus',9,(m,d)=>d>120&&d<350,m=>{const a=Math.atan2(P.y-m.y,P.x-m.x);m.dash={a,t:.3,hit:0,sp:1000,dmg:1.3};pop(m.x,m.y-80,'Kaosrus','#7dff6a')},3],
  ['Glaivkast',6,(m,d)=>d<420,m=>{abShot(m,'glaiv',520,m.base*1.1,'#7dff6a')},0],
  ['Ögonstråle',14,(m,d)=>d<260,m=>{m.cast={n:'Ögonstråle',t:.5,go:m2=>{fxAdd({k:'beam',x1:m2.x,y1:m2.y-40,x2:P.x,y2:P.y-20,c:'#7dff6a',t:.4,m:.4});if(abDist(m2)<300)abHitP(m2,m2.base*1.8)}};pop(m.x,m.y-80,'Ögonstråle','#7dff6a')},2,'burst']],
 jagare:[['Siktat skott',10,(m,d)=>d>140,m=>{m.cast={n:'Siktat skott',t:.7,go:m2=>abShot(m2,'pil',900,m2.base*2.2,'#ffe0a0')};pop(m.x,m.y-80,'Siktat skott','#ffe0a0')},2,'burst'],
  ['Frostfälla',14,(m,d)=>d<110,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:130,c:'#bfe8ff',t:.5,m:.5});if(abDist(m)<130)applyPDeb('freeze');m.flee=1.2},1,'cc'],
  ['Pilregn',12,(m,d)=>d<380,m=>{for(let i=-2;i<=2;i++)abShot(m,'pil',640,m.base*.5,'#d8c3a0',{spread:i*.12})},0]],
 magiker:[['Eldklot',8,(m,d)=>d<420,m=>{m.cast={n:'Eldklot',t:.6,go:m2=>abShot(m2,'eld',420,m2.base*2,'#ff9a2e',{big:1})};pop(m.x,m.y-80,'Eldklot','#ff9a2e')},0,'burst'],
  ['Frostnova',14,(m,d)=>d<120,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:140,c:'#bfe8ff',t:.5,m:.5});if(abDist(m)<140){applyPDeb('freeze');abHitP(m,m.base*.6)}m.flee=1.3},1,'cc'],
  ['Teleport',12,(m,d)=>d<100&&m.flee<=0,m=>{const a=Math.atan2(m.y-P.y,m.x-P.x);for(let r=260;r>60;r-=40){const nx=m.x+Math.cos(a)*r,ny=m.y+Math.sin(a)*r;if(!blocked(nx,ny,m.r||14)){fxAdd({k:'puff',x:m.x,y:m.y,c:'#9fb8ff',t:.4,m:.4});m.x=nx;m.y=ny;break}}},3],
  ['Arkan explosion',4,(m,d)=>d<140,m=>{fxAdd({k:'dimball',x:m.x,y:m.y,r:140,t:.85,m:.85});if(abDist(m)<150)abHitP(m,m.base*1.2);pop(m.x,m.y-80,'Arkan explosion','#c45cff')},2],
  ['Isspjut',10,(m,d)=>d<400,m=>{m.cast={n:'Isspjut',t:.5,go:m2=>abShot(m2,'bolt',640,m2.base*1.6,'#bfe8ff',{deb:'freeze'})};pop(m.x,m.y-80,'Isspjut','#bfe8ff')},2,'burst'],
  ['Isblock',60,(m,d)=>m.hp<m.mhp*(m.D.sm>=2?.35:.3),m=>{m.shield=4;m.ib=4;m.lk.ib=4;m.db={};m.cast=null;pop(m.x,m.y-90,'Isblock','#bfe8ff')},1],
  ['Meteor',20,(m,d)=>d<420,m=>{const tx=P.x,ty=P.y;m.cast={n:'Meteor',t:.9,go:m2=>{fxAdd({k:'ring',x:tx,y:ty,r:170,c:'#ff9a2e',t:.6,m:.6});if(Math.hypot(P.x-tx,P.y-ty)<175)abHitP(m2,m2.base*2.4)}};pop(m.x,m.y-80,'Meteor!','#ff9a2e')},3,'burst']],
 prast:[['Psykiskt skrik',16,(m,d)=>d<140,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:150,c:'#c45cff',t:.5,m:.5});if(abDist(m)<160){applyPDeb('fear');abHitP(m,m.base*.5)}pop(m.x,m.y-80,'Psykiskt skrik','#c45cff')},1,'cc'],
  ['Smärta',8,(m,d)=>d<380,m=>{abPose(m,'hj',.4);abShot(m,'bolt',620,m.base*1.1,'#ffe9a8',{deb:'burn'});pop(m.x,m.y-80,'Smärta','#ffe9a8')},0,'burst'],
  ['Kedjeläkning',10,(m,d)=>m.hp<m.mhp*.55,m=>{abPose(m,'hl',1.2);const v=m.mhp*.2*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'+'+Math.round(v),'#7dff9a',0,'other')},3,'heal'],
  ['Kraftord: Barriär',16,(m,d)=>m.hp<m.mhp*.65&&!(m.shield>0),m=>{m.shield=Math.max(m.shield||0,3);pop(m.x,m.y-80,'Barriär','#ffe9a8')},0],
  ['Helig nova',11,(m,d)=>d<150,m=>{fxAdd({k:'ring',x:m.x,y:m.y,r:155,c:'#ffe9a8',t:.5,m:.5});if(abDist(m)<160)abHitP(m,m.base*1);const v=m.mhp*.08*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'Helig nova','#ffe9a8')},2],
  ['Hymn',30,(m,d)=>m.hp<m.mhp*.35,m=>{abPose(m,'hl',1.6);const v=m.mhp*.32*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-90,'Hymn +'+Math.round(v),'#7dff9a',0,'other')},3,'heal']],
 warlock:[['Korruption',10,(m,d)=>d<420&&!P.db.burn,m=>{applyPDeb('burn');pop(P.x,P.y-90,'Korruption','#c77dff')},0],
  ['Själsdränering',12,(m,d)=>d<300&&m.hp<m.mhp*.8,m=>{fxAdd({k:'beam',x1:m.x,y1:m.y-30,x2:P.x,y2:P.y-20,c:'#c77dff',t:.6,m:.6});abHitP(m,m.base*1.2);const v=m.base*1.2;m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-80,'+'+Math.round(v),'#7dff9a',0,'other')},3,'heal'],
  ['Kaosbult',9,(m,d)=>d<420,m=>{m.cast={n:'Kaosbult',t:.7,go:m2=>abShot(m2,'big',480,m2.base*2.1,'#7dff4a',{big:1})};pop(m.x,m.y-80,'Kaosbult','#7dff4a')},2,'burst'],
  ['Tystnad',18,(m,d)=>d<300&&m.D.sm>=1,m=>{applyPDeb('silence');pop(P.x,P.y-90,'Tystad','#c45cff')},1,'cc']],
 druid:[['Rötter',12,(m,d)=>d<300,m=>{fxTaggedDebuff('freeze','root');fxAdd({k:'ring',x:P.x,y:P.y,r:40,c:'#9be07a',t:.6,m:.6});pop(P.x,P.y-90,'Rötter','#9be07a');m.flee=1},1,'cc'],
  ['Föryngring',10,(m,d)=>m.hp<m.mhp*.7&&!m.hot,m=>{m.hot=6;pop(m.x,m.y-80,'Föryngring','#7dff9a')},3,'heal'],
  ['Stjärnfall',10,(m,d)=>d<380,m=>{m.cast={n:'Stjärnfall',t:.5,go:m2=>{const x=P.x,y=P.y;fxAdd({k:'ring',x,y,r:90,c:'#c8b8ff',t:.6,m:.6});setTimeout(()=>{fxAdd({k:'boom',x,y,r:90,t:.45,m:.45});if(Math.hypot(P.x-x,P.y-y)<90)abHitP(m2,m2.base*1.8)},500)}};pop(m.x,m.y-80,'Stjärnfall','#c8b8ff')},2,'burst']]};
// rulla och parera
function abRoll(m,a){if(m.rollCd>0||m.roll)return false;abStealthBreak(m,'roll');m.roll={a,t:0,m:.38};m.rollCd=2.2;m.rollImm=.9;m.lk.rl=0;try{sndAt('swing',m.x,m.y)}catch(e){}return true}
function abParry(m){if(m.parCd>0||!m.C.pa)return false;m.parCd=3.5;m.par={t:0};m.lk.pb=1;m._pbS=null;m.pbT=1;return true}
// arenaboten: steg med glidning per axel (som move()) och riktig radie (r:14) i stället för
// ett enda blocked()-test med radie 12 — annars fastnar boten i varje hörn/grindstolpe.
function botStep(m,nx,ny){const r=m.r||14;
 if(!blocked(nx,ny,r)){m.x=nx;m.y=ny;return 1}
 if(!blocked(nx,m.y,r)){m.x=nx;return 1}
 if(!blocked(m.x,ny,r)){m.y=ny;return 1}
 return 0}
// fastnat bot: gå via grindmynningen på spelarens sida (om spelaren står i ett spawnrum),
// annars mot arenans mitt — alltid öppen yta. Annars stampar boten i grindstolpen för evigt,
// eftersom den siktar rakt på spelaren genom hörnet.
function botUnstuck(m){const px=(P.stealth&&m._srchX!=null?m._srchX:P.x)/T;
 if(px<5){m.wpx=4.5*T;m.wpy=15.5*T}else if(px>25){m.wpx=25.5*T;m.wpy=15.5*T}
 else{m.wpx=15*T;m.wpy=15*T}m.wpT=3}
/* arenabotens osynlighet: samma WoW-regler som spelaren (Robin 2026-12-14
   21:15) — Osynlighet 5 s cooldown och går inte att kasta i combat (arena:
   bara landad träff senaste 5 s räknas, target gör det inte), Vanish i
   combat med 2 min cooldown och 3 s nåd där skada/upptäckt inte bryter,
   gång −20 %, första slaget Bakhåll med dubbel skada. Ingen pop vid kastet. */
function abInCombat(m){return performance.now()<(m._cmbUntil||0)}
function abStealthBreak(m,reason){if(!m.stealth)return false;
 if(performance.now()<(m.vanishUntil||0)&&(reason==='damage'||reason==='proximity'))return false;
 m.stealth=0;m.vanishUntil=0;if(m.lk)delete m.lk.st;m.cd=m.cd||{};m.cd['Osynlighet']=5;return true}
function arBotAI(m,dt){const D=m.D,C=m.C,db=m.db;m.swing=Math.max(0,m.swing-dt);m.spin=Math.max(0,m.spin-dt);m.hit-=dt;m.lunge-=dt;
 for(const k in db){const e=db[k];e.t-=dt;if(e.dps){e.tk-=dt;if(e.tk<=0){e.tk=.5;m._cmbUntil=performance.now()+5000;hitMob(m,e.dps*.5,{dot:1,nocrit:1,noMeter:e.src==='bot'?1:0});if(m.dead)return}}if(e.t<=0)delete db[k]}
 for(const k in m.cd)m.cd[k]-=dt;m.gcd-=dt;m.acd-=dt;m.rollCd-=dt;m.parCd-=dt;m.rollImm-=dt;m.flee=(m.flee||0)-dt;m.shield-=dt;m.mp=Math.min(m.mmp||0,(m.mp||0)+dt*(2+hero.lvl*.25));if(m.shield<=0&&m.lk.ds)delete m.lk.ds;
 if(m.par){m.par.t+=dt;if(m.par.t>.65)m.par=null}m.pbT-=dt;if(m.pbT<=0&&m.lk.pb)delete m.lk.pb;if(m.paT&&performance.now()>m.paT){delete m.lk.pa;m.paT=0}
 if(m.hot>0){m.hot-=dt;m.hotT=(m.hotT||0)-dt;if(m.hotT<=0){m.hotT=1;const v=m.mhp*.035*(S.healm||1);m.hp=Math.min(m.mhp,m.hp+v);pop(m.x,m.y-70,'+'+Math.round(v),'#7dff9a',0,'other')}}
 const a=AR.m;if(!a||a.state!=='fight'||P.dead>0){m.lk.rl=undefined;return}
 // rullning och anfallsrus
 if(m.roll){const r=m.roll;r.t+=dt;const k=1-r.t/r.m,s=440*Math.max(.25,k)*dt,nx=m.x+Math.cos(r.a)*s,ny=m.y+Math.sin(r.a)*s;botStep(m,nx,ny);m.lk.rl=Math.min(1,r.t/r.m);if(r.t>=r.m){m.roll=null;m.lk.rl=undefined}return}
 if(m.dash){const q=m.dash;q.t-=dt;const s=q.sp*dt,nx=m.x+Math.cos(q.a)*s,ny=m.y+Math.sin(q.a)*s;if(!botStep(m,nx,ny))q.t=0;if(!q.hit&&abDist(m)<55){q.hit=1;abHitP(m,m.base*(q.dmg||1),{deb:q.dmg?null:'stun'})}if(q.t<=0)m.dash=null;return}
 if(m.ib>0){m.ib-=dt;m.lk.ib=Math.max(0,m.ib);if(m.ib<=0)delete m.lk.ib;return}
 if(db.stun||db.freeze)return;
 const d=abDist(m),dx=P.x-m.x,dy=P.y-m.y,ang=Math.atan2(dy,dx);
 /* osynlig spelare (Robin 2026-12-14): boten ser inte spelaren alls — den
    tappar målet, söker vid senast sedda positionen och upptäcker bara inom
    2 m (~67 px, samma regel som monster/spelare). AoE och projektiler som
    redan är i flykt kan fortfarande träffa och bryta osynligheten. */
 if(P.stealth&&d<67&&stealthBreak('proximity'))pop(P.x,P.y-72,'Upptäckt!','#ffd34d');
 const blind=!!P.stealth;
 if(!blind){m._lkx=P.x;m._lky=P.y;m._blind=0;m.face=ang}
 else{if(m._lkx==null){m._lkx=15*T;m._lky=15*T}
  if(!m._blind){m._blind=1;m._srchX=m._lkx;m._srchY=m._lky;m._srchT=0;m.cast=null;delete m.lk.pa}}
 if(m.stealth&&d<67&&abStealthBreak(m,'proximity'))pop(m.x,m.y-80,'Upptäckt!','#ffd34d');
 // reagera på spelaren
 const sw=P.swc||0,pr=(CL[hero.cls]&&CL[hero.cls].rng||60)+50;if(sw!==m.lsw){m.lsw=sw;if(m.stealth||blind){}else if(d<pr&&Math.random()<D.re){if(C.mel&&m.parCd<=0&&Math.random()<.6)abParry(m);else abRoll(m,ang+(Math.random()<.5?1.6:-1.6))}}
 const ac=P.acd||[];for(let i=0;i<ac.length;i++){if(!m.stealth&&!blind&&(ac[i]||0)>(m.lac[i]||0)+.5&&Math.random()<D.re*.8&&d<420){if(!abRoll(m,ang+Math.PI+(Math.random()-.5)*1.4)&&C.mel)abParry(m)}m.lac[i]=ac[i]||0}
 if(D.sm>=1&&!m.stealth&&!blind)for(const s of shots){if(s.rm||s._seen)continue;const sd=Math.hypot(s.x-m.x,s.y-m.y);if(sd<170){s._seen=1;const toward=(m.x-s.x)*s.vx+(m.y-s.y)*s.vy>0;if(toward&&Math.random()<D.re){const sa=Math.atan2(s.vy,s.vx);abRoll(m,sa+(Math.random()<.5?1.57:-1.57))}}}
 for(const z of (typeof PZ!=='undefined'?PZ:[]))if(!m.stealth&&z.t>0&&Math.hypot(m.x-z.x,(m.y-z.y)/.62)<z.r&&D.sm>=1&&Math.random()<dt*2)abRoll(m,Math.atan2(m.y-z.y,m.x-z.x));
 // smart AI (Svår): upptäck spelarens heal, spåra hastighet, ducka sikte
 if(D.sm>=2&&!blind){const php=m._php==null?P.hp:m._php;if(P.hp-php>S.mhp*.08)m._healT=2;m._php=P.hp;m._healT=Math.max(0,(m._healT||0)-dt);
  const ivx=(P.x-(m._ppx==null?P.x:m._ppx))/Math.max(dt,.001),ivy=(P.y-(m._ppy==null?P.y:m._ppy))/Math.max(dt,.001);m._pvx=(m._pvx||0)*.7+ivx*.3;m._pvy=(m._pvy||0)*.7+ivy*.3;m._ppx=P.x;m._ppy=P.y;
  if(typeof AIM!=='undefined'&&AIM&&d<440){m._aimT=(m._aimT||0)+dt;if(m._aimT>.45&&abRoll(m,ang+(Math.random()<.5?1.57:-1.57)))m._aimT=0}else m._aimT=0}
 // pågående besvärjelse
 if(m.cast){m.cast.t-=dt;m.lk.pa='hj';if(m.cast.t<=0){const c=m.cast;m.cast=null;delete m.lk.pa;c.go(m)}return}
 // förmågor
 if(m.gcd<=0&&!m.stealth){const skC=S.mmp*.05,baseKit=m.kit5||ABS[m.cls],kit=D.sm>=2&&m.hp<m.mhp*.45?[...baseKit].sort((a,b)=>(b[5]==='heal')-(a[5]==='heal')):baseKit;for(const [n,cd,cond,run,row,tag] of kit){if(blind&&tag!=='heal'&&!['Osynlighet','Vanish','Sköldblock','Gudomlig sköld','Isblock','Undanflykt','Kraftord: Barriär','Föryngring'].includes(n))continue;if((m.cd[n]||0)>0)continue;if((m.mp||0)<skC)break;if(D.sm===0&&Math.random()<.5)continue;if(row!=null&&arBotTalR(m,row)<1)continue;if(D.sm>=2&&tag){m._rdy=m._rdy||{};m._rdy[n]=(m._rdy[n]||0)+dt;const win=tag==='burst'?(P.hp<S.mhp*.45||P.db.stun||P.db.freeze||m.hp<m.mhp*.25||(m._healT>0&&P.hp<S.mhp*.7)):tag==='cc'?((m._healT>0)||P.hp<S.mhp*.35||m.hp<m.mhp*.3||(typeof AIM!=='undefined'&&!!AIM)):true;if(!win&&m._rdy[n]<12)continue;if(tag==='cc'&&(buffV('immune')||buffV('pimm')))continue}if(cond(m,blind?Math.hypot(m._lkx-m.x,m._lky-m.y):d)){m.cd[n]=cd*(D.sm===0?1.4:(D.cdm||1));m.gcd=D.gcd||1;m.mp=(m.mp||0)-skC;if(m._rdy)m._rdy[n]=0;run(m);m.swing=Math.max(m.swing,.25);return}}}
 // rörelse
 m.strT-=dt;if(m.strT<=0){m.strT=1+Math.random()*1.5;m.str=-m.str}
 const sp=m.sp*(db.slow?.5:1)*(m.stealth?.8:1);let mx=0,my=0,wantMove=false;
 if(blind){m._srchT=(m._srchT||0)-dt;const sd=Math.hypot(m._srchX-m.x,m._srchY-m.y);
  if(sd<26||m._srchT<=0){for(let i=0;i<8;i++){const a=Math.random()*6.283,r=60+Math.random()*170,nx=m._lkx+Math.cos(a)*r,ny=m._lky+Math.sin(a)*r;
    if(!blocked(nx,ny,m.r||14)){m._srchX=nx;m._srchY=ny;break}}m._srchT=1.6+Math.random()*1.4}
  const sx2=m._srchX-m.x,sy2=m._srchY-m.y,sl=Math.hypot(sx2,sy2)||1;
  if(sl>18){mx=sx2/sl;my=sy2/sl;wantMove=true;m.face=Math.atan2(sy2,sx2)}}
 else if(C.mel){if(m.stealth){if(d>58){mx=dx/d;my=dy/d;wantMove=true}}else if(D.sm>=2&&d<160){const bx=P.x-Math.cos(P.face)*46,by=P.y-Math.sin(P.face)*46,bd=Math.hypot(bx-m.x,by-m.y);if(bd>16){mx=(bx-m.x)/bd;my=(by-m.y)/bd;wantMove=true}}else if(d>58){mx=dx/d;my=dy/d;wantMove=true}else if(D.sm>=1){mx=-dy/d*.35*m.str;my=dx/d*.35*m.str}}
 else{const want=D.sm>=1?280:220;if(m.flee>0||d<want-60){mx=-dx/d;my=-dy/d;wantMove=true}else if(d>want+60){mx=dx/d;my=dy/d;wantMove=true}mx+=-dy/d*.6*m.str;my+=dx/d*.6*m.str}
 // fastnat i väggen? mät förflyttning sedan förra framen; bara när boten vill närma sig/fly.
 // Waypointen avbryts i anfallsavstånd igen, så boten inte går ifrån spelaren.
 const moved=Math.hypot(m.x-(m._lx===undefined?m.x:m._lx),m.y-(m._ly===undefined?m.y:m._ly));m._lx=m.x;m._ly=m.y;
 if(moved>.5||!wantMove)m._stuck=0;else m._stuck=(m._stuck||0)+dt;
 if(m._stuck>1.2&&!(m.wpT>0)){botUnstuck(m);m._stuck=0}
 if(m.wpT>0){m.wpT-=dt;const inR=!blind&&(C.mel?d<=58:(d>=(D.sm>=1?280:220)-60&&d<=(D.sm>=1?280:220)+60));
  if(inR||m.wpT<=0)m.wpT=0;
  else{const wx=m.wpx-m.x,wy=m.wpy-m.y,wl=Math.hypot(wx,wy)||1;
   if(wl<30)m.wpT=0;else botStep(m,m.x+wx/wl*sp*dt,m.y+wy/wl*sp*dt)}}
 if(!(m.wpT>0)&&(mx||my)){const l=Math.hypot(mx,my)||1;if(!botStep(m,m.x+mx/l*sp*dt,m.y+my/l*sp*dt))m.str=-m.str}
 // vanliga attacker
 if(m.acd<=0&&!blind){const hs=S.haste||1;if(C.mel&&d<70){const dual=m.cls==='rogue',mult=m.stealth?2:1;if(m.stealth){pop(m.x,m.y-80,'Bakhåll!','#d6d6e6');abStealthBreak(m,'attack')}m.acd=C.cd*(dual?1.4:1)/hs*(D.acd||1);m.swing=dual?.34:.25;m.lunge=.2;abHitP(m,m.base*mult);if(dual)abHitP(m,m.base*.4*mult)}else if(C.rng&&d<460){m.acd=C.cd/hs*(D.acd||1);m.swing=.25;abShot(m,m.cls==='jagare'?'pil':'bolt',m.cls==='jagare'?640:480,m.base*.9,C.col)}}}
{const _ai=mobAI;mobAI=function(m,dt){if(m&&m.ai)return arBotAI(m,dt);return _ai.apply(this,arguments)}}
// spelarens träffar: botten kan parera, blockera och undvika med rullning
{const _hb=hitMob;hitMob=function(m,d,o){if(m&&m.ai&&m.stealth&&!m.dead&&o&&o.dot)abStealthBreak(m,'damage');if(!m||!m.ai||m.dead||(o&&(o.dot||o.ub))){const _h0=m&&m.hp,_r=_hb.apply(this,arguments);if(m&&m.ai&&m.hp<_h0)m._cmbUntil=performance.now()+5000;return _r}
 if(m.shield>0){pop(m.x,m.y-60,'Immune','#ffe08a');return}if(m.rollImm>0){fxMark(m,'dodge');pop(m.x,m.y-60,'Undvek','#bfe8ff');return}
 if(m.par){if(m.par.t<.3){m.par=null;m.parCd=Math.min(m.parCd,.8);fxMark(m,'parry');pop(m.x,m.y-80,'Parerat!','#ffe38a');addShake(4);if(m.D.sm>=1){applyPDeb('stun');abHitP(m,m.base*1.2)}return}fxMark(m,'block');pop(m.x,m.y-70,'Blockerat','#d9d9d9');return _hb.call(this,m,(+d)*.3,o)}
 if(Math.random()<(S.dodge||0)){fxMark(m,'dodge');pop(m.x,m.y-60,'Undvek','#bfe8ff');return}abStealthBreak(m,'damage');if(m.C.sh&&Math.random()<(S.block||0)){fxMark(m,'block');pop(m.x,m.y-70,'Blockerat','#d9d9d9');const _h1=m.hp,_r1=_hb.call(this,m,(+d)*.5,o);if(m.hp<_h1)m._cmbUntil=performance.now()+5000;return _r1}
 const _h2=m.hp,_r2=_hb.apply(this,arguments);if(m.hp<_h2)m._cmbUntil=performance.now()+5000;return _r2}}
// botten skjuter: undvik genom att röra dig eller rulla
function abShotTick(dt){for(const s of BSH){s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;if(solid(s.x,s.y+10)){s.l=0;if(s.big)fxAdd({k:'boom',x:s.x,y:s.y,r:80,t:.4,m:.4})}
  if(s.l>0&&P.dead<=0&&Math.hypot(P.x-s.x,P.y-12-s.y)<(s.big?26:18)){s.l=0;const _hw=P.hp;hurtP(s.dmg);if(P.hp<_hw)for(const b of mobs)if(b.arb)b._cmbUntil=performance.now()+5000;if(s.big){fxAdd({k:'boom',x:s.x,y:s.y,r:80,t:.4,m:.4})}}}
 for(let i=BSH.length-1;i>=0;i--)if(BSH[i].l<=0)BSH.splice(i,1);if(!arIn())BSH.length=0}
// abHitP tar en multiplikator när den kommer från skott
{const _u=update;update=function(dt){_u.apply(this,arguments);try{abShotTick(dt||0)}catch(e){}}}
{const _vw=v5World;v5World=function(tm){_vw.apply(this,arguments);try{for(const s of BSH){if(s.k==='pil'){g.save();g.translate(s.x,s.y);g.rotate(s.a);g.strokeStyle='#d8c3a0';g.lineWidth=2;g.beginPath();g.moveTo(-14,0);g.lineTo(8,0);g.stroke();g.fillStyle='#ccc';g.beginPath();g.moveTo(11,0);g.lineTo(5,-3);g.lineTo(5,3);g.fill();g.restore()}
  else if(s.k==='glaiv'){g.save();g.translate(s.x,s.y);g.rotate(tm*20);g.strokeStyle='#7dff6a';g.shadowColor='#7dff6a';g.shadowBlur=12;g.lineWidth=3;g.beginPath();g.arc(0,0,10,0,4.5);g.stroke();g.restore()}
  else{const big=s.big;g.save();g.globalCompositeOperation='lighter';g.drawImage(spr(s.col),s.x-(big?34:20),s.y-(big?34:20),big?68:40,big?68:40);g.drawImage(spr('#ffffff'),s.x-(big?10:6),s.y-(big?10:6),big?20:12,big?20:12);g.restore()}}}catch(e){}}}
// figuren: rullning, block, sköld, snurr och attacker syns
{const _dm2=drawMob;drawMob=function(m,tm){if(m.ai&&m.stealth&&!m.dead)return; /* osynlig arenabot ritas inte alls för motståndaren */if(!m.ai)return _dm2.apply(this,arguments);const mv=Math.hypot(m.x-(m._px||m.x),m.y-(m._py||m.y))>.3;m._px=m.x;m._py=m.y;
 drawHero(m.x,m.y,m.cls,m.race,m.lk,m.face,mv?1:0,m.swing,m.spin,m.hit>0?1:0,m.dead?1:0,tm,m);
 if(m.cast){const k=1-m.cast.t/.7;g.save();g.fillStyle='#000a';g.fillRect(m.x-30,m.y+10,60,6);g.fillStyle='#ffcf6a';g.fillRect(m.x-29,m.y+11,58*Math.max(0,Math.min(1,k)),4);g.font='700 10px "Alegreya Sans",sans-serif';g.textAlign='center';g.fillStyle='#ffe0a0';g.fillText(m.cast.n,m.x,m.y+28);g.restore()}
 g.save();g.font='800 12px "Alegreya Sans",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText(m.n,m.x,m.y-90);g.fillStyle='#ff8a6a';g.fillText(m.n,m.x,m.y-90);g.restore();hpBar(m.x,m.y-85,m.hp/m.mhp)}}
// den gamla enkla styrningen behövs inte längre


{const _tn=tgtName;tgtName=function(m){if(m&&m.arb&&m.n)return m.n;return _tn.apply(this,arguments)}}

