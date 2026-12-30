/* ================= Hus i världen (Robin 2026-12-27) =================
   Alla hus görs som i Sista Ljuset: enterbara direkt i världen, fasad/tak
   mot kameran genomskinligt när man är inne (eller skymd bakom huset),
   ingen egen inomhuszon där det går.
   - Lindbyns 8 hus + Kronstads kvarvarande 3 hus (Stugan vid dammen,
     Väverskans hus, Fiskarens hus; övriga Kronstad-hus är redan
     utomhusstånd sedan nya Kronstad) karvas ur i sin egen zon: väggar
     runt om, dörröppning i söder, trägolv, möbler/NPC/stationer/loot
     på plats inne i huset. Dörrarna (Z.doors till hus:/lindhus:) tas
     bort — man går bara in.
   - Klanhallen och Hemporten (del 2, Robin 2026-12-30) är riktiga hus
     norr om monumentet i Kronstad, enterbara genom dörren som andra hus.
     Inne syns bara de egna: i klanhallen bara egna klanmedlemmar, i
     Hemporten bara en själv (samma princip som de gamla rummen ghall/
     hem:, som inte längre nås — resa dit flyttas till husets dörr/insida).
     Möbler/troféer/baner/uppgraderingar ritas ur den egna hjältens/
     klanens data, så varje spelare ser sin egen hall/sitt eget hem.
   - Sparad plats i en gammal huszon (hus:/lindhus:) flyttas vid resa
     till husets dörr i världen, så ingen fastnar i en interiörzon.
   Allt ligger i den här filen och kopplas in med samma wrapper-mönster
   som resten av spelet; genInterior/lindInterior lämnas orörda men
   nås inte längre via dörrar. */
(function(){
'use strict';
/* möbellayout per hus i lokala interiörkoordinater (ruta 0,0 = nordvästra
   innerrutan). Innehållet (NPC-namn/repliker, stationer) läses ur befintliga
   LIND_IN/HIN så inget innehåll tappas; här står bara var det står i det
   riktiga huset, vars fotavtryck är mindre än den gamla 20x20-interiören. */
const LAY_LIND=[
 /* Astas bageri 8x6, inne 6x4, dörr lx3 */
 {f:[['shelf',0,0,2],['fire',4,0,2],['counter',0,1,3],['table',4,2,2],['chair',3,2],['rug',1,3,3],['sack',5,3],['barrel',0,3]],npc:[1.5,2.6]},
 /* Borgmästarens hus 10x7, inne 8x5, dörr lx4 */
 {f:[['shelf',0,0,3],['shelf',5,0,3],['chand',4,1],['table',3,2,2],['chair',2,2],['chair',5,2],['rug',2,3,4],['chest',7,4],['barrel',0,4]],npc:[4.5,1.3]},
 /* Smedjan 10x5, inne 8x3, dörr lx4 */
 {f:[['forge',0,0,2],['rack',6,0,2],['anvil',3,1],['barrel',7,1],['crate',0,2],['sack',6,2],['barrel',1,2]],st:[1.6,1.7],npcPos:[4.6,1.6],npcLines:['Hör du hammaren? Det är Lindbyns hjärta, det.','Järnmalm finns i skogen om du letar. Jag betalar bra.']},
 /* Värdshuset Linden 11x7, inne 9x5, dörr lx4 */
 {f:[['shelf',5,0,2],['fire',7,0,2],['counter',0,1,4],['table',5,2,2],['barrel',8,2],['table',1,3,2],['table',6,3,2],['chair',4,3],['chair',7,2],['rug',3,4,3],['chand',6,1]],st:[2,0.6],pat:[[6.2,4.3]],npcPos:[4.6,1.4],npcLines:['Välkommen till Linden! Bästa soppan norr om Kronstad.','Betala med guld eller med en bra historia. Båda duger.']},
 /* Ylvas örtstuga 6x5, inne 4x3, dörr lx2 */
 {f:[['cauldron',0,0],['shelf',2,0,2],['table',0,2,2],['herbs',3,2]],st:[0.6,1.5],npcPos:[2.5,1.55],npcLines:['Kom in, men rör inte kitteln. Den vet vad den gör.','Läkeört växer där solen når mellan träden. Plocka försiktigt.','Te? Det smakar tallbarr och lugn.'],chest:[3.5,1.5,2,'lindbyn:hus4']},
 /* Jägaren Björns stuga 6x5, inne 4x3, dörr lx2 */
 {f:[['bed',0,0],['fire',2,0,2],['rack',3,1],['table',0,2,2],['rug',2,2,2]],npc:[1.5,1.5]},
 /* Majas hus 6x4, inne 4x2, dörr lx2 */
 {f:[['bed',0,0],['shelf',3,0],['table',0,1,2],['rug',2,1,2]],npc:[2.4,0.55]},
 /* Den övergivna stugan 6x4, inne 4x2, dörr lx2 */
 {f:[['bed',0,0],['crate',3,0],['sack',2,0],['table',0,1,2],['shelf',3,1]],chest:[1.5,0.5,3,'lindbyn:hus7']}];
const LAY_STAD={
 /* Stugan vid dammen 7x8, inne 5x6, dörr lx2 */
 5:{f:[['bed',0,0],['shelf',3,0,2],['fire',3,2,2],['table',1,3,2],['chair',3,3],['rug',1,4,3],['sack',0,5],['barrel',4,5]],npc:[2.5,2.2]},
 /* Väverskans hus 8x7, inne 6x5, dörr lx3 */
 6:{f:[['loom',0,0,2],['shelf',3,0,2],['bed',5,0],['table',2,2,2],['rug',1,3,4],['sack',0,4],['barrel',5,4],['chair',4,2]],npc:[1.5,1.7]},
 /* Fiskarens hus 8x5, inne 6x3, dörr lx3 */
 8:{f:[['bed',0,0],['shelf',1,0,2],['net',3,0,3],['barrel',5,1],['table',4,2,2],['chair',2,2]],npc:[3.5,1.4],chest:[0.5,2.5,5,'stad:hus8']}};
/* Klanhallen/Hemporten: 11x7 norr om monumentet, dörr söderut mot torget
   (gången x35-37 mellan husen är norra vägen till Auktionshuset).
   Inne 9x5, dörr lx4. */
const PRIV=[{kind:'ghall',rect:[24,19,11,7,'Klanhallen'],i:100,
  lay:{f:[['shelf',0,0,2],['fire',4,0,2],['rack',7,0,2],['chand',4,1],
          ['table',1,2,2],['chair',3,2],['chair',5,2],['table',6,2,2],
          ['rug',3,3,3],['barrel',0,4],['crate',8,4]]},
  st:[['ghp',8.5,1.5,'Klanledaren']]},
 {kind:'hem',rect:[38,19,11,7,'Hemporten'],i:101,lay:{f:[]},
  st:[['homeshop',0.5,1.5,'Snickaren'],['hbut',8.5,1.5,'Butiksdisken']]}];
/* hemmets köpta möbler (hero.home) i det riktiga husets 9x5-insida */
const HOME_LAY={bed:[0,0,1],shelf:[2,0,2],fire:[6,0,2],chand:[4,1,1],
 table:[3,2,2],display:[7,2,2],rug:[3,3,3],chest:[8,3,1]};
const NOCOLL=['rug','chand','chair','herbs','net','sack','mirror'];
const inRect=(h,x,y)=>x>=h.x0*T&&x<(h.x0+h.w)*T&&y>=h.y0*T&&y<(h.y0+h.h)*T;
const husAt=(Zn,x,y)=>Zn&&Zn.hus?Zn.hus.find(h=>inRect(h,x,y)):null;
const playerHouse=()=>typeof P!=='undefined'&&P&&typeof Z!=='undefined'&&Z?husAt(Z,P.x,P.y):null;
/* fasaden ska vara genomskinlig när spelaren är inne, eller skymd bakom
   huset (norr om det, inom fasadens bredd) — annars ser man varken sig
   själv eller interiören. */
function husFade(h){
 if(typeof P==='undefined'||!P)return 1;
 if(inRect(h,P.x,P.y))return .16;
 const base=(h.y0+h.h)*T;
 if(P.x>(h.x0-.4)*T&&P.x<(h.x0+h.w+.4)*T&&P.y<base&&P.y>(h.y0-4.5)*T)return .22;
 return 1}
function husAlpha(h,tm){if(tm!=null&&h._aT===tm)return h._a;h._aT=tm;
 const t=husFade(h);h._a=h._a==null?t:h._a+(t-h._a)*.22;if(Math.abs(t-h._a)<.01)h._a=t;return h._a}
const doorOpen=h=>typeof P!=='undefined'&&P?Math.max(0,1-Math.hypot(P.x-h.doorX,P.y-h.doorY)/95):0;

function buildHouse(Zn,rect,i,kind,lay,src){
 const [x0,y0,w,h,name]=rect,N=Zn.N,M=Zn.M;
 const doorTx=x0+Math.floor(w/2),doorTy=y0+h-1;
 const H={x0,y0,w,h,name,i,kind,doorTx,doorTy,doorX:(doorTx+.5)*T,doorY:(doorTy+.5)*T,_a:1};
 /* väggar runt om (M=2 som förut, så kollision/siktlinje/minikarta håller),
    golv inne, dörröppning i söder */
 for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)
  M[y*N+x]=(x===x0||y===y0||x===x0+w-1||y===y0+h-1)?2:0;
 M[doorTy*N+doorTx]=0;
 Zn.husTiles=Zn.husTiles||new Set();
 for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(M[y*N+x]===2)Zn.husTiles.add(y*N+x);
 /* inget främmande inne i huset: dekor/noder/facklor/fiske/odlingar som
    hamnat i fotavtrycket (t.ex. Lindbyns facklor, Kronstads baner) bort */
 const inside=o=>o.x>=x0*T&&o.x<(x0+w)*T&&o.y>=y0*T&&o.y<(y0+h)*T;
 for(const k of ['decor','nodes','torches','fish','plots'])if(Zn[k])Zn[k]=Zn[k].filter(o=>!inside(o));
 /* möbler på plats, med kollision som i interiören (Z.fb) */
 Zn.furn=Zn.furn||[];Zn.fb=Zn.fb||new Set();
 for(const [k,lx,ly,fw] of lay.f){const ww=fw||1;
  Zn.furn.push({k,x:x0+1+lx,y:y0+1+ly,w:ww});
  if(!NOCOLL.includes(k))for(let j=0;j<ww;j++)Zn.fb.add((y0+1+ly)*N+x0+1+lx+j)}
 /* station inne (smed/kock/alkemist i Lindbyn) */
 if(src&&src.st&&lay.st)Zn.st.push({k:src.st[0],x:(x0+1+lay.st[0])*T,y:(y0+1+lay.st[1])*T,n:src.st[1]});
 /* NPC inne med sina repliker; k='husbo' så Kronstads natt-sömn för
    utomhusfolk inte gör husets boende osynlig på natten */
 const addNpc=(nm,lines,pos,rad)=>{if(!pos)return;
  const n=mkNpc([nm,'folk','bask',x0+1+pos[0],y0+1+pos[1],rad]);
  n.k='husbo';n.lines=Array.isArray(lines)?lines:[lines];Zn.npcs.push(n)};
 if(src&&src.npc)addNpc(src.npc[0],src.npc[1],lay.npc,.8);
 if(src&&src.st&&lay.npcPos)addNpc(src.st[1],lay.npcLines||'...',lay.npcPos,.6); /* stationsägaren inne i sitt hus */
 if(src&&src.pat)src.pat.forEach((p,j)=>addNpc(p[0],p[1],lay.pat&&lay.pat[j],.6));
 /* loot på plats */
 if(lay.chest)Zn.chests.push({id:lay.chest[3],x:(x0+1+lay.chest[0])*T,y:(y0+1+lay.chest[1])*T,lv:lay.chest[2]});
 /* varm fackla på innerväggen så huset lever på natten */
 Zn.torches.push({x:(x0+1.5)*T,y:(y0+1)*T-6},{x:(x0+w-1.5)*T,y:(y0+1)*T-6});
 /* minikartan: golv inne, vägg runt om, dörröppning */
 if(Zn.mm){const c=Zn.mm.getContext('2d');
  c.fillStyle='#8a6a48';c.fillRect(x0+1,y0+1,w-2,h-2);
  c.fillStyle='#5a3424';c.fillRect(x0,y0,w,1);c.fillRect(x0,y0+h-1,w,1);
  c.fillRect(x0,y0,1,h);c.fillRect(x0+w-1,y0,1,h);
  c.fillStyle='#c9a26a';c.fillRect(doorTx,doorTy,1,1)}
 return H}
/* hemmets möbler följer hero.home: köp hos Snickaren syns direkt inne
   utan zonbyte. Bara den egna klientens möbler ritas (instansprincipen). */
function syncHome(Zn){
 if(!Zn||Zn.z!=='stad'||!Zn.hus)return;
 const h=Zn.hus.find(o=>o.kind==='hem');if(!h)return;
 const sig=(typeof hero!=='undefined'&&hero&&hero.home||[]).join(',');
 if(Zn._hemSig===sig)return;Zn._hemSig=sig;
 Zn.furn=(Zn.furn||[]).filter(f=>f._priv!=='hem');
 Zn.fb=Zn.fb||new Set();
 for(const t of Zn._hemFb||[])Zn.fb.delete(t);
 Zn._hemFb=[];
 for(const k of sig?sig.split(','):[]){
  const L=HOME_LAY[k];if(!L)continue;
  const [lx,ly,w]=L;
  Zn.furn.push({k,x:h.x0+1+lx,y:h.y0+1+ly,w,_priv:'hem'});
  if(!NOCOLL.includes(k))for(let j=0;j<w;j++){
   const t=(h.y0+1+ly)*Zn.N+h.x0+1+lx+j;Zn.fb.add(t);Zn._hemFb.push(t)}}}
function husBuild(Zn){
 if(!Zn||Zn.husDone)return Zn;
 if(Zn.z==='lindbyn'&&typeof LIND_HOUSES!=='undefined'){
  Zn.husDone=1;Zn.st=(Zn.st||[]).filter(s=>!['smith','alch','kock'].includes(s.k)); /* stationerna bor inne nu, ingen dubblett ute */
  Zn.hus=LIND_HOUSES.map((r,i)=>buildHouse(Zn,r,i,'lind',LAY_LIND[i],typeof LIND_IN!=='undefined'?LIND_IN[i]:null));
  Zn.doors=(Zn.doors||[]).filter(d=>!String(d.to).startsWith('lindhus:'));
 }else if(Zn.z==='stad'&&typeof HOUSES!=='undefined'){
  Zn.husDone=1;Zn.hus=Object.keys(LAY_STAD).map(k=>{const i=+k;
   return buildHouse(Zn,HOUSES[i],i,'stad',LAY_STAD[i],typeof HIN!=='undefined'?HIN[i]:null)});
  Zn.doors=(Zn.doors||[]).filter(d=>!String(d.to).startsWith('hus:'));
  /* del 2: Klanhallen + Hemporten som hus i världen. Portalstationerna
     ute på torget tas bort; stationerna bor inne i husen. */
  Zn.st=Zn.st.filter(s=>s.k!=='ghp'&&s.k!=='homep');
  for(const pv of PRIV){
   const h=buildHouse(Zn,pv.rect,pv.i,pv.kind,pv.lay,null);
   h.hudName=pv.kind==='hem'?'Ditt hem':pv.rect[4];
   for(const [k,lx,ly,n] of pv.st)
    Zn.st.push({k,x:(h.x0+1+lx)*T,y:(h.y0+1+ly)*T,n});
   Zn.labels.push({x:(h.x0+h.w/2)*T,y:h.y0*T-26,t:pv.rect[4]});
   Zn.hus.push(h)}
  /* folk vars hemmapunkt hamnat inne i de nya husen (Saga/Mira/Barden)
     flyttas ut framför dörren i stället för att bo i någons hall/hem */
  let rel=0;
  for(const n of Zn.npcs||[]){
   const h=Zn.hus.find(o=>(o.kind==='ghall'||o.kind==='hem')&&inRect(o,n.x,n.y));
   if(h){n.x=n.hx=n.tx=h.doorX-70+(rel++%3)*70;
         n.y=n.hy=n.ty=(h.y0+h.h+1.2)*T}}
  syncHome(Zn);
 }
 return Zn}
{const _pg=postGen;postGen=function(Zn){const r=_pg.apply(this,arguments);
 try{husBuild(r&&r.M?r:Zn)}catch(e){if(typeof repErr==='function')repErr('hus '+e.message,'hus')}return r}}

/* vägg-/takrutorna för husen ritas inte som tiles längre — fasaden (ent)
   och innerväggarna (golvfasen) tar över, annars täcker takrutorna
   interiören även när fasaden är genomskinlig */
{const _wt=wallTile;wallTile=function(sx,sy,tx,ty,tm){
 if(typeof Z!=='undefined'&&Z&&Z.husTiles&&Z.husTiles.has(ty*Z.N+tx))return;
 return _wt.apply(this,arguments)}}

/* interiören i golvfasen: trägolv, bakvägg (norr), sidoväggar, fönsterljus.
   Ritas under figurer/möbler; fasaden täcker allt utifrån när den är opak. */
function drawInterior(h,tm){
 const x0=h.x0*T,y0=h.y0*T,wd=h.w*T,ht=h.h*T,base=y0+ht;
 const ix=(h.x0+1)*T,iy=(h.y0+1)*T,iw=(h.w-2)*T,ih=(h.h-2)*T;
 const dead=h.kind==='lind'&&typeof LIND_STYLE!=='undefined'&&LIND_STYLE[h.i]&&LIND_STYLE[h.i].dead;
 const wall=h.kind==='lind'&&typeof LIND_STYLE!=='undefined'?LIND_STYLE[h.i].wall:h.kind==='ghall'?'#d8dce8':h.kind==='hem'?'#f0ddba':'#e8d3ac';
 g.save();
 /* bakvägg: puts + timmer, fönster med ljus, panel nertill */
 g.fillStyle=dead?'#8d877a':wall;g.fillRect(x0,y0-38,wd,T+44);
 g.fillStyle='rgba(107,74,46,.9)';g.fillRect(x0,y0-38,wd,7);g.fillRect(x0,iy-4,wd,6);
 for(let k=0;k<=4;k++)g.fillRect(x0+k*wd/4-3,y0-38,6,T+44);
 g.fillStyle='rgba(90,58,34,.85)';g.fillRect(ix,iy-16,iw,16);
 for(const fx of [ix+iw*.22,ix+iw*.78]){
  g.fillStyle='#fff6e0';g.fillRect(fx-17,y0-26,34,40);
  g.fillStyle=dead?'#3a4450':(typeof isNight==='function'&&isNight()?'#ffd98a':'#bfe0f2');
  g.fillRect(fx-14,y0-23,28,34);
  g.strokeStyle='#6b4a2e';g.lineWidth=2.5;g.strokeRect(fx-14,y0-23,28,34);
  g.beginPath();g.moveTo(fx,y0-23);g.lineTo(fx,y0+11);g.moveTo(fx-14,y0-6);g.lineTo(fx+14,y0-6);g.stroke()}
 /* trägolv med plankor + dörrtröskel */
 g.fillStyle=dead?'#6a5a48':'#8a6238';g.fillRect(ix,iy,iw,ih);
 g.fillStyle=dead?'#74644f':'#966c3e';
 for(let y=iy;y<iy+ih;y+=12)g.fillRect(ix,y,iw,6);
 g.strokeStyle='rgba(46,30,18,.55)';g.lineWidth=1.5;
 for(let y=iy;y<=iy+ih;y+=12){g.beginPath();g.moveTo(ix,y+.5);g.lineTo(ix+iw,y+.5);g.stroke()}
 for(let x=ix+((h.i*29)%37);x<ix+iw;x+=74){g.beginPath();g.moveTo(x,iy);g.lineTo(x,iy+ih);g.stroke()}
 g.fillStyle='#a87c4c';g.fillRect(h.doorTx*T,base-T,T,T);
 g.strokeStyle='rgba(46,30,18,.6)';g.strokeRect(h.doorTx*T+2,base-T+2,T-4,T-4);
 /* sidoväggar: skuggade remsor längs innerväggarna */
 const side=(x,dir)=>{const gr=g.createLinearGradient(x,0,x+dir*22,0);
  gr.addColorStop(0,'rgba(58,38,22,.85)');gr.addColorStop(1,'rgba(58,38,22,0)');
  g.fillStyle=gr;g.fillRect(dir>0?x:x-22,iy,22,ih)};
 side(ix,1);side(ix+iw,-1);
 /* varmt fönsterljus på golvet */
 if(!dead){g.globalCompositeOperation='lighter';
  for(const fx of [ix+iw*.22,ix+iw*.78]){
   const gr=g.createRadialGradient(fx,iy+ih*.45,8,fx,iy+ih*.45,iw*.42);
   gr.addColorStop(0,'rgba(255,220,150,.20)');gr.addColorStop(1,'rgba(255,220,150,0)');
   g.fillStyle=gr;g.beginPath();g.ellipse(fx,iy+ih*.45,iw*.42,ih*.4,-.3,0,7);g.fill()}
  g.globalCompositeOperation='source-over'}
 g.restore()}
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){const r=_fl.apply(this,arguments);
 try{if(typeof Z!=='undefined'&&Z&&Z.hus)for(const h of Z.hus)
  if(h.x0+h.w>=x0-2&&h.x0<=x1+2&&h.y0+h.h>=y0-2&&h.y0<=y1+2)drawInterior(h,tm)}catch(e){}
 return r}}

/* Lindbyns fasad (lindHouse) med genomskinlighet inne/skymd */
if(typeof lindHouse==='function'){const _lh=lindHouse;lindHouse=function(i,tm){
 const h=typeof Z!=='undefined'&&Z&&Z.hus?Z.hus.find(o=>o.kind==='lind'&&o.i===i):null;
 if(!h)return _lh.apply(this,arguments);
 g.save();g.globalAlpha*=husAlpha(h,tm);
 try{return _lh.apply(this,arguments)}finally{g.restore()}}}
/* öppen dörr ovanpå Lind-fasaden när man är nära (fasadens dörr är stängd) */
function drawLindDoor(h,tm){
 const open=doorOpen(h);if(open<=.02)return;
 const H0=LIND_HOUSES[h.i],x=H0[0]*T-8,wd=H0[2]*T+16,cx=x+wd/2,base=(H0[1]+H0[3])*T+8;
 const dx=h.doorX-24,dw=48,dh=86,dy=base-dh;
 g.save();g.globalAlpha=Math.max(husAlpha(h,tm),.35+.6*open);
 g.fillStyle='#160d06';g.beginPath();g.moveTo(dx,base);g.lineTo(dx,dy+18);
 g.quadraticCurveTo(h.doorX,dy-8,dx+dw,dy+18);g.lineTo(dx+dw,base);g.closePath();g.fill();
 g.fillStyle='rgba(255,214,140,.5)';g.fillRect(dx+4,base-5,dw-8,4);
 /* dörrbladet svänger inåt/utåt mot gångjärnet */
 const sw=open*.92,leafW=dw*Math.cos(sw),lift=Math.sin(sw)*16;
 g.fillStyle=LIND_STYLE[h.i].door;g.beginPath();
 g.moveTo(dx,base);g.lineTo(dx,dy+16);
 g.quadraticCurveTo(dx+leafW*.5,dy-4-lift*.4,dx+leafW,dy+16-lift);
 g.lineTo(dx+leafW,base-lift*.35);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.stroke();
 g.fillStyle='#ffd34d';g.beginPath();g.arc(dx+leafW-7,base-42-lift*.5,3.6,0,7);g.fill();
 g.restore()}
/* Kronstads fasad: puts, timmer, blågrått tak, fönster, dörr som öppnas */
const STAD_STYLE={5:{wall:'#f2e2c4',roof:'#52769c',door:'#6a4426',acc:'#c96f4a'},
 6:{wall:'#e9dcc8',roof:'#7a4a6a',door:'#5a3a5a',acc:'#a45cff'},
 8:{wall:'#dfe4da',roof:'#3f6a7a',door:'#3a4a5a',acc:'#3a9ab0'},
 100:{wall:'#e4e0d2',roof:'#2d4aa8',door:'#243a6a',acc:'#d9a441'},
 101:{wall:'#f2e2c4',roof:'#a85a2a',door:'#7a4420',acc:'#c97a3a'}};
function drawStadFacade(h,tm){
 const S=STAD_STYLE[h.i]||STAD_STYLE[5];
 const x=h.x0*T-8,wd=h.w*T+16,base=(h.y0+h.h)*T+6,cx=x+wd/2;
 const wallTop=h.y0*T+6,roofTop=h.y0*T-104;
 g.save();g.globalAlpha*=husAlpha(h,tm);
 g.fillStyle='rgba(40,26,14,.30)';g.beginPath();
 g.moveTo(x+10,base);g.lineTo(x+wd-6,base);g.lineTo(x+wd-70,base+30);g.lineTo(x-58,base+30);g.closePath();g.fill();
 const wg=g.createLinearGradient(x,wallTop,x+wd,base);
 wg.addColorStop(0,S.wall);wg.addColorStop(1,'#e8d0a4');
 g.fillStyle=wg;g.fillRect(x,wallTop,wd,base-wallTop);
 g.fillStyle='rgba(96,64,40,.9)';
 g.fillRect(x,wallTop,wd,7);g.fillRect(x,base-8,wd,8);g.fillRect(x,(wallTop+base)/2-3,wd,6);
 for(let k=0;k<=4;k++)g.fillRect(x+k*wd/4-3,wallTop,6,base-wallTop);
 /* gavel + tak */
 g.fillStyle=S.wall;g.beginPath();g.moveTo(x+24,wallTop);g.lineTo(cx,roofTop+44);g.lineTo(x+wd-24,wallTop);g.closePath();g.fill();
 g.strokeStyle='rgba(96,64,40,.7)';g.lineWidth=4;g.beginPath();
 g.moveTo(cx,roofTop+44);g.lineTo(cx,wallTop);g.stroke();
 const rg=g.createLinearGradient(x,roofTop,x+wd,wallTop);
 rg.addColorStop(0,S.roof);rg.addColorStop(1,'#8fb0cc');
 g.fillStyle=rg;g.beginPath();
 g.moveTo(x-20,wallTop+4);g.lineTo(cx,roofTop);g.lineTo(x+wd+20,wallTop+4);
 g.lineTo(x+wd-8,wallTop+24);g.lineTo(cx,roofTop+30);g.lineTo(x+8,wallTop+24);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=2;
 for(let r=1;r<=3;r++){const yy=roofTop+30+r*18,half=(wd/2+14)*(yy-roofTop)/(wallTop+4-roofTop);
  g.beginPath();g.moveTo(cx-half,yy);g.lineTo(cx+half,yy);g.stroke()}
 g.fillStyle='#d9a441';g.fillRect(cx-4,roofTop-3,8,10);
 /* skorsten med rök */
 const chx=x+wd*.72,chy=roofTop+48;
 g.fillStyle='#8a6a58';g.fillRect(chx,chy-40,24,52);
 g.fillStyle='#6e5040';g.fillRect(chx-3,chy-46,30,8);
 for(let k=0;k<4;k++){const p=((tm*.13+k/4)%1);
  g.fillStyle='rgba(240,240,245,'+(.42*(1-p))+')';g.beginPath();
  g.arc(chx+12+Math.sin(tm+k*2)*5-p*26,chy-52-p*62,6+p*14,0,7);g.fill()}
 /* fönster */
 const win=(wx,wy)=>{g.fillStyle='rgba(255,200,110,.32)';g.beginPath();g.ellipse(wx+17,wy+21,34,30,0,0,7);g.fill();
  g.fillStyle='#fff6e0';g.fillRect(wx-3,wy-3,40,48);
  g.fillStyle=(typeof isNight==='function'&&isNight())?'#ffd98a':'#ffc86a';g.fillRect(wx,wy,34,42);
  g.strokeStyle='#5a4030';g.lineWidth=2.5;g.strokeRect(wx,wy,34,42);
  g.beginPath();g.moveTo(wx+17,wy);g.lineTo(wx+17,wy+42);g.moveTo(wx,wy+21);g.lineTo(wx+34,wy+21);g.stroke();
  g.fillStyle='#7a5230';g.fillRect(wx-4,wy+45,42,7);
  const cols=['#e86a8a','#f2d04a','#ffffff'];
  for(let k=0;k<4;k++){g.fillStyle='#4a7a3a';g.beginPath();g.arc(wx+5+k*8,wy+45,4.6,0,7);g.fill();
   g.fillStyle=cols[k%3];g.beginPath();g.arc(wx+5+k*8,wy+42,2.4,0,7);g.fill()}};
 win(x+wd*.13,wallTop+30);win(x+wd*.87-34,wallTop+30);
 if(h.h>=7){win(x+wd*.13,base-128);win(x+wd*.87-34,base-128)}
 /* dörr med öppning när man är nära */
 const dx=h.doorX-24,dw=48,dh=88,dy=base-dh,open=doorOpen(h);
 g.fillStyle='#fff6e0';g.beginPath();g.moveTo(dx-5,base);g.lineTo(dx-5,dy+18);
 g.quadraticCurveTo(h.doorX,dy-14,dx+dw+5,dy+18);g.lineTo(dx+dw+5,base);g.closePath();g.fill();
 g.fillStyle='#160d06';g.beginPath();g.moveTo(dx,base);g.lineTo(dx,dy+18);
 g.quadraticCurveTo(h.doorX,dy-8,dx+dw,dy+18);g.lineTo(dx+dw,base);g.closePath();g.fill();
 if(open>.02){g.fillStyle='rgba(255,214,140,.55)';g.fillRect(dx+4,base-5,dw-8,4)}
 const sw=open*.92,leafW=dw*Math.cos(sw),lift=Math.sin(sw)*16;
 g.fillStyle=S.door;g.beginPath();
 g.moveTo(dx,base);g.lineTo(dx,dy+16);
 g.quadraticCurveTo(dx+leafW*.5,dy-4-lift*.4,dx+leafW,dy+16-lift);
 g.lineTo(dx+leafW,base-lift*.35);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.stroke();
 for(let k=1;k<4;k++){g.beginPath();g.moveTo(dx+k*leafW/4,dy+14-lift*k/4);g.lineTo(dx+k*leafW/4,base-lift*k/8);g.stroke()}
 g.fillStyle='#ffd34d';g.beginPath();g.arc(dx+leafW-7,base-42-lift*.5,3.6,0,7);g.fill();
 /* lykta bredvid dörren + buskar */
 const lx=dx+dw+20,ly=dy+24;
 g.fillStyle='rgba(255,190,90,.4)';g.beginPath();g.arc(lx,ly,24+Math.sin(tm*5+h.i)*3,0,7);g.fill();
 g.fillStyle='#3a2a1e';g.fillRect(lx-6,ly-10,12,18);g.fillStyle='#ffd98a';g.fillRect(lx-4,ly-7,8,12);
 for(let k=0;k<6;k++){const bx=x+16+k*(wd-32)/5;if(Math.abs(bx-h.doorX)<42)continue;
  g.fillStyle=k%2?'#4a7a3a':'#557f3e';g.beginPath();g.arc(bx,base-4,14,0,7);g.arc(bx+10,base-1,10,0,7);g.fill()}
 /* del 2: klanhallens baner i klanens färg / hemmets markis över dörren */
 if(h.kind==='ghall'){
  const gc=typeof hero!=='undefined'&&hero&&hero.guild?
   ['#b3122a','#2d4aa8','#3f8f4f','#d9a441','#7a3ab0'][hash(hero.guild.id)%5]:'#2d4aa8';
  for(const bx of [x+wd*.16,x+wd*.84]){
   g.fillStyle=gc;g.beginPath();g.moveTo(bx-13,wallTop+16);g.lineTo(bx+13,wallTop+16);
   g.lineTo(bx+13,wallTop+74);g.lineTo(bx,wallTop+62);g.lineTo(bx-13,wallTop+74);
   g.closePath();g.fill();g.strokeStyle='#d9a441';g.lineWidth=2;g.stroke();
   g.fillStyle='#d9a441';g.beginPath();g.moveTo(bx,wallTop+28);
   g.lineTo(bx+6,wallTop+40);g.lineTo(bx,wallTop+52);g.lineTo(bx-6,wallTop+40);
   g.closePath();g.fill()}}
 if(h.kind==='hem'){
  g.fillStyle='#c97a3a';g.beginPath();
  g.moveTo(dx-14,dy+6);g.lineTo(dx+dw+14,dy+6);g.lineTo(dx+dw+4,dy+24);
  g.lineTo(dx-4,dy+24);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.stroke();
  g.fillStyle='#f3ead8';for(let k=0;k<5;k++)g.fillRect(dx-8+k*15,dy+8,7,13)}
 g.restore()}
/* del 2: hallens baner/altare/källa och hemmets troféer inne i husen.
   Ritas bara när man själv är inne — utifrån (även genom genomskinlig
   fasad bakifrån) ska ingen se en annan klans hall eller någons hem. */
function drawPrivDecor(h,tm){
 const up=typeof gData!=='undefined'&&gData&&gData.up||{};
 if(h.kind==='ghall'){
  const gc=typeof hero!=='undefined'&&hero&&hero.guild?
   ['#b3122a','#2d4aa8','#3f8f4f','#d9a441','#7a3ab0'][hash(hero.guild.id)%5]:'#5a4a3e';
  for(const lx of [1.5,3.5,6.5,8.5]){
   const bx=(h.x0+lx)*T,by=(h.y0+1)*T-34;
   g.fillStyle=gc;g.beginPath();g.moveTo(bx-12,by);g.lineTo(bx+12,by);
   g.lineTo(bx+12,by+50);g.lineTo(bx,by+40);g.lineTo(bx-12,by+50);
   g.closePath();g.fill();g.strokeStyle='#d9a441';g.lineWidth=2;g.stroke();
   if(up.ban){g.fillStyle='#d9a441';g.beginPath();g.moveTo(bx,by+10);
    g.lineTo(bx+6,by+20);g.lineTo(bx,by+30);g.lineTo(bx-6,by+20);
    g.closePath();g.fill()}}
  if(typeof hero!=='undefined'&&hero&&hero.guild)
   tag((h.x0+h.w/2)*T,(h.y0+1)*T-44,'<'+hero.guild.n+'>','#f3d9a0',null,
       '800 18px Cinzel,serif');
  if(up.alt){const x=(h.x0+1.5)*T,y=(h.y0+4.2)*T;
   g.fillStyle='#5a5a66';g.fillRect(x-16,y-10,32,18);
   g.fillStyle='#ffd34d';g.globalCompositeOperation='lighter';
   g.globalAlpha=.5+Math.sin(tm*3)*.2;
   g.drawImage(spr('#ffd34d'),x-30,y-50,60,60);
   g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  if(up.kalla){const x=(h.x0+5.5)*T,y=(h.y0+4.4)*T;
   g.fillStyle='#6a6a76';g.beginPath();g.ellipse(x,y,34,14,0,0,7);g.fill();
   g.fillStyle='#3a8ac8';g.beginPath();g.ellipse(x,y-2,28,10,0,0,7);g.fill();
   g.globalCompositeOperation='lighter';g.globalAlpha=.4;
   g.drawImage(spr('#7fd0ff'),x-40,y-40,80,60);
   g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 }else if(h.kind==='hem'&&typeof TROPH!=='undefined'){
  let i=0;
  for(const t of TROPH){
   if(!(typeof hero!=='undefined'&&hero&&t[2](hero)))continue;
   const x=(h.x0+1.8+i*1.35)*T,y=(h.y0+1)*T-6;i++;
   g.fillStyle='#4a3a2e';g.fillRect(x-12,y-6,24,10);
   g.globalCompositeOperation='lighter';g.globalAlpha=.4;
   g.drawImage(spr(t[3]),x-22,y-44,44,44);
   g.globalAlpha=1;g.globalCompositeOperation='source-over';
   g.fillStyle=t[3];g.beginPath();g.moveTo(x-7,y-6);
   g.lineTo(x,y-26);g.lineTo(x+7,y-6);g.closePath();g.fill()}}}
{const _ve=v6Ents;v6Ents=function(ents,vis,tm){const r=_ve.apply(this,arguments);
 try{if(typeof Z!=='undefined'&&Z&&Z.hus)for(const h of Z.hus){
  const base=(h.y0+h.h)*T+8;
  if(!vis({x:(h.x0+h.w/2)*T,y:base},620))continue;
  if(h.kind==='stad'||h.kind==='ghall'||h.kind==='hem')
   ents.push({y:base,d:()=>drawStadFacade(h,tm)});
  else ents.push({y:base+1,d:()=>drawLindDoor(h,tm)});
  if((h.kind==='ghall'||h.kind==='hem')&&playerHouse()===h)
   ents.push({y:(h.y0+1)*T-1,d:()=>drawPrivDecor(h,tm)});
 }}catch(e){}
 return r}}

/* del 2: bara de egna syns inne. En peer inne i klanhallen syns bara för
   egna klanmedlemmar; en peer inne i Hemporten syns för ingen annan
   (var och en är i sitt eget hem). Samma spärr som osynlighet, så figur,
   namnplatta, pratbubbla, husdjur, minikarta, klick och målsökning
   döljs med en enda regel. Flygande över taket räknas inte som inne. */
function privHidden(q){
 try{
  if(!q||typeof Z==='undefined'||!Z||Z.z!=='stad'||!Z.hus||q.z!=='stad')
   return false;
  if(q.lk&&q.lk.mo&&typeof MOUNTS!=='undefined'&&MOUNTS[q.lk.mo]&&
     MOUNTS[q.lk.mo].fly)return false;
  const h=husAt(Z,q.x,q.y);
  if(!h||(h.kind!=='ghall'&&h.kind!=='hem'))return false;
  if(h.kind==='hem')return true;
  if(typeof hero==='undefined'||!hero||!hero.guild)return true;
  return q.gid?q.gid!==hero.guild.id:q.gn!==hero.guild.n;
 }catch(e){return false}}
if(typeof stealthHiddenPeer==='function'){
 const _shp=stealthHiddenPeer;
 stealthHiddenPeer=function(q){return privHidden(q)||_shp.apply(this,arguments)}}

/* namnplattor/pratbubblor inne i ett hus ska inte synas genom opak fasad
   (de ritas efter ents). Husets egen namnskylt (Cinzel) lämnas. */
function husHidden(x,y){
 if(typeof Z==='undefined'||!Z||!Z.hus)return false;
 const h=husAt(Z,x,y);if(!h)return false;
 const mine=playerHouse();if(mine===h)return false;
 return husFade(h)>.5}
{const _tag=tag;tag=function(x,y,name,col,hp,font){
 if((!font||/1[12]px/.test(font))&&husHidden(x,y+92))return;
 return _tag.apply(this,arguments)}}
{const _bub=bubble;bubble=function(x,y,s,imgU){
 if(husHidden(x,y+112))return;
 return _bub.apply(this,arguments)}}

/* sparad plats / resa till gammal interiörzon -> husets dörr i världen */
{const _tr=travel;travel=function(to,o){
 /* del 2: gamla rummen ghall/hem: nås inte längre — resa dit (panel-
    knappar, möbelköp) flyttas till huset i Kronstad. Är man redan inne
    (Snickarens köp) står man kvar och möbeln syns via syncHome. */
 if(to==='ghall'||(typeof to==='string'&&to.startsWith('hem:'))){
  const pv=PRIV[to==='ghall'?0:1],r=pv.rect;
  const doorX=(r[0]+Math.floor(r[2]/2)+.5)*T;
  const mine=typeof Z!=='undefined'&&Z&&Z.z==='stad'?playerHouse():null;
  if(mine&&mine.kind===pv.kind)return;
  if(to==='ghall'&&!(typeof hero!=='undefined'&&hero&&hero.guild)){
   if(typeof msg==='function')
    msg('Klanhallen är bara för klanmedlemmar — grunda din klan här.');
   const rr=_tr.call(this,'stad',{x:doorX,y:(r[1]+r[3]+.7)*T});
   try{socTab='guild';openPnl('soc')}catch(e){}
   return rr}
  return _tr.call(this,'stad',{x:doorX,y:(r[1]+r[3]-1.5)*T})}
 if(typeof to==='string'&&(to.startsWith('hus:')||to.startsWith('lindhus:'))){
  const lind=to.startsWith('lindhus:'),i=+to.slice(lind?8:4);
  const rect=lind?(typeof LIND_HOUSES!=='undefined'?LIND_HOUSES[i]:null)
                 :(typeof HOUSES!=='undefined'?HOUSES[i]:null);
  if(rect){const doorTx=rect[0]+Math.floor(rect[2]/2);
   return _tr.call(this,lind?'lindbyn':'stad',
    {x:(doorTx+.5)*T,y:(rect[1]+rect[3]-1.5)*T})}}
 return _tr.apply(this,arguments)}}

/* husnamn i HUD + meddelande när man går in */
{const _hud=hud;hud=function(force){const r=_hud.apply(this,arguments);
 try{const h=playerHouse(),e=document.querySelector('#zone');
  const hn=h&&(h.hudName||h.name);if(h&&e&&e.textContent!==hn){e.textContent=hn;e._hv=hn}}catch(err){}
 return r}}
let husCur=null;
let privMsgT=0;
{const _up=update;update=function(dt,now){const r=_up.apply(this,arguments);
 try{
  if(typeof Z!=='undefined'&&Z&&Z.z==='stad'&&Z.hus){
   syncHome(Z);
   /* folk vandrar inte in i hallen/hemmet */
   for(const n of Z.npcs||[]){
    const nh=Z.hus.find(o=>(o.kind==='ghall'||o.kind==='hem')&&
                         inRect(o,n.x,n.y));
    if(nh){n.x=n.tx=nh.doorX;n.y=n.ty=(nh.y0+nh.h+1.2)*T;n.wait=2}}
   /* klanhallen kräver klan: utan klan stoppas man vid dörren
      (flygande över taket är inte inne) */
   const ph=playerHouse();
   if(ph&&ph.kind==='ghall'&&!(typeof hero!=='undefined'&&hero&&hero.guild)&&
      !(typeof flying==='function'&&flying())){
    P.x=ph.doorX;P.y=(ph.y0+ph.h+.7)*T;
    if(now-privMsgT>8000){privMsgT=now;
     if(typeof msg==='function')
      msg('Klanhallen är bara för klanmedlemmar — grunda din klan här.');
     try{if(typeof pnlK==='undefined'||!pnlK){socTab='guild';openPnl('soc')}}catch(e){}}}
   /* helande källan läker inne i klanhallen som i gamla rummet */
   else if(ph&&ph.kind==='ghall'&&typeof gData!=='undefined'&&gData&&
           gData.up&&gData.up.kalla&&P.dead<=0&&
           !(typeof flying==='function'&&flying())){
    P.hp=Math.min(S.mhp,P.hp+S.mhp*.08*dt);
    P.mp=Math.min(S.mmp,P.mp+S.mmp*.08*dt)}}
  const h=playerHouse();
  if(h!==husCur){if(h&&husCur!==undefined&&typeof hero!=='undefined'&&hero&&typeof msg==='function')msg('🏠 '+h.name);husCur=h}
 }catch(e){}
 return r}}
/* Klanledarens panel inne i hallen ska inte erbjuda "Gå in" igen */
if(typeof PANELS!=='undefined'&&PANELS.ghp){
 const _ghp=PANELS.ghp;
 PANELS.ghp=function(T2){const r=_ghp.apply(this,arguments);
  try{const h=playerHouse();
   if(h&&h.kind==='ghall'&&typeof pnlB!=='undefined')
    for(const b of pnlB.querySelectorAll('button'))
     if(b.textContent.includes('Gå in i klanhallen'))
      b.closest('.row')?.remove()||b.remove()}catch(e){}
  return r}}
window.__hus={build:husBuild,at:husAt,player:playerHouse,alpha:husAlpha,
 priv:PRIV,privHidden,syncHome};
})();
