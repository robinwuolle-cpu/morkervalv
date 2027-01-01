/* Mörkervalv · ritloop.js — huvudritloopen draw()
   Utbruten ur js/5-grafik.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/5-grafik.js; flytta inte script-taggen. */
function draw(now){const tm=now/1000;FIGHI=(typeof GQ!=='function'||GQ()>=2)?1:0;FIGLOD=FIGHI?0:1;
 /* nollställ canvasläget varje bildruta: en obalanserad save/scale i någon
    animation får aldrig växa vidare och zooma sönder bilden (Robin 17:46) */
 g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);g.globalAlpha=1;g.shadowBlur=0;
 g.globalCompositeOperation='source-over';g.setLineDash([]);
 camFrame(now); /* mjuk kamera js/kamera.js: dämpad följning + framförhållning, shake ovanpå */
 g.fillStyle=Z.pal.sky?'#e6e1fb':'#0b0809';g.fillRect(0,0,W,H);g.save();g.translate(-camX,-camY);
 const N=Z.N,M=Z.M,x0=Math.max(0,Math.floor(camX/T)-1),x1=Math.min(N-1,Math.ceil((camX+W)/T)),y0=Math.max(0,Math.floor(camY/T)-1),y1=Math.min(N-1,Math.ceil((camY+H)/T)+1);
 if(typeof GQ==='function'&&GQ()<=1){floorChunks(x0,x1,y0,y1);
  for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const v=M[ty*N+tx];if(v===3)waterTile(tx*T,ty*T,tx,ty,tm);else if(Z.pal.sky&&v!==0)wallTile(tx*T,ty*T,tx,ty,tm)}}
 else for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const v=M[ty*N+tx];if(v===0)floorTile(tx*T,ty*T,tx,ty);else if(v===3)waterTile(tx*T,ty*T,tx,ty,tm);else if(Z.pal.sky)wallTile(tx*T,ty*T,tx,ty,tm)}
 v5Floor(x0,x1,y0,y1,tm);v6Floor(tm);invPortal(tm);
 if(Z.z==='stad'){g.strokeStyle='#b3122a55';g.lineWidth=3;g.setLineDash([10,8]);g.beginPath();g.arc(36.5*T,57.5*T,9*T-6,0,7);g.stroke();g.setLineDash([])}
 if(Z.bgp)Z.bgp.forEach((p,i)=>drawBgPoint(p,i,tm));
 for(const l of loot)drawLoot(l);
 /* laddningsbar ovanför spelaren vid kanalisering (samma läge som den gamla bågen, men en riktig bar):
    namn + HP ligger redan ovanför huvudet, så baren sitter strax ovanför axlarna i stället för att krocka. */
 if(chan){const cp=Math.max(0,Math.min(1,1-chan.t/chan.m)),cw=56,cx=P.x-cw/2,cy=P.y-80;g.fillStyle='#000b';g.fillRect(cx-1,cy-1,cw+2,7);g.fillStyle=chan.k==='fort'?'#ff7a5a':chan.k==='tp'?'#5ab0ff':'#c9f2a0';g.fillRect(cx,cy,cw*cp,5)}
 for(const f of fx)if(f.k==='dust'){const p=f.t/f.m;g.fillStyle=(Z.z==='oken'?'rgba(210,180,120,':'rgba(170,150,120,')+p*.45+')';g.beginPath();g.arc(f.x,f.y-(1-p)*8,4+(1-p)*9,0,7);g.fill()}
 for(const f of fx)if(f.k==='ring'){g.strokeStyle=f.c;g.globalAlpha=f.t/f.m;g.lineWidth=4;const rr=f.r*(1.15-f.t/f.m*.75);g.beginPath();g.ellipse(f.x,f.y,rr,rr*.5,0,0,7);g.stroke();g.globalAlpha=1}
 if(Z.z==='raid'){for(const [,a] of aoeSeen){if(a.done)continue;const p=Math.max(0,Math.min(1,1-(a.at-now)/1600));g.fillStyle=a.deb?'rgba(150,210,255,'+(.15+p*.25)+')':telFill(.15+p*.25);g.beginPath();g.ellipse(a.x,a.y,78,39,0,0,7);g.fill();g.strokeStyle=a.deb?'#bfe8ff':telStroke();g.lineWidth=2;g.beginPath();g.ellipse(a.x,a.y,78*p,39*p,0,0,7);g.stroke()}}
 const vis=(o,m)=>o.x>camX-m&&o.x<camX+W+m&&o.y>camY-m&&o.y<camY+H+m+40;
 const ents=draw._ents||(draw._ents=[]);ents.length=0;/* 12: återanvänd array per frame */
 for(const m of mobs)if(vis(m,m.wb?200:60))ents.push({y:m.y,d:()=>{const a=mobFade(m,tm);if(a<=0)return;g.save();g.globalAlpha=a;drawMob(m,tm);g.restore()}});
 for(const n of Z.npcs)if(vis(n,80)&&!npcAsleep(n))ents.push({y:n.y,d:()=>drawHero(n.x,n.y,n.cls,n.race,n.lk,n.f,n.wk,0,0,0,false,tm,n)});
 if(Z.z==='raid'&&!BM.dead)ents.push({y:BM.y,d:()=>drawMob(BM,tm)});if(Z.z==='drake')drEnts(ents,tm);if(Z.z==='raid')raEnts(ents,tm);
 for(const q of peers.values())if(q.z===Z.z&&!stealthHiddenPeer(q)){if(q.lk.pe&&vis({x:q.px,y:q.py},90))ents.push({y:q.py,d:()=>drawPet(q.lk.pe,q.px,q.py,tm,q.px<q.x?1:-1)});if(q.lk.cp&&q.cpx!=null&&vis({x:q.cpx,y:q.cpy},90))ents.push({y:q.cpy,d:()=>drawCp(q.lk.cp[0],q.lk.cp[1],q.cpx,q.cpy,tm,1)})}
 if(hero.pet)ents.push({y:P.py,d:()=>drawPet(hero.pet,P.px,P.py,tm,P.px<P.x?1:-1)});
 if(P.cp)ents.push({y:P.cp.y,d:()=>{const c=P.cp,l=Math.max(0,c.lunge||0)*90;drawCp(c.k,c.t,c.x+Math.cos(c.face||0)*l,c.y+Math.sin(c.face||0)*l*.6,tm,1,Math.cos(c.face||0)>=0?1:-1,c)}});
 for(const q of peers.values())if(q.z===Z.z&&vis(q,110)&&!stealthHiddenPeer(q))ents.push({y:q.y,d:()=>drawPeerHero(q,tm)});
 for(const [id,q] of lostPeers){
  const age=tm-q.at;
  if(age>=VAULT_EXIT_TIME||age<0){lostPeers.delete(id);continue}
  if(q.z===Z.z&&vis(q,80)&&!(q.look&&q.look.st))ents.push({y:q.y,d:()=>{try{drawLostPeer(q,age,tm)}catch(e){lostPeers.delete(id);throw e}}});
 }
 if(typeof BOATS!=='undefined')for(const b of BOATS)if(b.z===Z.z&&vis(b,140))ents.push({y:b.y-40,d:()=>drawBoat(b,tm)});
 /* v469 · bryggan/hamnen ritas ALLTID före karaktärerna (Robin): figuren
   ska stå ovanpå däcket i alla lägen, aldrig under plankor/skylt/lyktor */
 if(Z.docks)for(const d of Z.docks)if(vis(d,300))ents.push({y:-1e9,d:()=>drawDock(d,tm)});
 if(!GM.on)ents.push({y:P.y,d:()=>{
  const look=worldHeroLook(LKF);
  const ready=!(P.dead>0||P.hurt>0||P.swing>0||P.spin>0||P.lh||look.rl!=null||look.pb||look.fo||look.mo||look.sw||look.phone||look.map||look.gx||look.cc||look.sm);
  if(P.vaultArrival?.z===Z.z&&drawVaultArrival(P.vaultArrival,P.x,P.y,hero.cls,hero.race,look,P.face,tm,ready))return;
  const tab=P.tabJuggle;
  if(tab&&(tab.z!==Z.z||!ready||Math.hypot(P.x-tab.x,P.y-tab.y)>2||tm-tab.backAt>=JUGGLE_CATCH_TIME))P.tabJuggle=null;
  if(P.tabJuggle&&tab.backAt!=null){
   drawJugglingHero(P.x,P.y,hero.cls,hero.race,look,tm,tab.awayAt,tab.backAt);
   return;
  }
  drawHero(P.x,P.y-(P.lh||0),hero.cls,hero.race,look,P.face,P.walk,P.swing,P.spin,P.hurt,P.dead>0,tm,P);
 }});
 if(Z.shrine)ents.push({y:Z.shrine.y,d:()=>drawShrine(Z.shrine,tm)});if(Z.fort&&vis(Z.fort,200))ents.push({y:Z.fort.y,d:()=>drawFort(tm)});
 for(const p of Z.portals)if(vis(p,80))ents.push({y:p.y,d:()=>drawPortal(p,tm)});
 for(const s of Z.st)if(vis(s,80))ents.push({y:s.y,d:()=>drawStation(s,tm)});
 for(const w of Z.wps)if(w.z!=='stad'&&vis(w,60))ents.push({y:w.y,d:()=>drawStation({k:'wp',x:w.x,y:w.y},tm)});
 for(const c of Z.chests)if(!hero.ch.includes(c.id)&&Math.hypot(c.x-P.x,c.y-P.y)<320)ents.push({y:c.y,d:()=>drawChest(c)});
 for(const f of Z.fish)if(vis(f,40))ents.push({y:f.y-30,d:()=>drawFishSpot(f,tm)});
 for(const p of Z.plots)if(vis(p,60))ents.push({y:p.y,d:()=>drawPlot(p,tm)});
 if(Z.z==='stad')for(const box of cityFlowerBoxes){
  const tile=Math.floor(box.y/T)*N+Math.floor(box.x/T);
  if(M[tile]===0&&vis(box,48))ents.push({y:box.y,d:()=>drawCityFlowers(box,tm)});
 }
 for(const d of Z.decor)if(vis(d,80))ents.push({y:d.y,d:()=>drawDecor(d,tm)});
 for(const n of Z.nodes)if(vis(n,40))ents.push({y:n.y,d:()=>drawNode(n,tm)});
 for(const t of Z.torches)if(vis(t,60))ents.push({y:t.y,d:()=>drawTorch(t,tm)});
 v5Ents(ents,vis,tm);v6Ents(ents,vis,tm);v10Under(tm);ents.sort((a,b)=>a.y-b.y);let ei=0;
 const drawEnt=e=>{try{e.d()}catch(err){try{g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,-camX*DPR*ZOOM,-camY*DPR*ZOOM);g.globalAlpha=1;g.shadowBlur=0;g.setLineDash([])}catch(_){}if(typeof frameErr==='function')frameErr(err)}};
 while(ei<ents.length&&ents[ei].y<y0*T)drawEnt(ents[ei++]);
 for(let ty=y0;ty<=y1;ty++){if(!Z.pal.sky)for(let tx=x0;tx<=x1;tx++){const v=M[ty*N+tx];if(v===1||v===2)drawWallCached(tx*T,ty*T,tx,ty,tm)}while(ei<ents.length&&ents[ei].y<(ty+1)*T)drawEnt(ents[ei++])}
 while(ei<ents.length)drawEnt(ents[ei++]);v10Over(tm);v11Over();
 for(const s of shots){if(s.k==='pil'){g.save();g.translate(s.x,s.y);g.rotate(s.a);g.strokeStyle='#d8c3a0';g.lineWidth=2;g.beginPath();g.moveTo(-14,0);g.lineTo(8,0);g.stroke();g.fillStyle='#ccc';g.beginPath();g.moveTo(11,0);g.lineTo(5,-3);g.lineTo(5,3);g.fill();g.restore()}
  else if(s.k==='glaiv'){g.save();g.translate(s.x,s.y);g.rotate(tm*20);g.strokeStyle='#7dff6a';g.shadowColor='#7dff6a';g.shadowBlur=12;g.lineWidth=3;g.beginPath();g.arc(0,0,10,0,4.5);g.stroke();g.restore()}
  else{const big=s.k==='eld'||s.k==='big';g.fillStyle=s.k==='eld'?'#ff9a2e':s.c;g.shadowColor=s.k==='eld'?'#ff5a1e':s.gc;g.shadowBlur=16;g.beginPath();g.arc(s.x,s.y,big?9:5,0,7);g.fill();g.shadowBlur=0}}
 for(const f of fx){const p=f.t/f.m;
  if(f.k==='arc'){const ax=f.boss?f.x:P.x,ay=(f.boss?f.y:P.y)-18;g.fillStyle=f.boss?'rgba(255,60,40,'+p*.45+')':'rgba(255,230,210,'+p*.35+')';g.beginPath();g.moveTo(ax,ay);g.arc(ax,ay,f.r,f.a-1.1,f.a+1.1);g.closePath();g.fill()}
  else if(f.k==='boom'){const r=f.r*(1.1-p*.6);const gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,r);if(f.c==='frost'){gr.addColorStop(0,'rgba(230,250,255,'+p+')');gr.addColorStop(.5,'rgba(120,200,255,'+p*.8+')');gr.addColorStop(1,'rgba(40,90,160,0)')}else{gr.addColorStop(0,'rgba(255,230,150,'+p+')');gr.addColorStop(.5,'rgba(255,110,30,'+p*.8+')');gr.addColorStop(1,'rgba(150,20,10,0)')}g.fillStyle=gr;g.beginPath();g.arc(f.x,f.y,r,0,7);g.fill()}
  else if(f.k==='puff'){g.globalAlpha=p*.8;g.fillStyle=f.c;for(let i=0;i<6;i++){const a=i*1.05,d=(1-p)*26;g.fillRect(f.x+Math.cos(a)*d-2,f.y-14+Math.sin(a)*d*.6-2,4,4)}g.globalAlpha=1}
  else if(f.k==='beam'){g.strokeStyle=f.c;g.globalAlpha=p;g.lineWidth=6*p+2;g.shadowColor=f.c;g.shadowBlur=14;g.beginPath();g.moveTo(f.x1,f.y1);g.lineTo(f.x2,f.y2);g.stroke();g.shadowBlur=0;g.globalAlpha=1}
  else if(f.k==='spark'){g.fillStyle=f.c;g.globalAlpha=p;g.fillRect(f.x-1.5,f.y-1.5,3,3);g.globalAlpha=1}
  else if(f.k==='pillar'){const w=34+(1-p)*30,gr=g.createLinearGradient(0,f.y-460,0,f.y);gr.addColorStop(0,'rgba(255,214,107,0)');gr.addColorStop(1,'rgba(255,214,107,'+p*.85+')');g.fillStyle=gr;g.fillRect(f.x-w/2,f.y-460,w,460);g.fillStyle='rgba(255,240,190,'+p*.9+')';g.fillRect(f.x-w/6,f.y-460,w/3,460);for(let i=0;i<8;i++){const t=(1-p+i/8)%1;g.fillRect(f.x+Math.sin(i*2.3)*w*.6,f.y-t*300,3,3)}}
  else if(f.k==='ember'){g.fillStyle='rgba(255,150,50,'+p+')';g.fillRect(f.x-1.5,f.y-1.5-(1-p)*10,3,3)}}
 v5World(tm);v6World(tm);
 for(const b of bolts){const a=Math.max(0,b.t/.55);g.strokeStyle='rgba(255,255,255,'+a+')';g.shadowColor='#9fd0ff';g.shadowBlur=20;g.lineWidth=4*a+1;g.beginPath();b.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.shadowBlur=0}
 g.restore();
 const night=isNight(),wth=weather(),city=Z.z==='stad';let fa=Z.inside?0:city?(night?.40:.045):Z.pal.fog*(safeAt(P.x,P.y)&&wild()?.75:1)+(night&&!Z.pal.sky?.04:0)+(wth&&wth.storm?.08:0);fa=Math.min(.97,fa);if(SETG.bright)fa*=.45;
 fg.globalCompositeOperation='source-over';fg.clearRect(0,0,fog.width,fog.height);fg.fillStyle=Z.pal.sky?'rgba(60,40,110,'+fa+')':city&&night?'rgba(18,26,54,'+fa+')':'rgba(6,3,6,'+fa+')';fg.fillRect(0,0,fog.width,fog.height);
 fg.globalCompositeOperation='destination-out';hole(P.x,P.y-20,P.dead>0?160:(wth&&wth.storm?260:340),1);
 for(const t of Z.torches)hole(t.x,t.y-14,170+Math.sin(tm*13+t.x)*8,.95);
 for(const q of peers.values())if(q.z===Z.z&&q.x>camX-260&&q.x<camX+W+260&&q.y>camY-260&&q.y<camY+H+260){hole(q.x,q.y-20,230,.9);if(q.lk.pe==='lykta')hole(q.px,q.py-30,160,.85)}
 if(hero.pet==='lykta')hole(P.px,P.py-30,170,.9);if(hero.aura==='ljus')hole(P.x,P.y-60,150,.7);
 for(const s of shots)if(s.k!=='pil')hole(s.x,s.y,s.k==='eld'||s.k==='big'?140:80,.9);
 for(const f of fx)if(f.k==='boom')hole(f.x,f.y,220,f.t/f.m);
 for(const l of loot)if(l.k==='sak'&&l.it.r>=2)hole(l.x,l.y-30,90,.7);
 for(const p of Z.portals)hole(p.x,p.y-34,200,.9);for(const w of Z.wps)hole(w.x,w.y-30,120,.7);
 if(Z.shrine)hole(Z.shrine.x,Z.shrine.y-30,220,.9);for(const m of mobs)if(m.wb)hole(m.x,m.y-40,260,.8);
 g.imageSmoothingEnabled=true;if(!GM.on)g.drawImage(fog,0,0,W,H);
 if(city&&!night&&!GM.on){
  const sun=g.createLinearGradient(0,0,W,H);
  sun.addColorStop(0,'rgba(255,230,167,.15)');sun.addColorStop(.8,'rgba(255,230,167,0)');
  g.fillStyle=sun;g.fillRect(0,0,W,H);
  drawCitySunbeams(tm);
 }
 g.globalCompositeOperation='lighter';const tc=Z.z==='raid'?'196,92,255':Z.z==='frost'||Z.z==='sjunken'?'110,180,255':Z.z==='trask'?'140,230,120':'255,140,40';
 for(const t of Z.torches){const sx=t.x-camX,sy=t.y-14-camY;if(sx<-150||sy<-150||sx>W+150||sy>H+150)continue;const gr=g.createRadialGradient(sx,sy,0,sx,sy,120);gr.addColorStop(0,'rgba('+tc+','+(city&&!night?.07:.22)+')');gr.addColorStop(1,'rgba('+tc+',0)');g.fillStyle=gr;g.fillRect(sx-120,sy-120,240,240)}g.globalCompositeOperation='source-over';
 v5Light();trackArrows();drawWeather();
 g.save();g.translate(-camX,-camY);
 for(const lb of Z.labels)if(vis(lb,200)&&!underHud(lb.x,lb.y))tag(lb.x,lb.y,lb.t,'#f3d9a0',null,'800 16px Cinzel,serif');
 for(const p of Z.portals)if(vis(p,120)&&!underHud(p.x,p.y-88))tag(p.x,p.y-88,ZN[p.to],PCOL[p.to]||'#fff',null,'800 14px Cinzel,serif');
 for(const s of Z.st)if(vis(s,120)&&!underHud(s.x,s.y-66))tag(s.x,s.y-66,s.n,'#f2d04a');
 for(const p of Z.plots)if(p.seller&&vis(p,120)&&!underHud(p.x,p.y-34))tag(p.x,p.y-34,p.sn,'#f3ead8');
 if(Z.fort&&vis(Z.fort,200))tag(Z.fort.x,Z.fort.y-118,'Askfortet'+(fortD&&fortD.gn?' · '+fortD.gn:''),'#ffb08a',null,'800 15px Cinzel,serif');
 if(Z.bgp)Z.bgp.forEach(p=>{if(vis(p,200))tag(p.x,p.y-80,p.n,'#f3ead8',null,'800 14px Cinzel,serif')});
 for(const n of Z.npcs)if(vis(n,120)&&!underHud(n.x,n.y-104)){tag(n.x,n.y-104,n.n,n.k==='vakt'?'#c8d4e0':'#cfc3a8');if(now-n.bub<6000)bubble(n.x,n.y-118,n.say)}
 const _tags=[];
 for(const m of mobs){if(!vis(m,200))continue;const _fa=mobFade(m,tm);if(_fa<=0)continue;
  /* upptäcktsindikator: bara den osynliga spelaren själv ser den (P.stealth
     är lokal) — ring runt monster på väg mot upptäcktsradien 2 m (~67 px),
     gul på avstånd, röd under 100 px när upptäckten är nära. */
  if(P.stealth&&!m.dead&&!m.dummy){const _dd=Math.hypot(m.x-P.x,m.y-P.y);if(_dd<175){const _k=Math.max(0,Math.min(1,(175-_dd)/108));g.save();g.globalAlpha=.35+.6*_k;g.strokeStyle=_dd<100?'#ff3a3a':'#ffd34d';g.lineWidth=2+_k*1.5;g.beginPath();g.ellipse(m.x,m.y+2,(m.r||14)+12+Math.sin(tm*6)*2,((m.r||14)+12)*.45,0,0,7);g.stroke();g.font='800 15px "Alegreya Sans",sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText('?',m.x,m.y-(m.r||14)*2-34);g.fillStyle=_dd<100?'#ff6a6a':'#ffd34d';g.fillText('?',m.x,m.y-(m.r||14)*2-34);g.restore()}}g.save();g.globalAlpha=_fa;const top=m.wb?m.y-150:m.y-Math.min(m.r*5,540)-14; /* tak: jättebossar (Ra r=174) */
  /* HP-platta i världen (Robin 2026-12-14): alla levande monster visar
     namn + nivå + HP-bar, även på fullt liv — förut syntes baren bara på
     skadade/elit och namnet bara på rare/elit, så vanliga monster såg
     plattlösa ut. Arenabotar har egen platta i drawMob-wrappern och
     osynliga monster ska inte avslöjas av en platta. Plattor som
     krockar flyttas uppåt i steg. */
  if(!m.dead&&!m.arb&&!m.ai&&!m.stealth){const w=m.wb?160:Math.min(230,Math.max(46,m.r*2.6));
   g.fillStyle='#000c';g.fillRect(m.x-w/2-1,top-1,w+2,8);
   g.fillStyle=m.el?'#f2d04a':'#c8102e';g.fillRect(m.x-w/2,top,w*Math.max(0,Math.min(1,m.hp/m.mhp)),6);
   let _ty=top-6;for(let _i=0;_i<4;_i++){if(!_tags.some(q=>Math.abs(q.x-m.x)<95&&Math.abs(q.y-_ty)<16))break;_ty-=16}
   _tags.push({x:m.x,y:_ty});
   if(m.rare)tag(m.x,_ty,m.rare+' '+m.lv,m.wb?'#ff5a3a':'#ff8a1e');
   else if(m.el)tag(m.x,_ty,'Mäster-'+MT[m.t].n.toLowerCase()+' '+m.lv,'#f2d04a');
   else tag(m.x,_ty,MT[m.t].n+' '+m.lv,'#f3ead8',null,'700 12px "Alegreya Sans",sans-serif')}
  {const ks=Object.keys(m.db).filter(k=>BFI[k]);if(ks.length){const sz=12,w=ks.length*(sz+2)-2,yy=top-24;ks.forEach((k,i)=>{const d=m.db[k];if(!d._m||d.t>d._m)d._m=d.t;bfDraw(g,m.x-w/2+sz/2+i*(sz+2),yy,sz,{k,t:d.t,max:d._m})})}}g.restore();}
 /* v208 · loot-labels: samlas här (urval/dekollision/underHud/LBL/_ly/_lw som förut) men
    RITAS i overlay-passet efter namnplattor och stridstexter — se lootLbl-loopen nedan.
    Nedtrycknings-hacket är borttaget: y=l.y+8 alltid, så labeln hoppar inte när hjälten
    går över itemet. Namnplattan sitter ~135 px ovanför (P.y-127), så ingen krock där. */
 LBL.length=0;const lootLbl=draw._ll||(draw._ll=[]);lootLbl.length=0;{const LL=draw._LL||(draw._LL=[]);LL.length=0;for(const l of loot)if(l.k==='sak'&&l.it&&Math.hypot(l.x-P.x,l.y-P.y)<280)LL.push(l);/* 12: ingen filter-allokering */if(LL.length>14)LL.sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));for(const l of loot)if(l.k==='sak')l._ly=null;for(const l of LL.slice(0,14)){g.font='700 12px "Alegreya Sans",sans-serif';g.textAlign='center';const w=g.measureText(l.it.n).width+10;let y=l.y+8;
  for(let i=0,gd=0;i<LBL.length&&gd<300;i+=3,gd++){if(Math.abs(LBL[i]-l.x)<(LBL[i+1]+w)/2&&Math.abs(LBL[i+2]-y)<18){y=LBL[i+2]+18;i=-3}}
  if(underHud(l.x,y+13)){l._ly=null;continue}l._ly=y;l._lw=w;LBL.push(l.x,w,y);lootLbl.push({x:l.x,w,y,c:RAR[l.it.r].c,n:l.it.n})}}
 /* v449 · namnskylten lägre, närmare huvudet; utan klan kollapsar raden så namnet sitter intill hp-baren */
 for(const q0 of peers.values()){if(q0.z!==Z.z||stealthHiddenPeer(q0)||!vis(q0,120)||underHud(q0.x,q0.y-90))continue;const q=npStill(q0);const oy=q0.lk.mo?(MOUNTS[q0.lk.mo]&&MOUNTS[q0.lk.mo].fly?50:20):0;tag(q.x,q.y-(q0.gn?105:92)-oy,dispName(q0.n,q0.lk.ti)+' · '+q0.l+(peerOffline(q0)?' · offline':''),peerOffline(q0)?'#e63a3a':nmCol(q0));hpBar(q.x,q.y-85-oy,q0.hp);if(q0.gn)tag(q.x,q.y-90-oy,'<'+q0.gn+'>','#9fe39a',null,'600 11px "Alegreya Sans",sans-serif');if(now-q0.bub<6000)bubble(q.x,q.y-(q0.gn?118:105)-oy,q0.say,q0.sayImg)}
 {const oy=P.mounted?(flying()?50:20):0,Pn=npStill(P);tag(Pn.x,Pn.y-(hero.guild?105:92)-oy,dispName(hero.name,hero.title),hero.title?TI[hero.title].c:'#f3ead8');hpBar(Pn.x,Pn.y-85-oy,P.hp/S.mhp);if(hero.guild)tag(Pn.x,Pn.y-90-oy,'<'+hero.guild.n+'>','#9fe39a',null,'600 11px "Alegreya Sans",sans-serif');if(now-P.bub<6000)bubble(P.x,P.y-(hero.guild?118:105)-oy,P.say,P.sayImg)}
 const numberScale=SETG.combatText===0?.85:SETG.combatText===2?1.35:1;
 for(const t of txt){
  const number=/^[+-]?\d+(?:!| HP)?$/.test(t.s),crit=/^\d+!$/.test(t.s);
  const age=1-t.t,pulse=1+Math.max(0,crit?.22-age:0);
  const size=number?Math.round((crit?24:19)*numberScale*pulse*(t.sm||1)):16;
  g.globalAlpha=Math.min(1,t.t*2);
  g.font='800 '+size+'px '+(crit?'Cinzel,serif':'"Alegreya Sans",sans-serif');
  g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000e';
  g.strokeText(t.s,t.x,t.y);g.fillStyle=crit?'#ffd34d':t.c;g.fillText(t.s,t.x,t.y);
  g.globalAlpha=1;
 }
 /* v208 · loot-labels som overlay överst: samma platta/färg/typsnitt som förut, men ritas
    sist i världspasset (efter figurer, namnplattor och stridstexter) så itemtexten alltid
    ligger ovanpå hjälten i stället för att tryckas ner under honom. LBL/_ly/_lw (tryckytan
    i js/10-v11.js:246) sattes i samlingssteget ovan och matchar denna y. */
 for(const lb of lootLbl){g.font='700 12px "Alegreya Sans",sans-serif';g.textAlign='center';g.fillStyle='#000c';g.fillRect(lb.x-lb.w/2,lb.y,lb.w,17);g.fillStyle=lb.c;g.fillText(lb.n,lb.x,lb.y+13)}
 g.restore();
 if(!BM.dead)bmDeadT=0;else if(!bmDeadT)bmDeadT=now;const bmA=BM.dead?Math.max(0,1-(now-bmDeadT-3000)/800):1;
 if(Z.z==='raid'&&BM.mhp>1&&bmA>0){g.save();g.globalAlpha=bmA;const s=bossState()||{},w=Math.min(W*.26,250),x=(W-w)/2,y=26,f=Math.max(0,BM.hp/BM.mhp);g.fillStyle='#000d';g.beginPath();g.roundRect(x-3,y-3,w+6,13,4);g.fill();const gr=g.createLinearGradient(0,y,0,y+7);gr.addColorStop(0,'#ff5a6a');gr.addColorStop(1,'#7a0614');g.fillStyle=gr;g.fillRect(x,y,w*f,7);g.strokeStyle='#c9a26a';g.lineWidth=1;g.beginPath();g.roundRect(x-3,y-3,w+6,13,4);g.stroke();
  g.font='800 12px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const bt=BM.dead?RB[s.st||0].n+' är fälld':RB[s.st||0].n+' · '+DIFF[s.df||0].n+' · '+Math.ceil(f*100)+' %'+(BM.hp<BM.mhp*.3?' · rasande':'');g.strokeText(bt,W/2,y-7);g.fillStyle='#f3d9a0';g.fillText(bt,W/2,y-7);g.restore()}
 if(joy){const jx=joy.ox/ZOOM,jy=joy.oy/ZOOM,k=1/ZOOM;g.strokeStyle='#f1d9a666';g.lineWidth=3;g.beginPath();g.arc(jx,jy,56*k,0,7);g.stroke();g.fillStyle='#f1d9a650';g.beginPath();g.arc(jx+joy.dx*k,jy+joy.dy*k,26*k,0,7);g.fill()}
 if(P.dead>0){g.fillStyle='rgba(90,0,10,'+Math.min(.55,(3-P.dead)*.4)+')';g.fillRect(0,0,W,H);g.font='800 34px Cinzel,serif';g.textAlign='center';g.fillStyle='#e8c0a0';g.fillText(P.pvpDeath?'Besegrad':'Du har fallit',W/2,H*.42)}
 else if(P.hurt>0){g.fillStyle='rgba(160,0,20,'+P.hurt+')';g.fillRect(0,0,W,H)}
 if(flash>0){g.fillStyle='rgba(255,255,255,'+Math.min(.75,flash)+')';g.fillRect(0,0,W,H)}
 v6Screen(tm);v7Screen();const _mw=(typeof thermLvl==='function'&&thermLvl()>=1)||(typeof GQ==='function'&&GQ()<=1);if(now-(draw._miniT||0)>(_mw?200:80)){draw._miniT=now;mini()}}/* 7: minimap 80->200 ms på svag/termisk enhet */
const mc=$('#mini').getContext('2d');
/* Minimapens mittpunkt: spelarens läge P */
function miniPos(){return{x:P.x,y:P.y}}
function mini(){const s=208,mp=miniPos(),tx=mp.x/T,ty=mp.y/T,span=40,k=s/span;mc.imageSmoothingEnabled=false;mc.fillStyle='#285a78';mc.fillRect(0,0,s,s);
/* v206 · utanför zonen: hav i stället för svart tomrum (Robin 21:11). #285a78 = rgb(40,90,120) = Wa, samma färg
   som zonens vattenrutor får i minimapen (1-grund.js:133, 6-v5.js:247, zeMini i 10-v11.js:945). Gäller även touch — ritningsfix. */
 mc.drawImage(Z.mm,tx-span/2,ty-span/2,span,span,0,0,s,s);if(invOn()&&!EV.done){const a=invCenter();if(a)invMark(mc,(a.x/T-tx)*k+s/2,(a.y/T-ty)*k+s/2,a.r/T*k)}
 const dot=(x,y,c,r)=>{const dx=(x/T-tx)*k+s/2,dy=(y/T-ty)*k+s/2;if(dx<-12||dx>s+12||dy<-12||dy>s+12)return;mc.fillStyle=c;mc.beginPath();mc.arc(dx,dy,r,0,7);mc.fill()};trackMini(dot);if(Z.doors)for(const d of Z.doors)dot(d.x,d.y,'#f2d04a',4);
 for(const p of Z.portals)dot(p.x,p.y,PCOL[p.to]||'#fff',8);for(const st2 of Z.st)dot(st2.x,st2.y,'#f2d04a',5);for(const w of Z.wps)dot(w.x,w.y,'#5ab0ff',5);
 for(const m of mobs)if(!m.stealth)dot(m.x,m.y,m.wb?'#ff2050':m.rare?'#ff8a1e':'#e0303f',m.wb?10:m.rare?6:4);
 /* v469 · båtarna på minimapen (Robin): ikon i samma zon, klämd till kanten
    om båten är utanför minimapens vy så man ser åt vilket håll den är */
 if(typeof BOATS!=='undefined')for(const b of BOATS){if(b.z!==Z.z)continue;
  const bx=Math.max(12,Math.min(s-12,(b.x/T-tx)*k+s/2)),by=Math.max(12,Math.min(s-12,(b.y/T-ty)*k+s/2));
  mc.beginPath();mc.arc(bx,by,11,0,7);mc.fillStyle='rgba(253,246,224,.92)';mc.fill();
  mc.strokeStyle=['#d9a441','#2a8a9a','#d05a8a'][b.i||0]||'#5a3a1a';mc.lineWidth=2.5;mc.stroke();
  mc.font='13px sans-serif';mc.textAlign='center';mc.textBaseline='middle';
  mc.fillText(b.dwell?'⚓':'⛵',bx,by+1);mc.textBaseline='alphabetic'}if(Z.z==='raid'&&!BM.dead)dot(BM.x,BM.y,'#ff2050',9);for(const q of peers.values())if(q.z===Z.z&&!stealthHiddenPeer(q))dot(q.x,q.y,nmCol(q)==='#8fd0ff'?'#8fd0ff':enemyPeer(q)?'#ff5a5a':'#7dff9a',6);dot(mp.x,mp.y,'#ffffff',6)}
let hudK='',hudT=0;
function hud(force){const now=performance.now();const _hw=(typeof thermLvl==='function'&&thermLvl()>=1)||(typeof GQ==='function'&&GQ()<=1);if(!force&&now-hudT<(_hw?250:150))return;hudT=now;/* 7: HUD 150->250 ms svag/termisk */
 const setT=(sel,v)=>{const e=$(sel);if(e&&e._hv!==v){e._hv=v;e.textContent=v}},setW=(sel,v)=>{const e=$(sel),w=Math.round(v)+'%';if(e&&e._hw2!==w){e._hw2=w;e.style.width=w}};/* DOM-skrivning bara vid ändring */
 const z=Z.z==='stad'?(inArena(P.x,P.y)?'Arenan · PvP':'Kronstad'):Z.z==='egypt'&&inArena(P.x,P.y)?'Nilrikets arena · PvP':ZLV[Z.z]?ZN[Z.z]+(safeAt(P.x,P.y)?' · lägret':' · nv '+lvAt(P.x,P.y)):ZN[Z.z];let n=0;for(const q of peers.values())if(q.z===Z.z&&!q.dummy&&!q.bot)n++;let tot=0;for(const q of peers.values())if(!q.dummy&&!q.bot)tot++;/* 12 */
 $('#hud').classList.toggle('low-health',P.dead<=0&&P.hp>0&&P.hp<S.mhp*.25);
 setW('#hpI',Math.max(0,P.hp/S.mhp*100));setT('#hpT',Math.ceil(Math.max(0,P.hp))+' / '+Math.round(S.mhp));
 setW('#mpI',Math.max(0,P.mp/S.mmp*100));setT('#mpT',String(Math.floor(P.mp)));setT('#lvB',String(hero.lvl));setT('#nmT',hero.name);drawPortrait();
 setT('#lvT','Nivå '+hero.lvl+(isNight()?' · natt':''));setW('#xpB',hero.lvl>=60?100:Math.min(100,hero.xp/need(hero.lvl)*100));setT('#goldT',hero.gold+' guld'+(hero.sp||talPts()>talUsed()?' · ✦ poäng':''));
 setT('#zone',z);setT('#potN',String(hero.pots));
 setT('#online',tot?(n?n+' här':'0 här')+' · '+tot+' online':(navigator.onLine===false?'Offline · sparas lokalt':'Ensam här'));
 const abs=abList();for(let i=0;i<5;i++){const b=$('#bA'+i),a=abs[i];if(!a){b.hidden=true;continue}b.hidden=false;const locked=hero.lvl<a.lvl||a.t==='nospec';const bsc=i===0&&a.t==='basic'; // plats 1 kan ha en vanlig förmåga (t.ex. Heligt ljus) – då gäller P.acd[0], inte grundattackens P.scd
  const cd=bsc?Math.max(0,P.scd)/.9:Math.max(0,P.acd[i]||0)/Math.max(.1,a.cd||1);
  const cdS=bsc?Math.max(0,P.scd):Math.max(0,P.acd[i]||0);b.querySelector('span').textContent=locked?(a.t==='nospec'?'Spec':'Nv '+a.lvl):(a.t==='gate'&&P.gate?'↩':cdS>1?String(Math.ceil(cdS)):'');if(!locked)hudCd(i,b,cdS);const bi=abIcon(a.n);if(b.dataset.ic!==a.n){b.dataset.ic=a.n;b.style.backgroundImage=bi}b.style.setProperty('--cd',Math.min(1,cd));b.classList.toggle('dim',locked||P.mp<(a.mp||0)||!!P.db.silence);b.title=a.n}
 {const r=$('#bRoll'),c=Math.max(0,P.rollCd||0);r.style.setProperty('--cd',Math.min(1,c/1.1));hudCd(5,r,c)}
 const chips=[];for(const k in P.db)chips.push([DEBN[k],DEBC[k]]);for(const k in P.buffs)if(buffV(k)&&k!=='wings')chips.push([{dmg:'Mer skada',def:'Stenhud',haste:'Snabb',dr:'Sköld',absorb:P.buffs.absorb?.name||'Absorptionssköld',immune:'Immun',dodge:'Undanglidning',crit:'Kritisk',pimm:'Viljestark'}[k]||k,'#9fe39a']);if(P.hot)chips.push(['Föryngring','#7dff9a']);if(hero.food&&hero.food.until>Date.now())chips.push(['Mätt','#e8c46a']);if(P.duel)chips.push(['Duell: '+P.duel.n,'#ff9ce8']);
 const ck=JSON.stringify(chips);if(ck!==hud.ck){hud.ck=ck;$('#dbuf').replaceChildren(...chips.map(([t,c])=>{const e=el('span',{textContent:t});e.style.borderColor=c;e.style.color=c;return e}))}
 const pf=[];if(P.party)for(const m of P.party.mem){if(m.p===myLab)continue;const q=peers.get(m.p);pf.push([(q?ROLI[peerRole(q)]+' ':'')+m.n,q?q.hp:0,q&&q.z!==Z.z?ZN[q.z]:''])}
 const pk=JSON.stringify(pf);if(pk!==hud.pk){hud.pk=pk;$('#party').replaceChildren(...pf.map(([nm,hp,zz])=>el('div',null,el('b',{textContent:nm+(zz?' · '+zz:'')}),el('i',{style:'width:'+Math.round(hp*100)+'%'}))))}
 const qt=[];for(const id in hero.qa){const q=Q.find(x=>x.id===id);if(q)qt.push(q.n+' '+hero.qa[id]+'/'+q.c)}const s=STORY[hero.story];if(s&&s.ty!=='done')qt.unshift('Berättelse: '+s.n+' '+hero.sb+'/'+s.c);if(hero.tut>=TUT.length&&(hero.jr|0)<JR.length)qt.unshift('Resa: '+JR[hero.jr|0].n);/* v197: följt dagligt mål (hero.dqf) överst */if(hero.dqf>=0&&hero.dq&&hero.dq.ix.includes(hero.dqf)&&!hero.dq.done.includes(hero.dqf)){const dq=DAILY[hero.dqf],dp=qProg(dq,hero.dq,dq.k);qt.unshift('Dagligt: '+dq.n+' '+Math.min(dp,dq.c)+'/'+dq.c)}try{dqTrack(qt)}catch(e){}
 const qk=qt.slice(0,4).join('|');if(qk!==hud.qk){hud.qk=qk;$('#qtrack').replaceChildren(...qt.slice(0,4).map(t=>el('div',{textContent:t})))}
 /* Robin 2026-12-14: quest-trackern döljs i arena och under invasion/ockupation i zonen */
 const hideHud=String(Z.z).startsWith('ar1:')||Z.z==='larena'||(Z.z==='stad'&&inArena(P.x,P.y))||(typeof invOn==='function'&&invOn())||(typeof __occHere==='function'&&__occHere());
 if(hideHud!==hud.hideHud){hud.hideHud=hideHud;$('#qtrack').style.display=hideHud?'none':''}
 let ban='';const wb=worldBoss();if(wb){const st=ZONES[wb.z]&&ZONES[wb.z].cs[wb.camp.id];if(!(st&&st.dead&&Date.now()<st.dead))ban='Jättedraken i '+ZN[wb.z]+' · '+Math.max(0,Math.ceil(25-wb.min))+' min kvar'}
 if(P.dm&&P.dm.lvl&&!P.dm.done){const left=Math.max(0,P.dm.lim-(Date.now()-P.dm.t0));ban='Mytisk+ '+P.dm.lvl+' · '+Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0')+' · '+(AFF.find(a=>a.k===P.dm.aff)||{n:''}).n}
 ban=v6Ban(ban);if(Z.z==='bg'&&bgS)ban=bgOk(bgS)?(bgS.w?(bgS.w===bgTeam()?'Seger! ':'Förlust · ')+'ny match snart':(()=>{const me=bgS.s[bgTeam()]|0,op=Math.max(0,...Object.entries(bgS.s).filter(e=>e[0]!==bgTeam()).map(e=>e[1]|0));return 'Ditt lag '+me+' · Bästa motståndare '+op+' (300 vinner)'})()):ban;
 if(ban!==hud.ban){hud.ban=ban;const e=$('#banner');e.textContent=ban;e.hidden=!ban}
 musicTick(.15)}
/* music & sound */
let musT=0,musGain=null;
function music(){if(!AC)return;if(!musGain){musGain=AC.createGain();musGain.connect(AC.destination)}musGain.gain.value=SETG.mus?.045:0}
const SCALES={stad:[0,2,4,7,9],aska:[0,3,5,7,10],frost:[0,2,3,7,8],helv:[0,1,5,6,10],trask:[0,3,5,6,10],oken:[0,1,4,5,7],sjunken:[0,2,5,7,9],himmel:[0,2,4,7,11],vulkan:[0,1,3,5,7,8],borg:[0,2,3,7,9],bg:[0,2,4,5,7],raid:[0,1,3,6,8]};
function musicTick(dt){if(!AC||!SETG.mus||!Z)return;if(!musGain)music();musT-=dt;if(musT>0)return;musT=1.4+Math.random()*2;const sc=SCALES[Z.z]||SCALES[isDung(Z.z)?'raid':'aska'],base=isNight()?110:146.8;
 try{const t=AC.currentTime,note=(f,du,v,type)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(v,t+.4);gn.gain.exponentialRampToValueAtTime(.001,t+du);o.connect(gn).connect(musGain);o.start(t);o.stop(t+du+.1)};
  const st=sc[Math.random()*sc.length|0]+12*(Math.random()<.5?1:2);note(base*2**(st/12),2.4,.5,'triangle');if(Math.random()<.3)note(base/2*2**(sc[0]/12),3.5,.4,'sine')}catch(e){}}
function snd(k){if(!AC||!SETG.sfx)return;try{const t=AC.currentTime;const tone=(fq,s0,du,type,vol,f2)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(fq,t+s0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+s0+du);gn.gain.setValueAtTime(0,t+s0);gn.gain.linearRampToValueAtTime(vol,t+s0+.01);gn.gain.exponentialRampToValueAtTime(.001,t+s0+du);o.connect(gn).connect(AC.destination);o.start(t+s0);o.stop(t+s0+du+.05)};
 if(k==='lvl')[523,659,784,1047].forEach((fq,i)=>tone(fq,i*.09,.6,'triangle',.12));else if(k==='boss'){tone(70,0,1.4,'sawtooth',.22);tone(55,.05,1.6,'square',.1);[392,494,587].forEach((fq,i)=>tone(fq,.5+i*.12,.8,'triangle',.1))}
 else if(k==='swing')tone(300,0,.08,'square',.025,120);else if(k==='cast')tone(400,0,.25,'sine',.06,900);else if(k==='hurt')tone(160,0,.12,'sawtooth',.05,80);else if(k==='ready'){tone(880,0,.12,'sine',.035);tone(1320,.06,.15,'sine',.03)}else if(k==='coin'){tone(1200,0,.08,'square',.03);tone(1600,.06,.1,'square',.03)}else tone(110,0,.6,'sawtooth',.14)}catch(e){}}


/* namnskyltar står still (Robin 14:15): positionen jämnas ut och avrundas till hela pixlar, så små ryck syns inte */
function npStill(o){const r=o._np||(o._np={x:o.x,y:o.y});const dx=o.x-r.x,dy=o.y-r.y;if(Math.abs(dx)>60||Math.abs(dy)>60){r.x=o.x;r.y=o.y}else{r.x+=Math.abs(dx)<1.2?0:dx*.3;r.y+=Math.abs(dy)<1.2?0:dy*.3}return{x:Math.round(r.x),y:Math.round(r.y)}}
