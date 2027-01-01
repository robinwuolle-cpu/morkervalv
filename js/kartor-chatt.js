/* Mörkervalv · kartor-chatt.js — båtar på kartor, minimap, portrait-chatt, barberare/transmog
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
/* ================= Båtarna i realtid på världskartan (Robin 2026-12-12) =================
   Färjan + Skytteln syns som båtikoner med namn på världskartan och rör sig
   längs sina rutter medan kartan är öppen (omritning 2 ggr/sekund, timern
   städar sig själv när kartan stängs). Positionen läses från boatAt/boatNow
   och mappas med wmFromWorld — båtlogik, rutter och tider är helt orörda. */
(function(){
 if(typeof drawWorldMap2!=='function'||typeof boatAt!=='function')return;
 const boatMapPos=(t,bi)=>{const s=boatAt(t,bi);if(!s||typeof WGP==='undefined'||!WGP[s.z])return null;
  const [px,py]=wmFromWorld(s.z,s.x,s.y);return{px,py,z:s.z,dwell:!!s.dwell,n:(BOAT_ROUTES[bi]||{}).n||'Båt'}};
 const drawBoats=(x,Wd,Hd)=>{const t=(typeof boatNow==='function')?boatNow():Date.now();
  x.save();
  /* streckade ruttlinjer längs kanalerna */
  BOAT_ROUTES.forEach((R,bi)=>{if(bi>0&&R.legs===BOAT_ROUTES[0].legs)return; /* v469: gemensam rutt ritas en gång */
   x.strokeStyle=bi?'rgba(42,90,106,.75)':'rgba(90,55,20,.7)';
   x.lineWidth=2.5;x.setLineDash([7,6]);x.lineCap='round';
   for(const l of R.legs){if(!WGP[l.z])continue;x.beginPath();
    l.pts.forEach((p,i)=>{const [px,py]=wmFromWorld(l.z,(p[0]+.5)*T,(p[1]+.5)*T);
     i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}
   x.setLineDash([])});
  /* båtarna just nu */
  BOAT_ROUTES.forEach((R,bi)=>{const b=boatMapPos(t,bi);if(!b)return;
   const pulse=1+.12*Math.sin(performance.now()/280+bi*2);
   x.beginPath();x.arc(b.px,b.py,17*pulse,0,7);
   x.fillStyle='rgba(42,90,106,.35)';x.fill();
   x.beginPath();x.arc(b.px,b.py,14,0,7);
   x.fillStyle='#fdf6e0';x.fill();x.strokeStyle=['#b8860b','#2a8a9a','#d05a8a'][bi]||'#5a3a1a';x.lineWidth=2.5;x.stroke();
   x.font='17px sans-serif';x.textAlign='center';x.textBaseline='middle';
   x.fillText(b.dwell?'⚓':'⛵',b.px,b.py+1);
   x.textBaseline='alphabetic';
   const label=b.n+(b.dwell?' · i hamn':'');
   x.font='800 13px sans-serif';const tw=x.measureText(label).width+16;
   const ly=b.py-34<8?b.py+22:b.py-34;
   x.fillStyle='rgba(20,12,6,.88)';x.beginPath();x.roundRect(b.px-tw/2,ly,tw,20,10);x.fill();
   x.strokeStyle='#d9a441';x.lineWidth=1.5;x.stroke();
   x.fillStyle='#ffe9b0';x.fillText(label,b.px,ly+14)});
  x.restore()};
 const _dwm=drawWorldMap2;
 drawWorldMap2=function(x,Wd,Hd){_dwm.apply(this,arguments);
  try{drawBoats(x,Wd,Hd)}catch(e){}};
 /* levande karta: rita om medan världskartan är öppen, städa timern efteråt */
 let boatMapTimer=null;
 const _pmap=PANELS.map;
 PANELS.map=function(T2){_pmap.apply(this,arguments);
  try{
   if(boatMapTimer){clearInterval(boatMapTimer);boatMapTimer=null}
   if(typeof mapTab==='undefined'||mapTab!=='varld')return;
   const c=pnlB.querySelector('canvas');if(!c)return;
   boatMapTimer=setInterval(()=>{
    if(!document.contains(c)||pnlK!=='map'||mapTab!=='varld'||
       (typeof pnl!=='undefined'&&pnl.hidden)){
     clearInterval(boatMapTimer);boatMapTimer=null;return}
    try{drawWorldMap2(c.getContext('2d'),c.width,c.height)}catch(e){}
   },500);
  }catch(e){}};
 window.__boatMap={pos:t=>BOAT_ROUTES.map((R,bi)=>boatMapPos(t||((typeof boatNow==='function')?boatNow():Date.now()),bi)),
  timer:()=>!!boatMapTimer};
})();

/* Zoom på världskartan borttagen (Robin 2026-12-13 00:29): kartan visas
   fast i full vy, zonklick reser direkt. Båtikoner/Lindbyn kvar. */
/* Editorn bara i dev-läge, GM/admin fram för admin (Robin 2026-12-12 steg 1,
   ändrat 2026-12-14: "Låt gm inte behövs vars på ?dev=1"):
   kartbyggaren (#bGm/#gm), "Avsluta test" (#testEnd) och zonredigeringen
   döljs i vanlig live-vy och visas bara med ?dev=1 eller i test.html.
   Adminverktygen (GM-panel, GM Island, Botar, GM-testläge, Admin,
   Felrapporter, förråd) syns däremot för behörig admin även i live-vyn —
   admin-kravet (canGM/isAdmin) är grinden, inte dev-parametern.
   Icke-admin ser fortfarande ingenting av det. DOM/ID:n orörda. */
(()=>{try{
 const DEV=/[?&]dev=1\b/.test(location.search)||/test\.html$/.test(location.pathname);
 window.__mvDev=DEV;
 if(DEV)return;
 const adm=()=>typeof isAdmin==='function'&&isAdmin();
 const st=document.createElement('style');
 st.textContent='#bGm,#gm,#testEnd{display:none!important}';
 document.head.appendChild(st);
 const ED=['Öppna kartbyggaren','Redigera zon'];
 const ADM=['GM Island','Botar','Admin…'];
 const norm=t=>(t||'').replace(/[^\p{L}…]/gu,'').trim();
 const hide=()=>{for(const id of['bGm','gm','testEnd']){const e=document.getElementById(id);if(e&&!e.hidden)e.hidden=true}
  const isA=adm();
  document.querySelectorAll('#pnlB button').forEach(b=>{const t=norm(b.textContent);
   if(ED.some(x=>t===norm(x)))b.style.display='none';
   else if(ADM.some(x=>t===norm(x)))b.style.display=isA?'':'none'});
  document.querySelectorAll('#pnlB h3,#pnlB .h3').forEach(h=>{if((h.textContent||'').trim()==='GM-testläge'){h.style.display=isA?'':'none';
   if(h.nextElementSibling)h.nextElementSibling.style.display=isA?'':'none'}});
  document.querySelectorAll('#pnlB p').forEach(p=>{if(/^Admin:/.test((p.textContent||'').trim()))p.style.display=isA?'':'none'})};
 hide();setInterval(hide,500);
 try{new MutationObserver(()=>hide()).observe(document.getElementById('pnlB'),{childList:true,subtree:true})}catch(e){}
 const devMsg=()=>{try{msg('Editorn finns bara i dev-läge (?dev=1)')}catch(e){}};
 if(typeof gmOpen==='function'){gmOpen=function(){devMsg()}}
 if(typeof zeToggle==='function'){const _ze=zeToggle;zeToggle=function(on){if(on){devMsg();return}return _ze(on)}}
 if(typeof openPnl==='function'){const _op=openPnl;openPnl=function(k){
  if((k==='adm'||k==='gmbot'||k==='errs'||String(k).startsWith('gmv_'))&&!adm())return;
  return _op.apply(this,arguments)}}
}catch(e){}})();

/* ================= Båtarna på zonkartan (Robin 2026-12-12 19:40) =================
   Båtar som är i nuvarande zon syns på KARTA-panelens Zon-flik med ikon
   ⛵/⚓ (i hamn), båtens färgring och namn, uppdaterat i realtid medan
   kartan är öppen (samma mönster som världskartan v462, timern städar
   sig själv). Positionen läses från boatAt/boatNow — båtlogik, rutter
   och tider är helt orörda. Zonkartan ritas en gång av panelen; vi
   sparar en kopia av den färdiga kartan och ritar båtarna ovanpå den
   kopian vid varje uppdatering, så inga spår lämnas. */
(function(){
 if(typeof PANELS==='undefined'||typeof boatAt!=='function')return;
 const COLS=['#b8860b','#2a8a9a','#d05a8a'];
 const boatsHere=t=>{const out=[];
  BOAT_ROUTES.forEach((R,bi)=>{const s=boatAt(t,bi);
   if(!s||!Z||s.z!==Z.z)return;
   out.push({bi,n:R.n||'Båt',dwell:!!s.dwell,
    px:30+s.x/T*580/Z.N,py:30+s.y/T*580/Z.N /* v677 vattenram */})});
  return out};
 const drawBoats=(x)=>{
  const t=(typeof boatNow==='function')?boatNow():Date.now();
  x.save();
  for(const b of boatsHere(t)){
   const pulse=1+.12*Math.sin(performance.now()/280+b.bi*2);
   x.beginPath();x.arc(b.px,b.py,19*pulse,0,7);
   x.fillStyle='rgba(42,90,106,.35)';x.fill();
   x.beginPath();x.arc(b.px,b.py,15,0,7);
   x.fillStyle='#fdf6e0';x.fill();
   x.strokeStyle=COLS[b.bi]||'#5a3a1a';x.lineWidth=3;x.stroke();
   x.font='18px sans-serif';x.textAlign='center';x.textBaseline='middle';
   x.fillText(b.dwell?'⚓':'⛵',b.px,b.py+1);
   x.textBaseline='alphabetic';
   const label=b.n+(b.dwell?' · i hamn':'');
   x.font='800 14px sans-serif';const tw=x.measureText(label).width+16;
   const ly=b.py-38<4?b.py+24:b.py-38;
   const lx=Math.max(tw/2+2,Math.min(640-tw/2-2,b.px));
   x.fillStyle='rgba(20,12,6,.88)';
   x.beginPath();x.roundRect(lx-tw/2,ly,tw,21,10);x.fill();
   x.strokeStyle='#d9a441';x.lineWidth=1.5;x.stroke();
   x.fillStyle='#ffe9b0';x.fillText(label,lx,ly+15)}
  x.restore()};
 let timer=null;
 const _pmapZon=PANELS.map;
 PANELS.map=function(T2){_pmapZon.apply(this,arguments);
  try{
   if(timer){clearInterval(timer);timer=null}
   if(typeof mapTab==='undefined'||mapTab!=='zon'||!Z)return;
   const c=pnlB.querySelector('canvas');
   if(!c||c.width!==640)return;
   const x=c.getContext('2d');
   /* v677: zonkartan mindre fyrkantig — vatten runt, ojämn kustkant.
      Kartbilden skalas in 30 px; klick räknas om nedan. */
   try{const src=document.createElement('canvas');src.width=640;src.height=640;
    src.getContext('2d').drawImage(c,0,0);
    const wg=x.createLinearGradient(0,0,640,640);wg.addColorStop(0,'#2a6a7e');wg.addColorStop(.55,'#1d5064');wg.addColorStop(1,'#123a4c');
    x.fillStyle=wg;x.fillRect(0,0,640,640);
    let sd=hash(Z.z+':kust');const rnd=()=>{sd=Math.imul(sd^sd>>>15,2246822507)^Math.imul(sd^sd>>>13,3266489909);return((sd>>>0)%1000)/1000};
    x.strokeStyle='rgba(200,235,245,.28)';x.lineWidth=1.6;
    for(let i=0;i<90;i++){const cx=rnd()*640,cy=rnd()*640,r=8+rnd()*26;
     x.beginPath();x.arc(cx,cy,r,Math.PI*.15,Math.PI*.55);x.stroke()}
    const path=inset=>{x.beginPath();const pts=[];
     const edge=(x0,y0,x1,y1,nx,ny)=>{for(let i=0;i<=14;i++){const t=i/14;
       const w=Math.sin(t*19+inset)*5+Math.sin(t*7+inset*2)*7;
       pts.push([x0+(x1-x0)*t+nx*w,y0+(y1-y0)*t+ny*w])}};
     edge(inset,inset,640-inset,inset,0,-1);edge(640-inset,inset,640-inset,640-inset,1,0);
     edge(640-inset,640-inset,inset,640-inset,0,1);edge(inset,640-inset,inset,inset,-1,0);
     x.moveTo((pts[0][0]+pts[pts.length-1][0])/2,(pts[0][1]+pts[pts.length-1][1])/2);
     for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];
       x.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}
     x.closePath()};
    path(22);x.fillStyle='#d9bd85';x.fill(); /* sandkant */
    x.save();path(30);x.clip();x.drawImage(src,30,30,580,580);x.restore();
    path(30);x.strokeStyle='rgba(240,250,252,.75)';x.lineWidth=2.5;x.stroke();
    path(22);x.strokeStyle='rgba(90,60,25,.55)';x.lineWidth=2;x.stroke();
    const oc=c.onclick;
    c.onclick=e=>{const p=cpos(c,e,640,640);
     const q={x:(p.x-30)/580*640,y:(p.y-30)/580*640};
     if(q.x<0||q.y<0||q.x>640||q.y>640)return;
     zoneTp(q.x/(640/Z.N)*T,q.y/(640/Z.N)*T)};
   }catch(e){}
   const snap=document.createElement('canvas');
   snap.width=c.width;snap.height=c.height;
   snap.getContext('2d').drawImage(c,0,0);
   const redraw=()=>{x.drawImage(snap,0,0);drawBoats(x);if(window.__invZoneTimer)window.__invZoneTimer(x)}; /* Robin 2026-12-13: invasionstimer på zonkartan */
   redraw();
   timer=setInterval(()=>{
    if(!document.contains(c)||pnlK!=='map'||mapTab!=='zon'||
       (typeof pnl!=='undefined'&&pnl.hidden)){
     clearInterval(timer);timer=null;return}
    try{redraw()}catch(e){}
   },500);
  }catch(e){}};
 window.__boatZoneMap={here:t=>boatsHere(t||((typeof boatNow==='function')?boatNow():Date.now())),
  timer:()=>!!timer};
})();

/* v472/v475 · Minimap: "Ensam här" bort, zonnamn i runskrift överst, verklig tid nere (Robin 19:58/20:17) */
(()=>{try{
 const on=document.getElementById('online');if(on)on.style.display='none';
 const _miniZ=mini;
 mini=function(){const r=_miniZ.apply(this,arguments);
  try{if(!Z||typeof mc==='undefined')return r;
   const zk=String(Z.z||'');
   const name=(ZN[zk]||(zk.startsWith('lindhus')?'Lindbyn':zk)).toUpperCase();
   const col=PCOL[zk]||(zk.startsWith('lindhus')?PCOL.lindbyn:'#f3d58a');
   let tid='--:--';try{const d=new Date();
    tid=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}catch(e){}
   mc.save();
   const gr=mc.createLinearGradient(0,0,0,42);
   gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');
   mc.fillStyle=gr;mc.fillRect(0,0,208,42);
   const gr2=mc.createLinearGradient(0,208,0,176);
   gr2.addColorStop(0,'rgba(0,0,0,.55)');gr2.addColorStop(1,'rgba(0,0,0,0)');
   mc.fillStyle=gr2;mc.fillRect(0,176,208,32);
   mc.textAlign='center';mc.textBaseline='middle';
   try{mc.letterSpacing='2px'}catch(e){}
   let fs=19;mc.font='800 '+fs+'px Cinzel,serif';
   while(mc.measureText(name).width>188&&fs>10){fs--;mc.font='800 '+fs+'px Cinzel,serif'}
   mc.globalAlpha=1;mc.shadowColor='rgba(0,0,0,.9)';mc.shadowBlur=4;mc.shadowOffsetY=1;
   mc.lineWidth=4;mc.strokeStyle='#000';mc.lineJoin='round';
   mc.strokeText(name,104,15);
   const gg=mc.createLinearGradient(0,4,0,26);
   gg.addColorStop(0,'#ffe9a8');gg.addColorStop(.5,'#f6c453');gg.addColorStop(1,'#c98f1f');
   mc.fillStyle=gg;mc.fillText(name,104,15);
   /* v516 · versionsnummer under zonnamnet, liten halvtransparent (Robin 01:45) */
   try{mc.letterSpacing='1px'}catch(e){}
   mc.font='700 9px Cinzel,serif';mc.globalAlpha=.55;mc.lineWidth=3;
   mc.strokeText('v'+(typeof BUILD!=='undefined'?BUILD:''),104,31);
   mc.fillStyle='#fff';mc.fillText('v'+(typeof BUILD!=='undefined'?BUILD:''),104,31);
   mc.globalAlpha=1;
   mc.shadowOffsetY=1;mc.lineWidth=3.5;
   /* v519 · ordning PING · TID · FPS, tiden störst (Robin 01:58) */
   const pv=(typeof window!=='undefined'&&window.__pingVal)||null;
   /* v585 · RTC-ms på pingens plats i minimapen (Robin 2026-12-14 17:24):
      samma plats, stil och färgskala hela tiden — öppen RTC-länk visar
      RTC-rundturen, annars Firebase-pingen som förut. Ingen separat
      indikator som hoppar fram uppe i mitten. */
   const rv=(typeof window!=='undefined'&&window.__rtcVal)||null;
   const rtcOn=!!(rv&&rv.ms!=null&&Date.now()-rv.at<6000);
   const pt=rtcOn?rv.ms+' ms':(pv?pv.text:'— ms'),pc=rtcOn?rv.color:(pv?pv.color:'#a89c88');
   /* v515 · FPS bredvid ms i minimapen (Robin 01:40); SETG.fps styr, röd under 38 */
   const showFps=typeof SETG==='undefined'||SETG.fps;
   const ft=showFps?Math.round(typeof fpsA!=='undefined'?fpsA:0)+' fps':null;
   const fc=(typeof fpsA!=='undefined'&&fpsA<38)?'#ff8a8a':'#fff';
   try{mc.letterSpacing='1px'}catch(e){}
   const segs=[{t:pt,c:pc,fs:13},{t:tid,c:'#fff',fs:18}];
   if(ft)segs.push({t:ft,c:fc,fs:13});
   const sep=' · ';
   mc.font='700 13px Cinzel,serif';const sw=mc.measureText(sep).width;
   let tot=sw*(segs.length-1);
   for(const g of segs){mc.font='700 '+g.fs+'px Cinzel,serif';g.w=mc.measureText(g.t).width;tot+=g.w}
   let x0=104-tot/2;
   mc.textAlign='left';mc.strokeStyle='#000';
   segs.forEach((g,i)=>{
    if(i){mc.font='700 13px Cinzel,serif';mc.strokeText(sep,x0,195);mc.fillStyle='#fff';mc.fillText(sep,x0,195);x0+=sw}
    mc.font='700 '+g.fs+'px Cinzel,serif';
    mc.strokeText(g.t,x0,195);mc.fillStyle=g.c;mc.fillText(g.t,x0,195);x0+=g.w});
   mc.restore();
  }catch(e){}
  return r};
 window.__miniZon={clock:()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')},name:()=>Z?(ZN[Z.z]||Z.z):null,online:()=>{const o=document.getElementById('online');return o?getComputedStyle(o).display:'saknas'}};
}catch(e){}})();

/* v515 · FPS nere vänster borttagen — visas i minimapen bredvid ms i stället
   (Robin 01:40). perfTick()/fpsA-mätningen i js/8-v7-v9.js orörd; bara
   ritningen stängs av här så invasionsjobbets fil lämnas i fred. */
(()=>{try{if(typeof v7Screen==='function')v7Screen=function(){if(!SETG.perf||typeof perfText!=='function')return;g.save();g.font='700 11px sans-serif';g.textAlign='left';g.lineWidth=3;g.strokeStyle='#000';const pt=perfText(),mid=Math.ceil(pt.length/2),sp=pt.indexOf('·',mid);const l1=sp>0?pt.slice(0,sp):pt,l2=sp>0?pt.slice(sp):'';g.strokeText(l1,8,H-24);g.fillStyle='#ffe9a8';g.fillText(l1,8,H-24);if(l2){g.strokeText(l2,8,H-10);g.fillText(l2,8,H-10)}g.restore()}}catch(e){}})();

/* portrait-chatt uppgradering steg 1 (Robin 2026-12-12 20:29, punkterna 1+2+6):
   online-lista med snabbviska, kanalflikar Alla/Klan/Grupp/Viska med oläst-prick,
   större text + tidsstämplar i stående läge. Isolerat block, befintliga system orörda. */
(()=>{try{
 const view=document.getElementById('portraitChat');if(!view)return;
 const feed=document.getElementById('clog'),header=view.querySelector('header');
 const sel=document.getElementById('chSel'),inp=document.getElementById('chatIn');
 const st=document.createElement('style');
 st.textContent=`
 #portraitChat header button[aria-label="Byt chattkanal"]{display:none!important}
 #pcTabs{display:flex;gap:6px;flex:none}
 #pcTabs button{flex:1;min-height:40px;border-radius:999px;border:1px solid var(--line);background:#231a15;color:var(--ink);font:700 15px inherit;position:relative;cursor:pointer}
 #pcTabs button.on{background:linear-gradient(#8a6420,#6b4c14);color:#ffe9b0;border-color:#c9a86a}
 #pcTabs .pcDot{position:absolute;top:5px;right:10px;min-width:17px;height:17px;border-radius:999px;background:#e23b3b;color:#fff;font-size:11px;font-weight:800;display:grid;place-items:center;padding:0 4px}
 #pcOnline{display:flex;gap:6px;align-items:center;flex:none;overflow-x:auto;padding:2px 0;scrollbar-width:none}
 #pcOnline::-webkit-scrollbar{display:none}
 #pcOnline .pcLbl{color:#9c8a6a;font-size:13px;font-weight:700;flex:none}
 #pcOnline .pcNone{color:#7a6a5a;font-size:13px}
 #pcOnline button{flex:none;min-height:36px;border-radius:999px;border:1px solid var(--line);background:#1d2b1a;color:#c8f0c0;font:600 14px inherit;padding:0 12px;cursor:pointer}
 #pcOnline button i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#4ade80;margin-right:6px}
 #pcOnline{flex-wrap:nowrap;overflow:visible}
 #pcOnline .pcRow{display:flex;gap:6px;align-items:center;flex:1 1 auto;min-width:0;overflow-x:auto;padding:2px 0;scrollbar-width:none}
 #pcOnline .pcRow::-webkit-scrollbar{display:none}
 #pcOnline.pcOpen{flex-wrap:wrap}
 #pcOnline .pcMore{background:#2a2118;color:#ffe9b0;border-color:#c9a86a}
 #pcOnline .pcAll{display:flex;flex-wrap:wrap;gap:6px;width:100%;max-height:176px;overflow-y:auto;padding:2px 0}
 #pcOnline input{flex:1 1 140px;min-height:36px;border-radius:999px;border:1px solid var(--line);background:#171310;color:var(--ink);font:600 14px inherit;padding:0 14px}
 #portraitChat #clog{font-size:17px;line-height:1.4}
 #portraitChat #clog>div{padding:8px 11px;margin:5px 0}
 #portraitChat .pcTime{float:right;color:#8a7a5f;font-size:11px;margin:2px 0 0 8px}
 `;
 document.head.append(st);
 const PCH=window.__pchat={tab:'alla',unread:{alla:0,g:0,p:0,w:0},hooks:{}};
 const tabsEl=el('div',{id:'pcTabs',ariaLabel:'Kanalflikar'});
 const onlineEl=el('div',{id:'pcOnline',ariaLabel:'Online spelare'});
 header.after(tabsEl,onlineEl);
 const TABS=[['alla','Alla'],['g','Klan'],['p','Grupp'],['w','Viska']];
 const tabBtns={};
 function renderTabs(){
  for(const [k] of TABS){
   const b=tabBtns[k];if(!b)continue;
   b.classList.toggle('on',PCH.tab===k);
   let d=b.querySelector('.pcDot');
   if(PCH.unread[k]>0){if(!d){d=el('span',{className:'pcDot'});b.append(d)}d.textContent=PCH.unread[k]>9?'9+':String(PCH.unread[k])}
   else if(d)d.remove();
  }
 }
 function placeholder(){
  if(!inp)return;
  inp.placeholder=(PCH.tab==='w'&&typeof whisperName!=='undefined'&&whisperName)?'Viska till '+whisperName+'…':'Skriv…';
 }
 PCH.selectTab=function(k,focus){
  PCH.tab=k;PCH.unread[k]=0;
  try{chatCh=(k==='alla'?'a':k);if(sel)sel.value=chatCh}catch(e){}
  renderTabs();placeholder();decorate();
  if(focus&&inp)inp.focus();
 };
 for(const [k,label] of TABS){
  const b=el('button',{type:'button',textContent:label,on:()=>PCH.selectTab(k)});
  tabBtns[k]=b;tabsEl.append(b);
 }
 /* online-lista + snabbviska (punkt 1); kapad till 8 + "+N fler" med sök
    (Robin 2026-12-12 21:01) så 50 online inte trycker ner chatten */
 let onlineSig='',onlineOpen=false,onlineQ='';
 function onlineScore(k,q){
  let s=0;
  try{
   if(typeof whisperName!=='undefined'&&whisperName&&q.n===whisperName)s+=100;
   if(typeof P!=='undefined'&&P.party&&P.party.mem&&P.party.mem.some(m=>String(m.p)===String(k)||m.n===q.n))s+=80;
   if(typeof hero!=='undefined'&&hero&&hero.guild&&hero.guild.n&&q.gn&&q.gn===hero.guild.n)s+=60;
   if(typeof Z!=='undefined'&&Z&&q.z===Z.z)s+=20;
  }catch(e){}
  return s;
 }
 function renderOnline(){
  if(view.hidden)return;
  const list=[];
  try{for(const [k,q] of peers){if(q&&q.n&&!q.bot&&!q.dummy&&!String(k).startsWith('bot:'))list.push([k,q])}}catch(e){}
  list.sort((a,b)=>onlineScore(b[0],b[1])-onlineScore(a[0],a[1])||String(a[1].n).localeCompare(String(b[1].n),'sv'));
  const sig=(onlineOpen?'1':'0')+'|'+(typeof whisperName!=='undefined'?whisperName||'':'')+'|'+list.map(([k,q])=>k+':'+q.n+':'+q.z).join('|');
  if(sig===onlineSig)return;onlineSig=sig;
  const wasFocus=document.activeElement&&document.activeElement.id==='pcSearch';
  const chip=(k,q)=>{
   const b=el('button',{type:'button',on:()=>{
    try{chatCh='w';whisperTo=q.id||k;whisperName=q.n;if(sel)sel.value='w'}catch(e){}
    PCH.selectTab('w',true);
   }});
   b.append(el('i'),document.createTextNode(q.n+(q.z&&typeof Z!=='undefined'&&Z&&q.z!==Z.z?' · '+(ZN[q.z]||q.z):'')));
   b.title='Viska till '+q.n;
   return b;
  };
  onlineEl.classList.toggle('pcOpen',onlineOpen);
  onlineEl.replaceChildren();
  if(!list.length){onlineEl.append(el('span',{className:'pcNone',textContent:'Inga andra online just nu'}));return}
  if(!onlineOpen){
   const row=el('div',{className:'pcRow'});
   for(const [k,q] of list.slice(0,8))row.append(chip(k,q));
   onlineEl.append(row);
   if(list.length>8)onlineEl.append(el('button',{type:'button',className:'pcMore',textContent:'+'+(list.length-8)+' fler',on:()=>{onlineOpen=true;renderOnline()}}));
   return;
  }
  const inp2=el('input',{type:'search',id:'pcSearch',placeholder:'Sök spelare…',value:onlineQ});
  inp2.addEventListener('input',()=>{
   onlineQ=inp2.value;
   const f=onlineQ.trim().toLowerCase();
   for(const b of wrap.children)b.style.display=(!f||b.textContent.toLowerCase().includes(f))?'':'none';
  });
  const wrap=el('div',{className:'pcAll'});
  for(const [k,q] of list)wrap.append(chip(k,q));
  if(onlineQ){const f=onlineQ.trim().toLowerCase();for(const b of wrap.children)b.style.display=b.textContent.toLowerCase().includes(f)?'':'none'}
  onlineEl.append(inp2,wrap,el('button',{type:'button',className:'pcMore',textContent:'Visa färre',on:()=>{onlineOpen=false;onlineQ='';renderOnline()}}));
  if(wasFocus){inp2.focus();try{inp2.setSelectionRange(inp2.value.length,inp2.value.length)}catch(e){}}
 }
 PCH.onlineState=()=>({open:onlineOpen,count:onlineEl.querySelectorAll('button:not(.pcMore)').length,more:(onlineEl.querySelector('.pcMore')||{}).textContent||null});
 setInterval(()=>{try{renderOnline()}catch(e){}},2000);
 /* tidsstämplar + flikfilter (punkterna 2+6) */
 function fmtT(l){const d=new Date(Date.now()-(performance.now()-l.at));
  return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
 function decorate(){
  if(view.hidden||!feed)return;
  const open=!chatF.hidden,L=chatLog.slice(open?-30:-12);
  const rows=[...feed.children].filter(d=>d.tagName==='DIV'&&d.id!=='typingHint');
  rows.forEach((row,i)=>{
   const l=L[i];if(!l)return;
   row.dataset.pcIdx=String(chatLog.length-L.length+i);
   if(!row.querySelector('.pcTime'))row.prepend(el('span',{className:'pcTime',textContent:fmtT(l)}));
   row.style.display=(PCH.tab==='alla'||l.ch===PCH.tab)?'':'none';
   if(PCH.hooks.decorateRow)PCH.hooks.decorateRow(row,l);
  });
 }
 PCH.decorate=decorate;
 const _rcl=renderChatLog;
 renderChatLog=function(){const r=_rcl.apply(this,arguments);try{decorate()}catch(e){}return r};
 /* oläst-prickar (punkt 2) */
 const _ac=addChat;
 addChat=function(ch,n,t){
  _ac(ch,n,t);
  try{
   if(view.hidden)return;
   if(hero&&String(n).startsWith(hero.name))return;
   const key=(ch==='g'||ch==='p'||ch==='w')?ch:'alla';
   if(PCH.tab!==key&&!(PCH.tab==='alla')){PCH.unread[key]++;renderTabs()}
   if(PCH.hooks.onMsg)PCH.hooks.onMsg(ch,n,t);
  }catch(e){}
 };
 renderTabs();placeholder();
}catch(e){}})();

/* portrait-chatt steg 2 (Robin 2026-12-12 20:29, punkterna 3+7):
   oläst-märke + ljud/vibration vid viskning i stående läge, "Tillbaka till spelet"-knapp. */
(()=>{try{
 const PCH=window.__pchat;if(!PCH)return;
 const view=document.getElementById('portraitChat'),header=view.querySelector('header');
 const st=document.createElement('style');
 st.textContent=`
 #pcBack{min-height:40px;border-radius:999px;border:1px solid #c9a86a;background:linear-gradient(#8a6420,#6b4c14);color:#ffe9b0;font:700 14px inherit;padding:0 14px;cursor:pointer}
 #pcTabs button.pcPulse{animation:pcPulse .5s ease-in-out 3}
 @keyframes pcPulse{50%{background:#7a2436;color:#ffd7e8;border-color:#ff9ce8}}
 `;
 document.head.append(st);
 /* punkt 7: tillbaka-knapp */
 const back=el('button',{type:'button',id:'pcBack',textContent:'↩ Tillbaka till spelet',on:()=>{
  try{document.getElementById('chatIn')?.blur()}catch(e){}
  try{
   const p=document.documentElement.requestFullscreen?.({navigationUI:'hide'});
   const lock=()=>{try{screen.orientation?.lock?.('landscape')?.catch(()=>{})}catch(e){}};
   if(p&&p.then)p.then(lock).catch(lock);else lock();
  }catch(e){}
  try{msg('Vrid mobilen till liggande för att spela')}catch(e){}
 }});
 header.insertBefore(back,header.children[1]||null);
 /* punkt 3: ljud + vibration + puls på Viska-fliken vid inkommande viskning */
 function whisperPing(){
  PCH.lastWhisperAlert=Date.now();
  try{navigator.vibrate&&navigator.vibrate([80,40,80])}catch(e){}
  try{
   if(typeof AC!=='undefined'&&AC&&typeof SETG!=='undefined'&&SETG.sfx){
    if(AC.state==='suspended')AC.resume();
    const t=AC.currentTime;
    for(const [f,dt] of [[880,0],[1174,.13]]){
     const o=AC.createOscillator(),g=AC.createGain();
     o.type='sine';o.frequency.value=f;
     g.gain.setValueAtTime(.0001,t+dt);g.gain.exponentialRampToValueAtTime(.12,t+dt+.02);
     g.gain.exponentialRampToValueAtTime(.0001,t+dt+.22);
     o.connect(g).connect(AC.destination);o.start(t+dt);o.stop(t+dt+.25);
    }
   }
  }catch(e){}
  try{
   const b=[...document.querySelectorAll('#pcTabs button')].find(x=>x.textContent.startsWith('Viska'));
   if(b&&PCH.tab!=='w'){b.classList.remove('pcPulse');void b.offsetWidth;b.classList.add('pcPulse')}
  }catch(e){}
 }
 const prev=PCH.hooks.onMsg;
 PCH.hooks.onMsg=function(ch,n,t){
  if(prev)prev(ch,n,t);
  if(ch==='w'&&!view.hidden)whisperPing();
 };
}catch(e){}})();

/* portrait-chatt steg 3 (Robin 2026-12-12 20:29, punkterna 4+5):
   emoji-reaktioner (tryck på meddelande) + svarscitat. Reaktioner synkas som
   kodade chattmeddelanden (⟡👍⟡nyckel) i samma kanal och fästs på originalet;
   äldre klienter ser koden som vanlig text. Citat skickas med i meddelandetexten. */
(()=>{try{
 const PCH=window.__pchat;if(!PCH)return;
 const view=document.getElementById('portraitChat'),feed=document.getElementById('clog');
 const inp=document.getElementById('chatIn');
 const st=document.createElement('style');
 st.textContent=`
 #portraitChat #clog>div{cursor:pointer}
 #portraitChat .pcReacts{display:flex;gap:5px;margin-top:5px}
 #portraitChat .pcReacts span{background:#2e2118;border:1px solid var(--line);border-radius:999px;padding:1px 8px;font-size:13px}
 #portraitChat .pcReacts span.mine{border-color:#c9a86a;background:#4a3512}
 #portraitChat .pcQuote{border-left:3px solid #c9a86a;background:#1a130e;border-radius:4px;padding:3px 8px;margin:2px 0 4px;color:#cbb98f}
 `;
 document.head.append(st);
 const EMOJIS=['👍','❤️','😂'];
 const reacts=new Map(); /* nyckel -> Map(emoji -> Set(namn)) */
 PCH.msgKey=function(l){let h=5381;const s=l.n+'|'+l.t;
  for(let i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)};
 function applyReact(key,emoji,name,off){
  let m=reacts.get(key);if(!m){m=new Map();reacts.set(key,m)}
  let set=m.get(emoji);if(!set){set=new Set();m.set(emoji,set)}
  if(off)set.delete(name);else set.add(name);
  if(!set.size)m.delete(emoji);
  if(!m.size)reacts.delete(key);
 }
 /* inkommande/egna reaktionskoder fångas innan de blir rader */
 const RE=/^⟡(👍|❤️|😂)(-)?⟡([a-z0-9]+)$/;
 const _ac=addChat;
 addChat=function(ch,n,t){
  const m=RE.exec(String(t||'').trim());
  if(m){applyReact(m[3],m[1],String(n).replace(/ → .*$/,''),!!m[2]);try{PCH.decorate()}catch(e){}return}
  return _ac(ch,n,t);
 };
 /* dekoration: reaktionsbadges + citatblock */
 const prevDec=PCH.hooks.decorateRow;
 PCH.hooks.decorateRow=function(row,l){
  if(prevDec)prevDec(row,l);
  const key=PCH.msgKey(l),m=reacts.get(key);
  let bar=row.querySelector('.pcReacts');
  if(m&&m.size){
   if(!bar){bar=el('div',{className:'pcReacts'});row.append(bar)}
   bar.replaceChildren(...[...m.entries()].map(([e,set])=>{
    const s=el('span',{textContent:e+(set.size>1?' '+set.size:'')});
    if(hero&&set.has(hero.name))s.className='mine';
    s.title=[...set].join(', ');return s;
   }));
  }else if(bar)bar.remove();
  if(!row.dataset.pcQ){
   row.dataset.pcQ='1';
   const qm=/^↩ ([^:]{1,16}): «([^»]{0,60})» — ([\s\S]*)$/.exec(l.t);
   if(qm){
    for(const node of [...row.childNodes]){
     if(node.nodeType===3&&node.nodeValue.startsWith('↩')){
      const q=el('div',{className:'pcQuote',textContent:'↩ '+qm[1]+': '+qm[2]});
      node.replaceWith(q,document.createTextNode(qm[3]));break;
     }
    }
   }
  }
 };
 /* tryck på meddelande -> reaktionsrad */
 let target=null;
 const bar=el('div',{id:'pcReact',hidden:true});
 bar.style.cssText='display:none;gap:6px;align-items:center;flex:none;background:#231a15;border:1px solid var(--line);border-radius:12px;padding:6px 8px';
 const barLbl=el('span',{style:'flex:1;color:#cbb98f;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'});
 bar.append(barLbl);
 function closeBar(){bar.hidden=true;bar.style.display='none';target=null}
 function sendReact(emoji){
  if(!target||!hero)return;
  const key=PCH.msgKey(target);
  const mine=reacts.get(key)?.get(emoji)?.has(hero.name);
  applyReact(key,emoji,hero.name,!!mine);
  try{PCH.decorate()}catch(e){}
  try{
   if(typeof room!=='undefined'&&room){
    let to='';
    if(target.ch==='w'){
     if(target.n===hero.name)to=whisperTo;
     else{const q=[...peers.entries()].find(([,x])=>x.n===target.n);to=q?(q[1].id||q[0]):''}
    }
    room.emit('chat',{ch:target.ch,t:'⟡'+emoji+(mine?'-':'')+'⟡'+key,n:hero.name,z:Z.z,
     pid:P.party?P.party.id:'',g:hero.guild?hero.guild.id:'',to}).catch(()=>{});
   }
  }catch(e){}
  closeBar();
 }
 for(const e of EMOJIS)bar.append(el('button',{type:'button',textContent:e,
  style:'font-size:20px;min-width:44px;min-height:40px;border-radius:10px;border:1px solid var(--line);background:#1a130e;cursor:pointer',
  on:()=>sendReact(e)}));
 /* svarscitat (punkt 5) */
 let quote=null;
 const qBanner=el('div',{id:'pcQuote',hidden:true});
 qBanner.style.cssText='display:none;gap:6px;align-items:center;flex:none;background:#1a130e;border-left:3px solid #c9a86a;border-radius:6px;padding:5px 8px;color:#cbb98f;font-size:13px';
 const qLbl=el('span',{style:'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'});
 const qX=el('button',{type:'button',textContent:'✕',
  style:'min-width:32px;min-height:32px;border-radius:8px;border:1px solid var(--line);background:#231a15;color:var(--ink);cursor:pointer',
  on:()=>setQuote(null)});
 qBanner.append(qLbl,qX);
 function setQuote(l){
  quote=l;
  if(l){qLbl.textContent='Svarar '+l.n+': '+l.t.slice(0,50);
   qBanner.hidden=false;qBanner.style.display='flex';
   const form=document.getElementById('chat');
   if(form&&form.parentElement===view)view.insertBefore(qBanner,form);
   else view.append(qBanner);
  }else{qBanner.hidden=true;qBanner.style.display='none'}
 }
 bar.append(el('button',{type:'button',textContent:'↩ Svara',
  style:'min-height:40px;border-radius:10px;border:1px solid #c9a86a;background:#4a3512;color:#ffe9b0;font:700 14px inherit;padding:0 12px;cursor:pointer',
  on:()=>{if(target){setQuote(target);closeBar();if(inp)inp.focus()}}}));
 bar.append(el('button',{type:'button',textContent:'✕',
  style:'min-width:36px;min-height:40px;border-radius:10px;border:1px solid var(--line);background:#1a130e;color:var(--ink);cursor:pointer',
  on:closeBar}));
 view.append(bar);
 feed.addEventListener('click',e=>{
  if(view.hidden)return;
  const row=e.target.closest('#clog>div');
  if(!row||row.id==='typingHint')return;
  const idx=Number(row.dataset.pcIdx);
  const l=chatLog[idx];if(!l)return;
  target=l;
  barLbl.textContent=l.n+': '+l.t.slice(0,40);
  bar.hidden=false;bar.style.display='flex';
  const form=document.getElementById('chat');
  if(form&&form.parentElement===view)view.insertBefore(bar,form);
 });
 const _sc=sendChat;
 sendChat=function(t){
  const s=String(t||'');
  if(quote&&s.trim()&&s.trim()[0]!=='/'){
   const ex=quote.t.replace(/\s+/g,' ').slice(0,36);
   const prefix='↩ '+quote.n+': «'+ex+'» — ';
   setQuote(null);
   return _sc(prefix+s.slice(0,Math.max(10,118-prefix.length)));
  }
  return _sc(t);
 };
 PCH.reacts=reacts;
}catch(e){}})();

/* portrait-chatt: viska-trådar med switch-lista (Robin 2026-12-12 21:38).
   Viska-fliken visar trådar per person (senaste först, senaste meddelandet,
   oläst-prick per tråd). Tryck på tråd öppnar bara den konversationen;
   chips överst i trådvyn växlar snabbt mellan flera trådar. Ny viskning
   startas från online-raden som förut och dyker upp som tråd. */
(()=>{try{
 const PCH=window.__pchat;if(!PCH)return;
 const view=document.getElementById('portraitChat'),feed=document.getElementById('clog');
 const inp=document.getElementById('chatIn'),sel=document.getElementById('chSel');
 const onlineEl=document.getElementById('pcOnline');
 const st=document.createElement('style');
 st.textContent=`
 #pcThreads{display:none;flex:1;min-height:0;overflow-y:auto;flex-direction:column;gap:6px;padding:2px 0}
 #pcThreads .pcThread{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1px solid var(--line);border-radius:14px;background:#231a15;color:var(--ink);padding:10px 12px;cursor:pointer;font:inherit}
 #pcThreads .pcAv{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(#8a6420,#6b4c14);color:#ffe9b0;font-weight:800;font-size:18px;position:relative}
 #pcThreads .pcAv i{position:absolute;right:-1px;bottom:-1px;width:11px;height:11px;border-radius:50%;background:#4ade80;border:2px solid #231a15}
 #pcThreads .pcMid{flex:1;min-width:0}
 #pcThreads .pcName{font-weight:800;font-size:16px;display:flex;justify-content:space-between;gap:8px}
 #pcThreads .pcName time{color:#8a7a5f;font-size:11px;font-weight:600}
 #pcThreads .pcPrev{color:#b8a888;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #pcThreads .pcBadge{flex:none;min-width:20px;height:20px;border-radius:999px;background:#e23b3b;color:#fff;font-size:12px;font-weight:800;display:grid;place-items:center;padding:0 5px}
 #pcThreads .pcEmpty{color:#9c8a6a;text-align:center;padding:28px 18px;font-size:15px;line-height:1.5}
 #pcSwitch{display:none;gap:6px;align-items:center;flex:none}
 #pcSwitch .pcBack{flex:none;min-height:38px;border-radius:999px;border:1px solid #c9a86a;background:#2a2118;color:#ffe9b0;font:700 14px inherit;padding:0 13px;cursor:pointer}
 #pcSwitch .pcChips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0}
 #pcSwitch .pcChips::-webkit-scrollbar{display:none}
 #pcSwitch .pcChips button{flex:none;min-height:38px;border-radius:999px;border:1px solid var(--line);background:#1d2b1a;color:#c8f0c0;font:600 14px inherit;padding:0 13px;cursor:pointer;position:relative}
 #pcSwitch .pcChips button.on{background:linear-gradient(#8a6420,#6b4c14);color:#ffe9b0;border-color:#c9a86a}
 #pcSwitch .pcChips .pcBadge{position:absolute;top:-5px;right:-3px;min-width:17px;height:17px;border-radius:999px;background:#e23b3b;color:#fff;font-size:11px;font-weight:800;display:grid;place-items:center;padding:0 4px}
 `;
 document.head.append(st);
 let mode='list',openName=null;
 const unread=new Map(); /* namn -> antal olästa */
 const threadsEl=el('div',{id:'pcThreads',ariaLabel:'Viskningstrådar'});
 const switchEl=el('div',{id:'pcSwitch',ariaLabel:'Växla viskningstråd'});
 if(onlineEl)onlineEl.after(switchEl,threadsEl);else view.append(switchEl,threadsEl);
 function partner(l){
  if(!l||l.ch!=='w')return null;
  const n=String(l.n||'');
  const m=/ → (.+)$/.exec(n);
  if(m&&(typeof hero==='undefined'||!hero||n.startsWith(hero.name)))return m[1];
  return n.replace(/ → .*$/,'');
 }
 function isOwn(l){return typeof hero!=='undefined'&&hero&&String(l.n).startsWith(hero.name)}
 function threadList(){
  const map=new Map();
  try{for(const l of chatLog){
   const p=partner(l);if(!p)continue;
   map.set(p,{name:p,last:l,at:l.at});
  }}catch(e){}
  if(openName&&!map.has(openName))map.set(openName,{name:openName,last:null,at:performance.now()});
  return [...map.values()].sort((a,b)=>b.at-a.at);
 }
 function fmtT(l){if(!l)return'';const d=new Date(Date.now()-(performance.now()-l.at));
  return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
 function onlinePeer(name){
  try{for(const [k,q] of peers)if(q&&q.n===name&&!q.bot)return q}catch(e){}
  return null;
 }
 function syncTabDot(){
  let sum=0;for(const v of unread.values())sum+=v;
  PCH.unread.w=sum;
  const b=[...document.querySelectorAll('#pcTabs button')].find(x=>x.textContent.startsWith('Viska'));
  if(!b)return;
  let d=b.querySelector('.pcDot');
  if(sum>0){if(!d){d=el('span',{className:'pcDot'});b.append(d)}d.textContent=sum>9?'9+':String(sum)}
  else if(d)d.remove();
 }
 function applyMode(){
  const inW=PCH.tab==='w';
  if(feed&&feed.parentElement===view){view.insertBefore(switchEl,feed);view.insertBefore(threadsEl,feed)}
  threadsEl.style.display=(inW&&mode==='list')?'flex':'none';
  switchEl.style.display=(inW&&mode==='thread')?'flex':'none';
  if(feed)feed.style.display=(inW&&mode==='list')?'none':'';
  if(inW&&mode==='list'&&inp)inp.placeholder='Välj en tråd eller tryck på ett namn ovan…';
  try{PCH.decorate()}catch(e){}
 }
 function renderThreads(){
  const list=threadList();
  threadsEl.replaceChildren();
  if(!list.length){
   threadsEl.append(el('div',{className:'pcEmpty',
    textContent:'Inga viskningar än. Tryck på ett namn i online-raden ovan för att börja viska till någon.'}));
  }
  for(const th of list){
   const row=el('button',{type:'button',className:'pcThread',on:()=>openThread(th.name,true)});
   const av=el('span',{className:'pcAv',textContent:(th.name[0]||'?').toUpperCase()});
   if(onlinePeer(th.name))av.append(el('i'));
   const prev=th.last?(isOwn(th.last)?'Du: ':'')+th.last.t:'Ny konversation';
   const mid=el('span',{className:'pcMid'},
    el('span',{className:'pcName'},document.createTextNode(th.name),el('time',{textContent:fmtT(th.last)})),
    el('div',{className:'pcPrev',textContent:prev}));
   row.append(av,mid);
   const u=unread.get(th.name)||0;
   if(u>0)row.append(el('span',{className:'pcBadge',textContent:u>9?'9+':String(u)}));
   threadsEl.append(row);
  }
  /* switch-chips i trådvyn */
  switchEl.replaceChildren(
   el('button',{type:'button',className:'pcBack',textContent:'‹ Trådar',on:()=>showList()}));
  const chips=el('div',{className:'pcChips'});
  for(const th of list){
   const c=el('button',{type:'button',textContent:th.name,on:()=>openThread(th.name,true)});
   if(th.name===openName)c.className='on';
   const u=unread.get(th.name)||0;
   if(u>0&&th.name!==openName)c.append(el('span',{className:'pcBadge',textContent:u>9?'9+':String(u)}));
   chips.append(c);
  }
  switchEl.append(chips);
  syncTabDot();
 }
 const origSelect=PCH.selectTab;
 function openThread(name,focus){
  mode='thread';openName=name;unread.delete(name);
  try{
   const q=onlinePeer(name);
   chatCh='w';whisperName=name;if(q)whisperTo=q.id;
   if(sel)sel.value='w';
  }catch(e){}
  origSelect('w',focus);
  renderThreads();applyMode();
  if(feed)feed.scrollTop=feed.scrollHeight;
 }
 function showList(){
  mode='list';openName=null;
  origSelect('w',false);
  renderThreads();applyMode();
 }
 PCH.selectTab=function(k,focus){
  if(k==='w'){
   if(focus&&typeof whisperName!=='undefined'&&whisperName){openThread(whisperName,true);return}
   showList();return;
  }
  origSelect(k,focus);applyMode();
 };
 PCH.openThread=openThread;PCH.showThreadList=showList;
 PCH.threadsState=()=>({mode,open:openName,
  threads:threadList().map(t=>t.name),
  unread:Object.fromEntries(unread)});
 /* trådfilter i flödet */
 const prevDec=PCH.hooks.decorateRow;
 PCH.hooks.decorateRow=function(row,l){
  if(prevDec)prevDec(row,l);
  if(PCH.tab==='w'&&mode==='thread'&&partner(l)!==openName)row.style.display='none';
 };
 /* oläst per tråd + lista uppdateras vid nya viskningar (även dolt läge) */
 const RE=/^⟡(👍|❤️|😂)(-)?⟡([a-z0-9]+)$/;
 const _ac=addChat;
 addChat=function(ch,n,t){
  const r=_ac(ch,n,t);
  try{
   if(ch!=='w'||RE.test(String(t||'').trim()))return r;
   const own=typeof hero!=='undefined'&&hero&&String(n).startsWith(hero.name);
   const name=own?String(n).replace(/^.* → /,''):String(n).replace(/ → .*$/,'');
   if(!own&&!(PCH.tab==='w'&&mode==='thread'&&openName===name&&!view.hidden))
    unread.set(name,(unread.get(name)||0)+1);
   if(own&&PCH.tab==='w'&&mode==='list'&&!view.hidden){openThread(name,false);return r}
   renderThreads();
   if(PCH.tab==='w')applyMode();
  }catch(e){}
  return r;
 };
 renderThreads();applyMode();
}catch(e){}})();

/* Barberaren i samma stuk, ingen scroll (Robin 2026-12-13): hela panelen
   (Utseende + Transmog) enhetlig — flikar och spara överst, pilar-rader i
   två kolumner, preview-figuren till höger, allt på en skärm utan scroll.
   Transmog: bara unika utseenden, namn i sällsynthetsfärg, spara alla.
   Utseende: samma pilar-rader, 50 guld per sparning som förut. */
(function(){
 try{
  if(typeof PANELS==='undefined'||!PANELS.barber)return;
  const SLOTS_TM=['vapen','skold','hjalm','axlar','rustning','handskar','stovlar','mantel'];
  /* Sköld-transmog (Robin 2026-12-13): utseendet ritas via lk.sh (1-7), samma
     väg som buren sköld — lkFull sätter sh från hero.eq.skold, här skriver vi
     över med transmog-valet så det syns i spel, preview och presence. Bara
     när en sköld faktiskt bärs (hasShield), annars ingen gratis sköld. */
  const SH_TM={Tornsköld:2,Drakfjällssköld:3,Riddarsköld:4,Spiksköld:5,Skallsköld:6,Solsköld:7};
  const shOf=v=>v?(SH_TM[String(v).split('|')[0]]||1):0;
  {const _lfTM=lkFull;lkFull=function(){const o=_lfTM.apply(this,arguments);try{if(o&&o.sh&&hero&&hero.tm&&hero.tm.skold){o.sh=shOf(hero.tm.skold);const [tb,tr]=String(hero.tm.skold).split('|');o.shr=+tr||0;if(typeof designOf==='function')o.sv=designOf('skold','',tb,+tr||0)}}catch(e){}return o}}
  const TM={on:0,hero:null,sel:{}};
  const origBarber=PANELS.barber;
  if(!document.getElementById('barbCss')){
   const st=document.createElement('style');st.id='barbCss';
   st.textContent=
   '.panel.barbPnl{overflow:hidden;display:flex;flex-direction:column}'+
   '.panel.barbPnl header{flex:none}'+
   '.panel.barbPnl #pnlB{flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:6px}'+
   '.barbTop{display:flex;align-items:center;gap:8px;flex:none;flex-wrap:nowrap}'+
   '.barbTop .tabs{margin:0;flex:none;flex-wrap:nowrap}'+
   '.barbTop .tabs button{min-height:36px}'+
   '.barbInfo{flex:1;min-width:0;font-size:12px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
   '.barbTop .btn{min-height:38px;flex:none}'+
   '.barbMain{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 230px;gap:10px}'+
   '.barbRows{display:grid;grid-template-columns:1fr 1fr;gap:5px;align-content:stretch;min-height:0;grid-auto-rows:minmax(0,1fr)}'+
   '.barbPick{display:flex;align-items:center;gap:5px;background:#0d0807;border:1px solid #3a2a22;border-radius:10px;padding:3px 5px;min-width:0;min-height:0;overflow:hidden}'+
   '.barbPick .bl{flex:none;width:80px;font:800 10px Cinzel,serif;color:var(--gold);text-transform:uppercase;line-height:1.1}'+
   '.barbPick .btn{min-width:34px;min-height:36px;font-size:20px;padding:0 6px;flex:none}'+
   '.barbPick .stmid{flex:1;text-align:center;min-width:0}'+
   '.barbPick .stn{font:800 15px Cinzel,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.15}'+
   '.barbPick .stmid small{color:var(--mut);font-size:11px;display:block;line-height:1.1}'+
   '.barbSw{display:inline-block;width:16px;height:16px;border-radius:50%;border:2px solid #000;vertical-align:-3px;margin-right:5px}'+
   '.barbPrev{display:flex;flex-direction:column;align-items:center;min-height:0;background:radial-gradient(circle at 50% 45%,#3a2420,#0d0807 72%);border:1px solid #3a2a22;border-radius:12px;padding:6px}'+
   '.barbPrev canvas{flex:1;min-height:0;width:100%;object-fit:contain}'+
   '.barbPrev .btn{min-height:32px;flex:none;font-size:13px}'+
   '@media(orientation:portrait){.barbMain{grid-template-columns:1fr;grid-template-rows:235px minmax(0,1fr)}.barbPrev{order:-1}.barbInfo{display:none}.barbTop{gap:5px;flex-wrap:wrap}.barbTop .tabs{flex:1 1 100%}.barbTop .tabs button{padding:0 7px;font-size:13px;flex:1}.barbTop .btn{padding:0 6px;font-size:13px;flex:1;white-space:nowrap}.barbPick{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-content:center}.barbPick .bl{grid-column:1/-1;width:auto;text-align:center}.barbPick .stn{font-size:13px;white-space:normal;line-height:1.1}.barbPick .btn{min-width:28px;padding:0 4px}}'+
   '@media(max-height:430px){.panel.barbPnl header{margin-bottom:2px;padding:4px 12px}.panel.barbPnl #pnlB{gap:4px}.barbRows{gap:3px}.barbPick{padding:1px 4px}.barbPick .bl{width:70px;font-size:8.5px;letter-spacing:0}.barbPick .stn{font-size:12.5px;line-height:1.05}.barbPick .stmid small{font-size:9.5px;line-height:1.05}.barbPick .btn{min-height:26px;min-width:28px;font-size:16px}.barbTop .btn{min-height:30px}.barbTop .tabs button{min-height:28px}.barbPrev{padding:3px}.barbPrev .btn{min-height:26px}}';
   document.head.append(st);
  }
  const optsFor=s=>{
   const seen=new Set(),out=[''];
   for(const c of (hero.coll||[])){
    if(typeof c!=='string'||!c.startsWith(s+'|'))continue;
    const o=c.slice(s.length+1);
    if(!o||seen.has(o))continue;
    seen.add(o);out.push(o);
   }
   const cur=hero.tm&&hero.tm[s];
   if(cur&&!seen.has(cur))out.push(cur);
   return out;
  };
  const init=()=>{
   TM.sel={};
   for(const s of SLOTS_TM)TM.sel[s]=(hero.tm&&hero.tm[s])||'';
   TM.hero=hero;TM.on=1;
  };
  const cost=()=>SLOTS_TM.reduce((n,s)=>n+((TM.sel[s]||'')!==((hero.tm&&hero.tm[s])||'')&&TM.sel[s]?20:0),0);
  const changed=()=>SLOTS_TM.filter(s=>(TM.sel[s]||'')!==((hero.tm&&hero.tm[s])||'')).length;
  const tmLookAll=()=>{
   const sv={...(hero.tm||{})};
   for(const s of SLOTS_TM){if(TM.sel[s])hero.tm[s]=TM.sel[s];else delete hero.tm[s]}
   let lk;
   try{lk=Object.assign({},lkFull(),look());if(TM.sel.skold){lk.sh=shOf(TM.sel.skold);const [tb,tr]=String(TM.sel.skold).split('|');lk.shr=+tr||0;if(typeof designOf==='function')lk.sv=designOf('skold','',tb,+tr||0)}else if(!hero.eq.skold)delete lk.sh}catch(e){lk=lk||{}}finally{hero.tm=sv}
   return lk;
  };
  const pick=(label,name,col,sub,can,go,sw)=>{
   const nb=(t,d)=>el('button',{type:'button',className:'btn',textContent:t,on:()=>go(d),disabled:!can});
   const mid=el('div',{className:'stmid'},
    el('div',{className:'stn',style:'color:'+col},sw?el('span',{className:'barbSw',style:'background:'+sw}):null,name),
    el('small',{textContent:sub}));
   return el('div',{className:'barbPick'},el('div',{className:'bl',textContent:label}),nb('‹',-1),mid,nb('›',1));
  };
  const preview=getLk=>{
   const cv=el('canvas',{width:240,height:250});
   const box=el('div',{className:'barbPrev'},cv,
    Bt(stShowM?'Utan riddjur':'Visa på riddjur',()=>{stShowM=!stShowM;renderPnl()},'',!mountsOK().length));
   const loop=()=>{
    if(!cv.isConnected)return;
    try{
     const lk=Object.assign({},getLk(),{mo:undefined,fo:undefined,st:undefined,em:undefined,sk:undefined,rl:undefined});
     if(stShowM&&mountsOK().includes(hero.mount))lk.mo=hero.mount;
     drawPrevOn(cv,hero.cls,hero.race,lk,Math.PI/2+Math.sin(performance.now()/1000*.5)*1.1);
    }catch(e){}
    requestAnimationFrame(loop);
   };
   requestAnimationFrame(loop);
   return box;
  };
  const topBar=(info,saveBtn,cancelBtn)=>{
   return el('div',{className:'barbTop'},
    tabs(barbTab,[['ut','Utseende'],['tm','Transmog']],k=>barbTab=k),
    el('div',{className:'barbInfo',textContent:info}),saveBtn,cancelBtn);
  };
  const origClose=closePnl;
  closePnl=function(){if(pnlK==='barber'){TM.on=0;TM.sel={};pnl.classList.remove('barbPnl')}return origClose.apply(this,arguments)};
  const origOpen=openPnl;
  openPnl=function(k){if(k!=='barber')pnl.classList.remove('barbPnl');return origOpen.apply(this,arguments)};
  PANELS.barber=function(T2){
   T2.textContent='Barberaren';
   pnl.classList.add('barbPnl');
   if(barbTab==='tm'){
    if(!TM.on||TM.hero!==hero)init();
    const c=cost(),n=changed();
    pnlB.append(topBar(
     n?n+' plats'+(n>1?'er':'')+' ändrad'+(n>1?'e':'')+' · totalt '+c+' guld · du har '+hero.gold+' guld':'Bläddra med pilarna · 20 guld per ändrad plats, Eget gratis · du har '+hero.gold+' guld',
     Bt('Spara alla'+(c?' · '+c+' guld':''),()=>{
      if(!n)return;
      if(hero.gold<c){msg('Inte nog med guld');return}
      hero.gold-=c;
      for(const s of SLOTS_TM){if(TM.sel[s])hero.tm[s]=TM.sel[s];else delete hero.tm[s]}
      TM.on=0;TM.sel={};LK=look();LKF=lkFull();dirty=1;
      msg(c?'Nytt utseende! −'+c+' guld':'Tillbaka till eget utseende');
      renderPnl();
     },'gold',!n||hero.gold<c),
     Bt('Avbryt',()=>{TM.on=0;TM.sel={};closePnl()})));
    const rows=el('div',{className:'barbRows'});
    for(const s of SLOTS_TM){
     const opts=optsFor(s);
     let i=Math.max(0,opts.indexOf(TM.sel[s]||''));
     const o=opts[i];
     let name,col,sub;
     if(o){
      const [b,r]=o.split('|');
      name=b;col=(RAR[+r]||RAR[0]).c;sub=(RAR[+r]||RAR[0]).n+' · '+(i+1)+' / '+opts.length;
     }else{
      const it=hero.eq&&hero.eq[s];
      name=it?'Eget · '+it.b:'Eget';
      col=it?(RAR[it.r]||RAR[0]).c:'#a89c88';
      sub=(it?(RAR[it.r]||RAR[0]).n:'inget buret')+' · '+(i+1)+' / '+opts.length;
     }
     rows.append(pick(SLN[s],name,col,sub,opts.length>1,d=>{
      i=(i+d+opts.length)%opts.length;
      TM.sel[s]=opts[i];
      renderPnl();
     }));
    }
    pnlB.append(el('div',{className:'barbMain'},rows,preview(tmLookAll)));
    return;
   }
   TM.on=0;
   if(!barbAp)barbAp=hero.app.slice();
   const ap=barbAp;
   pnlB.append(topBar(
    'Bläddra med pilarna · spara för 50 guld · du har '+hero.gold+' guld',
    Bt('Spara · 50 guld',()=>{
     if(hero.gold<50){msg('Inte nog med guld');return}
     hero.gold-=50;hero.app=ap.slice();barbAp=null;dirty=1;msg('Snyggt!');closePnl();
    },'gold',hero.gold<50),
    Bt('Avbryt',()=>{barbAp=null;closePnl()})));
   const rows=el('div',{className:'barbRows'});
   const fields=[
    ['Kön',GEN,9,0],['Frisyr',HS,0,0],['Hårfärg',HC,1,1],
    ...((ap[9]|0)!==1?[['Skägg',BD,2,0]]:[]),
    ['Krigsmålning',TP,3,0],['Ögon',EC,4,1],['Kropp',BOD,5,0],
    ['Horn',HRN,6,0],['Svans',TAIL,7,0],['Ärr',SCAR,8,0]];
   for(const [label,list,idx,sw] of fields){
    const cur=Math.min(list.length-1,Math.max(0,ap[idx]|0));
    rows.append(pick(label,sw?'Färg '+(cur+1):list[cur],'#f3ead8',(cur+1)+' / '+list.length,list.length>1,d=>{
     const j=(cur+d+list.length)%list.length;
     if(idx===9)setGen(ap,j);else ap[idx]=j;
     renderPnl();
    },sw?list[cur]:null));
   }
   pnlB.append(el('div',{className:'barbMain'},rows,
    preview(()=>Object.assign({},LK,{ap:ap.slice()}))));
  };
  window.__tmogState=()=>({on:TM.on,sel:{...TM.sel},cost:cost(),changed:changed(),
   opts:Object.fromEntries(SLOTS_TM.map(s=>[s,optsFor(s)]))});
  window.__barbState=()=>({tab:barbTab,ap:barbAp?barbAp.slice():null,
   scrollH:pnl.scrollHeight,clientH:pnl.clientHeight,
   scrollW:pnl.scrollWidth,clientW:pnl.clientWidth});
 }catch(e){}
})();

