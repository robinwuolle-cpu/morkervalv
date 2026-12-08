/* Kronstad i 3D: AVSTÄNGD sedan v135 (2026-12-08, på Robins begäran).
   3D-lagret (startby.html?inb=1) låg som ett lager över 2D-spelet i zonen 'stad' och tog alla touch-tryck:
   två fingrar (springa + rolla) tolkades som nyp-zoom i 3D-vyn i stället för springa/rolla i 2D.
   Staden kör därför alltid gamla 2D-läget nu. Koden nedan är orörd för att det ska gå att återställa:
   ta bort return-raden märkt STAD3D_AV nedan så är 3D-byn tillbaka.
   Zoner påverkas inte: 3D i stridszoner styrs av js/15-zon3d.js. Kartor och speldata är orörda. */
(function(){
'use strict';
return; /* STAD3D_AV: Kronstad 3D avstängd — ta bort denna rad för att återställa 3D-byn */
if(/[?&]gammalstad=1/.test(location.search)||typeof Z==='undefined'||typeof P==='undefined')return;
const R=2.7,MOVE={w:1,a:1,s:1,d:1,arrowup:1,arrowdown:1,arrowleft:1,arrowright:1};
/* 3D-byns koordinater <-> gamla kartans pixlar (så att andra spelare, även med gamla 2D-läget, ser samma plats) */
const U=48,cx=()=>Z.sx,cy=()=>Z.sy,to2=(x,z)=>({x:cx()+x*U,y:cy()+(z-1)*U}),to3=(x,y)=>({x:(x-cx())/U,z:(y-cy())/U+1});
let lastLk='',fr=null,S=null,hx=1.2,hz=4.9,hf=0,vis=false,parkAt=null,parkZ=null,seenFx=new WeakSet(),lastCast=0,lastCastSent=0,lastSwc=0;
const FXK={ring:1,shock:1,circle:1,decal:1,tile:1,arc:1,boom:1,puff:1,pillar:1,beam:1,streak:1};
const ELC3={fire:'#ff6a1e',frost:'#7fd0ff',arcane:'#b47cff',holy:'#ffd84a',shadow:'#7a4ab8',fel:'#7dff4a',nature:'#8ae05a',blood:'#ff3a4a',poison:'#b0e02a',phys:'#e0c090',earth:'#c0904a'};
/* lk-falt med 2D-pixlar (kz/hj/dj) -> byns meter-koordinater, sa spel.js slipper Z.sx/Z.sy */
function lk3(lk){if(!lk||typeof lk!=='object')return lk;const o=Object.assign({},lk);
 if(Array.isArray(o.kz)&&o.kz.length===4){const w=to3(o.kz[0],o.kz[1]);o.kz=[+w.x.toFixed(2),+w.z.toFixed(2),+(o.kz[2]/U).toFixed(2),o.kz[3]]}
 if(Array.isArray(o.hj)&&o.hj.length===3){const w=to3(o.hj[0],o.hj[1]);o.hj=[+w.x.toFixed(2),+w.z.toFixed(2),+(o.hj[2]/U).toFixed(2)]}
 if(Array.isArray(o.dj)&&o.dj.length===4){const a=to3(o.dj[0],o.dj[1]),b=to3(o.dj[2],o.dj[3]);o.dj=[+a.x.toFixed(2),+a.z.toFixed(2),+b.x.toFixed(2),+b.z.toFixed(2)]}
 return o}
const D3=window.D3=()=>({vis,hx,hz,S});
fetch('startby/stationer.json?v=1').then(r=>r.json()).then(j=>{S=j}).catch(e=>console.warn('stationer.json',e));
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
function sync(){if(!vis)return;if(realMode()){const m=to2(hx,hz);P.x=m.x;P.y=m.y;P.face=Math.PI/2-hf;return}const g=target()||nearPeer()||park();P.x=g.x;P.y=g.y}
function show(on){if(on===vis)return;vis=on;
 if(on){if(!fr){fr=document.createElement('iframe');fr.id='stad3d';fr.title='Kronstad 3D';fr.src='startby.html?inb=1&v=12';fr.setAttribute('allow','');
  fr.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:1;background:#171c26;display:block';document.body.append(fr)}
  fr.style.display='block';sync()}
 else if(fr){fr.style.display='none';try{fr.contentWindow.postMessage({t:'clear'},location.origin)}catch(e){}}}
const post=m=>{if(fr&&fr.contentWindow)fr.contentWindow.postMessage(m,location.origin)};
addEventListener('message',e=>{if(e.origin!==location.origin||!fr||e.source!==fr.contentWindow)return;const m=e.data;if(!m)return;
 if(m.t==='pos'){hx=m.x;hz=m.z;hf=m.f;sync()}else if(m.t==='atk'){P.swc=(P.swc|0)+1}
 else if(m.t==='fwd'){const ev=new KeyboardEvent(m.type,{key:m.key,code:m.code,bubbles:true,cancelable:true});(document.activeElement&&document.activeElement!==document.body&&document.activeElement.tagName!=='IFRAME'?document.activeElement:document.body).dispatchEvent(ev)}});
/* gå med tangentbordet i 3D-byn, inte i den dolda 2D-kartan */
for(const ty of ['keydown','keyup'])addEventListener(ty,e=>{if(!vis||e.isTrusted===false)return;const k=String(e.key).toLowerCase();if(!MOVE[k])return;
 const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;
 if(ty==='keyup'||!document.getElementById('pnl').hidden){post({t:'key',d:0,key:e.key});if(ty==='keyup')e.stopImmediatePropagation();return}
 post({t:'key',d:1,key:e.key});e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('blur',()=>post({t:'clear'}));
const bA=document.getElementById('bAtk');if(bA)bA.addEventListener('pointerdown',()=>{if(vis)post({t:'hit'})});
/* handkontroll i 3D-byn: 2D-lagrets padPoll (js/7-v6.js) matar inte joy/atkHeld här, så vänster spak
   översätts till samma {t:'key'}-meddelanden som tangentbordet och A till {t:'hit'}.
   Höger spak upp/ner zoomar (sikta är meningslöst här: P parkeras vid stånd, se sync()). */
const PAD_DZ=.2;let padHeld=new Set(),padPrevA=false,padZoomT=0,padLast=0;
function padFirst(){try{const L=navigator.getGamepads?navigator.getGamepads():[];for(const p of L)if(p&&p.connected)return p}catch(e){}return null}
function padRelease(){for(const k of padHeld)post({t:'key',d:0,key:k});padHeld.clear();padPrevA=false}
function padStep(now){const dt=Math.min(.1,Math.max(0,(now-padLast)/1000));padLast=now;
 const pnlEl=document.getElementById('pnl'),pnlOpen=pnlEl&&!pnlEl.hidden;
 if(!vis||pnlOpen){if(padHeld.size)padRelease();return}
 const gp=padFirst();if(!gp){if(padHeld.size)padRelease();return}
 const ax=gp.axes[0]||0,ay=gp.axes[1]||0,want=new Set();
 if(ax>PAD_DZ)want.add('d');else if(ax<-PAD_DZ)want.add('a');
 if(ay>PAD_DZ)want.add('s');else if(ay<-PAD_DZ)want.add('w');
 for(const k of want)if(!padHeld.has(k))post({t:'key',d:1,key:k});
 for(const k of padHeld)if(!want.has(k))post({t:'key',d:0,key:k});
 padHeld=want;
 const a=!!(gp.buttons[0]&&gp.buttons[0].pressed);if(a&&!padPrevA)post({t:'hit'});padPrevA=a;
 const ry=gp.axes[3]||0;if(Math.abs(ry)>PAD_DZ+.05&&now-padZoomT>50){padZoomT=now;post({t:'zoom',d:ry*dt*1.6})}}
requestAnimationFrame(function padLoop(now){requestAnimationFrame(padLoop);try{padStep(now||performance.now())}catch(e){console.warn('pad3d',e)}});
setInterval(()=>{if(vis)sync()},50);
setInterval(()=>{const inGame=typeof hero!=='undefined'&&hero&&Z&&Z.z==='stad'&&document.getElementById('start')&&getComputedStyle(document.getElementById('start')).display==='none';show(!!inGame);sync()},200);
/* andra spelare i staden skickas till 3D-lagret */
setInterval(()=>{if(!vis||!fr)return;try{const k=JSON.stringify(lkFull());if(k!==lastLk){lastLk=k;post({t:'look',lk:lk3(JSON.parse(k))})}}catch(e){}if(P.swc!==lastSwc){lastSwc=P.swc;post({t:'swing'})}const list=[];for(const q of peers.values()){if(q.z!=='stad')continue;const w=to3(q.x,q.y);if(Math.abs(w.x)>17.5||Math.abs(w.z-1)>17.5)continue;list.push({id:q.id,n:q.n,x:w.x,z:w.z,sw:q.lsw,dead:!!q.dead,lk:lk3(q.lk)})}post({t:'peers',list})},50);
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
