/* Mörkervalv · raid-verktyg.js — svåra raider: markörer, rop, wipe-analys, Själaslukaren
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== svåra raider: svårighetsgrad, tank-byte, soak, avbryt, markörer, rop, wipe-analys, sikte =================== */
const HRZ=['drake','raid'];
// svårighetsgrader för Nidhögg (fackelraiden har redan egna DIFF-värden för liv och skada)
const HRD=[
 {n:'Normal',hp:1,dmg:1,cast:24,castT:3.2,castF:.35,soak:0,need:1,stk:0,enr:8,c:'#cfc3a8'},
 {n:'Heroisk',hp:2,dmg:1.3,cast:15,castT:3,castF:.6,soak:18,need:2,stk:6,enr:7,c:'#7fd0ff'},
 {n:'Mytisk',hp:3.5,dmg:1.7,cast:10,castT:2.4,castF:.95,soak:14,need:3,stk:5,enr:6,c:'#ff7a3a'}];
const HR={cast:null,soak:[],tl:null,ev:[],eid:0,cd:{}};
let hrSrc=null,hrLast=null,hrKcd=0,hrSeen=new Set(),hrLastMech={},hrBan=null,hrRopT={};
const hrDf=()=>{if(!Z)return 0;if(Z.z==='drake'){if(DR.lead)return DR.df||0;return(drRemote&&drRemote.df)||0}if(Z.z==='raid'){const s=raState();return s?s.df||0:0}return 0};
const hrState=()=>{if(!Z)return null;const s=Z.z==='drake'?drState():Z.z==='raid'?raState():null;return s&&s.hr?s.hr:null};
const hrIsLead=()=>Z&&(Z.z==='drake'?DR.lead:Z.z==='raid'?RA.lead:false);
const hrInZ=()=>!!(hero&&Z&&HRZ.includes(Z.z));
function hrEv(k,o){HR.ev.push(Object.assign({i:(++HR.eid)+'-'+String(myLab).slice(-4),k,t:3},o))}
function hrOut(){return{c:HR.cast?{n:HR.cast.n,t:Math.round(HR.cast.t*10)/10,m:HR.cast.m,b:HR.cast.b}:null,s:HR.soak.map(c=>({i:c.i,x:c.x,y:c.y,t:Math.round(c.t*10)/10,r:c.r,n:c.n})),tl:HR.tl?{x:Math.round(HR.tl.x),y:Math.round(HR.tl.y),a:Math.round(HR.tl.a*100)/100,t:Math.round(HR.tl.t*10)/10}:null,ev:HR.ev.slice(-10).map(e=>Object.assign({},e,{t:Math.round(e.t*10)/10}))}}
function hrIn(h){if(!h||typeof h!=='object')return null;const n=v=>Number.isFinite(+v)?+v:0,st=v=>String(v||'').slice(0,40);
 return{c:h.c&&typeof h.c==='object'?{n:st(h.c.n),t:n(h.c.t),m:Math.max(.1,n(h.c.m)),b:n(h.c.b)|0}:null,
  s:(Array.isArray(h.s)?h.s:[]).slice(0,4).filter(c=>c&&typeof c==='object').map(c=>({i:n(c.i),x:n(c.x),y:n(c.y),t:n(c.t),r:Math.max(30,Math.min(150,n(c.r))),n:Math.max(1,Math.min(5,n(c.n)|0))})),
  tl:h.tl&&typeof h.tl==='object'?{x:n(h.tl.x),y:n(h.tl.y),a:n(h.tl.a),t:n(h.tl.t)}:null,
  ev:(Array.isArray(h.ev)?h.ev:[]).slice(0,12).filter(e=>e&&typeof e==='object').map(e=>({i:st(e.i),k:st(e.k).slice(0,8),t:n(e.t),c:st(e.c),n:st(e.n),f:Math.max(0,Math.min(2,n(e.f))),x:n(e.x),y:n(e.y),a:n(e.a),ids:(Array.isArray(e.ids)?e.ids:[]).slice(0,12).map(st)}))}}
// ledaren: avbrytbar spell, soak-cirklar och svansslag
function hrLead(dt,ps,df,act,bosses,C,R,tail){const D=HRD[df]||HRD[0];
 for(const e of HR.ev)e.t-=dt;HR.ev=HR.ev.filter(e=>e.t>0);
 if(!act){HR.cast=null;HR.soak=[];HR.tl=null;HR.cd={};return}
 const alive=ps.filter(p=>!p.dead);
 const cd=(k,first)=>{if(HR.cd[k]==null)HR.cd[k]=first;HR.cd[k]-=dt;return HR.cd[k]<=0};
 if(HR.cast){const b=bosses.find(x=>x.b===HR.cast.b);if(!b)HR.cast=null;else{HR.cast.t-=dt;if(HR.cast.t<=0){hrEv('blast',{c:HR.cast.n,f:D.castF});HR.cast=null}}}
 else if(bosses.length&&cd('c',8)){const b=bosses[Math.random()*bosses.length|0];HR.cd.c=(Z&&Z.z==='raid'&&b.b===0)?13+Math.random()*11:D.cast;HR.cast={n:b.cn,t:D.castT,m:D.castT,b:b.b}}
 if(D.soak){for(const c of HR.soak)c.t-=dt;
  for(const c of HR.soak)if(c.t<=0){const ins=alive.filter(p=>Math.hypot(p.x-c.x,p.y-c.y)<c.r);if(ins.length<c.n)hrEv('sfail',{f:.6,x:c.x,y:c.y,c:ins.length+'/'+c.n});else hrEv('sok',{x:c.x,y:c.y,ids:ins.map(p=>String(p.id)).slice(0,12)})}
  HR.soak=HR.soak.filter(c=>c.t>0);
  if(cd('s',12)){HR.cd.s=D.soak;const need=Math.max(1,Math.min(D.need,alive.length)),k=df>=2&&alive.length>=6?2:1;
   for(let j=0;j<k;j++){let x=C.x,y=C.y;for(let tries=0;tries<12;tries++){const a=Math.random()*6.28,r=(.2+.55*Math.random())*R;x=C.x+Math.cos(a)*r;y=C.y+Math.sin(a)*r;if(!blocked(x,y,40))break}
    HR.soak.push({i:++HR.eid,x:Math.round(x),y:Math.round(y),t:6,r:80,n:need})}}}
 if(tail&&df>=1){if(HR.tl){HR.tl.t-=dt;if(HR.tl.t<=0){hrEv('tail',{x:HR.tl.x,y:HR.tl.y,a:HR.tl.a});HR.tl=null}}else if(cd('t',10)){HR.cd.t=df>=2?9:13;HR.tl={x:tail.x,y:tail.y,a:tail.f,t:1.4}}}}
function hrKickLead(name){if(!HR.cast)return;hrEv('kick',{n:String(name).slice(0,30),c:HR.cast.n});HR.cast=null}
function hrKick(){if(!hrInZ()||P.dead>0)return;const h=hrState();if(!h||!h.c){msg('Bossen kastar inget just nu');return}if(hrKcd>0){msg('Avbryt är redo om '+Math.ceil(hrKcd)+' s');return}
 const b=hrCastPos(h.c);if(b&&Math.hypot(b.x-P.x,b.y-P.y)>520){msg('För långt bort för att avbryta');return}
 if(P.db.stun||P.db.freeze){msg('Du kan inte avbryta nu');return}
 hrKcd=15;P.swing=.3;P.swc++;snd('cast');fxAdd({k:'beam',x1:P.x,y1:P.y-30,x2:b?b.x:P.x,y2:b?b.y-40:P.y,c:'#7fd0ff',t:.35,m:.35});
 if(hrIsLead())hrKickLead(hero.name);else if(room)room.emit('hrk',{z:Z.z,n:hero.name}).catch(()=>{});hrUI()}
function hrCastPos(c){if(!c)return null;if(Z.z==='drake')return DM.dead?null:{x:DM.x,y:DM.y};const m=RAM[c.b];return m&&!m.dead?{x:m.x,y:m.y}:null}
/* Gravvaktaren: hans siffror är det man faktiskt tar (rustning räknas bort) */
function gvMit(){return 1}
function gvHurt(d){if(P.dead>0||!S)return 0;const h0=P.hp;hurtP(d);try{const took=h0-P.hp;if(took>0&&P.dead<=0&&!P.god){const want=d*(buffV('dr')||1);if(took<want){P.hp-=want-took;if(P.hp<=0){P.hp=0;die(false)}}}}catch(e){}return h0-P.hp}
function hrTrue(frac,label,mech){if(P.dead>0||!S)return;const mit=1-S.def/(S.def+60);hrSrc=label;try{hurtP(frac*S.mhp/Math.max(.02,mit))}finally{hrSrc=null}pop(P.x,P.y-74,label,'#ff8a5a');if(mech)hrMech(label)}

/* ---------- koppling: Nidhögg ---------- */
{const _o=drOut;drOut=function(){const o=_o();o.df=DR.df||0;o.hr=hrOut();return o}}
{const _i=drIn;drIn=function(s){const r=_i(s);if(r&&s){r.df=Math.max(0,Math.min(2,(+s.df)|0));r.hr=hrIn(s.hr)}return r}}
{const _r=drReset;drReset=function(n){_r(n);const D=HRD[DR.df||0];DR.mhp=Math.round(DR.mhp*D.hp);DR.hp=DR.mhp;HR.cast=null;HR.soak=[];HR.tl=null;HR.cd={}}}
{const _l=drLead;drLead=function(dt,ps){_l(dt,ps);const df=DR.df||0,D=HRD[df];
 if(DR.ph&&!DR.dd&&!DR.en&&Date.now()-DR.pt>D.enr*60e3)DR.en=1;
 const act=!!(DR.ph&&!DR.dd&&!DR.fly&&DR.init);
 hrLead(dt,ps,df,act,act?[{b:0,cn:'Ragnarök-vrål',x:DR.x,y:DR.y}]:[],Z.drC,14*T,{x:DR.x,y:DR.y,f:DR.f})}}
const HRL={[DRP.flame]:'Eldspår',[DRP.ring]:'Eldring',[DRP.cone]:'Eldandning',[DRP.ice]:'Istapp',[DRP.penta]:'Eldpentagram',[DRP.slime]:'Grön slime'};
const DRFX={[DRP.ring]:[300,400],[DRP.cone]:[500,600],[DRP.ice]:[280,360],[DRP.penta]:[60,90],[DRP.slime]:[30,50],[DRP.flame]:[40,60]};
{const _t=drTrue;drTrue=function(frac,tag){const lab=HRL[frac];hrSrc=lab||'Brännande klor';try{const m=(HRD[hrDf()]||HRD[0]).dmg,fx2=DRFX[frac];if(fx2){if(P.dead<=0&&S){gvHurt((fx2[0]+Math.random()*(fx2[1]-fx2[0]))*m*(DM.en?2.5:1));if(tag)pop(P.x,P.y-70,tag,'#ff8a5a')}}else _t(frac*m,tag)}finally{hrSrc=null}if(lab)hrMech(lab)}}
function drClaw(st){if(P.dead>0||!S)return;hrSrc='Brännande klor';try{const m=(HRD[hrDf()]||HRD[0]).dmg;gvHurt((myRole()==='tank'?100+Math.random()*50:180+Math.random()*70)*(1+.2*(st-1))*hrStkMul(st)*m*(DM.en?2.5:1))}finally{hrSrc=null}}
function hrStkMul(n){const th=(HRD[hrDf()]||HRD[0]).stk;if(!th||n<th)return 1;return 2+(n-th)}
{const _rw=drReward;drReward=function(){_rw();try{const df=hrDf();if(!df||Z.z!=='drake')return;cntAdd(df===2?'nidM':'nidH');const ilv=Math.max(60,hero.lvl)+4+df*8;
 const drops=[mkItem(ilv,.99,hero.cls,undefined,true)];if(df===1&&Math.random()<.25)drops.push(raidSetDrop('l',ilv));if(df===2)drops.push(mkItem(ilv,.99,hero.cls,undefined,true),raidSetDrop('r',ilv),raidSetDrop('l',ilv));gainMat('orb',df*3);hero.gold+=600*df;
 for(const it of drops){const a=Math.random()*6.28;loot.push({x:DM.x+Math.cos(a)*80,y:DM.y+60+Math.sin(a)*40,k:'sak',it})}msg((df===2?'Mytisk':'Heroisk')+' Nidhögg fälld · extra loot!');save()}catch(e){}}}
TI.nidH={t:'Drakdräparen',c:'#7fd0ff',req:'Fäll Nidhögg på Heroisk',ok:h=>(h.cnt.nidH||0)>=1};
TI.nidM={t:'Mytisk drakdräpare',c:'#ff7a3a',req:'Fäll Nidhögg på Mytisk',ok:h=>(h.cnt.nidM||0)>=1};

/* ---------- koppling: fackelraiden ---------- */
{const _o=raOut;raOut=function(){const o=_o();o.hr=hrOut();return o}}
{const _i=raIn;raIn=function(s){const r=_i(s);if(r&&s)r.hr=hrIn(s.hr);return r}}
{const _l=raLead;raLead=function(dt,ps){_l(dt,ps);const act=RA.bs.length>0;
 hrLead(dt,ps,RA.df||0,act,RA.bs.map(b=>({b:b.i,cn:['Själsstorm','Frostens vrål','Skuggritual','Demonkall'][b.i]||'Mörk ritual',x:b.x,y:b.y})),{x:20.5*T,y:20.5*T},10*T,null)}}
{const _u=raidUpdate;raidUpdate=function(dt,now){let hitAoe=0;try{if(P.dead<=0&&Z&&Z.z==='raid')for(const a of raAoe.values())if(!a.done&&now>=a.at&&Math.hypot(P.x-a.x,P.y-a.y)<78)hitAoe=1}catch(e){}
 hrSrc=hitAoe?'Bosscirkel':'Bossens slag';try{return _u(dt,now)}finally{hrSrc=null;if(hitAoe)hrMech('Bosscirkel')}}}

/* ---------- avbryt-förfrågningar till ledaren ---------- */
let hrOn=0;function hrNet(){if(hrOn||!room||!room.on)return;hrOn=1;try{
 room.on('hrk',m=>{if(m.sameTab||!Z||!m.data||m.data.z!==Z.z||!hrIsLead())return;if(!n1Ok(m,'hrk',15000))return;const q=peers.get(m.peer);hrKickLead((q&&q.n)||clean(String(m.data.n||'')).slice(0,30)||'någon')},()=>{});
 room.on('hrr',m=>{if(m.sameTab||!Z||!m.data)return;const q=peers.get(m.peer);if(!q)return;const same=m.data.z===Z.z,inP=P.party&&P.party.mem.some(x=>x.p===m.peer);if(!same&&!inP)return;hrShowRop(num(m.data.c)|0,q.n)},()=>{});
 room.on('hrm',m=>{if(m.sameTab||!Z||!m.data||m.data.z!==Z.z)return;hrMarkApply(m.data,false)},()=>{});
 room.on('hrx',m=>{if(m.sameTab||!Z||!m.data||m.data.z!==Z.z||!AT.on)return;const q=peers.get(m.peer),n=(q&&q.n)||'?',c=clean(String(m.data.c||'')).slice(0,30);
  if(m.data.k==='d'){if(!AT.deaths.some(d=>d.n===n&&Math.abs(d.t-num(m.data.t))<2))AT.deaths.push({n,c,t:num(m.data.t)})}else if(m.data.k==='m')atMech(n,c)},()=>{})}catch(e){}}

/* ---------- varje klient: händelser, försök, AI för botarnas avbrott ---------- */
const AT={on:0};let HRA=[],hrPrevAct=0;
function atMech(n,c){if(!AT.on)return;const o=AT.mech[n]=AT.mech[n]||{};o[c]=(o[c]||0)+1}
function hrMech(lab){if(!hrInZ()||!AT.on)return;atMech(hero.name,lab);const now=performance.now();if(room&&(!hrLastMech[lab]||now-hrLastMech[lab]>1500)){hrLastMech[lab]=now;room.emit('hrx',{z:Z.z,k:'m',c:lab}).catch(()=>{})}}
function hrBossFrac(){if(Z.z==='drake')return DM.mhp>1?Math.max(0,DM.hp/DM.mhp):1;let h=0,m=0;for(const b of Object.values(RAM))if(!b.dead){h+=Math.max(0,b.hp);m+=b.mhp}return m?h/m:1}
function hrActive(){if(Z.z==='drake')return DM.mhp>1&&DM.ph>0&&!DM.dead;return Object.values(RAM).some(m=>!m.dead)}
function hrClient(dt){hrNet();hrKcd=Math.max(0,hrKcd-dt);
 const act=hrActive(),s=Z.z==='drake'?drState():raState(),h=s&&s.hr;
 if(act&&!AT.on)Object.assign(AT,{on:1,t0:performance.now(),z:Z.z,df:hrDf(),deaths:[],mech:{},kicks:{},blast:0,sfail:0,sok:0,minF:1,ts0:Z.z==='raid'&&s?s.ts.slice():null,peak:1});
 if(AT.on){AT.minF=Math.min(AT.minF,hrBossFrac());AT.peak=Math.max(AT.peak,1+[...peers.values()].filter(q=>q.z===Z.z&&!q.dummy).length)}
 if(!act&&AT.on&&hrPrevAct){let win=false;if(Z.z==='drake')win=!!DM.dead;else if(s&&AT.ts0)win=s.ts.filter(v=>v===3).length>AT.ts0.filter(v=>v===3).length;atEnd(win)}
 hrPrevAct=act;
 if(h){for(const e of h.ev){if(hrSeen.has(e.i))continue;hrSeen.add(e.i);if(hrSeen.size>300)hrSeen=new Set([...hrSeen].slice(-150));
  if(e.k==='blast'){if(AT.on)AT.blast++;msg(e.c+' avbröts inte!');bossFx(P.x,P.y,false);if(P.dead<=0)hrTrue(e.f,'Ej avbruten: '+e.c,false)}
  else if(e.k==='kick'){const target=mobs.find(m=>m.raidb&&!m.dead);if(target)fxMark(target,'interrupt');if(AT.on)AT.kicks[e.n]=(AT.kicks[e.n]||0)+1;pop(P.x,P.y-110,e.n+' avbröt!','#7fd0ff')}
  else if(e.k==='sfail'){if(AT.on)AT.sfail++;fxAdd({k:'boom',x:e.x,y:e.y,r:160,t:.6,m:.6});msg('För få i cirkeln ('+e.c+') · hela raiden tar skada');if(P.dead<=0)hrTrue(e.f,'Soak missad',false)}
  else if(e.k==='sok'){if(AT.on)AT.sok++;fxAdd({k:'boom',x:e.x,y:e.y,r:90,t:.45,m:.45,c:'frost'});if(e.ids.includes(String(myLab))&&P.dead<=0)hrTrue(.18,'Soak',false)}
  else if(e.k==='tail'){fxAdd({k:'arc',x:e.x,y:e.y,a:e.a+Math.PI,r:240,t:.35,m:.35,boss:1});if(P.dead<=0){const d=Math.hypot(P.x-e.x,P.y-e.y),a=Math.atan2(P.y-e.y,P.x-e.x),back=e.a+Math.PI;
   if(d<240&&Math.abs(Math.atan2(Math.sin(a-back),Math.cos(a-back)))<.8){hrTrue(.5,'Svansslag',true);const nx=P.x+Math.cos(a)*140,ny=P.y+Math.sin(a)*140;if(!blocked(nx,ny,14)){P.x=nx;P.y=ny}}}}}}
 // botar kan avbryta (långsammare än en spelare)
 if(h&&h.c&&typeof BOTS!=='undefined'&&BOTS.length&&h.c.m-h.c.t>1.3){for(const b of BOTS){if(b.dead||(b.kcd||0)>performance.now())continue;b.kcd=performance.now()+20000;if(hrIsLead())hrKickLead(b.n);else if(room)room.emit('hrk',{z:Z.z,n:b.n}).catch(()=>{});break}}
 hrUI()}
function atEnd(win){const r=Object.assign({},AT,{res:win?'Seger':'Wipe',dur:(performance.now()-AT.t0)/1000,when:Date.now()});AT.on=0;HRA.unshift(r);HRA=HRA.slice(0,8);
 if(!win){setTimeout(()=>{if(hero){hrWipeSel=0;openPnl('hrwipe')}},1500)}else msg('Seger! Analysen finns under Meny → Raid-analys')}
{const _d=die;die=function(pvp){const was=P.dead>0;_d(pvp);if(was||!hrInZ()||!AT.on)return;const now=performance.now(),c=hrLast&&now-hrLast.t<4000?hrLast.src:'Okänd',t=Math.round((now-AT.t0)/100)/10;
 if(!AT.deaths.some(d=>d.n===hero.name&&Math.abs(d.t-t)<2))AT.deaths.push({n:hero.name,c,t});if(room)room.emit('hrx',{z:Z.z,k:'d',c,t}).catch(()=>{})}}
{const _h=hurtP;hurtP=function(d,pvp,src){const hp0=P.hp,dead0=P.dead>0,prev=hrLast,inz=hrInZ();if(inz)hrLast={t:performance.now(),src:hrSrc||(Z.z==='drake'?'Nidhöggs klor eller adds':'Bossens slag')};const r=_h.apply(this,arguments);if(inz&&P.hp>=hp0&&(dead0||P.dead<=0))hrLast=prev;return r}}
{const _u=update;update=function(dt,now){_u.apply(this,arguments);if(hrInZ())try{hrClient(dt||0)}catch(e){repErr&&repErr('hrClient '+e.message,'')}else{if(AT.on)AT.on=0;hrUI()}}}
{const _tr=travel;travel=function(to,o){const r=_tr(to,o);HR.cast=null;HR.soak=[];HR.tl=null;HR.ev=[];HR.cd={};hrSeen.clear();AT.on=0;for(const k in HRM)delete HRM[k];return r}}

/* ---------- smart auto-target i raider (mobil och tangentbord) ---------- */
function hrSmart(range){const ok=m=>m&&!m.dead&&(m.hp==null||m.hp>0)&&targets().includes(m),dist=m=>Math.hypot(m.x-P.x,m.y-P.y)-(m.r||16),inR=m=>dist(m)<range;
 const byMark=k=>{const mk=HRM['t'+k];if(!mk)return null;const id=mk.id;const m=id==='nid'?DM:id.startsWith('rb')?RAM[+id.slice(2)]:null;return ok(m)&&inR(m)?m:null};
 let t=byMark(0)||byMark(1);if(t)return t;
 if(MM&&ok(MM.mob)&&inR(MM.mob))return MM.mob;
 const all=targets().filter(m=>ok(m)&&inR(m));if(!all.length)return null;
 const boss=all.filter(m=>m===DM||m.raidb||m.boss),adds=all.filter(m=>!(m===DM||m.raidb||m.boss));
 const role=myRole();
 // tanken plockar adds som jagar någon annan, healer/dps håller sig på bossen om inga adds är nära
 if(role==='tank'&&adds.length){adds.sort((a,b)=>dist(a)-dist(b));return adds[0]}
 const nearAdd=adds.filter(m=>dist(m)<90).sort((a,b)=>(a.hp/a.mhp)-(b.hp/b.mhp))[0];if(nearAdd)return nearAdd;
 if(tgtOK(TGT)&&inR(TGT))return TGT;
 if(boss.length){boss.sort((a,b)=>(a.hp/a.mhp)-(b.hp/b.mhp)||dist(a)-dist(b));return boss[0]}
 adds.sort((a,b)=>dist(a)-dist(b));return adds[0]}
{const _a=aim;aim=function(range){if(hrInZ()&&!mouseOn()&&lastIn!=='pad'&&P.dead<=0){const t=hrSmart(range);if(t){P.face=Math.atan2(t.y-P.y,t.x-P.x);P.lock=.35;if(TGT!==t)try{setTgt(t)}catch(e){}return t}}
 return _a(range)}}

/* ---------- 21: raidmarkörer ---------- */
const HMK=[['☠','#ffffff','Skalle'],['✖','#ff3a3a','Kryss'],['★','#ffd34d','Stjärna'],['●','#ff9a2a','Cirkel'],['◆','#c070ff','Diamant'],['▲','#5aff6a','Triangel'],['☾','#bfe0ff','Måne'],['■','#4a9aff','Fyrkant']];
const HRM={};
function hrMarkApply(d,local){const m=num(d.m)|0;if(d.op==='clr'){for(const k in HRM)delete HRM[k];if(!local)msg('Markörerna rensades');return}
 if(m<0||m>=HMK.length)return;for(const k in HRM)if(HRM[k].m===m)delete HRM[k];
 if(d.k==='g')HRM['g'+m]={k:'g',m,x:num(d.x),y:num(d.y)};else if(d.k==='t'){const id=String(d.id||'').slice(0,60);if(d.off){for(const k in HRM)if(HRM[k].id===id)delete HRM[k];return}for(const k in HRM)if(HRM[k].id===id)delete HRM[k];HRM['t'+m]={k:'t',m,id}}}
function hrMark(m,how){if(!hero||!Z)return;let d;
 if(how==='g')d={k:'g',m,x:Math.round(P.x),y:Math.round(P.y)};
 else if(how==='me')d={k:'t',m,id:String(myLab)};
 else{const t=TGT&&tgtOK(TGT)?TGT:null;let id='';if(t===DM)id='nid';else if(t&&t.ri!=null)id='rb'+t.ri;if(!id){msg('Välj Nidhögg eller en raidboss som mål först (eller lägg markören på marken)');return}d={k:'t',m,id}}
 d.z=Z.z;hrMarkApply(d,true);if(room)room.emit('hrm',d).catch(()=>{});snd('coin')}
function hrMarkClear(){hrMarkApply({op:'clr'},true);if(room)room.emit('hrm',{z:Z.z,op:'clr'}).catch(()=>{})}
function hrMarkPos(mk){if(mk.k==='g')return{x:mk.x,y:mk.y,g:1};const id=mk.id;
 if(id==='nid')return DM.dead||DM.mhp<=1?null:{x:DM.x,y:DM.y-195-drAlt*150};
 if(id.startsWith('rb')){const m=RAM[+id.slice(2)];return m&&!m.dead?{x:m.x,y:m.y-m.r*2-58}:null}
 if(id===String(myLab))return{x:P.x,y:P.y-132};const q=peers.get(id);return q&&q.z===Z.z?{x:q.x,y:q.y-132}:null}
function hrSym(x,y,m,sz,tm){const [ch,c]=HMK[m];g.save();g.translate(x,y+Math.sin(tm*3+m)*3);g.font='900 '+sz+'px "Segoe UI Symbol","Noto Sans Symbols 2",sans-serif';g.textAlign='center';g.textBaseline='middle';
 g.shadowColor=c;g.shadowBlur=12;g.lineWidth=4;g.strokeStyle='#000';g.strokeText(ch,0,0);g.fillStyle=c;g.fillText(ch,0,0);g.restore()}

/* ---------- 25: snabbrop ---------- */
const HROP=[['Byt tank!','#ff6a2a'],['Avbryt!','#7fd0ff'],['Spring ut!','#ff3a3a'],['Samla ihop!','#ffd34d'],['Stå i cirkeln!','#c070ff'],['Heala tanken!','#7dff9a'],['Stoppa DPS!','#ff9a9a'],['Bra jobbat!','#f2d04a']];
function hrRop(c){if(!hero||!HROP[c])return;const now=performance.now();if(hrRopT.me&&now-hrRopT.me<1200)return;hrRopT.me=now;hrShowRop(c,hero.name);if(room)room.emit('hrr',{z:Z.z,c}).catch(()=>{})}
function hrShowRop(c,n){if(!HROP[c])return;const now=performance.now();if(hrRopT[n]&&now-hrRopT[n]<1000&&n!==hero.name)return;hrRopT[n]=now;hrBan={c,n,t:2.6,at:now};snd(c===7?'coin':'elite');addChat&&addChat('s',n,HROP[c][0])}

/* ---------- ritning ---------- */
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl(x0,x1,y0,y1,tm);if(!hrInZ())return;try{const h=hrState(),now=performance.now()/1000;g.save();
 if(h){for(const c of h.s){let n=0;const pts=[[P.x,P.y,P.dead>0]];for(const q of peers.values())if(q.z===Z.z&&!q.dummy)pts.push([q.x,q.y,q.dead]);for(const p of pts)if(!p[2]&&Math.hypot(p[0]-c.x,p[1]-c.y)<c.r)n++;
   const ok=n>=c.n,pul=.5+.5*Math.sin(now*8);g.fillStyle=ok?'rgba(150,90,255,.3)':'rgba(150,90,255,'+(.14+.12*pul)+')';g.strokeStyle=ok?'#d8b8ff':'#a070ff';g.lineWidth=4;g.beginPath();g.ellipse(c.x,c.y,c.r,c.r*.6,0,0,7);g.fill();g.stroke();
   g.lineWidth=2;g.beginPath();g.ellipse(c.x,c.y,c.r*Math.max(0,c.t)/6,c.r*.6*Math.max(0,c.t)/6,0,0,7);g.stroke();
   g.font='900 22px Cinzel,serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#000';const t2=n+'/'+c.n;g.strokeText(t2,c.x,c.y-4);g.fillStyle=ok?'#e8d8ff':'#ffffff';g.fillText(t2,c.x,c.y-4);
   g.font='800 12px Cinzel,serif';const t3=Math.max(0,c.t).toFixed(1)+' s';g.strokeText(t3,c.x,c.y+16);g.fillStyle='#d8c8ff';g.fillText(t3,c.x,c.y+16);g.textBaseline='alphabetic'}
  if(h.tl){g.save();g.translate(h.tl.x,h.tl.y);g.scale(1,.62);const p=1-Math.max(0,h.tl.t)/1.4,b=h.tl.a+Math.PI;g.fillStyle='rgba(255,50,30,'+(.12+.25*p)+')';g.strokeStyle='rgba(255,80,50,.9)';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.arc(0,0,240,b-.8,b+.8);g.closePath();g.fill();g.stroke();g.restore()}}
 for(const mk of Object.values(HRM))if(mk.k==='g'){const [,c]=HMK[mk.m];g.fillStyle=c+'33';g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.ellipse(mk.x,mk.y,34,20,0,0,7);g.fill();g.stroke();hrSym(mk.x,mk.y-4,mk.m,30,now)}
 g.restore()}catch(e){}}}
{const _w=drawWeather;drawWeather=function(){_w.apply(this,arguments);if(!hero||!Z)return;try{const tm=performance.now()/1000;
 if(Object.keys(HRM).length){g.save();g.translate(-camX,-camY);for(const mk of Object.values(HRM))if(mk.k==='t'){const p=hrMarkPos(mk);if(p)hrSym(p.x,p.y,mk.m,30,tm)}g.restore()}
 if(hrInZ()){const h=hrState(),mob=!document.body.classList.contains('pc'),w=mob?Math.min(W*.3,230):Math.min(W*.36,340),x=(W-w)/2,y=mob?(Z.z==='drake'?116:70):(Z.z==='drake'?80:40);
  if(h&&h.c){const f=Math.max(0,Math.min(1,1-h.c.t/h.c.m));g.fillStyle='#000d';g.beginPath();g.roundRect(x-3,y-3,w+6,18,4);g.fill();const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,'#2a7aff');gr.addColorStop(1,'#bfe6ff');g.fillStyle=gr;g.fillRect(x,y,w*f,12);
   g.font='800 11px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const t2=h.c.n+' · '+Math.max(0,h.c.t).toFixed(1)+' s';g.strokeText(t2,W/2,y+10);g.fillStyle='#fff';g.fillText(t2,W/2,y+10)}
  else if(hrActive()){const df=hrDf(),D=HRD[df];g.font='800 11px Cinzel,serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';const t2=(Z.z==='drake'?D.n:DIFF[df].n)+(Z.z==='drake'&&D.stk?' · byt tank vid ×'+(D.stk-1):'');g.strokeText(t2,W/2,y+10);g.fillStyle=D.c;g.fillText(t2,W/2,y+10)}}
 if(hrBan){const now=performance.now(),age=(now-hrBan.at)/1000;if(age>hrBan.t)hrBan=null;else{const [txt,c]=HROP[hrBan.c],a=Math.min(1,age*6,(hrBan.t-age)*2),sc=1+Math.max(0,.25-age)*1.2,fs=Math.round(Math.min(W*.075,46));
  g.save();g.globalAlpha=a;g.translate(W/2,H*.69);g.scale(sc,sc);g.textAlign='center';g.font='900 '+fs+'px Cinzel,serif';g.lineWidth=7;g.strokeStyle='#000';g.strokeText(txt,0,0);g.fillStyle=c;g.shadowColor=c;g.shadowBlur=18;g.fillText(txt,0,0);g.shadowBlur=0;
  g.font='800 '+Math.round(fs*.38)+'px "Alegreya Sans",sans-serif';g.lineWidth=4;g.strokeText('— '+hrBan.n,0,fs*.62);g.fillStyle='#f3ead8';g.fillText('— '+hrBan.n,0,fs*.62);g.restore()}}
}catch(e){}}}

/* ---------- knappar: avbryt och raidverktyg ---------- */
const hrCss=document.createElement('style');hrCss.textContent=`
#hrKick{position:fixed;z-index:31;width:64px;height:64px;border-radius:50%;border:3px solid #7fd0ff;background:radial-gradient(circle at 45% 35%,#2a6ab8,#081a3a);color:#fff;font:900 11px Cinzel,serif;box-shadow:0 0 0 2px #000,0 0 22px #3a8aff;display:grid;place-items:center;line-height:1.05;padding:0;text-shadow:0 1px 2px #000}
#hrKick[hidden],#hrBtn[hidden],#hrPop[hidden]{display:none!important}
#hrKick.cd{filter:grayscale(.9) brightness(.6)}#hrKick i{font-style:normal;font-size:22px;display:block}
#hrBtn{position:fixed;z-index:31;width:40px;height:40px;border-radius:8px;border:1.5px solid #8a6a3a;background:linear-gradient(#5a1a16,#2a0c0a);box-shadow:0 0 0 1.5px #000,0 4px 12px #000a;font-size:20px;padding:0;display:grid;place-items:center}
body:not(.pc) #hrBtn{width:36px;height:36px;font-size:18px}
#hrPop{position:fixed;z-index:60;background:linear-gradient(#2a1612,#140a08);border:1.5px solid #8a6a3a;border-radius:10px;padding:8px;box-shadow:0 0 0 1.5px #000,0 8px 26px #000c;width:min(330px,92vw)}
#hrPop h4{margin:2px 2px 6px;font:800 11px Cinzel,serif;color:var(--gold);letter-spacing:.06em;text-transform:uppercase}
#hrPop .g{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px}
#hrPop button{border:1px solid #6a4a2a;border-radius:6px;background:#3a1e16;color:#f3ead8;font:700 12px "Alegreya Sans",sans-serif;padding:7px 2px;min-height:34px}
#hrPop .mk button{font-size:20px;padding:3px 0}#hrPop .row2{display:flex;gap:5px;flex-wrap:wrap}#hrPop .row2 button{flex:1;min-width:30%}
#hrPop .sel{outline:2px solid var(--gold)}`;document.head.append(hrCss);
const hrKickB=el('button',{id:'hrKick',type:'button',hidden:true},el('i',{textContent:'✋'}),el('span',{textContent:'AVBRYT'}));
const hrBtn=el('button',{id:'hrBtn',type:'button',hidden:true,title:'Raidverktyg (7)',textContent:'📣'});
const hrPop=el('div',{id:'hrPop',hidden:true});document.body.append(hrKickB,hrBtn,hrPop);
hrKickB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hrKick()});
hrBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hrPopToggle()});
let hrMkHow='t';
function hrPopToggle(force){const show=force!=null?force:hrPop.hidden;hrPop.hidden=!show;if(show)hrPopFill();hrPlace()}
function hrPopFill(){hrPop.replaceChildren();const B=(t,f,cls)=>{const b=el('button',{type:'button',textContent:t,className:cls||''});b.addEventListener('click',e=>{e.stopPropagation();f()});return b};
 hrPop.append(el('h4',{textContent:'Snabbrop till gruppen'}),el('div',{className:'g'},...HROP.map(([t,c],i)=>{const b=B(t,()=>{hrRop(i);hrPopToggle(false)});b.style.color=c;return b})));
 hrPop.append(el('h4',{textContent:'Markörer'}),el('div',{className:'row2',style:'margin-bottom:6px'},B('På målet',()=>{hrMkHow='t';hrPopFill()},hrMkHow==='t'?'sel':''),B('På marken',()=>{hrMkHow='g';hrPopFill()},hrMkHow==='g'?'sel':''),B('På mig',()=>{hrMkHow='me';hrPopFill()},hrMkHow==='me'?'sel':'')),
  el('div',{className:'g mk'},...HMK.map(([ch,c,n],i)=>{const b=B(ch,()=>{hrMark(i,hrMkHow);hrPopToggle(false)});b.style.color=c;b.title=n;return b})),
  el('div',{className:'row2'},B('Rensa markörer',()=>{hrMarkClear();hrPopToggle(false)}),B('Raid-analys',()=>{hrPopToggle(false);hrWipeSel=0;openPnl('hrwipe')}),B('Stäng',()=>hrPopToggle(false))))}
function hrPlace(){const mb=$('#bMenu');if(!mb)return;const r=mb.getBoundingClientRect();if(!r.width)return;hrBtn.style.left=Math.round(r.left-(r.width+6))+'px';hrBtn.style.top=Math.round(r.top)+'px';
 if(!hrPop.hidden){const pw=hrPop.offsetWidth||300;hrPop.style.left=Math.max(6,Math.min(innerWidth-pw-6,Math.round(r.right-pw)))+'px';hrPop.style.top=Math.round(r.bottom+6)+'px'}
 const mob=!document.body.classList.contains('pc'),w=mob?Math.min(W*.3,230):Math.min(W*.36,340),cv2=cv.getBoundingClientRect(),sx=cv2.width/W,y=(mob?(Z&&Z.z==='drake'?116:70):(Z&&Z.z==='drake'?80:40));
 hrKickB.style.left=Math.round(cv2.left+(W/2+w/2+12)*sx)+'px';hrKickB.style.top=Math.round(cv2.top+(y-22)*sx)+'px'}
let hrUIt=0;function hrUI(){const now=performance.now();if(now-hrUIt<120)return;hrUIt=now;
 const inP=!!(P&&P.party&&P.party.mem&&P.party.mem.length>1),showBtn=!!hero&&(hrInZ()||inP)&&!CIN;if(hrBtn.hidden===showBtn)hrBtn.hidden=!showBtn;if(!showBtn&&!hrPop.hidden)hrPop.hidden=true;
 const h=hrInZ()?hrState():null,b=h&&h.c?hrCastPos(h.c):null,near=b&&P.dead<=0&&Math.hypot(b.x-P.x,b.y-P.y)<=520;try{if(typeof updAtkBtn==='function')updAtkBtn()}catch(e){}hrKickB.hidden=!near||(typeof ATKMODE!=='undefined'&&ATKMODE==='kick');/* vid avbryt gör attack-knappen jobbet (js/3-strid.js) */
 if(near){hrKickB.classList.toggle('cd',hrKcd>0);hrKickB.lastChild.textContent=hrKcd>0?Math.ceil(hrKcd)+' s':'AVBRYT'+(document.body.classList.contains('pc')?' (6)':'')}
 if(showBtn||near)hrPlace()}
addEventListener('keydown',e=>{if(!hero||typing())return;if(e.key==='6'){hrKick();e.preventDefault()}else if(e.key==='7'){if(!hrBtn.hidden)hrPopToggle()}else if(e.key==='Escape'&&!hrPop.hidden)hrPopToggle(false)});
addEventListener('pointerdown',e=>{if(!hrPop.hidden&&!hrPop.contains(e.target)&&e.target!==hrBtn)hrPopToggle(false)},true);
addEventListener('resize',()=>{try{hrPlace()}catch(e){}});

/* ---------- 28: wipe-analys ---------- */
let hrWipeSel=0;const hrFmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
PANELS.hrwipe=T2=>{T2.textContent='Raid-analys';if(!HRA.length){pnlB.append(Pp('Inga försök än. Analysen fylls i automatiskt när ni slåss mot Nidhögg eller raidbossarna – vid en wipe öppnas den direkt.'));return}
 if(HRA.length>1)pnlB.append(el('div',{className:'row',style:'margin-top:0'},...HRA.map((r,i)=>Bt((i===0?'Senaste':'#'+(HRA.length-i))+' · '+r.res,()=>{hrWipeSel=i;renderPnl()},i===hrWipeSel?'gold':''))));
 const r=HRA[Math.min(hrWipeSel,HRA.length-1)],dn=r.z==='drake'?HRD[r.df].n:DIFF[r.df].n;
 pnlB.append(H3((r.z==='drake'?'Nidhögg':'Fackelraiden')+' · '+dn+' · '+r.res),kv([['Stridstid',hrFmt(r.dur)],['Bossens liv kvar',r.res==='Seger'?'0 %':Math.ceil(r.minF*100)+' %'],['Spelare',r.peak],['Döda',r.deaths.length]]));
 const ds=r.deaths.slice().sort((a,b)=>a.t-b.t);
 pnlB.append(H3('Dödsfall i ordning'));if(!ds.length)pnlB.append(Pp('Ingen dog. Snyggt!'));else{pnlB.append(Pp('Först ut: '+ds[0].n+' – '+ds[0].c+' vid '+hrFmt(ds[0].t),'','color:#ff9a7a;font-weight:700'));for(const d of ds.slice(0,12))pnlB.append(Pp(hrFmt(d.t)+' · '+d.n+' – '+d.c,'small'))}
 pnlB.append(H3('Mekaniker som träffade'));const names=Object.keys(r.mech);if(!names.length)pnlB.append(Pp('Ingen blev träffad av något som gick att undvika.'));
 for(const n of names.sort((a,b)=>Object.values(r.mech[b]).reduce((x,y)=>x+y,0)-Object.values(r.mech[a]).reduce((x,y)=>x+y,0)))pnlB.append(Pp(n+': '+Object.entries(r.mech[n]).map(([k,v])=>k+' ×'+v).join(', '),'small'));
 const kk=Object.entries(r.kicks);pnlB.append(H3('Avbrott'),kv([['Lyckade avbrott',kk.reduce((x,[,v])=>x+v,0)],['Missade (hela raiden tog skada)',r.blast],['Soak klarade / missade',r.sok+' / '+r.sfail]]));
 if(kk.length)pnlB.append(Pp(kk.sort((a,b)=>b[1]-a[1]).map(([n,v])=>n+' ×'+v).join(' · '),'small'));
 const tips=[];if(r.blast)tips.push('Bestäm en avbrottsordning innan pull (1, 2, 3 …). Avbryt har 15 s nedkylning, så på Mytisk måste minst två turas om.');
 if(r.sfail)tips.push('Minst '+(r.z==='drake'?HRD[r.df].need:2)+' spelare måste stå i de lila cirklarna innan de går av. Använd "Stå i cirkeln!" och en markör.');
 const all=Object.values(r.mech).reduce((o,m)=>{for(const k in m)o[k]=(o[k]||0)+m[k];return o},{});
 if(all['Svansslag'])tips.push('Stå inte bakom Nidhögg – svansen slår allt i en kon bakom henne. Stå på sidan.');
 if(all['Eldandning'])tips.push('Eldandningen går mot den som står längst bort – låt en spelare ta den långt från gruppen.');
 if(all['Eldpentagram']||all['Grön slime'])tips.push('Gå ut ur elden och slemmet direkt – skadan tickar varje halv sekund.');
 if(ds.some(d=>/klor/i.test(d.c)))tips.push('Tanken dog av Brännande klor. Byt tank (Hån) innan stackarna når gränsen.');
 if(!tips.length&&r.res!=='Seger')tips.push('Ingen tydlig miss – mer skada eller bättre helning behövs. Kolla mätaren (K).');
 if(tips.length)pnlB.append(H3('Tips till nästa försök'),...tips.map(t=>Pp('• '+t,'small')))};
{const _mn=PANELS.meny;PANELS.meny=T2=>{_mn(T2);try{const grids=[...pnlB.querySelectorAll('.mg')];const v=grids.find(g2=>g2.textContent==='Verktyg');const grid=v&&v.nextElementSibling;if(grid){
 grid.append(el('button',{type:'button',className:'mt',on:()=>{closePnl();hrWipeSel=0;openPnl('hrwipe')}},el('i',{textContent:'🧾'}),el('span',{textContent:'Raid-analys'})),
  el('button',{type:'button',className:'mt',on:()=>{closePnl();hrBtn.hidden=false;hrPopToggle(true)}},el('i',{textContent:'📣'}),el('span',{textContent:'Raidverktyg'})))}}catch(e){}}}

/* ---------- 1: välj svårighetsgrad för Nidhögg ---------- */
PANELS.hrdf=T2=>{T2.textContent='Nidhögg · svårighetsgrad';const cur=hrDf(),busy=DR.lead?(DR.ph>0||DR.dd):true;
 pnlB.append(Pp(DR.lead?(busy?'Du kan bara byta när Nidhögg inte är i strid.':'Du leder raiden och väljer svårighetsgrad.'):'Bara raidens ledare (den som varit längst i zonen) kan välja.'));
 HRD.forEach((d,i)=>{const lines=[i===0?'Grundmekanikerna och Ragnarök-vrål som ska avbrytas var 24:e s.':i===1?'×2 liv, ×1,3 skada. Lila soak-cirklar (minst 2 spelare), svansslag bakom henne, avbryt var 15:e s, byt tank vid ×5. Raseri efter 7 min.':'×3,5 liv, ×1,7 skada. Soak med 3 spelare (två cirklar i stora grupper), svansslag var 9:e s, avbryt var 10:e s (kräver turordning), byt tank vid ×4. Raseri efter 6 min.'];
  pnlB.append(el('div',{className:'card',style:'margin-top:8px;padding:8px;border:1px solid '+d.c+'66;border-radius:8px'},el('b',{textContent:d.n,style:'color:'+d.c}),Pp(lines[0],'small'),
   Bt(i===cur?'Vald':'Välj '+d.n,()=>{if(!DR.lead||busy)return;DR.df=i;drReset(drPlayers().length);msg('Nidhögg: '+d.n);renderPnl()},i===cur?'gold':'',!DR.lead||busy||i===cur)))});
 pnlB.append(Pp('Heroisk och Mytisk ger mer loot, fler orber och titlarna Drakdräparen och Mytisk drakdräpare.','small','margin-top:8px'))};
{const _a=act10;act10=function(){const r=_a();if(r)return r;if(hero&&Z&&Z.z==='drake'&&Z.safe&&Math.hypot(P.x/T-Z.safe.x,P.y/T-Z.safe.y)<Z.safe.r+1.5)return{k:'v10',l:'Svårighetsgrad · '+HRD[hrDf()].n,f:()=>openPnl('hrdf')};return r}}

/* =================== Själaslukaren: 90-sekunderscykel, blodsugning, smittat blod, vansinne, ormyngel och giftblod =================== */
RB[2].adds=0;RB[0].hp=9.3; /* Gravvaktaren: ~1,5–2 min för 5 (Robin 06:04) */ RB[1].hp=11.1; /* Frostdrottningen ~240 000 (Robin 06:55) */RB[2].hp=13; /* Själaslukaren ~280 000 (Robin 11:06) */RB[3].hp=56;
const HK={t0:0,seen:new Set(),drain:0,pb:0,pbTk:3,cb:0,cbTk:1,ins:0,insTk:0,clouds:[],sons:[],warned:0,on:0};
const hkB=()=>typeof RA!=='undefined'?RA.bs.find(b=>b.i===2):null;
// ledaren: tider räknas per strid
{const _l=raLead;raLead=function(dt,ps){_l(dt,ps);try{const b=hkB();if(!b){RA.hk=null;return}const h=RA.hk=RA.hk||{el:0,sip:45,cb:10,ins:22,son:6,w:0};const alive=ps.filter(p=>!p.dead);if(b.gvDie)return;h.el+=dt;
  const ev=(k,o)=>{if(typeof hrEv==='function')hrEv(k,Object.assign({t:4},o))};
  h.sip-=dt;if(h.sip<=5&&!h.w){h.w=1;ev('hkw',{})}if(h.sip<=0){h.sip=90;h.w=0;ev('hks',{})}
  h.cb-=dt;if(h.cb<=0&&alive.length){h.cb=14;const p=alive[Math.random()*alive.length|0];ev('hkc',{ids:[String(p.id)]})}
  h.ins-=dt;if(h.ins<=0&&alive.length>1){h.ins=25;const nt=alive.filter(p=>p.ro!=='tank'),pl=nt.length?nt:alive,tg=pl[Math.random()*pl.length|0];ev('hki',{ids:[String(tg.id)]})}
  h.son-=dt;if(h.son<=0){h.son=20;for(let j=0;j<2;j++){const a=Math.random()*6.28;ev('hko',{x:Math.round(20.5*T+Math.cos(a)*11*T),y:Math.round(20.5*T+Math.sin(a)*11*T)})}}
 }catch(e){}}}
// blodsugningens resultat: ledaren läker eller skadar bossen
const hkSipSeen=new Map(); /* Blodsugning: ett kast-id får bara verka en gång (J1-01) */
function hkSiphonResult(pois,id){const b=hkB();if(!b)return;if(id){const now=performance.now();if(hkSipSeen.has(id))return;for(const [k,t] of hkSipSeen)if(now-t>120000)hkSipSeen.delete(k);hkSipSeen.set(id,now)}if(pois)b.hp-=b.mhp*.08;else b.hp=Math.min(b.mhp,b.hp+b.mhp*.12)}
let hkOn=0;function hkNet(){if(hkOn||!room||!room.on)return;hkOn=1;try{
 room.on('hksr',m=>{if(m.sameTab||!RA.lead||!Z||!(Z.z==='raid'&&Z.rtorch))return;if(!n1Ok(m,'hksr',0,1))return;hkSiphonResult(!!(m.data&&m.data.p),m.data&&m.data.id)},()=>{});
 room.on('hkcb',m=>{if(m.sameTab||!Z||!(Z.z==='raid'&&Z.rtorch)||!m.data||String(m.data.to)!==String(myLab))return;if(!HK.cb){HK.cb=20;HK.cbTk=1;msg('Smittat blod sprider sig till dig! Gå bort från de andra')}else HK.cb=20},()=>{});
 room.on('hkih',m=>{if(m.sameTab||!Z||!(Z.z==='raid'&&Z.rtorch)||!m.data||String(m.data.to)!==String(myLab))return;if(!n1Ok(m,'hkih',1000,0,300))return;if(typeof hrTrue==='function')hrTrue(.05,'Vansinnig allierad',false)},()=>{});
 room.on('hkcl',m=>{if(m.sameTab||!Z||!(Z.z==='raid'&&Z.rtorch)||!m.data)return;HK.clouds.push({x:num(m.data.x),y:num(m.data.y),t:15})},()=>{})}catch(e){}}
function hkCloud(x,y){HK.clouds.push({x,y,t:15});if(room)room.emit('hkcl',{x:Math.round(x),y:Math.round(y)}).catch(()=>{})}
// varje klient
function hkTick(dt){if(!hero||!Z||!(Z.z==='raid'&&Z.rtorch)){HK.on=0;HK.clouds=[];HK.sons=[];HK.cb=0;HK.ins=0;HK.drain=0;if(LKF&&LKF.ins)LKF=lkFull();return}hkNet();
 const m2=typeof RAM!=='undefined'?RAM[2]:null,act=!!(m2&&!m2.dead);if(act&&!HK.on){HK.on=1;HK.t0=performance.now()}if(!act)HK.on=0;
 const h=typeof hrState==='function'?hrState():null;
 if(h)for(const e of h.ev){if(!/^hk/.test(e.k)||HK.seen.has(e.i))continue;HK.seen.add(e.i);if(HK.seen.size>200)HK.seen=new Set([...HK.seen].slice(-100));
  if(e.k==='hkw'){msg('Själaslukaren förbereder Blodsugning! Hämta giftblod från ormarnas moln')}
  else if(e.k==='hks'){try{hkSipBots(e.i)}catch(err){}if(P.dead>0)continue;const pois=HK.pb>0;if(RA.lead)hkSiphonResult(pois,e.i);else if(room)room.emit('hksr',{p:pois?1:0,id:e.i}).catch(()=>{});
   P.db.stun={t:8,dps:0,tk:.5};if(pois){pop(P.x,P.y-110,'Giftblodet skadar Själaslukaren!','#ff6a6a')}else{HK.drain=8;pop(P.x,P.y-110,'Blodsugning! Bossen läker av dig','#7dff6a')}}
  else if(e.k==='hkc'){try{hkCbBot(e.ids)}catch(err){}if(e.ids.includes(String(myLab))&&P.dead<=0){HK.cb=20;HK.cbTk=1;if(typeof hrTrue==='function')hrTrue(.1,'Smittat blod',false);msg('Smittat blod! Håll avstånd från gruppen')}}
  else if(e.k==='hki'){try{hkMad(e.ids[0])}catch(err){}if(e.ids.includes(String(myLab))&&P.dead<=0){HK.ins=10;HK.insTk=1;LKF=lkFull();msg('Själaslukaren tar över ditt sinne!')}else{const q=peers.get(e.ids[0]);if(q)msg((q.n||'Någon')+' har drabbats av vansinne · håll er undan!')}}
  else if(e.k==='hko'){const mm=mkMobFrom(9,60,e.x,e.y,{local:1});mm.tint='#5aa04a';mm.mhp*=6*(DIFF[RA.df||0]||DIFF[0]).hp;mm.hp=mm.mhp;mm.dmg*=1.5;mm.hkSon=1;mobs.push(mm);HK.sons.push(mm)}}
 // döda ormar lämnar giftmoln
 for(const s of HK.sons)if((s.dead||s.hp<=0)&&!s._cl){s._cl=1;hkCloud(s.x,s.y);msg('Ett giftmoln bildas · gå in i det för att få Giftblod')}HK.sons=HK.sons.filter(s=>!s._cl&&mobs.includes(s));
 for(const c of HK.clouds)c.t-=dt;HK.clouds=HK.clouds.filter(c=>c.t>0);
 if(P.dead<=0)for(const c of HK.clouds)if(Math.hypot(P.x-c.x,(P.y-c.y)/.62)<70){if(HK.pb<=0)msg('Du har Giftblod i 60 s · skyddar mot Blodsugning');HK.pb=60;break}
 // giftblod: naturskada var 3:e sekund
 if(HK.pb>0){HK.pb-=dt;HK.pbTk-=dt;if(HK.pbTk<=0){HK.pbTk=3;if(P.dead<=0&&typeof hrTrue==='function')hrTrue(.02,'Giftblod',false)}}
 // blodsugning dränerar liv varje sekund
 if(HK.drain>0){const before=HK.drain;HK.drain-=dt;if(Math.floor(before)!==Math.floor(HK.drain)&&P.dead<=0&&typeof hrTrue==='function')hrTrue(.06,'Blodsugning',true)}
 // smittat blod: tick varje sekund och kan hoppa till andra i närheten
 if(HK.cb>0){HK.cb-=dt;HK.cbTk-=dt;if(HK.cbTk<=0){HK.cbTk=1;if(P.dead<=0&&typeof hrTrue==='function')hrTrue(.02,'Smittat blod',false);
   for(const q of peers.values())if(q.z===Z.z&&!q.dead&&!q.bot&&!q.dummy&&Math.hypot(q.x-P.x,q.y-P.y)<90&&Math.random()<.25&&room)room.emit('hkcb',{to:q.id}).catch(()=>{})}if(P.dead>0)HK.cb=0}
 // vansinne: du styrs av bossen, går mot närmaste allierade och slår dem
 if(HK.ins>0){HK.ins-=dt;P.db.stun={t:.2,dps:0,tk:.5};let best=null,bd=1e9;for(const q of peers.values()){if(q.z!==Z.z||q.dead||q.dummy||!Number.isFinite(q.x)||!Number.isFinite(q.y))continue;const d=Math.hypot(q.x-P.x,q.y-P.y);if(d<bd){bd=d;best=q}}
  if(best){const d=bd||1;if(d>50){const nx=P.x+(best.x-P.x)/d*150*dt,ny=P.y+(best.y-P.y)/d*150*dt;if(!blocked(nx,ny,12)){P.x=nx;P.y=ny}}P.face=Math.atan2(best.y-P.y,best.x-P.x);HK.insTk-=dt;if(d<70&&HK.insTk<=0){HK.insTk=1.2;P.swing=.27;P.swc++;const bb=best.bot?BOTS.find(x=>x.id===best.id):null;if(bb){try{hkBotDmg(bb,bb.mhp*.05,'Vansinne')}catch(err){}}else if(room)room.emit('hkih',{to:best.id}).catch(()=>{})}}
  if(HK.ins<=0||P.dead>0){HK.ins=0;LKF=lkFull();if(P.db.stun&&P.db.stun.t<=.25)delete P.db.stun;msg('Du är fri från vansinnet')}}}
function stormBoltSafe(a,b,c){try{const pts=[],n=8;for(let k=0;k<=n;k++){const t=k/n;pts.push([a.x+(b.x-a.x)*t+(k&&k<n?(Math.random()-.5)*18:0),a.y-30+(b.y-a.y-20)*t])}bolts.push({pts,t:.45});fxAdd({k:'beam',x1:a.x,y1:a.y-30,x2:b.x,y2:b.y-40,c,t:.6,m:.6})}catch(e){}}
// bossens raseri: 5 % liv och efter 10 minuter
function hkMul(b){if(!b||b.i!==2)return 1;let m=1;const hp=b.hp!=null?b.hp:b.h,mhp=b.mhp||b.m;if(mhp&&hp<mhp*.05)m*=1.6;return m}
{const _u=update;update=function(dt,now){_u.apply(this,arguments);try{hkTick(dt||0)}catch(e){repErr&&repErr('hkTick '+e.message,'')}}}
// giftmoln och vansinne syns
{const _f=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_f(x0,x1,y0,y1,tm);if(!Z||!(Z.z==='raid'&&Z.rtorch))return;try{for(const c of HK.clouds){const a=Math.min(1,c.t/2,(15-c.t)*3);g.save();g.globalAlpha=a*.75;const gr=g.createRadialGradient(c.x,c.y,6,c.x,c.y,70);gr.addColorStop(0,'rgba(140,255,90,.8)');gr.addColorStop(.6,'rgba(70,170,40,.5)');gr.addColorStop(1,'rgba(30,90,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(c.x,c.y,70,44,0,0,7);g.fill();
 for(let k=0;k<5;k++){const bp=(tm*.6+k*.2)%1;g.strokeStyle='rgba(200,255,160,'+(1-bp)*.8+')';g.lineWidth=1.4;g.beginPath();g.arc(c.x+Math.cos(k*2.1+c.x)*30,c.y+Math.sin(k*1.7)*16-bp*30,3+bp*4,0,7);g.stroke()}g.restore()}}catch(e){}}}
{const _fl=fixLook;fixLook=function(l){const o=_fl(l);if(l&&l.ins)o.ins=1;return o}}
{const _lf=lkFull;lkFull=function(){const o=_lf.apply(this,arguments);if(HK.ins>0)o.ins=1;return o}}
{const _dh2=drawHero2;drawHero2=function(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){if(lk&&lk.ins&&!dead){g.save();g.translate(x,y);g.globalCompositeOperation='lighter';g.globalAlpha=.6+.25*Math.sin(tm*6);g.drawImage(spr('#ff2a2a'),-80,-180,160,200);g.restore();g.save();g.translate(x,y);g.scale(2,2);try{return _dh2.call(this,0,0,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref)}finally{g.restore()}}return _dh2.apply(this,arguments)}}
{const _dwH=drawWeather;drawWeather=function(){_dwH.apply(this,arguments);try{if(!hero||!Z||!(Z.z==='raid'&&Z.rtorch))return;const lines=[];if(HK.pb>0)lines.push(['Giftblod '+Math.ceil(HK.pb)+' s','#9aff6a']);if(HK.cb>0)lines.push(['Smittat blod '+Math.ceil(HK.cb)+' s','#ff6a7a']);if(HK.ins>0)lines.push(['Vansinne '+Math.ceil(HK.ins)+' s','#d08aff']);
 {const st=typeof raState==='function'?raState():null;if(st&&st.bs&&st.bs.length){const o=raSolo();if(o.a>1)lines.push([o.a>2?'För få spelare: bossen tar 75 % mindre skada och slår 2,5× hårdare':'Bara två: bossen tar 50 % mindre skada och slår 1,6× hårdare','#ff9a4a'])}}if(HK.on&&RA.hk){const s=Math.max(0,Math.ceil(RA.hk.sip));lines.push(['Blodsugning om '+s+' s','#ffb0b0'])}
 g.save();g.font='800 13px Cinzel,serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000';lines.forEach(([t,c],i)=>{const y=132+i*18;g.strokeText(t,W/2,y);g.fillStyle=c;g.fillText(t,W/2,y)});g.restore()}catch(e){}}}

