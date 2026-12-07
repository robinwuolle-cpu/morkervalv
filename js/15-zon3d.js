/* 3D-zoner: zon.html (iframe) ritar spelets egen zon i 3D. Spelet styr allt (rörelse, strid, plundring, portar);
   den här filen skickar bara läget (hjälte, monster, andra spelare, föremål) till vyn. Iframen släpper igenom alla pekhändelser,
   så spelets egen styrning fungerar oförändrad. Stäng av med ?gammalstad=1 (gäller även zonerna). */
(function(){
'use strict';
if(/[?&]gammalstad=1/.test(location.search)||typeof Z==='undefined'||typeof P==='undefined')return;
const OK=z=>z==='aska'||z==='larena'||String(z).startsWith('ar1:'),TK=z=>z==='aska'?'aska':'arena',U=48;let fr=null,vis=false,ready=false,mapZ=null,pn=0,sent=new WeakSet(),seenFx=new WeakSet(),lastBan='',lastSwc=0,lastSw=0;const FXK={ring:1,shock:1,circle:1,decal:1,tile:1,arc:1,boom:1,puff:1,pillar:1,beam:1};
const post=m=>{if(fr&&fr.contentWindow)fr.contentWindow.postMessage(m,location.origin)};
function show(on){if(on===vis)return;vis=on;
 if(on){if(!fr){fr=document.createElement('iframe');fr.id='zon3d';fr.title='3D-zon';fr.src='zon.html?inb=1&v=5';fr.setAttribute('tabindex','-1');
  fr.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:1;background:#120a0c;pointer-events:none';document.body.append(fr)}
  fr.style.display='block'}else if(fr){fr.style.display='none';mapZ=null}}
addEventListener('message',e=>{if(e.origin===location.origin&&fr&&e.source===fr.contentWindow&&e.data&&e.data.t==='ready'){ready=true;mapZ=null}});
const near=(l,k)=>l.filter(e=>Math.hypot(e.x-P.x,e.y-P.y)<k).map(e=>({x:Math.round(e.x),y:Math.round(e.y)}));
setInterval(()=>{
 const inGame=typeof hero!=='undefined'&&hero&&Z&&OK(Z.z)&&getComputedStyle(document.getElementById('start')).display==='none';show(!!inGame);
 if(!vis||!ready)return;
 if(mapZ!==Z.z){mapZ=Z.z;{const M=Uint8Array.from(Z.M);if(Z.fb)for(const i of Z.fb)M[i]=1;post({t:'map',z:Z.z,th:TK(Z.z),N:Z.N,M})}}
 const now=performance.now(),R=1500,mobsOut=[];
 const bots=[];
 for(const m of mobs){if(m.dead||Math.hypot(m.x-P.x,m.y-P.y)>R)continue;if(!m._zi)m._zi=++pn;const b=MT[m.t]||{};
  if(m.arb){if((m.lunge>0)&&!(m._lw>0))m._sw=(m._sw||0)+1;m._lw=m.lunge;bots.push({id:'b'+m._zi,n:m.n||'Motståndare',x:m.x,y:m.y,f:Math.atan2(P.y-m.y,P.x-m.x),sw:m._sw||0,lk:m.lk,hp:Math.max(0,m.hp/m.mhp)});continue}
  mobsOut.push({i:m._zi,x:Math.round(m.x),y:Math.round(m.y),t:m.t,r:m.r||b.r||13,hp:Math.round(m.hp),mhp:Math.round(m.mhp||m.hp),e:m.el?1:0,h:m.hit>0?1:0,n:m.nm||m.n||b.n,l:m.lv})}
 post({t:'st',hero:{x:P.x,y:P.y,f:P.face,sw:P.swc,dead:P.dead>0,hp:P.hp,lk:(()=>{try{return lkFull()}catch(e){return null}})()},shots:shots.filter(q=>Math.hypot(q.x-P.x,q.y-P.y)<R).slice(0,40).map(q=>({x:Math.round(q.x),y:Math.round(q.y),vx:Math.round(q.vx),vy:Math.round(q.vy),c:q.c})),mobs:mobsOut,
  peers:[...peers.values()].filter(q=>q.z===Z.z&&!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<R).map(q=>({id:q.id,n:q.n,x:q.x,y:q.y,f:q.f,sw:q.lsw,lk:q.lk})).concat(bots)});
 {const n2=performance.now();if(P.swc!==lastSwc){lastSwc=P.swc;lastSw=n2}else if(typeof atkHeld!=='undefined'&&atkHeld&&!(P.dead>0)&&n2-lastSw>560){lastSw=n2;post({t:'swing'})}}
 const nf=[];for(const o of fx)if(!seenFx.has(o)){seenFx.add(o);if(FXK[o.k]&&Math.hypot((o.x!==undefined?o.x:o.x1)-P.x,(o.y!==undefined?o.y:o.y1)-P.y)<1100)nf.push({k:o.k,x:o.x,y:o.y,r:o.r,c:o.c,a:o.a,x1:o.x1,y1:o.y1,x2:o.x2,y2:o.y2,dur:o.m||o.t})}
 if(nf.length)post({t:'fx',l:nf.slice(0,20)});
 {const t=[];try{if(typeof AR!=='undefined'){const n=performance.now(),m=AR.m;if(AR.q&&!m){const s=Math.floor((Date.now()-AR.qT)/1000);t.push(['I kön · Arena 1 mot 1 · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),'#ffcf6a',13])}
  if(m&&arIn()){if(m.state==='wait'){const s=Math.ceil((m.open-n)/1000);t.push(['Grindarna öppnas om '+s,'#ffcf6a',s<=5?30:20])}else if(m.state==='fight'&&n-m.open<1500)t.push(['STRID!','#ff5a3a',40]);else if(m.state==='done')t.push([m.res?'SEGER':'FÖRLUST',m.res?'#9fe39a':'#ff5a5a',40])}}}catch(e){}
  const k=JSON.stringify(t);if(k!==lastBan){lastBan=k;post({t:'ban',l:t})}}
 for(const o of txt)if(!sent.has(o)){sent.add(o);if(Math.hypot(o.x-P.x,o.y-P.y)<900)post({t:'pop',x:o.x,y:o.y,txt:String(o.s).slice(0,24),c:o.c})}
 if(now-(setInterval.pt||0)>250){setInterval.pt=now;
  post({t:'props',nodes:(Z.nodes||[]).filter(n=>Math.hypot(n.x-P.x,n.y-P.y)<R).map(n=>({x:Math.round(n.x),y:Math.round(n.y),o:n.ore?1:0,a:now>=n.cd?1:0})),
   chests:(Z.chests||[]).filter(c=>!hero.ch.includes(c.id)&&Math.hypot(c.x-P.x,c.y-P.y)<R).map(c=>({x:c.x,y:c.y})),
   gates:(Z.gates||[]).map(g=>({x:g.x,y0:g.y0,y1:g.y1,closed:!!(Z.fb&&Z.fb.has(g.y0*Z.N+g.x))})),torches:near(Z.torches||[],R),wps:near(Z.wps||[],R),portals:near(Z.portals||[],R),st:near(Z.st||[],R)})}
},33);
})();
