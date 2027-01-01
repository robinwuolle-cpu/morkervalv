/* Mörkervalv · varldskarta.js — sammanhängande värld, zonkanter, världskarta
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== sammanhängande värld: gå över zonkanten =================== */
const WGR={stad:{s:'aska'},aska:{n:'stad',w:'frost',e:'helv'},frost:{e:'aska',n:'vulkan'},helv:{w:'aska',n:'trask'},trask:{s:'helv',n:'oken'},oken:{s:'trask',w:'sjunken'},sjunken:{e:'oken',w:'himmel'},himmel:{e:'sjunken',s:'vulkan',w:'egypt'},vulkan:{n:'himmel',s:'frost',w:'borg'},borg:{e:'vulkan',n:'egypt'},egypt:{e:'himmel',s:'borg'}};
const WOPP={n:'s',s:'n',e:'w',w:'e'},WGW=3;// grindens halva bredd i rutor
const WOUT=new Set(Object.keys(WGR).filter(z=>z!=='stad'));
function wGate(Zn,d){const N=Zn.N;let c=Zn.z==='stad'?23:Math.floor(N/2);
 /* Egypten 420: grinden sitter mitt i segmentet mot grannen (nedre/östra halvan) */
 if(Zn.z==='egypt'&&(d==='e'||d==='s'))c=315;
 return d==='n'||d==='s'?{x:c,y:d==='n'?0:N-1}:{x:d==='w'?0:N-1,y:c}}
/* ---------- delat kantband: samma terräng på båda sidor om en delad kant ---------- */
// Båda zonerna räknar fram samma band från det sorterade zonparet — ingen zon behöver
// läsa grannens karta vid generering. Vatten möter vatten, land möter land, inga murar
// precis vid övergången. Vatten bara där ingen sida är lava och minst en sida har vatten;
// annars land. Vägen vid mitten hålls som land så den når fram till gränsen. Bandet går
// efter vägarna i wCarveGates, så det skriver även över hörn där murbygget annars hade
// klippt sönder landremsan — och wOpenEdges strandrör sedan bara rutor som fortfarande
// är mur, så bandet överlever dit.
const WBAND=12;
/* fiskeställen som tappat sitt vatten när kantbandet skrevs över (v175) flyttas till närmaste strand — annars hamnar flötet vid fötterna (fishBobber hittar inget vatten inom strålen/fallbacken). Ställen utan strand inom 80 rutor tas bort. */
function fixFishSpots(Zn){const N=Zn.N,M=Zn.M,t=(x,y)=>x<0||y<0||x>=N||y>=N?1:M[y*N+x];
 const shore=(x,y)=>t(x,y)===0&&(t(x+1,y)===3||t(x-1,y)===3||t(x,y+1)===3||t(x,y-1)===3);
 const seen=new Set();
 for(const f of Zn.fish){const tx=Math.floor(f.x/T),ty=Math.floor(f.y/T);
  if(shore(tx,ty)){seen.add(ty*N+tx);continue}
  let found=null;const q=[[tx,ty,0]],vis=new Set([ty*N+tx]);
  for(let h=0;h<q.length&&!found;h++){const [x,y,d]=q[h];if(d>=80)continue;
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=ny*N+nx;
    if(nx<1||ny<1||nx>=N-1||ny>=N-1||vis.has(k))continue;vis.add(k);
    if(shore(nx,ny)&&!seen.has(k)){found=[nx,ny];break}q.push([nx,ny,d+1])}}
  if(found&&!seen.has(found[1]*N+found[0])){f.x=(found[0]+.5)*T;f.y=(found[1]+.5)*T;seen.add(found[1]*N+found[0])}
  else f._dry=1}
 Zn.fish=Zn.fish.filter(f=>!f._dry)}
function wEdgeBand(Zn){const z=Zn.z,G=WGR[z];if(!G)return;const N=Zn.N,M=Zn.M;
 const side=(d,k,j)=>d==='n'?[k,j]:d==='s'?[k,N-1-j]:d==='w'?[j,k]:[N-1-j,k];
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=v};
 const c=Math.floor(N/2);
 for(const d of ['n','s','e','w']){const to=G[d];if(!to||to==='stad'||z==='stad'||z==='egypt'||to==='egypt')continue;
  const water=!WLAVA.has(z)&&!WLAVA.has(to)&&(palOf(z).wat||palOf(to).wat);
  let sd=hash([z,to].sort().join('|')+':kantband');
  const rnd=()=>{sd=Math.imul(sd^sd>>>15,2246822507)^Math.imul(sd^sd>>>13,3266489909);return((sd>>>0)%1000)/1000};
  let left=0,depth=0;
  for(let k=0;k<N;k++){let w=0;
   if(left>0){left--;depth=Math.max(2,Math.min(8,depth+(rnd()<.5?-1:1)));w=depth}
   else if(water&&rnd()<.012){depth=3+((rnd()*5)|0);left=8+((rnd()*16)|0);w=depth}
   if(Math.abs(k-c)<=5||k<WBAND||k>=N-WBAND)w=0; // vägen + hörnen (där 3 zoner möts) är alltid land
   if(typeof BOAT_EDGE!=='undefined'&&BOAT_EDGE[z+'|'+d]&&Math.abs(k-c)<=2)w=99; // v222 · kanalen fortsätter genom kantbandet (vatten hela bandet)
   for(let j=0;j<WBAND;j++){const [x,y]=side(d,k,j);set(x,y,j<w?3:0)}}}}
function wCarveGates(Zn){const z=Zn.z,G=WGR[z];if(!G)return;const N=Zn.N,M=Zn.M;Zn.exits=[];let sd=hash(z+':kant');const rnd=()=>{sd=Math.imul(sd^sd>>>15,2246822507)^Math.imul(sd^sd>>>13,3266489909);return((sd>>>0)%1000)/1000};
 /* v237 · vägen (disk) får inte skriva över kanalen — båtens ben går centrum↔grind längs samma linje som vägen */
 const set=(x,y,v)=>{if(x>=0&&y>=0&&x<N&&y<N)M[y*N+x]=v},disk=(x0,y0,r)=>{for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r){const X=x0+x,Y=y0+y;if(X>0&&Y>0&&X<N-1&&Y<N-1&&!(Zn.canal&&Zn.canal.has(Y*N+X)))M[Y*N+X]=0}};
 const side=(d,k,j)=>d==='n'?[k,j]:d==='s'?[k,N-1-j]:d==='w'?[j,k]:[N-1-j,k];
 for(const d of ['n','s','e','w']){const to=G[d],full=to&&to!=='stad'&&z!=='stad'&&z!=='egypt'&&to!=='egypt';
  if(full){// helt öppen kant mot grannzonen
   for(let k=0;k<N;k++)for(let j=0;j<3;j++){const [x,y]=side(d,k,j);set(x,y,0)}
   for(let k=2;k<N-2;k++){if(rnd()<.06){const [x,y]=side(d,k,4+(rnd()*6|0));disk(x,y,1+(rnd()*2|0))}}
   Zn.exits.push({d,to,c:Math.floor(N/2),full:1})}
  else if(to&&(z==='egypt'||to==='egypt')){// v659 · segmentkant mot Egypten: öppen längs hela grannsegmentet, ingen mur (Robin: mur runt kartorna runt om)
   const lo=z==='egypt'?210:0,hi=z==='egypt'?N:210;let th=2;
   for(let k=0;k<N;k++){th+=rnd()<.5?-1:1;th=Math.max(1,Math.min(5,th));
    if(k>=lo&&k<hi){for(let j=0;j<12;j++){const [x,y]=side(d,k,j);if(M[y*N+x]===1||M[y*N+x]===2)set(x,y,0)}} // öppen landremsa som kantbandet på fulla kanter, vatten/kanal orört
    else for(let j=0;j<th;j++){const [x,y]=side(d,k,j);set(x,y,1)}} // ytterdelen: mur som wOpenEdges gör strand av
   Zn.exits.push({d,to,c:z==='egypt'?315:105,seg:[lo,hi]})}
  else{// mur eller naturlig gräns
   let th=2;for(let k=0;k<N;k++){if(z!=='stad'){th+=rnd()<.5?-1:1;th=Math.max(1,Math.min(5,th))}else th=1;for(let j=0;j<th;j++){const [x,y]=side(d,k,j);set(x,y,1)}}
   if(to){const g=wGate(Zn,d);for(let k=-WGW;k<=WGW;k++)for(let j=0;j<6;j++){const [x,y]=d==='n'||d==='s'?side(d,g.x+k,j):side(d,g.y+k,j);set(x,y,0)}Zn.exits.push({d,to,c:d==='n'||d==='s'?g.x:g.y})}}}
 // vägar från mitten till grannarna
 for(const d in G){if(z==='stad'){const g=wGate(Zn,d);for(let y=48;y<N-1;y++)for(let x=g.x-2;x<=g.x+2;x++)if(M[y*N+x]===1)M[y*N+x]=0;continue}
  const C=Zn.C,g=wGate(Zn,d),ex=d==='w'?3:d==='e'?N-4:g.x,ey=d==='n'?3:d==='s'?N-4:g.y,ns=Math.round(Math.hypot(ex-C,ey-C)*1.3);for(let s2=0;s2<=ns;s2++){const t=s2/ns;disk(Math.round(C+(ex-C)*t+Math.sin(t*7+d.charCodeAt(0))*4*(1-t)),Math.round(C+(ey-C)*t+Math.cos(t*6+d.charCodeAt(0))*4*(1-t)),2)}}
 // delat kantband över gränsen (efter vägarna, före skyltar/minikarta)
 wEdgeBand(Zn);
 fixFishSpots(Zn); // ställen som tappat sitt vatten i bandet flyttas till närmaste strand
 Zn.portals=Zn.portals.filter(p=>!(WOUT.has(p.to)||(z!=='stad'&&p.to==='stad')));
 Zn.labels=Zn.labels||[];for(const e of Zn.exits){const g=wGate(Zn,e.d),off=7,lx=e.d==='w'?off:e.d==='e'?N-1-off:g.x,ly=e.d==='n'?off:e.d==='s'?N-1-off:g.y;Zn.labels.push({x:(lx+.5)*T,y:(ly+.5)*T-30,t:(e.d==='n'?'↑ ':e.d==='s'?'↓ ':e.d==='w'?'← ':'→ ')+ZN[e.to]+(ZLV[e.to]?' · nv '+ZLV[e.to][0]+'–'+ZLV[e.to][1]:'')})}
 try{zeMini(Zn)}catch(e){}}
{const _gzW=genZone;genZone=function(z){const Zn=_gzW(z);try{if(WGR[z])wCarveGates(Zn)}catch(e){repErr&&repErr('wCarveGates '+e.message,z)}try{boatCarve(Zn)}catch(e){repErr&&repErr('boatCarve '+e.message,z)}return Zn}}
let wExitCd=0;
function wEdgeTick(dt){if(!hero||!Z||!Z.exits||P.dead>0||chan||(typeof ZE!=='undefined'&&ZE.on))return;wExitCd-=dt;if(wExitCd>0)return;const N=Z.N,tx=P.x/T,ty=P.y/T;
 for(const e of Z.exits){const along=e.d==='n'||e.d==='s'?tx:ty;if(e.seg){if(along<e.seg[0]||along>=e.seg[1])continue}else if(!e.full&&Math.abs(along-(e.c+.5))>WGW+1)continue;
  const out=e.d==='n'?ty<1.4:e.d==='s'?ty>N-1.4:e.d==='w'?tx<1.4:tx>N-1.4;if(!out)continue;
  const Zt=getZone(e.to),od=WOPP[e.d],gx=(Zt.exits||[]).find(x=>x.d===od);if(!gx)continue;const Nt=Zt.N,inw=4;
  const a2=e.full&&gx.full?along*Nt/N:gx.c+.5+(along-(e.c+.5));
  let x,y;if(od==='n'){x=a2;y=inw}else if(od==='s'){x=a2;y=Nt-1-inw}else if(od==='w'){x=inw;y=a2}else{x=Nt-1-inw;y=a2}
  const s=openSpot(Zt,x*T,y*T)||{x:x*T,y:y*T};wExitCd=1.5;const mounted=P.mounted;travel(e.to,{x:s.x,y:s.y});if(mounted&&!P.mounted)P.mounted=true;
  msg('Du går in i '+ZN[e.to]+(ZLV[e.to]?' · nivå '+ZLV[e.to][0]+'–'+ZLV[e.to][1]:''));return}}
{const _updW=update;update=function(dt,now){_updW(dt,now);try{wEdgeTick(dt)}catch(e){}}}
/* v222 · Färjan: båtens läge är en ren funktion av väggklockan (boatAt i 1-grund.js),
   samma för alla klienter — ingen server-state. BOAT_T kan sättas i test för att styra klockan. */
const BOATS=[{i:0,z:null,x:0,y:0,hd:0,dwell:false},{i:1,z:null,x:0,y:0,hd:0,dwell:false},{i:2,z:null,x:0,y:0,hd:0,dwell:false}];
function boatNow(){return(typeof BOAT_T!=='undefined'&&BOAT_T)?BOAT_T:Date.now()}
function boatTick(dt){if(!hero||!Z)return;
 for(const b of BOATS){const s=boatAt(boatNow(),b.i);b.z=s.z;b.x=s.x;b.y=s.y;b.hd=s.hd;b.dwell=s.dwell}
 if(!P.boat)return;const b=BOATS[P.boat.i];if(!b)return;
 if(b.z!==Z.z){travel(b.z,{x:b.x,y:b.y});return}
 let mx=0,my=0;if(joy){mx=joy.dx/56;my=joy.dy/56}
 if(keys.has('a')||keys.has('arrowleft'))mx-=1;if(keys.has('d')||keys.has('arrowright'))mx+=1;if(keys.has('w')||keys.has('arrowup'))my-=1;if(keys.has('s')||keys.has('arrowdown'))my+=1;
 const ml=Math.hypot(mx,my);if(ml>1){mx/=ml;my/=ml}
 P.boat.ox=Math.max(-30,Math.min(30,P.boat.ox+mx*60*dt));P.boat.oy=Math.max(-30,Math.min(30,P.boat.oy+my*60*dt));
 P.x=b.x+P.boat.ox;P.y=b.y+P.boat.oy;if(ml>.2){P.face=Math.atan2(my,mx);P.walk+=dt*8}}
function boatNear(){if(!hero||!Z||P.boat)return null;let best=null,bd=1e9;
 for(const b of BOATS){if(b.z!==Z.z)continue;const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<bd){bd=d;best=b}}
 return best&&bd<160?best:null}
function boardBoat(){const b=boatNear();if(!b)return;if(P.mounted)toggleMount();
 P.boat={i:b.i,ox:Math.max(-30,Math.min(30,P.x-b.x)),oy:Math.max(-30,Math.min(30,P.y-b.y))};
 addChat('s','System','Du gick ombord på '+BOAT_ROUTES[b.i].n+'.')}
function disembarkBoat(){if(!P.boat)return;const s=(typeof openSpot==='function')?openSpot(Z,P.x,P.y):null;
 if(s){P.x=s.x;P.y=s.y}else{P.x+=40}
 P.boat=null;addChat('s','System','Du gick iland.')}
function boatCarve(Zn){if(!Zn||!Zn.M)return;const N=Zn.N,M=Zn.M;Zn.canal=Zn.canal||new Set();Zn.labels=Zn.labels||[];
 const wet=(x0,x1,y0,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){M[y*N+x]=3;Zn.canal.add(y*N+x)}};
 /* v241 · Kronstad: EN kanal — Dammen rakt söderut, sedan västerut till södra öppningen vid x=36
    (den gamla hamnbassängen vid x=20–26 och kanalen längs kanten är borta: det var dubbelhamnarna, #70) */
 if(Zn.z==='stad'){wet(49,53,62,71);wet(34,53,67,71)}
 /* Glödängarnas mynning mot staden: samma bredd och läge som Kronstads kanal (x 34–38 ↔ 103–107) */
 if(Zn.z==='aska')wet(103,107,0,14);
 /* v241 · rund bassäng vid varje kurva/stopp ute i världen (r≈3,4) — båtarna går i var sin fil och
    innerhörnet i kurvan hamnade annars på land */
 if(Zn.z!=='stad')for(const R of BOAT_ROUTES)for(const l of R.legs){if(l.z!==Zn.z)continue;for(const p of l.pts){if(p[0]<3||p[1]<3||p[0]>N-4||p[1]>N-4)continue;
  for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++)if(dx*dx+dy*dy<=12){const x=p[0]+dx,y=p[1]+dy;if(x>0&&y>0&&x<N-1&&y<N-1){M[y*N+x]=3;Zn.canal.add(y*N+x)}}}}
 /* v659 · kanalen ska vara vatten hela vägen ut genom kanten: grind- och
    segmentremsorna ovan skriver land över mynningen (borg norr/egypt söder) */
 for(const R of BOAT_ROUTES)for(const l of R.legs){if(l.z!==Zn.z)continue;
  for(const q of [l.pts[0],l.pts[l.pts.length-1]]){ /* mynning genom yttersta raderna */
   if(q[1]>=N-1)wet(q[0]-2,q[0]+2,N-3,N-1);else if(q[1]<=0)wet(q[0]-2,q[0]+2,0,2);
   else if(q[0]>=N-1)wet(N-3,N-1,q[1]-2,q[1]+2);else if(q[0]<=0)wet(0,2,q[1]-2,q[1]+2)}}
 for(const i of Zn.canal)M[i]=3;
 /* v660 · Egyptens arena-ring återställs sist (postGen-karvningar och
    floden får inte öppna luckor i muren; portarna N/Ö/S/V förblir öppna) */
 if(Zn.z==='egypt'&&Zn.egyptArena){const AC=210,AR=34;
  for(let y=AC-AR-2;y<=AC+AR+2;y++)for(let x=AC-AR-2;x<=AC+AR+2;x++){
   const d=Math.hypot(x-AC,y-AC),gate=Math.abs(x-AC)<4||Math.abs(y-AC)<4;
   if(d<AR-1&&M[y*N+x]===3)M[y*N+x]=0;
   else if(d>=AR-1&&d<AR+1.4&&!gate)M[y*N+x]=1}}
 /* bryggor + skyltar bara vid ben med uppehåll (dw>0) — det är stoppen. Idempotent: körs den igen
    (eller har något redan lagt in en bryggskylt) blir det ändå bara en brygga per stopp. */
 Zn.docks=[];Zn.labels=Zn.labels.filter(l=>!(l.t&&l.t.indexOf('Brygga · ')===0));
 for(let bi=0;bi<BOAT_ROUTES.length;bi++){const R=BOAT_ROUTES[bi];
  for(const l of R.legs){if(l.z!==Zn.z||!l.dw)continue;const p=l.pts[0],dx=(p[0]+.5)*T,dy=(p[1]+.5)*T;
   const ex=Zn.docks.find(d=>Math.hypot(d.x-dx,d.y-dy)<24*4);
   if(ex){if(ex.lb.t.indexOf(R.n)<0)ex.lb.t+=' + '+R.n;continue}
   const lb={x:dx,y:dy-40,t:'Brygga · '+R.n};Zn.docks.push({x:dx,y:dy,n:R.n,bi,lb});Zn.labels.push(lb)}}
 boatClearCanal(Zn)}
/* v241 · inget får stå i kanalen: facklor i vattnet tas bort, waypoints/läger/fiskeplatser flyttas till torrt */
function boatClearCanal(Zn){const C=Zn.canal;if(!C||!C.size)return;const N=Zn.N,on=o=>o&&C.has(Math.floor(o.y/T)*N+Math.floor(o.x/T));
 if(Array.isArray(Zn.torches))Zn.torches=Zn.torches.filter(t=>t.ze||!on(t));
 for(const t of ['wps','camps','nodes','chests','decor'])if(Array.isArray(Zn[t]))for(const o of Zn[t])if(on(o)){const s=typeof openSpot==='function'?openSpot(Zn,o.x,o.y):null;if(s&&!on(s)){o.x=s.x;o.y=s.y}}}
/* v241 · kartändringar från molnet (zeApply) får inte måla land över kanalen — då åkte båten på torra rutor */
{const _zeB=zeApply;zeApply=function(Zn,d){_zeB(Zn,d);try{if(Zn&&Zn.canal&&Zn.canal.size){let ch=0;for(const i of Zn.canal)if(Zn.M[i]!==3){Zn.M[i]=3;ch=1}if(ch)zeMini(Zn)}}catch(e){}}}
{const _updB=update;update=function(dt,now){_updB(dt,now);try{boatTick(dt)}catch(e){if(typeof repErr==='function')repErr('boatTick: '+(e&&e.message||e),'boat')}}}
/* nya namn och ny världskarta */
Object.assign(ZN,{aska:'Glödängarna',frost:'Rimdalen',helv:'Brandgapet',trask:'Dimmyren',oken:'Sandhavet',sjunken:'Djupvikens ruiner',himmel:'Molntopparna',vulkan:'Eldfjället',borg:'Isborgen'});
{const col=c=>150+c*250,row=r=>110+r*220;Object.assign(WM,{stad:[col(2),row(1)],aska:[col(2),row(2)],frost:[col(1),row(2)],helv:[col(3),row(2)],trask:[col(3),row(1)],oken:[col(3),row(0)],sjunken:[col(2),row(0)],himmel:[col(1),row(0)],vulkan:[col(1),row(1)],borg:[col(0),row(1)],
 dung1:[785,455],raid:[505,232],bg:[795,232],raid2:[150,170],drake:[270,455]});
 WL.length=0;const seen=new Set();for(const a in WGR)for(const d in WGR[a]){const b=WGR[a][d],k=[a,b].sort().join('|');if(!seen.has(k)){seen.add(k);WL.push([a,b])}}}

/* ---------- ny världskarta: en sammanhängande målad karta ---------- */
const WGP={egypt:[0,0],himmel:[2,1],sjunken:[3,1],oken:[4,1],borg:[1,2],vulkan:[2,2],stad:[3,2],trask:[4,2],frost:[2,3],aska:[3,3],helv:[4,3]},WCS=260,WCOLS=5,WROWS=4;
const WSPAN={egypt:[2,2]};const wmSpan=z=>WSPAN[z]||[1,1];
const WINST={raid:'Ärkedemonens sal',dung1:'Valvets djup',raid2:'Isdrottningens palats',drake:'Nidhöggs näste',bg:'Slagfältet'};
function wmCellAt(px,py){const c=Math.floor(px/WCS),r=Math.floor(py/WCS);for(const z in WGP){const [sc,sr]=wmSpan(z);if(c>=WGP[z][0]&&c<WGP[z][0]+sc&&r>=WGP[z][1]&&r<WGP[z][1]+sr)return z}return null}
function wmToWorld(z,px,py){const [c,r]=WGP[z],[sc,sr]=wmSpan(z),u=(px-c*WCS)/(WCS*sc),v=(py-r*WCS)/(WCS*sr);if(z==='stad'){const s=72/210,o=(1-s)/2;return{x:((u-o)/s)*72*T,y:((v-o)/s)*72*T}}const N=getZone(z).N;return{x:u*N*T,y:v*N*T}}
function wmFromWorld(z,x,y){const [c,r]=WGP[z],[sc,sr]=wmSpan(z);if(z==='stad'){const s=72/210,o=(1-s)/2;return[c*WCS+(o+x/(72*T)*s)*WCS,r*WCS+(o+y/(72*T)*s)*WCS]}const N=getZone(z).N;return[c*WCS+x/(N*T)*WCS*sc,r*WCS+y/(N*T)*WCS*sr]}
// pergamentkarta i WoW-stil: guldgult land, kluddigt hav och brun kust
let WMP=null;
/* v598: cachen är permanent per storlek. Förut gick den ut efter 60 s och nollställdes
   vid stängning (v383), så pergamentet regenererades synkront (1-3 s frysning) vid
   varje öppning och en gång i minuten medan kartan var öppen. En 1040x780-canvas
   (~3 MB) kvar i minnet är billigare än frysningen; mellan-canvasarna släpps av GC. */
function wmParch(Wd,Hd){if(WMP&&WMP.k===Wd+'x'+Hd+'v677')return WMP.c;const mkC=()=>{const c=document.createElement('canvas');c.width=Wd;c.height=Hd;return c};
 const src=mkC();{const x=src.getContext('2d');
 // land
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 for(const z in WGP){const [c,r]=WGP[z],X0=c*WCS,Y0=r*WCS;
  if(z==='stad'){const a=getZone('aska');x.drawImage(a.mm,0,0,a.N,a.N*.35,X0,Y0,WCS,WCS);x.fillStyle='rgba(60,48,36,.55)';x.fillRect(X0,Y0,WCS,WCS);
   const s=72/210*WCS,o=(WCS-s)/2,zs=getZone('stad');x.strokeStyle='#8a6a44';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(X0+o+23.5/72*s,Y0+o+s);x.quadraticCurveTo(X0+WCS*.45,Y0+WCS*.85,X0+WCS/2,Y0+WCS);x.stroke();
   x.save();x.shadowColor='#000';x.shadowBlur=12;x.drawImage(zs.mm,X0+o,Y0+o,s,s);x.restore();x.strokeStyle='#d9a441';x.lineWidth=3;x.strokeRect(X0+o,Y0+o,s,s);continue}
  const zn=getZone(z),[sc2,sr2]=wmSpan(z);x.drawImage(zn.mm,X0,Y0,WCS*sc2,WCS*sr2);
}
 // mjuk övergång mellan sammanhängande zoner: kartorna speglas en bit in i varandra
 for(const z in WGP){if(z==='stad')continue;const [c,r]=WGP[z],za=getZone(z),Na=za.N;for(const d of ['e','s']){const nb=WGR[z]&&WGR[z][d];if(!nb||nb==='stad'||!WGP[nb])continue;const zb=getZone(nb),Nb=zb.N,b=Math.max(4,Math.round(Na*.05)),pa=WCS/Na,pb=WCS/Nb;
  for(let i=0;i<b;i++){x.globalAlpha=.6*Math.pow(1-(i+.5)/b,1.2);
   if(d==='e'){const X=(c+1)*WCS,Y=r*WCS;x.drawImage(zb.mm,i,0,1,Nb,X-(i+1)*pa,Y,pa,WCS);x.drawImage(za.mm,Na-1-i,0,1,Na,X+i*pb,Y,pb,WCS)}
   else{const X=c*WCS,Y=(r+1)*WCS;x.drawImage(zb.mm,0,i,Nb,1,X,Y-(i+1)*pa,WCS,pa);x.drawImage(za.mm,0,Na-1-i,Na,1,X,Y+i*pb,WCS,pb)}}x.globalAlpha=1}}
}
 // landmask med ojämn kust
 const mk=mkC(),m=mk.getContext('2d');m.filter='blur('+Math.round(WCS*.13)+'px)';m.fillStyle='#fff';
 const cellHas=(c,r)=>Object.keys(WGP).some(z=>{const[sc,sr]=wmSpan(z);return c>=WGP[z][0]&&c<WGP[z][0]+sc&&r>=WGP[z][1]&&r<WGP[z][1]+sr});
 for(const z in WGP){const [c,r]=WGP[z],[sc3,sr3]=wmSpan(z);
  /* v677: kanterna anpassade — land dras in från ytterkanter/hav så kartan
     blir mindre fyrkantig med vatten runt; delade kanter förblir sammanhängande */
  const L=cellHas(c-1,r)?-1:34,R=cellHas(c+sc3,r)?1:-34,Tp=cellHas(c,r-1)?-1:34,Bt=cellHas(c,r+sr3)?1:-34;
  m.fillRect(c*WCS+L,r*WCS+Tp,WCS*sc3+R-L,WCS*sr3+Bt-Tp)}m.filter='none';
 const id=m.getImageData(0,0,Wd,Hd),d=id.data,rim=m.createImageData(Wd,Hd),rd=rim.data;
 const nz=(X,Y)=>Math.sin(X*.013+Math.sin(Y*.011)*2.2)*.9+Math.sin(Y*.016+Math.cos(X*.009)*2.6)*.9+Math.sin(X*.05+Y*.031)*.35+Math.sin((X-Y)*.12)*.15;
 for(let Y=0;Y<Hd;Y++)for(let X=0;X<Wd;X++){const k=(Y*Wd+X)*4,ed=Math.min(X,Y,Wd-1-X,Hd-1-Y)/(WCS*.22),a=d[k+3]/255*Math.min(1,ed*ed*(3-2*Math.min(1,ed))+.0),th=.5+nz(X,Y)*.2;const inL=a>th||a>.94,inR=inL||a>th-.07;d[k]=d[k+1]=d[k+2]=255;d[k+3]=inL?255:0;rd[k]=rd[k+1]=rd[k+2]=255;rd[k+3]=inR?255:0}
 m.putImageData(id,0,0);const rk=mkC();rk.getContext('2d').putImageData(rim,0,0);
 // kustband för havets streck
 const band=mkC(),bg=band.getContext('2d');bg.filter='blur('+Math.round(WCS*.16)+'px)';bg.drawImage(mk,0,0);bg.filter='none';
 const o=mkC(),x=o.getContext('2d');
 // vatten runt landet (v677)
 const pg=x.createLinearGradient(0,0,Wd,Hd);pg.addColorStop(0,'#2a6a7e');pg.addColorStop(.5,'#1d5064');pg.addColorStop(1,'#123a4c');x.fillStyle=pg;x.fillRect(0,0,Wd,Hd);
 for(let i=0;i<260;i++){const cx=Math.random()*Wd,cy=Math.random()*Hd,r=14+Math.random()*46;
  x.strokeStyle='rgba(190,230,240,'+(.05+Math.random()*.1)+')';x.lineWidth=1.6;x.beginPath();
  x.arc(cx,cy,r,Math.PI*.15,Math.PI*.55);x.stroke();
  x.beginPath();x.arc(cx+r*.7,cy+5,r*.6,Math.PI*.15,Math.PI*.55);x.stroke()}
 for(let i=0;i<50;i++){const cx=Math.random()*Wd,cy=Math.random()*Hd,r=20+Math.random()*90,gr=x.createRadialGradient(cx,cy,0,cx,cy,r);gr.addColorStop(0,'rgba(10,40,55,'+(.05+Math.random()*.08)+')');gr.addColorStop(1,'rgba(10,40,55,0)');x.fillStyle=gr;x.fillRect(cx-r,cy-r,r*2,r*2)}
 // havets streck nära kusten
 const ht=mkC(),h=ht.getContext('2d');h.strokeStyle='rgba(220,245,250,.55)';h.lineWidth=1.5;for(let Y=3;Y<Hd;Y+=6){h.beginPath();let X=0;while(X<Wd){const L=20+Math.random()*60;h.moveTo(X,Y+Math.random());h.lineTo(X+L,Y+Math.random());X+=L+4+Math.random()*10}h.stroke()}
 h.globalCompositeOperation='destination-in';h.drawImage(band,0,0);h.drawImage(band,0,0);h.globalCompositeOperation='destination-out';h.drawImage(rk,0,0);x.drawImage(ht,0,0);
 // kustlinje: mörk rand och mjuk skugga
 x.save();x.shadowColor='rgba(60,35,10,.7)';x.shadowBlur=14;const rc=mkC(),r2=rc.getContext('2d');r2.drawImage(rk,0,0);r2.globalCompositeOperation='source-in';r2.fillStyle='#5a3a1a';r2.fillRect(0,0,Wd,Hd);x.drawImage(rc,0,0);x.restore();
 // land: zonernas detaljer tonade i guld
 const ld=mkC(),l=ld.getContext('2d');l.filter='blur(2px)';l.drawImage(src,0,0);l.filter='none';l.globalCompositeOperation='color';l.fillStyle='#d8a548';l.fillRect(0,0,Wd,Hd);
 l.globalCompositeOperation='screen';l.fillStyle='rgba(150,105,40,.55)';l.fillRect(0,0,Wd,Hd);l.globalCompositeOperation='soft-light';l.fillStyle='#f0c060';l.fillRect(0,0,Wd,Hd);
 l.globalCompositeOperation='source-over';l.globalAlpha=.42;l.fillStyle='#dcaa4e';l.fillRect(0,0,Wd,Hd);l.globalAlpha=1;const lg=l.createRadialGradient(Wd/2,Hd/2,0,Wd/2,Hd/2,Math.max(Wd,Hd)*.6);lg.addColorStop(0,'rgba(255,225,140,.22)');lg.addColorStop(1,'rgba(160,100,30,.18)');l.fillStyle=lg;l.fillRect(0,0,Wd,Hd);
 l.globalCompositeOperation='destination-in';l.drawImage(mk,0,0);x.drawImage(ld,0,0);
 // ljus kant innanför kusten
 const ie=mkC(),ig=ie.getContext('2d');ig.filter='blur(5px)';ig.drawImage(band,0,0);ig.filter='none';ig.globalCompositeOperation='source-in';ig.fillStyle='rgba(120,70,20,.0)';ig.fillRect(0,0,Wd,Hd);
 WMP={k:Wd+'x'+Hd+'v677',c:o};return o}
function drawWorldMap2(x,Wd,Hd){const tm=performance.now()/1000;
 /* v598: om pergamentgenereringen kastar (canvasminne på iPhone) ska kartan ändå
    synas med zoner/namn ovanpå en enkel bakgrund, inte som en tom ruta. Felet
    rapporteras så det syns i felloggen i stället för att sväljas. */
 try{x.drawImage(wmParch(Wd,Hd),0,0)}catch(e){
  if(typeof repErr==='function')repErr('Världskarta pergament: '+(e&&e.message||e),'karta');
  const pg=x.createLinearGradient(0,0,Wd,Hd);pg.addColorStop(0,'#cdb07a');pg.addColorStop(1,'#b8955c');
  x.fillStyle=pg;x.fillRect(0,0,Wd,Hd)}
 // svag skugga runt hela landet i stället för runt varje zon
 {const v=x.createRadialGradient(Wd/2,Hd/2,Math.min(Wd,Hd)*.3,Wd/2,Hd/2,Math.max(Wd,Hd)*.7);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.3)');x.fillStyle=v;x.fillRect(0,0,Wd,Hd)}
 // gränser mellan zoner
 x.setLineDash([6,6]);x.strokeStyle='rgba(90,55,20,.45)';x.lineWidth=1.5;for(const z in WGP){const [c,r]=WGP[z];for(const d of ['e','s']){const nb=WGR[z]&&WGR[z][d];const [c2,r2]=d==='e'?[c+1,r]:[c,r+1];const other=Object.keys(WGP).find(k=>WGP[k][0]===c2&&WGP[k][1]===r2);if(!other)continue;if(nb)continue;x.beginPath();if(d==='e'){x.moveTo((c+1)*WCS,r*WCS);x.lineTo((c+1)*WCS,(r+1)*WCS)}else{x.moveTo(c*WCS,(r+1)*WCS);x.lineTo((c+1)*WCS,(r+1)*WCS)}if(!nb){x.setLineDash([]);x.strokeStyle='rgba(20,12,8,.9)';x.lineWidth=6}x.stroke();x.setLineDash([6,6]);x.strokeStyle='rgba(90,55,20,.45)';x.lineWidth=1.5}}x.setLineDash([]);
 // ingångar till instanser
 const icon=(px,py,col,label)=>{x.save();x.translate(px,py);x.fillStyle=col;x.strokeStyle='#000';x.lineWidth=2;x.beginPath();x.moveTo(0,-9);x.lineTo(8,0);x.lineTo(0,9);x.lineTo(-8,0);x.closePath();x.fill();x.stroke();x.font='700 12px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeText(label,0,-13);x.fillStyle=col;x.fillText(label,0,-13);x.restore()};
 for(const z in WGP){const zn=getZone(z);for(const p of zn.portals)if(WINST[p.to]){const [px,py]=wmFromWorld(z,p.x,p.y);icon(px,py,PCOL[p.to]||'#fff',WINST[p.to])}
  for(const w of zn.wps||[])if(hero.wps.includes(w.id)){const [px,py]=wmFromWorld(z,w.x,w.y);x.fillStyle='#5ab0ff';x.strokeStyle='#000';x.lineWidth=2;x.beginPath();x.arc(px,py,4.5,0,7);x.fill();x.stroke()}}
 {const [c,r]=WGP.stad;icon(c*WCS+WCS*.84,r*WCS+WCS*.2,PCOL.bg||'#ff6a6a','Slagfältet')}
 // namn
 for(const z in WGP){const [c,r]=WGP[z],[sc4,sr4]=wmSpan(z),cx=c*WCS+WCS*sc4/2,cy=r*WCS+(z==='stad'?WCS*.17:WCS*sr4/2),col=PCOL[z]||'#e8d8b8',lv=ZLV[z]?'Nivå '+ZLV[z][0]+'–'+ZLV[z][1]:'Huvudstad';
  x.textAlign='center';x.font='800 '+(z==='stad'?20:19)+'px Cinzel,serif';x.lineWidth=6;x.strokeStyle='#000';x.strokeText(ZN[z],cx,cy);x.fillStyle=col;x.fillText(ZN[z],cx,cy);
  x.font='700 12px sans-serif';x.lineWidth=4;x.strokeText(lv,cx,cy+17);x.fillStyle='#f3e6c8';x.fillText(lv,cx,cy+17)}
 // världsbossen
 const wb=worldBoss();if(wb&&WGP[wb.z]){const [c,r]=WGP[wb.z];x.font='800 13px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeText('Jättedraken!',c*WCS+WCS/2,r*WCS+WCS/2+38);x.fillStyle='#ff5a3a';x.fillText('Jättedraken!',c*WCS+WCS/2,r*WCS+WCS/2+38)}
 // grupp och du
 const dot=(z,wx,wy,col,rr,label)=>{if(!WGP[z])return;const [px,py]=wmFromWorld(z,wx,wy);x.fillStyle=col;x.strokeStyle='#000';x.lineWidth=2.5;x.beginPath();x.arc(px,py,rr,0,7);x.fill();x.stroke();if(label){x.font='800 12px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeText(label,px,py-rr-4);x.fillStyle=col;x.fillText(label,px,py-rr-4)}};
 for(const m of partyPos())if(m.q)dot(m.q.z,m.q.x,m.q.y,'#8fd0ff',6,m.n);
 const here=Z.z.startsWith('hus:')||Z.z==='ghall'||Z.z.startsWith('hem:')?'stad':Z.z;if(WGP[here]){const hx=here===Z.z?P.x:36*T,hy=here===Z.z?P.y:36*T;const [px,py]=wmFromWorld(here,hx,hy);x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;x.beginPath();x.arc(px,py,14,0,7);x.stroke();dot(here,hx,hy,'#ffffff',7,'Du')}
 // kompass
 x.save();x.translate(WCS/2,WCS*3.5);x.strokeStyle='#5a3a1a';x.fillStyle='#5a3a1a';x.lineWidth=2;x.beginPath();x.arc(0,0,34,0,7);x.stroke();for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(0,-40);x.lineTo(6,-7);x.lineTo(-6,-7);x.closePath();x.fill()}x.font='800 15px Cinzel,serif';x.textAlign='center';x.fillText('N',0,-46);x.restore();
 x.save();x.translate(WCS*3.5,WCS/2);x.font='700 italic 22px Cinzel,serif';x.textAlign='center';x.fillStyle='rgba(80,48,18,.75)';x.fillText('Mörkervalv',0,0);x.font='600 13px sans-serif';x.fillText('Nordhavet',0,24);x.restore()}
{const _mapW=PANELS.map;PANELS.map=T2=>{if(mapTab!=='varld')return _mapW(T2);T2.textContent='Karta';pnlB.append(tabs(mapTab,[['zon',ZN[Z.z]||'Zonen'],['varld','Världen'],['wp','Waypoints']],k=>mapTab=k));
 const Wd=WCS*WCOLS,Hd=WCS*WROWS,c=el('canvas',{width:Wd,height:Hd,style:'width:100%;max-width:1040px;max-height:calc(100dvh - 140px);object-fit:contain;display:block;margin:0 auto;border-radius:10px;border:2px solid #6b5230;cursor:pointer'});pnlB.append(c);
 /* v598: rita direkt bara om pergamentet redan finns i cache. Annars platshållare
    + ritning nästa frame, så trycket svarar direkt i stället för att frysa
    skärmen under genereringen (dubbeltryck under frysningen köades och stängde
    panelen igen). Fel i ritningen fångas här så wrapperkedjan (tillbaka-knapp,
    storleksfit, båttimerns omritning var 500:e ms) alltid körs — förut kastade
    ett ritfel genom hela PANELS.map och lämnade flikar + tom ruta utan återförsök. */
 const drawMap=()=>{try{drawWorldMap2(c.getContext('2d'),Wd,Hd)}catch(e){
   if(typeof repErr==='function')repErr('Världskarta ritning: '+(e&&e.message||e),'karta')}};
 if(WMP&&WMP.k===Wd+'x'+Hd+'v677')drawMap();
 else{const x0=c.getContext('2d');x0.fillStyle='#2a1e16';x0.fillRect(0,0,Wd,Hd);
  x0.font='800 30px Cinzel,serif';x0.textAlign='center';x0.fillStyle='#e8d8b8';
  x0.fillText('Ritar kartan …',Wd/2,Hd/2);
  requestAnimationFrame(()=>{if(c.isConnected&&pnlK==='map'&&mapTab==='varld')drawMap()})}
 c.onclick=e=>{const p=cpos(c,e,Wd,Hd),z=wmCellAt(p.x,p.y);if(!z)return;if(typeof isAdmin==='function'&&isAdmin()){const w=wmToWorld(z,p.x,p.y);if(z===Z.z){zoneTp(w.x,w.y);return}const Zt=getZone(z),s=openSpot(Zt,w.x,w.y);closePnl();travel(z,s?{x:s.x,y:s.y}:null);msg('Admin: teleporterade till '+ZN[z]);return}worldTp(z)};
 for(const [k,n] of Object.entries(WINST)){}
 pnlB.append(Pp(isAdmin()?'Admin: klicka var som helst på kartan för att teleportera exakt dit.':'Tryck på en zon för att resa till en upplåst waypoint där. Blå prickar är dina waypoints, romber är ingångar till dungeons och raider.','small','margin-top:6px;text-align:center'));
 if(isAdmin())pnlB.append(el('div',{className:'row'},Bt('🏝️ GM Island',()=>{closePnl();travel('gmo')},'gold')))}}

