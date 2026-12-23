/* ===== Slagfältet som instans + WebRTC (Robin 2026-12-23, punkt 8) =====
   Före: Slagfältet (bg) var EN öppen zon — alla spelare i samma match,
   samma poängledare, obegränsad folkmassa, och RTC bara via öppna
   världens närmaste-mesh.
   Nu: varje match är en egen instans, samma mönster som raid-instanserna
   (v586): presence bär ri='bg#<id>', zonrummet blir rooms/z-bg_<id> i
   bryggan, spelare i annan match får effektiv zon 'bg#<id>' i onPeers och
   räknas då ingenstans som "här" (ritning, poängledare bgUpdate, PvP,
   heal/aggro). Poäng/vinst/ära räknas per match eftersom bgUpdate bara
   ser peers med q.z==='bg'. Events stämplas med ri av bryggan
   (window.__ri) och filtreras av riOk.
   Matchval vid inträde (ingen serverkö finns — valet görs ur den globala
   beaconen i rooms/main, som visar alla bg-spelares ri):
   1. Explicit instans (Res dit till vän/gruppmedlem) vinner.
   2. Gruppmedlem redan i en match: hela gruppen hamnar i samma match,
      även om den är full (gruppen hålls ihop, som raid).
   3. Annars den fullaste matchen under taket (20 spelare) — matcher
      fylls i stället för att spridas tunt; lika fulla avgörs på id så
      två samtidiga inträden väljer samma.
   4. Alla matcher fulla: ny överflödesmatch. Ingen match alls: en
      tidsfönster-match (bg#w<10-minutersfönster>) så två spelare som
      går in samtidigt utan att hinna se varandras beacon ändå möts.
   WebRTC: desired() i 11-start.js har en egen 'bg'-mesh (närmaste i
   samma match, grupp först, max 8 länkar, 1600/1900 px-hysteres);
   positioner + PvP-träffar + mob-events går direkt peer-till-peer när
   kanalen är öppen, Firebase-presence/events fortsätter parallellt som
   fallback. Gratis STUN, ingen TURN (kostnad ej godkänd) — spelare utan
   direktlänk stannar på Firebase, precis som arena/dungeon/öppen värld.
   Äldre klienter (utan ri) syns som bg utan instans och räknas in i
   matchen av nya klienter, men deras zon-events går till gamla rummet
   z-bg och når inte nya klienter förrän de laddar om (uppdateringsrutan
   ser till det) — samma övergång som dataminskning steg 1.
   Test: window.__bgInst() / __bgPick() i probe. */
var bgInst=null; /* {z:'bg',id:'bg#…'} medan man är i en match */
const BG_CAP=20;
const bgIdOk=id=>typeof id==='string'&&/^bg#[a-z0-9]{1,24}$/.test(id);
function bgCounts(){
 const c=new Map();
 try{for(const q of peers.values()){
  if(!q||q.bot||q.dummy||q.fake)continue;
  if((q.bz||q.z)!=='bg')continue;
  if(bgIdOk(q.ri))c.set(q.ri,(c.get(q.ri)||0)+1);
 }}catch(e){}
 return c;
}
function bgPick(o){
 o=o||{};
 if(bgIdOk(o.bgInst))return o.bgInst;
 /* gruppen hålls ihop: följ gruppmedlem som redan är i en match */
 try{
  if(typeof P!=='undefined'&&P.party&&Array.isArray(P.party.mem)){
   for(const x of P.party.mem){
    if(!x||x.p===myLab)continue;
    const q=peers.get(x.p);
    if(q&&(q.bz||q.z)==='bg'&&bgIdOk(q.ri))return q.ri;
   }
  }
 }catch(e){}
 const c=bgCounts();
 let best=null,bn=-1;
 for(const [id,n] of c){
  if(n>=BG_CAP)continue;
  if(n>bn||(n===bn&&best&&id<best)){best=id;bn=n}
 }
 if(best)return best;
 if(c.size)return 'bg#m'+hash('bg:'+(typeof myLab!=='undefined'?myLab:'me')+':'+Date.now()+':'+Math.random()).toString(36);
 return 'bg#w'+Math.floor(Date.now()/600000).toString(36);
}
(function(){
 try{
  const _travelBg=travel;
  travel=function(to,o){
   o=o||{};
   const wasBg=typeof Z!=='undefined'&&Z&&Z.z==='bg'&&bgInst;
   const id=to==='bg'?(wasBg&&!bgIdOk(o.bgInst)?bgInst.id:bgPick(o)):null;
   const r=_travelBg.apply(this,arguments);
   try{
    if(to==='bg'&&typeof Z!=='undefined'&&Z&&Z.z==='bg'){
     if(!bgInst||bgInst.id!==id){bgL=null;bgS=null;bgLast=null}
     bgInst={z:'bg',id};
     window.__ri=bgInst;
     const n=(bgCounts().get(id)||0)+1;
     msg('Slagfältet · match '+id.split('#')[1]+' · '+n+' spelare · först till 300 poäng vinner');
    }else{
     bgInst=null;
     window.__ri=(typeof raidInst!=='undefined')?raidInst:null;
    }
   }catch(e){}
   return r;
  };
 }catch(e){}
})();
window.__bgInst=()=>bgInst;
window.__bgPick=o=>bgPick(o||{});
window.__bgCounts=()=>Object.fromEntries(bgCounts());
