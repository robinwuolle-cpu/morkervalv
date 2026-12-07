/* Kronstad i 3D: startbyn (startby.html?inb=1) ligger som ett lager över spelet medan man är i zonen 'stad'.
   Spelets egna system används oförändrade: när 3D-hjälten står vid ett stånd, en port eller en dörr flyttas spelets position P
   till motsvarande plats i den gamla kartan, så att knappen, panelerna, portarna och dörrarna fungerar som förut.
   Gamla 2D-staden: lägg ?gammalstad=1 efter adressen (eller ta bort skriptraden i index.html). Kartor och speldata är orörda. */
(function(){
'use strict';
if(/[?&]gammalstad=1/.test(location.search)||typeof Z==='undefined'||typeof P==='undefined')return;
const R=2.7,MOVE={w:1,a:1,s:1,d:1,arrowup:1,arrowdown:1,arrowleft:1,arrowright:1};
/* 3D-byns koordinater <-> gamla kartans pixlar (så att andra spelare, även med gamla 2D-läget, ser samma plats) */
const U=48,cx=()=>Z.sx,cy=()=>Z.sy,to2=(x,z)=>({x:cx()+x*U,y:cy()+(z-1)*U}),to3=(x,y)=>({x:(x-cx())/U,z:(y-cy())/U+1});
let lastLk='',fr=null,S=null,hx=1.2,hz=4.9,hf=0,vis=false,parkAt=null,parkZ=null;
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
 if(on){if(!fr){fr=document.createElement('iframe');fr.id='stad3d';fr.title='Kronstad 3D';fr.src='startby.html?inb=1&v=10';fr.setAttribute('allow','');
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
setInterval(()=>{if(vis)sync()},50);
setInterval(()=>{const inGame=typeof hero!=='undefined'&&hero&&Z&&Z.z==='stad'&&document.getElementById('start')&&getComputedStyle(document.getElementById('start')).display==='none';show(!!inGame);sync()},200);
/* andra spelare i staden skickas till 3D-lagret */
setInterval(()=>{if(!vis||!fr)return;try{const k=JSON.stringify(lkFull());if(k!==lastLk){lastLk=k;post({t:'look',lk:JSON.parse(k)})}}catch(e){}const list=[];for(const q of peers.values()){if(q.z!=='stad')continue;const w=to3(q.x,q.y);if(Math.abs(w.x)>17.5||Math.abs(w.z-1)>17.5)continue;list.push({id:q.id,n:q.n,x:w.x,z:w.z,sw:q.lsw,dead:!!q.dead,lk:q.lk})}post({t:'peers',list})},50);
/* presensen (positionen andra ser) ska vara den riktiga 3D-positionen, inte den fastnålade */
if(typeof pushPresence==='function'){const _pp=pushPresence;pushPresence=function(now){if(!vis)return _pp.apply(this,arguments);presT=Math.min(presT,now-55);
 const sx=P.x,sy=P.y,sf=P.face,m=to2(hx,hz);P.x=m.x;P.y=m.y;P.face=Math.PI/2-hf;try{return _pp.apply(this,arguments)}finally{P.x=sx;P.y=sy;P.face=sf}}}
})();
