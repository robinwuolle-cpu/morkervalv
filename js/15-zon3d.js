/* 3D-zoner: zon.html (iframe) ritar spelets egen zon i 3D. Spelet styr allt (rörelse, strid, plundring, portar);
   den här filen skickar bara läget (hjälte, monster, andra spelare, föremål) till vyn. Iframen släpper igenom alla pekhändelser,
   så spelets egen styrning fungerar oförändrad. 3D är PAUSAT som standard (Robins beslut 2026-12-09):
   2D visas tills spelaren slår på 3D under Inställningar → Grafik (SETG.d3). Stäng av med
   ?gammalstad=1 (gäller även zonerna), tvinga på med ?3d=1. */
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
let visSince=0;
/* 3D i alla stridszoner (staden har egen 3D-vy i js/14-stad3d.js; hus/ghall/hem och GM-världen har ingen 3D-karta) */
const DG=z=>z==='askgrav'||z==='isgrotta'||z==='smedja'||z==='pyramid'||z==='leviatan'||z==='stormtron'||z==='eldhjarta'||z==='iskrypta';/* de åtta nya dungeonerna (VD, js/11-start.js) — egna teman, samma mönster som urskog */
const OK=z=>z==='aska'||z==='frost'||z==='helv'||z==='trask'||z==='oken'||z==='sjunken'||z==='himmel'||z==='vulkan'||z==='borg'||z==='bg'||z==='raid'||z==='raid2'||z==='torn'||z==='larena'||z==='drake'||z==='urskog'||z==='avgrund'||DG(z)||String(z).startsWith('dung')||String(z).startsWith('ar1:'),
TK=z=>z==='aska'?'aska':(z==='frost'||z==='borg'||z==='raid2'||z==='torn'||z==='drake')?'frost':String(z).startsWith('dung')?'dung':(z==='bg'||z==='larena')?'arena':String(z).startsWith('ar1:')?'ar1':z==='urskog'?'urskog':z==='avgrund'?'dung':DG(z)?z:'aska',U=48;let fr=null,vis=false,ready=false,mapZ=null,pn=0,sent=new WeakSet(),seenFx=new WeakSet(),lastBan='',lastSwc=0,lastSw=0;const FXK={ring:1,shock:1,circle:1,decal:1,tile:1,arc:1,boom:1,puff:1,pillar:1,beam:1,streak:1};
let lastGate='';
/* antal blockerade grindrutor per grind (0 = öppen); används både för closed-flaggan och för att upptäcka när en grind öppnas/stängs */
const gateN=g=>{let c=0;for(let y=g.y0;y<=g.y1;y++)if(Z.fb&&Z.fb.has(y*Z.N+g.x))c++;return c};
/* 2D-elementfarger (js/6-v5.js ELC, andra fargen) for markzoner som inte ar fx */
const ELC3={fire:'#ff6a1e',frost:'#7fd0ff',arcane:'#b47cff',holy:'#ffd84a',shadow:'#7a4ab8',fel:'#7dff4a',nature:'#8ae05a',blood:'#ff3a4a',poison:'#b0e02a',phys:'#e0c090',earth:'#c0904a'};
let lastCast=0;/* senaste besvarjelse (beam/pillar/stor ring nara hjalten) -> cast-pose i 3D */
let lastSmoke=0;/* senaste rök-täckning som skickats till 3D-vyn (Nidhögg fas 4) */
/* Nidhöggs telegrafer (drState().ev, js/10-v11.js) -> markzoner för 3D: i 2D ritas varningen
   (ring/kon/is/pentagram/slem/låga/förstening) på golvet, men till 3D skickades bara elden
   vid träff (fx boom/beam) — därför syntes spellen knappt och gick inte att undvika. */
const drGz=s=>{const out=[];if(!s||!Array.isArray(s.ev))return out;
 for(const e of s.ev){if(!e||!e.k)continue;const warn=e.t>0,act=!warn&&e.t>-(e.d||0);if(!warn&&!act)continue;const dur=warn?e.t:e.t+(e.d||0);if(dur<=0)continue;
  const b={x:Math.round(e.x),y:Math.round(e.y),r:Math.round(e.r),dur:+dur.toFixed(2)};
  if(e.k==='ring')out.push(Object.assign({c:'#ff5a3a'},b));
  else if(e.k==='ice')out.push(Object.assign({c:'#7fd0ff'},b));
  else if(e.k==='slime')out.push(Object.assign({c:'#6aff3a'},b));
  else if(e.k==='flame')out.push(Object.assign({c:'#ff8a2e'},b));
  else if(e.k==='cone')out.push(Object.assign({c:act?'#ffc23a':'#ff8a2e',k:'cone',a:+e.a.toFixed(2)},b));
  else if(e.k==='penta')out.push(Object.assign({c:act?'#ffb02a':'#ff5a3a',k:'star',a:+e.a.toFixed(2)},b));
  else if(e.k==='stun'){const q=e.id===myLab?P:peers.get(e.id);if(q)out.push({x:Math.round(q.x),y:Math.round(q.y),r:40,c:'#ffcf3a',dur:+dur.toFixed(2)})}}
 return out};
const drSmoke=s=>{let sm=0;if(s&&Array.isArray(s.ev))for(const e of s.ev){if(e.k!=='smoke')continue;const since=-e.t,left=e.t+(e.d||0);if(since>=0&&left>0)sm=Math.max(sm,Math.min(1,since/2,left/2))}return sm};
/* kanaliserings-etikett till 3D (laddningsbaren ovanför hjälten): samma texter som 2D-åtgärderna */
const chanLab=c=>{if(!c)return'';if(c.k==='node'&&c.n)return(c.n.ore?'Bryt ':'Plocka ')+(typeof MATN!=='undefined'&&MATN[c.n.m]?MATN[c.n.m].toLowerCase():'');if(c.k==='fish')return'Fiska';if(c.k==='tp')return'Reser…';if(c.k==='fort')return'Erövrar fortet…';if(c.k==='mtp')return'Hemstenen…';return''};
const post=m=>{if(fr&&fr.contentWindow)fr.contentWindow.postMessage(m,location.origin)};
function show(on){if(on===vis)return;vis=on;
 if(on){if(!fr){fr=document.createElement('iframe');fr.id='zon3d';fr.title='3D-zon';fr.src='zon.html?inb=1&v=19';fr.setAttribute('tabindex','-1');
  fr.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:1;background:#120a0c;pointer-events:none';document.body.append(fr)}
  fr.style.display='block'}else if(fr){fr.style.display='none';mapZ=null;visSince=0;d3noteHide()}}
addEventListener('message',e=>{if(e.origin!==location.origin||!fr||e.source!==fr.contentWindow||!e.data)return;if(e.data.t==='ready'){ready=true;mapZ=null;visSince=0;d3noteHide()}else if(e.data.t==='nogl'){d3note('WebGL 2 saknas i den här webbläsaren — 3D kan inte visas här.')}});
const near=(l,k)=>l.filter(e=>Math.hypot(e.x-P.x,e.y-P.y)<k).map(e=>({x:Math.round(e.x),y:Math.round(e.y)}));
setInterval(()=>{
 /* värme: getComputedStyle tvingar fram en stilberäkning – läs startskärmens läge högst var 300:e ms i stället för 30 ggr/s */
 const _st=document.getElementById('start');const _n=performance.now();if(!(_n-(window.__stT||0)<300)){window.__stT=_n;window.__stOff=!_st||getComputedStyle(_st).display==='none'}
 const inGame=typeof hero!=='undefined'&&hero&&Z&&OK(Z.z)&&window.__stOff;show(!!inGame&&d3on());
 if(vis&&!ready){if(!visSince)visSince=performance.now();else if(performance.now()-visSince>6000)d3note('3D-zonen svarar inte (WebGL/zon-vy laddar inte) — prova att ladda om sidan.')}
 if(!vis||!ready)return;
 const gs=(Z.gates||[]).map(gateN).join(',');
 if(gs!==lastGate){lastGate=gs;mapZ=null}
 if(mapZ!==Z.z){mapZ=Z.z;{const M=Uint8Array.from(Z.M);if(Z.fb)for(const i of Z.fb)M[i]=1;post({t:'map',z:Z.z,th:TK(Z.z),N:Z.N,M})}}
 const now=performance.now(),R=1500,mobsOut=[];
 const bots=[];
 for(const m of mobs){if(m.dead||Math.hypot(m.x-P.x,m.y-P.y)>R)continue;if(!m._zi)m._zi=++pn;const b=MT[m.t]||{};
  if(m.arb){if((m.lunge>0)&&!(m._lw>0))m._sw=(m._sw||0)+1;m._lw=m.lunge;bots.push({id:'b'+m._zi,n:m.n||'Motståndare',x:m.x,y:m.y,f:Math.atan2(P.y-m.y,P.x-m.x),sw:m._sw||0,lk:m.lk,hp:Math.max(0,m.hp/m.mhp),cast:(m.cast?1:0)});continue}
  mobsOut.push({i:m._zi,x:Math.round(m.x),y:Math.round(m.y),t:m.t,r:m.r||b.r||13,hp:Math.round(m.hp),mhp:Math.round(m.mhp||m.hp),e:m.el?1:0,h:m.hit>0?1:0,n:m.nm||m.n||b.n,l:m.lv,b:(m.ub||m.vb)?1:0,alt:m.flyT>0?1:0,motion:enemyMotion(m,now)})}
/* raidbossar (RAM i js/10-v11.js) och Nidhögg (DM) ligger inte i mobs — skicka dem som monster så de syns i 3D */
try{
 if(Z.z==='raid'&&typeof RAM!=='undefined')for(const k in RAM){const m=RAM[k];if(!m||m.dead||Math.hypot(m.x-P.x,m.y-P.y)>R)continue;if(!m._zi)m._zi=++pn;mobsOut.push({i:m._zi,x:Math.round(m.x),y:Math.round(m.y),t:m.t||0,r:m.r||46,hp:Math.round(m.hp),mhp:Math.round(m.mhp||m.hp),e:0,h:0,n:m.n||'Boss',l:m.lv||60,b:1,motion:enemyMotion(m,now),...raFace(m)})}
 /* Nidhögg skickas alltid i drake (ingen avståndsgräns): hemmet ligger 1584 px från spawn, utanför R=1500, så bossen poppade in sent i 3D. dr:1 = egen drakmodell i zon.js, alt = flyghöjd (drAlt, 0..1), f = riktning. */
 if(Z.z==='drake'&&typeof DM!=='undefined'&&DM&&!DM.dead){if(!DM._zi)DM._zi=++pn;mobsOut.push({i:DM._zi,x:Math.round(DM.x),y:Math.round(DM.y),t:3,r:DM.r||58,hp:Math.round(DM.hp),mhp:Math.round(DM.mhp||DM.hp),e:0,h:0,n:'Nidhögg',l:DM.lv||60,b:1,dr:1,f:DM.f,motion:enemyMotion(DM,now),alt:(typeof drAlt!=='undefined'?+drAlt.toFixed(2):0)})}
}catch(e){}
 post({t:'st',hero:{x:P.x,y:P.y,f:P.face,sw:P.swc,dead:P.dead>0,hp:P.hp,lh:P.lh||0,abs:(P.absorb>0&&performance.now()<(P.absT||0))?1:0,cast:(now-lastCast<450)?1:0,ch:(()=>{try{return chan?{k:chan.k,p:+(1-chan.t/chan.m).toFixed(3),l:chanLab(chan)}:null}catch(e){return null}})(),cp:(P.cp?{k:P.cp.k,x:Math.round(P.cp.x),y:Math.round(P.cp.y)}:null),lk:(()=>{try{return lkFull()}catch(e){return null}})()},shots:shots.filter(q=>Math.hypot(q.x-P.x,q.y-P.y)<R).slice(0,40).concat((typeof BSH!=='undefined'?BSH.filter(q=>Math.hypot(q.x-P.x,q.y-P.y)<R):[])).slice(0,40).map(q=>({x:Math.round(q.x),y:Math.round(q.y),vx:Math.round(q.vx),vy:Math.round(q.vy),c:q.col||q.c,k:q.k})),mobs:mobsOut,
  peers:[...peers.values()].filter(q=>q.z===Z.z&&!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<R).map(q=>({id:q.id,n:q.n,x:q.x,y:q.y,f:q.f,sw:q.lsw,lk:q.lk})).concat(bots)});
 {const n2=performance.now();if(P.swc!==lastSwc){lastSwc=P.swc;lastSw=n2}else if(typeof atkHeld!=='undefined'&&atkHeld&&!(P.dead>0)&&n2-lastSw>560){lastSw=n2;post({t:'swing'})}}
 const nf=[];for(const o of fx)if(!seenFx.has(o)){seenFx.add(o);if(FXK[o.k]&&Math.hypot((o.x!==undefined?o.x:o.x1)-P.x,(o.y!==undefined?o.y:o.y1)-P.y)<1100){nf.push({k:o.k,x:o.x,y:o.y,r:o.r,c:o.c,a:o.a,x1:o.x1,y1:o.y1,x2:o.x2,y2:o.y2,dur:o.m||o.t,dr:(Z.z==='drake'&&o.k==='beam'&&o.c==='#ff8a2e')?1:0});/* Nidhögg-flamma: enda strålen med #ff8a2e i drake — 3D-vyn ritar den från drakens mun */if((o.k==='beam'||o.k==='pillar'||(o.k==='ring'&&(o.r||0)>=100))&&Math.hypot((o.x!==undefined?o.x:o.x1)-P.x,(o.y!==undefined?o.y:o.y1)-P.y)<220)lastCast=now}}
 if(nf.length)post({t:'fx',l:nf.slice(0,20)});
 {const t=[];try{if(typeof AR!=='undefined'){const n=performance.now(),m=AR.m;if(AR.q&&!m){const s=Math.floor((Date.now()-AR.qT)/1000);t.push(['I kön · Arena 1 mot 1 · '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),'#ffcf6a',13])}
  if(m&&arIn()){if(m.state==='wait'){const s=Math.ceil((m.open-n)/1000);t.push(['Grindarna öppnas om '+s,'#ffcf6a',s<=5?30:20])}else if(m.state==='fight'&&n-m.open<1500)t.push(['STRID!','#ff5a3a',40]);else if(m.state==='done')t.push([m.res?'SEGER':'FÖRLUST',m.res?'#9fe39a':'#ff5a5a',40])}}}catch(e){}
  if(typeof raidBan!=='undefined'&&raidBan&&Z.z==='raid'&&performance.now()<raidBan.until){t.push([raidBan.n,'#ffd66a',30]);if(raidBan.s)t.push([raidBan.s,'#f3ead8',16])}
  const k=JSON.stringify(t);if(k!==lastBan){lastBan=k;post({t:'ban',l:t})}}
 for(const o of txt)if(!sent.has(o)){sent.add(o);if(Math.hypot(o.x-P.x,o.y-P.y)<900)post({t:'pop',x:o.x,y:o.y,txt:String(o.s).slice(0,24),c:o.c})}
 if(now-(setInterval.pt||0)>250){setInterval.pt=now;
  post({t:'props',nodes:(Z.nodes||[]).filter(n=>Math.hypot(n.x-P.x,n.y-P.y)<R).map(n=>({x:Math.round(n.x),y:Math.round(n.y),o:n.ore?1:0,a:now>=n.cd?1:0})),
   chests:(Z.chests||[]).filter(c=>!hero.ch.includes(c.id)&&Math.hypot(c.x-P.x,c.y-P.y)<R).map(c=>({x:c.x,y:c.y})),
   gates:(Z.gates||[]).map(g=>({x:g.x,y0:g.y0,y1:g.y1,closed:gateN(g)>0})),torches:near(Z.torches||[],R),wps:near(Z.wps||[],R),portals:near(Z.portals||[],R),st:near(Z.st||[],R),
   walls:(typeof Z.wl!=='undefined'&&Z.wl&&Z.wl.size?[...Z.wl.entries()].filter(([id,w])=>Date.now()<w.u).map(([id,w])=>({x:Math.round((id%Z.N+.5)*U),y:Math.round((Math.floor(id/Z.N)+.5)*U),k:w.k})):[])});
  /* markzoner (js/7-v6.js GZ: Isstorm/Stjarnfall; js/10-v11.js HZV: Ljusbrunn/Bon/Forsoning/Vildvaxt) */
  try{const gz=[];
   if(typeof GZ!=='undefined')for(const z of GZ)if(z.t>0&&Math.hypot(z.x-P.x,z.y-P.y)<R)gz.push({x:Math.round(z.x),y:Math.round(z.y),r:Math.round(z.r),c:ELC3[z.e]||ELC3.frost,dur:+z.t.toFixed(2)});
   if(typeof HZV!=='undefined')for(const z of HZV)if(z.t>0&&Math.hypot(z.x-P.x,z.y-P.y)<R)gz.push({x:Math.round(z.x),y:Math.round(z.y),r:Math.round(z.r),c:z.c==='nature'?'#8ae05a':'#ffd84a',heal:1,dur:+z.t.toFixed(2)});
   /* Marktelegrafer (UTG, js/11-start.js) i alla zoner — cirkel/ring/glänta direkt, linje/kon
      som sann form (v157:s Krossande slag är en kon; en omslutande cirkel täcker inte konens
      ytterhörn, så faran skulle underskattas). Rött = fara, som i 2D; glänta grön = säker. */
   if(typeof UTG!=='undefined'&&UTG.length)for(const o of UTG){if(!(o.t>0))continue;
    if(o.k==='circle')gz.push({x:Math.round(o.x),y:Math.round(o.y),r:Math.round(o.r),c:'#ff5a3a',dur:+o.t.toFixed(2)});
    else if(o.k==='ring')gz.push({x:Math.round(o.x),y:Math.round(o.y),r:Math.round(o.r),c:'#ff5a3a',dur:+o.t.toFixed(2)});
    else if(o.k==='soak')gz.push({x:Math.round(o.x),y:Math.round(o.y),r:Math.round(o.r),c:'#b46aff',heal:1,dur:+o.t.toFixed(2)});
    else if(o.k==='glade')gz.push({x:Math.round(o.x),y:Math.round(o.y),r:Math.round(o.r),c:'#8ae05a',heal:1,dur:+o.t.toFixed(2)});
    else if(o.k==='line')gz.push({k:'line',x:Math.round(o.x),y:Math.round(o.y),a:+o.a.toFixed(2),len:Math.round(o.len),w:Math.round(o.w),c:'#ff5a3a',dur:+o.t.toFixed(2)});
    else if(o.k==='cone')gz.push({k:'cone',x:Math.round(o.x),y:Math.round(o.y),a:+o.a.toFixed(2),r:Math.round(o.r),sp:o.sp||.5,c:'#ff5a3a',dur:+o.t.toFixed(2)})}
   /* Raid: bossens mark-AoE (aoeSeen, js/2-regler.js) ritas rött i 2D men skickades aldrig
      till 3D — röd cirkel (r:78, samma som skadans radie) tills den smäller. */
   if(Z.z==='raid'&&typeof aoeSeen!=='undefined')for(const[,a]of aoeSeen){if(a.done)continue;const dur=(a.at-now)/1000;if(dur<=0)continue;gz.push({x:Math.round(a.x),y:Math.round(a.y),r:78,c:'#ff5a3a',dur:+dur.toFixed(2)})}
   /* Nidhögg (drake): telegrafer + rök — samma källa som 2D (drState().ev), så 3D är
      exakt lika snabb som 2D för alla i gruppen. */
   if(Z.z==='drake'&&typeof drState==='function'){try{const s=drState();for(const g of drGz(s))gz.push(g);const sm=drSmoke(s);if(Math.abs(sm-lastSmoke)>.04){lastSmoke=sm;post({t:'smoke',v:+sm.toFixed(2)})}}catch(e){}}
   if(gz.length)post({t:'gz',l:gz.slice(0,20)});}catch(e){}}
},33);
})();

/* Robin 04:41: raidbossen ska stå vänd mot den den slåss med (tanken), inte snurra efter spelaren. f = vinkel i 2D, fb = använd den i 3D. */
function raFace(m){try{const b=RA.bs.find(x=>x.i===m.ri);if(!b||!b.tg)return{};let t=null;if(b.tg===myLab)t=P;else t=(typeof BOTS!=='undefined'&&BOTS.find(x=>x.id===b.tg))||peers.get(b.tg);if(!t)return{};return{f:Math.atan2(t.y-m.y,t.x-m.x),fb:1}}catch(e){return{}}}
