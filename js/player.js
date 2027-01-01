/* Mörkervalv · player.js — spelaren: hero, P, newHero, utseende/look, sparformat
   Utbruten ur js/2-regler.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/2-regler.js; flytta inte script-taggen. */
/* =================== hero =================== */
const KEY='morkervalv-hjalte';
let hero=null,S=null;
const P={buffs:{},db:{},acd:[0,0,0,0,0],rcd:0,em:null,cp:null,duel:null,party:null,dm:null,hot:null,lastAct:0,stealth:false,mounted:false,form:0,wg:0,px:0,py:0,dustT:0,x:0,y:0,r:14,hp:1,mp:1,cd:0,scd:0,face:0,swing:0,spin:0,walk:0,dead:0,hurt:0,lock:0,swc:0,say:'',bub:-1e9,immCd:0,bE:0,bF:0,pvpDeath:0,town:null,boat:null};
function newHero(name,cls,race){return{v:5,id:nid(),race:RC[race]?race:'bask',name,cls,lvl:1,xp:0,gold:0,pots:3,eq:{vapen:null,hjalm:null,axlar:null,rustning:null,handskar:null,stovlar:null,mantel:null,ring:null},bag:[],kills:0,honor:0,pvpk:0,mat:{},
 prof:{gruv:1,ort:1,smide:1,alkemi:1,fiske:1,matlag:1,flan:1,juvel:1,fortr:1},elix:{frost:0,eld:0},raids:0,t:0,app:defAp(race),unl:[],pets:[],pet:'',mounts:[],mount:'',aura:'',title:'',
 st:{str:0,agi:0,int:0,sta:0},sp:0,tal:{spec:'',p:{}},par:0,pxp:0,talB:0,cnt:{},rep:{vakt:0,aska:0,jagare:0,djup:0},wps:['stad'],ch:[],qa:{},qd:[],story:0,sb:0,cinSeen:{},dq:null,wq:null,dqf:-1,glog:'',dqHide:'',key:2,ar:1500,arS:monthKey(),bank:[],guild:null,fr:[],food:null,beast:-1,coll:[],tm:{},gift:'',wing:0,tut:0,ach:[],vmon:{dex:[],seen:[],team:[],box:[],act:0,balls:10}}}
function fixItem(it){if(!it||typeof it!=='object'||!SL[it.s])return null;const b=String(it.b||'');const o={id:String(it.id||nid()).slice(0,40),s:it.s,b:SL[it.s].includes(b)?b:SL[it.s][0],r:Math.max(0,Math.min(5,num(it.r)|0)),lv:Math.max(1,Math.min(99,num(it.lv,1)|0)),n:clean(it.n||it.b||'Föremål').slice(0,40)};
 for(const k of ['dmg','def','hp','mp','res'])o[k]=Math.max(0,Math.min(5000,num(it[k])|0));for(const k of ['crit','block','hit','dodge'])o[k]=Math.max(0,Math.min(50,num(it[k])|0));o.v=Math.max(1,Math.min(1e6,num(it.v,1)|0));if(it.pvp)o.pvp=1;if(it.imm)o.imm=1;if(SETS[it.set])o.set=it.set;if(FXN[it.fx])o.fx=it.fx;if(it.lk)o.lk=1;if(it.s==='pet'){if(!PETS[it.pk])return null;o.pk=it.pk}
 const up=Math.max(0,Math.min(10,num(it.up)|0));if(up)o.up=up;const lp=Math.max(0,Math.min(3,num(it.lp)|0));if(lp&&o.r>=4)o.lp=lp;if(Array.isArray(it.so))o.so=it.so.slice(0,2).map(x=>GEMS[x]?x:'');if(['eld','liv','frost','skydd'].includes(it.en))o.en=it.en;if(RUNES[it.ru])o.ru=it.ru;return o}
const fixList=(a,n)=>(Array.isArray(a)?a:[]).map(fixItem).filter(Boolean).slice(0,n);
function fixHero(h){if(!h||typeof h!=='object'||!CL[h.cls])return null;const n=newHero(clean(h.name||'Hjälte').slice(0,16)||'Hjälte',h.cls,h.race);n.id=clean(h.id).slice(0,40)||'gammal';
 /* blå Rare flyttade indexen +1 (Epic 2→3, Legendary 3→4, Mythic 4→5) — migrera saves med v<5 en gång */
 if(!h.v||h.v<5){const br=o=>{if(o&&typeof o.r==='number'&&o.r>=2&&o.r<=4)o.r++};for(const k of [...SLOTS,'skold'])br(h.eq&&h.eq[k]);for(const a of [h.bag,h.bank])if(Array.isArray(a))for(const it of a)br(it);
  const bk=s=>{if(typeof s!=='string')return s;const q=s.split('|'),r=+q[q.length-1];if(q.length>=2&&r>=2&&r<=4){q[q.length-1]=String(r+1);return q.join('|')}return s};
  if(Array.isArray(h.coll))h.coll=h.coll.map(bk);if(h.tm&&typeof h.tm==='object')for(const k in h.tm)h.tm[k]=bk(h.tm[k])}
 for(const k of [...SLOTS,'dolk2']){const it=fixItem(h.eq&&h.eq[k]);if(it&&it.s===k)n.eq[k]=it}
 n.lvl=Math.max(1,Math.min(60,num(h.lvl,1)|0));n.xp=Math.max(0,num(h.xp));n.gold=Math.max(0,num(h.gold)|0);n.pots=Math.max(0,num(h.pots)|0);
 // Valvorber och platsnivåer finns i sparfilen sedan v223.
 n.vo=Math.max(0,Math.min(2147483647,Math.floor(num(h.vo))));
 n.vu={};
 for(const k of [...SLOTS,'skold']){
  const level=Math.max(0,Math.min(50,Math.floor(num(h.vu&&h.vu[k]))));
  if(level>0)n.vu[k]=level;
 }
 n.bag=fixList(h.bag,BAG);n.bank=fixList(h.bank,48);n.kills=num(h.kills)|0;n.honor=Math.max(0,num(h.honor)|0);n.pvpk=num(h.pvpk)|0;n.raids=num(h.raids)|0;n.t=num(h.t);
 for(const k in MATN)n.mat[k]=Math.max(0,num(h.mat&&h.mat[k])|0);for(const k in n.prof)n.prof[k]=Math.max(1,Math.min(100,num(h.prof&&h.prof[k],1)));for(const k of [...Object.keys(n.elix),...FOODK])n.elix[k]=Math.max(0,num(h.elix&&h.elix[k])|0);
 if(Array.isArray(h.app))n.app=fixAp(h.app);n.unl=(Array.isArray(h.unl)?h.unl:[]).map(String).filter(x=>x.length<24).slice(0,120);n.pets=(Array.isArray(h.pets)?h.pets:[]).filter(k=>PETS[k]);n.pet=n.pets.includes(h.pet)?h.pet:'';
 n.mounts=(Array.isArray(h.mounts)?h.mounts:[]).filter(k=>MOUNTS[k]);n.mount=n.mounts.includes(h.mount)?h.mount:'';n.aura=AU[h.aura]&&n.unl.includes('au:'+h.aura)?h.aura:'';n.title=TI[h.title]&&n.unl.includes('ti:'+h.title)?h.title:'';
 const s=h.st||{};for(const k in n.st)n.st[k]=Math.max(0,num(s[k])|0);const spent=n.st.str+n.st.agi+n.st.int+n.st.sta;n.sp=Math.max(0,(n.lvl-1)*5-spent);
 if(h.tal&&typeof h.tal==='object'){const sp=SPEC[n.cls].find(x=>x.k===h.tal.spec);if(sp){n.tal.spec=sp.k;for(let i=0;i<4;i++){const v=num(h.tal.p&&h.tal.p[sp.k+':'+i])|0;if(v>0)n.tal.p[sp.k+':'+i]=Math.min(3,v)}}}
 /* Paragon borttagen (Robin 2026-12-13): intjänade talangpoäng från paragon behålls i talB, par/pxp nollas */n.talB=Math.max(0,Math.min(10,num(h.talB)|0),Math.floor(Math.min(100,Math.max(0,num(h.par)|0))/10));n.par=0;n.pxp=0;const c=h.cnt||{};for(const k in c)if(typeof c[k]==='number'&&k.length<12)n.cnt[k]=Math.max(0,c[k]|0);
 for(const k in n.rep)n.rep[k]=Math.max(0,Math.min(99999,num(h.rep&&h.rep[k])|0));
 n.wps=[...new Set(['stad',...(Array.isArray(h.wps)?h.wps:[]).map(String).filter(x=>x.length<20)])];n.ch=(Array.isArray(h.ch)?h.ch:[]).map(String).slice(0,200);
 const qa=h.qa||{};for(const k in qa)if(Q.find(q=>q.id===k))n.qa[k]=Math.max(0,num(qa[k])|0);n.qd=(Array.isArray(h.qd)?h.qd:[]).filter(k=>Q.find(q=>q.id===k));
 n.story=Math.max(0,Math.min(STORY.length-1,num(h.story)|0));n.sb=num(h.sb)|0;
 if(h.lintro)n.lintro=1;
 if(h.lq&&typeof h.lq==='object')n.lq={s:Math.max(0,Math.min(99,num(h.lq.s)|0)),n:Math.max(0,num(h.lq.n)|0),a:h.lq.a?1:0,v:Math.max(0,num(h.lq.v)|0)};
 /* v209: visade berättelse-cinematics (ch<i> / dg:<nyckel>) — överlever omladdning via fixHero */
 if(h.cinSeen&&typeof h.cinSeen==='object'){n.cinSeen={};for(const k in h.cinSeen){if(h.cinSeen[k]&&(/^ch\d+$/.test(k)||/^dg:[a-z0-9]+$/.test(k)))n.cinSeen[k]=1;if(Object.keys(n.cinSeen).length>=40)break}}
 if(h.dq&&typeof h.dq==='object')n.dq={d:String(h.dq.d||''),ix:(Array.isArray(h.dq.ix)?h.dq.ix:[]).map(x=>num(x)|0).slice(0,3),b:Object.assign({},h.dq.b||{}),done:(Array.isArray(h.dq.done)?h.dq.done:[]).map(x=>num(x)|0)};
 /* v197: följt dagligt mål (-1 = inget), senaste sedda guildloggsraden, dag då dagspanelen dolts */
 n.dqf=(num(h.dqf,-1)|0)>=0&&(num(h.dqf,-1)|0)<DAILY.length?num(h.dqf,-1)|0:-1;
 n.glog=typeof h.glog==='string'?clean(h.glog).slice(0,90):'';
 n.dqHide=typeof h.dqHide==='string'?h.dqHide.slice(0,10):'';
 if(h.wq&&typeof h.wq==='object')n.wq={d:String(h.wq.d||''),ix:(Array.isArray(h.wq.ix)?h.wq.ix:[]).map(x=>num(x)|0).slice(0,2),b:Object.assign({},h.wq.b||{}),done:(Array.isArray(h.wq.done)?h.wq.done:[]).map(x=>num(x)|0)};
 n.key=Math.max(2,Math.min(30,num(h.key,2)|0));n.ar=Math.max(0,Math.min(4000,num(h.ar,1500)|0));
 if(h.ar1&&typeof h.ar1==='object')n.ar1={w:Math.max(0,num(h.ar1.w)|0),l:Math.max(0,num(h.ar1.l)|0),r:Math.max(0,Math.min(5000,num(h.ar1.r)|0))||1000,pve:Math.max(0,num(h.ar1.pve)|0)};n.arS=String(h.arS||monthKey());if(n.arS!==monthKey()){n.ar=1500;n.arS=monthKey()}
 if(h.guild&&typeof h.guild==='object'&&h.guild.id)n.guild={id:clean(h.guild.id).slice(0,40),n:clean(h.guild.n).slice(0,20)};
 n.fr=(Array.isArray(h.fr)?h.fr:[]).filter(f=>f&&f.u).map(f=>({u:String(f.u).slice(0,80),n:clean(f.n).slice(0,16)})).slice(0,50);
 if(h.food&&h.food.k)n.food={k:String(h.food.k),until:num(h.food.until)};n.beast=num(h.beast,-1)|0;
 n.coll=(Array.isArray(h.coll)?h.coll:[]).map(String).filter(x=>x.length<30).slice(0,400);const tm=h.tm||{};for(const k of [...SLOTS,'skold'])if(typeof tm[k]==='string'&&n.coll.includes(k+'|'+tm[k]))n.tm[k]=tm[k];
 n.gift=String(h.gift||'');if(h.loc&&typeof h.loc==='object'&&(okZ(h.loc.z)||h.loc.z==='lindbyn'||/^lindhus:/.test(String(h.loc.z))))n.loc={z:String(h.loc.z),x:num(h.loc.x),y:num(h.loc.y)};n.wing=Math.max(0,Math.min(30,num(h.wing)|0));n.wingHide=!!h.wingHide;n.wingV=Math.max(0,Math.min(30,num(h.wingV)|0));n.jr=Math.max(0,Math.min(99,num(h.jr)|0));n.salT=Math.max(0,num(h.salT));n.x10=fixX10(h.x10);{const _ptu=Object.values(n.x10.pt).reduce((a,b)=>a+b,0);if(_ptu>n.lvl)for(const k in n.x10.pt)n.x10.pt[k]=0}/* Mästarträd: poäng över nivåtaket återställs för omfördelning */n.x11=fixX11(h.x11);n.tut=h.tut==null?99:Math.max(0,Math.min(99,num(h.tut)|0));if(h.bp&&typeof h.bp==='object')n.bp={s:String(h.bp.s||''),xp:Math.max(0,Math.min(3000,num(h.bp.xp)|0)),cl:(Array.isArray(h.bp.cl)?h.bp.cl:[]).map(String).slice(0,60),pr:h.bp.pr?1:0};if(h.lg&&typeof h.lg==='object')n.lg={d:num(h.lg.d)|0,st:Math.max(0,num(h.lg.st)|0),c:num(h.lg.c)|0};n.riftLv=Math.max(1,Math.min(200,num(h.riftLv,1)|0));n.riftBest=Math.max(0,Math.min(200,num(h.riftBest)|0));n.mtl=Math.max(0,Math.min(10,num(h.mtl)|0));n.wsk=(Array.isArray(h.wsk)?h.wsk:[]).filter(k=>WSK[k]);n.ws=WSK[h.ws]?h.ws:'demon';n.home=(Array.isArray(h.home)?h.home:[]).filter(k=>HOMEF[k]);if(h.pvw&&typeof h.pvw==='object')n.pvw={w:String(h.pvw.w||''),k:Math.max(0,num(h.pvw.k)|0)};n.ach=(Array.isArray(h.ach)?h.ach:[]).map(String).filter(x=>ACH.find(a=>a[0]===x));
 if(h.pv&&typeof h.pv==='object'){const pv=h.pv,best={},cleared={},ghost={};
  if(pv.best&&typeof pv.best==='object')for(const k in pv.best)if(/^[a-z]{2,12}$/.test(k))best[k]=Math.max(0,Math.min(3600,num(pv.best[k])));
  if(pv.cleared&&typeof pv.cleared==='object')for(const k in pv.cleared)if(/^[a-z]{2,12}$/.test(k)&&pv.cleared[k])cleared[k]=1;
  if(pv.ghost&&typeof pv.ghost==='object')for(const k in pv.ghost)if(/^[a-z]{2,12}$/.test(k)&&Array.isArray(pv.ghost[k]))
   ghost[k]=pv.ghost[k].slice(0,900).map(q=>Array.isArray(q)?[num(q[0])|0,num(q[1])|0]:[0,0]);
  /* Valvets prövning v596: 10 historiebanor, unlocked = högsta upplåsta (0-9) */
  n.pv={best,cleared,ghost,unlocked:Math.max(0,Math.min(9,num(pv.unlocked)|0)),
   runs:Math.max(0,num(pv.runs)|0),deaths:Math.max(0,num(pv.deaths)|0),first:Math.max(0,num(pv.first)),
   chests:(Array.isArray(pv.chests)?pv.chests:[]).map(String).filter(x=>/^[a-z0-9]{2,16}$/.test(x)).slice(0,40),
   rd:String(pv.rd||'').slice(0,10)}}
 /* v701: valvmonster (151 arter) — dex/sedda/lag/valv/aktiv/klot överlever omladdning */
 {const v=h.vmon&&typeof h.vmon==='object'?h.vmon:{};
  const fm=m=>m&&typeof m==='object'&&m.id>=1&&m.id<=151?{id:m.id|0,lv:Math.max(1,Math.min(60,num(m.lv,1)|0)),xp:Math.max(0,num(m.xp)),hp:Math.max(0,num(m.hp)),bond:Math.max(0,Math.min(999,num(m.bond)|0)),...(m.astral?{astral:1}:{}),...([45,118,150,151].includes(num(m.reg)|0)?{reg:num(m.reg)|0}:{})}:null; /* Fas 3 astral, Fas 5 vänskap+mytisk reg */
  n.vmon={dex:[...new Set((Array.isArray(v.dex)?v.dex:[]).map(x=>num(x)|0).filter(x=>x>=1&&x<=151))],
   seen:[...new Set((Array.isArray(v.seen)?v.seen:[]).map(x=>num(x)|0).filter(x=>x>=1&&x<=151))],
   team:(Array.isArray(v.team)?v.team:[]).map(fm).filter(Boolean).slice(0,6),
   box:(Array.isArray(v.box)?v.box:[]).map(fm).filter(Boolean).slice(0,90),
   act:0,balls:Math.max(0,Math.min(999,v.balls==null?10:num(v.balls)|0)),sig2:Math.max(0,Math.min(999,num(v.sig2)|0))};
  n.vmon.act=Math.max(0,Math.min(Math.max(0,n.vmon.team.length-1),num(v.act)|0));
  /* v706 VALV LEGACY Fas 1: registerflagga + legacy-snapshot (rollback) */
  n.vmon.reg=v.reg?1:0;
  n.vmon.astral=[...new Set((Array.isArray(v.astral)?v.astral:[]).map(x=>num(x)|0).filter(x=>x>=1&&x<=151))];
  const lg=v.legacy&&typeof v.legacy==='object'?v.legacy:null;
  const ids=a=>[...new Set((Array.isArray(a)?a:[]).map(x=>num(x)|0).filter(x=>x>=1&&x<=151))].slice(0,151);
  n.vmon.legacy=lg?{dex:ids(lg.dex),seen:ids(lg.seen),team:ids(lg.team),box:ids(lg.box)}:null;
  /* Fas 5 endgame: elementstenar/prestationer/titel/mytiska prövningar */
  n.vmon.stones=Math.max(0,Math.min(999,num(v.stones)|0));
  n.vmon.mile=[...new Set((Array.isArray(v.mile)?v.mile:[]).map(x=>num(x)|0).filter(x=>[25,50,75,100,125,151].includes(x)))];
  n.vmon.title=typeof v.title==='string'?v.title.slice(0,48):'';
  n.vmon.mythDex=[...new Set((Array.isArray(v.mythDex)?v.mythDex:[]).map(x=>num(x)|0).filter(x=>[45,118,150,151].includes(x)))];
  n.vmon.mythSeen=[...new Set((Array.isArray(v.mythSeen)?v.mythSeen:[]).map(x=>num(x)|0).filter(x=>[45,118,150,151].includes(x)))];
  {const my=v.myth&&typeof v.myth==='object'?v.myth:{};n.vmon.myth={};
   for(const k of[45,118,150,151]){const o=my[k];
    if(o&&typeof o==='object')n.vmon.myth[k]={g:o.g?1:0,done:o.done?1:0}}}
  /* Fas 4: duell/hybrid-rank (lokal, ej serververifierad) överlever omladdning */
  {const rk=v.rank&&typeof v.rank==='object'?v.rank:{};
   const one=o=>({pts:Math.max(0,Math.min(99999,num(o&&o.pts)|0)),
    w:Math.max(0,num(o&&o.w)|0),l:Math.max(0,num(o&&o.l)|0)});
   n.vmon.rank={d:one(rk.d),h:one(rk.h),
    season:typeof rk.season==='string'?rk.season.slice(0,7):'',
    best:typeof rk.best==='string'?rk.best.slice(0,24):''}}}
 if(!n.ach.length&&n.unl.length===0){}
 return n}
function itemStat(it,k){let v=(it[k]||0)*(1+.08*(it.up||0))*(1+.12*(it.lp||0));if(it.so)for(const gk of it.so)if(GEMS[gk]&&GEMS[gk].k===k)v+=GEMS[gk].v;if(k==='def'&&it.en==='skydd')v*=1.1;return Math.round(v)}
function setCount(){const c={};for(const k of SLOTS){const it=hero.eq[k];if(it&&it.set&&(it.set==='l'||SETSLOTS.includes(k)))c[it.set]=(c[it.set]||0)+1}return c}
function activeSet(){const c=setCount();for(const k in c)if(c[k]>=4)return k;return ''}
function specOf(){return (SPEC[hero.cls]||[]).find(s=>s.k===hero.tal.spec)||null}
function talR(i){const sp=hero.tal.spec;return sp?hero.tal.p[sp+':'+i]||0:0}
const talPts=()=>Math.max(0,Math.floor((hero.lvl-5)/5))+(hero.talB|0);/* talB = behållna talangpoäng från gamla paragon */
const talUsed=()=>Object.values(hero.tal.p).reduce((a,b)=>a+b,0);
/* arena-botens spegelbygge: samma antal utlagda talentpoäng som spelaren, samma
   fördelning över raderna (max 3/rad), och en spec i botens klass med samma roll
   som spelarens spec (annars klassens första spec). Botens förmågor väljs därefter. */
function arBotBuild(cls){const sp=specOf(),role=sp?sp.r:'',list=SPEC[cls]||[];
 const spec=(role&&list.find(s=>s.r===role))||list[0]||null,p={};let used=0;
 if(spec)for(let i=0;i<4;i++){const v=Math.min(3,talR(i));if(v>0){p[spec.k+':'+i]=v;used+=v}}
 return{spec:spec?spec.k:'',role:spec?spec.r:'',p,used,avail:talPts()}}
function arBotTalR(m,i){return m&&m.tal&&m.tal.p?(m.tal.p[m.tal.spec+':'+i]||0):0}
function buffV(k){const b=P.buffs[k];return b&&b.until>performance.now()?b.v:0}
let fortMine=false;
/* Dubbla dolkar (Robin 2026-12-14): rogue med Dolk i bada handerna.
   Andra dolkens stats raknas till 25 % och primary attack far en extra
   offhand-traff pa 40 % skada med 40 % langre cooldown (3-strid) —
   totalt ungefar +10 % DPS mot enkel dolk, som skoldens forsvar varde. */
const dualOK=()=>!!hero&&hero.cls==='rogue'&&hero.eq.vapen&&hero.eq.vapen.b==='Dolk'&&hero.eq.dolk2&&hero.eq.dolk2.b==='Dolk';
function st(){const c=CL[hero.cls],l=hero.lvl;let d=0,df=0,hp=0,mp=0,res=0,cr=0,bl=0,ht=0,dg=0;
 for(const k of [...SLOTS,'skold','dolk2']){const it=hero.eq[k];if(k==='skold'&&!(typeof shieldOK==='function'&&shieldOK()))continue;if(k==='dolk2'&&!dualOK())continue;if(it){const f=k==='dolk2'?.25:1;d+=itemStat(it,'dmg')*f;df+=itemStat(it,'def')*f;hp+=itemStat(it,'hp')*f;mp+=itemStat(it,'mp')*f;res+=itemStat(it,'res')*f;cr+=itemStat(it,'crit')*f;bl+=itemStat(it,'block')*f;ht+=itemStat(it,'hit')*f;dg+=itemStat(it,'dodge')*f}}
 const now=performance.now(),sp=specOf(),role=sp?sp.r:'',cl=hero.cls,s=Object.assign({},hero.st),melee=c.st==='m',par=1;if(cl==='krigare')s.str+=5;if(cl==='rogue')s.agi+=10;if(cl==='magiker')s.int+=10;if(cl==='warlock')s.int+=5;
 let dm=(c.dmg+(l-1)*2.2+d+(melee?s.str:s.int)*.35)*(P.bE>now?1.25:1)*(1+.03*talR(0))*(role==='dmg'?1.1:1)*par;
 let de=(df*(P.bF>now?1.25:1))*(1+(role==='tank'?.06*talR(3):0))*(role==='tank'?1.15:1);
 let mhp=(c.hp+(l-1)*12+hp+s.sta*5)*(1+.04*talR(1))*(role==='tank'?1.2:1)*par;
 const mmp=(c.mp+(l-1)*5+mp+s.int*3);
 const o={dmg:dm,def:Math.round(de),res,mhp:Math.round(mhp),mmp:Math.round(mmp),crit:Math.min(.7,.05+s.agi*.0005+.02*talR(2)+cr/100),dodge:Math.min(.35,.03+s.agi*.0004+(role==='tank'?.02*talR(3):0)+dg/100),
  block:(hero.cls==='krigare'||hero.cls==='paladin')?Math.min(.4,.08+de*.0001+bl/100):0,hit:Math.min(.2,ht/100),abm:1+(role==='dmg'?.08*talR(3):0),healm:1+(role==='heal'?.3+.12*talR(3):0),cdm:1-(role==='speed'?.06*talR(3):0),spd:1+(role==='speed'?.03*talR(3):0),haste:role==='speed'?1.1:1,xpm:1,regen:0};
{const wt=hero.wing|0;if(wt){const f=1+.02*wt;o.dmg*=f;o.mhp=Math.round(o.mhp*f);o.mmp=Math.round(o.mmp*f);o.def=Math.round(o.def*f);o.res=Math.round(o.res*f)}}
 if(typeof P!=='undefined'&&P.buffs&&buffV('ultpriest')){o.def=Math.round(o.def*1.25);o.crit=Math.min(.72,o.crit+.02);o.hit=Math.min(.21,o.hit+.01)} /* Välsignelsens ring (ultimates.js) */
 if(cl==='krigare'){o.mhp=Math.round(o.mhp*1.1);o.block=Math.min(.45,o.block+.04)}if(cl==='paladin'){o.healm+=.1;o.def=Math.round(o.def*1.1)}if(cl==='rogue'){o.crit=Math.min(.65,o.crit+.05);o.spd*=1.1}if(cl==='dh'){o.dodge=Math.min(.4,o.dodge+.05);o.haste*=1.1}if(cl==='jagare')o.spd*=1.2;if(cl==='druid')o.healm+=.1;
 if(P.form===1){o.def=Math.round(o.def*1.5+5);o.mhp=Math.round(o.mhp*1.2)}if(P.form===2)o.dmg*=1.1;
 const f=hero.food&&hero.food.until>Date.now()?hero.food.k:'';if(f==='liv')o.mhp=Math.round(o.mhp*1.1);if(f==='skada')o.dmg*=1.08;if(f==='regen')o.regen=2;
 o.pw={};for(const k of SLOTS){const it=hero.eq[k];if(it&&it.pw)o.pw[it.pw]=(o.pw[it.pw]||0)+1}if(hero.guild&&gData&&gData.up&&gData.up.ban)o.dmg*=1.03;if(Z&&Z.z==='helv'&&fortMine)o.dmg*=1.05;v10St(o);v11St(o);
 return o}
function recalc(){S=st();P.hp=Math.min(P.hp,S.mhp);P.mp=Math.min(P.mp,S.mmp)}
const need=l=>Math.floor(40*l**1.6);
const parNeed=()=>2*need(60);
/* 20 hjälmdesigner (Robin 2026-12-23): samma design på ikonen (itemikoner.js)
   och buren på figuren i 18 vinklar (cbHat2 i 10-v11.js). Designen härleds
   deterministiskt ur föremålets namn+bas+rarity — samma hjälm ser likadan ut
   hos alla, olika namn ger olika design. lk.hv bär den över nätverket. */
const HELM_DESIGNS=['Klassisk','Horn','Vingar','Krona','Plym','Visir','Spik','Halvmåne','Sol','Drakfjäll','Ben','Kristall','Fjäder','Kedja','Runor','Öga','Flamma','Is','Orm','Stjärna'];
const HELM_FIXED={'Benkronan':10,'Vaktens visir':5,'Askans huva':16,'Morgrims krona':3,'Frostens huva':17,'Ärkedemonens horn':1,'Frostdrottningens krona':17,'Isdrottningens tiara':11,'Benväktarens hjälm':10,'Tomteluva':12,'Pumphuvudet':15};
function helmDesignOf(n,b,r){if(n&&HELM_FIXED[n]!=null)return HELM_FIXED[n];
 const str=(n||'')+'|'+(b||'')+'|'+(r|0);let h=2166136261;
 for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}
 return (h>>>0)%20}
/* 20 designer även för axlar/sköld/rustning/vapen/handskar/stövlar
   (Robin 2026-12-23): samma 20 teman som hjälmen, ornamentet formas
   per plats. Samma design på ikonen (itemikoner.js) och buren i 18
   vinklar (10-v11/5-grafik). lk.xv=axlar, lk.av=rustning, lk.sv=sköld
   (+lk.shr), lk.wv=vapen, lk.hdv=handskar, lk.bv=stövlar, lk.d2v=dolk2. */
const DESIGN_FIXED={
 axlar:{'Domedagens axlar':10,'Titanens bördor':9,'Väktarens axlar':5,'Väktarens axelskydd':5,'Helvetets axlar':16},
 rustning:{'Askmanteln':16,'Järnvargens skal':9,'Likvaktarens kåpa':10,'Djupets bröstplåt':17,'Kristallbrynjan':11,'Skuggornas brynja':15},
 skold:{'Bastionen':5,'Ekovalvet':12,'Gryningsmuren':8,'Frostväktarens sköld':17,'Nidhöggs fjällsköld':9},
 vapen:{'Gravsång':10,'Själaklyvaren':15,'Nattens tand':7,'Tidvattnets klinga':11,'Frostväktarens hammare':17,'Snöstormens båge':17},
 dolk2:{'Nattens tvilling':7,'Skuggans andra tand':7,'Tystnadens eko':15},
 handskar:{'Själsgreppet':15,'Blodklorna':16,'Askans handskar':16,'Isvävarens handskar':17,'Själaslukarens klor':10},
 stovlar:{'Skuggsteg':7,'Glödgångarna':16,'Jägarens stövlar':12,'Glaciärens stövlar':17}};
function designOf(slot,n,b,r){const f=DESIGN_FIXED[slot];if(n&&f&&f[n]!=null)return f[n];
 const str=slot+'|'+(n||'')+'|'+(b||'')+'|'+(r|0);let h=2166136261;
 for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}
 return (h>>>0)%20}
function look(){const e=hero.eq,o={};const tm=(k,it)=>{const v=hero.tm[k];if(v){const [b,r]=v.split('|');return{b,r:+r}}return it?{b:it.b,r:it.r}:null};
 let v;if(v=tm('vapen',e.vapen)){o.w=v.b;o.wr=v.r;o.wv=designOf('vapen',hero.tm.vapen?'':(e.vapen&&e.vapen.n),v.b,v.r);if(e.vapen&&e.vapen.fx)o.wf=e.vapen.fx;else if(e.vapen&&e.vapen.en==='eld')o.wf='eld';else if(e.vapen&&e.vapen.en==='frost')o.wf='is'}
 if(v=tm('hjalm',e.hjalm)){o.h=v.b;o.hr=v.r;o.hv=helmDesignOf(hero.tm.hjalm?'':(e.hjalm&&e.hjalm.n),v.b,v.r);if(e.hjalm?.set==='l'&&!hero.tm.hjalm)o.hs='l'}if(v=tm('rustning',e.rustning)){o.a=v.b;o.ar=v.r;o.av=designOf('rustning',hero.tm.rustning?'':(e.rustning&&e.rustning.n),v.b,v.r)}if(v=tm('axlar',e.axlar)){o.x=v.b;o.xr=v.r;o.xv=designOf('axlar',hero.tm.axlar?'':(e.axlar&&e.axlar.n),v.b,v.r)}if(v=tm('handskar',e.handskar)){o.hd=v.b;o.hdr=v.r;o.hdv=designOf('handskar',hero.tm.handskar?'':(e.handskar&&e.handskar.n),v.b,v.r)}
 if(dualOK()){o.d2=e.dolk2.r+1;o.d2v=designOf('dolk2',e.dolk2.n,e.dolk2.b,e.dolk2.r);if(e.dolk2.fx)o.d2f=e.dolk2.fx}if(v=tm('stovlar',e.stovlar)){o.b=v.r;o.bv=designOf('stovlar',hero.tm.stovlar?'':(e.stovlar&&e.stovlar.n),v.b,v.r)}if(v=tm('mantel',e.mantel)){o.m=v.r;if(e.mantel&&e.mantel.imm)o.im=1}const s=activeSet();if(s)o.set=s;let gl=0;[['vapen',1],['hjalm',2],['axlar',4],['rustning',8],['handskar',16],['stovlar',32],['mantel',64]].forEach(([k,b])=>{if(e[k]&&e[k].r>=4)gl|=b});if(gl)o.gl=gl;return o}
function fixLook(l){const o={};if(!l||typeof l!=='object')return o;const r=v=>Math.max(0,Math.min(5,num(v)|0));if(SL.vapen.includes(l.w)){o.w=l.w;o.wr=r(l.wr);if(l.wv!=null)o.wv=Math.max(0,Math.min(19,num(l.wv)|0))}if(SL.hjalm.includes(l.h)){o.h=l.h;o.hr=r(l.hr);if(l.hv!=null)o.hv=Math.max(0,Math.min(19,num(l.hv)|0));if(l.hs==='l')o.hs='l'}if(SL.rustning.includes(l.a)){o.a=l.a;o.ar=r(l.ar);if(l.av!=null)o.av=Math.max(0,Math.min(19,num(l.av)|0))}if(l.b!=null){o.b=r(l.b);if(l.bv!=null)o.bv=Math.max(0,Math.min(19,num(l.bv)|0))}if(l.m!=null)o.m=r(l.m);if(l.im)o.im=1;
 if(FXN[l.wf])o.wf=l.wf;if(l.d2!=null){o.d2=Math.max(1,Math.min(6,num(l.d2)|0));if(l.d2v!=null)o.d2v=Math.max(0,Math.min(19,num(l.d2v)|0))}if(FXN[l.d2f])o.d2f=l.d2f;if(SL.axlar.includes(l.x)){o.x=l.x;o.xr=r(l.xr);if(l.xv!=null)o.xv=Math.max(0,Math.min(19,num(l.xv)|0))}if(SL.handskar.includes(l.hd)){o.hd=l.hd;o.hdr=r(l.hdr);if(l.hdv!=null)o.hdv=Math.max(0,Math.min(19,num(l.hdv)|0))}if(SETS[l.set])o.set=l.set;if(l.gl)o.gl=num(l.gl)&127;if(l.sk)o.sk=1;if(l.sw)o.sw=1;if(l.cc==='stun'||l.cc==='freeze')o.cc=l.cc;if(typeof l.rl==='number')o.rl=Math.max(0,Math.min(1,l.rl));if(l.ml)o.ml=Math.max(1,Math.min(10,num(l.ml)|0));if(WSK[l.ws])o.ws=l.ws;if(l.wt)o.wt=Math.max(1,Math.min(30,num(l.wt)|0));if(AU[l.au])o.au=l.au;if(TI[l.ti])o.ti=l.ti;if(MOUNTS[l.mo])o.mo=l.mo;if(PETS[l.pe])o.pe=l.pe;if(l.fo===1||l.fo===2)o.fo=l.fo;if(l.st)o.st=1;if(l.wg)o.wg=1;if(Array.isArray(l.ap))o.ap=fixAp(l.ap);if(typeof l.sc==='string'&&/^#[0-9a-fA-F]{6}$/.test(l.sc))o.sc=l.sc;
 if(EMO[l.em])o.em=l.em;if(Array.isArray(l.cp)&&(l.cp[0]==='imp'||l.cp[0]==='beast'||l.cp[0]==='varg'||l.cp[0]==='bjorn'))o.cp=[l.cp[0],Math.max(0,Math.min(MT.length-1,num(l.cp[1])|0))];return o}
const EMO={dans:'Dansa',vinka:'Vinka',sitt:'Sitta',skratta:'Skratta',buga:'Buga'};
function lkFull(){const now=performance.now();return Object.assign({},LK,{ap:hero.app,sc:hero.race&&RC[hero.race]?RC[hero.race].skin:undefined,sk:P.skid?1:undefined,rl:P.roll?Math.round(Math.min(1,P.roll.t/P.roll.m)*100)/100:undefined,ml:P.mounted&&hero.mtl?hero.mtl:undefined,ws:hero.ws&&hero.ws!=='demon'?hero.ws:undefined,wt:hero.wing&&!hero.wingHide?(hero.wingV&&hero.wingV<=hero.wing?hero.wingV:hero.wing):undefined,au:hero.aura||undefined,ti:hero.title||undefined,mo:P.mounted&&hero.mount?hero.mount:undefined,pe:hero.pet||undefined,fo:P.form||undefined,st:P.stealth?(performance.now()<(P.vanishUntil||0)?2:1):undefined,sw:(typeof swimDeep==='function'&&Z&&swimDeep(P.x,P.y))?1:undefined,cc:(P.db&&P.db.freeze)?'freeze':(P.db&&P.db.stun&&!P.db.stun.dr)?'stun':undefined,wg:P.wg>0||buffV('wings')?1:undefined,em:P.em&&(P.em.k==='sitt'||P.em.k==='sova'||now-P.em.t<4000)?P.em.k:undefined,cp:P.cp?[P.cp.k,P.cp.t]:undefined})}
let LKF={};
let LK={};


