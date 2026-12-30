/* Mörkervalv · valvspawn.js — delad spawn/fångst för vilda valvmonster
   (del 3, 2026-12-30). Ren registerlogik utan DOM/Firebase så den kan
   testas med två mock-klienter i Node (verktyg/test-valvspawn.mjs).

   Modellen (ingen server, ingen extra kostnad):
   - Ett Firestore-dokument per vildzon: event/valvspawn-<zon>
     (samma event/*-mönster och regler som Nilriket/demoninvasionen —
     ingen ny samling, ingen regeländring behövs).
   - Dokumentet är facit för VILKA vilda valvmonster som finns:
     {z, t, mons:[{i,sp,lv,x,y,a,b,e,st,by,bn,ct,o}]}
     st: 0=vild, 1=fångad, 2=död/flydd. b=född, e=går ut (ms).
   - Varje ändring (spawnförslag, fångst, död/flykt, förlängning)
     går genom bryggans acquire-lås + läs-ändra-skriv i
     valvmonster.js, så ändringarna serialiseras: först till kvarn,
     ingen dubbelfångst. Funktionerna här är rena: de tar dokumentet
     och returnerar {ok, reason, doc, entry, changed} utan att mutera
     indata. Den som förlorar en fångstkapplöpning får ok:false och
     reason:'taken' med vinnarens namn i entry.bn.
   - Position/liv under strid synkas INTE här (det vore dyrt i
     Firestore) utan via befintlig cid-synken (shareDmg/onMob +
     mpos/mhp i 11-start.js) med cid 'vs:<id>'. */
(function(root){
'use strict';
const TTL=240000;      /* vild livslängd, som gamla lokala städningen (240 s) */
const KEEP=120000;     /* avgjorda poster behålls så sena klienter ser utfallet */
const MAXMONS=24;      /* tak på dokumentstorlek */
const clone=o=>JSON.parse(JSON.stringify(o||null));
const num=(v,d)=>{const n=+v;return Number.isFinite(n)?n:(d||0)};

/* Tak per zon: solo som förut (2, blod-event 3), fler spelare i zonen
   ger fler delade vilda så alla har något i närheten — men taket är
   gemensamt, så totalen exploderar inte med spelarantalet. */
function capFor(peersInZone,blod){
 const base=Math.max(2,Math.min(8,2*(1+Math.max(0,peersInZone|0))));
 return blod?Math.min(12,Math.ceil(base*1.5)):base}

/* En post ur dokumentet är opålitlig indata (klientstyrd värld, samma
   förtroendenivå som event/nilriket): validera fälten innan den får
   bli ett monster. maxXY = zonens storlek i px (Z.N*T). */
function sane(e,now,maxXY){
 if(!e||typeof e!=='object')return null;
 const i=String(e.i||'').slice(0,32);
 const sp=num(e.sp)|0,lv=num(e.lv)|0;
 const x=num(e.x,NaN),y=num(e.y,NaN);
 const b=num(e.b),exp=num(e.e),st=num(e.st)|0;
 if(!/^[A-Za-z0-9_-]+$/.test(i))return null;
 if(sp<1||sp>151||lv<1||lv>60)return null;
 if(!Number.isFinite(x)||!Number.isFinite(y))return null;
 if(maxXY&&!(x>0&&y>0&&x<maxXY&&y<maxXY))return null;
 if(st<0||st>2)return null;
 /* tidsfönster: född nyligen, går ut inom rimlig framtid — annars
    kan en förfalskad post leva för evigt eller födas i framtiden */
 if(!(b>now-TTL-KEEP-60000&&b<now+300000))return null;
 if(!(exp>b&&exp<now+TTL+300000))return null;
 return{i,sp,lv,x:Math.round(x),y:Math.round(y),a:e.a?1:0,b,e:exp,st,
  by:String(e.by||'').slice(0,64),bn:String(e.bn||'').slice(0,24),
  ct:num(e.ct),o:String(e.o||'').slice(0,64)}}

/* Städa dokumentet: utgångna vilda och gamla avgjorda poster bort.
   Returnerar nytt dokument; changed säger om något faktiskt togs bort
   (så vi slipper skriva till Firestore i onödan). */
function prune(doc,now,zone){
 const src=doc&&Array.isArray(doc.mons)?doc.mons:[];
 const mons=[];
 for(const raw of src){
  const e=sane(raw,now,0);if(!e)continue;
  if(e.st===0&&e.e<=now)continue;
  if(e.st!==0&&e.ct&&e.ct<now-KEEP)continue;
  if(mons.some(m=>m.i===e.i))continue; /* dubbel id: första vinner */
  mons.push(e)}
 mons.sort((a,b)=>a.b-b.b);
 const kept=mons.slice(-MAXMONS);
 return{doc:{z:zone||(doc&&doc.z)||'',t:now,mons:kept},
  changed:kept.length!==src.length}}

const wildOf=doc=>(doc&&Array.isArray(doc.mons)?doc.mons:[]).filter(e=>e.st===0);

/* Spawnförslag: läggs bara till om zonens gemensamma tak inte är nått
   och id:t är nytt. Två klienter som föreslår samtidigt serialiseras
   av låset — den andra ser den förstas post och stoppas av taket. */
function propose(doc,cand,cap,now,zone){
 const p=prune(doc,now,zone),d=p.doc;
 const e=sane(Object.assign({},cand,{b:now,e:now+TTL,st:0,by:'',bn:'',ct:0}),now,0);
 if(!e)return{ok:false,reason:'bad',doc:d,changed:p.changed};
 if(d.mons.some(m=>m.i===e.i))return{ok:false,reason:'dup',doc:d,changed:p.changed};
 if(wildOf(d).length>=Math.max(1,cap|0))
  return{ok:false,reason:'cap',doc:d,changed:p.changed};
 d.mons.push(e);
 return{ok:true,reason:'',doc:d,entry:clone(e),changed:true}}

/* Fångstanspråk — själva först-till-kvarn-punkten. Bara en vild,
   outgången post kan fångas; vinnaren stämplas med uid+namn. Alla
   andra får reason:'taken' (eller 'gone') och ska INTE få monstret. */
function claim(doc,id,uid,name,now,zone){
 const p=prune(doc,now,zone),d=p.doc;
 const e=d.mons.find(m=>m.i===id);
 if(!e)return{ok:false,reason:'gone',doc:d,changed:p.changed};
 if(e.st!==0)return{ok:false,reason:'taken',doc:d,entry:clone(e),changed:p.changed};
 e.st=1;e.by=String(uid||'').slice(0,64);
 e.bn=String(name||'Någon').slice(0,24);e.ct=now;
 return{ok:true,reason:'',doc:d,entry:clone(e),changed:true}}

/* Död/flykt: samma anspråk som fångst fast st=2. Om någon redan
   fångat monstret ändras ingenting (fångsten vann kapplöpningen). */
function resolve(doc,id,uid,name,now,zone){
 const p=prune(doc,now,zone),d=p.doc;
 const e=d.mons.find(m=>m.i===id);
 if(!e)return{ok:false,reason:'gone',doc:d,changed:p.changed};
 if(e.st!==0)return{ok:false,reason:'taken',doc:d,entry:clone(e),changed:p.changed};
 e.st=2;e.by=String(uid||'').slice(0,64);
 e.bn=String(name||'').slice(0,24);e.ct=now;
 return{ok:true,reason:'',doc:d,entry:clone(e),changed:true}}

/* Förläng livslängden för ett monster som är i strid, så det inte
   går ut mitt i fighten hos andra klienter. Bara vilda poster. */
function extend(doc,id,now,zone){
 const p=prune(doc,now,zone),d=p.doc;
 const e=d.mons.find(m=>m.i===id);
 if(!e||e.st!==0)return{ok:false,reason:e?'taken':'gone',doc:d,changed:p.changed};
 if(e.e-now>90000)return{ok:true,reason:'fresh',doc:d,entry:clone(e),changed:p.changed};
 e.e=now+TTL;
 return{ok:true,reason:'',doc:d,entry:clone(e),changed:true}}

const VS={TTL,KEEP,MAXMONS,capFor,sane,prune,wildOf,propose,claim,resolve,extend};
if(typeof module!=='undefined'&&module.exports)module.exports=VS;
if(root)root.VS=VS;
})(typeof window!=='undefined'?window:null);
