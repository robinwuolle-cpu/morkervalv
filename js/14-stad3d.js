/* Kronstad i 3D: startbyn (startby.html?inb=1) ligger som ett lager över spelet medan man är i zonen 'stad'.
   Spelets egna system används oförändrade: när 3D-hjälten står vid ett stånd, en port eller en dörr flyttas spelets position P
   till motsvarande plats i den gamla kartan, så att knappen, panelerna, portarna och dörrarna fungerar som förut.
   3D är PAUSAT som standard (Robins beslut 2026-12-09): 2D visas tills spelaren slår på 3D under
   Inställningar → Grafik (SETG.d3). Gamla 2D-staden: lägg ?gammalstad=1 efter adressen (eller ta bort
   skriptraden i index.html). Kartor och speldata är orörda. */
(function(){
'use strict';
/* 3D-status i spelet: om 3D inte visas ska orsaken synas i spelet i stället för att falla tillbaka till 2D i tysthet
   (Safari visade bara 2D utan någon förklaring). */
function d3note(t){let d=document.getElementById('d3note');if(!d){d=document.createElement('div');d.id='d3note';d.style.cssText='position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:60;max-width:92vw;background:#1c1208ee;color:#ffd66a;border:1px solid #e0b44099;border-radius:10px;padding:6px 12px;font:700 13px system-ui,sans-serif;text-align:center;pointer-events:none';document.body.append(d)}d.textContent=t;d.style.display='block'}
function d3noteHide(){const d=document.getElementById('d3note');if(d)d.style.display='none'}
/* 3D på/av: ?gammalstad=1 tvingar 2D (som förr), ?3d=1 tvingar 3D för test, annars gäller
   Inställningar → Grafik (SETG.d3, av som standard). */
function d3on(){try{if(/[?&]gammalstad=1/.test(location.search))return false;if(/[?&]3d=1/.test(location.search))return true;return typeof SETG!=='undefined'&&SETG.d3===1}catch(e){return false}}
if(/[?&]gammalstad=1/.test(location.search))d3note('2D-läge: ?gammalstad=1 står i adressen — ta bort det och ladda om sidan för 3D.');
if(typeof Z==='undefined'||typeof P==='undefined')return;
let lastPos=0;
const R=2.7,MOVE={w:1,a:1,s:1,d:1,arrowup:1,arrowdown:1,arrowleft:1,arrowright:1};
/* 3D-byns koordinater <-> gamla kartans pixlar (så att andra spelare, även med gamla 2D-läget, ser samma plats) */
const U=48,cx=()=>Z.sx,cy=()=>Z.sy,to2=(x,z)=>({x:cx()+x*U,y:cy()+(z-1)*U}),to3=(x,y)=>({x:(x-cx())/U,z:(y-cy())/U+1});
let lastLk='',fr=null,S=null,hx=1.2,hz=4.9,hf=0,vis=false,parkAt=null,parkZ=null,seenFx=new WeakSet(),lastCast=0,lastCastSent=0,lastSwc=0,lastChan='';
const FXK={ring:1,shock:1,circle:1,decal:1,tile:1,arc:1,boom:1,puff:1,pillar:1,beam:1,streak:1};
const ELC3={fire:'#ff6a1e',frost:'#7fd0ff',arcane:'#b47cff',holy:'#ffd84a',shadow:'#7a4ab8',fel:'#7dff4a',nature:'#8ae05a',blood:'#ff3a4a',poison:'#b0e02a',phys:'#e0c090',earth:'#c0904a'};
/* lk-falt med 2D-pixlar (kz/hj/dj) -> byns meter-koordinater, sa spel.js slipper Z.sx/Z.sy */
function lk3(lk){if(!lk||typeof lk!=='object')return lk;const o=Object.assign({},lk);
 if(Array.isArray(o.kz)&&o.kz.length===4){const w=to3(o.kz[0],o.kz[1]);o.kz=[+w.x.toFixed(2),+w.z.toFixed(2),+(o.kz[2]/U).toFixed(2),o.kz[3]]}
 if(Array.isArray(o.hj)&&o.hj.length===3){const w=to3(o.hj[0],o.hj[1]);o.hj=[+w.x.toFixed(2),+w.z.toFixed(2),+(o.hj[2]/U).toFixed(2)]}
 if(Array.isArray(o.dj)&&o.dj.length===4){const a=to3(o.dj[0],o.dj[1]),b=to3(o.dj[2],o.dj[3]);o.dj=[+a.x.toFixed(2),+a.z.toFixed(2),+b.x.toFixed(2),+b.z.toFixed(2)]}
 return o}
/* kanaliserings-etikett till 3D-byn (laddningsbaren ovanför hjälten): samma texter som i zonerna */
function chanLab(c){if(!c)return'';if(c.k==='node'&&c.n)return(c.n.ore?'Bryt ':'Plocka ')+(typeof MATN!=='undefined'&&MATN[c.n.m]?MATN[c.n.m].toLowerCase():'');if(c.k==='fish')return'Fiska';if(c.k==='tp')return'Reser…';if(c.k==='fort')return'Erövrar fortet…';if(c.k==='mtp')return'Hemstenen…';return''}
const D3=window.D3=()=>({vis,hx,hz,S});
fetch('startby/stationer.json?v=3').then(r=>r.json()).then(j=>{S=j}).catch(e=>console.warn('stationer.json',e));
function ents(){const l=[];for(const k of ['st','doors','wps','npcs','chests','fish','nodes','plots','portals','sec'])if(Z[k])for(const e of Z[k])l.push(e);if(Z.mon)l.push(Z.mon);if(Z.fort)l.push(Z.fort);return l}
function park(){if(parkZ===Z.z&&parkAt)return parkAt;const L=ents(),T=48,N=Z.N,c=[[2,2],[N-3,2],[2,N-3],[N-3,N-3],[N/2|0,2],[2,N/2|0]].map(([x,y])=>({x:(x+.5)*T,y:(y+.5)*T}));
 let best=c[0],bd=-1;for(const p of c){const d=Math.min(1e9,...L.map(e=>Math.hypot(e.x-p.x,e.y-p.y)));if(d>bd){bd=d;best=p}}parkZ=Z.z;parkAt=best;return best}
function target(){if(!S)return null;let b=null,bd=R;
 const t=(l,f)=>{for(const s of l){const d=Math.hypot(s.x-hx,s.z-hz);if(d<bd){const g=f(s);if(g){bd=d;b=g}}}};
 t(S.st,s=>Z.st.find(q=>q.k===s.k));t(S.portals,s=>(Z.portals||[]).find(q=>q.to===s.to));t(S.doors,s=>(Z.doors||[]).find(q=>q.i===s.i));
 return b}
function nearPeer(){let b=null,bd=2.3;for(const q of peers.values()){if(q.z!=='stad'||q.dead)continue;const w=to3(q.x,q.y),d=Math.hypot(w.x-hx,w.z-hz);if(d<bd){bd=d;b={x:q.x-26,y:q.y}}}return b}
/* under duell och PvP måste spelets egen strid se din riktiga plats, så då följer P 3D-hjälten i stället för att fästas vid ett stånd */
const realMode=()=>!!(P.duel||(typeof pvpOn==='function'&&pvpOn()));
/* Södra porten → Glödängarna (aska): 3D-hjälten står i portöppningen i södra muren
   (z>16,8, mellan porttornen). 2D:s södra grind (ruta x 23, kanten y 71) nås aldrig av
   parkeringen vid stånd — parkera P direkt vid grinden så wEdgeTick (js/10-v11.js) tar
   över och reser till aska, med spawn vid askas norra kant. 3D- och 2D-kartorna är olika
   (GLB-diorama mot rutnät), så grindens 2D-rutor sätts direkt, inte via to2().
   Kanttriggas: gateArmed blir falsk vid en övergång och sätts bara igen när hjälten
   lämnat porten — annars studsar man tillbaka till aska direkt vid återkomsten.
   gateHold håller P vid grinden tills zonen bytts (show(false)) eller hjälten går
   därifrån, så wEdgeTick hinner se P vid kanten även om en frame missas. */
let gateArmed=true,gateHold=false;
const GATE3={z:16.8,hw:2.5},GATE2={x:23.5,y:70.9};
function sync(){if(!vis)return;
 const atGate=Math.abs(hx)<GATE3.hw&&hz>GATE3.z;
 if(!atGate){gateArmed=true;gateHold=false}
 if(realMode()){const m=to2(hx,hz);P.x=m.x;P.y=m.y;P.face=Math.PI/2-hf;return}
 if(atGate&&gateArmed){gateArmed=false;gateHold=true}
 if(atGate&&gateHold){P.x=GATE2.x*U;P.y=GATE2.y*U;return}
 const g=target()||nearPeer()||park();P.x=g.x;P.y=g.y}
function show(on){if(on===vis)return;vis=on;document.body.classList.toggle('stad3d',on);
 if(on){if(!fr){fr=document.createElement('iframe');fr.id='stad3d';fr.title='Kronstad 3D';fr.src='startby.html?inb=1&v=15';fr.setAttribute('allow','');
  fr.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:1;background:#171c26;display:block';document.body.append(fr)}
  fr.style.display='block';sync()}
 else if(fr){fr.style.display='none';lastPos=0;gateArmed=false;gateHold=false;d3noteHide();try{fr.contentWindow.postMessage({t:'clear'},location.origin)}catch(e){}}}
const post=m=>{if(fr&&fr.contentWindow)fr.contentWindow.postMessage(m,location.origin)};
addEventListener('message',e=>{if(e.origin!==location.origin||!fr||e.source!==fr.contentWindow)return;const m=e.data;if(!m)return;
 if(m.t==='pos'){hx=m.x;hz=m.z;hf=m.f;lastPos=performance.now();d3noteHide();sync()}else if(m.t==='nogl'){d3note('WebGL 2 saknas i den här webbläsaren — 3D kan inte visas här.')}else if(m.t==='atk'){P.swc=(P.swc|0)+1}
 else if(m.t==='fwd'){const ev=new KeyboardEvent(m.type,{key:m.key,code:m.code,bubbles:true,cancelable:true});(document.activeElement&&document.activeElement!==document.body&&document.activeElement.tagName!=='IFRAME'?document.activeElement:document.body).dispatchEvent(ev)}});
/* gå med tangentbordet i 3D-byn, inte i den dolda 2D-kartan */
for(const ty of ['keydown','keyup'])addEventListener(ty,e=>{if(!vis||e.isTrusted===false)return;const k=String(e.key).toLowerCase();if(!MOVE[k])return;
 const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
 if(ty==='keyup'||!document.getElementById('pnl').hidden){post({t:'key',d:0,key:e.key});if(ty==='keyup')e.stopImmediatePropagation();return}
 post({t:'key',d:1,key:e.key});e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('blur',()=>post({t:'clear'}));
const bA=document.getElementById('bAtk');if(bA)bA.addEventListener('pointerdown',()=>{if(vis&&(typeof atkIsAtk!=='function'||atkIsAtk()))post({t:'hit'})});
/* handkontroll i 3D-byn: 2D-lagrets padPoll (js/7-v6.js) matar inte joy/atkHeld här, så vänster spak
   översätts till samma {t:'key'}-meddelanden som tangentbordet och A till {t:'hit'}.
   Höger spak gör ingenting här: ingen zoom alls i stan (sikta är meningslöst här: P parkeras vid stånd, se sync()). */
const PAD_DZ=.2;let padHeld=new Set(),padPrevA=false;
function padFirst(){if(typeof padPick==='function'){try{const p=padPick();if(p)return p}catch(e){}}try{const L=navigator.getGamepads?navigator.getGamepads():[];for(const p of L)if(p&&p.connected)return p}catch(e){}return null}
function padRelease(){for(const k of padHeld)post({t:'key',d:0,key:k});padHeld.clear();padPrevA=false}
function padStep(now){
 const pnlEl=document.getElementById('pnl'),pnlOpen=pnlEl&&!pnlEl.hidden;
 if(!vis||pnlOpen){if(padHeld.size)padRelease();return}
 const gp=padFirst();if(!gp){if(padHeld.size)padRelease();return}
 const AX=Array.isArray(gp.axes)?gp.axes:[],ax=AX[0]||0,ay=AX[1]||0,want=new Set(); /* v138-härdning: udda Safari-gamepad utan axes-array får inte kasta här */
 if(ax>PAD_DZ)want.add('d');else if(ax<-PAD_DZ)want.add('a');
 if(ay>PAD_DZ)want.add('s');else if(ay<-PAD_DZ)want.add('w');
 for(const k of want)if(!padHeld.has(k))post({t:'key',d:1,key:k});
 for(const k of padHeld)if(!want.has(k))post({t:'key',d:0,key:k});
 padHeld=want;
 const BT=Array.isArray(gp.buttons)?gp.buttons:[];const a=!!(BT[0]&&BT[0].pressed);if(a&&!padPrevA&&(typeof atkIsAtk!=='function'||atkIsAtk()))post({t:'hit'});padPrevA=a;
}
requestAnimationFrame(function padLoop(now){requestAnimationFrame(padLoop);try{padStep(now||performance.now())}catch(e){console.warn('pad3d',e)}});
setInterval(()=>{if(vis)sync()},50);
setInterval(()=>{const inGame=typeof hero!=='undefined'&&hero&&Z&&Z.z==='stad'&&document.getElementById('start')&&getComputedStyle(document.getElementById('start')).display==='none';show(!!inGame&&d3on());if(vis&&lastPos&&performance.now()-lastPos>6000)d3note('3D-byn svarar inte — prova att ladda om sidan.');sync()},200);
/* andra spelare i staden skickas till 3D-lagret */
setInterval(()=>{if(!vis||!fr)return;try{const k=JSON.stringify(lkFull());if(k!==lastLk){lastLk=k;post({t:'look',lk:lk3(JSON.parse(k))})}}catch(e){}if(P.swc!==lastSwc){lastSwc=P.swc;post({t:'swing'})}const list=[];for(const q of peers.values()){if(q.z!=='stad')continue;const w=to3(q.x,q.y);if(Math.abs(w.x)>17.5||Math.abs(w.z-1)>17.5)continue;list.push({id:q.id,n:q.n,x:w.x,z:w.z,sw:q.lsw,dead:!!q.dead,lk:lk3(q.lk)})}post({t:'peers',list});try{const ch=(typeof chan!=='undefined'&&chan)?{k:chan.k,p:+(1-chan.t/chan.m).toFixed(3),l:chanLab(chan)}:null;const ck=JSON.stringify(ch);if(ck!==lastChan){lastChan=ck;post({t:'chan',ch})}}catch(e){}},50);
/* besvarjelser till 3D-byn: fx + skott + markzoner (samma kanal som zonerna, i byns meter) */
setInterval(()=>{if(!vis||!fr)return;const now=performance.now(),R=1500;
 const nf=[];for(const o of fx)if(!seenFx.has(o)){seenFx.add(o);if(FXK[o.k]&&Math.hypot((o.x!==undefined?o.x:o.x1)-P.x,(o.y!==undefined?o.y:o.y1)-P.y)<1100){const w=to3(o.x!==undefined?o.x:o.x1,o.y!==undefined?o.y:o.y1),w2=(o.x2!==undefined)?to3(o.x2,o.y2):null;nf.push({k:o.k,x:+w.x.toFixed(2),z:+w.z.toFixed(2),r:+((o.r||50)/U).toFixed(2),c:o.c,a:o.a,x1:+w.x.toFixed(2),z1:+w.z.toFixed(2),x2:w2?+w2.x.toFixed(2):undefined,z2:w2?+w2.z.toFixed(2):undefined,dur:o.m||o.t});if((o.k==='beam'||o.k==='pillar'||(o.k==='ring'&&(o.r||0)>=100))&&Math.hypot((o.x!==undefined?o.x:o.x1)-P.x,(o.y!==undefined?o.y:o.y1)-P.y)<220)lastCast=now}}
 if(nf.length)post({t:'fx',l:nf.slice(0,20)});
 if(now-lastCast<450&&now-lastCastSent>500){lastCastSent=now;post({t:'cast'})}
 const sh=shots.filter(q=>Math.hypot(q.x-P.x,q.y-P.y)<R).slice(0,20).map(q=>{const w=to3(q.x,q.y);return{x:+w.x.toFixed(2),z:+w.z.toFixed(2),vx:+((q.vx||0)/U).toFixed(2),vy:+((q.vy||0)/U).toFixed(2),c:q.c,k:q.k}});
 post({t:'sh',l:sh});/* även tom lista: annars fryser sista skottet kvar i spel.js (SH rensas aldrig) */
 try{const gz=[];
  if(typeof GZ!=='undefined')for(const z of GZ)if(z.t>0&&Math.hypot(z.x-P.x,z.y-P.y)<R){const w=to3(z.x,z.y);gz.push({x:+w.x.toFixed(2),z:+w.z.toFixed(2),r:+((z.r||60)/U).toFixed(2),c:ELC3[z.e]||ELC3.frost,dur:+z.t.toFixed(2)})}
  if(typeof HZV!=='undefined')for(const z of HZV)if(z.t>0&&Math.hypot(z.x-P.x,z.y-P.y)<R){const w=to3(z.x,z.y);gz.push({x:+w.x.toFixed(2),z:+w.z.toFixed(2),r:+((z.r||60)/U).toFixed(2),c:z.c==='nature'?'#8ae05a':'#ffd84a',heal:1,dur:+z.t.toFixed(2)})}
  if(gz.length)post({t:'gz',l:gz.slice(0,12)})}catch(e){}}
,100);
/* presensen (positionen andra ser) ska vara den riktiga 3D-positionen, inte den fastnålade */
if(typeof pushPresence==='function'){const _pp=pushPresence;pushPresence=function(now){if(!vis)return _pp.apply(this,arguments);presT=Math.min(presT,now-55);
 const sx=P.x,sy=P.y,sf=P.face,m=to2(hx,hz);P.x=m.x;P.y=m.y;P.face=Math.PI/2-hf;try{return _pp.apply(this,arguments)}finally{P.x=sx;P.y=sy;P.face=sf}}}
})();
