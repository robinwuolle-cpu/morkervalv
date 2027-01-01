/* Mörkervalv · valvmonster.js — 151 valvmonster (Robin 2026-12-24)
   50 evolutionskedjor × 3 stadier + 1 legendarisk = 151 arter.
   Alla arter ritas proceduralt i 18 vinklar (20° steg, samma projektion
   som drawMob18): kroppsplan × element × färger × drag (horn/öron/
   taggar/fläckar/vingar/ögon/kam/svans) ur ett deterministiskt frö,
   så varje art ser likadan ut hos alla och roterar korrekt fram/
   profil/bak — ögon bara mot betraktaren, svans bakom kroppen.
   Vilda valvmonster dyker upp i vildzonerna (zon- och nivåanpassade),
   är neutrala tills man slår dem, och fångas med valvklot via
   interaktionsknappen (svaga monster = högre chans). Egna monster
   bor i laget (max 6) + valvet, den aktiva följer med, slåss,
   får XP, levlar och evolverar (stadium 1 vid nivå 16, 2 vid 32).
   Andra spelare ser ditt aktiva valvmonster via look-paketet (lk.vmon).
   Sparas i hero.vmon (fixHero i js/2-regler.js validerar).
   Delad spawn/fångst (del 3): online är de vilda gemensamma via
   Firestore event/valvspawn-<zon> (js/valvspawn.js) — alla i zonen
   ser samma vilda, fångst/död/flykt avgörs först-till-kvarn under
   acquire-lås, position/liv går via befintlig cid-synk (mpos/mhp).
   Offline (ingen db/uid) spawnar de lokalt som förut. Mytiska
   prövningar/väktare/bossavkomma förblir personliga/lokala. */
(function(){
'use strict';
const FIGHT=1; /* v701 arter/vilda/fånga/lag/dex, v702 slåss+levla+evolvera+syns för andra */
const VM={tab:'lag',spawnT:3,catch:null,own:null,zone:'',relArm:-1,relT:0,err:'',lexSel:0,cmd:'folj',stay:null,specCd:0,swapCd:0,useStrong:0,padPrev:[],duel:null,hybrid:null,queue:null,opp:null,diff:'normal',mode:'duell',
 vs:{zone:'',doc:null,unsub:null,chain:Promise.resolve(),matT:0,seq:0}}; /* Fas 4: duell/hybrid/kö · vs: delad spawn */
window.__vmon=VM;
/* ---------- deterministisk slump ---------- */
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ---------- element & kroppsplaner ---------- */
const ELEM={
 eld:{n:'Eld',pal:[['#c93a1e','#ffb347','#ffe3b3'],['#8a1e12','#ff7a1e','#ffd9a0'],['#e05a1e','#ffd34d','#fff0c8']],deb:'burn'},
 frost:{n:'Frost',pal:[['#7fb6d9','#dff2ff','#ffffff'],['#4a7fb8','#bfe8ff','#eaf7ff'],['#a8d4ea','#ffffff','#dff2ff']],deb:'slow'},
 arkan:{n:'Arkan',pal:[['#7a4a9a','#c45cff','#e8d4ff'],['#4a3a8a','#8a7aff','#d4ccff'],['#9a4a7a','#ff8ad4','#ffd4ec']],deb:'silence'},
 skugga:{n:'Skugga',pal:[['#3a3450','#8a7ab8','#c8bce8'],['#241f38','#6a5a9a','#a89ad4'],['#4a3a5e','#b88ad4','#e0ccf4']],deb:'fear'},
 helig:{n:'Helig',pal:[['#d9b45e','#fff3c8','#ffffff'],['#b8923e','#ffe9a0','#fff8e0'],['#e8d4a0','#ffffff','#fff3c8']],deb:'stun'},
 natur:{n:'Natur',pal:[['#5a8a3a','#b8e07a','#e8f4c8'],['#3a6a2e','#8ac85e','#d4ecb8'],['#7aa84a','#d4e88a','#f4f8d8']],deb:'poison'},
 fel:{n:'Fel',pal:[['#3e7a2e','#a8ff5e','#e0ffc8'],['#2e5e3a','#5eff8a','#c8ffe0'],['#5e8a1e','#d4ff4a','#f4ffc8']],deb:'poison'},
 gift:{n:'Gift',pal:[['#6a8a2e','#d4e84a','#f4f8c8'],['#4a7a4a','#a8e85e','#e0f4c8'],['#8a6a2e','#e8c84a','#f8ecc8']],deb:'poison'},
 blod:{n:'Blod',pal:[['#8a1420','#ff5a6a','#ffc8cc'],['#5e0e18','#d42a3a','#ffb8bc'],['#a81e2e','#ff8a7a','#ffd4c8']],deb:'burn'},
 jord:{n:'Jord',pal:[['#8a6a42','#d4b47a','#f0e0c0'],['#6a4e2e','#b8925e','#e8d4b0'],['#9a7a52','#e0c48a','#f8ecd4']],deb:'slow'},
 storm:{n:'Storm',pal:[['#5e7ab8','#b8d4ff','#ffffff'],['#3a5e9a','#8ab8ff','#e0ecff'],['#7a9ad4','#d4e8ff','#ffffff']],deb:'stun'},
 vatten:{n:'Vatten',pal:[['#2e7a9a','#7ad4e8','#dff8ff'],['#1e5e7a','#4ab8d4','#c8f0fa'],['#3a9ab8','#a8e8f4','#ffffff']],deb:'slow'}};
const ZEL={aska:['natur','eld'],frost:['frost'],helv:['fel','eld'],trask:['gift','natur'],oken:['jord','eld'],sjunken:['vatten','skugga'],himmel:['storm','helig'],vulkan:['eld','jord'],borg:['frost','skugga'],egypt:['helig','jord']};
const BODY={
 best:{n:'Best',hp:1,dmg:1,spd:105,r:16,t:4},
 tvaben:{n:'Tvåbening',hp:.95,dmg:1.05,spd:95,r:15,t:0},
 orm:{n:'Orm',hp:.85,dmg:1.1,spd:100,r:15,t:10},
 fagel:{n:'Fågel',hp:.8,dmg:1.15,spd:130,r:14,t:9},
 klump:{n:'Klump',hp:1.25,dmg:.85,spd:70,r:17,t:1},
 spindel:{n:'Spindel',hp:.9,dmg:1.1,spd:115,r:16,t:7},
 spoke:{n:'Spöke',hp:.75,dmg:1.2,spd:90,r:14,t:2},
 golem:{n:'Golem',hp:1.5,dmg:1.15,spd:55,r:20,t:5},
 drake:{n:'Drake',hp:1.2,dmg:1.25,spd:110,r:18,t:3},
 fisk:{n:'Amfibie',hp:.9,dmg:1,spd:95,r:15,t:8}};
const BODIES=Object.keys(BODY);
/* ---------- 151 arter ---------- */
const ROOT=['Glöd','Ask','Frost','Dim','Skugg','Sol','Mån','Storm','Jord','Våg','Ben','Klo','Ving','Horn','Tand','Rök','Is','Eld','Sten','Blod','Natt','Vind','Hav','Berg','Skog','Myr','Sand','Snö','Valv','Död','Liv','Stjärn','Åsk','Regn','Löv','Rot','Kärr','Guld','Silver','Järn','Koppar','Bärn','Kristall','Obsidian','Marmor','Granit','Törne','Vass','Säv','Pil'];
const END0=['ling','is','ek','a','o','un','ik','il','us','en'];
const END1=['ar','or','ax','ur','on','ath','ekar','orn'];
const END2=['ath','orax','ungen','arius','onax','arion','ekath'];
const PRE2=['Stor','Ur','Hög','Död','Kung','Mörk','Ljus','Vild'];
const SP=[null];const usedN=new Set();
for(let c=0;c<50;c++){
 const R=rng(0x9e3779b9^(c*2654435761));
 const zone=WILD[c%WILD.length];
 const els=ZEL[zone],el=els[Math.floor(R()*els.length)];
 const body=BODIES[(c*7+Math.floor(R()*3))%BODIES.length];
 const pal=ELEM[el].pal[Math.floor(R()*3)];
 const root=ROOT[(c*13+Math.floor(R()*7))%ROOT.length];
 const feat={horn:Math.floor(R()*3),ear:Math.floor(R()*3),spike:Math.floor(R()*4),spot:Math.floor(R()*3),wing:body==='drake'||body==='fagel'?2:Math.floor(R()*2),eye:R()<.18?3:2,crest:Math.floor(R()*3),tail:Math.floor(R()*3),seed:Math.floor(R()*1e9)};
 for(let s=0;s<3;s++){
  let n=s===0?root+END0[Math.floor(R()*END0.length)]
       :s===1?root+END1[Math.floor(R()*END1.length)]
       :PRE2[Math.floor(R()*PRE2.length)]+root.toLowerCase()+END2[Math.floor(R()*END2.length)];
  let k=0;while(usedN.has(n)){n+=['a','is','or','ek'][k++%4]}
  usedN.add(n);
  const b=BODY[body];
  SP.push({id:c*3+s+1,n,el,body,stage:s,chain:c,zone,
   c1:pal[0],c2:pal[1],c3:pal[2],feat,
   hpB:b.hp*(1+s*.38),dmgB:b.dmg*(1+s*.32),spd:b.spd,r:b.r*(1+s*.16)});
 }
}
SP.push({id:151,n:'Valvhärskaren Ur-Mörk',el:'skugga',body:'drake',stage:2,chain:50,zone:'egypt',
 c1:'#241f38',c2:'#c45cff',c3:'#e8d4ff',
 feat:{horn:2,ear:1,spike:3,spot:1,wing:2,eye:3,crest:2,tail:2,seed:151151},
 hpB:2.6,dmgB:2.2,spd:115,r:26,leg:1});
VM.SP=SP;
const spOf=id=>SP[Math.max(1,Math.min(151,id|0))];
const stats=(sp,lv)=>{const r=window.VALVREG?window.VALVREG.byId[window.VALVREG.migOf(sp.id)]:null; /* Fas 3: alla 151 bär registrets grundstats */
 if(r)return{mhp:Math.round((18+r.stats[0]*.62)*(1+.34*(lv-1))),
  dmg:(3.4+r.stats[1]*.075)*(1+.23*(lv-1))};
 return{mhp:Math.round((20+sp.hpB*24)*(1+.34*(lv-1))),
 dmg:(4+sp.dmgB*3.2)*(1+.23*(lv-1))}};
const xpNeed=lv=>Math.round(40*Math.pow(lv,1.35));
/* ---------- sparning ---------- */
function ensure(){
 if(!hero)return null;
 let v=hero.vmon;
 if(!v||typeof v!=='object')v=hero.vmon={dex:[],seen:[],team:[],box:[],act:0,balls:10};
 for(const k of['dex','seen','team','box'])if(!Array.isArray(v[k]))v[k]=[];
 const fixMon=m=>{if(!m||typeof m!=='object'||!(m.id>=1&&m.id<=151))return null;
  const lv=Math.max(1,Math.min(60,m.lv|0||1));
  const reg=[45,118,150,151].includes(m.reg|0)?m.reg|0:0; /* Fas 5: mytisk identitet */
  const rr=reg&&window.VALVREG?window.VALVREG.byId[reg]:null;
  const mhp=rr?Math.round((18+rr.stats[0]*.62)*(1+.34*(lv-1))):stats(spOf(m.id),lv).mhp;
  return{id:m.id|0,lv,xp:Math.max(0,+m.xp||0),
   hp:Math.max(0,Math.min(mhp,+m.hp||0)),
   bond:Math.max(0,Math.min(999,m.bond|0)), /* Fas 5 vänskap */
   ...(m.astral?{astral:1}:{}),...(reg?{reg}:{})}};
 v.team=v.team.map(fixMon).filter(Boolean).slice(0,6);
 v.box=v.box.map(fixMon).filter(Boolean).slice(0,90);
 v.dex=[...new Set(v.dex.map(x=>x|0).filter(x=>x>=1&&x<=151))];
 v.seen=[...new Set(v.seen.map(x=>x|0).filter(x=>x>=1&&x<=151))];
 v.act=Math.max(0,Math.min(Math.max(0,v.team.length-1),v.act|0));
 v.balls=Math.max(0,Math.min(999,v.balls==null?10:v.balls|0));
 v.sig2=Math.max(0,Math.min(999,v.sig2|0)); /* starka Valvsigill (Fas 2) */
 /* Fas 5 endgame: elementstenar, samlingsprestationer, titel,
    mytiska prövningar (steg per register-ID) — allt på hjälten,
    ingen server. mythDex/mythSeen = mytiska i lexikonet (de har
    inget gammalt art-ID utom Noxarion=151). */
 v.stones=Math.max(0,Math.min(999,v.stones|0));
 v.mile=[...new Set((Array.isArray(v.mile)?v.mile:[]).map(x=>x|0)
  .filter(x=>[25,50,75,100,125,151].includes(x)))];
 v.title=typeof v.title==='string'?v.title.slice(0,48):'';
 v.mythDex=[...new Set((Array.isArray(v.mythDex)?v.mythDex:[]).map(x=>x|0)
  .filter(x=>[45,118,150,151].includes(x)))];
 v.mythSeen=[...new Set((Array.isArray(v.mythSeen)?v.mythSeen:[]).map(x=>x|0)
  .filter(x=>[45,118,150,151].includes(x)))];
 {const my=v.myth&&typeof v.myth==='object'?v.myth:{};v.myth={};
  for(const k of[45,118,150,151]){const o=my[k];
   if(o&&typeof o==='object')v.myth[k]={g:o.g?1:0,done:o.done?1:0}}}
 v.astral=[...new Set((Array.isArray(v.astral)?v.astral:[]).map(x=>x|0).filter(x=>x>=1&&x<=151))]; /* register-ID med fångad astral */
 /* Fas 4 rankning: sparas på hjälten (hero.vmon.rank), lokal och EJ
    serververifierad (ingen server/kostnad per Robin) — kosmetisk. */
 {const rk=v.rank&&typeof v.rank==='object'?v.rank:{};
  const one=o=>({pts:Math.max(0,Math.min(99999,(o&&o.pts)|0)),
   w:Math.max(0,(o&&o.w)|0),l:Math.max(0,(o&&o.l)|0)});
  v.rank={d:one(rk.d),h:one(rk.h),
   season:typeof rk.season==='string'?rk.season:'',
   best:typeof rk.best==='string'?rk.best.slice(0,24):''};
  const nowS=new Date().toISOString().slice(0,7);
  if(v.rank.season&&v.rank.season!==nowS&&(v.rank.d.pts||v.rank.h.pts)){
   v.rank.best=rankTier(Math.max(v.rank.d.pts,v.rank.h.pts)).n;
   v.rank.d.pts=Math.floor(v.rank.d.pts/2);v.rank.h.pts=Math.floor(v.rank.h.pts/2);
   v.rank.season=nowS;dirty=1;
   setTimeout(()=>msg('🏆 Ny valvsäsong! Förra säsongens bästa rank: '+v.rank.best+
    ' (kosmetisk titel/ram). Poängen halverades.'),600)}
  else if(!v.rank.season)v.rank.season=nowS}
 /* v706 VALV LEGACY Fas 1 (Robin: hybrid, team 3/6, ingen server):
    migreringstabellen i js/valvregister.js kopplar gamla art-ID till
    nya registret. Individerna behåller gamla ID:t tills Fas 2 byter
    arter (annars byter monster utseende/stats under spelaren);
    legacy-snapshot sparas en gång för rollback, dex/seen läses genom
    tabellen i Valvlexikonet så framstegen följer med. */
 if(window.VALVREG&&!v.reg){
  v.legacy={dex:[...v.dex],seen:[...v.seen],
   team:v.team.map(m=>m.id),box:v.box.map(m=>m.id)};
  v.reg=1}
 /* team 3/6: plats 1-3 aktivt team, 4-6 reserv. Aktivt monster ska
    ligga i teamet — byt plats med plats 3 om det låg i reserven. */
 if(v.team.length>3&&v.act>2){const t=v.team[2];v.team[2]=v.team[v.act];v.team[v.act]=t;v.act=2}
 return v}
const regOf=oldId=>window.VALVREG?window.VALVREG.byId[window.VALVREG.migOf(oldId)]:null;
const lexCaught=v=>{const s=new Set(v.dex.map(id=>window.VALVREG?window.VALVREG.migOf(id):id));
 for(const id of(v.mythDex||[]))s.add(id);return s}; /* Fas 5: mytiska räknas */
const lexSeen=v=>{const s=new Set(v.seen.map(id=>window.VALVREG?window.VALVREG.migOf(id):id));
 for(const id of(v.mythSeen||[]))s.add(id);return s};
const activeMon=()=>{const v=ensure();return v&&v.team.length?v.team[v.act]:null};
/* v707 VALV LEGACY Fas 2 (Robin: hybrid, team 3/6, ingen server):
   20 kompletta prototyparter ur registret — de 6 exempelfamiljerna
   (Eld/Jord/Helig/Skugga/Ande/Kosmisk x3) + Vågunge + Åskunge.
   De bär registrets namn/element/stats/förmågor/evolution och
   spawnar oftare, så prototypen går att speltesta innan Fas 3. */
const PROTO=[1,2,3,46,47,48,92,93,94,104,105,106,131,132,133,141,142,143,16,58];
const protoReg=oldId=>{const r=regOf(oldId);return r&&PROTO.includes(r.id)?r:null};
const dispName=oldId=>{const r=regOf(oldId);return r?r.n:spOf(oldId).n}; /* Fas 3: alla 151 har registernamn */
const REGEL={Eld:'eld',Vatten:'vatten',Natur:'natur',Jord:'jord',Blixt:'storm',Frost:'frost',Vind:'storm',Helig:'helig',Skugga:'skugga',Demon:'blod',Ande:'arkan',Kosmisk:'arkan'};
const elOf=oldId=>{const r=regOf(oldId);return r?(REGEL[r.el]||spOf(oldId).el):spOf(oldId).el};
const evoAtOf=oldId=>{const r=regOf(oldId);if(!r||!r.to)return 0;
 return /24/.test(r.method)?24:r.stage===0?16:32};
const spdOf=oldId=>{const r=regOf(oldId);return r?Math.round(62+r.stats[3]*.62):spOf(oldId).spd};
/* Fas 3 zonpooler: registerelement per vildzon. Unionen täcker alla
   12 element, så varje icke-mytisk art kan förekomma vilt någonstans.
   Mytiska (Aetherion/Noxarion/Sylvaruun/Chronovyr) spawnar ALDRIG
   slumpmässigt — endast via uppdrag (Fas 5), ospawnbara tills dess. */
const ZPOOL={aska:['Natur','Vind'],frost:['Frost','Vind'],helv:['Demon','Eld'],
 trask:['Natur','Ande','Skugga'],oken:['Jord','Vind'],sjunken:['Vatten','Skugga','Ande'],
 himmel:['Blixt','Vind','Helig','Kosmisk'],vulkan:['Eld','Jord'],
 borg:['Frost','Skugga','Demon'],egypt:['Helig','Jord','Kosmisk']};
const RARW={Vanlig:100,Ovanlig:58,'Sällsynt':34,Episk:16,Legendarisk:5,Mytisk:0};
/* MT-adapter (gradvis, säkert): gamla generiska fiender MT[0..12]
   behålls exakt som stridsarketyp för quest/dungeon/raid/bossar;
   tabellen kopplar varje MT-typ till en valvidentitet för framtida
   utseende/namnbyte utan att röra index eller mekanik. Vilda extra
   fiender i öppen värld ÄR redan valvmonsterarter (spawn nedan). */
const MTVM=['Ande/Skugga','Natur','Ande','Demon','Frost','Eld/Jord','Vatten/Natur',
 'Jord','Vatten/Ande','Blixt/Vind','Helig/Jord','Jord/Helig','Helig/Skugga'];
VM.ZPOOL=ZPOOL;VM.RARW=RARW;VM.MTVM=MTVM;VM.evoAtOf=evoAtOf;VM.spdOf=spdOf;VM.regOf2=regOf;
const oldInv=regId=>window.VALVREG?window.VALVREG.mig.indexOf(regId)+1:0;
VM.PROTO=PROTO;VM.protoReg=protoReg;VM.dispName=dispName;
/* hybridkontext: arena/slagfält/dungeon/raid — där slåss monstret
   vid din sida mot vanliga fiender. Öppen värld behåller v704. */
const hybridCtx=()=>{try{return !!(Z&&(arenaZone()||Z.z==='larena'||Z.z==='bg'||inArena(P.x,P.y)||isDung(Z.z)||/^raid/.test(Z.z)||(typeof vdz==='function'&&vdz(Z.z))))}catch(e){return false}};
VM.hybridCtx=hybridCtx;
/* ================= Fas 4: valvduell, hybridarena, kö, rankning =====
   Robin: "Kör alla faserna", ingen server/kostnad. Rankningen är
   därför LOKAL på hjälten och ej serververifierad (fuskbar) — den
   ger bara kosmetisk titel/ram, aldrig köpkraft. Spelarduell med
   synk byggs inte utan server; matchmaking fyller med bottar och
   säger det ärligt i panelen. Balans: i duell/hybrid normaliseras
   grundstats mot medelvärdet (kompression 0,35) och nivån matchas,
   så en legendarisk art inte auto-vinner mot en vanlig på samma
   nivå — elementfördel (x1,3) och kommandon avgör. Astral ger
   ingen fördel. Sällsynthet syns i utseende/fångst, inte auto-vinst. */
const ELSTRONG={Eld:['Natur','Frost'],Vatten:['Eld','Jord'],
 Natur:['Vatten','Jord'],Jord:['Blixt','Eld'],Blixt:['Vatten','Vind'],
 Frost:['Natur','Vind'],Vind:['Jord','Natur'],Helig:['Skugga','Demon'],
 Skugga:['Helig','Ande'],Demon:['Ande','Helig'],Ande:['Kosmisk','Demon'],
 Kosmisk:['Demon','Ande']};
const ELWEAK={};for(const a in ELSTRONG)for(const b of ELSTRONG[a])
 (ELWEAK[b]=ELWEAK[b]||[]).push(a);
function elemMult(attOldId,defOldId){
 const ra=regOf(attOldId),rd=regOf(defOldId);if(!ra||!rd)return 1;
 const defs=[rd.el,rd.el2].filter(Boolean),atts=[ra.el,ra.el2].filter(Boolean);
 if(defs.some(d=>(ELSTRONG[ra.el]||[]).includes(d)))return 1.3;
 if(atts.some(a=>(ELSTRONG[rd.el]||[]).includes(a)))return .77;
 return 1}
const normStat=x=>62+(x-62)*.35; /* kompression mot medel */
function normStats(oldId,lv){const r=regOf(oldId);
 if(!r)return stats(spOf(oldId),lv);
 return{mhp:Math.round((18+normStat(r.stats[0])*.62)*(1+.34*(lv-1))),
  dmg:(3.4+normStat(r.stats[1])*.075)*(1+.23*(lv-1)),
  def:normStat(r.stats[2])}}
const RANKS=[['Brons',0,'#c98a5a'],['Silver',100,'#c9d4e0'],['Guld',250,'#ffd34d'],
 ['Platina',450,'#7ae8d4'],['Diamant',700,'#7ab8ff'],['Mästare',1000,'#c45cff'],
 ['Valvlegend',1400,'#ff8a3a']];
function rankTier(pts){let t=RANKS[0];for(const r of RANKS)if(pts>=r[1])t={n:r[0],at:r[1],c:r[2]};
 return t}
function rankNext(pts){for(const r of RANKS)if(pts<r[1])return{n:r[0],at:r[1],c:r[2]};return null}
const DIFF={latt:{n:'Lätt',mul:.72,win:16,lose:-18,rar:['Vanlig','Ovanlig']},
 normal:{n:'Normal',mul:1,win:24,lose:-14,rar:['Vanlig','Ovanlig','Sällsynt','Episk']},
 svar:{n:'Svår',mul:1.22,win:32,lose:-10,rar:['Sällsynt','Episk','Legendarisk']}};
const BOTN=['Valvvaktaren Runa','Sigillmästaren Tor','Djurviskaren Mira',
 'Kolosseumets Ylva','Valvriddaren Sten','Månväktaren Loke','Askprästinnan Freja',
 'Djupets Signe','Stormriddaren Vale','Runväktaren Odd'];
function teamAvgLv(){const v=ensure();if(!v||!v.team.length)return hero?hero.lvl:1;
 const t=v.team.slice(0,3);return Math.max(1,Math.round(
  t.reduce((a,m)=>a+m.lv,0)/t.length))}
function makeOppTeam(diff,lv){
 const pool=window.VALVREG?window.VALVREG.list.filter(r=>!r.mythic&&
  DIFF[diff].rar.includes(r.rar)):[];
 const team=[];const used=new Set();
 for(let i=0;i<3&&pool.length;i++){
  let r=null,tries=0;
  while(tries++<40){const c=pool[Math.floor(Math.random()*pool.length)];
   if(!used.has(c.id)&&oldInv(c.id)){r=c;break}}
  if(!r)break;used.add(r.id);
  team.push({id:oldInv(r.id),reg:r.id,lv})}
 return team}
function rankApply(kind,win,diff){
 const v=ensure();if(!v)return null;
 const rec=v.rank[kind],d=DIFF[diff]||DIFF.normal;
 const delta=win?d.win:d.lose;
 rec.pts=Math.max(0,rec.pts+delta);if(win)rec.w++;else rec.l++;
 dirty=1;save();
 return{delta,pts:rec.pts,tier:rankTier(rec.pts)}}
VM.ELSTRONG=ELSTRONG;VM.ELWEAK=ELWEAK;VM.elemMult=elemMult;
VM.normStats=normStats;VM.rankTier=rankTier;VM.RANKS=RANKS;VM.DIFF=DIFF;
VM.balanceProbe=function(){
 /* vanlig vs legendarisk, samma nivå 30, normaliserat + element */
 const list=window.VALVREG?window.VALVREG.list:[];
 const van=list.find(r=>r.rar==='Vanlig'&&ELSTRONG[r.el]);
 const leg=list.find(r=>r.rar==='Legendarisk'&&
  (ELSTRONG[van.el]||[]).includes(r.el))||list.find(r=>r.rar==='Legendarisk');
 if(!van||!leg)return null;
 const lv=30,vo=oldInv(van.id),lo=oldInv(leg.id);
 const vn=normStats(vo,lv),ln=normStats(lo,lv);
 const em=elemMult(vo,lo),em2=elemMult(lo,vo);
 const ttk=(att,def,mult)=>def.mhp/(att.dmg*mult); /* sekunder, 1 slag/s */
 return{vanlig:van.n+' ('+van.el+')',legendarisk:leg.n+' ('+leg.el+')',lv,
  vanHp:vn.mhp,legHp:ln.mhp,vanDmg:+vn.dmg.toFixed(1),legDmg:+ln.dmg.toFixed(1),
  elemVanMotLeg:em,elemLegMotVan:em2,
  ttkVanDödarLeg:+ttk(vn,ln,em).toFixed(1),ttkLegDödarVan:+ttk(ln,vn,em2).toFixed(1),
  råStyrkaVan:stats(spOf(vo),lv),råStyrkaLeg:stats(spOf(lo),lv)}};

/* ================= Fas 5: endgame =================
   Robin: "Kör alla faserna", ingen server/kostnad. Mytiska fås
   ENDAST via var sin prövning (lexikon + elementteam + besegra
   väktare i rätt zon med ditt valvmonster) — aldrig slump, en per
   hjälte åt gången, garanterad fångst med sigill efter prövningen.
   Auktionshus/handel med serververifiering byggs INTE (kräver
   serverbeslut) — sägs ärligt i Endgame-fliken. Tre av de mytiska
   saknar gammalt art-ID: individen bär reg (register-ID) och id är
   bara visuell proxy (kroppsplan/färger); namn/stats/element läses
   alltid via regOfMon/dispNameMon/statsMon. Noxarion = gamla 151. */
const MYTH_PROXY={45:3,118:151,150:51,151:132};
const regOfMon=mon=>mon?(mon.reg&&window.VALVREG?window.VALVREG.byId[mon.reg]
 :regOf(mon.id)):null;
const dispNameMon=mon=>{const r=regOfMon(mon);return r?r.n:dispName(mon.id)};
const elOfMon=mon=>{const r=regOfMon(mon);
 return r?(REGEL[r.el]||spOf(mon.id).el):elOf(mon.id)};
function statsMon(mon){const r=regOfMon(mon);
 if(r)return{mhp:Math.round((18+r.stats[0]*.62)*(1+.34*(mon.lv-1))),
  dmg:(3.4+r.stats[1]*.075)*(1+.23*(mon.lv-1))};
 return stats(spOf(mon.id),mon.lv)}
function normStatsMon(mon,lv){const r=regOfMon(mon);
 if(!r)return normStats(mon.id,lv);
 return{mhp:Math.round((18+normStat(r.stats[0])*.62)*(1+.34*(lv-1))),
  dmg:(3.4+normStat(r.stats[1])*.075)*(1+.23*(lv-1)),
  def:normStat(r.stats[2])}}
const regOfMob=m=>m&&m.vreg&&window.VALVREG?window.VALVREG.byId[m.vreg]
 :regOf(m.vmon);
const dispNameMob=m=>{const r=regOfMob(m);return r?r.n:dispName(m.vmon)};
const MYTH={
 45:{zones:['aska','trask'],lex:50,els:['Natur','Ande'],lv:35,
  guard:'Urskogens väktare',guardEl:'Natur',
  text:'Sylvaruun vakar över urskogen. Visa att du känner världen '+
   '(50 arter i lexikonet), ta med ett Natur- eller Andemonster '+
   'nivå 35+ och besegra Urskogens väktare i Glödängarna eller '+
   'Dimmyren — med ditt valvmonster, valv mot valv.'},
 118:{zones:['borg','helv','trask'],lex:75,els:['Skugga','Demon'],lv:40,
  guard:'Avgrundens väktare',guardEl:'Skugga',night:1,
  text:'Noxarion stiger bara i mörker. 75 arter i lexikonet, ett '+
   'Skugga- eller Demonmonster nivå 40+, och besegra Avgrundens '+
   'väktare på natten i Isborgen, Brandgapet eller Dimmyren.'},
 150:{zones:['himmel','egypt'],lex:100,els:['Kosmisk','Helig'],lv:45,
  guard:'Stjärnornas väktare',guardEl:'Kosmisk',
  text:'Aetherion hör stjärnorna. 100 arter i lexikonet, ett '+
   'Kosmisk- eller Heligmonster nivå 45+, och besegra Stjärnornas '+
   'väktare på Molntopparna eller i Nilriket.'},
 151:{zones:['himmel'],lex:125,els:['Kosmisk','Blixt'],lv:50,
  guard:'Tidens väktare',guardEl:'Kosmisk',
  text:'Chronovyr vaktar tiden själv. 125 arter i lexikonet, ett '+
   'Kosmisk- eller Blixtmonster nivå 50+, och besegra Tidens '+
   'väktare på Molntopparna.'}};
function mythOwned(v,regId){return[...v.team,...v.box].some(m=>
 m.reg===regId||(regId===118&&m.id===151&&!m.reg))}
function mythReq(v,regId){const t=MYTH[regId],r=window.VALVREG.byId[regId];
 const caught=lexCaught(v).size;
 const teamOk=v.team.slice(0,3).some(m=>{const mr=regOfMon(m);
  return mr&&m.lv>=t.lv&&(t.els.includes(mr.el)||t.els.includes(mr.el2))});
 const zoneOk=!!(Z&&t.zones.includes(Z.z));
 const nightOk=!t.night||(typeof isNight==='function'&&isNight())||
  (VM.event&&VM.event.k==='blod'&&VM.event.z===(Z&&Z.z));
 return[{ok:caught>=t.lex,text:'Lexikon: '+caught+'/'+t.lex+' arter'},
  {ok:teamOk,text:'I teamet: '+t.els.join('/')+'-monster nivå '+t.lv+'+'},
  {ok:zoneOk,text:'Plats: '+t.zones.map(z=>ZN[z]).join(' eller ')},
  ...(t.night?[{ok:nightOk,text:'Tid: natt (eller blodmåne här)'}]:[]),
  {ok:!!(v.myth[regId]&&v.myth[regId].g),
   text:'Besegra '+t.guard+' med ditt valvmonster'}]}
function mythSpawnTrial(regId){
 const r=window.VALVREG.byId[regId];
 const m=spawnWild(MYTH_PROXY[regId],true,
  {vreg:regId,vmythTrial:regId,lv:50,admin:1});
 if(m){m.rare='🌟 '+r.n+' (mytisk prövning)';m.aggro=0;
  msg('🌟 '+r.n+' visar sig! Fånga den med ett Valvsigill — efter '+
   'prövningen är bandet garanterat (100 %).')}
 return m}
function mythStartGuard(regId){
 const v=ensure();if(!v)return;
 const t=MYTH[regId],r=window.VALVREG.byId[regId];
 if(mythOwned(v,regId)){msg('Du har redan '+r.n+' — en mytisk per hjälte');return}
 const req=mythReq(v,regId);
 const pre=req.slice(0,-1);
 if(pre.some(x=>!x.ok)){msg('Prövningen är inte redo: '+
  pre.filter(x=>!x.ok).map(x=>x.text).join(' · '));return}
 if(wildMons().some(m=>m.vguard===regId)){
  msg(t.guard+' är redan här — låt ditt valvmonster slåss!');return}
 /* väktare: legendarisk/episk art i rätt element, stark men
    besegbar med team i prövningens nivå */
 const pool=window.VALVREG.list.filter(x=>!x.mythic&&x.stage===2&&
  (x.el===t.guardEl||x.el2===t.guardEl)&&oldInv(x.id));
 pool.sort((a,b)=>(b.rar==='Legendarisk')-(a.rar==='Legendarisk'));
 const g=pool[0];if(!g){msg('Ingen väktare hittades');return}
 const lv=Math.min(60,Math.max(t.lv+8,teamAvgLv()+5));
 const m=spawnWild(oldInv(g.id),true,{lv,admin:1});
 if(!m){msg('Väktaren kunde inte kallas fram här — flytta dig lite');return}
 m.vguard=regId;m.aggro=1;m.mhp=Math.round(m.mhp*2.2);m.hp=m.mhp;
 m.dmg*=1.25;m.rare='⚔️ '+t.guard+' ('+g.n+' nv '+lv+')';
 closePnl();
 msg('⚔️ '+t.guard+' ('+g.n+' nivå '+lv+') anfaller ditt valvmonster! '+
  'Besegra den valv mot valv — du själv gör −90 % som vanligt.')}
function mythRecall(regId){
 const v=ensure();if(!v)return;
 const r=window.VALVREG.byId[regId];
 if(mythOwned(v,regId)){msg('Du har redan '+r.n);return}
 if(!(v.myth[regId]&&v.myth[regId].g)){
  msg('Klara prövningen först (besegra '+MYTH[regId].guard+')');return}
 closePnl();mythSpawnTrial(regId)}
/* ---------- samlingsprestationer ---------- */
const MILE=[[25,500,5,0,0,'Valvspanare'],[50,1500,0,5,0,'Valvsamlare'],
 [75,3000,0,5,1,'Valvmästare'],[100,6000,0,10,1,'Valvets väktare'],
 [125,12000,0,10,2,'Valvlegendens arvtagare'],
 [151,25000,0,20,3,'🌟 Valvets fullbordare']];
function checkMilestones(){
 const v=ensure();if(!v)return[];
 const n=lexCaught(v).size,got=[];
 for(const[at,gold,sig,sig2,stones,title]of MILE){
  if(n<at||v.mile.includes(at))continue;
  v.mile.push(at);hero.gold+=gold;v.balls+=sig;v.sig2+=sig2;
  v.stones+=stones;v.title=title;got.push(at);
  msg('🏆 Samlingsprestation: '+at+'/151 arter! Titel: '+title+
   ' · +'+gold+' guld'+(sig?' · +'+sig+' sigill':'')+
   (sig2?' · +'+sig2+' starka sigill':'')+
   (stones?' · +'+stones+' elementsten':'')+
   (at===151?' · KOMPLETT LEXIKON! 🌟':''))}
 if(got.length){dirty=1;save()}
 return got}
/* ---------- vänskap + avancerade evolutioner ---------- */
const bondHearts=b=>Math.min(5,Math.floor((b||0)/20));
const bondName=b=>b>=100?'Själfrände':b>=60?'Nära vän':b>=30?'Vän'
 :b>=10?'Nyfiken':'Främling';
function bondGain(mon,n,why){
 if(!mon)return;const before=mon.bond||0;
 mon.bond=Math.min(999,before+(VM.event&&VM.event.k==='ande'&&
  VM.event.z===(Z&&Z.z)?n*2:n));dirty=1;
 if(bondHearts(mon.bond)>bondHearts(before))
  msg('💛 '+dispNameMon(mon)+' litar mer på dig ('+
   '♥'.repeat(bondHearts(mon.bond))+' '+bondName(mon.bond)+')');
 tryEvolve(mon)}
function evoInfo(mon){
 const r=regOfMon(mon);if(!r||!r.to)return null;
 const to=window.VALVREG.byId[r.to];
 const lvAt=r.stage===0?(/24/.test(r.method)?24:16):32;
 const ways=[{k:'level',ok:mon.lv>=lvAt,
  text:'Nivå '+lvAt+' (nu '+mon.lv+')'}];
 if(/vänskap/.test(r.method))ways.push({k:'bond',
  ok:mon.lv>=24&&(mon.bond||0)>=60,
  text:'Vänskap: nivå 24 + ♥♥♥ (vänskap '+(mon.bond||0)+'/60, nu nivå '+mon.lv+')'});
 if(/elementsten/.test(r.method))ways.push({k:'stone',
  ok:mon.lv>=20,text:'Elementsten från nivå 20 (nu '+mon.lv+')'});
 if(/plats/.test(r.method)){
  const zoneOk=!!(Z&&ZPOOL[Z.z]&&(ZPOOL[Z.z].includes(r.el)||
   (r.el2&&ZPOOL[Z.z].includes(r.el2))));
  const night=typeof isNight==='function'&&isNight();
  ways.push({k:'place',ok:mon.lv>=18&&zoneOk&&night,
   text:'Plats/tid: nivå 18+ i '+r.el+'-zon på natten (nu nivå '+
    mon.lv+(zoneOk?', rätt zon':', fel zon')+(night?', natt':', dag')+')'})}
 return{to,ways,method:r.method}}
function tryEvolve(mon,why){
 const info=evoInfo(mon);if(!info)return false;
 const way=why?info.ways.find(w=>w.k===why&&w.ok)
  :info.ways.find(w=>w.k!=='stone'&&w.ok);
 if(!way)return false;
 const oldN=dispNameMon(mon),nsId=oldInv(info.to.id);
 if(!nsId)return false;
 mon.id=nsId;delete mon.reg;
 mon.hp=statsMon(mon).mhp;
 const v=ensure();
 if(v&&!v.dex.includes(nsId))v.dex.push(nsId);
 if(v&&mon.astral&&!v.astral.includes(info.to.id))v.astral.push(info.to.id);
 if(VM.own&&VM.own.id!==mon.id)VM.own=null;
 const whyText={level:'nivå',bond:'vänskap 💛',stone:'elementsten 💎',
  place:'plats & natt 🌙'}[way.k]||way.k;
 msg('✨ '+oldN+' evolverade till '+info.to.n+' ('+whyText+')!');
 if(VM.own)pop(VM.own.x,VM.own.y-104,'✨ '+info.to.n+'!','#c8a8ff');
 try{snd('lvl')}catch(e){}
 cntAdd('vmonEvo');dirty=1;save();checkMilestones();
 return true}
function useStone(mon){
 const v=ensure();if(!v)return;
 const info=evoInfo(mon);
 if(!info||!info.ways.some(w=>w.k==='stone')){
  msg(dispNameMon(mon)+' evolverar inte med elementsten');return}
 if(mon.lv<20){msg('Elementsten kräver nivå 20 (nu '+mon.lv+')');return}
 if(v.stones<1){msg('Inga elementstenar — köp i Endgame-fliken eller '+
  'besegra en raid-/dungeonboss (drop)');return}
 if(tryEvolve(mon,'stone')){v.stones--;dirty=1;save();
  if(pnlK==='vmon')renderPnl()}}
VM.MYTH=MYTH;VM.mythReq=mythReq;VM.mythOwned=mythOwned;
VM.mythStartGuard=mythStartGuard;VM.mythRecall=mythRecall;
VM.mythSpawnTrial=mythSpawnTrial;VM.checkMilestones=checkMilestones;
VM.MILE=MILE;VM.bondGain=bondGain;VM.evoInfo=evoInfo;
VM.tryEvolve=tryEvolve;VM.useStone=useStone;VM.regOfMon=regOfMon;
VM.dispNameMon=dispNameMon;VM.statsMon=statsMon;
VM.normStatsMon=normStatsMon;VM.bondName=bondName;
VM.bondHearts=bondHearts;

/* ---------- Fas 5 världshändelser (deterministiskt schema) ----------
   Varannan timme (2-timmarsblock, minut 90–120 i blocket) i en
   vildzon som alla klienter räknar fram likadant ur väggklockan
   (samma mönster som meteorn wevWin) — ingen server. Typen roterar
   astral storm → blodmåne → andevandring. Förvarning i chatten
   5 min före + vid start, HUD-chip när händelsen är här/snart,
   partiklar i världen (tak 20, ingen fullskärmspass). Admin kan
   förhandsvisa lokalt: /valvevent astral|blod|ande|av (10 min). */
const VEV={
 astral:{n:'🌌 Astral storm',els:['Kosmisk','Helig'],c:'#c8a8ff',
  text:'Astralchansen är 1/64 (annars 1/4096), Kosmisk/Helig dyker '+
   'upp och sällsynta arter är vanligare.'},
 blod:{n:'🌕 Blodmåne',els:['Skugga','Demon'],c:'#ff5a6a',
  text:'Skugga/Demon flockas (upp till 3 vilda samtidigt) och '+
   'Noxarion-prövningen räknar blodmånen som natt.'},
 ande:{n:'🌿 Andevandring',els:['Natur','Ande'],c:'#8ae8a8',
  text:'Natur/Ande vandrar genom zonen och vänskap växer dubbelt '+
   'så snabbt här.'}};
const VEVK=['astral','blod','ande'];
function valvevAt(block){
 const start=block*72e5+54e5; /* minut 90 i 2h-blocket */
 return{k:VEVK[((block%3)+3)%3],z:WILD[hash('valvev'+block)%WILD.length],
  start,end:start+18e5,block}}
function valvevNow(now){
 now=now||Date.now();
 if(VM.eventPreview&&VM.eventPreview.until>now)
  return{...VM.eventPreview,preview:1};
 const block=Math.floor(now/72e5),ev=valvevAt(block);
 return now>=ev.start&&now<ev.end?ev:null}
function valvevNext(n,now){
 now=now||Date.now();const out=[];
 let block=Math.floor(now/72e5);
 while(out.length<n){const ev=valvevAt(block);
  if(ev.end>now)out.push(ev);block++}
 return out}
VM.valvevNow=valvevNow;VM.valvevNext=valvevNext;VM.VEV=VEV;
let vevSaid={},vevChipEl=null,vevChipT=0;
function vevAnnounce(ev,pre){
 const t=VEV[ev.k];
 const s=(pre?'⏳ Om 5 minuter: ':'')+t.n+' i '+ZN[ev.z]+'! '+t.text+
  ' (30 min, samma schema för alla)';
 msg(s);try{addChat('s','System',s)}catch(e){}}
function vevTick(dt){
 VM.vevT=(VM.vevT||0)+dt;if(VM.vevT<2)return;VM.vevT=0;
 const now=Date.now(),ev=valvevNow(now);
 VM.event=ev;
 if(ev&&!ev.preview&&!vevSaid['on'+ev.block]){
  vevSaid['on'+ev.block]=1;vevAnnounce(ev,false)}
 const nxt=valvevNext(1,now)[0];
 if(nxt&&nxt.start>now&&nxt.start-now<=3e5&&!vevSaid['pre'+nxt.block]){
  vevSaid['pre'+nxt.block]=1;vevAnnounce(nxt,true)}
 /* HUD-chip: aktiv här eller börjar snart */
 if(performance.now()-vevChipT<1000)return;vevChipT=performance.now();
 if(!vevChipEl){vevChipEl=document.createElement('div');vevChipEl.id='vmEv';
  vevChipEl.style.cssText='position:fixed;z-index:64;left:50%;'+
   'transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 58px);'+
   'background:rgba(16,10,24,.88);border:1.5px solid #c9a26a;border-radius:999px;'+
   'padding:4px 12px;color:#f1e6cf;font:600 12.5px "Alegreya Sans",sans-serif;'+
   'pointer-events:none;white-space:nowrap;max-width:96vw;overflow:hidden';
  document.body.append(vevChipEl)}
 const here=ev&&Z&&ev.z===Z.z&&!pnlK; /* chip döljs över öppen panel */
 const soon=nxt&&nxt.start>now&&nxt.start-now<=6e5&&!pnlK;
 if(here){const t=VEV[ev.k];
  vevChipEl.style.display='block';vevChipEl.style.borderColor=t.c;
  vevChipEl.textContent=t.n+' här · '+Math.max(1,Math.ceil((ev.end-now)/6e4))+
   ' min kvar'+(ev.preview?' (admin-preview)':'')}
 else if(soon){const t=VEV[nxt.k];
  vevChipEl.style.display='block';vevChipEl.style.borderColor=t.c;
  vevChipEl.textContent=t.n+' i '+ZN[nxt.z]+' om '+
   Math.max(1,Math.ceil((nxt.start-now)/6e4))+' min'}
 else vevChipEl.style.display='none'}
/* ---------- ritning: PIXELSPRITES fram/sida/bak ----------
   Robin 2026-12-30: alla 151 valvmonster i samma pixelstil —
   egna monster, ingen Pokémon-kopia. Varje art ritas på ett
   56×52-pixelnät (kroppsplan × elementpalett × drag ur artens
   deterministiska frö × stadium) i tre vyer: fram, sida
   (speglas för vänster) och bak. Animation: idle A/B (andas,
   svans/vinge), blink, gång A/B (ben/armar), attack (öppen
   mun/klo fram + elementgnistor). Spriten cachas som canvas
   och blitas med imageSmoothing av, så pixlarna är skarpa
   i världen, i panelikoner och på startskärmen. Samma
   drawVM-API som förut — inget annat system rörs. */
const isMascotSp=sp=>!!(sp&&window.VALVREG&&window.VALVREG.migOf(sp.id)===1);
const PXW=56,PXH=52,PXGROUND=49;
const pxCache=new Map();
function pxPalette(sp,mascot,astral,sil,hit){
 if(hit)return{B:'#ffffff',D:'#e8e8e8',L:'#ffffff',A:'#ffffff',a:'#e8e8e8',
  C:'#ffffff',O:'#cfcfcf',E:'#ffffff',W:'#ffffff',M:'#ffffff',G:'#ffffff',R:'#ffffff',P:'#ffffff'};
 if(sil)return{B:'#2a2438',D:'#241f38',L:'#3a3450',A:'#2a2438',a:'#241f38',
  C:'#3a3450',O:'#17121f',E:'#2a2438',W:'#2a2438',M:'#241f38',G:'#2a2438',R:'#2a2438',P:'#2a2438'};
 if(mascot&&!astral)return{B:'#3a2a4a',D:'#241830',L:'#5a4470',A:'#ff7a1e',
  a:'#c93a1e',C:'#ffe3b3',O:'#171021',E:'#1a1024',W:'#ffffff',M:'#7a1a22',
  G:'#f4e3c0',R:'#ffd34d',P:'#ff8a7a'};
 const c1=astral?'#1e3a5e':sp.c1,c2=astral?'#7ad4ff':sp.c2,c3=astral?'#ffe9a0':sp.c3;
 return{B:c1,D:shadeC(c1,-.34),L:shadeC(c1,.30),A:c2,a:shadeC(c2,-.30),
  C:c3,O:shadeC(c1,-.62),E:(sp.el==='skugga'||sp.el==='fel')?'#a8ff5e':
  sp.el==='eld'?'#ffd34d':'#141c28',W:'#ffffff',M:'#7a1a22',
  G:'#e8b34a',R:'#e84a6a',P:'#ff9a8a'}}
/* Bygg pixelkartan för en art. view: 'front'|'side'|'back',
   fr: 0 idleA 1 idleB 2 gångA 3 gångB 4 attack 5 blink.
   Returnerar {rows:[52 strängar],pal:{tecken:färg}}. */
function pxSprite(sp,view,fr,opt){
 opt=opt||{};const mascot=!!opt.mascot;
 const F=sp.feat,R=rng(F.seed^0x51ab);
 const seedVar=[R(),R(),R(),R(),R(),R()];
 const gs=Math.min(1.02,mascot?.87:(sp.stage===0?.81:sp.stage===1?.92:1.01)*(sp.leg?1.05:1));
 const grid=[];for(let y=0;y<PXH;y++)grid.push(new Array(PXW).fill('.'));
 let collect=null;
 const put=(x,y,ch)=>{
  x=Math.round(28+(x-24)*gs);y=Math.round(PXGROUND+(y-45)*gs);
  if(collect){collect.push([x,y]);return}
  if(x>=0&&x<PXW&&y>=0&&y<PXH)grid[y][x]=ch;
  if(gs>1.04){ /* stadium 3: fyll glipor från uppskalningen */
   if(x+1<PXW&&y>=0&&y<PXH&&grid[y][x+1]==='.')grid[y][x+1]=ch;
   if(y>=0&&y+1<PXH&&x>=0&&x<PXW&&grid[y+1][x]==='.')grid[y+1][x]=ch}};
 const rect=(x,y,w,h,ch)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)put(x+i,y+j,ch)};
 const ell=(cx,cy,rx,ry,ch)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)
  for(let x=Math.floor(cx-rx);x<=cx+rx;x++){
   const dx=(x-cx)/rx,dy=(y-cy)/ry;if(dx*dx+dy*dy<=1)put(x,y,ch)}};
 const tri=(x0,y0,x1,y1,x2,y2,ch)=>{
  const minx=Math.min(x0,x1,x2),maxx=Math.max(x0,x1,x2),
        miny=Math.min(y0,y1,y2),maxy=Math.max(y0,y1,y2);
  const d=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);if(!d)return;
  for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){
   const a=((y1-y2)*(x-x2)+(x2-x1)*(y-y2))/d,
         b=((y2-y0)*(x-x2)+(x0-x2)*(y-y2))/d;
   if(a>=-.02&&b>=-.02&&a+b<=1.02)put(x,y,ch)}};
 const line=(x0,y0,x1,y1,w,ch)=>{
  const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)*1.6));
  for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;
   if(w<=1)put(Math.round(x),Math.round(y),ch);
   else ell(x,y,w/2,w/2,ch)}};
 /* form med mörk kontur: dilatera silhuetten 1 px i 'O', fyll sedan */
 const shape=(fn,ch,outline)=>{
  if(outline===false){fn(ch);return}
  collect=[];fn(ch);const pts=collect;collect=null;
  for(const[x,y]of pts)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
   const nx=x+dx,ny=y+dy;
   if(nx>=0&&nx<PXW&&ny>=0&&ny<PXH)grid[ny][nx]='O'}
  for(const[x,y]of pts)if(x>=0&&x<PXW&&y>=0&&y<PXH)grid[y][x]=ch};
 const atk=fr===4,walk=fr===2||fr===3,ph2=fr===3?1:fr===2?-1:0;
 const bob=fr===1?1:0,blink=fr===5;
 const sway=(fr===1?2:fr===3?2:fr===2?-2:0);
 const eyeStyle=Math.floor(seedVar[0]*3); /* 0 rund 1 arg 2 sömnig */
 /* --- gemensamma delar --- */
 const eye=(x,y,big)=>{
  if(blink){rect(x-2,y,5,1,'O');return}
  ell(x,y,big?2.2:1.6,big?3:2.2,'O');
  ell(x,y,big?1.3:.9,big?2:1.4,'E');
  put(x,y,'O');put(x-1,y-2,'W');
  if(eyeStyle===1)line(x-2,y-4,x+2,y-3,1,'O');
  if(eyeStyle===2)rect(x-2,y-4,5,1,'O')};
 const eyeSide=(x,y)=>{
  if(blink){rect(x-1,y,4,1,'O');return}
  ell(x,y,1.8,2.4,'O');ell(x,y,1,1.6,'E');
  put(x,y,'O');put(x-1,y-1,'W');
  if(eyeStyle===1)line(x-2,y-3,x+2,y-2,1,'O')};
 const hornsF=(cx,cy,spread,s)=>{
  if(mascot||F.horn)for(const sd of[-1,1]){
   if(F.horn===2&&!mascot)shape(c=>{line(cx+sd*spread,cy,cx+sd*(spread+4),cy-4*s,3,c);
    line(cx+sd*(spread+4),cy-4*s,cx+sd*(spread+2),cy-9*s,2,c)},'C');
   else shape(c=>tri(cx+sd*(spread-2),cy+1,cx+sd*(spread+2),cy-8*s,
    cx+sd*(spread+3),cy+1,c),'C')}};
 const earsF=(cx,cy,spread,s)=>{
  if(!F.ear&&!mascot)return;
  for(const sd of[-1,1]){
   if(F.ear===2&&!mascot)shape(c=>ell(cx+sd*spread,cy,3*s,4*s,c),'D');
   else{shape(c=>tri(cx+sd*(spread-3),cy+2,cx+sd*(spread+1),cy-7*s,
     cx+sd*(spread+3),cy+2,c),'B');
    tri(cx+sd*(spread-1),cy+1,cx+sd*(spread+1),cy-4*s,cx+sd*(spread+2),cy+1,'R')}}};
 const crestF=(cx,cy,s)=>{
  const n=mascot?0:F.crest;if(!n)return;
  for(let i=0;i<2+n;i++){const x=cx-4+i*(8/Math.max(1,1+n));
   shape(c=>tri(x-2,cy+1,x,cy-(7-Math.abs(i-(1+n)/2)*1.6)*s,x+2,cy+1,c),'A')}};
 const spikesBack=(x0,x1,y,n)=>{
  if(!F.spike&&!mascot)return;const m=Math.min(5,(F.spike||2)+2);
  for(let i=0;i<m;i++){const x=x0+(x1-x0)*(m===1?.5:i/(m-1));
   shape(c=>tri(x-2,y+1,x-1,y-5,x+2,y+1,c),'A')}};
 const spotsOn=(cx,cy,rx,ry)=>{
  if(mascot){ /* lavasprickor */
   line(cx-7,cy-2,cx-3,cy+1,1,'A');line(cx-3,cy+1,cx+1,cy-2,1,'A');
   line(cx+1,cy-2,cx+6,cy+1,1,'A');line(cx-5,cy+4,cx-1,cy+6,1,'A');
   line(cx+3,cy+5,cx+7,cy+3,1,'R');return}
  if(F.spot===1){const rr=rng(F.seed^0x77);
   for(let i=0;i<6;i++){const a=rr()*6.28,d=rr()*.75;
    ell(cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,1+rr()*1.6,1+rr(),i%2?'A':'a')}}
  else if(F.spot===2){for(let i=-1;i<=1;i++)
   line(cx+i*rx*.45,cy-ry*.8,cx+i*rx*.45,cy+ry*.8,2,'A')}};
 const wingF=(cx,cy,s,back)=>{
  if(!F.wing&&!mascot)return;const lift=fr===1||fr===3?-3:atk?-5:0;
  for(const sd of[-1,1]){
   shape(c=>{tri(cx+sd*4,cy,cx+sd*(17*s),cy-13*s+lift,cx+sd*(18*s),cy+3*s+lift*.4,c);
    tri(cx+sd*4,cy+4,cx+sd*(18*s),cy+3*s+lift*.4,cx+sd*(12*s),cy+11*s,c)},back?'D':'a');
   line(cx+sd*5,cy+1,cx+sd*(16*s),cy-10*s+lift,1,'A');
   line(cx+sd*6,cy+4,cx+sd*(15*s),cy+3*s+lift*.4,1,'A')}};
 const wingSide=(cx,cy,s)=>{
  if(!F.wing&&!mascot)return;const lift=fr===1||fr===3?-3:atk?-5:0;
  shape(c=>{tri(cx,cy,cx-16*s,cy-14*s+lift,cx-19*s,cy+2*s+lift*.4,c);
   tri(cx,cy+5,cx-19*s,cy+2*s+lift*.4,cx-11*s,cy+12*s,c)},'a');
  line(cx-1,cy+1,cx-15*s,cy-11*s+lift,1,'A');
  line(cx-2,cy+5,cx-16*s,cy+2*s+lift*.4,1,'A')};
 const tailTip=(x,y)=>{
  if(mascot){ /* hjärtformad låga */
   const f=atk?1:0;
   ell(x-2,y-2,2+f,2+f,'A');ell(x+2,y-2,2+f,2+f,'A');
   tri(x-4-f,y-1,x+4+f,y-1,x,y+4+f,'A');
   ell(x-1,y-2,1,1,'R');ell(x+1,y-2,1,1,'R');
   tri(x-2,y-1,x+2,y-1,x,y+2,'R');return}
  if(F.tail===1)shape(c=>ell(x,y,3,3,c),'A');
  else if(F.tail===2)shape(c=>tri(x-3,y+2,x,y-6,x+3,y+2,c),'A')};
 const tailSide=(x,y,len)=>{
  if(!F.tail&&!mascot)return;
  const ty=y-6+sway;
  shape(c=>{line(x,y,x-len*.55,y-3+sway*.6,4,c);
   line(x-len*.55,y-3+sway*.6,x-len,ty,3,c)},'B');
  tailTip(x-len,ty)};
 const tailFront=(cx,cy)=>{
  if(!F.tail&&!mascot)return;
  const sd=seedVar[1]<.5?-1:1;
  shape(c=>{line(cx+sd*10,cy,cx+sd*16,cy+2,4,c);
   line(cx+sd*16,cy+2,cx+sd*17,cy-6+sway,3,c)},'B');
  tailTip(cx+sd*17,cy-8+sway)};
 const tailBack=(cx,cy)=>{
  if(!F.tail&&!mascot)return;
  shape(c=>{line(cx,cy,cx+sway,cy+8,4,c);
   line(cx+sway,cy+8,cx+sway*1.6,cy+13,3,c)},'B');
  tailTip(cx+sway*1.6,cy+14)};
 const mouthF=(cx,cy,w)=>{
  if(atk){ell(cx,cy,w,w*.75,'M');
   for(let i=-1;i<=1;i++)tri(cx+i*w*.55-1,cy-w*.6,cx+i*w*.55+1,cy-w*.6,
    cx+i*w*.55,cy-w*.1,'W');
   tri(cx-1,cy+w*.6,cx+1,cy+w*.6,cx,cy+w*.15,'W')}
  else{line(cx-w,cy,cx,cy+2,1,'O');line(cx,cy+2,cx+w,cy,1,'O');
   tri(cx+w-2,cy+1,cx+w,cy+1,cx+w-1,cy+4,'W')}};
 const burst=(x,y,dir)=>{
  if(!atk)return;const rr=rng(F.seed^0x99);
  for(let i=0;i<6;i++){const d=1+i*.6,off=(rr()-.5)*(2+i*.9);
   const px=x+dir*d,py=y+off*.7;
   put(Math.round(px),Math.round(py),i<3?'R':i<6?'A':'a');
   if(i<5)put(Math.round(px),Math.round(py)+1,i<2?'R':'A')}};
 const legF=(x,y,len,ch,step)=>{
  shape(c=>{rect(x-2,y,5,len,c);ell(x+step,y+len,4,2,c)},ch||'B')};
 const armF=(cx,cy,sd,len)=>{
  const sw=walk?ph2*sd*3:atk?0:sway*.5;
  const hx=cx+sd*13+(atk?sd*2:0),hy=cy+len+(atk?-6:sw*.4);
  shape(c=>line(cx+sd*9,cy,hx,hy,5,c),'B');
  shape(c=>ell(hx,hy+1,3,3,c),'B');
  for(let i=-1;i<=1;i++)put(hx+i*2,hy+4,'C')};
 /* mjuk skuggning: ljus kant uppe/vänster, mörk nere/höger på B/A */
 const shadePass=()=>{
  const src=grid.map(r=>r.slice());
  for(let y=0;y<PXH;y++)for(let x=0;x<PXW;x++){
   const ch=src[y][x];if(ch!=='B'&&ch!=='A')continue;
   const up=y>0?src[y-1][x]:'.',dn=y<PXH-1?src[y+1][x]:'.',
         lf=x>0?src[y][x-1]:'.',rt=x<PXW-1?src[y][x+1]:'.';
   if(ch==='B'&&(up==='O'||up==='.')&&y>2)grid[y][x]='L';
   else if(ch==='B'&&lf==='O'&&up!=='O')grid[y][x]='L';
   else if((dn==='O'||dn==='.')&&y<PXH-3)grid[y][x]=ch==='B'?'D':'a';
   else if(ch==='B'&&rt==='O')grid[y][x]='D'}};
 const body=sp.body;
 /* ================= kroppsplaner ================= */
 if(body==='best'||body==='drake'){
  const drake=body==='drake';
  if(view==='side'){
   wingSide(24,26,drake?.95:.8);
   tailSide(12,32,10);
   for(const[fx,ch]of[[15,'D'],[31,'D']])
    shape(c=>{line(fx,34,fx+(walk?-ph2*4:0),43,5,c);
     ell(fx+(walk?-ph2*4:0)+2,44,4,2,c)},ch);
   shape(c=>ell(22,31+bob,14,9,c),'B');
   ell(23,35+bob,7.5,3.4,'C');spotsOn(19,28+bob,9,5);
   spikesBack(12,30,23+bob,4);
   for(const[fx]of[[17],[34]])
    shape(c=>{line(fx,35,fx+(walk?ph2*4:0),43,5,c);
     ell(fx+(walk?ph2*4:0)+2,44,4,2,c);
     put(fx+(walk?ph2*4:0)+5,44,'C')},'B');
   const hx=34+(atk?3:0),hy=21+bob;
   shape(c=>ell(hx,hy,8,7,c),'B');
   earsF(hx-2,hy-6,4,.8);hornsF(hx-2,hy-6,4,.9);
   shape(c=>ell(hx+7,hy+3,5,3.5,c),'C');
   put(hx+11,hy+2,'O');put(hx+10,hy+1,'O');
   if(atk){ell(hx+7,hy+6,4,2,'M');
    tri(hx+4,hy+5,hx+6,hy+5,hx+5,hy+8,'W');
    tri(hx+8,hy+5,hx+10,hy+5,hx+9,hy+8,'W');burst(hx+7,hy+4,1)}
   else line(hx+5,hy+6,hx+10,hy+5,1,'O');
   eyeSide(hx+2,hy-2);
   if(F.eye===3)eyeSide(hx-2,hy-5);
  }else if(view==='front'){
   wingF(24,27,drake?1.05:.8,false);
   tailFront(24,36);
   legF(15,36,7,'D',0);legF(33,36,7,'D',0);
   shape(c=>ell(24,33+bob,12,9,c),'B');
   ell(24,37+bob,7,5,'C');
   if(drake)for(let i=0;i<2;i++)line(20,35+i*3+bob,28,35+i*3+bob,1,'D');
   legF(19,38,6,'B',walk?ph2*2:0);legF(29,38,6,'B',walk?-ph2*2:0);
   const hy=18+bob+(atk?2:0);
   earsF(24,hy-7,7,1);hornsF(24,hy-7,5,1);crestF(24,hy-8,1);
   shape(c=>ell(24,hy,9,8,c),'B');
   for(const sd of[-1,1])shape(c=>tri(24+sd*8,hy+2,24+sd*12,hy+6,24+sd*7,hy+7,c),'D');
   spotsOn(24,hy-4,6,3);
   shape(c=>ell(24,hy+5,6,4,c),'C');
   put(23,hy+3,'O');put(25,hy+3,'O');put(24,hy+4,'O');
   mouthF(24,hy+7,4);
   eye(19,hy-2,true);eye(29,hy-2,true);
   if(F.eye===3)eye(24,hy-6,false);
   if(mascot&&!opt.sil&&!opt.hit){ell(16,hy+4,2,1,'P');ell(32,hy+4,2,1,'P')}
   if(atk)burst(24,hy+13,0);
  }else{ /* bak */
   wingF(24,27,drake?1.1:.85,true);
   shape(c=>ell(24,33+bob,12,9,c),'B');
   spotsOn(24,31+bob,9,6);spikesBack(16,32,25+bob,4);
   legF(16,37,7,'B',walk?ph2*2:0);legF(32,37,7,'B',walk?-ph2*2:0);
   const hy=18+bob;
   earsF(24,hy-7,7,1);hornsF(24,hy-7,5,1);crestF(24,hy-8,1);
   shape(c=>ell(24,hy,9,8,c),'B');
   spotsOn(24,hy,6,5);spikesBack(19,29,hy-6,3);
   tailBack(24,38+bob);
  }
 }
 else if(body==='tvaben'){
  if(view==='side'){
   wingSide(22,24,.75);tailSide(18,34,12);
   shape(c=>{line(22,34,22+(walk?-ph2*5:0),43,6,c);
    ell(24+(walk?-ph2*5:0),44,4,2,c)},'D');
   shape(c=>ell(23,27+bob,8,11,c),'B');
   ell(27,30+bob,4,8,'C');spotsOn(20,24+bob,5,7);
   shape(c=>{line(25,35,25+(walk?ph2*5:0),43,6,c);
    ell(27+(walk?ph2*5:0),44,4,2,c)},'B');
   const sw=walk?-ph2*4:atk?7:sway;
   shape(c=>line(26,22+bob,31+sw*.6,31+(atk?-4:0),5,c),'B');
   shape(c=>ell(32+sw*.6,32+(atk?-5:0),3,3,c),'B');
   for(let i=-1;i<=1;i++)put(34+sw*.6,32+i*2+(atk?-5:0),'C');
   const hx=27+(atk?2:0),hy=13+bob;
   earsF(hx-2,hy-6,4,.85);hornsF(hx-2,hy-6,4,.9);crestF(hx-1,hy-7,.9);
   shape(c=>ell(hx,hy,7.5,7,c),'B');
   shape(c=>ell(hx+6,hy+3,4,3,c),'C');put(hx+9,hy+2,'O');
   if(atk){ell(hx+6,hy+5,3,2,'M');burst(hx+11,hy+4,1)}
   else line(hx+4,hy+5,hx+8,hy+4,1,'O');
   eyeSide(hx+2,hy-2);if(F.eye===3)eyeSide(hx-2,hy-5);
  }else if(view==='front'){
   wingF(24,24,.75,false);tailFront(24,36);
   legF(18,36,8,'B',walk?ph2*2:0);legF(30,36,8,'B',walk?-ph2*2:0);
   shape(c=>ell(24,27+bob,10,11,c),'B');
   ell(24,30+bob,6,8,'C');spotsOn(24,22+bob,7,4);
   armF(24,22+bob,-1,13);armF(24,22+bob,1,13);
   const hy=13+bob+(atk?1:0);
   earsF(24,hy-6,6,1);hornsF(24,hy-6,4.5,1);crestF(24,hy-7,1);
   shape(c=>ell(24,hy,8,7.5,c),'B');
   shape(c=>ell(24,hy+4,5,3.5,c),'C');
   put(23,hy+2,'O');put(25,hy+2,'O');
   mouthF(24,hy+6,3.5);
   eye(20,hy-2,true);eye(28,hy-2,true);
   if(F.eye===3)eye(24,hy-5,false);
   if(atk)burst(24,hy+12,0);
  }else{
   wingF(24,24,.8,true);
   legF(18,36,8,'B',walk?ph2*2:0);legF(30,36,8,'B',walk?-ph2*2:0);
   shape(c=>ell(24,27+bob,10,11,c),'B');
   spotsOn(24,27+bob,8,9);spikesBack(18,30,17+bob,3);
   armF(24,22+bob,-1,13);armF(24,22+bob,1,13);
   const hy=13+bob;
   earsF(24,hy-6,6,1);hornsF(24,hy-6,4.5,1);crestF(24,hy-7,1);
   shape(c=>ell(24,hy,8,7.5,c),'B');spotsOn(24,hy,5,5);
   tailBack(24,35+bob);
  }
 }
 else if(body==='orm'){
  if(view==='side'){
   shape(c=>ell(16,41,13,5,c),'D');
   shape(c=>ell(18,37+bob,11,4.5,c),'B');
   line(9,36+bob,27,36+bob,1,'a');line(6,40,28,40,1,'a');
   tailTip(4,36+sway);
   shape(c=>{line(24,36+bob,30,26+bob,9,c);line(30,26+bob,34,19+bob,8,c)},'B');
   ell(29,29+bob,3,7,'C');
   shape(c=>ell(31,20+bob,7,10,c),'D'); /* huva */
   ell(31,20+bob,4,7,'A');
   const hx=36+(atk?3:walk?ph2*2:0),hy=16+bob;
   hornsF(hx-3,hy-5,3.5,.8);crestF(hx-2,hy-6,.9);
   shape(c=>ell(hx,hy,7,5.5,c),'B');
   shape(c=>ell(hx+6,hy+2,4,3,c),'C');
   if(atk){ell(hx+6,hy+4,3,2,'M');
    tri(hx+4,hy+3,hx+6,hy+3,hx+5,hy+6,'W');burst(hx+7,hy+3,1)}
   line(hx+8,hy+3,hx+11,hy+3,1,'R');
   line(hx+11,hy+3,hx+13,hy+1,1,'R');line(hx+11,hy+3,hx+13,hy+5,1,'R');
   eyeSide(hx+2,hy-2);if(F.eye===3)eyeSide(hx-2,hy-4);
  }else if(view==='front'){
   shape(c=>ell(24+(walk?ph2:0),42,14,4.5,c),'D');
   shape(c=>ell(24+(walk?-ph2:0),38+bob,11,4,c),'B');
   line(15,37+bob,33,37+bob,1,'a');line(13,41,35,41,1,'a');
   shape(c=>ell(24,19+bob,13,12,c),'D'); /* huva */
   ell(24,19+bob,9,9,'A');ell(24,19+bob,6,6,'a');
   shape(c=>rect(20,24+bob,9,13,c),'B');
   ell(24,31+bob,4,7,'C');
   const hy=16+bob+(atk?2:0);
   hornsF(24,hy-6,5,.9);crestF(24,hy-7,1);
   shape(c=>ell(24,hy,8,7,c),'B');
   shape(c=>ell(24,hy+4,5,3.5,c),'C');
   put(23,hy+2,'O');put(25,hy+2,'O');
   mouthF(24,hy+6,3.5);
   line(24,hy+8,24,hy+12,1,'R');
   line(24,hy+12,21,hy+14,1,'R');line(24,hy+12,27,hy+14,1,'R');
   eye(20,hy-2,true);eye(28,hy-2,true);
   if(F.eye===3)eye(24,hy-5,false);
   if(atk)burst(24,hy+13,0);
  }else{
   shape(c=>ell(24+(walk?ph2:0),42,14,4.5,c),'D');
   shape(c=>ell(24+(walk?-ph2:0),38+bob,11,4,c),'B');
   shape(c=>ell(24,19+bob,13,12,c),'D');
   ell(24,19+bob,9,9,'A');
   ell(18,16+bob,3,4,'C');ell(30,16+bob,3,4,'C'); /* huvans mönster */
   ell(18,16+bob,1.4,2,'O');ell(30,16+bob,1.4,2,'O');
   shape(c=>line(24,24+bob,24,37+bob,9,c),'B');spotsOn(24,31+bob,4,6);
   const hy=13+bob;
   hornsF(24,hy-4,5,.9);crestF(24,hy-5,1);
   shape(c=>ell(24,hy,7,6,c),'B');spotsOn(24,hy,4,4);
   tailTip(38,40+sway);
  }
 }
 else if(body==='fagel'){
  const crestBird=(cx,cy,dir)=>{
   for(let i=0;i<3;i++)shape(c=>tri(cx+dir*i*2-1,cy+2,
    cx+dir*(2+i*3),cy-6-i,cx+dir*i*2+2,cy+2,c),'A')};
  if(view==='side'){
   for(let i=-1;i<=1;i++)shape(c=>tri(13,32+bob+i*3,2,40+i*4+sway*.5,
    13,37+bob+i*3,c),i?'D':'A');
   shape(c=>{line(24,38,24+(walk?-ph2*3:0),44,2,c);
    line(24+(walk?-ph2*3:0),44,29+(walk?-ph2*3:0),45,2,c)},'G');
   shape(c=>ell(23,30+bob,12,10,c),'B');
   ell(28,34+bob,7,6,'C');spotsOn(19,25+bob,7,4);
   const lift=fr===1||fr===3?-3:atk?-6:0;
   shape(c=>{tri(28,24+bob,10,20+bob+lift,12,36+bob+lift*.4,c);
    tri(28,30+bob,12,36+bob+lift*.4,24,38+bob,c)},'a');
   line(26,27+bob,14,24+bob+lift,1,'A');
   line(25,31+bob,15,32+bob+lift*.4,1,'A');
   shape(c=>{line(27,38,27+(walk?ph2*3:0),44,2,c);
    line(27+(walk?ph2*3:0),44,32+(walk?ph2*3:0),45,2,c)},'G');
   const hx=34+(atk?2:0),hy=18+bob;
   crestBird(hx-3,hy-5,-1);earsF(hx-2,hy-5,3.5,.8);
   shape(c=>ell(hx,hy,7,6.5,c),'B');
   shape(c=>tri(hx+5,hy-2,hx+13,hy+1,hx+5,hy+3,c),'G');
   if(atk){shape(c=>tri(hx+5,hy+3,hx+11,hy+6,hx+5,hy+6,c),'a');
    burst(hx+9,hy+2,1)}
   eyeSide(hx+2,hy-2);if(F.eye===3)eyeSide(hx-2,hy-4);
   ell(hx+1,hy+4,3,2,'C');
  }else if(view==='front'){
   for(const sd of[-1,1])for(let i=0;i<2;i++)
    shape(c=>tri(24+sd*7,38+bob,24+sd*(13+i*3),45,24+sd*4,41+bob,c),i?'D':'A');
   shape(c=>ell(24,30+bob,11,12,c),'B');
   ell(24,34+bob,7,8,'C');spotsOn(24,25+bob,7,4);
   const lift=atk?-5:fr===1?-2:0;
   for(const sd of[-1,1]){
    shape(c=>{tri(24+sd*9,22+bob,24+sd*16,30+bob+lift,24+sd*10,40+bob,c)},'a');
    line(24+sd*11,27+bob+lift*.5,24+sd*13,36+bob,1,'A')}
   for(const sd of[-1,1]){const stp=walk?ph2*sd*2:0;
    shape(c=>{line(24+sd*4,42,24+sd*4+stp,45,2,c);
    line(24+sd*4+stp,45,24+sd*4+stp-3,46,1,c);
    line(24+sd*4+stp,45,24+sd*4+stp+3,46,1,c)},'G')}
   const hy=15+bob+(atk?1:0);
   crestBird(24,hy-6,0);earsF(24,hy-6,6,.9);
   shape(c=>ell(24,hy,8.5,7.5,c),'B');
   ell(24,hy+4,5,3.5,'C');
   shape(c=>tri(20,hy+1,28,hy+1,24,hy+(atk?9:7),c),'G');
   if(atk)burst(24,hy+12,0);
   eye(18,hy-2,true);eye(30,hy-2,true);
   if(F.eye===3)eye(24,hy-5,false);
  }else{
   for(let i=-2;i<=2;i++)shape(c=>tri(24+i*3,36+bob,24+i*5+(walk?ph2*2:0),46,
    24+i*3+3,36+bob,c),i%2?'D':'A');
   shape(c=>ell(24,29+bob,11,12,c),'B');
   spotsOn(24,28+bob,8,9);
   for(const sd of[-1,1]){
    shape(c=>tri(24+sd*8,20+bob,24+sd*15,30+bob,24+sd*8,40+bob,c),'a');
    line(24+sd*10,25+bob,24+sd*11,35+bob,1,'A')}
   const hy=14+bob;
   crestBird(24,hy-6,0);earsF(24,hy-6,6,.9);
   shape(c=>ell(24,hy,8.5,7.5,c),'B');spotsOn(24,hy,5,5);
  }
 }
 else if(body==='klump'){
  if(view==='side'){
   tailSide(12,36,9);
   shape(c=>ell(16+(walk?-ph2*3:0),44,5,2.5,c),'D');
   shape(c=>ell(23,29+bob,14,15,c),'B');
   ell(29,36+bob,7,8,'C');spotsOn(18,22+bob,8,6);
   hornsF(20,16+bob,4,.9);earsF(20,16+bob,6,.9);crestF(22,15+bob,1);
   spikesBack(12,26,16+bob,3);
   shape(c=>ell(31+(walk?ph2*3:0),44,5,2.5,c),'B');
   const ax=34+(atk?4:walk?ph2*3:0),ay=30+bob+(atk?-4:0);
   shape(c=>line(32,28+bob,ax,ay,5,c),'B');
   shape(c=>ell(ax,ay,3,3,c),'B');
   eyeSide(31,24+bob);if(F.eye===3)eyeSide(25,20+bob);
   if(atk){ell(35,31+bob,3.5,2.5,'M');burst(40,30+bob,1)}
   else line(32,31+bob,36,30+bob,1,'O');
   ell(33,28+bob,2,1.4,'R');
  }else if(view==='front'){
   tailFront(24,38);
   shape(c=>ell(15,44,5,2.5,c),'D');shape(c=>ell(33,44,5,2.5,c),'D');
   shape(c=>ell(24,29+bob,15,15,c),'B');
   ell(24,36+bob,8,8,'C');spotsOn(24,20+bob,10,5);
   hornsF(24,16+bob,7,1);earsF(24,16+bob,10,1);crestF(24,15+bob,1);
   armF(24,28+bob,-1,9);armF(24,28+bob,1,9);
   eye(18,25+bob,true);eye(30,25+bob,true);
   if(F.eye===3)eye(24,19+bob,false);
   mouthF(24,32+bob,4.5);
   ell(15,30+bob,2.4,1.6,'R');ell(33,30+bob,2.4,1.6,'R');
   if(atk)burst(24,40+bob,0);
  }else{
   shape(c=>ell(15,44,5,2.5,c),'D');shape(c=>ell(33,44,5,2.5,c),'D');
   shape(c=>ell(24,29+bob,15,15,c),'B');
   spotsOn(24,28+bob,11,11);spikesBack(15,33,16+bob,4);
   hornsF(24,16+bob,7,1);earsF(24,16+bob,10,1);crestF(24,15+bob,1);
   armF(24,28+bob,-1,9);armF(24,28+bob,1,9);
   tailBack(19,37+bob);
  }
 }
 else if(body==='spindel'){
  const legsSide=(ch,off,far)=>{
   for(let i=0;i<4;i++){if(far&&i%2)continue;
    const hx=17+i*3.5,kx=7+i*8.5+off,
     fx=3+i*11+off,lift=walk&&((i+(ph2>0?1:0))%2)?3:0;
    shape(c=>{line(hx,32+bob,kx,17+bob,2.2,c);
     line(kx,17+bob,fx,45-lift,2.2,c)},ch);
    if(!far)ell(kx,17+bob,1.7,1.7,'A')}};
  if(view==='side'){
   legsSide('D',-3,true);
   legsSide('B',1);
   shape(c=>ell(14,27+bob,10.5,9,c),'B');
   ell(12,24+bob,6.5,6,'A');ell(12,24+bob,3.2,3.2,'C');
   ell(12,24+bob,1.5,1.5,'a');spotsOn(17,33+bob,6,4);
   if(F.spike>2)spikesBack(6,19,19+bob,2);
   shape(c=>ell(29,27+bob,7.5,6.5,c),'B');
   ell(32,30+bob,4,3,'C');
   hornsF(27,22+bob,3.5,.75);crestF(27,21+bob,.8);
   shape(c=>tri(34,32+bob,37,32+bob,35,38+bob,c),'C');
   if(atk){ell(36,32+bob,3,2,'M');burst(41,31+bob,1)}
   eyeSide(32,25+bob);eyeSide(28,23+bob);
   if(F.eye===3)eyeSide(33,23+bob);
  }else if(view==='front'){
   for(const sd of[-1,1])for(let i=0;i<4;i++){
    const hy=24+i*5+bob,fx=24+sd*(20-i),fy=34+i*3+(walk?((i%2)?ph2:-ph2)*2:0);
    shape(c=>{line(24+sd*9,hy,24+sd*17,hy-7,2,c);
     line(24+sd*17,hy-7,fx,fy+8,2,c)},i%2?'D':'B')}
   shape(c=>ell(24,37+bob,12,9,c),'B');
   ell(24,36+bob,7,6,'A');ell(24,36+bob,3.5,3,'a');
   const hy=21+bob+(atk?1:0);
   hornsF(24,hy-6,4.5,.8);crestF(24,hy-7,.9);
   shape(c=>ell(24,hy,9,8,c),'B');
   spotsOn(24,hy-4,5,3);
   for(const sd of[-1,1])shape(c=>tri(24+sd*3-2,hy+6,24+sd*3+2,hy+6,
    24+sd*3,hy+(atk?13:11),c),'C');
   if(atk){ell(24,hy+6,4,2.5,'M');burst(24,hy+15,0)}
   eye(19,hy-1,true);eye(29,hy-1,true);
   eye(15,hy+2,false);eye(33,hy+2,false);
   if(F.eye===3)eye(24,hy-5,false);
  }else{
   shape(c=>ell(24,33+bob,12.5,12,c),'B');
   ell(24,32+bob,8.5,8,'A');ell(24,32+bob,5,4.5,'a');
   ell(24,32+bob,2,2,'C');spotsOn(24,38+bob,9,4);
   spikesBack(15,33,22+bob,4);
   const hy=17+bob;
   hornsF(24,hy-5,4.5,.8);crestF(24,hy-6,.9);
   shape(c=>ell(24,hy,8,7,c),'B');spotsOn(24,hy,5,4);
   for(const sd of[-1,1])for(let i=0;i<4;i++){
    const ly=23+i*5+bob,lift=walk&&((i+(ph2>0?1:0))%2)?3:0;
    shape(c=>{line(24+sd*8,ly,24+sd*16,ly-7,2,c);
     line(24+sd*16,ly-7,24+sd*(21-i*1.5),43+i*.7-lift,2,c)},i%2?'D':'B')}
  }
 }
 else if(body==='spoke'){
  const sheet=(cx,top,w)=>{
   shape(c=>{ell(cx,top+w*.55,w,w*.75,c);
    rect(cx-w,top+w*.55,w*2,26,c);
    for(let i=0;i<5;i++){const x=cx-w+i*(w*2/5);
     tri(x,top+w*.55+26,x+w*2/5,top+w*.55+26,
      x+w/5,top+w*.55+26+4+((i%2)?2:-1)+(fr===1?1:0)+(walk?((i+(ph2>0?1:0))%2?2:-2):0),c)}},'B')};
  if(view==='side'){
   shape(c=>line(20,26+bob,11,32+bob+sway,5,c),'D');
   sheet(23,10+bob,11);
   spotsOn(20,30+bob,7,8);
   const ax=34+(atk?5:0),ay=27+bob+(atk?-3:sway);
   shape(c=>line(30,25+bob,ax,ay,5,c),'B');
   shape(c=>ell(ax,ay,3,3.5,c),'B');
   hornsF(21,12+bob,4,.85);crestF(21,11+bob,.95);
   if(blink)rect(29,21+bob,5,1,'O');
   else{ell(31,21+bob,2.4,3.8,'O');ell(31,21+bob,1.4,2.8,'A');
    put(30,18+bob,'W')}
   if(atk){ell(32,28+bob,2.5,3.5,'M');burst(40,26+bob,1)}
   else ell(31,28+bob,1.6,2.2,'O');
  }else if(view==='front'){
   armF(24,24+bob,-1,10);armF(24,24+bob,1,10);
   sheet(24,9+bob,12);
   if(F.spot===2){line(15,32+bob,33,32+bob,2,'A');
    line(16,38+bob,32,38+bob,2,'A')}
   else spotsOn(24,34+bob,8,6);
   hornsF(24,11+bob,6,.9);crestF(24,10+bob,1);earsF(24,12+bob,9,.9);
   if(blink){rect(17,21+bob,5,1,'O');rect(27,21+bob,5,1,'O')}
   else{ell(19,21+bob,2.6,4,'O');ell(29,21+bob,2.6,4,'O');
    ell(19,21+bob,1.6,3,'A');ell(29,21+bob,1.6,3,'A');
    put(18,18+bob,'W');put(28,18+bob,'W')}
   if(F.eye===3){ell(24,15+bob,2,3,'O');ell(24,15+bob,1.2,2,'A')}
   ell(24,29+bob,2.4,atk?4:2.8,atk?'M':'O');
   if(atk)burst(24,38+bob,0);
  }else{
   armF(24,24+bob,-1,10);armF(24,24+bob,1,10);
   sheet(24,9+bob,12);
   spotsOn(24,28+bob,9,10);spikesBack(17,31,13+bob,3);
   hornsF(24,11+bob,6,.9);crestF(24,10+bob,1);earsF(24,12+bob,9,.9);
  }
 }
 else if(body==='golem'){
  const rock=(cx,cy,w,h,ch)=>{
   shape(c=>{rect(cx-w,cy-h,w*2,h*2,c);
    ell(cx-w,cy-h,3,3,c);ell(cx+w,cy-h,3,3,c);
    ell(cx-w,cy+h,3,3,c);ell(cx+w,cy+h,3,3,c)},ch||'B')};
  const crystal=(cx,cy,s)=>{
   shape(c=>{tri(cx-4*s,cy,cx,cy-8*s,cx+4*s,cy,c);
    tri(cx-4*s,cy,cx,cy+7*s,cx+4*s,cy,c)},'A');
   line(cx,cy-7*s,cx,cy+6*s,1,'C')};
  if(view==='side'){
   shape(c=>{line(20,36,20+(walk?-ph2*3:0),43,8,c);
    ell(22+(walk?-ph2*3:0),44,5,2.5,c)},'D');
   rock(22,27+bob,10,11);
   spotsOn(18,24+bob,6,8);
   spikesBack(13,24,17+bob,3);crystal(16,22+bob,.8);
   shape(c=>{line(26,36,26+(walk?ph2*3:0),43,8,c);
    ell(28+(walk?ph2*3:0),44,5,2.5,c)},'B');
   const fx=36+(atk?5:walk?-ph2*3:0),fy=36+(atk?-8:0);
   shape(c=>line(29,22+bob,fx,fy-4,9,c),'B');
   shape(c=>ell(fx,fy,6,5.5,c),'D');
   line(fx-4,fy-2,fx+3,fy+2,1,'A');
   const hx=30+(atk?2:0),hy=13+bob;
   hornsF(hx-2,hy-5,4,.9);
   rock(hx,hy,7,6);
   rect(hx+1,hy-3,7,2,'D'); /* ögonbryn */
   if(blink)rect(hx+4,hy,4,1,'R');else{ell(hx+5,hy,2,2,'R');put(hx+5,hy,'O')}
   shape(c=>rect(hx+3,hy+4,6,3,c),'D');
   tri(hx+4,hy+4,hx+6,hy+4,hx+5,hy+7,'C')
   if(atk){ell(hx+7,hy+4,2.5,2,'M');burst(hx+12,hy+3,1)}
  }else if(view==='front'){
   legF(16,37,7,'D',0);legF(32,37,7,'D',0);
   rock(24,28+bob,12,11);
   line(15,21+bob,20,27+bob,1,'D');line(33,23+bob,29,30+bob,1,'D');
   crystal(24,29+bob,1);
   for(const sd of[-1,1]){
    shape(c=>ell(24+sd*14,20+bob,6,6,c),'D');
    const fx=24+sd*16,fy=38+(atk?-9:walk?ph2*sd*2:0);
    shape(c=>line(24+sd*14,24+bob,fx,fy-4,9,c),'B');
    shape(c=>ell(fx,fy,6,5.5,c),'D');
    line(fx-4,fy-2,fx+3,fy+2,1,'A')}
   const hy=12+bob+(atk?1:0);
   hornsF(24,hy-5,6,1);crestF(24,hy-6,.9);
   rock(24,hy,8,6.5);
   rect(17,hy-3,14,2,'D');
   if(blink){rect(19,hy,4,1,'R');rect(26,hy,4,1,'R')}
   else{ell(20,hy,2.1,2.1,'R');ell(28,hy,2.1,2.1,'R');
    put(20,hy,'O');put(28,hy,'O')}
   if(F.eye===3)ell(24,hy-5,1.8,1.8,'R');
   shape(c=>rect(20,hy+4,9,3,c),'D');
   tri(21,hy+4,23,hy+4,22,hy+7,'C');tri(26,hy+4,28,hy+4,27,hy+7,'C');
   if(atk){ell(24,hy+5,3.5,2,'M');burst(24,hy+12,0)}
   else line(21,hy+5,28,hy+5,1,'O');
  }else{
   legF(16,37,7,'B',walk?ph2*2:0);legF(32,37,7,'B',walk?-ph2*2:0);
   rock(24,28+bob,12,11);
   line(15,22+bob,33,22+bob,2,'D');line(15,32+bob,33,32+bob,2,'D');
   crystal(24,26+bob,1.15);spikesBack(15,33,18+bob,4);
   for(const sd of[-1,1]){
    shape(c=>ell(24+sd*14,20+bob,6,6,c),'D');
    const fx=24+sd*16,fy=38+(walk?ph2*sd*2:0);
    shape(c=>line(24+sd*14,24+bob,fx,fy-4,9,c),'B');
    shape(c=>ell(fx,fy,6,5.5,c),'D')}
   const hy=12+bob;
   hornsF(24,hy-5,6,1);crestF(24,hy-6,.9);
   rock(24,hy,8,6.5);spotsOn(24,hy,5,4);
  }
 }
 else{ /* fisk / amfibie */
  if(view==='side'){
   shape(c=>{tri(13,28+bob,5,20+bob+sway,7,30+bob,c);
    tri(13,33+bob,6,40+bob,8,31+bob,c)},'A');
   shape(c=>{line(24,36,24+(walk?-ph2*3:0),43,5,c);
    ell(26+(walk?-ph2*3:0),44,4,2,c)},'D');
   shape(c=>ell(23,30+bob,13,9,c),'B');
   ell(25,35+bob,9,5,'C');spotsOn(18,26+bob,8,4);
   spikesBack(13,27,22+bob,4);
   shape(c=>tri(24,30+bob,16,38+bob+(fr===1?2:0),27,37+bob,c),'A');
   shape(c=>{line(30,37,30+(walk?ph2*3:0),43,5,c);
    ell(32+(walk?ph2*3:0),44,4,2,c)},'B');
   const hx=36+(atk?2:0),hy=26+bob;
   hornsF(hx-3,hy-6,3.5,.8);earsF(hx-3,hy-6,5,.8);
   shape(c=>ell(hx,hy,8,6.5,c),'B');
   ell(hx+4,hy+3,4,2.5,'C');
   if(atk){ell(hx+6,hy+3,3,2.2,'M');burst(hx+8,hy+2,1)}
   else line(hx+3,hy+4,hx+8,hy+3,1,'O');
   shape(c=>ell(hx+1,hy-7,3,3,c),'B');
   eyeSide(hx+1,hy-7);
   if(F.eye===3)eyeSide(hx-4,hy-4);
  }else if(view==='front'){
   for(const sd of[-1,1])
    shape(c=>tri(24+sd*10,30+bob,24+sd*18,36+bob+(fr===1?2:0),
     24+sd*9,39+bob,c),'A');
   shape(c=>ell(14+(walk?ph2*2:0),44,5,2.5,c),'D');shape(c=>ell(34-(walk?ph2*2:0),44,5,2.5,c),'D');
   shape(c=>ell(24,33+bob,12,10,c),'B');
   ell(24,37+bob,7,6,'C');spotsOn(24,28+bob,8,4);
   crestF(24,22+bob,1.1);spikesBack(17,31,24+bob,3);
   const hy=21+bob+(atk?1:0);
   hornsF(24,hy-6,6,.85);earsF(24,hy-6,8,.85);
   shape(c=>ell(24,hy,11,8,c),'B');
   ell(24,hy+4,8,4,'C');
   mouthF(24,hy+5,4.5);
   for(const sd of[-1,1])shape(c=>ell(24+sd*6,hy-7,3.5,3.5,c),'B');
   eye(18,hy-7,true);eye(30,hy-7,true);
   if(F.eye===3)eye(24,hy-3,false);
   ell(14,hy+3,2.2,1.5,'R');ell(34,hy+3,2.2,1.5,'R');
   if(atk)burst(24,hy+13,0);
  }else{
   for(const sd of[-1,1])
    shape(c=>tri(24+sd*10,30+bob,24+sd*18,36+bob,24+sd*9,39+bob,c),'A');
   shape(c=>{tri(24,34+bob,16+(walk?ph2*3:0),45,24,42+bob,c);
    tri(24,34+bob,32+(walk?ph2*3:0),45,24,42+bob,c)},'A');
   shape(c=>ell(14+(walk?ph2*2:0),44,5,2.5,c),'D');
   shape(c=>ell(34-(walk?ph2*2:0),44,5,2.5,c),'D');
   shape(c=>ell(24,32+bob,12,11,c),'B');
   spotsOn(24,31+bob,9,8);
   shape(c=>tri(21,24+bob,24,12+bob,27,24+bob,c),'A');
   line(24,14+bob,24,24+bob,1,'a');
   const hy=19+bob;
   hornsF(24,hy-6,6,.85);earsF(24,hy-6,8,.85);
   shape(c=>ell(24,hy,10,7.5,c),'B');spotsOn(24,hy,7,5);
  }
 }
 shadePass();
 /* elementgnistor runt kroppen (idle/attack), deterministiska */
 if(atk&&!opt.sil&&!opt.hit){ /* elementaura vid attack, alla vyer */
  for(let i=0;i<14;i++){const a=i/14*6.283+seedVar[2];
   const x=Math.round(28+Math.cos(a)*24),y=Math.round(27+Math.sin(a)*22);
   if(x>0&&x<PXW-1&&y>0&&y<PXH-1&&grid[y][x]==='.')
    put(x,y,i%2?'A':'R')}}
 if(!opt.sil&&!opt.hit&&(fr===1||atk)){
  const rr=rng(F.seed^0x33);
  for(let i=0;i<(atk?6:4);i++){
   const x=6+Math.floor(rr()*44),y=6+Math.floor(rr()*34);
   if(grid[y][x]==='.'){put(x,y,i%2?'A':'R');
    if(i%2)put(x,y-1,'A')}}}
 return{rows:grid.map(r=>r.join('')),
  pal:pxPalette(sp,mascot,opt.astral,opt.sil,opt.hit)}}
function pxCanvas(sp,view,fr,opt){
 const key=sp.id+'|'+view+'|'+fr+'|'+(opt.mascot?1:0)+
  (opt.astral?1:0)+(opt.sil?1:0)+(opt.hit?1:0);
 let cv=pxCache.get(key);if(cv)return cv;
 if(pxCache.size>900)pxCache.clear();
 const spr=pxSprite(sp,view,fr,opt);
 cv=document.createElement('canvas');cv.width=PXW;cv.height=PXH;
 const g=cv.getContext('2d');
 for(let y=0;y<PXH;y++)for(let x=0;x<PXW;x++){
  const ch=spr.rows[y][x];if(ch==='.')continue;
  g.fillStyle=spr.pal[ch]||'#f0f';g.fillRect(x,y,1,1)}
 pxCache.set(key,cv);return cv}
function drawPixelVM(ctx,sp,x,y,face,scale,tm,o){
 o=o||{};const mascot=isMascotSp(sp);
 const sf=Math.sin(face),cf=Math.cos(face);
 const view=sf>.42?'front':sf<-.42?'back':'side';
 const flip=view==='side'&&cf<0;
 const ph=o.ph||0;
 let fr;
 if(o.lunge>0)fr=4;
 else if(o.walk)fr=Math.floor(tm*7+ph)%2?3:2;
 else if((tm*.45+ph*.13)%3.4>3.22)fr=5;
 else fr=Math.floor(tm*2.2+ph)%2?1:0;
 const cv=pxCanvas(sp,view,fr,{mascot,astral:o.astral&&!o.sil,
  sil:o.sil,hit:o.hit});
 const hov=(sp.body==='spoke'||sp.body==='fagel')?
  5+Math.sin(tm*2.6+ph)*1.8:0;
 const bobY=o.walk?Math.abs(Math.sin(tm*9+ph))*1.6:
  Math.sin(tm*2.2+ph)*.7;
 const atk=o.lunge>0?1:0;
 const DISP=68*scale;
 ctx.save();
 if(o.alpha!=null)ctx.globalAlpha=o.alpha;
 /* chunky markskugga */
 ctx.fillStyle='rgba(0,0,0,.35)';
 const sw=(sp.r*1.15)*scale,sh2=sw*.32;
 ctx.fillRect(x-sw*.8,y+1*scale,sw*1.6,Math.max(2,sh2*.55));
 ctx.fillRect(x-sw,y+2.2*scale,sw*2,Math.max(2,sh2*.5));
 ctx.translate(x+(atk?cf*6*scale:0),
  y+3*scale-(hov+bobY)*scale+(atk?sf*2.4*scale:0));
 if(flip)ctx.scale(-1,1);
 ctx.imageSmoothingEnabled=false;
 ctx.drawImage(cv,-DISP*PXW/PXH/2,-DISP,DISP*PXW/PXH,DISP);
 ctx.restore();
 if(o.astral&&!o.sil&&!o.hit){
  ctx.save();ctx.fillStyle='#ffe9a0';
  for(let i=0;i<5;i++){const a=tm*2.4+i*1.257+ph;
   const sx=x+Math.cos(a)*(sp.r+9)*scale,
         sy=y-24*scale+Math.sin(a*1.7+i)*13*scale;
   const s=Math.max(1.4,scale*1.6);
   ctx.fillRect(sx-s,sy-s/3,s*2,s*.66);
   ctx.fillRect(sx-s/3,sy-s,s*.66,s*2)}
  ctx.font='800 '+Math.round(13*scale)+'px sans-serif';
  ctx.textAlign='center';ctx.fillText('✦',x,y-(sp.r*2+10)*scale);
  ctx.restore()}
 /* maskotens gnistor i idle */
 if(mascot&&!o.sil&&!o.hit&&!atk){
  ctx.save();
  for(let i=0;i<5;i++){
   const cyc=((tm*.35+i*.23+ph*.01)%1);
   const sx=x+Math.sin(i*4.1+tm*1.7)*13*scale,
         sy=y-(10+cyc*30)*scale;
   ctx.globalAlpha=(o.alpha!=null?o.alpha:1)*(1-cyc)*.85;
   ctx.fillStyle=i%2?'#ffd34d':'#ff7a1e';
   const s=Math.max(1.2,(2-cyc)*scale);
   ctx.fillRect(sx-s/2,sy-s/2,s,s)}
  ctx.restore()}}
function drawGlodunge(ctx,sp,x,y,face,scale,tm,o){
 drawPixelVM(ctx,sp,x,y,face,scale,tm,o)}
function drawVM(ctx,sp,x,y,face,scale,tm,o){
 drawPixelVM(ctx,sp,x,y,face,scale,tm,o)}
VM.drawVM=drawVM;VM.pxSprite=pxSprite;VM.pxCanvas=pxCanvas;

/* maskotens läte via ljudmotorn (SFX i js/11-start.js) */
try{if(typeof SFX!=='undefined'&&!SFX.glodunge){
 SFX.glodunge=function(t,o){const v=(o&&o.v)||1;
  aTone(t,880,.16,{type:'triangle',v:.05*v,f2:1320,fd:.12,pan:o&&o.pan,rv:.25});
  aTone(t+.13,1175,.2,{type:'triangle',v:.045*v,f2:1568,fd:.15,pan:o&&o.pan,rv:.25});
  aNoise(t+.02,.22,{f:3200,f2:1800,q:2,v:.018*v,pan:o&&o.pan})};
 SFX.glodungeAtk=function(t,o){const v=(o&&o.v)||1;
  aTone(t,660,.18,{type:'triangle',v:.05*v,f2:990,fd:.13,pan:o&&o.pan,rv:.2});
  if(SFX.fire)SFX.fire(t+.05,{v:v,pan:o&&o.pan})};
 if(typeof GAP!=='undefined'){GAP.glodunge=900;GAP.glodungeAtk=500}}}catch(e){}
/* ---------- vilda valvmonster ---------- */
const wildMons=()=>mobs.filter(m=>m.vmon&&!m.dead);
/* habitat (Robin 2026-12-25): vattenarter vid vatten/fiskeplatser,
   gräsarter (natur/fel/gift) vid gräs/växtlighet, eldarter aldrig
   vid vatten. Artvalet viktas efter spelarens omgivning och
   spawnpositionen måste matcha artens habitat. */
const nearWaterAt=(x,y,r)=>{const tx=Math.floor(x/T),ty=Math.floor(y/T);
 for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(at(tx+dx,ty+dy)===3)return true;return false};
const nearFishAt=(x,y)=>!!(Z.fish&&Z.fish.some(f=>Math.hypot(f.x-x,f.y-y)<260));
const VEGK=new Set(['barr','dodtrad','gran','pil','kaktus','palm','korall']);
const nearVegAt=(x,y)=>!!(Z.decor&&Z.decor.some(d=>VEGK.has(d.k)&&Math.hypot(d.x-x,d.y-y)<210));
const habitatOf=sp=>{const r=regOf(sp.id),el=r?r.el:'';
 return el==='Eld'?'eld':(el==='Vatten'||(r&&r.body==='amfibie'))?'vatten'
 :el==='Natur'?'gras':'fri'};
function pickSpecies(zone){
 /* Fas 3: pool ur registret efter zonens element (ZPOOL), viktad av
    sällsynthet (vanliga vanligast, legendariska sällsynta), stadium
    mot zonens nivåer och habitat mot spelarens omgivning (v704:
    vatten vid vatten/fiske, gräs vid gräs, eld ej vid vatten).
    Mytiska har vikt 0 och filtreras bort — aldrig slumpspawn. */
 const vev=(VM.event&&VM.event.z===zone)?VM.event:null;
 const poolEls=vev?[...(ZPOOL[zone]||[]),...VEV[vev.k].els]:(ZPOOL[zone]||[]);
 const pWater=nearWaterAt(P.x,P.y,3)||nearFishAt(P.x,P.y);
 const pGrass=nearVegAt(P.x,P.y)||zone==='aska'||zone==='trask';
 const lv=lvAt(P.x,P.y),zr=ZLV[zone]||[1,60];
 const cand=[];
 if(window.VALVREG)for(const r of window.VALVREG.list){
  if(r.mythic)continue;
  const main=poolEls.includes(r.el),sec=r.el2&&poolEls.includes(r.el2);
  const waterExtra=pWater&&r.el==='Vatten';
  if(!main&&!sec&&!waterExtra)continue;
  const oid=oldInv(r.id);if(!oid)continue;
  let x=RARW[r.rar]||10;
  if(vev){ /* Fas 5 världshändelse: typens element/sällsynthet upp */
   if(vev.k==='astral')x*=r.rar==='Legendarisk'?4:r.rar==='Episk'?2.5:
    r.rar==='Sällsynt'?1.6:1;
   else x*=VEV[vev.k].els.includes(r.el)?2.2:.5}
  x*=r.stage===0?1:r.stage===1?(lv>zr[0]+(zr[1]-zr[0])*.35?.55:.22)
    :(lv>zr[0]+(zr[1]-zr[0])*.65?.3:.06);
  if(sec&&!main)x*=.35;
  const h=habitatOf(spOf(oid));
  if(h==='vatten')x*=pWater?2.2:.08;
  if(waterExtra&&!main&&!sec)x*=.15; /* vattenarter vid strand i alla zoner, men zonpoolen dominerar */
  else if(h==='gras')x*=pGrass?3:.45;
  else if(h==='eld')x*=pWater?.35:1.8;
  cand.push([oid,x])}
 if(!cand.length)return null;
 let tot=0;for(const[,x]of cand)tot+=x;
 let rr=Math.random()*tot;
 for(const[oid,x]of cand){rr-=x;if(rr<=0)return spOf(oid)}
 return spOf(cand[0][0])}
VM.pickSpecies=pickSpecies;
function spawnWild(forceId,near,opts){
 if(!hero||!Z)return null;
 const zone=Z.z;if(!ZLV[zone]&&!forceId)return null;
 const sp=forceId?spOf(forceId):pickSpecies(zone);
 if(!sp)return null;
 {const r=(opts&&opts.vreg&&window.VALVREG)?window.VALVREG.byId[opts.vreg]
   :regOf(sp.id);
  if(r&&r.mythic&&!(opts&&(opts.admin||opts.vmythTrial)))return null}
 /* mytisk: aldrig slump — endast prövning/admin-test (Fas 5) */
 const hab=habitatOf(sp),green=zone==='aska'||zone==='trask';
 const posHab=(x,y)=>hab==='vatten'?(nearWaterAt(x,y,2)||nearFishAt(x,y))
  :hab==='eld'?!nearWaterAt(x,y,2)
  :hab==='gras'?(nearVegAt(x,y)||green):true;
 let x=P.x,y=P.y,ok=false,fx=0,fy=0,fok=false;
 if(opts&&opts.shared){x=opts.shared.x;y=opts.shared.y;ok=true;fok=true;fx=x;fy=y}
 for(let i=0;i<64&&!ok;i++){
  const a=Math.random()*6.283,d=near?170+Math.random()*160:480+Math.random()*340;
  x=P.x+Math.cos(a)*d;y=P.y+Math.sin(a)*d;
  if(!(x>60&&y>60&&x<Z.N*T-60&&y<Z.N*T-60&&!blocked(x,y,16)&&!safeAt(x,y)))continue;
  if(!fok){fx=x;fy=y;fok=true}
  ok=posHab(x,y)}
 if(!ok){ /* vattenart utan strand i närheten: ingen spawn nu (admin-tvång undantaget) */
  if(hab==='vatten'&&!forceId)return null;
  if(!fok)return null;x=fx;y=fy}
 const zr=ZLV[zone]||[1,60];
 const lv=(opts&&opts.lv)?opts.lv:sp.leg?60:Math.max(zr[0],Math.min(zr[1],
  Math.round(lvAt(x,y)+(Math.random()*5-2)+(sp.stage===2?3:sp.stage===1?1:0))));
 const m=mkMobFrom(BODY[sp.body].t,lv,x,y,{local:1});
 const vr=(opts&&opts.vreg&&window.VALVREG)?window.VALVREG.byId[opts.vreg]:null;
 const st=vr?{mhp:Math.round((18+vr.stats[0]*.62)*(1+.34*(lv-1))),
  dmg:(3.4+vr.stats[1]*.075)*(1+.23*(lv-1))}:stats(sp,lv);
 /* Fas 3 astral: 1/4096 vid giltigt möte (admin kan tvinga via opts) */
 const astralStorm=VM.event&&VM.event.k==='astral'&&VM.event.z===zone;
 m.astral=(opts&&opts.astralSet)?(opts.astral?1:0):
  (opts&&opts.astral)||VM.forceAstral?1:
  (Math.random()<(astralStorm?1/64:1/4096)?1:0); /* Fas 5: storm 1/64 */
 if(VM.forceAstral)VM.forceAstral=0;
 m.vmon=sp.id;
 if(opts&&opts.vreg)m.vreg=opts.vreg;
 if(opts&&opts.vmythTrial)m.vmythTrial=opts.vmythTrial;
 m.rare=(m.astral?'✦ ':'')+(vr?vr.n:dispName(sp.id));
 m.el=sp.stage===2?1:0;m.intro=1;m.aggro=0;
 m.mhp=st.mhp;m.hp=st.mhp;m.dmg=st.dmg;m.sp=spdOf(sp.id);m.r=sp.r;
 m.xp=Math.round(6+lv*2.2*(1+sp.stage*.5));m.vface=Math.random()*6.283;
 m.vborn=performance.now();m.tint=sp.c1;m.hx=x;m.hy=y;
 if(opts&&opts.cand) /* delad spawn: bara kandidat till registret, inget monster än */
  return{sp:sp.id,lv,x:Math.round(x),y:Math.round(y),a:m.astral?1:0};
 if(opts&&opts.shared){ /* materialiserad ur delade registret: samma id hos alla */
  m.vshared=opts.shared.i;m.cid='vs:'+opts.shared.i;m.local=0;m.remOnly=0;
  m.vborn=performance.now()-Math.max(0,Date.now()-(opts.shared.b||Date.now()));
  m.vexp=opts.shared.e||0}
 mobs.push(m);
 const v=ensure();
 if(v&&vr&&vr.mythic){if(!v.mythSeen.includes(vr.id)){v.mythSeen.push(vr.id);dirty=1}}
 else if(v&&!v.seen.includes(sp.id)){v.seen.push(sp.id);dirty=1}
 return m}
VM.spawnWild=spawnWild;
/* ---------- delad spawn/fångst (del 3) ----------
   Online äger Firestore-dokumentet event/valvspawn-<zon> listan över
   vilda valvmonster (js/valvspawn.js = ren logik). Alla ändringar går
   genom acquire-lås + läs-ändra-skriv (samma mönster som Nilrikets
   kista) så spawn-tak och fångst avgörs serialiserat: först till
   kvarn, ingen dubbelfångst. Position/liv synkas via cid (mpos/mhp/
   shareDmg) — inget extra Firestore-skrivande under strid. */
const vsOnline=()=>!!(window.VS&&typeof db!=='undefined'&&db&&uid);
const vsPeers=()=>{let n=0;try{for(const q of peers.values())
 if(q&&q.z===Z.z&&!q.bot&&!q.dummy)n++}catch(e){}return n};
const vsCap=()=>window.VS.capFor(vsPeers(),
 !!(VM.event&&VM.event.z===Z.z&&VM.event.k==='blod'));
function vsTransact(zone,fn,waitMs,abortFn,verifyId){
 if(!vsOnline())return Promise.resolve({ok:false,reason:'offline'});
 const run=async()=>{
  const ref=db.doc('event/valvspawn-'+zone);
  const holder=uid+':'+Math.random().toString(36).slice(2,9);
  const end=Date.now()+(waitMs||5000);
  for(;;){
   if(abortFn){const ab=abortFn();if(ab)return ab}
   let a=null;try{a=await ref.acquire({holder,ttlMs:4000})}catch(e){}
   if(a&&a.acquired){
    try{const s=await ref.get();
     const r=fn(s&&s.exists?s.data():null,Date.now());
     if(r&&r.changed&&r.doc){
      /* låset kan ha gått ut under en nätverksstall och tagits av
         någon annan — skriv aldrig över deras ändring då */
      let lost=false;
      try{const lk=await db.doc('locks/event~valvspawn-'+zone).get();
       const ld=lk&&lk.exists?lk.data():null;
       if(ld&&ld.h!==holder&&ld.u>Date.now())lost=true}catch(e){}
      if(lost){if(Date.now()>=end)return{ok:false,reason:'lock'};
       await new Promise(r2=>setTimeout(r2,400));continue}
      await ref.set(r.doc)}
     if(r&&r.doc&&VM.vs.zone===zone)vsOnDoc(r.doc);
     if(verifyId&&r&&r.ok){
      /* fångst: bekräfta att anspråket fortfarande är vårt efter
         en kort stund, annars hann någon annan skriva över det */
      await new Promise(r2=>setTimeout(r2,600));
      const s2=await ref.get(),d2=s2&&s2.exists?s2.data():null;
      const e2=d2&&(d2.mons||[]).find(x=>x.i===verifyId);
      if(d2&&VM.vs.zone===zone)vsOnDoc(d2);
      if(!e2||e2.by!==uid)return{ok:false,reason:'taken',entry:e2}}
     return r||{ok:false,reason:'bad'}}
    catch(e){return{ok:false,reason:'err'}}}
   /* låset hålls av någon annan (t.ex. den som hann fånga först):
      vänta och läs facit i stället för att gissa utfallet */
   if(Date.now()>=end)return{ok:false,reason:'lock'};
   await new Promise(r=>setTimeout(r,350+Math.random()*250))}};
 VM.vs.chain=VM.vs.chain.then(run,run);return VM.vs.chain}
function vsSub(zone){
 if(VM.vs.zone===zone&&VM.vs.unsub)return;
 if(VM.vs.unsub){try{VM.vs.unsub()}catch(e){}VM.vs.unsub=null}
 VM.vs.zone=zone;VM.vs.doc=null;
 if(!vsOnline())return;
 try{VM.vs.unsub=db.doc('event/valvspawn-'+zone).onSnapshot(s=>{
  if(VM.vs.zone!==zone)return;
  vsOnDoc(s&&s.exists?s.data():null)},()=>{VM.vs.unsub=null})}catch(e){}}
function vsOnDoc(doc){VM.vs.doc=doc||null;try{vsMaterialize()}catch(e){VM.err=String(e&&e.stack||e)}}
function vsRefund(c){const v=ensure();if(!v||!c)return;
 if(c.strong)v.sig2++;else v.balls++;dirty=1}
function vsRemove(m,e){
 if(VM.catch&&VM.catch.m===m){const c=VM.catch;VM.catch=null;vsRefund(c);
  msg(e&&e.st===1?dispNameMob(m)+' fångades av '+clean(e.bn||'någon annan')+
   ' — ditt sigill är tillbaka':dispNameMob(m)+' är borta — ditt sigill är tillbaka')}
 fxAdd({k:'puff',x:m.x,y:m.y,c:spOf(m.vmon).c1,t:.6,m:.6});
 m.dead=1;m.rewarded=1;
 if(Z&&m.cid)(Z.cs[m.cid]=Z.cs[m.cid]||{}).dead=Date.now()+60000}
function vsAdopt(m,e){ /* mpos hann skapa en generisk kopia — gör den till valvmonstret */
 const sp=spOf(e.sp);m.vmon=e.sp;m.vshared=e.i;m.vexp=e.e;m.astral=e.a;m.remOnly=0;
 m.rare=(e.a?'✦ ':'')+dispName(e.sp);m.el=sp.stage===2?1:0;
 m.r=sp.r;m.sp=spdOf(e.sp);m.tint=sp.c1;m.hx=e.x;m.hy=e.y;
 const v=ensure();if(v&&!v.seen.includes(e.sp)){v.seen.push(e.sp);dirty=1}}
function vsMaterialize(){
 const doc=VM.vs.doc;
 if(!doc||!hero||!Z||!Array.isArray(doc.mons))return;
 if(VM.vs.zone!==Z.z||!ZLV[Z.z])return; /* aldrig materialisera i fel zon */
 const now=Date.now();
 for(const raw of doc.mons){
  const e=window.VS.sane(raw,now,Z.N*T);if(!e)continue;
  const m=mobs.find(o=>o.cid==='vs:'+e.i&&!o.dead);
  if(e.st!==0){if(m&&VM.vs.claiming!==e.i)vsRemove(m,e);continue}
  if(e.e<=now){if(m&&!m.aggro)vsRemove(m,null);continue}
  if(m){if(!m.vmon)vsAdopt(m,e);m.vexp=e.e;continue}
  if(Math.hypot(e.x-P.x,e.y-P.y)>1400)continue; /* samma monster, men ritas först i närheten */
  if(Z.cs['vs:'+e.i]&&Z.cs['vs:'+e.i].dead>Date.now())continue;
  spawnWild(e.sp,true,{shared:e,lv:e.lv,astral:e.a,astralSet:1})}}
function vsPropose(){
 const zone=Z.z,cap=vsCap();
 const cand=spawnWild(null,false,{cand:1});if(!cand)return;
 const id='v'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
 vsTransact(zone,(d,now)=>window.VS.propose(d,
  Object.assign({i:id,o:uid},cand),cap,now,zone),2500,
  ()=>{const d=VM.vs.doc;
   return d&&window.VS.wildOf(d).length>=cap?{ok:false,reason:'cap'}:null})
  .catch(()=>{})}
function vsResolveMob(m){ /* död/flydd: stäng posten så alla andra tappar monstret */
 if(!m||!m.vshared||m._vsRes||!vsOnline())return;m._vsRes=1;
 const zone=VM.vs.zone||Z.z,id=m.vshared;
 vsTransact(zone,(d,now)=>window.VS.resolve(d,id,uid,hero.n||'',now,zone),5000)
  .catch(()=>{})}
function vsExtendMob(m){ /* i strid nära utgång: förläng så det inte försvinner mitt i */
 if(!m.vshared||!vsOnline()||!m.vexp)return;
 const now=Date.now();
 if(m.vexp-now>75000||now-(m._vsExtT||0)<30000)return;m._vsExtT=now;
 const zone=VM.vs.zone||Z.z,id=m.vshared;
 vsTransact(zone,(d,t)=>window.VS.extend(d,id,t,zone),2500).catch(()=>{})}
VM.sharedSpawn={online:vsOnline,cap:vsCap,propose:vsPropose,
 transact:vsTransact,materialize:vsMaterialize,sub:vsSub};
const catchChance=m=>{const sp=spOf(m.vmon),r=regOfMob(m);
 if(r&&r.mythic)return m.vmythTrial?1:0; /* Fas 5: endast prövning, då garanterad */
 /* sigillfångst (Fas 2): sällsynthet, status på monstret och
    sigillets kvalitet påverkar chansen, utöver liv/nivå. */
 let base=sp.leg?.06:sp.stage===0?.55:sp.stage===1?.36:.2;
 if(r)base-={Vanlig:0,Ovanlig:.04,Sällsynt:.09,Episk:.15,Legendarisk:.22,Mytisk:.3}[r.rar]||0;
 const status=m.db&&Object.keys(m.db).length?.12:0;
 const sig=VM.useStrong?.18:0;
 return Math.max(.04,Math.min(.95,base+(1-m.hp/m.mhp)*.45+status+sig-Math.max(0,m.lv-hero.lvl)*.012))};
function startCatch(m){
 const v=ensure();if(!v||VM.catch)return;
 if(m.vshared&&VM.vs.doc){ /* redan avgjord i registret: inget sigill slösas */
  const e=(VM.vs.doc.mons||[]).find(x=>x.i===m.vshared);
  if(e&&e.st!==0){vsRemove(m,e);return}}
 const strong=VM.useStrong&&v.sig2>0;
 if(strong)v.sig2--;else if(v.balls>0)v.balls--;
 else{msg('Inga Valvsigill kvar — köp fler i Valvmonster-panelen (🔮)');return}
 if(P.mounted)P.mounted=false;
 dirty=1;
 VM.catch={m,t:1.6,hp:P.hp,x:P.x,y:P.y,strong:strong?1:0};
 P.face=Math.atan2(m.y-P.y,m.x-P.x);
 try{snd('cast')}catch(e){}
 pop(m.x,m.y-70,strong?'✦🔮':'🔮','#c8a8ff')}
function grantCatch(m){
 const sp=spOf(m.vmon),v=ensure();if(!v)return;
 m.dead=1;m.rewarded=1;m.xp=0;
 if(Z&&m.cid)(Z.cs[m.cid]=Z.cs[m.cid]||{}).dead=Date.now()+60000;
 fxAdd({k:'ring',x:m.x,y:m.y,r:80,c:sp.c2,t:.7,m:.7});
 fxAdd({k:'pillar',x:m.x,y:m.y,t:1.1,m:1.1});
 try{snd('lvl')}catch(e){}
 if(regOfMob(m)&&regOfMob(m).id===1)try{setTimeout(()=>snd('glodunge'),350)}catch(e){}
 const mr=regOfMob(m);
 const mon={id:sp.id,lv:m.lv,xp:0,bond:10,
  hp:Math.max(1,Math.round(statsMon({id:sp.id,lv:m.lv,reg:m.vreg}).mhp*(m.hp/m.mhp))),
  ...(m.astral?{astral:1}:{}),...(m.vreg?{reg:m.vreg}:{})};
 if(mr&&mr.mythic){if(!v.mythDex.includes(mr.id))v.mythDex.push(mr.id);
  v.myth[mr.id]={g:1,done:1}}
 else if(!v.dex.includes(sp.id))v.dex.push(sp.id);
 if(m.astral){const r=mr||regOf(sp.id);if(r&&!v.astral.includes(r.id))v.astral.push(r.id)}
 let where;
 if(v.team.length<6){v.team.push(mon);where='laget ('+v.team.length+'/6)';
  if(v.team.length===1)v.act=0}
 else if(v.box.length<90){v.box.push(mon);where='valvet'}
 else where='dexet (lag+valv fulla — släpp någon)';
 msg('🎉 Du fångade '+(m.astral?'✦ ASTRAL ':'')+dispNameMob(m)+' nivå '+m.lv+'! Den bor nu i '+where+
     '. Lexikon: '+lexCaught(v).size+'/151');
 pop(m.x,m.y-84,dispNameMob(m)+' fångad!','#ffd34d');
 cntAdd('vmonCatch');dirty=1;save();checkMilestones();
 if(FIGHT&&!VM.own)VM.own=null}
function failCatch(m){
 const sp=spOf(m.vmon);
 pop(m.x,m.y-84,'Slet sig loss!','#ff8a6a');
 try{snd('hurt')}catch(e){}
 if(Math.random()<.25){fxAdd({k:'puff',x:m.x,y:m.y,c:sp.c1,t:.6,m:.6});
  m.dead=1;m.rewarded=1;msg(dispName(sp.id)+' flydde!');
  vsResolveMob(m)} /* flykten gäller alla, inte bara mig */
 else{m.aggro=1;msg(dispNameMob(m)+' slet sig loss'+(VM.own?' och anfaller ditt valvmonster!':'!'))}
 dirty=1}
function finishCatch(){
 const c=VM.catch;VM.catch=null;if(!c)return;
 const m=c.m,v=ensure();if(!v)return;
 if(m.dead){if(m.vshared){vsRefund(c);
  msg(dispNameMob(m)+' hann försvinna — ditt sigill är tillbaka')}return}
 if(Math.random()>=catchChance(m)){failCatch(m);return}
 if(!m.vshared||!vsOnline()){grantCatch(m);return}
 /* Delat monster: anspråket under lås avgör vem som får det.
    Kanaliseringen som blir klar först vinner; förloraren får
    sigillet tillbaka och får aldrig monstret (ingen dubbelfångst). */
 const zone=VM.vs.zone||Z.z,id=m.vshared;
 VM.vs.claiming=id;
 pop(m.x,m.y-70,'🔮 Sigillet sluter sig…','#c8a8ff');
 vsTransact(zone,(d,now)=>window.VS.claim(d,id,uid,hero.n||'Någon',now,zone),6000,
  ()=>{const d=VM.vs.doc,e=d&&(d.mons||[]).find(x=>x.i===id);
   return e&&e.st!==0&&e.by!==uid?{ok:false,reason:'taken',entry:e}:null},id)
 .then(r=>{VM.vs.claiming=null;
  if(r&&r.ok){grantCatch(m);return}
  vsRefund(c);
  const bn=r&&r.entry&&r.entry.bn;
  msg(bn?dispNameMob(m)+' fångades av '+clean(bn)+' — ditt sigill är tillbaka'
   :dispNameMob(m)+' hann försvinna — ditt sigill är tillbaka');
  if(!m.dead)vsRemove(m,r&&r.entry)})
 .catch(()=>{VM.vs.claiming=null;vsRefund(c);
  msg('Fångsten kunde inte bekräftas — ditt sigill är tillbaka')})}
/* Robin 2026-12-25: spelaren gör 90 % mindre skada mot valvmonster,
   så striden blir valvmonster mot valvmonster. Gäller allt spelaren
   själv gör — normalattack, spells, AoE och DoT (inkl. vapen-
   förtrollningens brännskada via applyDeb). Ditt eget valvmonsters
   bett/elementattack (o.vmon / src 'vmon') är orörda. */
const _hitMobV=hitMob;
hitMob=function(m,d,o){
 if(m&&m.vduel&&!(o&&o.vmon))return 0; /* Fas 4: spelaren skadar aldrig duellmonster */
 if(m&&m.vduel&&m.vstance>performance.now())d=(+d)*.5; /* bottens Försvara */
 if(m&&m.vmon&&!(o&&o.vmon)){
  if(d instanceof Number){const n=new Number((+d)*.1);n.rk=d.rk;d=n}
  else d=(+d)*.1}
 return _hitMobV.call(this,m,d,o)};
const _hurtPV=hurtP;
hurtP=function(d,pvp,src){
 if(VM.duel)return 0; /* Fas 4 valvduell: bara monster slåss */
 return _hurtPV.apply(this,arguments)};
const _applyDebV=applyDeb;
applyDeb=function(m,k,dur,dps,src){
 if(m&&m.vmon&&src!=='vmon')dps=(dps||0)*.1;
 return _applyDebV.call(this,m,k,dur,dps,src)};
/* neutral vandring tills den blir slagen/fångstförsök misslyckas */
const _mobAIV=mobAI;
mobAI=function(m,dt){
 if(m&&m.vmon&&m.rem&&performance.now()-m.rem.t<1200){
  /* delat monster som en annan klient äger just nu: kopiera ägarens
     läge via mpos-kedjan i stället för att simulera en egen kopia */
  const vx=m.rem.vx||0,vy=m.rem.vy||0;
  if(Math.hypot(vx,vy)>12){m.vface=Math.atan2(vy,vx);m.vwalk=1}else m.vwalk=0;
  return _mobAIV(m,dt)}
 if(m&&m.vmon&&!m.dead&&!m.aggro){
  m.hit-=dt;m.lunge-=dt;m.acd-=dt;
  for(const k in m.db){const e=m.db[k];e.t-=dt;
   if(e.dps){e.tk-=dt;if(e.tk<=0){e.tk=.5;hitMob(m,e.dps*.5,{dot:1,nocrit:1,vmon:e.src==='vmon'?1:0});if(m.dead)return}}
   if(e.t<=0)delete m.db[k]}
  if(m.hp<m.mhp)m.aggro=1;
  else{
   m.wt-=dt;if(m.wt<=0){m.wt=1.6+Math.random()*2.4;m.idle=Math.random()<.45;
    /* habitat: håll sig nära hemmet (stranden/gräset den spawnade vid) */
    m.wa=(m.hx!=null&&Math.hypot(m.hx-m.x,m.hy-m.y)>240)
     ?Math.atan2(m.hy-m.y,m.hx-m.x):Math.random()*6.283}
   if(!m.idle){move(m,Math.cos(m.wa)*m.sp*.32*dt,Math.sin(m.wa)*m.sp*.32*dt,1);m.vface=m.wa;m.vwalk=1}
   else m.vwalk=0;
   return}}
 if(m&&m.vmon&&m.aggro&&!m.dead){
  /* Robin 2026-12-25: valvmonster slåss bara mot valvmonster.
     Aggro vild anfaller aldrig spelaren: den går på ditt aktiva
     valvmonster om det finns, annars flyr den från spelaren. */
  m.hit-=dt;m.lunge-=dt;m.acd-=dt;
  for(const k in m.db){const e=m.db[k];e.t-=dt;
   if(e.dps){e.tk-=dt;if(e.tk<=0){e.tk=.5;hitMob(m,e.dps*.5,{dot:1,nocrit:1,vmon:e.src==='vmon'?1:0});if(m.dead)return}}
   if(e.t<=0)delete m.db[k]}
  const o=VM.own,mon=activeMon();
  if(o&&mon&&mon.hp>0&&P.dead<=0){
   const dx=o.x-m.x,dy=o.y-m.y,d=Math.hypot(dx,dy)||1;
   m.vface=Math.atan2(dy,dx);
   if(d>m.r+26){move(m,dx/d*m.sp*dt,dy/d*m.sp*dt,1);m.vwalk=1}
   else{m.vwalk=0;if(m.acd<=0){m.acd=1.1;m.lunge=.2}}
  }else{
   const dx=m.x-P.x,dy=m.y-P.y,d=Math.hypot(dx,dy)||1;
   if(d>750){m.aggro=0;m.vwalk=0;return}
   m.vface=Math.atan2(dy,dx);
   if(d<280){const px=m.x,py=m.y;move(m,dx/d*m.sp*.85*dt,dy/d*m.sp*.85*dt,1);
    if(m.x===px&&m.y===py)move(m,-dy/d*m.sp*.85*dt,dx/d*m.sp*.85*dt,1);m.vwalk=1}
   else m.vwalk=0}
  return}
 return _mobAIV(m,dt)};
/* ritning av vilda */
const _drawMobV=drawMob;
drawMob=function(m,tm){
 if(m&&m.vmon){const sp=spOf(m.vmon);
  drawVM(g,sp,m.x,m.y,m.vface!=null?m.vface:m.wa||0,1,tm,
   {walk:m.aggro||m.vwalk,hit:m.hit>0,lunge:m.lunge,ph:m.ph,astral:m.astral});
  return}
 return _drawMobV.apply(this,arguments)};
/* interaktion: fånga */
const _findActV=findAct;
findAct=function(){
 if(hero&&P.dead<=0&&!VM.catch){
  let best=null,bd=150;
  for(const m of wildMons()){if(m.vduel)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);
   if(d<bd){bd=d;best=m}}
  if(best){const sp=spOf(best.vmon),v=ensure();
   return{k:'vmcatch',show:1,
    l:'Fånga '+dispNameMob(best)+' · nv '+best.lv+' · '+Math.round(catchChance(best)*100)+'% · '+(VM.useStrong&&v&&v.sig2>0?'✦':'')+'🔮'+(v?(VM.useStrong?v.sig2:v.balls):0),
    f:()=>startCatch(best)}}}
 return _findActV()};
const _doActV=doAct;
doAct=function(){if(ACT&&ACT.k==='vmcatch'){ACT.f();return}return _doActV()};
/* död: normalisera loot (rare-plattan är bara namnet), bolldrop, kompanjons-XP */
const _killV=kill;
kill=function(m){
 const was=m&&!m.dead;
 if(was&&m.vduel){m.rare=undefined;m.el=0;m.rewarded=1;m.xp=0;
  const r0=_killV.apply(this,arguments);
  try{duelEnemyFaint(m)}catch(e){VM.err=String(e&&e.stack||e)}
  return r0}
 if(was&&m.vmon){m.rare=undefined;m.el=0}
 if(was&&m.vshared)vsResolveMob(m); /* döden gäller alla i zonen */
 const r=_killV.apply(this,arguments);
 try{if(was&&hero&&m&&!m.vmonOwn){
   if(!m.vduel&&Math.random()<.08){const v=ensure();if(v){v.balls++;dirty=1;
    pop(P.x,P.y-84,'+1 Valvsigill 🔮','#c8a8ff')}}
   /* Fas 5 mytisk prövning: väktaren måste falla för ditt monster */
   if(m.vguard&&m._vmHit&&performance.now()-m._vmHit<30000){
    const v=ensure(),regId=m.vguard;
    if(v&&!mythOwned(v,regId)){v.myth[regId]={g:1,done:0};dirty=1;save();
     msg('⚔️ '+MYTH[regId].guard+' är besegrad! Prövningen är klar.');
     setTimeout(()=>{try{mythSpawnTrial(regId)}catch(e){}},1200)}}
   /* Fas 5 raid/dungeon-koppling: bossdrop (elementsten/sigill)
      + chans på fångstbar avkomma. Rör inte raidroller/mekanik —
      bara belöning vid bossdöd, hybridmonstret deltar som v707. */
   if((m.boss||m.wb||m.raidb)&&!m.vmon){
    const v=ensure();
    const raidCtx=!!(Z&&(/^raid/.test(Z.z)||Z.z==='drake'||m.raidb));
    const dungCtx=!!(Z&&isDung(Z.z));
    const stoneCh=raidCtx?.6:m.wb?.5:dungCtx?.35:.25;
    if(v&&Math.random()<stoneCh){v.stones++;dirty=1;
     pop(P.x,P.y-96,'+1 Elementsten 💎','#8ae8ff');
     msg('💎 Bossen tappade en elementsten! (evolution i 🔮-panelen, '+
      'du har '+v.stones+')')}
    if(v&&Math.random()<.5){const n=raidCtx||m.wb?2:1;v.sig2+=n;dirty=1;
     pop(P.x,P.y-78,'+'+n+' starkt Valvsigill ✦🔮','#c8a8ff')}
    if(Math.random()<.25&&window.VALVREG){
     const babies=window.VALVREG.list.filter(x=>!x.mythic&&x.stage===0&&oldInv(x.id));
     const baby=babies[Math.floor(Math.random()*babies.length)];
     const bm=baby&&spawnWild(oldInv(baby.id),true,
      {lv:Math.max(1,Math.min(60,hero.lvl)),admin:1});
     if(bm){bm.rare='🐣 '+baby.n+' (bossens avkomma)';
      msg('🐣 Bossens avkomma '+baby.n+' kryper fram — fånga den med sigill!')}}
    const monB=activeMon();
    if(monB&&m._vmHit&&performance.now()-m._vmHit<30000)bondGain(monB,8)}
   if(FIGHT&&m.vmon)gainMonXp(m);
   else if(FIGHT&&hybridCtx()&&m._vmHit&&performance.now()-m._vmHit<20000)gainHybridXp(m);
  }}catch(e){VM.err=String(e&&e.stack||e)}
 return r};
/* ---------- egen aktiv: följer, slåss, levlar ---------- */
function gainMonXp(m){
 const mon=activeMon();if(!mon||mon.hp<=0||!VM.own)return;
 if(Math.hypot(m.x-P.x,m.y-P.y)>750)return;
 /* levlar själv av sina egna strider: XP bara när det själv slagits
    mot det vilda valvmonstret (träff inom 20 s), ~5-6 jämna vinster
    per nivå, mer mot högre nivå/stadium. Evolverar vid 16 och 32. */
 if(!m._vmHit||performance.now()-m._vmHit>20000)return;
 const spW=spOf(m.vmon);
 let xp=Math.round(xpNeed(mon.lv)*.17*Math.max(.4,Math.min(2.2,m.lv/Math.max(1,mon.lv)))*(1+spW.stage*.35));
 mon.xp+=xp;dirty=1;
 bondGain(mon,3);
 while(mon.lv<60&&mon.xp>=xpNeed(mon.lv)){
  mon.xp-=xpNeed(mon.lv);mon.lv++;
  const sp=spOf(mon.id),st=statsMon(mon);
  mon.hp=Math.min(st.mhp,mon.hp+Math.round(st.mhp*.35));
  fxAdd({k:'pillar',x:VM.own.x,y:VM.own.y,t:1.2,m:1.2});
  fxAdd({k:'ring',x:VM.own.x,y:VM.own.y,r:90,c:sp.c2,t:.7,m:.7});
  try{snd('lvl')}catch(e){}
  pop(VM.own.x,VM.own.y-84,dispNameMon(mon)+' nivå '+mon.lv+'!','#ffd34d');
  msg('⭐ '+dispNameMon(mon)+' nådde nivå '+mon.lv+'!');
  tryEvolve(mon); /* nivå/vänskap/plats — sten kräver knappen */
  save()}}
function gainHybridXp(m){const mon=activeMon();if(!mon||mon.hp<=0||!VM.own)return;
 const xp=Math.round(xpNeed(mon.lv)*.08);mon.xp+=xp;dirty=1;
 bondGain(mon,2);
 while(mon.lv<60&&mon.xp>=xpNeed(mon.lv)){mon.xp-=xpNeed(mon.lv);mon.lv++;
  mon.hp=Math.min(statsMon(mon).mhp,mon.hp+Math.round(statsMon(mon).mhp*.35));
  msg('⭐ '+dispNameMon(mon)+' nådde nivå '+mon.lv+'!');
  tryEvolve(mon);
  save()}}
/* ---------- kommandon (Fas 2) ---------- */
const CMDS=[['attackera','⚔️ Attackera'],['forsvara','🛡️ Försvara'],['folj','🐾 Följ mig'],
 ['stanna','✋ Stanna'],['atervand','↩️ Återvänd'],['special','✨ Special'],['byte','🔁 Byt monster']];
function setCmd(k){
 const mon=activeMon();
 if(k==='special')return useSpecial();
 if(k==='byte')return swapMon();
 VM.cmd=k;
 if(k==='stanna'&&VM.own)VM.stay={x:VM.own.x,y:VM.own.y};
 if(k==='atervand'){VM.own=null;msg('↩️ '+(mon?dispNameMon(mon):'Valvmonstret')+' återvände till sigillet')}
 else if(mon)msg(CMDS.find(c=>c[0]===k)[1]+' — '+dispNameMon(mon));
 if(pnlK==='vmon')renderPnl()}
function swapMon(){
 const v=ensure();if(!v||v.team.length<2){msg('Du behöver minst 2 monster i laget för att byta');return}
 if(VM.swapCd>0){msg('Byte laddar om ('+Math.ceil(VM.swapCd)+' s)');return}
 const teamN=Math.min(3,v.team.length);let nxt=(v.act+1)%teamN,tries=0;
 while(v.team[nxt].hp<=0&&tries<teamN){nxt=(nxt+1)%teamN;tries++}
 if(v.team[nxt].hp<=0){msg('Alla i teamet har svimmat — hela laget först');return}
 v.act=nxt;VM.own=null;VM.swapCd=8;if(VM.cmd==='atervand')VM.cmd='folj';
 dirty=1;save();msg('🔁 '+dispNameMon(v.team[nxt])+' nivå '+v.team[nxt].lv+' — din tur!');
 try{snd('cast')}catch(e){}
 if(pnlK==='vmon')renderPnl()}
function useSpecial(){
 const mon=activeMon(),o=VM.own;
 if(!mon||mon.hp<=0||!o){msg('Inget aktivt valvmonster ute');return}
 if(VM.specCd>0){msg('Special laddar om ('+Math.ceil(VM.specCd)+' s)');return}
 const sp=spOf(mon.id),r=regOfMon(mon),st=statsMon(mon);
 const abil=r?r.abil[r.abil.length-1]:ELEM[elOfMon(mon)].n+'attack';
 const hyb=hybridCtx();let hits=0;
 for(const m of mobs){if(m.dead)continue;
  if(!m.vmon&&!hyb)continue; /* öppen värld: bara valvmonster */
  if(Math.hypot(m.x-o.x,m.y-o.y)>190)continue;
  hits++;m._vmHit=performance.now();if(m.vmon)m.aggro=1;
  let sd=st.dmg*2.1;
  if(m.vduel)sd*=normStatsMon(mon,m.lv).dmg/Math.max(1,st.dmg)*elemMult(mon.id,m.vmon);
  applyDeb(m,ELEM[elOfMon(mon)].deb,3.5,sd*.1,'vmon');
  hitMob(m,sd,{nocrit:0,pet:1,vmon:1})}
 if(!hits){msg('✨ '+abil+': ingen fiende inom räckhåll');return}
 VM.specCd=12;o.lunge=.3;
 fxAdd({k:'ring',x:o.x,y:o.y,r:190,c:sp.c2,t:.55,m:.55});
 pop(o.x,o.y-88,'✨ '+abil+'!','#ffd34d');
 try{snd('cast')}catch(e){}}
VM.setCmd=setCmd;VM.swapMon=swapMon;VM.useSpecial=useSpecial;VM.CMDS=CMDS;
function ownTick(dt){
 if(VM.specCd>0)VM.specCd-=dt;if(VM.swapCd>0)VM.swapCd-=dt;
 const mon=activeMon();
 if(!mon||mon.hp<=0||P.dead>0||VM.cmd==='atervand'){VM.own=null;return}
 const sp=spOf(mon.id),st=statsMon(mon);
 if(!VM.own||VM.own.id!==mon.id||VM.own.reg!==(mon.reg||0))
  VM.own={id:mon.id,reg:mon.reg||0,x:P.x-44,y:P.y+18,face:P.face,wk:0,acd:0,lunge:0,hit:0,n:0,lastFight:0};
 const o=VM.own;o.acd-=dt;if(o.lunge>0)o.lunge-=dt;if(o.hit>0)o.hit-=dt;
 if(Math.hypot(o.x-P.x,o.y-P.y)>720){o.x=P.x-44;o.y=P.y+18}
 /* mål (Robin 2026-12-25): bara andra valvmonster — vilda som är
    aggro eller skadade (aldrig neutrala du kanske vill fånga,
    aldrig vanliga monster/bossar/spelare) */
 const hyb=hybridCtx();
 let best=null,bd=VM.cmd==='attackera'?520:340;
 if(FIGHT)for(const m of mobs){
  if(m.dead)continue;
  if(m.vmon){if(VM.cmd!=='attackera'&&!m.aggro&&m.hp>=m.mhp)continue}
  else if(!hyb)continue; /* öppen värld v704: aldrig vanliga monster */
  else if(VM.cmd==='folj'&&!m.aggro)continue;
  else if(VM.cmd==='forsvara'&&Math.hypot(m.x-P.x,m.y-P.y)>260)continue;
  const d=Math.hypot(m.x-o.x,m.y-o.y)*(m.vduel?.45:1); /* Fas 4: valv mot valv först */
  if(VM.cmd==='stanna'&&VM.stay&&Math.hypot(m.x-VM.stay.x,m.y-VM.stay.y)>220)continue;
  if(d<bd&&Math.hypot(m.x-P.x,m.y-P.y)<640&&losClear(P.x,P.y,m.x,m.y)){bd=d;best=m}}
 if(FIGHT&&best&&!best.vduel&&(VM.duel||VM.hybrid))
  for(const m of mobs)if(m.vduel&&!m.dead&&
   Math.hypot(m.x-o.x,m.y-o.y)<520&&Math.hypot(m.x-P.x,m.y-P.y)<640&&
   losClear(P.x,P.y,m.x,m.y)){best=m;break} /* valv mot valv före botten */
 const home=VM.cmd==='stanna'&&VM.stay?VM.stay:{x:P.x-Math.cos(P.face)*46,y:P.y+20};
 const tx=best?best.x:home.x,ty=best?best.y:home.y;
 const d=Math.hypot(tx-o.x,ty-o.y)||1,reach=best?(best.r+sp.r*.8):26;
 o.walk=0;
 if(d>reach){const v=Math.min(spdOf(mon.id)*1.55*dt,d-reach+1);
  const nx=o.x+(tx-o.x)/d*v,ny=o.y+(ty-o.y)/d*v;
  if(!blocked(nx,ny,12)||best){o.x=nx;o.y=ny}
  o.face=Math.atan2(ty-o.y,tx-o.x);o.walk=1;o.wk+=dt*9}
 else if(best)o.face=Math.atan2(best.y-o.y,best.x-o.x);
 if(FIGHT&&best&&d<=reach+6&&o.acd<=0){
  o.acd=1.05;o.lunge=.22;o.n++;o.lastFight=performance.now();
  let dmg=st.dmg*(0.9+Math.random()*.25)*(VM.cmd==='forsvara'?.8:1);
  if(best.vduel)dmg*=normStatsMon(mon,best.lv).dmg/Math.max(1,st.dmg)*
   elemMult(mon.id,best.vmon); /* Fas 4 normaliserat + element (mytisk normaliseras lika) */
  const big=o.n%4===0;
  if(big){dmg*=1.7;
   const deb=ELEM[elOfMon(mon)].deb;
   if(!best.dead)applyDeb(best,deb,3.5,dmg*.16,'vmon');
   fxAdd({k:'ring',x:best.x,y:best.y,r:52,c:sp.c2,t:.35,m:.35});
   pop(best.x,best.y-70,((regOfMon(mon)?regOfMon(mon).abil[Math.min(1,regOfMon(mon).abil.length-1)]:ELEM[elOfMon(mon)].n))+'!','#c8a8ff')}
  emit(best.x,best.y-16,big?12:5,{e:elOfMon(mon)==='eld'?'fire':elOfMon(mon)==='frost'?'frost':'phys',
   sp:130,life:.32,size:big?6:4});
  try{sndAt('hit',best.x,best.y)}catch(e){}
  if(regOfMon(mon)&&regOfMon(mon).id===1)try{sndAt('glodungeAtk',o.x,o.y)}catch(e){}
  best._vmHit=performance.now();hitMob(best,dmg,{nocrit:0,pet:1,vmon:1})}
 /* skada bara från andra valvmonster: aggro vilda intill biter
    tillbaka — vanliga monster/bossar kan aldrig skada det */
 if(FIGHT){let hurt=0;
  for(const m of mobs){if(m.dead||!m.aggro)continue;
   if(!m.vmon&&!hyb)continue;
   if(Math.hypot(m.x-o.x,m.y-o.y)>=(m.r+sp.r+16))continue;
   let h=m.dmg*.16*dt;
   if(m.vduel)h*=elemMult(m.vmon,mon.id); /* element båda vägar */
   else if(!m.vmon)h=Math.min(h,st.mhp*.025*dt); /* arenabot/boss: tak, monstret ska hinna slåss */
   hurt+=h}
  {const rr=regOfMon(mon);
   if(rr)hurt*=100/(100+((VM.duel||VM.hybrid)?normStat(rr.stats[2]):rr.stats[2]))}
  if(VM.cmd==='forsvara')hurt*=.5;
  if(hurt>0){o.hit=.12;o.lastFight=performance.now();dirty=1;
   if(VM.duel){const my=VM.duel.my[ensure().act];
    if(my){my.hp-=hurt;
     mon.hp=Math.max(0,Math.round(st.mhp*Math.max(0,my.hp)/my.mhp))}
    if(my&&my.hp<=0){mon.hp=0;VM.own=null;
     fxAdd({k:'puff',x:o.x,y:o.y,c:sp.c1,t:.7,m:.7});
     duelMyFaint(mon);return}}
   else{mon.hp-=hurt;
    if(mon.hp<=0){mon.hp=0;VM.own=null;
     msg('💫 '+dispNameMon(mon)+' svimmade! Hela laget i Valvmonster-panelen eller i Kronstad.');
     fxAdd({k:'puff',x:o.x,y:o.y,c:sp.c1,t:.7,m:.7});save();return}}}}
 /* vila: långsam läkning utanför strid, full i Kronstad */
 if(!VM.duel&&Z&&Z.z==='stad'&&mon.hp<st.mhp){mon.hp=st.mhp;dirty=1}
 else if(!VM.duel&&performance.now()-(o.lastFight||0)>9000&&mon.hp<st.mhp){
  mon.hp=Math.min(st.mhp,mon.hp+st.mhp*.02*dt);dirty=1}}
/* ---------- tick ---------- */
const _v6V=v6Update;
v6Update=function(dt,now){_v6V(dt,now);try{vmTick(dt,now)}catch(e){VM.err=String(e&&e.stack||e)}};
function vmTick(dt,now){
 if(!hero||!Z)return;ensure();
 try{vevTick(dt)}catch(e){VM.err=String(e&&e.stack||e)}
 if(pnlK&&vevChipEl&&vevChipEl.style.display!=='none')
  vevChipEl.style.display='none'; /* chip aldrig över öppen panel */
 if(VM.zone!==Z.z){VM.zone=Z.z;VM.spawnT=Math.min(VM.spawnT,3);
  for(const m of wildMons()){m.dead=1;m.rewarded=1} /* delade lever kvar i gamla zonens register */
  VM.catch=null;
  if(VM.duel)duelEnd(null,'Du lämnade duellområdet — matchen avbröts utan poäng.')}
 /* delad spawn: prenumerera på zonens register (online) och
    materialisera periodiskt när man närmar sig ett delat monster */
 if(ZLV[Z.z]&&vsOnline()){vsSub(Z.z);
  VM.vs.matT-=dt;if(VM.vs.matT<=0){VM.vs.matT=2;vsMaterialize()}}
 /* spawn vilda i vildzoner */
 VM.spawnT-=dt;
 if(VM.spawnT<=0){const vevHere=VM.event&&VM.event.z===Z.z;
  VM.spawnT=vevHere?3.5:5;
  if(ZLV[Z.z]&&P.dead<=0&&Math.random()<.8){
   if(vsOnline()){
    /* föreslå bara om jag har färre än 2 i närheten och zonens
       gemensamma tak inte är nått — taket avgörs under lås */
    const near=wildMons().filter(m=>!m.vduel&&
     Math.hypot(m.x-P.x,m.y-P.y)<1100).length;
    const docWild=VM.vs.doc?window.VS.wildOf(VM.vs.doc).length:0;
    if(near<2&&docWild<vsCap())vsPropose()}
   else{const cap=vevHere&&VM.event.k==='blod'?3:2;
    if(wildMons().length<cap)spawnWild()}}
  /* Fas 3: mytiska spawnar aldrig slumpmässigt (Ur-Mörk/Noxarion
     borttagen ur slumpspawnen) — endast uppdrag i Fas 5. */}
 /* städa långt borta/gamla neutrala. Delade monster dematerialiseras
    bara lokalt (posten lever kvar för andra); utgång avgörs av
    registrets e-tid, och stridande monster förlängs i stället. */
 for(const m of wildMons()){
  if(m.vshared){
   if(m.aggro&&m.hp<m.mhp)vsExtendMob(m);
   else if(!m.aggro&&Math.hypot(m.x-P.x,m.y-P.y)>1600){m.dead=1;m.rewarded=1}
   continue}
  if(!m.aggro&&(Math.hypot(m.x-P.x,m.y-P.y)>1500||
     performance.now()-(m.vborn||0)>240000)){m.dead=1;m.rewarded=1}}
 /* fångst-kanalisering */
 if(VM.catch){const c=VM.catch;
  if(c.m.dead||P.dead>0||Math.hypot(P.x-c.x,P.y-c.y)>36||P.hp<c.hp-.01){
   VM.catch=null;msg('Fångsten avbröts')}
  else{c.t-=dt;if(c.t<=0)finishCatch()}}
 /* handkontroll: D-pad ◀ (14) cyklar kommando, ▶ (15) special */
 try{const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g&&g.connected):null;
  const bt=gp&&gp.buttons?gp.buttons:[];
  const edge=i=>!!(bt[i]&&bt[i].pressed)&&!VM.padPrev[i];
  if(edge(14)){const order=['attackera','forsvara','folj','stanna','atervand'];
   setCmd(order[(order.indexOf(VM.cmd)+1)%order.length])}
  if(edge(15))useSpecial();
  VM.padPrev=Array.prototype.map.call(bt,x=>!!(x&&x.pressed))}catch(e){}
 if(VM.hybrid&&VM.hybrid.mob&&!VM.hybrid.mob.dead&&
   !mobs.includes(VM.hybrid.mob))mobs.push(VM.hybrid.mob);
  /* arenans tick rensar mobs till bara botten efter varje update —
     bottens monster återinförs FÖRE ownTick/mobAI, annars finns det
     inte i världen för målval, AI eller skada */
 ownTick(dt);try{duelTick(dt)}catch(e){VM.err=String(e&&e.stack||e)}
 /* Fas 5: vänskap växer med aktivt monster (ingen daglig bestraffning),
    plats/tid-evolution kollas periodiskt */
 VM.bondT=(VM.bondT||0)+dt;
 if(VM.bondT>=60){VM.bondT=0;const bm=activeMon();
  if(bm&&bm.hp>0&&VM.own)bondGain(bm,1)}
 VM.evoT=(VM.evoT||0)+dt;
 if(VM.evoT>=5){VM.evoT=0;const em=activeMon();
  if(em&&em.hp>0)tryEvolve(em)}}
/* ---------- ritning: egen + andras aktiva + fångstring ---------- */
/* Robin 2027-01-01: aktivt valvmonster bakom karaktären i lager-
   ordningen (entitetslistan, strax bakom ägaren — aldrig overlay
   över figuren), mindre (0,72), namn + hp först efter skada. */
const VM_SCALE=.72;
const _v5EntsV=v5Ents;
v5Ents=function(ents,vis,tm){_v5EntsV(ents,vis,tm);
 try{if(!hero||!Z)return;
  for(const q of peers.values()){
   if(q.z!==Z.z||!q.lk||!q.lk.vmon)continue;
   const id=q.lk.vmon[0]|0;if(id<1||id>151)continue;
   const tx=q.x-Math.cos(q.f||0)*46,ty=q.y+20;
   if(q._vmx==null||Math.hypot(tx-q._vmx,ty-q._vmy)>720){q._vmx=tx;q._vmy=ty}
   const k=Math.min(1,.09);q._vmx+=(tx-q._vmx)*k;q._vmy+=(ty-q._vmy)*k;
   const mv=Math.hypot(tx-q._vmx,ty-q._vmy)>4,px=q._vmx,py=q._vmy,pf=q.f||0,pa=q.lk.vmon[2];
   ents.push({y:q.y-.5,d:()=>drawVM(g,spOf(id),px,py,pf,VM_SCALE,tm,{walk:mv,ph:id,astral:pa})})}
  const mon=activeMon(),o=VM.own;
  if(mon&&o&&mon.hp>0&&P.dead<=0){
   ents.push({y:P.y-.5,d:()=>{const sp=spOf(mon.id),st=statsMon(mon);
    if(regOfMon(mon)){g.strokeStyle=mon.astral?'#ffe9a0':sp.c2;g.globalAlpha=.55+.3*Math.sin(tm*4);g.lineWidth=2.4;
     g.beginPath();g.ellipse(o.x,o.y+2,(sp.r+9)*VM_SCALE,(sp.r+9)*VM_SCALE*.42,0,0,7);g.stroke();g.globalAlpha=1}
    drawVM(g,sp,o.x,o.y,o.face,VM_SCALE,tm,{walk:o.walk,hit:o.hit>0,lunge:o.lunge,ph:mon.id,astral:mon.astral});
    /* namn + hp-platta först när monstret tagit skada */
    if(mon.hp<st.mhp){const w=54,top=o.y-sp.r*2.1*VM_SCALE-16;
     g.fillStyle='#000c';g.fillRect(o.x-w/2-1,top-1,w+2,7);
     g.fillStyle='#7ad46a';g.fillRect(o.x-w/2,top,w*Math.max(0,mon.hp/st.mhp),5);
     g.font='700 11px "Alegreya Sans",sans-serif';g.textAlign='center';
     g.lineWidth=3;g.strokeStyle='#000';
     const s2=(mon.astral?'✦ ':'')+dispNameMon(mon)+' '+mon.lv;g.strokeText(s2,o.x,top-5);
     g.fillStyle='#d8f4c8';g.fillText(s2,o.x,top-5)}}})}
 }catch(e){VM.err=String(e&&e.stack||e)}};
const _drawV=draw;
draw=function(now){_drawV(now);
 try{if(!hero||!Z)return;const tm=now/1000;
  g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);g.translate(-camX,-camY);
  /* Fas 5 världshändelse: partiklar i världen runt spelaren (tak 20) */
  if(VM.event&&VM.event.z===Z.z&&P.dead<=0){
   const t=VEV[VM.event.k];g.fillStyle=t.c;
   for(let i=0;i<20;i++){
    const seed=hash('vevp'+i+Math.floor(tm*2));
    const a=(seed%628)/100+tm*.25,d=60+(seed%260);
    const px=P.x+Math.cos(a)*d,py=P.y+Math.sin(a)*d*.7-
     ((tm*22+i*17)%70);
    g.globalAlpha=.35+.4*Math.abs(Math.sin(tm*2+i));
    g.beginPath();g.arc(px,py,VM.event.k==='blod'?3.4:2.6,0,7);g.fill()}
   g.globalAlpha=1;
   g.font='700 13px "Alegreya Sans",sans-serif';g.textAlign='center';
   g.lineWidth=3;g.strokeStyle='#000';
   const es=t.n+' · '+Math.max(1,Math.ceil((VM.event.end-Date.now())/6e4))+' min';
   g.strokeText(es,P.x,P.y-118);g.fillStyle=t.c;g.fillText(es,P.x,P.y-118)}
  if(VM.catch){const m=VM.catch.m,p=1-VM.catch.t/1.6;
   g.strokeStyle='#c8a8ff';g.lineWidth=3.4;g.beginPath();
   g.ellipse(m.x,m.y+2,(m.r+16)*(1.25-p*.45),(m.r+16)*.48*(1.25-p*.45),0,0,7);g.stroke();
   g.font='800 20px sans-serif';g.textAlign='center';
   g.fillText('🔮',m.x,m.y-m.r*2.4-14+Math.sin(tm*7)*3)}
 }catch(e){VM.err=String(e&&e.stack||e)}};
/* look-paket: andra ser ditt aktiva valvmonster */
const _lkV=lkFull;
lkFull=function(){const o=_lkV.apply(this,arguments);
 try{const mon=FIGHT?activeMon():null;
  if(mon&&mon.hp>0&&VM.cmd!=='atervand')o.vmon=[mon.id,mon.lv,mon.astral?1:0,mon.reg||0]}catch(e){}
 return o};

/* ---------- Fas 4 motor: kö, duell, hybrid ---------- */
function gainDuelXp(mon,frac){
 if(!mon)return;const xp=Math.round(xpNeed(mon.lv)*frac);
 mon.xp+=xp;dirty=1;bondGain(mon,4);
 while(mon.lv<60&&mon.xp>=xpNeed(mon.lv)){mon.xp-=xpNeed(mon.lv);mon.lv++;
  mon.hp=Math.min(statsMon(mon).mhp,
   Math.max(mon.hp,Math.round(statsMon(mon).mhp*.35)));
  msg('⭐ '+dispNameMon(mon)+' nådde nivå '+mon.lv+'!');
  tryEvolve(mon)}
 save()}
function spawnDuelMon(entry,x,y,kind,diff){
 const sp=spOf(entry.id),ns=normStats(entry.id,entry.lv);
 const m=mkMobFrom(BODY[sp.body].t,entry.lv,x,y,{local:1});
 m.vmon=entry.id;m.vduel=kind;m.rare=dispName(entry.id);m.el=0;m.intro=1;
 m.aggro=1;m.mhp=ns.mhp;m.hp=entry.hp!=null?entry.hp:ns.mhp;
 m.dmg=ns.dmg*6.25*(DIFF[diff]||DIFF.normal).mul; /* dps via ownTick .16 */
 m.sp=spdOf(entry.id);m.r=sp.r;m.xp=0;m.rewarded=1;
 m.vface=Math.atan2(P.y-y,P.x-x);m.vborn=performance.now();
 m.tint=sp.c1;m.hx=x;m.hy=y;m.vspecT=9+Math.random()*6;m.vstance=0;
 mobs.push(m);return m}
function queueStart(mode,diff){
 const v=ensure();
 if(!v||!v.team.slice(0,3).some(m=>m.hp>0)){
  msg('Du behöver minst ett vaket valvmonster i teamet (plats 1–3) för duell/hybrid');return}
 if(VM.duel||VM.hybrid||VM.queue){msg('En match/kö pågår redan');return}
 VM.mode=mode;VM.diff=diff;VM.opp=null;
 VM.queue={mode,diff,t:2.4};
 msg('🔎 Söker motståndare till '+(mode==='duell'?'valvduell':'hybridarena')+
  ' ('+DIFF[diff].n+')… bottar fyller kön (spelarduell kräver server/synk — ingen server per Robin).');
 if(pnlK==='vmon')renderPnl()}
function queueCancel(){VM.queue=null;VM.opp=null;msg('Kön avbruten');
 if(pnlK==='vmon')renderPnl()}
function duelStart(){
 const q=VM.opp;if(!q)return;
 const v=ensure(),lv=q.lv;
 VM.opp=null;closePnl();
 const my=v.team.slice(0,3).map(m=>{const ns=normStatsMon(m,lv);
  return{id:m.id,hp:m.hp>0?ns.mhp:0,mhp:ns.mhp}});
 /* aktiv ska vara vaken */
 if(my[v.act]&&my[v.act].hp<=0){const i=my.findIndex(x=>x.hp>0);if(i>=0)v.act=i}
 VM.duel={diff:q.diff,opp:q.opp,team:q.team,idx:0,lv,my,t:0,
  state:'fight',mob:null,swapped:{}};
 VM.cmd='attackera';VM.own=null;VM.specCd=0;VM.swapCd=0;
 const a=P.face||0;
 VM.duel.mob=spawnDuelMon(q.team[0],
  P.x+Math.cos(a)*240,P.y+Math.sin(a)*240,1,q.diff);
 msg('🔮 Valvduell mot '+q.opp+' ('+DIFF[q.diff].n+')! Bara monster slåss — '+
  'du tar och ger ingen skada. Kommandon: Attackera/Försvara/Special/Byt '+
  '(knapparna nere, D-pad ◀/▶). Normaliserade stats, nivå '+lv+'.');
 try{snd('boss')}catch(e){}vdHud(true)}
function duelMyFaint(mon){
 const D=VM.duel;if(!D)return;
 msg('💫 '+dispNameMon(mon)+' svimmade i duellen (återhämtas efter matchen).');
 const v=ensure(),nxt=D.my.findIndex(x=>x.hp>0);
 if(nxt<0){duelEnd(false);return}
 v.act=nxt;VM.own=null;VM.swapCd=Math.max(VM.swapCd,3);dirty=1;
 msg('🔁 '+dispNameMon(v.team[nxt])+' skickas in!');vdHud(true)}
function duelEnemyFaint(m){
 const D=VM.duel,H=VM.hybrid;
 const mon=activeMon();
 if(D&&m===D.mob){
  msg('💫 Motståndarens '+dispName(m.vmon)+' svimmade!');
  gainDuelXp(mon,.12);
  D.team[D.idx].hp=0;
  const ni=D.team.findIndex(e=>e.hp==null||e.hp>0);
  if(ni<0){duelEnd(true);return}
  D.idx=ni;
  const a=Math.random()*6.283;
  D.mob=spawnDuelMon(D.team[D.idx],
   P.x+Math.cos(a)*240,P.y+Math.sin(a)*240,1,D.diff);
  msg('Motståndaren skickar in '+dispName(D.team[D.idx].id)+' nivå '+D.lv+'!');
  vdHud(true);return}
 if(H&&m===H.mob){
  msg('💫 Arenabottens '+dispName(m.vmon)+' svimmade!');
  gainDuelXp(mon,.1);H.idx++;H.mob=null;
  if(H.idx<H.team.length)H.respawnT=2.5;
  else msg('🏆 Bottens hela valvteam är besegrat — vinn arenamatchen för hybridpoäng!');
  return}}
function duelEnd(win,note){
 const D=VM.duel;if(!D)return;VM.duel=null;
 for(const m of mobs)if(m.vduel===1){m.dead=1;m.rewarded=1}
 const v=ensure();
 /* svimmade återhämtas till 30 %, övriga behåller andel av duell-livet */
 if(v)v.team.slice(0,3).forEach((mon,i)=>{const my=D.my[i];if(!my)return;
  const st=statsMon(mon);
  mon.hp=my.hp<=0?Math.round(st.mhp*.3)
   :Math.max(1,Math.round(st.mhp*Math.min(1,my.hp/my.mhp)))});
 vdHud(false);
 if(win==null){msg(note||'Duellen avbröts utan poäng.');dirty=1;save();return}
 const r=rankApply('d',win,D.diff);
 const gold=win?20+D.lv*2:0;
 if(win){hero.gold+=gold;gainDuelXp(activeMon(),.15)}
 msg((win?'🏆 Valvduell vunnen mot ':'💀 Valvduell förlorad mot ')+D.opp+
  '! Rankpoäng '+(r.delta>0?'+':'')+r.delta+' → '+r.pts+' ('+r.tier.n+')'+
  (gold?' · +'+gold+' guld':'')+'. Rankningen är lokal/ej serververifierad.');
 try{snd(win?'lvl':'hurt')}catch(e){}
 dirty=1;save()}
function hybridStart(){
 const q=VM.opp;if(!q)return;VM.opp=null;closePnl();
 if(typeof arPractice!=='function'){msg('Arenan är inte tillgänglig just nu');return}
 VM.hybrid={diff:q.diff,opp:q.opp,team:q.team,idx:0,lv:q.lv,mob:null,
  respawnT:0,spawned:0};
 VM.cmd='attackera';
 msg('🏟️ Hybridarena mot '+q.opp+' ('+DIFF[q.diff].n+'): du + ditt valvmonster '+
  'mot arenabot + dess valvmonster (normaliserat, samma nivå — inte starkare än ditt).');
 arPractice(q.diff);vdHud(true)}
function hybridEnd(win){
 const H=VM.hybrid;if(!H)return;VM.hybrid=null;
 for(const m of mobs)if(m.vduel===2){m.dead=1;m.rewarded=1}
 vdHud(false);
 const r=rankApply('h',win,H.diff);
 if(win)gainDuelXp(activeMon(),.15);
 msg((win?'🏆 Hybridarena vunnen! ':'💀 Hybridarena förlorad. ')+
  'Hybridrank '+(r.delta>0?'+':'')+r.delta+' → '+r.pts+' ('+r.tier.n+
  '). Lokal/ej serververifierad rankning.')}
function duelTick(dt){
 /* kö: bottar fyller efter kort sök (ärligt i panelen) */
 if(VM.queue){VM.queue.t-=dt;
  if(VM.queue.t<=0){const q=VM.queue;VM.queue=null;
   const lv=teamAvgLv();
   VM.opp={mode:q.mode,diff:q.diff,lv,
    opp:BOTN[Math.floor(Math.random()*BOTN.length)],
    team:makeOppTeam(q.diff,lv)};
   msg('⚔️ Motståndare hittad: '+VM.opp.opp+' ('+DIFF[q.diff].n+
    ', nivå '+lv+'). Se teamet i 🔮-panelen och tryck Starta.');
   if(pnlK==='vmon')renderPnl()}}
 const D=VM.duel;
 if(D){D.t+=dt;
  if(D.t>300){duelEnd(null,'⏱️ Duellen tog för lång tid — oavgjort, inga poäng.');return}
  const m=D.mob,mon=activeMon();
  if(m&&!m.dead&&VM.own&&Math.hypot(m.x-VM.own.x,m.y-VM.own.y)>700){
   m.x=VM.own.x+180;m.y=VM.own.y} /* leash: duellen hålls ihop */
  if(m&&!m.dead&&mon&&mon.hp>0){
   m.vspecT-=dt;
   if(m.vspecT<=0){m.vspecT=11+Math.random()*5;
    if(Math.random()<.45){m.vstance=performance.now()+3000;
     pop(m.x,m.y-80,'🛡️ Försvara!','#9fd8ff')}
    else{const ns=normStats(m.vmon,D.lv);
     const my=D.my[ensure().act];
     if(my&&VM.own&&Math.hypot(m.x-VM.own.x,m.y-VM.own.y)<210){
      const sd=ns.dmg*1.6*(DIFF[D.diff].mul)*elemMult(m.vmon,mon.id)*
       (VM.cmd==='forsvara'?.5:1)*100/(100+normStat((regOfMon(mon)||{stats:[0,0,62]}).stats[2]));
      my.hp-=sd;m.lunge=.3; /* element/def via regOfMon nedan */
      pop(VM.own.x,VM.own.y-84,'✨ '+(regOf(m.vmon)?regOf(m.vmon).abil.slice(-1)[0]:'Special')+'!','#ff9a6a');
      fxAdd({k:'ring',x:m.x,y:m.y,r:120,c:spOf(m.vmon).c2,t:.45,m:.45});
      const st=statsMon(mon);
      mon.hp=Math.max(0,Math.round(st.mhp*Math.max(0,my.hp)/my.mhp));
      if(my.hp<=0){mon.hp=0;VM.own=null;duelMyFaint(mon);return}}}}
   /* bot byter vid lågt liv (normal/svår, en gång per monster) */
   if(D.diff!=='latt'&&m.hp<m.mhp*.25&&!D.swapped[D.idx]&&
      D.team.some((e,i)=>i!==D.idx&&e.hp==null)){
    D.swapped[D.idx]=1;D.team[D.idx].hp=m.hp;
    const ni=D.team.findIndex((e,i)=>i!==D.idx&&e.hp==null);
    m.dead=1;m.rewarded=1;D.idx=ni;
    D.mob=spawnDuelMon(D.team[ni],m.x,m.y,1,D.diff);
    msg('🔁 '+D.opp+' byter till '+dispName(D.team[ni].id)+'!')}}
  vdHud(false,true)}
 const H=VM.hybrid;
 if(H){
  const inAr=typeof arIn==='function'&&arIn();
  const bot=mobs.find(x=>x.arb&&!x.dead);
  if(inAr&&bot&&!H.mob&&H.idx<H.team.length){
   H.respawnT-=dt;
   if(H.spawned===0||H.respawnT<=0){
    H.spawned=1;
    H.mob=spawnDuelMon(H.team[H.idx],bot.x-60,bot.y+40,2,H.diff);
    msg('🔮 Bottens '+dispName(H.team[H.idx].id)+' nivå '+H.lv+
     ' slåss vid dess sida! Ditt monster kan skada/svimma — kommandon som vanligt.')}}
  if(H.mob&&!H.mob.dead&&!mobs.includes(H.mob))mobs.push(H.mob);
   /* arenans tick rensar mobs till bara botten — bottens monster
      måste återinföras, annars finns det inte i världen */
  if(H.mob&&!H.mob.dead&&bot&&Math.hypot(H.mob.x-bot.x,H.mob.y-bot.y)>280){
   H.mob.x=bot.x-60;H.mob.y=bot.y+40} /* leash: fastnar inte i startrummet */
  if(H.mob&&!H.mob.dead){const mon2=activeMon();
   if(mon2){const ns2=normStats(H.mob.vmon,H.lv);
    H.mob.dmg=ns2.dmg*6.25*(DIFF[H.diff]||DIFF.normal).mul*
     statsMon(mon2).mhp/Math.max(1,normStatsMon(mon2,H.lv).mhp)}
   H.mob.vspecT-=dt;
   if(H.mob.vspecT<=0){H.mob.vspecT=12+Math.random()*5;
    H.mob.vstance=performance.now()+2500;
    pop(H.mob.x,H.mob.y-80,'🛡️ Försvara!','#9fd8ff')}}
  if(!inAr&&H.spawned&&!(typeof AR!=='undefined'&&AR.m)){
   /* lämnade arenan utan resultat via arEnd: städa tyst */
   VM.hybrid=null;for(const m of mobs)if(m.vduel===2){m.dead=1;m.rewarded=1}
   vdHud(false)}
  else vdHud(false,true)}}
/* HUD under duell/hybrid: kommandon nåbara på mobil */
let vdHudEl=null,vdHudT=0;
function vdHud(show,refresh){
 if(!show&&!refresh){if(vdHudEl)vdHudEl.style.display='none';return}
 if(refresh&&performance.now()-vdHudT<250)return;
 vdHudT=performance.now();
 if(!vdHudEl){
  vdHudEl=document.createElement('div');vdHudEl.id='vdHud';
  vdHudEl.style.cssText='position:fixed;z-index:65;left:50%;transform:translateX(-50%);'+
   'bottom:calc(env(safe-area-inset-bottom,0px) + 86px);width:min(560px,96vw);'+
   'background:rgba(16,10,24,.92);border:2px solid #c9a26a;border-radius:14px;'+
   'padding:8px 10px;color:#f1e6cf;font:600 13px "Alegreya Sans",sans-serif;text-align:center';
  document.body.append(vdHudEl)}
 const D=VM.duel,H=VM.hybrid;
 if(!D&&!H){vdHudEl.style.display='none';return}
 vdHudEl.style.display='block';
 const v=ensure(),mon=activeMon();
 const myHp=D&&mon?D.my[v.act]:null;
 const myTxt=mon?((mon.astral?'✦ ':'')+dispNameMon(mon)+' nv '+mon.lv+' · '+
  (myHp?Math.max(0,Math.ceil(myHp.hp))+'/'+myHp.mhp
       :Math.ceil(mon.hp)+'/'+statsMon(mon).mhp)):'—';
 const em=(D?D.mob:H.mob);
 const enTxt=em&&!em.dead?dispName(em.vmon)+' nv '+em.lv+' · '+
  Math.max(0,Math.ceil(em.hp))+'/'+em.mhp:'—';
 const title=D?('🔮 Valvduell mot '+D.opp+' · '+DIFF[D.diff].n)
              :('🏟️ Hybridarena · '+DIFF[H.diff].n);
 vdHudEl.innerHTML='';
 const head=el('div',{textContent:title+' · '+myTxt+'  ⚔️  '+enTxt,
  style:'margin-bottom:6px'});
 const row=el('div',{className:'row',style:'justify-content:center;gap:6px;flex-wrap:wrap'});
 for(const[k,label]of[['attackera','⚔️ Attackera'],['forsvara','🛡️ Försvara'],
   ['special','✨ Special'+(VM.specCd>0?' ('+Math.ceil(VM.specCd)+'s)':'')],
   ['byte','🔁 Byt'+(VM.swapCd>0?' ('+Math.ceil(VM.swapCd)+'s)':'')]])
  row.append(Bt(label,()=>{setCmd(k);vdHud(true)},VM.cmd===k?'gold':''));
 if(D)row.append(Bt('Ge upp',()=>duelEnd(false),'red'));
 vdHudEl.append(head,row)}
try{if(typeof arEnd==='function'){const _arEndV=arEnd;
 arEnd=function(win){const had=!!VM.hybrid;const r=_arEndV.apply(this,arguments);
  if(had&&VM.hybrid)hybridEnd(!!win);return r}}}catch(e){}
VM.queueStart=queueStart;VM.queueCancel=queueCancel;VM.duelStart=duelStart;
VM.hybridStart=hybridStart;VM.duelEnd=duelEnd;VM.makeOppTeam=makeOppTeam;
VM.teamAvgLv=teamAvgLv;
/* ---------- panel ---------- */
function iconEl(sp,size,sil,astral){
 const cv=document.createElement('canvas');cv.width=size*2;cv.height=size*2;
 cv.style.cssText='width:'+size+'px;height:'+size+'px;flex:none';
 const ctx=cv.getContext('2d');
 drawVM(ctx,sp,size,size+size*.42,Math.PI/2.6,size/33,1.3,{sil:!!sil,ph:sp.id,astral:astral});
 return cv}
function monRow(v,mon,i,where){
 const sp=spOf(mon.id),st=statsMon(mon);
 const evo=evoInfo(mon);
 const row=el('div',{style:'display:flex;gap:10px;align-items:center;padding:7px 8px;'+
  'border:1px solid #c9a26a55;border-radius:10px;margin:5px 0;background:#00000033'});
 row.append(iconEl(sp,52,false,mon.astral));
 const mid=el('div',{style:'flex:1;min-width:0'});
 const reg=regOfMon(mon);
 mid.append(el('b',{textContent:(mon.astral?'✦ ASTRAL ':'')+(reg&&reg.id===1?'⭐ MASKOT ':'')+(reg?'#'+reg.id+' ':'')+dispNameMon(mon)+' · nivå '+mon.lv+
   (where==='team'?(i<3?' · Team':' · Reserv'):''),
   style:'color:'+sp.c2+';font-size:16px'}),
  el('div',{className:'small',textContent:(reg?(reg.el+(reg.el2?'/'+reg.el2:'')+' · '+reg.rar+
   ' · '+reg.role+' · '+reg.pers+' · stadium '+(reg.stage+1)+' · '+reg.hab):ELEM[sp.el].n)+
   (evo?' · evolverar till '+evo.to.n:' · fullt evolverad')}),
  el('div',{className:'small',textContent:reg?('Passiv: '+reg.passive+' · Förmågor: '+reg.abil.join(', ')):''}),
  el('div',{className:'small',textContent:'Liv '+Math.ceil(mon.hp)+'/'+st.mhp+
   ' · skada ~'+Math.round(st.dmg)+' · XP '+Math.floor(mon.xp)+'/'+xpNeed(mon.lv)+
   ' · Vänskap '+'♥'.repeat(bondHearts(mon.bond))+'♡'.repeat(5-bondHearts(mon.bond))+
   ' '+bondName(mon.bond)+' ('+(mon.bond||0)+')'}),
  ...(evo?evo.ways.map(w=>el('div',{className:'small',
   textContent:(w.ok?'✅ ':'⬜ ')+'Evolution till '+evo.to.n+': '+w.text,
   style:w.ok?'color:#9fe39a':''})):[]));
 mid.append(bar(mon.hp/st.mhp,'#7ad46a'),bar(mon.xp/xpNeed(mon.lv),'#c8a8ff'));
 row.append(mid);
 const btns=el('div',{style:'display:flex;flex-direction:column;gap:5px'});
 if(where==='team'&&i>=3){
  btns.append(Bt('Byt in i teamet',()=>{
   const t=v.team[2];v.team[2]=v.team[i];v.team[i]=t;VM.own=null;
   dirty=1;save();renderPnl();
   msg(dispNameMon(mon)+' byttes in i det aktiva teamet (3)')}));
 }else if(where==='team'){
  btns.append(Bt(v.act===i?'Aktiv ✓':'Slåss',()=>{
   v.act=i;VM.own=null;dirty=1;save();renderPnl();
   msg(dispNameMon(mon)+' är nu ditt aktiva valvmonster')},v.act===i?'gold':'',v.act===i));
  if(v.team.length>1)btns.append(Bt('Till valvet',()=>{
   v.team.splice(i,1);v.box.push(mon);
   v.act=Math.max(0,Math.min(v.act,v.team.length-1));VM.own=null;
   dirty=1;save();renderPnl()}));
 }else{
  btns.append(Bt('Till laget',()=>{
   if(v.team.length>=6){msg('Laget är fullt (6) — flytta någon till valvet först');return}
   v.box.splice(i,1);v.team.push(mon);dirty=1;save();renderPnl()}));
 }
 if(evo&&evo.ways.some(w=>w.k==='stone'))
  btns.append(Bt('💎 Elementsten ('+v.stones+')',()=>useStone(mon),
   mon.lv>=20&&v.stones>0?'gold':'',!(mon.lv>=20&&v.stones>0)));
 const relKey=(where==='team'?1000:2000)+i;
 btns.append(Bt(VM.relArm===relKey&&performance.now()-VM.relT<3500?'Säker? Släpp!':'Släpp',()=>{
  if(VM.relArm!==relKey||performance.now()-VM.relT>=3500){
   VM.relArm=relKey;VM.relT=performance.now();renderPnl();return}
  VM.relArm=-1;
  if(where==='team'){v.team.splice(i,1);
   v.act=Math.max(0,Math.min(v.act,Math.max(0,v.team.length-1)))}
  else v.box.splice(i,1);
  VM.own=null;dirty=1;save();renderPnl();
  msg(dispNameMon(mon)+' släpptes fri i världen 🕊️')}));
 row.append(btns);
 return row}
PANELS.vmon=T2=>{
 const v=ensure();T2.textContent='🔮 Valvmonster · Valvlexikon '+lexCaught(v).size+'/151';
 const price=50+hero.lvl*5;
 pnlB.append(Pp('Alla 151 arter kompletta. Försvaga vilda och tryck Fånga (starkt sigill +18 %). '+
  'Öppen värld: bara valv mot valv (−90 % för dig). Arena/dungeon/raid: hybrid. Team 3 + reserv 3. '+
  '✦ Astral: 1/4096, annan färg, bara utseende. 🏆 Endgame: mytiska prövningar, '+
  'världshändelser, evolutioner och samlingsprestationer.'+
  (v.title?' Din titel: '+v.title+'.':'')));
 const top=el('div',{className:'row',style:'align-items:center;gap:8px;flex-wrap:wrap'});
 top.append(el('b',{textContent:'🔮 Valvsigill: '+v.balls+' · ✦ Starka: '+v.sig2}),
  Bt('Köp 5 sigill för '+price+' guld',()=>{
   if(hero.gold<price){msg('Du har inte råd ('+price+' guld)');return}
   hero.gold-=price;v.balls+=5;dirty=1;save();renderPnl();
   msg('+5 Valvsigill 🔮')}),
  Bt('Köp 5 starka för '+(price*3)+' guld',()=>{
   if(hero.gold<price*3){msg('Du har inte råd ('+(price*3)+' guld)');return}
   hero.gold-=price*3;v.sig2+=5;dirty=1;save();renderPnl();
   msg('+5 starka Valvsigill ✦🔮 (+18 % fångstchans)')}),
  Bt(VM.useStrong?'Använder: ✦ starkt sigill':'Använder: vanligt sigill',()=>{
   VM.useStrong=VM.useStrong?0:1;renderPnl();
   msg(VM.useStrong?'Fångst använder starkt sigill (+18 %)':'Fångst använder vanligt sigill')}),
  Bt(Z&&Z.z==='stad'?'Hela laget (gratis i Kronstad)':'Hela laget',()=>{
   const hurt=[...v.team,...v.box].filter(m=>m.hp<statsMon(m).mhp);
   if(!hurt.length){msg('Alla valvmonster har fullt liv');return}
   const cost=Z&&Z.z==='stad'?0:Math.max(10,Math.round(
    hurt.reduce((a,m)=>a+m.lv,0)*1.5));
   if(hero.gold<cost){msg('Läkningen kostar '+cost+' guld — du har inte råd');return}
   hero.gold-=cost;
   for(const m of[...v.team,...v.box])m.hp=statsMon(m).mhp;
   dirty=1;save();renderPnl();msg('💚 Alla valvmonster helade'+(cost?' (−'+cost+' guld)':''))}));
 if(VM.tab!=='duell'&&VM.tab!=='endgame')pnlB.append(top);
 const cmdRow=el('div',{className:'row',style:'flex-wrap:wrap;gap:6px;align-items:center'});
 cmdRow.append(el('b',{textContent:'Kommando:'}));
 for(const[k,label]of CMDS)cmdRow.append(Bt(label+(k==='special'&&VM.specCd>0?' ('+Math.ceil(VM.specCd)+'s)':'')+(k==='byte'&&VM.swapCd>0?' ('+Math.ceil(VM.swapCd)+'s)':''),
  ()=>setCmd(k),VM.cmd===k?'gold':'',false));
 cmdRow.append(el('span',{className:'small',textContent:'Handkontroll: ◀ byter kommando, ▶ special'}));
 if(VM.tab!=='duell'&&VM.tab!=='endgame')pnlB.append(cmdRow);
 pnlB.append(tabs(VM.tab,[['lag','Team 3/6 ('+v.team.length+'/6)'],
  ['valv','Valvet ('+v.box.length+')'],['duell','⚔️ Duell & rankning'],
  ['endgame','🏆 Endgame'],
  ['zoner','Arter & zoner'],
  ['dex','Valvlexikon '+lexCaught(v).size+'/151']],
  k=>VM.tab=k));
 if(VM.tab==='lag'){
  if(!v.team.length)pnlB.append(Pp('Inga valvmonster ännu. Gå ut i en vildzon — '+
   'de dyker upp runt dig. Försvaga ett och tryck Fånga-knappen. Du har '+v.balls+' Valvsigill.',''));
  v.team.forEach((m,i)=>pnlB.append(monRow(v,m,i,'team')));
 }else if(VM.tab==='valv'){
  if(!v.box.length)pnlB.append(Pp('Valvet är tomt. Fångade monster utöver lagets 6 hamnar här.',''));
  v.box.forEach((m,i)=>pnlB.append(monRow(v,m,i,'box')));
 }else if(VM.tab==='duell'){
  const rk=v.rank;
  const rankRow=(label,rec)=>{
   const t=rankTier(rec.pts),nx=rankNext(rec.pts);
   const row=el('div',{style:'padding:8px 10px;border:2px solid '+t.c+
    ';border-radius:12px;margin:6px 0;background:#00000033'});
   row.append(el('b',{textContent:label+': '+t.n+' · '+rec.pts+' poäng',
     style:'color:'+t.c+';font-size:16px'}),
    el('div',{className:'small',textContent:'Vinster '+rec.w+' · förluster '+rec.l+
     (nx?' · nästa rank '+nx.n+' vid '+nx.at+' ('+(nx.at-rec.pts)+' kvar)'
        :' · högsta ranken!')+
     ' · säsong '+rk.season+(rk.best?' · förra säsongens bästa: '+rk.best:'')}));
   return row};
  pnlB.append(Pp('Valvduell: bara era valvmonster slåss (team 3, kommandon '+
   'Attackera/Försvara/Special/Byt) — du tar och ger ingen skada. '+
   'Hybridarena: du + ditt monster mot arenabot + dess monster i Kolosseum. '+
   'Stats normaliseras och nivån matchas, så sällsynthet/astral ger ingen '+
   'auto-vinst — elementfördel (×1,3) och kommandon avgör. Svimmade '+
   'återhämtas efter matchen, ingen permanent död.'));
  pnlB.append(Pp('⚠️ Rankningen sparas lokalt på din hjälte och är EJ '+
   'serververifierad (ingen server/kostnad) — den är kosmetisk '+
   '(titel/ram i denna panel) och ger ingen köpkraft. Spelarduell med '+
   'synk kräver server, så matchmaking fyller kön med bottar.','small'));
  pnlB.append(rankRow('🔮 Valvduell-rank',rk.d),rankRow('🏟️ Hybrid-rank',rk.h));
  pnlB.append(el('div',{className:'small',textContent:'Rankstegen: '+
   RANKS.map(r=>r[0]+' '+r[1]).join(' → ')+
   ' poäng. Vinst +16/+24/+32 och förlust −18/−14/−10 (Lätt/Normal/Svår). '+
   'Ny säsong (månadsskifte): poängen halveras, bästa ranken sparas som titel.'}));
  const myTeam=v.team.slice(0,3);
  pnlB.append(el('b',{textContent:'Ditt team (plats 1–3, nivåmatchas till ~'+
   teamAvgLv()+'):'}));
  if(!myTeam.length)pnlB.append(Pp('Inga monster i teamet ännu — fånga ett i en vildzon först.',''));
  myTeam.forEach((m,i)=>{const r=regOfMon(m);
   pnlB.append(el('div',{className:'small',textContent:(i+1)+'. '+
    (m.astral?'✦ ':'')+dispNameMon(m)+' · nivå '+m.lv+' · '+
    (r?r.el+(r.el2?'/'+r.el2:'')+' · '+r.rar:'')+
    (m.hp<=0?' · 💫 svimmad (hela laget först)':'')}))});
  if(VM.duel||VM.hybrid){
   pnlB.append(Pp('⚔️ Match pågår — kommandoknapparna nere på skärmen styr ditt monster.',''));
  }else if(VM.queue){
   pnlB.append(Pp('🔎 Söker motståndare till '+
    (VM.queue.mode==='duell'?'valvduell':'hybridarena')+' ('+
    DIFF[VM.queue.diff].n+')… bottar fyller kön.',''),
    el('div',{className:'row'},Bt('Avbryt kö',()=>queueCancel(),'red')));
  }else if(VM.opp){
   const q=VM.opp;
   const card=el('div',{style:'padding:9px 11px;border:2px solid #ffd34d;'+
    'border-radius:12px;margin:7px 0;background:#00000033'});
   card.append(el('b',{textContent:'⚔️ '+q.opp+' · '+
     (q.mode==='duell'?'Valvduell':'Hybridarena')+' · '+DIFF[q.diff].n+
     ' · nivå '+q.lv,style:'color:#ffd34d;font-size:16px'}));
   q.team.forEach((e,i)=>{const r=regOf(e.id);
    const row=el('div',{style:'display:flex;gap:8px;align-items:center;margin:3px 0'});
    row.append(iconEl(spOf(e.id),40),
     el('span',{className:'small',textContent:(i+1)+'. '+dispName(e.id)+
      ' · '+(r?r.el+(r.el2?'/'+r.el2:'')+' · '+r.rar:'')+' · nivå '+e.lv}));
    card.append(row)});
   card.append(el('div',{className:'row',style:'gap:8px;margin-top:7px'},
    Bt('▶️ Starta matchen',()=>q.mode==='duell'?duelStart():hybridStart(),'gold'),
    Bt('Avbryt',()=>queueCancel(),'red')));
   pnlB.append(card);
  }else{
   for(const[mode,label,desc]of[
     ['duell','🔮 Valvduell (bara monster)','Ditt team 3 mot bottens team 3. Du är oskadlig och kan inte skada.'],
     ['hybrid','🏟️ Hybridarena (du + monster)','Kolosseum mot arenabot + dess valvmonster vid dess sida.']]){
    const row=el('div',{className:'row',style:'align-items:center;gap:6px;flex-wrap:wrap;margin:6px 0'});
    row.append(el('b',{textContent:label}));
    for(const dk of['latt','normal','svar'])
     row.append(Bt(DIFF[dk].n,()=>queueStart(mode,dk),dk==='normal'?'gold':'',
      !myTeam.some(m=>m.hp>0)));
    pnlB.append(row,el('div',{className:'small',textContent:desc}))}
  }
  pnlB.append(el('b',{textContent:'Elementtabell (stark mot = ×1,3 skada, svag mot = ×0,77):',
   style:'display:block;margin-top:10px'}));
  const grid=el('div',{style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:5px;margin:5px 0'});
  for(const elN of Object.keys(ELSTRONG)){
   const cell=el('div',{style:'padding:6px 8px;border:1px solid #c9a26a55;border-radius:9px;background:#0000002a'});
   cell.append(el('b',{textContent:elN}),
    el('div',{className:'small',textContent:'Stark mot: '+ELSTRONG[elN].join(', ')}),
    el('div',{className:'small',textContent:'Svag mot: '+(ELWEAK[elN]||[]).join(', ')}));
   grid.append(cell)}
  pnlB.append(grid);
  const bp=VM.balanceProbe();
  if(bp)pnlB.append(el('div',{className:'small',textContent:'Balansprov (nivå '+bp.lv+
   ', normaliserat): '+bp.vanlig+' har '+bp.vanHp+' liv/~'+bp.vanDmg+' skada, '+
   bp.legendarisk+' har '+bp.legHp+' liv/~'+bp.legDmg+' skada. Med elementfördel '+
   '×'+bp.elemVanMotLeg+' dödar den vanliga den legendariska på ~'+bp.ttkVanDödarLeg+
   ' s mot ~'+bp.ttkLegDödarVan+' s åt andra hållet — sällsynthet auto-vinner inte.'}));
 }else if(VM.tab==='endgame'){
  checkMilestones();
  const caught=lexCaught(v).size;
  pnlB.append(Pp('Endgame: mytiska monster via prövningar, världshändelser, '+
   'avancerade evolutioner och samlingsprestationer. Allt sparas på din '+
   'hjälte — ingen server, ingen kostnad.'));
  pnlB.append(Pp('⚠️ Handel/auktionshus med valvmonster byggs inte: det kräver '+
   'serververifiering (annars kan monster dupliceras/fuskas) och därmed ett '+
   'serverbeslut av Robin. Rankning/duell är lokal av samma skäl.','small'));
  /* mytiska prövningar */
  pnlB.append(el('b',{textContent:'🌟 Mytiska prövningar (endast uppdrag, aldrig slump)',
   style:'display:block;margin-top:8px;font-size:16px'}));
  pnlB.append(Pp('Varje mytisk kräver lexikonframsteg + rätt element i teamet + '+
   'att ditt valvmonster besegrar en väktare i rätt zon. Efter prövningen är '+
   'fångsten garanterad med ett sigill. En av varje per hjälte; släpper du den '+
   'kan prövningen göras om. I duell/hybrid normaliseras de som alla andra — '+
   'ingen auto-vinst.','small'));
  for(const regId of[45,118,150,151]){
   const r=window.VALVREG.byId[regId],t=MYTH[regId];
   const owned=mythOwned(v,regId);
   const card=el('div',{style:'padding:9px 11px;border:2px solid '+
    (owned?'#ffd34d':'#e83a3a88')+';border-radius:12px;margin:7px 0;background:#00000033'});
   const head=el('div',{style:'display:flex;gap:10px;align-items:center'});
   head.append(iconEl(spOf(MYTH_PROXY[regId]),54,!owned&&!lexSeen(v).has(regId)),
    el('div',{},el('b',{textContent:'#'+r.id+' '+r.n+' · '+r.el+'/'+r.el2+' · Mytisk'+
      (owned?' · ✅ DIN':''),style:'color:#ff8a7a;font-size:16px'}),
     el('div',{className:'small',textContent:r.role+' · '+r.hab}),
     el('div',{className:'small',textContent:'Passiv: '+r.passive+
      ' · Förmågor: '+r.abil.join(', ')})));
   card.append(head,el('div',{className:'small',textContent:t.text}));
   for(const q of mythReq(v,regId))
    card.append(el('div',{className:'small',
     textContent:(q.ok?'✅ ':'⬜ ')+q.text,
     style:q.ok?'color:#9fe39a':''}));
   const row=el('div',{className:'row',style:'gap:8px;margin-top:7px;flex-wrap:wrap'});
   if(owned)row.append(el('span',{className:'small',
    textContent:'✅ '+r.n+' är din. Den slåss i team/duell/hybrid som vanligt (normaliserad).'}));
   else if(v.myth[regId]&&v.myth[regId].g)
    row.append(Bt('🌟 Kalla fram '+r.n+' (fånga med sigill)',
     ()=>mythRecall(regId),'gold'));
   else row.append(Bt('⚔️ Kalla fram '+t.guard,
     ()=>mythStartGuard(regId),'gold'));
   card.append(row);pnlB.append(card)}
  /* samlingsprestationer */
  pnlB.append(el('b',{textContent:'🏆 Samlingsprestationer · '+caught+'/151 arter'+
   (v.title?' · Titel: '+v.title:''),
   style:'display:block;margin-top:12px;font-size:16px'}));
  for(const[at,gold,sig,sig2,stones,title]of MILE){
   const done=v.mile.includes(at);
   const row=el('div',{style:'padding:7px 10px;border:1px solid '+
    (done?'#ffd34daa':'#c9a26a55')+';border-radius:10px;margin:5px 0;background:#00000033'});
   row.append(el('b',{textContent:(done?'✅ ':'⬜ ')+at+' arter · '+title,
     style:done?'color:#ffd34d':''}),
    el('div',{className:'small',textContent:'Belöning: '+gold+' guld'+
     (sig?' + '+sig+' sigill':'')+(sig2?' + '+sig2+' starka sigill':'')+
     (stones?' + '+stones+' elementsten':'')+
     (at===151?' + exklusiv titel/ram (komplett lexikon!)':'')+
     (done?' · hämtad':' · '+(at-caught)+' arter kvar')}));
   pnlB.append(row)}
  /* världshändelser schema */
  pnlB.append(el('b',{textContent:'🌌 Världshändelser (valv)',
   style:'display:block;margin-top:12px;font-size:16px'}));
  pnlB.append(Pp('Varannan timme i 30 minuter i en vildzon — samma schema '+
   'för alla spelare (väggklocka, ingen server). Förvarning i chatten 5 min '+
   'före. 🌌 Astral storm: astralchans 1/64 + Kosmisk/Helig + sällsyntare '+
   'arter vanligare. 🌕 Blodmåne: Skugga/Demon flockas (3 vilda), räknas '+
   'som natt för Noxarion. 🌿 Andevandring: Natur/Ande + dubbel vänskap.','small'));
  {const now=Date.now();
   for(const ev of valvevNext(6,now)){
    const t=VEV[ev.k],on=now>=ev.start&&now<ev.end;
    const d=new Date(ev.start);
    const hh=String(d.getHours()).padStart(2,'0')+':'+
     String(d.getMinutes()).padStart(2,'0');
    const row=el('div',{style:'padding:7px 10px;border:1px solid '+
     (on?t.c:'#c9a26a55')+';border-radius:10px;margin:5px 0;background:#00000033'});
    row.append(el('b',{textContent:(on?'▶️ AKTIV · ':'')+t.n+' · '+ZN[ev.z]+
      ' · '+hh+'–'+String(new Date(ev.end).getHours()).padStart(2,'0')+':'+
      String(new Date(ev.end).getMinutes()).padStart(2,'0'),
      style:'color:'+t.c}),
     el('div',{className:'small',textContent:t.text+
      (on?' · '+Math.max(1,Math.ceil((ev.end-now)/6e4))+' min kvar':'')}));
    pnlB.append(row)}}
  /* evolutioner + stenar */
  pnlB.append(el('b',{textContent:'💎 Avancerade evolutioner · Elementstenar: '+v.stones,
   style:'display:block;margin-top:12px;font-size:16px'}));
  pnlB.append(Pp('Utöver nivå 16/32 (24 för tvåstegsfamiljer): 💛 Vänskap — '+
   'stadium 2 evolverar redan vid nivå 24 om vänskapen är 60+ (♥♥♥; växer av '+
   'strider, dueller och tid som aktiv, aldrig straff för paus). 💎 Elementsten — '+
   'stadium 2 från nivå 20, knappen sitter på monstret i Team-fliken. 🌙 Plats/tid — '+
   'tvåstegsfamiljer evolverar från nivå 18 i rätt elementzon på natten. '+
   'Kraven syns på varje monster i Team-fliken. Elementstenar droppar från '+
   'raidbossar (60 %), världsbossar (50 %), dungeonbossar (35 %) och andra '+
   'bossar (25 %); bossar ger också starka sigill och 25 % chans på en '+
   'fångstbar avkomma 🐣.','small'));
  const stonePrice=600+hero.lvl*20;
  pnlB.append(el('div',{className:'row',style:'gap:8px;flex-wrap:wrap'},
   Bt('Köp 1 elementsten för '+stonePrice+' guld',()=>{
    if(hero.gold<stonePrice){msg('Du har inte råd ('+stonePrice+' guld)');return}
    hero.gold-=stonePrice;v.stones++;dirty=1;save();renderPnl();
    msg('+1 elementsten 💎 (du har '+v.stones+')')}),
   el('span',{className:'small',textContent:'Sigill: '+v.balls+
    ' · starka: '+v.sig2+' · stenar: '+v.stones})));
  const actM=activeMon();
  if(actM){const info=evoInfo(actM);
   pnlB.append(el('div',{className:'small',textContent:'Aktivt monster: '+
    dispNameMon(actM)+' nivå '+actM.lv+' · vänskap '+(actM.bond||0)+' ('+
    bondName(actM.bond)+')'+(info?' · evolverar till '+info.to.n+': '+
     info.ways.map(w=>(w.ok?'✅ ':'⬜ ')+w.text).join(' · ')
     :' · fullt evolverad')}))}
 }else if(VM.tab==='zoner'){
  pnlB.append(Pp('Sällsynthet: Vanlig möter du ofta, Ovanlig ibland, Sällsynt sällan, Episk mycket sällan, '+
   'Legendarisk extremt sällan. Mytiska (4 st) fås bara via uppdrag, aldrig slumpmässigt. '+
   '✦ Astral variant: 1 av 4096 möten får annan färg + gnistor + ✦ i lexikon/team — bara utseende, ingen styrkefördel.'));
  pnlB.append(Pp('Varje vildzon har sin artpool efter element. Vattenarter håller sig vid vatten/fiskeplatser, '+
   'Naturarter vid gräs/växtlighet och Eldarter aldrig vid vatten. Vanliga arter spawnar oftast; '+
   'legendariska är extremt sällsynta. Mytiska spawnar aldrig slumpmässigt.'));
  for(const z of WILD){const els=ZPOOL[z]||[];
   const n=window.VALVREG?window.VALVREG.list.filter(r=>!r.mythic&&(els.includes(r.el)||(r.el2&&els.includes(r.el2)))).length:0;
   const row=el('div',{style:'padding:6px 8px;border:1px solid #c9a26a55;border-radius:10px;margin:5px 0;background:#00000033'});
   row.append(el('b',{textContent:ZN[z]+' · nivå '+(ZLV[z]?ZLV[z][0]+'–'+ZLV[z][1]:'')}),
    el('div',{className:'small',textContent:els.join(' + ')+' · '+n+' arter kan förekomma här'}));
   pnlB.append(row)}
 }else{
  /* v706 Valvlexikon: läser registret (js/valvregister.js), framsteg
     mappas genom migreringstabellen. Ikonen är gamla artens tills
     Fas 2 förfinar utseendet familjvis. */
  const caught=lexCaught(v),seen=lexSeen(v);
  const mile=[25,50,75,100,125,151].find(m=>caught.size<m);
  pnlB.append(Pp('Fångade i färg · sedda som silhuett · osedda som ???. '+
   'Tryck på en fångad art för habitat, förmågor och historia. '+
   (mile?'Nästa milstolpe: '+mile+' arter ('+(mile-caught.size)+' kvar). ':'Alla milstolpar klara! ')+
   'Astral variant: 1/4096, bara utseende. Mytiska fås via uppdrag, aldrig slump. ⭐ #001 Glödunge är Mörkervalvs maskot.'));
  const RARCOL={Vanlig:'#9a9a9a',Ovanlig:'#5ec85e',Sällsynt:'#5ea8e8',Episk:'#b45ee8',Legendarisk:'#e8933a',Mytisk:'#e83a3a'};
  const inv={};if(window.VALVREG)window.VALVREG.mig.forEach((nid,i)=>{if(!(nid in inv))inv[nid]=i+1});
  const list=window.VALVREG?window.VALVREG.list:[];
  const sel=list.find(r=>r.id===VM.lexSel&&caught.has(r.id));
  if(sel){
   const chain=[];let cur=sel;while(cur&&cur.from)cur=window.VALVREG.byId[cur.from];
   while(cur){chain.push(cur);cur=cur.to?window.VALVREG.byId[cur.to]:null}
   const d=el('div',{style:'border:1px solid '+RARCOL[sel.rar]+'aa;border-radius:10px;padding:9px 11px;margin:6px 0;background:#00000033'});
   d.append(el('b',{textContent:(sel.id===1?'⭐ MASKOT · ':'')+'#'+String(sel.id).padStart(3,'0')+' '+sel.n+' · '+sel.el+(sel.el2?'/'+sel.el2:'')+' · '+sel.rar,
     style:'color:'+RARCOL[sel.rar]+';font-size:16px'}),
    el('div',{className:'small',textContent:sel.role+' · '+sel.pers+' · '+sel.body+' · stadium '+(sel.stage+1)}),
    el('div',{className:'small',textContent:'Habitat: '+sel.hab}),
    el('div',{className:'small',textContent:'Passiv: '+sel.passive+' · Förmågor: '+sel.abil.join(', ')}),
    el('div',{className:'small',textContent:'Evolution: '+chain.map(c=>c.n).join(' → ')+' ('+sel.method+') · Fångst: '+sel.catch}),
    el('div',{className:'small',textContent:'Grundstats HP '+sel.stats[0]+' · ATK '+sel.stats[1]+' · DEF '+sel.stats[2]+' · SPD '+sel.stats[3]}),
    el('div',{className:'small',textContent:sel.lore}),
    el('div',{className:'small',textContent:(v.astral&&v.astral.includes(sel.id))
     ?'✦ Astral variant fångad! (1/4096, bara utseende)'
     :'✦ Astral variant: 1/4096 vid möte, bara utseende — ej fångad ännu för denna art.'}));
   pnlB.append(d)}
  const grid=el('div',{style:'display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:6px'});
  for(const r of list){
   const isC=caught.has(r.id),isS=seen.has(r.id);
   const sp=spOf(inv[r.id]||151);
   const cell=el('div',{style:'text-align:center;padding:5px 2px;border:1px solid '+
    (isC?RARCOL[r.rar]+'aa':'#ffffff22')+';border-radius:9px;background:#0000002a'+(isC?';cursor:pointer':'')});
   cell.append(iconEl(sp,46,!isC,v.astral&&v.astral.includes(r.id)));
   cell.append(el('div',{className:'small',
    textContent:(r.id===1?'⭐ ':'')+'#'+String(r.id).padStart(3,'0')+' '+(v.astral&&v.astral.includes(r.id)?'✦ ':'')+(isC?r.n:isS?'??? (sedd)':'???'),
    style:'font-size:10.5px;line-height:1.15;'+(isC?'color:'+RARCOL[r.rar]:'opacity:.65')}));
   if(isC)cell.append(el('div',{className:'small',
    textContent:r.el+' · '+r.rar,style:'font-size:9.5px;opacity:.75'}));
   if(isC)cell.onclick=()=>{VM.lexSel=VM.lexSel===r.id?0:r.id;renderPnl()};
   grid.append(cell)}
  pnlB.append(grid)}};

/* maskot på startskärmen: Glödunge bredvid titeln, täcker inga
   knappar (pointer-events bara på själva figuren för läte) */
try{
 const startEl=document.getElementById('start');
 if(startEl&&!document.getElementById('maskotCv')){
  const cv=document.createElement('canvas');
  cv.id='maskotCv';cv.width=220;cv.height=190;
  cv.title='Glödunge — Mörkervalvs maskot';
  cv.setAttribute('aria-label','Glödunge, Mörkervalvs maskot');
  cv.style.cssText='position:absolute;right:max(6px,env(safe-area-inset-right));'+
   'bottom:max(4px,env(safe-area-inset-bottom));width:min(26vw,150px);height:auto;'+
   'z-index:100000;cursor:pointer;-webkit-tap-highlight-color:transparent';
  const lbl=document.createElement('div');
  lbl.id='maskotLbl';lbl.textContent='⭐ Glödunge · maskot';
  lbl.style.cssText='position:absolute;right:max(10px,env(safe-area-inset-right));'+
   'bottom:max(2px,env(safe-area-inset-bottom));z-index:100000;font-size:11px;'+
   'color:#ffd9a0;text-shadow:0 1px 3px #000;pointer-events:none;font-weight:700';
  document.body.append(cv,lbl);
  let atkUntil=0,lastChirp=0;
  cv.onclick=()=>{atkUntil=performance.now()+650;
   try{snd('glodunge')}catch(e){}};
  const mctx=cv.getContext('2d');
  const spM=spOf(oldInv(1)||133);
  (function mascotLoop(now){
   requestAnimationFrame(mascotLoop);
   const loginEl=document.getElementById('mvLogin');
   const show=((typeof pnlK==='undefined'||!pnlK)&&((loginEl&&loginEl.offsetParent!==null)||
    (!startEl.hidden&&!startEl.classList.contains('mk'))));
   cv.style.display=show?'':'none';lbl.style.display=show?'':'none';
   if(!show)return;
   const tm=now/1000;
   mctx.clearRect(0,0,220,190);
   const face=Math.PI/2+Math.sin(tm*.45)*.85;
   drawGlodunge(mctx,spM,110,158,face,2.05,tm,
    {lunge:now<atkUntil?.22:0,ph:1});
   if(now-lastChirp>14000&&typeof AC!=='undefined'&&AC&&
      typeof SETG!=='undefined'&&SETG.sfx){
    lastChirp=now;try{snd('glodunge')}catch(e){}}
  })(performance.now());
 }
}catch(e){}

/* HUD-knapp */
try{const trb=document.querySelector('.trb');
 if(trb&&!document.getElementById('bVmon')){
  const b=document.createElement('button');
  b.id='bVmon';b.className='mb';b.setAttribute('aria-label','Valvmonster');
  b.title='Valvmonster';b.textContent='🔮';b.style.fontSize='21px';
  b.onclick=()=>{if(pnlK==='vmon')closePnl();else openPnl('vmon')};
  const menu=document.getElementById('bMenu');
  trb.insertBefore(b,menu||trb.firstChild)}}catch(e){}
/* admin-test: /valvmonster spawnar tre vilda intill + klot */
const _sendChatV=sendChat;
sendChat=function(t){const s=String(t||'').trim().toLowerCase();
 if(s==='/valvproto'){
  if(typeof isAdmin==='function'&&isAdmin()){
   const v=ensure();if(v){v.balls+=10;v.sig2+=5}
   let n=0;for(const rid of[1,16,58])if(spawnWild(oldInv(rid),true))n++;
   msg('✦ Valv-test: '+n+' arter spawnade intill dig, +10 sigill, +5 starka. /valvastral tvingar astral.')}
  else msg('Bara admins kan spawna prototypmonster för test');
  return}
 if(s==='/valvastral'){
  if(typeof isAdmin==='function'&&isAdmin()){
   const v=ensure();if(v)v.balls+=10;
   const m=spawnWild(null,true,{astral:1});
   msg(m?'✦ Astral-test: astral '+dispName(m.vmon)+' spawnad intill dig (annars 1/4096), +10 sigill.'
        :'✦ Astral-test: ingen spawn här — gå till en vildzon.')}
  else msg('Bara admins kan tvinga astral spawn för test');
  return}
 if(s==='/valvduell'||s==='/valvhybrid'){
  if(typeof isAdmin==='function'&&isAdmin()){
   const v=ensure();
   if(!v||!v.team.length){msg('🔮 Test: fånga ett valvmonster först (admin /valvmonster)');return}
   VM.mode=s==='/valvduell'?'duell':'hybrid';VM.diff='normal';
   const lv=teamAvgLv();
   VM.opp={mode:VM.mode,diff:'normal',lv,opp:'Testbotten Valvprovet',
    team:makeOppTeam('normal',lv)};
   if(VM.mode==='duell')duelStart();else hybridStart()}
  else msg('Bara admins kan starta testduell direkt — använd 🔮 → Duell & rankning');
  return}
 if(s.startsWith('/valvevent')){
  if(typeof isAdmin==='function'&&isAdmin()){
   const k=s.split(/\s+/)[1]||'';
   if(k==='av'){VM.eventPreview=null;VM.event=valvevNow();
    msg('🌌 Världshändelse-preview avstängd');return}
   if(!VEV[k]){msg('🌌 Test: /valvevent astral|blod|ande|av — förhandsvisar '+
    'händelsen här i 10 min (bara lokalt för dig). Schema: 🔮 → 🏆 Endgame.');return}
   VM.eventPreview={k,z:Z?Z.z:'aska',start:Date.now(),
    end:Date.now()+6e5,until:Date.now()+6e5,block:-1};
   VM.event=valvevNow();
   msg(VEV[k].n+' förhandsvisas här i 10 min (admin, bara för dig). '+VEV[k].text)}
  else msg('Bara admins kan förhandsvisa världshändelser — schemat finns i 🔮 → 🏆 Endgame');
  return}
 if(s.startsWith('/valvmytisk')){
  if(typeof isAdmin==='function'&&isAdmin()){
   const name=s.split(/\s+/)[1]||'';
   const regId={sylvaruun:45,noxa:118,noxarion:118,aetherion:150,
    chronovyr:151}[name];
   const v=ensure();
   if(!regId){msg('🌟 Mytisk-test: /valvmytisk sylvaruun|noxarion|aetherion|chronovyr '+
     '— sätter prövningen klar och kallar fram den mytiska för fångsttest. '+
     'Lexikon '+lexCaught(v).size+'/151.');return}
   if(v){v.balls+=10;v.myth[regId]={g:1,done:0}}
   const m=mythSpawnTrial(regId);
   msg(m?'🌟 Mytisk-test: '+window.VALVREG.byId[regId].n+
     ' framkallad (prövning klar i test), +10 sigill. Fånga med sigillknappen.'
     :'🌟 Mytisk-test: kunde inte kalla fram här.')}
  else msg('Bara admins kan testa mytiska prövningar direkt — använd 🔮 → 🏆 Endgame');
  return}
 if(s==='/valvmonster'||s==='/vmon'){
  if(typeof isAdmin==='function'&&isAdmin()){
   const v=ensure();if(v)v.balls+=10;
   let n=0;for(let i=0;i<3;i++)if(spawnWild(null,true))n++;
   msg('🔮 Valvmonster-test: '+n+' vilda spawnade intill dig, +10 Valvsigill. '+
       'Försvaga och tryck Fånga.')}
  else msg('Bara admins kan spawna valvmonster för test');
  return}
 return _sendChatV(t)};
VM.drawVM=drawVM;VM.iconEl=iconEl;
VM.ensure=ensure;VM.regOf=regOf;VM.lexCaught=lexCaught;VM.lexSeen=lexSeen;VM.activeMon=activeMon;VM.stats=stats;VM.catchChance=catchChance;
VM.startCatch=startCatch;VM.finishCatch=finishCatch;VM.xpNeed=xpNeed;
})();
