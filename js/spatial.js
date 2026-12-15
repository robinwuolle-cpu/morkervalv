/* Mörkervalv · spatial — spatial hashing (Performance Update steg 3)
   Cellgrid (80 px) för monster, peers och loot + statiska zonlistor
   (dörrar/stationer/waypoints/kistor/fiskeplatser/NPC:er/noder/stånd).
   Ersätter linjära loopar i monster-separation (O(n²)), projektiler×mål,
   AoE, närmaste mål, pet/gruppbottar, loot-plock och interaktionsknappen.

   Kontrakt — mekanik/balans/räckvidd ändras INTE:
   - sphMobs(x,y,r) ger en ÖVERMÄNGD av {m i targets(): hypot(m.x-x,m.y-y) < r+m.r}
     (raidbossen BM först, precis som targets()). sphMobsOnly = samma utan BM
     (för loopar som förut gick över bara mobs). sphPeers(x,y,r) ger övermängd av
     {q i peers: hypot(q.x-x,q.y-y) < r+16}. sphLoot/sphStatic: hypot < r.
   - Kandidaterna kommer ALLTID i originalordning (array-/Map-ordning), så
     "första träffen vinner", närmaste-vinner vid lika avstånd och tak
     (t.ex. presence-synken) beter sig exakt som den linjära loopen.
   - Anroparen behåller sin exakta avstånds-/LOS-/tillståndskoll oförändrad;
     griden är bara ett kandidatfilter. Extra marginal (pad, normalt 56 px)
     täcker rörelse sedan senaste rebuild (knockback, separation,
     peer-interpolering). Loopar som kör direkt efter rebuild i update()
     skickar mindre pad (separation 24, projektiler 32, loot 8).
   - Aldrig långsammare än linjärt: små scener (<56 monster, <32 peers/loot)
     kör linjärt som förut, och frågor vars cellantal × beläggning uppskattas
     dyrare än en linjär scan faller tillbaka på hela listan. Mätt i
     mikrobenchmark (tät scen): griden vinner separation/projektiler från
     ~64 monster och uppåt; under det är linjärt redan mikrosekunder.
   - Rebuild: varje update() före separation/projektiler (sphRebuild i
     js/4-system.js), plus automatiskt vid zonbyte, ändrat antal
     monster/peers/loot (spawn/död/teleport via zonbyte/plock) eller
     >50 ms gammal grid (kast mellan frames). Döda monster ingår (separationen
     knuffade dem förut också; övriga loopar kollar m.dead som förut).
   - Returnerade arrayer är skrivskyddade för anroparen (iterera, mutera inte).
   Inga nya beroenden. SPH.stats räknar rebuilds/frågor/kandidater/fallbacks. */
const SPH={cell:80,pad:56,zone:null,t:-1e9,nM:-1,nP:-1,nL:-1,maxR:16,small:1,
 mGrid:new Map(),pGrid:new Map(),lGrid:new Map(),pAll:[],empty:[],
 mOcc:1,pOcc:1,lOcc:1,buf:new Int32Array(512),
 stats:{rebuild:0,query:0,cand:0,fallback:0}};
const sphKey=(cx,cy)=>(cx+1024)*8192+(cy+1024);
function sphBuild(list,grid,idx){
 grid.clear();
 const c=SPH.cell;
 for(let i=0;i<list.length;i++){
  const o=list[i];o[idx]=i;
  const k=sphKey(Math.floor(o.x/c),Math.floor(o.y/c));
  let a=grid.get(k);if(!a)grid.set(k,a=[]);
  a.push(o);
 }
 return list.length/Math.max(1,grid.size); /* beläggning: entiteter per upptagen cell */
}
function sphRebuild(){
 if(typeof mobs==='undefined'||typeof peers==='undefined')return;
 SPH.zone=(typeof Z!=='undefined'&&Z)?Z.z:null;
 SPH.t=performance.now();
 SPH.nM=mobs.length;SPH.nP=peers.size;SPH.nL=(typeof loot!=='undefined')?loot.length:0;
 SPH.small=(SPH.nM<56&&SPH.nP<32&&SPH.nL<32)?1:0;
 let mr=16;
 for(const m of mobs)if(m.r>mr)mr=m.r;
 if(typeof BM!=='undefined'&&BM&&BM.r>mr)mr=BM.r;
 if(typeof RAM!=='undefined')for(const k in RAM)if(RAM[k]&&RAM[k].r>mr)mr=RAM[k].r;
 if(typeof DM!=='undefined'&&DM&&DM.r>mr)mr=DM.r;
 SPH.maxR=mr;
 SPH.pAll=[...peers.values()];
 if(SPH.small){ /* linjärt läge: bara index behövs (separationens parordning) */
  for(let i=0;i<mobs.length;i++)mobs[i]._spi=i;
  for(let i=0;i<SPH.pAll.length;i++)SPH.pAll[i]._sppi=i;
  if(typeof loot!=='undefined')for(let i=0;i<loot.length;i++)loot[i]._spli=i;
 }else{
  SPH.mOcc=sphBuild(mobs,SPH.mGrid,'_spi');
  SPH.pOcc=sphBuild(SPH.pAll,SPH.pGrid,'_sppi');
  if(typeof loot!=='undefined')SPH.lOcc=sphBuild(loot,SPH.lGrid,'_spli');
 }
 SPH.stats.rebuild++;
}
function sphEnsure(){
 if(SPH.zone===((typeof Z!=='undefined'&&Z)?Z.z:null)
  &&typeof mobs!=='undefined'&&SPH.nM===mobs.length
  &&typeof peers!=='undefined'&&SPH.nP===peers.size
  &&(typeof loot==='undefined'||SPH.nL===loot.length)
  &&performance.now()-SPH.t<50)return;
 sphRebuild();
}
function sphQuery(grid,all,occ,x,y,r,expand,idx,pad){
 SPH.stats.query++;
 const R=r+expand+(pad==null?SPH.pad:pad),c=SPH.cell;
 const x0=Math.floor((x-R)/c),x1=Math.floor((x+R)/c);
 const y0=Math.floor((y-R)/c),y1=Math.floor((y+R)/c);
 const cells=(x1-x0+1)*(y1-y0+1);
 /* uppskattad gridkostnad (celluppslag + kandidater med sortering) mot linjär scan */
 if(cells*(1+occ*2)>all.length+24){SPH.stats.fallback++;return all}
 let buf=SPH.buf,n=0;
 for(let cx=x0;cx<=x1;cx++)for(let cy=y0;cy<=y1;cy++){
  const a=grid.get(sphKey(cx,cy));
  if(a)for(let i=0;i<a.length;i++){
   if(n>=buf.length){const nb=new Int32Array(buf.length*2);nb.set(buf);buf=SPH.buf=nb}
   buf[n++]=a[i][idx];
  }
 }
 if(!n)return SPH.empty;
 SPH.stats.cand+=n;
 const sub=buf.subarray(0,n);sub.sort(); /* typad numerisk sort = originalordning */
 const out=new Array(n);
 for(let i=0;i<n;i++)out[i]=all[sub[i]];
 return out;
}
/* monster som targets(): raidbossarna först när de lever (aldrig i griden —
   de är få entiteter och kollas direkt, så mobs-only-loopar slipper dem).
   OBS: nya raidsystemets bossar ligger i RAM (js/10-v11.js), inte i mobs,
   och Nidhögg i DM — utan dem här missade projektiler/närstrid/AoE/nearest
   bossarna helt (Robin 2026-12-15: hunter gjorde ingen skada i raids;
   i själva verket gjorde ingen klass det med basattack/baskill). */
function sphMobs(x,y,r,pad){
 sphEnsure();
 const cand=SPH.small?mobs:sphQuery(SPH.mGrid,mobs,SPH.mOcc,x,y,r,SPH.maxR,'_spi',pad);
 if(typeof Z==='undefined'||!Z)return cand;
 const R=r+SPH.maxR+(pad==null?SPH.pad:pad);let extra=null;
 if(Z.z==='raid'){
  if(typeof RAM!=='undefined')for(const k in RAM){const m=RAM[k];
   if(m&&!m.dead&&Math.hypot(m.x-x,m.y-y)<R)(extra=extra||[]).push(m)}
  if(typeof BM!=='undefined'&&BM&&!BM.dead&&Math.hypot(BM.x-x,BM.y-y)<R)
   (extra=extra||[]).push(BM);
 }else if(Z.z==='drake'&&typeof DM!=='undefined'&&DM&&!DM.dead
  &&Math.hypot(DM.x-x,DM.y-y)<R)(extra=extra||[]).push(DM);
 if(!extra)return cand;
 if(cand===SPH.empty)return extra;
 if(cand===mobs)return [...extra,...mobs];
 return [...extra,...cand];
}
function sphMobsOnly(x,y,r,pad){
 sphEnsure();
 return SPH.small?mobs:sphQuery(SPH.mGrid,mobs,SPH.mOcc,x,y,r,SPH.maxR,'_spi',pad);
}
function sphPeers(x,y,r,pad){
 sphEnsure();
 return SPH.small?SPH.pAll:sphQuery(SPH.pGrid,SPH.pAll,SPH.pOcc,x,y,r,16,'_sppi',pad);
}
function sphLoot(x,y,r,pad){
 sphEnsure();
 return SPH.small?loot:sphQuery(SPH.lGrid,loot,SPH.lOcc,x,y,r,0,'_spli',pad);
}
function sphMaxR(){sphEnsure();return SPH.maxR}
/* statiska zonlistor (interaktiva objekt): grid cachas per array-identitet,
   byggs om vid längdändring eller var 250:e ms (NPC:er vandrar långsamt,
   pad-marginalen täcker rörelsen däremellan) */
const sphStaticCache=new WeakMap();
function sphStatic(list,x,y,r){
 if(!list||!list.length)return SPH.empty;
 let e=sphStaticCache.get(list);
 const now=performance.now();
 if(!e||e.n!==list.length||now-e.t>250){
  e={n:list.length,t:now,grid:new Map(),occ:1};
  e.occ=sphBuild(list,e.grid,'_spsi');
  sphStaticCache.set(list,e);
 }
 return sphQuery(e.grid,list,e.occ,x,y,r,0,'_spsi');
}
