/* Mörkervalv · 1-grund */
const $=s=>document.querySelector(s);
const el=(t,props,...kids)=>{const e=document.createElement(t);if(props)for(const k in props){if(k==='on')e.onclick=props.on;else if(k==='style')e.style.cssText=props.style;else e[k]=props[k]}for(const c of kids)if(c!=null)e.append(c);return e};
/* iOS förstoringsglas/zoom (Robin 2026-12-23): långtryck med tummen ska
   aldrig öppna förstoringsglas, textmarkering, callout-meny eller
   pinch-/dubbeltryckszoom i spelet. CSS:en (index/test) stänger av
   user-select/touch-callout överallt utom i textfält; här stoppas
   gesturestart (iOS pinch-zoom), selectstart och contextmenu utanför
   textfält. Knappar och panel-scroll rörs inte (ingen preventDefault
   på touch/pointer). */
{const _txt=e=>e.target&&e.target.closest&&e.target.closest('input,textarea,[contenteditable]');
 addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
 addEventListener('gesturechange',e=>e.preventDefault(),{passive:false});
 addEventListener('selectstart',e=>{if(!_txt(e))e.preventDefault()});
 addEventListener('contextmenu',e=>{if(!_txt(e))e.preventDefault()});}
const cv=$('#cv');let g=cv.getContext('2d',{alpha:false,desynchronized:true});/* 4 billigare canvas: ogenomskinlig + desync där stöds, bg fylls varje frame */
const fog=document.createElement('canvas'),fg=fog.getContext('2d');
const FS=4;let W=0,H=0,DPR=1;
function resize(){DPR=Math.min(typeof gfxDPR==='function'?gfxDPR():(typeof SETG!=='undefined'&&SETG.lowfx?1.25:2),window.devicePixelRatio||1);ZOOM=Math.max(.62,Math.min(1.25,Math.min(innerHeight/430,innerWidth/880)))*((()=>{try{return GM.on}catch(e){return false}})()?GM.z:Z&&Z.inside?.8:1)*((typeof PHOTO!=="undefined"&&PHOTO)?1.35:1);W=innerWidth/ZOOM;H=innerHeight/ZOOM;cv.width=Math.round(innerWidth*DPR);cv.height=Math.round(innerHeight*DPR);g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);fog.width=Math.ceil(W/FS);fog.height=Math.ceil(H/FS)}
addEventListener('resize',()=>resize());
const num=(v,d=0)=>Number.isFinite(+v)?+v:d;
const clean=s=>String(s||'').replace(/[\u0000-\u001f\u007f-\u009f­​-‏‪-‮⁠-⁯﻿]/g,'').trim();

/* =================== world: zones (same seeds for everyone) =================== */
const T=48;
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const PAL={
 stad:{f:['#3d342d','#3a312b','#3f362e','#38302a'],w:['#5a4a3e','#55463b','#5e4e41','#584839'],top:'#6e5c4c',face:'#2a201b',fog:.38},
 aska:{f:['#231c1a','#251d1a','#221b19','#261e1b'],w:['#43372f','#3f342d','#463a31','#41352e'],top:'#57483d',face:'#1d1614',fog:.93},
 frost:{f:['#1d2830','#1f2b34','#1b252d','#213039'],w:['#5d7385','#587082','#62798b','#5a7183'],top:'#b9d3e6',face:'#2a3844',fog:.88},
 helv:{f:['#26110f','#2a1310','#24100e','#2c1411'],w:['#3a1a14','#371812','#3e1c16','#3a1913'],top:'#5a2a1e',face:'#1a0907',fog:.9},
 trask:{f:['#1e2418','#202a1a','#1c2216','#222c1c'],w:['#2e3a24','#2a3522','#33402a','#2c3824'],top:'#4a5a34',face:'#141a10',fog:.55,wat:'#1f3a34'},
 oken:{f:['#a8875a','#b08f60','#a38256','#b59563'],w:['#8a6a44','#85663f','#92714a','#8c6c45'],top:'#c9a678',face:'#5a4228',fog:.3},
 sjunken:{f:['#16303a','#18343f','#142c36','#1a3742'],w:['#2a5560','#27505a','#2e5a66','#29535e'],top:'#5aa6a6',face:'#10262e',fog:.85,wat:'#1a4a5a'},
 himmel:{f:['#cfc6e8','#d6cdef','#c8bfe2','#ddd5f3'],w:['#8a7fb0','#857aab','#9086b8','#877db0'],top:'#ffffff',face:'#5a4f80',fog:.15,sky:1},
 vulkan:{f:['#2a1210','#2c1311','#281110','#2e1512'],w:['#4a2018','#451d16','#4e231a','#481f17'],top:'#6a2a1a',face:'#1a0806',fog:.82,wat:'#c8400e'},
 egypt:{f:['#c9a35e','#d2ab66','#c29a54','#d8b26e'],w:['#a87f42','#9f7740','#b0884a','#a37a3e'],top:'#e8c87e',face:'#6a4c22',fog:.22,wat:'#2a7a8a'},
 borg:{f:['#2a3440','#2c3644','#28323e','#2e3846'],w:['#5a6a7a','#566676','#5e6e7e','#586878'],top:'#9fb8cc',face:'#1a2430',fog:.6,wat:'#7fc8f0'},
 dung:{f:['#1a1614','#1c1816','#181412','#1e1a17'],w:['#3a302a','#362d27','#3e342d','#382f29'],top:'#4e4238',face:'#120e0c',fog:.95},
 bg:{f:['#2f3a22','#33402a','#2b361f','#36432c'],w:['#4a4038','#463c34','#4e443b','#483e36'],top:'#6a5c50',face:'#221c18',fog:.3},
 raid:{f:['#1a0f14','#1c1016','#180d12','#1e1118'],w:['#2e1c26','#2b1a24','#311e29','#2d1b25'],top:'#4a2c3c',face:'#140a10',fog:.78}};
const ZN={stad:'Kronstad',aska:'Glödängarna',frost:'Rimdalen',helv:'Brandgapet',trask:'Dimmyren',oken:'Sandhavet',sjunken:'Djupvikens ruiner',himmel:'Molntopparna',dung1:'Valvets djup · våning 1',dung2:'Valvets djup · våning 2',dung3:'Valvets djup · våning 3',dung4:'Valvets djup · våning 4',dung5:'Valvets djup · våning 5',vulkan:'Eldfjället',borg:'Isborgen',egypt:'Nilriket',bg:'Slagfältet',raid:'Ärkedemonens sal'};
const WILD=['aska','frost','helv','trask','oken','sjunken','himmel','vulkan','borg','egypt'];
const ZLV={aska:[1,8],frost:[8,16],helv:[16,28],trask:[28,36],oken:[36,44],sjunken:[44,52],himmel:[52,60],vulkan:[55,60],borg:[58,60],egypt:[55,60]};
const ZMOB={aska:[0,1,2],frost:[2,4,0],helv:[3,5,1],trask:[6,1,2],oken:[7,5,0],sjunken:[8,2,6],himmel:[9,3,4],dung1:[0,1,2],dung2:[1,2,5],dung3:[3,0,5],dung4:[5,3,8],dung5:[3,5,9],vulkan:[5,3,7],borg:[4,2,8],egypt:[10,11,12]};
const ZTIER={aska:0,frost:1,helv:2,trask:2,oken:2,sjunken:2,himmel:2,vulkan:2,borg:2,egypt:2};
const NXT={aska:'frost',frost:'helv',helv:'trask',trask:'oken',oken:'sjunken',sjunken:'himmel',himmel:'vulkan',vulkan:'borg'};
const NXD={aska:[1,0],frost:[0,1],helv:[-1,0],trask:[0,-1],oken:[1,0],sjunken:[0,1],himmel:[-1,0],vulkan:[0,-1]};
const ZREP={aska:'aska',helv:'aska',trask:'aska',frost:'jagare',oken:'jagare',sjunken:'djup',himmel:'djup',dung1:'djup',dung2:'djup',dung3:'djup',dung4:'djup',dung5:'djup',vulkan:'aska',borg:'jagare',egypt:'djup'};
const PCOL={stad:'#e8c46a',aska:'#ff9a4a',frost:'#8fd0ff',helv:'#ff4a3a',trask:'#7ad06a',oken:'#ffcf6a',sjunken:'#4fd0d0',himmel:'#ffffff',dung1:'#c8a070',dung2:'#c8a070',dung3:'#c8a070',dung4:'#c8a070',dung5:'#c8a070',vulkan:'#ff5a1e',borg:'#bfe8ff',egypt:'#ffd34d',bg:'#ff6a6a',raid:'#c45cff'};
const isDung=z=>!!z&&z.startsWith('dung');
const palOf=z=>PAL[z]||PAL[isDung(z)?'dung':'aska'];
const ORE=['jarn','silver','mork'],HERB=['lakeort','frostblomma','eldrot'];
const MATN={jarn:'Järnmalm',silver:'Silvermalm',mork:'Mörkmalm',lakeort:'Läkeört',frostblomma:'Frostblomma',eldrot:'Eldrot',gadda:'Gädda',al:'Träskål',djupfisk:'Djuphavsfisk',lader:'Läder',rubin:'Rubin',safir:'Safir',smaragd:'Smaragd',topas:'Topas',stoft:'Magiskt stoft',kristall:'Magisk kristall',orb:'Legendarisk orb'};
const GEMS={rubin:{n:'Rubin',k:'dmg',v:8,c:'#ff3b5a'},safir:{n:'Safir',k:'mp',v:25,c:'#3a7aff'},smaragd:{n:'Smaragd',k:'hp',v:35,c:'#3fd07a'},topas:{n:'Topas',k:'def',v:10,c:'#ffcf3a'}};
const NEEDP=[1,25,60];
const RARES={aska:['Gamle Benbrytaren','Askvargen Grå'],frost:['Isklo','Frostjätten Hrimm'],helv:['Glödögat','Kedjemästaren'],trask:['Sumpmodern','Den ruttne'],oken:['Sandkungen','Gadd-Ragna'],sjunken:['Tångprästen','Den drunknade kaptenen'],himmel:['Stormfursten','Molnormen'],vulkan:['Magmaherren','Askdraken Vyr'],borg:['Isdrottningen','Den frusne kungen'],egypt:['Farao Amun-Ra','Sfinxens väktare']};
const DECOR={stad:'barr',aska:'dodtrad',frost:'gran',helv:'sten',trask:'pil',oken:'kaktus',sjunken:'korall',himmel:'kristall',vulkan:'sten',borg:'gran',egypt:'palm',bg:'barr'};
const month=new Date().getMonth(),JUL=month===11,HALLOWEEN=month===9;
const ZN_N=210,ZS=ZN_N/150,ZA=ZS*ZS,ZLD=68*ZS;
/* v222 · Färjan: två båtar på fasta rutter längs kartans lila linjer.
   Deterministiska — positionen är en ren funktion av väggklockan, samma för
   alla klienter (ingen server-state). pts = rutt i rutor (T=48 px/ruta);
   v237 · varje ben är kant↔centrum: benet in till centrum har dw=0, benet
   ut från centrum har dw=8 — båten stannar bara vid varje zons centrum
   (de gröna cirklarna på kartan) och vid Dammen i Kronstad. */
const BOAT_EPOCH=Date.UTC(2026,11,9),BOAT_SPEED=220;
/* v660 · Nilen genom Egypten (Robin): EN flod norr→söder som båten går i.
   Södra delen (bryggan vid arenans sydport → södra kanten x=315 mot
   Isborgen) är båtrutten; norra delen är samma flod vidare genom zonen.
   Båten vänder vid bryggan — enda hållplatsen i Egypten, nära mitten. */
const EGYPT_RIVER=[[150,0],[162,60],[148,125],[165,180],[162,208],[175,238],[200,255],[224,254],[262,286],[300,330],[315,375],[315,419]];
const EGYPT_BOAT=EGYPT_RIVER.slice(7).reverse(); /* in: södra kanten [315,419] → bryggan [224,254] */
const BOAT_LEGS=[
  {z:'stad',pts:[[51,64],[51,69],[36,69],[36,71]],dw:8},
  {z:'aska',pts:[[105,1],[105,105]],dw:0},
  {z:'aska',pts:[[105,105],[0,105]],dw:8},
  {z:'frost',pts:[[209,105],[105,105]],dw:0},
  {z:'frost',pts:[[105,105],[105,0]],dw:8},
  {z:'vulkan',pts:[[105,209],[105,105]],dw:0},
  {z:'vulkan',pts:[[105,105],[0,105]],dw:8},
  {z:'borg',pts:[[209,105],[105,105]],dw:0},
  {z:'borg',pts:[[105,105],[105,0]],dw:8},
  {z:'egypt',pts:EGYPT_BOAT,dw:0},
  {z:'egypt',pts:[...EGYPT_BOAT].reverse(),dw:8},
  {z:'borg',pts:[[105,0],[105,105]],dw:0},
  {z:'borg',pts:[[105,105],[209,105]],dw:0},
  {z:'vulkan',pts:[[0,105],[105,105]],dw:0},
  {z:'vulkan',pts:[[105,105],[105,0]],dw:0},
  {z:'himmel',pts:[[105,209],[105,105]],dw:0},
  {z:'himmel',pts:[[105,105],[209,105]],dw:8},
  {z:'sjunken',pts:[[0,105],[105,105]],dw:0},
  {z:'sjunken',pts:[[105,105],[209,105]],dw:8},
  {z:'oken',pts:[[0,105],[105,105]],dw:0},
  {z:'oken',pts:[[105,105],[105,209]],dw:8},
  {z:'trask',pts:[[105,0],[105,105]],dw:0},
  {z:'trask',pts:[[105,105],[105,209]],dw:8},
  {z:'helv',pts:[[105,0],[105,105]],dw:0},
  {z:'helv',pts:[[105,105],[0,105]],dw:8},
  {z:'aska',pts:[[209,105],[105,105]],dw:0},
  {z:'aska',pts:[[105,105],[105,1]],dw:8},
  {z:'stad',pts:[[36,71],[36,69],[51,69],[51,64]],dw:0}];
/* v660 · Egypten-stopp (Robin): båten går i Nilen från södra kanten
   (borg x=105 ↔ egypt x=315) upp till bryggan vid arenan [224,254],
   enda hållplatsen i Egypten, och vänder tillbaka samma väg i floden. */
/* v469 · Tre båtar (Robin): alla tre går SAMMA världsrutt (Skyttelns loop
   Dammen → Glödängarna → Rimdalen → Eldfjället → Isborgen → Egypten → Isborgen → Molntopparna →
   Djupviken → Sandhavet → Dimmyren → Brandgapet → Glödängarna → Dammen,
   med Isborgen-detouren från gamla Färjan så alla stopp behålls) men är
   förskjutna exakt en tredjedels varv var (off 0, 1/3, 2/3 av cycle).
   Samma fart + fast fasförskjutning = lika avstånd längs rutten för
   alltid, och de kan aldrig vara på samma ställe. Deterministiskt från
   väggklockan som förut, samma för alla klienter. */
const BOAT_ROUTES=[
 {n:'Färjan',off:0,legs:BOAT_LEGS},
 {n:'Skytteln',off:1/3,legs:BOAT_LEGS},
 {n:'Måsungen',off:2/3,legs:BOAT_LEGS}];
/* kanalen per zon (polyline i rutor) + kantband mot kanalen (z|riktning) */
const BOAT_CANAL={},BOAT_EDGE={};
for(const R of BOAT_ROUTES){R.cycle=0;for(const l of R.legs){if(R===BOAT_ROUTES[0])(BOAT_CANAL[l.z]=BOAT_CANAL[l.z]||[]).push(l.pts);
 l.len=0;for(let s=0;s<l.pts.length-1;s++)l.len+=Math.hypot(l.pts[s+1][0]-l.pts[s][0],l.pts[s+1][1]-l.pts[s][1])*T;
 R.cycle+=l.dw+l.len/BOAT_SPEED;
 const edge=p=>p[1]<=2?'n':p[1]>=208?'s':p[0]<=2?'w':p[0]>=208?'e':null;
 const a=edge(l.pts[0]),b=edge(l.pts[l.pts.length-1]);
 // mot Kronstad karvas kanalen av boatCarve (mynning/bassäng), inte av kantbandet — wEdgeBand hoppar över kanter mot staden
 if(a&&!(l.z==='aska'&&a==='n'))BOAT_EDGE[l.z+'|'+a]=1;if(b&&!(l.z==='aska'&&b==='n'))BOAT_EDGE[l.z+'|'+b]=1}}
/* rutor längs en polyline (disk r=2 → kanalen blir ~5 rutor bred) */
function canalTiles(pts,N){const out=new Set();for(let s=0;s<pts.length-1;s++){const[a,b]=[pts[s],pts[s+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);
 for(let d=0;d<=L;d+=.5){const fx=a[0]+(b[0]-a[0])*d/L,fy=a[1]+(b[1]-a[1])*d/L,cx=Math.round(fx),cy=Math.round(fy);
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(dx*dx+dy*dy<=4.5){const x=cx+dx,y=cy+dy;if(x>0&&y>0&&x<N-1&&y<N-1)out.add(y*N+x)}}}
 return out}
/* båtens läge vid tid t (ms, väggklocka): {z,x,y,hd,dwell} — ren funktion, testbar */
function boatAt(t,bi){const R=BOAT_ROUTES[bi||0];let tt=((t-BOAT_EPOCH)/1000+(R.off||0)*R.cycle)%R.cycle;if(tt<0)tt+=R.cycle;
 for(const l of R.legs){if(tt<l.dw)return{z:l.z,x:(l.pts[0][0]+.5)*T,y:(l.pts[0][1]+.5)*T,hd:Math.atan2(l.pts[1][1]-l.pts[0][1],l.pts[1][0]-l.pts[0][0]),dwell:true};
  tt-=l.dw;const d=tt*BOAT_SPEED;if(d<l.len){let rem=d;
   /* v660 · rem måste räknas ner per segment — förut låg rem-=L efter
      return inne i if:en, så på ben med flera segment teleportade båten
      och skippade delar av rutten (Robin: kontrollera pathingen) */
   for(let s=0;s<l.pts.length-1;s++){const[a,b]=[l.pts[s],l.pts[s+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1])*T;
    if(rem<=L){const f=L?rem/L:0;return{z:l.z,x:(a[0]+(b[0]-a[0])*f+.5)*T,y:(a[1]+(b[1]-a[1])*f+.5)*T,hd:Math.atan2(b[1]-a[1],b[0]-a[0]),dwell:false}}
    rem-=L}
   return{z:l.z,x:(l.pts[l.pts.length-1][0]+.5)*T,y:(l.pts[l.pts.length-1][1]+.5)*T,hd:0,dwell:false}}
  tt-=l.len/BOAT_SPEED}
 const l=R.legs[0];return{z:l.z,x:(l.pts[0][0]+.5)*T,y:(l.pts[0][1]+.5)*T,hd:0,dwell:true}}
/* v241 · två filer i kanalen: Färjan håller sig 1,2 rutor upp/vänster om mitten, Skytteln 1,2 rutor ner/höger.
   Samma förskjutning åt alla håll → inga hopp i kurvorna, och båtarna kan aldrig ligga ovanpå varandra
   (kanalen är 5 rutor bred, skrovet ±0,7). */
/* tre filer i kanalen: Färjan -1,2 rutor, Skytteln +1,2, Måsungen i mitten.
   Båtarna möts aldrig (fast fasförskjutning) så filerna krockar inte. */
{const _ba=boatAt,BL=[-1.2,1.2,0];boatAt=function(t,bi){const s=_ba(t,bi),o=(BL[bi||0]||0)*T;s.x+=o;s.y+=o;return s}}
function genZone(z){
 const seed={stad:7,aska:101,frost:202,helv:303,trask:404,oken:505,sjunken:606,himmel:707,dung1:808,dung2:909,dung3:1010,dung4:1313,dung5:1414,vulkan:1515,borg:1616,egypt:17171,bg:1111,raid:1212,raid2:1717,drake:2121,gmo:3131,torn:1818,larena:1919}[z]||1;
 const R=rng(seed);
 const N=z==='stad'?72:z==='raid'?40:z==='raid2'?64:z==='drake'?56:z==='gmo'?40:z==='torn'||z==='larena'?30:z==='bg'?50:isDung(z)?64:z==='egypt'?420:ZN_N,M=new Uint8Array(N*N),V=new Uint8Array(N*N);
 const Z={z,N,M,V,pal:palOf(z),torches:[],portals:[],nodes:[],st:[],labels:[],npcs:[],camps:[],cs:{},wps:[],chests:[],decor:[],fish:[],plots:[],C:N/2|0,safe:null};
 for(let i=0;i<N*N;i++)V[i]=R()*4|0;
 const at0=(x,y)=>x<0||y<0||x>=N||y>=N?1:M[y*N+x];
 const carve=(x0,y0,r,v=0)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r){const X=x0+x,Y=y0+y;if(X>0&&Y>0&&X<N-1&&Y<N-1)M[Y*N+X]=v}};
 const P2=(x,y)=>({x:x*T,y:y*T});
 const cave=(dens,iters)=>{for(let i=0;i<N*N;i++)M[i]=R()<dens?1:0;for(let k=0;k<iters;k++){const n=new Uint8Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let c=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)c+=at0(x+i,y+j);n[y*N+x]=c>=5?1:0}M.set(n)}};
 const floorSpot=(minD,cx,cy)=>{for(let t=0;t<400;t++){const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;if(M[y*N+x]===0&&Math.hypot(x-cx,y-cy)>=minD)return[x,y]}return null};
 const campSpot=(minD,cx,cy,minCamp)=>{for(let t=0;t<400;t++){const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;if(M[y*N+x]===0&&Math.hypot(x-cx,y-cy)>=minD&&!Z.camps.some(c=>Math.hypot(c.x/T-.5-x,c.y/T-.5-y)<minCamp))return[x,y]}return null};
 const addCamps=(n,cx,cy,minD,types,lvf,rareNames,minCamp=0)=>{for(let i=0;i<n;i++){let p=minCamp?campSpot(minD,cx,cy,minCamp):floorSpot(minD,cx,cy);if(!p&&minCamp)p=campSpot(minD,cx,cy,Math.ceil(minCamp/2));if(!p&&minCamp)p=floorSpot(minD,cx,cy);if(!p)continue;const t=types[(R()*types.length)|0];Z.camps.push({id:z+':'+i,x:(p[0]+.5)*T,y:(p[1]+.5)*T,t,lv:lvf(p[0],p[1])})}
  if(rareNames)rareNames.forEach((nm,i)=>{let p=minCamp?campSpot(minD+20,cx,cy,minCamp):floorSpot(minD+20,cx,cy);if(!p&&minCamp)p=floorSpot(minD+20,cx,cy);if(p)Z.camps.push({id:z+':r'+i,x:(p[0]+.5)*T,y:(p[1]+.5)*T,t:types[i%types.length],lv:lvf(p[0],p[1])+2,rare:nm})})};
 const addDecor=(n,minD,cx,cy)=>{for(let i=0;i<n;i++){const p=floorSpot(minD,cx,cy);if(p)Z.decor.push({x:(p[0]+.5)*T+(R()-.5)*20,y:(p[1]+.5)*T,k:DECOR[z]||'dodtrad',s:.8+R()*.5,ph:R()*6})}};
 if(z==='stad'){
  const HS=HOUSES;
  for(const [x0,y0,w,h,n] of HS){for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)M[y*N+x]=2;if(n)Z.labels.push({x:(x0+w/2)*T,y:y0*T-26,t:n})}
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x+.5-36.5,y+.5-57.5);if(d>=9&&d<10.2&&!(y<57&&Math.abs(x+.5-36.5)<2.6))M[y*N+x]=1}
  for(let y=62;y<=66;y++)for(let x=49;x<=54;x++)if(Math.hypot(x-51.5,y-64)<2.9)M[y*N+x]=3;
  Z.labels.push({x:36.5*T,y:46.2*T,t:'Arenan · PvP'},{x:23*T,y:47.2*T,t:'Marknaden'},{x:51.5*T,y:60.6*T,t:'Dammen'});
  Z.st=[{k:'pvpv',...P2(41.5,45.8),n:'Gladiatormästaren'},{k:'fortr',...P2(12.5,44),n:'Förtrollerskan'},{k:'story',...P2(40.6,40.6),n:'Ärkemagikern Ilvara'},{k:'board',...P2(32.4,40.6),n:'Anslagstavlan'},{k:'qm',...P2(31.5,44.6),n:'Kvartermästaren'},{k:'dmaster',...P2(45,41.5),n:'Valvväktaren'},{k:'wp',...P2(28,36.5),n:'Waypointsten'}];
  if(JUL)Z.st.push({k:'tomte',...P2(34,32.4),n:'Tomten'});
  Z.st.push({k:'gmp',...P2(39,32.4),n:'Kartvaktaren'});
  Z.portals=[{...P2(29.5,41.5),to:'aska'},{...P2(43.5,41.5),to:'frost'},{...P2(29.5,30.5),to:'helv'},{...P2(43.5,30.5),to:'raid'}];
  for(let k=0;k<8;k++){const a=k/8*Math.PI*2+.39;Z.torches.push({x:(36.5+Math.cos(a)*4.2)*T,y:(36.5+Math.sin(a)*4.2)*T,post:1})}
  for(const [x,y] of [[24,20],[48,20],[22,46],[50,46],[36,24],[26,36],[46,36],[30,54],[43,54],[36,66],[14,26],[58,26],[14,47],[60,46],[36,5]])Z.torches.push({x:(x+.5)*T,y:(y+.5)*T,post:1});
  for(const [x,y] of [[21.5,49.2],[24.5,49.2],[21.5,52.6],[24.5,52.6],[21.5,56],[24.5,56],[48.5,50],[51.5,50]])Z.plots.push({x:x*T,y:y*T});
  for(const [x,y] of [[49,62],[54,62],[49.5,66.2],[53.8,66]])Z.fish.push({x:x*T,y:y*T,f:'gadda',cd:0});
  if(JUL)Z.decor.push({x:40.5*T,y:33*T,k:'julgran',s:1.6,ph:0});
  if(HALLOWEEN)for(const [x,y] of [[33,33],[40,33],[33,40],[40,40]])Z.decor.push({x:x*T,y:y*T,k:'pumpa',s:1,ph:x});
  for(const [x,y] of [[26,26],[47,26],[26,47],[47,47],[16,46],[57,46]])Z.decor.push({x:x*T,y:y*T,k:'barr',s:1.1,ph:x});
  Z.shrine={x:36.5*T,y:36.5*T};Z.sx=36.5*T;Z.sy=39.5*T;Z.npcs=NPCS.map(mkNpc);
  Z.wps=[{id:'stad',x:28*T,y:36.5*T,z}];
  Z.doors=HOUSES.map(([x0,y0,w,h,n],i)=>({x:(x0+Math.floor(w/2)+.5)*T,y:(y0+h)*T+10,to:'hus:'+i,l:'Gå in · '+n,n,i}));
 }else if(GEN11[z]){GEN11[z](Z,R,carve,P2);
 }else if(z==='raid'){
  M.fill(1);carve(20,20,15);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;Z.torches.push({x:(20.5+Math.cos(a)*13)*T,y:(20.5+Math.sin(a)*13)*T,post:1})}
  Z.portals=[{...P2(20.5,34),to:'stad'}];Z.sx=20.5*T;Z.sy=31.5*T;Z.boss={x:20.5*T,y:16*T};Z.st=[{k:'raidd',...P2(24.5,31.5),n:'Raidens väktare'}];
 }else if(z==='bg'){
  for(let i=0;i<N;i++){M[i]=1;M[(N-1)*N+i]=1;M[i*N]=1;M[i*N+N-1]=1}
  for(let k=0;k<26;k++){const x=4+R()*(N-8)|0,y=10+R()*(N-20)|0;if(Math.abs(y-25)<4)continue;carve(x,y,1,1)}
  Z.bgp=[{x:12.5*T,y:25.5*T,n:'Kvarnen'},{x:25.5*T,y:25.5*T,n:'Smedjan'},{x:38.5*T,y:25.5*T,n:'Gården'}];
  Z.base={a:{x:25.5*T,y:44*T},h:{x:25.5*T,y:7*T}};Z.portals=[{...P2(22,46.5),to:'stad'},{...P2(22,4.5),to:'stad'}];
  for(const p of Z.bgp)Z.torches.push({x:p.x-60,y:p.y,post:1},{x:p.x+60,y:p.y,post:1});
  Z.sx=Z.base.a.x;Z.sy=Z.base.a.y;addDecor(30,0,0,0);
 }else if(isDung(z)){
  const fl=+z.slice(4);cave(.47,4);const sxT=6,syT=N/2|0,exT=N-7,eyT=N/2|0;
  for(let s=0;s<=80;s++){const t=s/80;carve(Math.round(sxT+(exT-sxT)*t),Math.round(syT+Math.sin(t*8+fl)*12),2)}
  for(let k=0;k<26;k++)carve(4+R()*(N-8)|0,4+R()*(N-8)|0,2+R()*3|0);
  carve(sxT,syT,4);carve(exT,eyT,5);
  Z.sx=(sxT+.5)*T;Z.sy=(syT+.5)*T;Z.safe={x:sxT+.5,y:syT+.5,r:3.5};
  Z.portals.push({...P2(sxT-1.5,syT+.5),to:'stad'});
  if(fl<3||fl===4)Z.portals.push({...P2(exT+1.5,eyT+.5),to:'dung'+(fl+1)});
  else{Z.camps.push({id:z+':boss',x:(exT+.5)*T,y:(eyT+.5)*T,t:fl===5?5:3,lv:0,rare:fl===5?'Askdrottningen':'Gravkungen',boss:1});if(fl===3)Z.portals.push({...P2(exT+.5,eyT-3.5),to:'dung4'})}
  const lvf=()=>0;addCamps(38,sxT,syT,10,ZMOB[z],lvf,null,4);
  for(let k=0;k<120;k++){const x=1+R()*(N-2)|0,y=1+R()*(N-2)|0;if(!M[y*N+x]&&at0(x,y-1))Z.torches.push({x:x*T+T/2,y:y*T+4})}
 }else{
  const C=Z.C,p=palOf(z),ZA2=z==='egypt'?ZA*4:ZA,ZS2=z==='egypt'?ZS*2:ZS;cave(z==='oken'||z==='egypt'?.4:z==='himmel'?.5:.45,4);
  for(let k=0;k<80*ZA2;k++)carve(4+R()*(N-8)|0,4+R()*(N-8)|0,2+R()*4|0);
  for(let k=0;k<14;k++){let x=C,y=C,a=k*Math.PI/7;for(let s=0;s<95*ZS2;s++){a+=(R()-.5)*.6;x+=Math.cos(a);y+=Math.sin(a);carve(Math.round(x),Math.round(y),1)}}
  carve(C,C,7);
  if(p.wat){for(let k=0;k<30*ZA2;k++){const q=floorSpot(12,C,C);if(q)carve(q[0],q[1],2+R()*3|0,3)}}
  const nx=NXT[z];
  if(nx){const [dx,dy]=NXD[z],ex=C+dx*(C-11),ey=C+dy*(C-11);const ns=Math.round(60*ZS);for(let s=0;s<=ns;s++){const t=s/ns;carve(Math.round(C+(ex-C)*t+Math.sin(t*9)*3),Math.round(C+(ey-C)*t+Math.cos(t*7)*3),1)}carve(ex,ey,4);Z.portals.push({...P2(ex+.5,ey+.5),to:nx})}
  Z.portals.push({...P2(z==='egypt'?C-6.5:C+.5,z==='egypt'?C+42.5:C-1.5),to:'stad'});
  if(z==='aska'){carve(C-6,C+4,2);Z.portals.push({...P2(C-6+.5,C+4+.5),to:'dung1'})}
  if(z==='helv'){carve(C,C-30,5);Z.fort={x:(C+.5)*T,y:(C-30+.5)*T}}
  /* v222 · kanalen: vatten längs färjans rutt (före facklor/noder/fiske/läger så de undviker vattnet) */
  if(BOAT_CANAL[z]){Z.canal=new Set();for(const pts of BOAT_CANAL[z])for(const k of canalTiles(pts,N)){M[k]=3;Z.canal.add(k)}}
  for(let k=0;k<6;k++){const a=k/6*Math.PI*2+.5,cy=z==='egypt'?C+42.5:C+.5;Z.torches.push({x:(C+.5+Math.cos(a)*5)*T,y:(cy+Math.sin(a)*5)*T,post:1})}
  if(!p.sky)for(let k=0;k<300*ZA2;k++){const x=1+R()*(N-2)|0,y=1+R()*(N-2)|0;if(!M[y*N+x]&&at0(x,y-1)===1&&Math.hypot(x-C,y-C)>8)Z.torches.push({x:x*T+T/2,y:y*T+4})}
  const tier=ZTIER[z];
  for(let k=0,tries=0;k<70*ZA2&&tries<8000;tries++){const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;if(M[y*N+x]||Math.hypot(x-C,y-C)<10)continue;const ore=k%2===0;Z.nodes.push({x:(x+.5)*T,y:(y+.5)*T,ore,m:ore?ORE[tier]:HERB[tier],tier,cd:0,v:R()*6});k++}
  if(p.wat)for(let k=0,tries=0;k<14*ZA2&&tries<12000;tries++){const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;if(M[y*N+x]!==0)continue;if(at0(x+1,y)===3||at0(x-1,y)===3||at0(x,y+1)===3||at0(x,y-1)===3){Z.fish.push({x:(x+.5)*T,y:(y+.5)*T,f:z==='trask'?'al':'djupfisk',cd:0});k++}}
  const r=ZLV[z];const lvf=(x,y)=>Math.min(r[1],r[0]+Math.floor(Math.min(1,Math.hypot(x-C,y-C)/(ZLD*(z==='egypt'?2:1)))*(r[1]-r[0]+.99)));
  addCamps(Math.round(170*ZA2),C,C,9,ZMOB[z],lvf,RARES[z]);
  if(z==='aska'&&JUL){const q=floorSpot(30,C,C);if(q)Z.camps.push({id:'aska:krampus',x:(q[0]+.5)*T,y:(q[1]+.5)*T,t:3,lv:10,rare:'Krampus',ev:1})}
  if(z==='aska'&&HALLOWEEN){const q=floorSpot(30,C,C);if(q)Z.camps.push({id:'aska:pumpkung',x:(q[0]+.5)*T,y:(q[1]+.5)*T,t:1,lv:12,rare:'Pumpkungen',ev:1})}
  Z.wps.push({id:z+':0',x:(C+(z==='egypt'?4.5:3.5))*T,y:(z==='egypt'?C+42.5:C+.5)*T,z});for(let i=1;i<(z==='egypt'?11:5);i++){const q=floorSpot(35*ZS2,C,C);if(q)Z.wps.push({id:z+':'+i,x:(q[0]+.5)*T,y:(q[1]+.5)*T,z})}
  for(let i=0,tries=0;i<(z==='egypt'?30:9)&&tries<27000;tries++){const x=2+R()*(N-4)|0,y=2+R()*(N-4)|0;if(M[y*N+x]||Math.hypot(x-C,y-C)<25)continue;let w=0;for(let j=-1;j<=1;j++)for(let k2=-1;k2<=1;k2++)w+=at0(x+k2,y+j)===1;if(w>=5){Z.chests.push({id:z+':c'+i,x:(x+.5)*T,y:(y+.5)*T,lv:lvf(x,y)});i++}}
  addDecor(Math.round(160*ZA2),8,C,C);
  if(z==='egypt'){ /* pyramider + sfinx som landmärken, farao som boss-läger */
   const pyr=[[70,70,3.2],[120,55,2.4],[55,130,2.6],[330,80,3],[360,300,2.8],[90,340,3.1],[300,360,2.3]];
   for(const [px,py,ps] of pyr){carve(px,py,Math.round(ps*4));Z.decor.push({x:(px+.5)*T,y:(py+.5)*T,k:'pyramid',s:ps,ph:px});Z.labels.push({x:(px+.5)*T,y:(py-ps*4)*T,t:'Pyramid'})}
   carve(210,120,10);Z.decor.push({x:210.5*T,y:124*T,k:'sfinx',s:3.4,ph:0});Z.labels.push({x:210.5*T,y:108*T,t:'Sfinxen'});
   carve(210,300,9);Z.camps.push({id:'egypt:farao',x:210.5*T,y:300.5*T,t:12,lv:62,rare:'Farao Amun-Ra',boss:1});
   Z.labels.push({x:210.5*T,y:288*T,t:'Faraons tron'});
   /* v660 · Nilen: samma flod som båten går i (EGYPT_RIVER), norr→söder
      genom hela zonen, runt arenan och ut vid södra kanten mot Isborgen */
   for(const k of canalTiles(EGYPT_RIVER,N)){M[k]=3;Z.canal=(Z.canal||new Set()).add(k)}
   for(let i=0;i<EGYPT_RIVER.length-1;i++){const[a,b]=[EGYPT_RIVER[i],EGYPT_RIVER[i+1]];
    for(let d=.25;d<1;d+=.25){const fx=a[0]+(b[0]-a[0])*d,fy=a[1]+(b[1]-a[1])*d;
     Z.fish.push({x:(fx+3.5)*T,y:(fy+.5)*T,f:'djupfisk',cd:0})}}
   Z.labels.push({x:150.5*T,y:95*T,t:'Nilen'});
   /* v660 · stor öppen arena i mitten (Robin): mur-ring r=34 med fyra
      portar (N/Ö/S/V), öppen sandplan innanför, obelisker + facklor runt.
      PvP innanför ringen (inArena). Lägret/portalen/bryggan ligger vid
      sydporten utanför muren. Inget läger/nod/dekor inne i arenan. */
   const AC=210,AR=34;
   for(let y=AC-AR-3;y<=AC+AR+3;y++)for(let x=AC-AR-3;x<=AC+AR+3;x++){
    const d=Math.hypot(x-AC,y-AC),gate=(Math.abs(x-AC)<4||Math.abs(y-AC)<4);
    if(d<AR-1){M[y*N+x]=0;V[y*N+x]=(x+y)%2}
    else if(d<AR+1.4)M[y*N+x]=gate?0:1}
   carve(210,252,9); /* lägerplats vid sydporten */
   for(const k of canalTiles(EGYPT_BOAT,N)){M[k]=3;(Z.canal=Z.canal||new Set()).add(k)} /* floden vinner över lägerkarvningen */
   const inAr=o=>Math.hypot(o.x/T-AC,o.y/T-AC)<AR+3;
   Z.camps=Z.camps.filter(o=>!inAr(o)&&Math.hypot(o.x/T-224,o.y/T-254)>13&&Math.hypot(o.x/T-210,o.y/T-252)>13);
   Z.nodes=Z.nodes.filter(o=>!inAr(o));Z.chests=Z.chests.filter(o=>!inAr(o));
   Z.decor=Z.decor.filter(o=>!inAr(o));
   Z.wps=Z.wps.filter((o,i)=>i===0||!inAr(o));
   Z.fish=Z.fish.filter(o=>!inAr(o));
   for(let k=0;k<24;k++){const a=k/24*Math.PI*2;if(Math.abs(Math.sin(2*a))<.35)continue;
    Z.decor.push({x:(AC+.5+Math.cos(a)*(AR+3.5))*T,y:(AC+.5+Math.sin(a)*(AR+3.5))*T,k:'obelisk',s:1.7,ph:k})}
   for(let k=0;k<4;k++){const a=k/4*Math.PI*2;
    for(const sgn of[-1,1])Z.torches.push({x:(AC+.5+Math.cos(a)*(AR-3)-Math.sin(a)*5*sgn)*T,y:(AC+.5+Math.sin(a)*(AR-3)+Math.cos(a)*5*sgn)*T,post:1})}
   Z.labels.push({x:210.5*T,y:(AC-AR-4)*T,t:'Nilrikets arena · PvP'});
   Z.egyptArena={x:AC+.5,y:AC+.5,r:AR-1};
  }
  Z.st.push({k:'qg',...P2(z==='egypt'?C+7.5:C+3.5,z==='egypt'?C+44.5:C+3.5),n:{aska:'Spejaren Edda',frost:'Jägaren Halvar',helv:'Demonjägaren Vex',trask:'Häxan Murk',oken:'Karavanledaren Sefa',sjunken:'Dykaren Tor',himmel:'Stormprästen Aira',vulkan:'Smeden Brand',borg:'Riddaren Frej',egypt:'Översteprästen Kha'}[z],zq:z});
  Z.sx=(C+.5)*T;Z.sy=(z==='egypt'?C+42.5:C+2.5)*T;Z.safe={x:C+.5,y:z==='egypt'?C+42.5:C+.5,r:7.5};
 }
 for(let i=0;i<N;i++){M[i]=M[i]===3?1:M[i]||1;M[(N-1)*N+i]=M[(N-1)*N+i]||1;M[i*N]=M[i*N]||1;M[i*N+N-1]=M[i*N+N-1]||1}
 const mm=document.createElement('canvas');mm.width=mm.height=N;const c=mm.getContext('2d'),d=c.createImageData(N,N);
 const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];const pl=Z.pal;const F=hx(pl.f[0]).map(v=>Math.min(255,v*(pl.fog<.5?1:2.2))),Wc=hx(pl.w[0]).map(v=>v*.6),Hc=[150,60,50],Wa=[40,90,120];
 for(let i=0;i<N*N;i++){const o=i*4,col=M[i]===2?Hc:M[i]===3?Wa:M[i]?Wc:F;d.data[o]=col[0];d.data[o+1]=col[1];d.data[o+2]=col[2];d.data[o+3]=255}c.putImageData(d,0,0);Z.mm=mm;
 return Z}

const ZONES={};
let Z=null;
const HOUSES=[[30,12,12,6,'Auktionshuset'],[12,31,7,8,'Smedjan'],[53,31,7,8,'Alkemisten'],[13,13,7,6,'Handlaren'],[50,12,8,6,'Banken'],[55,48,7,8,'Stugan vid dammen'],[12,50,8,7,'Väverskans hus'],[55,19,6,4,'Juveleraren'],[12,60,8,5,'Fiskarens hus'],[19,24,5,4,'Barberaren'],[49,24,5,4,'Krogen']];
/* ---------- zon-streaming steg 2 (v207): LRU-cache för zoner ----------
   ZONES cappas till ZCACHE_MAX zoner. En zon som evictas återskapas
   identiskt från sitt seed när spelaren går tillbaka (genZone är
   deterministisk: rng(seed) + hash-baserade kanter) — utom stadens NPC-
   utseenden (mkNpc slumpar klass/look), som är kosmetiska.
   Sparat tillstånd som INTE sitter i Firebase/hero bevaras över eviction
   i ZSTATE och läggs tillbaka vid återskapande: Z.cs (läger-respawn) och
   noder/fiske-cooldowns (cd). Kistor (hero.ch) och uppdrag (hero) sitter
   redan i hero. Admin-zondata (ZEDATA) läggs på av postGen varje gång.
   Evictas aldrig: nuvarande zon (Z.z) och zoner getZone inte kan
   återskapa (gm: = spelarens kartor, ar1: = arena-instanser). */
const ZCACHE_MAX=4;
const ZLRU=[]; // äldst först — bara zoner getZone skapat
const ZSTATE={}; // z -> {cs, nodeCd:[], fishCd:[]}
function zoneKeep(z){if(typeof Z!=='undefined'&&Z&&Z.z===z)return true;return z.indexOf('gm:')===0||z.indexOf('ar1:')===0}
function zoneTouch(z){const i=ZLRU.indexOf(z);if(i>=0)ZLRU.splice(i,1);ZLRU.push(z)}
function zoneDrop(z){const Zn=ZONES[z];if(!Zn)return;
 const cds=a=>(a||[]).map(o=>o.cd||0);
 const hasCd=cds(Zn.nodes).some(v=>v)||cds(Zn.fish).some(v=>v);
 if((Zn.cs&&Object.keys(Zn.cs).length)||hasCd)ZSTATE[z]={cs:Zn.cs||{},nodeCd:cds(Zn.nodes),fishCd:cds(Zn.fish)};
 delete Zn.mm; // minikartan (172 KB) droppas först — ritas om från M via zeMini vid behov
 delete ZONES[z];
 const li=ZLRU.indexOf(z);if(li>=0)ZLRU.splice(li,1)}
function zoneRestore(Zn){const st=ZSTATE[Zn.z];if(!st)return;
 if(st.cs){Zn.cs=Zn.cs||{};const camps=new Set((Zn.camps||[]).map(c=>c.id));
  for(const k in st.cs)if(camps.has(k))Zn.cs[k]=st.cs[k]}
 if(st.nodeCd&&st.nodeCd.length===(Zn.nodes||[]).length)Zn.nodes.forEach((n,i)=>{if(st.nodeCd[i])n.cd=st.nodeCd[i]});
 if(st.fishCd&&st.fishCd.length===(Zn.fish||[]).length)Zn.fish.forEach((f,i)=>{if(st.fishCd[i])f.cd=st.fishCd[i]});
 delete ZSTATE[Zn.z]}
function zoneEvict(){let guard=0;
 while(ZLRU.length>ZCACHE_MAX&&guard++<20){let vic=null;
  for(const z of ZLRU){if(!ZONES[z]||zoneKeep(z))continue;vic=z;break}
  if(!vic){ // bara skyddade zoner kvar: rensa döda LRU-poster, tillåt tillfällig overflow
   for(let i=ZLRU.length-1;i>=0;i--)if(!ZONES[ZLRU[i]])ZLRU.splice(i,1);
   break}
  zoneDrop(vic)}}
const getZone=z=>{const hit=ZONES[z];if(hit){zoneTouch(z);return hit}
 const Zn=postGen(z.startsWith('hus:')?genInterior(+z.slice(4)):z==='ghall'?genHall():z.startsWith('hem:')?genHome(z):genZone(z));
 ZONES[z]=Zn;zoneTouch(z);zoneRestore(Zn);zoneEvict();return Zn};
const at=(x,y)=>x<0||y<0||x>=Z.N||y>=Z.N?1:Z.M[y*Z.N+x];
const solid=(px,py)=>{const tx=Math.floor(px/T),ty=Math.floor(py/T),v=at(tx,ty);return v===1||v===2||(Z.fb&&Z.fb.has(ty*Z.N+tx))||(Z.wl&&Z.wl.size>0&&tx>=0&&ty>=0&&tx<Z.N&&ty<Z.N&&wallAt(ty*Z.N+tx))};
const inWater=(px,py)=>at(Math.floor(px/T),Math.floor(py/T))===3;
/* simma = hjälten står i vatten med vatten åt alla håll (ingen strand inom en ruta):
   annars är det vada (grunt, vid strandkanten) och ingen simpose visas. */
const swimDeep=(px,py)=>{const tx=Math.floor(px/T),ty=Math.floor(py/T);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(at(tx+dx,ty+dy)!==3)return false;return true};
/* fastnar inte i hörn: kollision som cirkel mot rutor (närmaste punkten), inte som fyrkantens fyra hörn.
   Fyrkanten fastnade på utskjutande vägghörn även när det fanns plats att glida förbi — nu glider
   hjälten längs väggen i stället. solid() är orörd (skott och BFS använder den). */
const solidT=(tx,ty)=>{const v=at(tx,ty);return v===1||v===2||(Z.fb&&Z.fb.has(ty*Z.N+tx))||(Z.wl&&Z.wl.size>0&&tx>=0&&ty>=0&&tx<Z.N&&ty<Z.N&&wallAt(ty*Z.N+tx))};
const blockedN=(x,y,r)=>{const x0=Math.floor((x-r)/T),x1=Math.floor((x+r)/T),y0=Math.floor((y-r)/T),y1=Math.floor((y+r)/T);let n=0;
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){if(!solidT(tx,ty))continue;
  const cx=Math.max(tx*T,Math.min(x,(tx+1)*T)),cy=Math.max(ty*T,Math.min(y,(ty+1)*T)),dx=x-cx,dy=y-cy;
  if(dx*dx+dy*dy<r*r)n++}return n};
const blocked=(x,y,r)=>blockedN(x,y,r)>0;
/* v212 · siktlinje: ingen skada genom väggar. Samplar linjen var 12:e px; en vägg-ruta
   (M 1/2, Z.fb eller Z.wl) på linjen blockerar. Ändpunkterna testas inte — angripare och
   mål står aldrig inne i en vägg. Diagonala vägghörn blockerar: linjen genom hörnrutan stoppas. */
function losClear(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/12));for(let i=1;i<n;i++){const t=i/n;if(solidT(Math.floor((x0+(x1-x0)*t)/T),Math.floor((y0+(y1-y0)*t)/T)))return false}return true}
const wild=()=>!!ZLV[Z.z]||isDung(Z.z)||!!Z.gm||invOn();
const safeAt=(x,y)=>Z.safe?Math.hypot(x/T-Z.safe.x,y/T-Z.safe.y)<Z.safe.r:invOn()?Math.hypot(x/T-36.5,y/T-36.5)<7:!wild();
const inArena=(x,y)=>(Z.z==='stad'&&Math.hypot(x/T-36.5,y/T-57.5)<9)||(Z.z==='egypt'&&!!Z.egyptArena&&Math.hypot(x/T-Z.egyptArena.x,y/T-Z.egyptArena.y)<Z.egyptArena.r);
const FA=r=>['human','bask'].includes(r)?'a':'h';
const FAN={a:'Alliansen',h:'Horden'};
const arenaZone=()=>String(Z.z).startsWith('ar1:'); /* Kolosseum (arena 1v1) är PvP-zon */
const pvpOn=()=>(Z.gm&&Z.pvp&&!safeAt(P.x,P.y))||Z.z==='bg'||(Z.z==='helv'&&!safeAt(P.x,P.y))||inArena(P.x,P.y)||arenaZone();
/* Flygning i arenor (Robin 2026-12-23, del 1) — tydlig regel:
   - Öppna arenor (Kronstad, Nilriket): flygande/svävande FÅR flyga över
     muren (Robins sväv-beställning gäller), in och ut fritt — utom mitt
     i PvP-strid: är du i combat (träff landad senaste 5 s, P.cmbUntil)
     och innanför arenacirkeln stoppas du vid arenagränsen, så ingen
     flyr PvP mitt i strid. När combaten släppt går det att flyga ut.
   - Instansarenor (Kolosseum ar1:, Lagarenan) + slagfält/dungeon/raid:
     ingen flygning alls (som bg/dungeon/raid förut). */
const arenaCircle=()=>Z.z==='stad'?{x:36.5*T,y:57.5*T,r:9*T}:(Z.z==='egypt'&&Z.egyptArena)?{x:Z.egyptArena.x*T,y:Z.egyptArena.y*T,r:Z.egyptArena.r*T}:null;
function flying(){return !!(((P.mounted&&hero&&MOUNTS[hero.mount]&&MOUNTS[hero.mount].fly)||(window.__jul&&__jul.fly&&__jul.fly()))&&!isDung(Z.z)&&Z.z!=='raid'&&Z.z!=='bg'&&Z.z!=='larena'&&!arenaZone())}
function move(e,dx,dy,mob){if(e===P&&flying()){let nx=Math.max(T*1.5,Math.min((Z.N-1.5)*T,e.x+dx)),ny=Math.max(T*1.5,Math.min((Z.N-1.5)*T,e.y+dy));
  const ac=arenaCircle();
  if(ac&&performance.now()<(P.cmbUntil||0)&&Math.hypot(e.x-ac.x,e.y-ac.y)<ac.r){const d=Math.hypot(nx-ac.x,ny-ac.y),max=ac.r-(e.r||14);if(d>max){nx=ac.x+(nx-ac.x)/d*max;ny=ac.y+(ny-ac.y)/d*max}} /* mitt i PvP: stoppas vid arenagränsen */
  e.x=nx;e.y=ny;return}
 if(inWater(e.x,e.y)){dx*=.6;dy*=.6}
 /* redan fast i en vägg (t.ex. en mur som dök upp under fötterna): tillåt bara steg som inte ökar
    överlappet med väggen — så tar man sig ut, men aldrig in genom en vägg */
 const pen=blockedN(e.x,e.y,e.r),okX=x=>pen>0?blockedN(x,e.y,e.r)<=pen:!blocked(x,e.y,e.r),okY=y=>pen>0?blockedN(e.x,y,e.r)<=pen:!blocked(e.x,y,e.r);
 const nx=e.x+dx;if(okX(nx)&&!(mob&&safeAt(nx,e.y)))e.x=nx;const ny=e.y+dy;if(okY(ny)&&!(mob&&safeAt(e.x,ny)))e.y=ny}
const dungLv=()=>Math.max(5,hero?hero.lvl:5)+(isDung(Z.z)?+Z.z.slice(4)-1:0);
const lvAt=(x,y)=>{if(isDung(Z.z))return dungLv();const r=ZLV[Z.z];if(!r)return 1;const d=Math.hypot(x/T-Z.C,y/T-Z.C);return Math.min(r[1],r[0]+Math.floor(Math.min(1,d/ZLD)*(r[1]-r[0]+.99)))};

const NPCL={vakt:['Håll ordning i Kronstad.','Portalerna leder till farliga platser. Var försiktig.','Jag såg en mäster-demon nära Brandgapet…','Arenan ligger söderut, om du vill mäta dig mot andra.','Inga monster kommer in i staden så länge jag står här.'],
 folk:['Har du hört? Någon sålde en legendarisk yxa på auktionshuset!','Smeden behöver mer järnmalm från Glödängarna.','Rimdalen är kall som en grav.','Har du sett min katt? Hon är grå och heter Sot.','Läkeört växer i Glödängarna, sägs det.','Odödlighetens mantel… finns den på riktigt?','Min kusin gick in i den lila portalen och kom aldrig tillbaka.','Bröd! Färskt bröd!','Alkemisten säger att eldrot bara växer i Brandgapet.'],
 utropare:['Hör, hör! Ärkedemonen hotar Kronstad! Samla en grupp och gå genom den lila portalen!','Hör, hör! Gladiatormästaren belönar segrar i arenan med ära!','Hör, hör! Handla säkert på auktionshuset i norr!','Hör, hör! Nya äventyrare välkomnas, börja i Glödängarna genom den orange portalen!'],
 bard:['La-la-la… en visa om Valvets hjältar!','Hjältar kommer, hjältar går, men guldet stannar på auktionshuset.','Sjung med nu, alla!','En sång om manteln som aldrig dör…']};
const NPCS=[['Vakt Brann','vakt','bask',35,47.6,1.5],['Vakt Hilda','vakt','bask',38,47.6,1.5],['Vakt Torvald','vakt','bask',36.5,25.5,6],['Vakt Grosh','vakt','bask',24,36.5,5],['Vakt Ilyra','vakt','bask',49,36.5,5],
 ['Ylva','folk','bask',33,34,7],['Gorm','folk','bask',40,39,7],['Saga','folk','bask',30,24,5],['Holger','folk','bask',22,44,6],["Zul'kai",'folk','bask',50,44,6],['Mira','folk','bask',44,20,4],['Bertil','folk','bask',16,24,5],['Thrak','folk','bask',58,43,4],
 ['Utroparen Ansgar','utropare','bask',36.5,33.6,1],['Barden Lirka','bard','bask',41,20.5,2]];
function mkNpc([n,k,race,x,y,rad]){const pick=a=>a[Math.random()*a.length|0];let cls=pick(['krigare','druid','magiker','paladin','rogue']),lk;
 if(k==='vakt'){cls='krigare';lk={w:'Svärd',wr:1,h:'Hjälm',hr:0,a:'Pansar',ar:1,b:1,m:1}}
 else if(k==='utropare'){cls='paladin';lk={a:'Klädnad',h:'Spetshatt',hr:3,nw:1,m:3}}
 else if(k==='bard'){cls='druid';lk={a:'Klädnad',h:'Huva',hr:1,nw:1,m:1}}
 else{lk={nw:1};const a=pick(['Klädnad','Läderrustning','']);if(a){lk.a=a;lk.ar=0}if(Math.random()<.4){lk.h='Huva';lk.hr=0}}
 lk.ap=[Math.random()*5|0,Math.random()*6|0,Math.random()<.35?1:0,0,defAp(race)[4]];
 return{n,k,race,cls,lk,x:x*T,y:y*T,hx:x*T,hy:y*T,tx:x*T,ty:y*T,rad:rad*T,r:12,wait:Math.random()*4,wk:0,f:Math.PI/2,ns:3+Math.random()*14,say:'',bub:-1e9}}
function npcSay(n,now){const L=n.lines||NPCL[n.k]||NPCL.vakt;n.say=L[Math.random()*L.length|0];n.bub=now;n.ns=(n.k==='utropare'?9:14)+Math.random()*16}
function npcUpdate(dt,now){for(const n of Z.npcs){n.ns-=dt;const dp=Math.hypot(P.x-n.x,P.y-n.y);if(n.ns<=0){if(dp<420)npcSay(n,now);else n.ns=4}
 if(now-n.bub<2500&&dp<200){n.f=Math.atan2(P.y-n.y,P.x-n.x);continue}
 if(n.wait>0){n.wait-=dt;continue}const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);
 if(d<4){n.wait=2+Math.random()*5;for(let i=0;i<8;i++){const a=Math.random()*6.283,r=Math.random()*n.rad,tx=n.hx+Math.cos(a)*r,ty=n.hy+Math.sin(a)*r;if(!blocked(tx,ty,14)&&(n.k==='vakt'||!inArena(tx,ty))){n.tx=tx;n.ty=ty;break}}continue}
 const ox=n.x,oy=n.y;move(n,dx/d*45*dt,dy/d*45*dt);n.f=Math.atan2(dy,dx);n.wk+=dt*8;if(Math.hypot(n.x-ox,n.y-oy)<.01){n.tx=n.x;n.ty=n.y}}}

// Robin 04:43: monster tittar mot sitt mål (tgx/tgy, t.ex. tank-boten) i stället för alltid mot spelaren
function faceX(m){return m&&m.tgx!=null&&m.aggro!==0?m.tgx:P.x}function faceY(m){return m&&m.tgy!=null&&m.aggro!==0?m.tgy:P.y}
