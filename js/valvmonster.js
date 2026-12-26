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
   Sparas i hero.vmon (fixHero i js/2-regler.js validerar). */
(function(){
'use strict';
const FIGHT=1; /* v701 arter/vilda/fånga/lag/dex, v702 slåss+levla+evolvera+syns för andra */
const VM={tab:'lag',spawnT:3,catch:null,own:null,zone:'',relArm:-1,relT:0,err:'',lexSel:0,cmd:'folj',stay:null,specCd:0,swapCd:0,useStrong:0,padPrev:[],duel:null,hybrid:null,queue:null,opp:null,diff:'normal',mode:'duell'}; /* Fas 4: duell/hybrid/kö */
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
/* ---------- ritning: 18 vinklar ---------- */

/* ---------- MASKOT: Glödunge #001 (Robin valde 2026-12-26) ----------
   Egen igenkännbar sprite i 18 vinklar: liten glöddrake med
   obsidianskinn, glödande lavasprickor, krämfärgad mage, små
   vingar, horn och hjärtformad låga på svansen. Idle: andas,
   svanslågan fladdrar, gnistor stiger, blinkar. Attack: lunger
   fram och sprutar eldandning. Samma projektion/djupsortering
   som drawVM, så den roterar korrekt fram/profil/bak. */
const isMascotSp=sp=>!!(sp&&window.VALVREG&&window.VALVREG.migOf(sp.id)===1);
function drawGlodunge(ctx,sp,x,y,face,scale,tm,o){
 o=o||{};const step=Math.PI/9,f=Math.round(face/step)*step;
 const cf=Math.cos(f),sf=Math.sin(f),K=.45;
 const sil=o.sil,fl=o.hit,astr=o.astral&&!sil;
 const OBS=fl?'#ffffff':sil?'#2a2438':astr?'#1e3a5e':'#33233d',
       OBS2=fl?'#e8e8e8':sil?'#3a3450':astr?'#2a4a7a':'#241830',
       BELLY=fl?'#ffffff':sil?'#3a3450':astr?'#bfe3ff':'#ffe3b3',
       LAVA=fl?'#ffffff':sil?'#241f38':astr?'#7ad4ff':'#ff7a1e',
       LAVA2=fl?'#ffffff':sil?'#2a2438':astr?'#ffe9a0':'#ffd34d',
       HORN=fl?'#e8e8e8':sil?'#241f38':'#f4e3c0';
 const P=(lon,lat,h)=>[lon*cf-lat*sf,(lon*sf+lat*cf)*K-h];
 const D=(lon,lat)=>lon*sf+lat*cf;
 const walk=o.walk?1:0,ph=tm*9+(o.ph||0),atk=o.lunge>0?1:0;
 const breath=Math.sin(tm*2.6+(o.ph||0));
 const bob=walk?Math.abs(Math.sin(ph))*1.7:breath*.9;
 const blink=(tm*.5+(o.ph||0))%3.4>3.22;
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 if(o.alpha!=null)ctx.globalAlpha=o.alpha;
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();
 ctx.ellipse(0,2,17,6.5,0,0,7);ctx.fill();
 ctx.translate(atk?cf*6:0,(atk?sf*2.6:0)-bob);
 const parts=[];const part=(d,fn)=>parts.push([d,fn]);
 const ell=(p,rx,ry,c,rot)=>{ctx.fillStyle=c;ctx.beginPath();
  ctx.ellipse(p[0],p[1],Math.max(.4,rx),Math.max(.4,ry),rot||0,0,7);ctx.fill()};
 const circ=(p,r,c)=>ell(p,r,r,c);
 const seg=(a,b,wd,c)=>{ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineWidth=wd;
  ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()};
 const tri=(a,b,c2,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(a[0],a[1]);
  ctx.lineTo(b[0],b[1]);ctx.lineTo(c2[0],c2[1]);ctx.closePath();ctx.fill()};
 const crack=(pts,w)=>{if(sil||fl)return;ctx.strokeStyle=LAVA;ctx.lineCap='round';
  ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  ctx.strokeStyle=LAVA2;ctx.lineWidth=w*.45;ctx.beginPath();
  pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()};
 /* svans med hjärtformad låga */
 part(D(-16,0)-2,()=>{
  const sw=Math.sin(ph*.55)*3.2+breath*1.2;
  seg(P(-11,0,13),P(-18,sw*.6,15),5.5,OBS);
  seg(P(-18,sw*.6,15),P(-23,sw,19),3.8,OBS2);
  const tp=P(-24,sw,21),fl2=1+Math.sin(tm*11+(o.ph||0))*.16+(atk?.45:0);
  if(!sil&&!fl){ctx.fillStyle='rgba(255,122,30,.28)';ctx.beginPath();
   ctx.ellipse(tp[0],tp[1]-4*fl2,7*fl2,8.5*fl2,0,0,7);ctx.fill()}
  /* hjärtlåga: två lober + spets nedåt */
  circ([tp[0]-2.6*fl2,tp[1]-5.5*fl2],3.1*fl2,LAVA);
  circ([tp[0]+2.6*fl2,tp[1]-5.5*fl2],3.1*fl2,LAVA);
  tri([tp[0]-5.2*fl2,tp[1]-4.6*fl2],[tp[0]+5.2*fl2,tp[1]-4.6*fl2],
      [tp[0],tp[1]+2.5*fl2],LAVA);
  circ([tp[0]-1.4*fl2,tp[1]-5*fl2],1.7*fl2,LAVA2);
  circ([tp[0]+1.4*fl2,tp[1]-5*fl2],1.7*fl2,LAVA2);
  tri([tp[0]-2.8*fl2,tp[1]-4.2*fl2],[tp[0]+2.8*fl2,tp[1]-4.2*fl2],
      [tp[0],tp[1]+.6*fl2],LAVA2)});
 /* små vingar */
 for(const sd of[-1,1])part(D(-2,sd*9)-5,()=>{
  const flap=Math.sin(tm*(walk?11:4.5)+(o.ph||0)+sd)*4+(atk?5:0);
  const a=P(-2,sd*5,22),b=P(-10,sd*19,31+flap),c2=P(-16,sd*21,19+flap*.5),d=P(-8,sd*9,16);
  ctx.fillStyle=OBS2;ctx.globalAlpha*=.95;ctx.beginPath();
  ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);
  ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fill();
  ctx.strokeStyle=LAVA;ctx.lineWidth=1.3;ctx.beginPath();
  ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);ctx.stroke()});
 /* ben med klor */
 for(const[lon,sd,off]of[[9,-1,0],[9,1,Math.PI],[-9,-1,Math.PI],[-9,1,0]])
  part(D(lon,sd*5.5),()=>{
   const s=walk?Math.sin(ph+off)*4.2:0,lf=walk?Math.max(0,Math.cos(ph+off))*3.2:0;
   const col=D(lon,sd*5.5)<0?OBS2:OBS;
   seg(P(lon,sd*5.5,11),P(lon+s,sd*5.5,lf+1),5,col);
   ell(P(lon+s+2,sd*5.5,lf+1),3.6,1.9,col);
   if(!sil)for(let i=-1;i<=1;i++)tri(P(lon+s+4.6,sd*5.5+i*1.7,lf+1.6),
    P(lon+s+6.6,sd*5.5+i*1.7,lf+.4),P(lon+s+4.6,sd*5.5+i*1.7,lf),HORN)});
 /* kropp: obsidian, krämfärgad mage, lavasprickor, ryggtaggar */
 part(0,()=>{
  const squash=1+breath*.03;
  seg(P(-11,0,15),P(10,0,15),17*squash,OBS);
  seg(P(-7,0,10.5),P(8,0,10.5),7,BELLY);
  if(sf>-.2)for(let i=0;i<3;i++)seg(P(-3+i*5,-3.4,9.5),P(-3+i*5,3.4,9.5),1.4,OBS2);
  crack([P(-9,2,20),P(-5,-1,22.5),P(-1,2.5,21),P(3,-1,23)],1.9);
  crack([P(-6,-4,17),P(-2,-5.5,19),P(2,-4,17.5)],1.5);
  crack([P(5,4,19),P(8,2,21)],1.4);
  for(let i=0;i<4;i++){const lon=-9+i*5.5;
   tri(P(lon-2.4,0,22.5),P(lon-.6,0,28.5-i*.7),P(lon+2.4,0,22.5),LAVA)}});
 /* stort huvud: horn, öron, stora ögon, nos med glöd */
 const hl=16+(atk?5:0)+breath*.6;
 part(D(hl,0)+.5,()=>{
  for(const sd of[-1,1]){
   tri(P(hl-3,sd*4.4,31),P(hl-6.5,sd*6.4,39),P(hl+1,sd*4.4,30.5),HORN);
   tri(P(hl-4,sd*6,27),P(hl-3,sd*10.5,31),P(hl+2,sd*6.4,25.5),OBS2)}
  circ(P(hl,0,24),8.6,OBS);
  crack([P(hl-4,3,29),P(hl-1,1,30.5),P(hl+2,3,29.5)],1.5);
  ell(P(hl+6.4,0,21.5),5.6,4.1,BELLY);
  circ(P(hl+11,0,22.6),2,sil?'#241f38':'#1a1024');
  if(!sil&&!fl)circ(P(hl+11,0,22.6),.9,LAVA2);
  if(atk){ell(P(hl+6.4,0,17.6),4.6,2.8,'#7a1a22');
   for(let i=0;i<3;i++){const tp=P(hl+4+i*2.8,0,19.8);
    tri([tp[0]-1.1,tp[1]],[tp[0]+1.1,tp[1]],[tp[0],tp[1]+3],'#fff')}
   /* eldandning åt nosens håll */
   if(!sil)for(let i=0;i<9;i++){
    const d2=14+i*4.6+Math.sin(tm*23+i*2.1)*2.2,lat=Math.sin(i*2.7+tm*17)*i*.85;
    const fp=P(hl+d2,lat,21-i*.55);
    circ(fp,Math.max(1.2,4.6-i*.42),i<3?LAVA2:i<6?LAVA:'#c93a1e')}}
  else if(sf>-.1){const mp=P(hl+8.6,0,19.4);
   ctx.strokeStyle=sil?'#241f38':'#1a1024';ctx.lineWidth=1.5;ctx.lineCap='round';
   ctx.beginPath();ctx.arc(mp[0],mp[1]-1.6,2.6,.25*Math.PI,.75*Math.PI);ctx.stroke();
   tri([mp[0]-1.8,mp[1]+.6],[mp[0]-.4,mp[1]+.6],[mp[0]-1.1,mp[1]+2.8],'#fff')}
  for(const sd of[-1,1])if(D(hl+3.6,sd*4.2)>2){
   const ep=P(hl+3.6,sd*4.2,26.6);
   if(blink&&!atk)seg([ep[0]-2.2,ep[1]],[ep[0]+2.2,ep[1]],1.7,sil?'#241f38':'#1a1024');
   else{circ(ep,2.5,sil?'#241f38':'#ffd34d');
    circ(ep,1.35,sil?'#241f38':'#1a1024');
    if(!sil)circ([ep[0]-.8,ep[1]-.9],.65,'#ffffff')}}
  if(!sil&&!fl){ell(P(hl+4.8,-6.2,22),2.2,1.4,'rgba(255,122,80,.55)');
   ell(P(hl+4.8,6.2,22),2.2,1.4,'rgba(255,122,80,.55)')}});
 parts.sort((a,b)=>a[0]-b[0]);for(const[,fn]of parts)fn();
 /* gnistor som stiger i idle */
 if(!sil&&!fl&&!atk)for(let i=0;i<5;i++){
  const cyc=((tm*.35+i*.23+(o.ph||0)*.01)%1);
  const sx=Math.sin(i*4.1+tm*1.7)*11,sy=-8-cyc*26;
  ctx.globalAlpha=(o.alpha!=null?o.alpha:1)*(1-cyc)*.85;
  circ([sx,sy],1.5-cyc*.8,i%2?LAVA2:LAVA)}
 ctx.globalAlpha=o.alpha!=null?o.alpha:1;
 if(astr&&!fl){ctx.fillStyle='#ffe9a0';ctx.font='800 13px sans-serif';
  ctx.textAlign='center';ctx.fillText('✦',0,-42)}
 ctx.restore()}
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

function drawVM(ctx,sp,x,y,face,scale,tm,o){
 o=o||{};
 if(isMascotSp(sp))return drawGlodunge(ctx,sp,x,y,face,scale,tm,o);const step=Math.PI/9,f=Math.round(face/step)*step;
 const cf=Math.cos(f),sf=Math.sin(f),K=.45;
 const sil=o.sil,fl=o.hit;
 const astr=o.astral&&!sil; /* Fas 3 astral: alternativ färg, ingen PvP-fördel */
 const C1=fl?'#ffffff':sil?'#2a2438':astr?'#1e3a5e':sp.c1,
       C2=fl?'#ffffff':sil?'#3a3450':astr?'#7ad4ff':sp.c2,
       C3=fl?'#ffffff':sil?'#241f38':astr?'#ffe9a0':sp.c3,
       DK=fl?'#e8e8e8':shadeC(C1,-.32),LT=fl?'#ffffff':shadeC(C1,.26);
 const P=(lon,lat,h)=>[lon*cf-lat*sf,(lon*sf+lat*cf)*K-h];
 const D=(lon,lat)=>lon*sf+lat*cf;
 const walk=o.walk?1:0,ph=tm*9+(o.ph||0),atk=o.lunge>0?1:0;
 const bob=o.walk?Math.abs(Math.sin(ph))*1.6:Math.sin(tm*2.2+(o.ph||0))*.8;
 const hov=(sp.body==='spoke'||sp.body==='fagel')?7+Math.sin(tm*2.6+(o.ph||0))*2:0;
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 if(o.alpha!=null)ctx.globalAlpha=o.alpha;
 /* skugga på marken */
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();
 ctx.ellipse(0,2,sp.r*1.05,sp.r*.42,0,0,7);ctx.fill();
 ctx.translate(atk?cf*5:0,(atk?sf*2.2:0)-bob-hov);
 const parts=[];const part=(d,fn)=>parts.push([d,fn]);
 const ell=(p,rx,ry,c,rot)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(p[0],p[1],Math.max(.4,rx),Math.max(.4,ry),rot||0,0,7);ctx.fill()};
 const circ=(p,r,c)=>ell(p,r,r,c);
 const seg=(a,b,wd,c)=>{ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineWidth=wd;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()};
 const tri=(a,b,c2,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c2[0],c2[1]);ctx.closePath();ctx.fill()};
 const F=sp.feat,R=rng(F.seed);
 const spots=[];for(let i=0;i<7;i++)spots.push([(R()-.5)*22,(R()-.5)*10,1.6+R()*2.2]);
 const eyeCol=sil?'#2a2438':(sp.el==='skugga'||sp.el==='fel'?'#a8ff5e':sp.el==='eld'?'#ffd34d':'#1a2430');
 const eyes=(lon,lat,h,rr)=>{ /* ögon bara när ansiktet vänds mot betraktaren/profil */
  for(const sd of[-1,1])if(D(lon,sd*lat)>2.2)circ(P(lon,sd*lat,h),rr,eyeCol);
  if(F.eye===3&&sf>-.1)circ(P(lon,0,h+4.5),rr*.9,eyeCol)};
 const horns=(lon,lat,h,s)=>{if(!F.horn)return;
  for(const sd of[-1,1]){const a=P(lon-2,sd*lat,h);
   if(F.horn===1)tri(a,P(lon-4,sd*(lat+2),h+9*s),P(lon+2,sd*lat,h+1),C3);
   else{ctx.strokeStyle=C3;ctx.lineCap='round';ctx.lineWidth=2.6*s;ctx.beginPath();
    ctx.moveTo(a[0],a[1]);const b=P(lon-7,sd*(lat+3),h+7*s),c2=P(lon-3,sd*(lat+1),h+12*s);
    ctx.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);ctx.stroke()}}};
 const ears=(lon,lat,h,s)=>{if(!F.ear)return;
  for(const sd of[-1,1]){if(F.ear===1)tri(P(lon-2,sd*lat,h),P(lon-1,sd*(lat+1),h+8*s),P(lon+3,sd*lat,h),DK);
   else ell(P(lon-1,sd*(lat+2.5),h+2),3.2*s,4.4*s,DK)}};
 const spikes=(lon0,lon1,h,n)=>{for(let i=0;i<n;i++){const lon=lon0+(lon1-lon0)*(n===1?.5:i/(n-1));
  tri(P(lon-2.4,0,h),P(lon-1,0,h+6.5),P(lon+2.4,0,h),C2)}};
 const wings=(lon,h,s)=>{if(!F.wing)return;const flap=Math.sin(tm*(o.walk?11:5)+(o.ph||0))*5;
  for(const sd of[-1,1])part(D(lon,sd*10)-6,()=>{
   const a=P(lon,sd*6,h),b=P(lon-9,sd*(24*s),h+13*s+flap),c2=P(lon-15,sd*(27*s),h-3*s+flap*.5),d=P(lon-7,sd*11,h-7*s);
   ctx.fillStyle=DK;ctx.globalAlpha*=.92;ctx.beginPath();ctx.moveTo(a[0],a[1]);
   ctx.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fill();
   ctx.strokeStyle=C2;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(a[0],a[1]);
   ctx.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);ctx.stroke()})};
 const tail=(lon,h)=>{if(!F.tail)return;part(D(lon-12,0)-2,()=>{
  const sw=Math.sin(ph*.55)*3;
  ctx.strokeStyle=C1;ctx.lineCap='round';ctx.lineWidth=4.2;ctx.beginPath();
  const a=P(lon,0,h),b=P(lon-9,sw,h+2),c2=P(lon-15,sw*1.4,h+7);
  ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo(b[0],b[1],c2[0],c2[1]);ctx.stroke();
  if(F.tail===1)circ(c2,3.4,C2);
  else tri([c2[0]-4,c2[1]],[c2[0],c2[1]-7],[c2[0]+4,c2[1]],C2)})};
 const legs4=(lonF,lonB,lat,h)=>{for(const[lon,sd,off]of[[lonF,-1,0],[lonF,1,Math.PI],[lonB,-1,Math.PI],[lonB,1,0]])
  part(D(lon,sd*lat),()=>{const s=walk?Math.sin(ph+off)*4:0,lf=walk?Math.max(0,Math.cos(ph+off))*3:0;
   seg(P(lon,sd*lat,h),P(lon+s,sd*lat,lf),4.2,D(lon,sd*lat)<0?DK:C1);
   ell(P(lon+s+1.6,sd*lat,lf+.8),2.8,1.5,D(lon,sd*lat)<0?DK:C1)})};
 const bodySpots=(lon,h)=>{if(F.spot===1)for(const[sx,sy,sr]of spots)ell(P(lon+sx*.7,sy*.55,h+sy*.3),sr,sr*.7,C2);
  else if(F.spot===2)for(let i=0;i<3;i++)seg(P(lon-7+i*7,-6,h+3),P(lon-7+i*7,6,h+3),2.6,C2)};
 const crest=(lon,h,s)=>{if(!F.crest)return;
  for(let i=0;i<3;i++)tri(P(lon-3+i*3,0,h),P(lon-2+i*3,0,h+(7-i*1.4)*s),P(lon+1+i*3,0,h),C2)};
 const st=sp.stage,gs=1+st*.12;
 switch(sp.body){
 case 'best':case 'drake':{
  wings(-2,24,sp.body==='drake'?1.15:.8);tail(-14,17);legs4(10,-10,5,13);
  part(0,()=>{seg(P(-11,0,16),P(11,0,16),16*gs,C1);seg(P(-7,0,11),P(8,0,11),6.2,C3);
   bodySpots(0,19);if(F.spike)spikes(-9,7,23,F.spike+1)});
  const hl=17+atk*4;
  part(D(hl,0)+.5,()=>{horns(hl,3.6,25,1);ears(hl,4,24,1);
   circ(P(hl,0,21),7.2*gs,C1);ell(P(hl+6,0,19),5.2,3.8,C3);
   circ(P(hl+10.6,0,20),1.9,'#1a2430');
   if(atk){ell(P(hl+6,0,15.4),4.2,2.3,'#7a1a22');
    for(let i=0;i<3;i++){const tp=P(hl+4+i*2.6,0,17.4);tri([tp[0]-1,tp[1]],[tp[0]+1,tp[1]],[tp[0],tp[1]+2.8],'#fff')}}
   eyes(hl+3.4,3.9,23.4,1.6)});break}
 case 'tvaben':{
  tail(-4,14);wings(-2,30,.75);
  for(const sd of[-1,1])part(D(0,sd*5),()=>{const s=walk?Math.sin(ph+(sd>0?Math.PI:0))*4:0;
   seg(P(0,sd*5,15),P(s,sd*5,1),5,D(0,sd*5)<0?DK:C1);
   ell(P(s+2.4,sd*5,1),3.6,1.8,D(0,sd*5)<0?DK:C1)});
  for(const sd of[-1,1])part(D(0,sd*11),()=>{const sw=walk?Math.sin(ph+(sd>0?0:Math.PI))*4:Math.sin(tm*2+sd)*1.5;
   const hx=atk?9:sw,hh=atk?24:17;
   seg(P(0,sd*10,32),P(hx*.5,sd*13,25),4.6,D(0,sd*11)<0?DK:C1);
   seg(P(hx*.5,sd*13,25),P(hx,sd*12,hh),4,D(0,sd*11)<0?DK:C1);
   circ(P(hx,sd*12,hh-1.5),3.2,D(0,sd*11)<0?DK:C1)});
  part(0,()=>{const hw=10.5*(.55+.45*Math.abs(sf))*gs;
   const tl=P(0,0,38),bl=P(0,0,13);
   ctx.fillStyle=C1;ctx.beginPath();
   ctx.moveTo(tl[0]-hw,tl[1]);ctx.lineTo(tl[0]+hw,tl[1]);
   ctx.lineTo(bl[0]+hw*.78,bl[1]);ctx.lineTo(bl[0]-hw*.78,bl[1]);ctx.closePath();ctx.fill();
   if(sf>-.15)ell(P(3.5,0,24),6.2*Math.abs(sf)+1.5,8.5,C3);
   bodySpots(0,29);if(F.spike)spikes(-3,3,38,F.spike)});
  part(D(2,0)+.5,()=>{horns(1,3.4,45,1);ears(1,4,44,1);crest(0,46,1);
   circ(P(1,0,44),6.8*gs,C1);ell(P(5.6,0,41.6),3.8,2.8,C3);
   eyes(4.6,3.2,45.6,1.55);
   if(atk)ell(P(6.4,0,39.6),2.8,1.8,'#7a1a22')});break}
 case 'orm':{
  for(let i=5;i>=1;i--)part(D(-i*6,0)-i*.1,()=>{
   const sway=Math.sin(ph*.7-i*.9)*(walk?3.4:1.8);
   circ(P(-i*6.2,sway,7-i*.7),7.6-i*.85,i%2?C1:DK);
   if(F.spot)ell(P(-i*6.2,sway,10.5-i*.7),2.6,1.7,C2)});
  if(F.tail)part(D(-36,0)-1,()=>{const sway=Math.sin(ph*.7-5.4)*3.4;
   tri(P(-34,sway,5),P(-42,sway,9),P(-34,sway,1.5),C2)});
  part(D(4,0),()=>{ /* huva bakom huvudet */
   const hw=9.5*(.5+.5*Math.abs(sf))*gs,hp=P(1,0,23);
   ctx.fillStyle=DK;ctx.beginPath();ctx.ellipse(hp[0],hp[1],hw,10.5,0,0,7);ctx.fill();
   ctx.fillStyle=C2;ctx.beginPath();ctx.ellipse(hp[0],hp[1],hw*.55,6.4,0,0,7);ctx.fill()});
  part(D(8,0)+.5,()=>{seg(P(0,0,7),P(6,0,20),8.5,C1);seg(P(2,0,9),P(7,0,19),4.6,C3);
   horns(7,3,27,.85);crest(6,28,.9);
   ell(P(9,0,23),7*gs,5.6*gs,C1);ell(P(14.6,0,21.4),4.4,3.2,C3);
   if(sf>-.3){const tp=P(18.6,0,21);ctx.strokeStyle='#e84a6a';ctx.lineWidth=1.7;
    ctx.beginPath();ctx.moveTo(tp[0],tp[1]);ctx.lineTo(tp[0]+cf*6,tp[1]+sf*2.7);
    ctx.lineTo(tp[0]+cf*8.4-2,tp[1]+sf*3.8-2.4);ctx.moveTo(tp[0]+cf*6,tp[1]+sf*2.7);
    ctx.lineTo(tp[0]+cf*8.4+2,tp[1]+sf*3.8+2.4);ctx.stroke()}
   eyes(11.4,3.6,25.4,1.6)});break}
 case 'fagel':{
  part(D(-13,0)-2,()=>{for(let i=-1;i<=1;i++)
   tri(P(-11,i*3,17),P(-23,i*6.5,11+Math.abs(i)*-2),P(-11,i*3+2.4,13),i?DK:C2)});
  for(const sd of[-1,1])part(D(0,sd*4),()=>{const s=walk?Math.sin(ph+(sd>0?Math.PI:0))*3:0;
   seg(P(0,sd*4,11),P(s,sd*4,1),2.6,'#d9a441');
   seg(P(s,sd*4,1),P(s+4,sd*4,.4),2,'#d9a441')});
  wings(0,24,1.05);
  part(0,()=>{seg(P(-9,0,17),P(8,0,19),14.5*gs,C1);seg(P(-4,0,13.5),P(7,0,15),8,C3);
   bodySpots(0,20);if(F.spike)spikes(-7,3,24,F.spike)});
  const hl=13+atk*3;
  part(D(hl,0)+.5,()=>{crest(hl-1,29,1.1);ears(hl,3.6,27,.9);
   circ(P(hl,0,25),6.4*gs,C1);
   tri(P(hl+4.6,0,27.4),P(hl+13,0,24.6),P(hl+4.6,0,22.4),'#d9a441');
   if(atk)tri(P(hl+4.6,0,22.8),P(hl+11,0,21.2),P(hl+4.6,0,20.6),'#b8822e');
   eyes(hl+3.2,3.5,27,1.7)});break}
 case 'klump':{
  for(const sd of[-1,1])part(D(0,sd*8),()=>{const s=walk?Math.sin(ph+(sd>0?Math.PI:0))*3:0;
   ell(P(s+2,sd*8,1.6),4.6,2.4,D(0,sd*8)<0?DK:C1)});
  for(const sd of[-1,1])part(D(2,sd*13),()=>{const sw=Math.sin(ph+(sd>0?0:Math.PI))*(walk?3.4:1.2);
   seg(P(2,sd*11,17),P(5+(atk?6:sw),sd*14,atk?19:12),4.4,D(2,sd*13)<0?DK:C1);
   circ(P(5+(atk?6:sw),sd*14,atk?19:12),3.1,D(2,sd*13)<0?DK:C1)});
  tail(-12,10);
  part(0,()=>{const hw=14.5*(.62+.38*Math.abs(sf))*gs;
   ell(P(0,0,16),hw,15.5*gs,C1);
   if(sf>-.15)ell(P(5,0,11),8.4*Math.abs(sf)+2,8.6,C3);
   bodySpots(-2,22);if(F.spike)spikes(-8,6,29,F.spike+1);
   horns(2,7,29,.95);ears(2,9,27,.95);crest(1,30.5,1);
   eyes(9.5,5.2,21.5,2);
   if(sf>-.1){const mp=P(11.5,0,15.5);
    ell(mp,3.4,atk?3:1.7,'#7a1a22');
    if(atk)for(let i=-1;i<=1;i++)tri([mp[0]+i*2.4-1,mp[1]-2.2],[mp[0]+i*2.4+1,mp[1]-2.2],[mp[0]+i*2.4,mp[1]+.4],'#fff')}});break}
 case 'spindel':{
  for(const sd of[-1,1])for(let i=0;i<4;i++){const lon=8-i*6;
   part(D(lon,sd*12),()=>{const lift=walk?Math.max(0,Math.sin(ph+i*1.7+(sd>0?Math.PI:0)))*3.4:0;
    const knee=P(lon+(i-1.5)*2.4,sd*17,15+lift);
    seg(P(lon,sd*7,11),knee,3.1,D(lon,sd*12)<0?DK:C1);
    seg(knee,P(lon+(i-1.5)*5.2,sd*21,lift*.4),2.5,D(lon,sd*12)<0?DK:C1)})}
  part(D(-11,0),()=>{ell(P(-11,0,14),11.5*gs,10*gs,C1);bodySpots(-11,17);
   if(F.spike)spikes(-17,-6,22,F.spike)});
  part(D(7,0)+.5,()=>{circ(P(7,0,13),7*gs,C1);
   horns(6,3.4,19,.8);crest(5,19.5,.85);
   for(const sd of[-1,1]){const fp=P(13,sd*3,10);
    tri([fp[0]-1.6,fp[1]-2],[fp[0]+1.8,fp[1]-2],[fp[0]+cf*2,fp[1]+3.6],'#f4f1e6')}
   eyes(11.6,3.2,15.6,1.5);
   if(F.eye===3&&sf>-.1){circ(P(12.4,-1.6,17.6),1.05,eyeCol);circ(P(12.4,1.6,17.6),1.05,eyeCol)}});break}
 case 'spoke':{
  for(const sd of[-1,1])part(D(0,sd*10),()=>{
   ctx.globalAlpha*=.6;seg(P(0,sd*8,20),P(6+(atk?6:0),sd*13.5,15+Math.sin(ph+sd)*2.4),4.4,C1)});
  part(0,()=>{const hw=11.5*(.5+.5*Math.abs(sf))*gs,top=-38*gs,hem=-4;
   ctx.globalAlpha*=.82;ctx.fillStyle=C1;ctx.beginPath();
   ctx.moveTo(-hw,hem);ctx.lineTo(-hw,top+hw);
   ctx.quadraticCurveTo(-hw,top,0,top);ctx.quadraticCurveTo(hw,top,hw,top+hw);
   ctx.lineTo(hw,hem);
   for(let i=4;i>=0;i--){const xx=-hw+i*(hw*2/4);
    ctx.lineTo(xx,hem+((i%2)?-3.6:0)+Math.sin(ph+i*1.35)*1.3)}
   ctx.closePath();ctx.fill();ctx.globalAlpha/= .82;
   horns(0,5,36,.9);crest(0,37.5,.95);
   if(sf>-.2)for(const sd of[-1,1]){const ex=cf*4.6+sd*3.9*Math.abs(sf);
    if(Math.abs(ex)<hw-1.4)ell([ex,-26*gs],2.4,3.6,eyeCol)}
   if(F.eye===3&&sf>.2)ell([cf*4.6,-31*gs],1.9,2.6,eyeCol);
   if(sf>.5)ell([cf*4.6,-19.5*gs],2.1,atk?3.4:2.3,eyeCol);
   if(F.spot===2)for(let i=0;i<2;i++)seg([-hw*.7,-12-i*6],[hw*.7,-12-i*6],2,C2)});break}
 case 'golem':{
  for(const sd of[-1,1])part(D(0,sd*6),()=>{const s=walk?Math.sin(ph+(sd>0?Math.PI:0))*3:0;
   seg(P(s*.4,sd*6,13),P(s,sd*6,2),8.6,D(0,sd*6)<0?DK:C1);
   ell(P(s+2.4,sd*6,1.6),5.2,2.4,D(0,sd*6)<0?DK:C1)});
  for(const sd of[-1,1])part(D(0,sd*16),()=>{
   const sw=walk?Math.sin(ph+(sd>0?0:Math.PI))*3:0;
   const hx=atk?10:sw,hh=atk?26:13;
   seg(P(0,sd*14,35),P(hx*.5,sd*18,25),9.4,D(0,sd*16)<0?DK:LT);
   seg(P(hx*.5,sd*18,25),P(hx,sd*17,hh),8.2,D(0,sd*16)<0?DK:LT);
   circ(P(hx,sd*17,hh-2),6.2,D(0,sd*16)<0?DK:LT);
   ctx.strokeStyle=C2;ctx.lineWidth=1.7;const fp=P(hx,sd*17,hh-2);
   ctx.beginPath();ctx.moveTo(fp[0]-3,fp[1]-2);ctx.lineTo(fp[0]+1,fp[1]+1);
   ctx.lineTo(fp[0]+4,fp[1]-3);ctx.stroke()});
  part(0,()=>{const hw=14.5*(.55+.45*Math.abs(sf))*gs;
   const tl=P(0,0,39),bl=P(0,0,12);
   ctx.fillStyle=C1;ctx.beginPath();
   ctx.moveTo(tl[0]-hw,tl[1]);ctx.lineTo(tl[0]+hw,tl[1]);
   ctx.lineTo(bl[0]+hw*.8,bl[1]);ctx.lineTo(bl[0]-hw*.8,bl[1]);ctx.closePath();ctx.fill();
   ctx.fillStyle=LT;ctx.beginPath();
   ctx.moveTo(tl[0]-hw,tl[1]);ctx.lineTo(tl[0]+hw,tl[1]);
   ctx.lineTo(tl[0]+hw*.9,tl[1]+5.5);ctx.lineTo(tl[0]-hw*.9,tl[1]+5.5);ctx.closePath();ctx.fill();
   if(sf>-.1){const cp=P(4,0,27);
    tri([cp[0]-4.6,cp[1]],[cp[0],cp[1]-8.5],[cp[0]+4.6,cp[1]],C2);
    tri([cp[0]-4.6,cp[1]],[cp[0],cp[1]+7],[cp[0]+4.6,cp[1]],shadeC(C2,-.25))}
   if(F.spike)spikes(-6,4,39,F.spike)});
  part(D(2,0)+.5,()=>{horns(1,4.4,47,1.05);
   ell(P(1,0,44),7.6*gs,6.4*gs,C1);ell(P(5.6,0,41.8),4.2,3,C3);
   eyes(5,3.6,45.8,1.6)});break}
 case 'fisk':{
  part(D(-14,0)-2,()=>{const sw=Math.sin(ph*.8)*(walk?4:2);
   tri(P(-12,sw*.3,15),P(-24,sw,23),P(-21,sw,8),C2);
   tri(P(-12,sw*.3,13),P(-22,sw,4),P(-12,sw*.3,9),DK)});
  for(const sd of[-1,1])part(D(2,sd*9),()=>{
   const flap=Math.sin(ph+(sd>0?Math.PI:0))*(walk?3:1.4);
   tri(P(4,sd*7,13),P(-3,sd*16,8+flap),P(-5,sd*7,16),C2);
   const s=walk?Math.sin(ph+(sd>0?0:Math.PI))*3:0;
   seg(P(5,sd*6,8),P(5+s,sd*7,1),3.4,D(2,sd*9)<0?DK:C1);
   ell(P(7+s,sd*7,1),3.4,1.7,D(2,sd*9)<0?DK:C1)});
  part(0,()=>{seg(P(-11,0,14),P(10,0,15),15*gs,C1);seg(P(-7,0,10),P(8,0,11),8,C3);
   bodySpots(-1,17);if(F.spike)spikes(-8,5,21,F.spike+1);crest(6,22,.9)});
  const hl=14+atk*3;
  part(D(hl,0)+.5,()=>{horns(hl,3.4,23,.85);ears(hl,4,21,.85);
   ell(P(hl,0,17),7.4*gs,6.2*gs,C1);ell(P(hl+6,0,15.4),4.6,3.4,C3);
   if(sf>-.1)ell(P(hl+8.6,0,14.6),2.6,atk?2.6:1.5,'#7a1a22');
   eyes(hl+3.6,3.8,19.6,1.7)});break}
 }
 parts.sort((a,b)=>a[0]-b[0]);for(const[,fn]of parts)fn();
 if(astr&&!fl){ctx.fillStyle='#ffe9a0';for(let i=0;i<6;i++){
  const a=tm*2.4+i*1.047,sx=Math.cos(a)*(sp.r+7),sy=-16+Math.sin(a*1.7+i)*13;
  ctx.beginPath();ctx.arc(sx,sy,1.5+Math.sin(tm*6+i*2)*.7,0,7);ctx.fill()}
  ctx.font='800 13px sans-serif';ctx.textAlign='center';ctx.fillText('✦',0,-sp.r*2-8)}
 ctx.restore()}
VM.drawVM=drawVM;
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
 m.astral=(opts&&opts.astral)||VM.forceAstral?1:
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
 mobs.push(m);
 const v=ensure();
 if(v&&vr&&vr.mythic){if(!v.mythSeen.includes(vr.id)){v.mythSeen.push(vr.id);dirty=1}}
 else if(v&&!v.seen.includes(sp.id)){v.seen.push(sp.id);dirty=1}
 return m}
VM.spawnWild=spawnWild;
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
 const strong=VM.useStrong&&v.sig2>0;
 if(strong)v.sig2--;else if(v.balls>0)v.balls--;
 else{msg('Inga Valvsigill kvar — köp fler i Valvmonster-panelen (🔮)');return}
 if(P.mounted)P.mounted=false;
 dirty=1;
 VM.catch={m,t:1.6,hp:P.hp,x:P.x,y:P.y};
 P.face=Math.atan2(m.y-P.y,m.x-P.x);
 try{snd('cast')}catch(e){}
 pop(m.x,m.y-70,strong?'✦🔮':'🔮','#c8a8ff')}
function finishCatch(){
 const c=VM.catch;VM.catch=null;if(!c)return;
 const m=c.m,sp=spOf(m.vmon),v=ensure();
 if(m.dead||!v)return;
 if(Math.random()<catchChance(m)){
  m.dead=1;m.rewarded=1;m.xp=0;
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
  if(FIGHT&&!VM.own)VM.own=null;
 }else{
  pop(m.x,m.y-84,'Slet sig loss!','#ff8a6a');
  try{snd('hurt')}catch(e){}
  if(Math.random()<.25){fxAdd({k:'puff',x:m.x,y:m.y,c:sp.c1,t:.6,m:.6});
   m.dead=1;m.rewarded=1;msg(dispName(sp.id)+' flydde!')}
  else{m.aggro=1;msg(dispNameMob(m)+' slet sig loss'+(VM.own?' och anfaller ditt valvmonster!':'!'))}
  dirty=1}}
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
  for(const m of wildMons()){m.dead=1;m.rewarded=1}
  VM.catch=null;
  if(VM.duel)duelEnd(null,'Du lämnade duellområdet — matchen avbröts utan poäng.')}
 /* spawn vilda i vildzoner */
 VM.spawnT-=dt;
 if(VM.spawnT<=0){const vevHere=VM.event&&VM.event.z===Z.z;
  VM.spawnT=vevHere?3.5:5;
  const cap=vevHere&&VM.event.k==='blod'?3:2;
  if(ZLV[Z.z]&&P.dead<=0&&wildMons().length<cap&&Math.random()<.8)spawnWild();
  /* Fas 3: mytiska spawnar aldrig slumpmässigt (Ur-Mörk/Noxarion
     borttagen ur slumpspawnen) — endast uppdrag i Fas 5. */}
 /* städa långt borta/gamla neutrala */
 for(const m of wildMons()){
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
const _drawV=draw;
draw=function(now){_drawV(now);
 try{if(!hero||!Z)return;const tm=now/1000;
  g.setTransform(DPR*ZOOM,0,0,DPR*ZOOM,0,0);g.translate(-camX,-camY);
  /* andras valvmonster följer sin ägare */
  for(const q of peers.values()){
   if(q.z!==Z.z||!q.lk||!q.lk.vmon)continue;
   const id=q.lk.vmon[0]|0;if(id<1||id>151)continue;
   const tx=q.x-Math.cos(q.f||0)*46,ty=q.y+20;
   if(q._vmx==null||Math.hypot(tx-q._vmx,ty-q._vmy)>720){q._vmx=tx;q._vmy=ty}
   const k=Math.min(1,.09);q._vmx+=(tx-q._vmx)*k;q._vmy+=(ty-q._vmy)*k;
   const mv=Math.hypot(tx-q._vmx,ty-q._vmy)>4;
   drawVM(g,spOf(id),q._vmx,q._vmy,q.f||0,1,tm,{walk:mv,ph:id,astral:q.lk.vmon[2]})}
  const mon=activeMon(),o=VM.own;
  if(mon&&o&&mon.hp>0){const sp=spOf(mon.id),st=statsMon(mon);
   if(regOfMon(mon)){g.strokeStyle=mon.astral?'#ffe9a0':sp.c2;g.globalAlpha=.55+.3*Math.sin(tm*4);g.lineWidth=2.4;
    g.beginPath();g.ellipse(o.x,o.y+2,sp.r+9,(sp.r+9)*.42,0,0,7);g.stroke();g.globalAlpha=1}
   drawVM(g,sp,o.x,o.y,o.face,1,tm,{walk:o.walk,hit:o.hit>0,lunge:o.lunge,ph:mon.id,astral:mon.astral});
   /* namn + hp-platta */
   const w=54,top=o.y-sp.r*2.1-16;
   g.fillStyle='#000c';g.fillRect(o.x-w/2-1,top-1,w+2,7);
   g.fillStyle='#7ad46a';g.fillRect(o.x-w/2,top,w*Math.max(0,mon.hp/st.mhp),5);
   g.font='700 11px "Alegreya Sans",sans-serif';g.textAlign='center';
   g.lineWidth=3;g.strokeStyle='#000';
   const s=(mon.astral?'✦ ':'')+dispNameMon(mon)+' '+mon.lv;g.strokeText(s,o.x,top-5);
   g.fillStyle='#d8f4c8';g.fillText(s,o.x,top-5)}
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
