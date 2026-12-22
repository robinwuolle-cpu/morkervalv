/* Mörkervalv · gmpanel — GM-panel (Performance & Administration Update steg 6)
   Bygger vidare på befintligt GM-system, inget parallellt:
   - Behörighet: isAdmin() (canGM via meta/admins i firebase-bridge, eller
     uid i meta/admins-listan ADMU) — samma grind som Admin-panelen,
     /invasion, /drop, GM Island och botarna. Panelen, menyknappen och
     /gm-kommandot finns bara för admins; varje åtgärd kontrollerar igen.
   - Åtgärder mot andra spelare återanvänder befintliga adm-kommandon
     (kalla/kick/läk/guld/nivå via RTDB-rummet 'adm', mottagaren kräver
     avsändare i ADMU) och /invasion-belöningarna (gminv-dokument som
     mottagaren applicerar idempotent). Nya åtgärder som kräver äkta
     serverstöd (mute/ban/unban, teleportera andra till en punkt,
     föremål/mount/titel/EXP till andra, global invasionsstart/stopp)
     visas som låsta knappar och aktiveras INTE — se
     design/GM-SERVER-PLAN.md för exakt vad som krävs i Firebase.
   - Alla administrativa åtgärder loggas i gmlogg/ (samma mönster som
     gminv: uid, tid, mål, åtgärd) plus en lokal lista i Verktyg-fliken.
   - Destruktiva åtgärder kräver två tryck (Säker? Tryck igen).
   - Inget för vanliga spelare ändras: ingen ny HUD, ingen synk, ingen
     balans. Monster-/Spell-editorn ändrar bara GM:ens egen klient
     (lokalt testläge, sparas aldrig, syns aldrig för andra).
   Laddas sist, efter js/demoner.js (gmInvasion) och js/11-start.js. */
(function(){
'use strict';
const GMP={tab:'spelare',sel:null,confirm:'',log:[],wx:null,simT:3,simLv:0,loot:null,combat:null,
 frameMs:16.7,frameWorst:0,frameWin:0,mtOrig:null,abOrig:null,ann:''};
const adm=()=>typeof isAdmin==='function'&&isAdmin();
const esc=s=>clean(String(s==null?'':s)).slice(0,60);
/* ---------- auditlogg: gmlogg/ som gminv-mönstret ---------- */
function gmLog(cmd,target,extra){
 const now=Date.now(),e=Object.assign({t:now,gm:typeof uid!=='undefined'?uid:null,
  gmName:hero?hero.name:'GM',cmd,target:target||'',targetUid:'',hid:''},extra||{});
 GMP.log.unshift(e);if(GMP.log.length>40)GMP.log.pop();
 if(typeof db!=='undefined'&&db&&typeof uid!=='undefined'&&uid){
  try{db.doc('gmlogg/'+now+'_'+Math.random().toString(36).slice(2,8)).set(e).catch(()=>{})}catch(_){}}
 return e}
window.__gmLog=gmLog; /* probe */
/* två-trycks-bekräftelse för destruktivt (samma mönster som Släng) */
function cfBtn(key,label,fn,cls){
 const ask=GMP.confirm===key;
 return Bt(ask?'Säker? Tryck igen':label,()=>{if(!adm())return;
  if(!ask){GMP.confirm=key;renderPnl();setTimeout(()=>{if(GMP.confirm===key){GMP.confirm='';if(pnlK==='gmp')renderPnl()}},3500);return}
  GMP.confirm='';fn()},ask?'red':cls)}
const lockBtn=label=>Bt('🔒 '+label,null,'',true);
const grid=(...b)=>el('div',{className:'grid',style:'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))'},...b);
const peerList=()=>[...peers.values()].filter(q=>!q.bot).sort((a,b)=>(a.z===Z.z?0:1)-(b.z===Z.z?0:1)||String(a.n).localeCompare(String(b.n),'sv'));
const selPeer=()=>GMP.sel?peers.get(GMP.sel)||null:null;
/* ---------- frame-tid för Prestanda (billig EMA, bara mätning) ---------- */
if(typeof perfTick==='function'){const _pt=perfTick;perfTick=function(rdt){
 if(rdt>0&&rdt<1){const ms=rdt*1000;GMP.frameMs=GMP.frameMs*.95+ms*.05;
  GMP.frameWin+=rdt;if(ms>GMP.frameWorst)GMP.frameWorst=ms;
  if(GMP.frameWin>2){GMP.frameWin=0;GMP.frameWorst=ms}}
 return _pt(rdt)}}
/* ---------- lokalt väderoverride (bara GM:ens egen vy) ---------- */
if(typeof weather==='function'){const _wx=weather;weather=function(){
 if(GMP.wx&&adm())return GMP.wx==='klart'?null:{k:GMP.wx,storm:GMP.wx==='sand'?1:0};
 return _wx()}}
/* ---------- spawn: lokala testmonster (ingen XP, ingen synk) ---------- */
function gmSpawn(t,n,boss,name){
 if(!adm()||!hero||!Z)return 0;let made=0;
 for(let i=0;i<n;i++){const a=Math.random()*6.28,r=170+Math.random()*90;
  const x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;
  if(typeof blocked==='function'&&blocked(x,y,24))continue;
  const m=mkMobFrom(t,Math.max(1,hero.lvl),x,y,{local:1,boss:boss?1:undefined,rare:name||undefined});
  m.gmSpawn=1;m.xp=0;m.rewarded=1;m.aggro=1;m.night=0;mobs.push(m);made++}
 if(made){msg('GM: spawnade '+made+' '+(name||MT[t].n)+' (lokalt test, ingen XP)');
  gmLog('spawn',name||MT[t].n,{n:made,boss:boss?1:0,z:Z.z})}
 else msg('GM: hittade ingen fri mark att spawna på');
 return made}
function gmClearSpawn(){
 const before=mobs.length;mobs=mobs.filter(m=>!m.gmSpawn);
 msg('GM: tog bort '+(before-mobs.length)+' lokala testmonster');
 gmLog('spawn-clear','',{n:before-mobs.length,z:Z?Z.z:''});renderPnl()}
/* ================= flik: Spelare ================= */
function tabSpelare(){
 const q=selPeer();
 pnlB.append(H3('Online nu ('+(peerList().length+1)+' inkl. dig)'),
  Pp('Spelare i andra zoner syns också. Inspektera öppnar den vanliga inspektionsvyn.','small'));
 const rows=[LI(hero.name+' (du)','Nivå '+hero.lvl+' '+CL[hero.cls].n+' · '+(ZN[Z.z]||Z.z)+(P.dead>0?' · död':''),'#4ad0ff')];
 for(const p of peerList()){
  const sub='Nivå '+p.l+' '+(CL[p.c]?CL[p.c].n:p.c)+' · '+(ZN[p.z]||p.z)+' · '+Math.round((p.hp||0)*100)+' % liv'+
   (p.dead?' · död':'')+(p.gn?' · '+p.gn:'')+(ADMU.has(p.by)?' · ADMIN':'');
  rows.push(LI(p.n,sub,p.z===Z.z?'#9fe39a':'#8fd0ff',
   Bt(GMP.sel===p.id?'Vald':'Välj',()=>{GMP.sel=p.id;GMP.confirm='';renderPnl()},GMP.sel===p.id?'gold':'')))}
 pnlB.append(el('div',{className:'list'},...rows));
 pnlB.append(H3('Du själv'),grid(
  Bt(P.dead>0?'Återuppliva mig':'Läk mig fullt',()=>{if(!adm())return;
   if(P.dead>0){respawn();msg('GM: återupplivad')}else{P.hp=S.mhp;P.mp=S.mmp;msg('GM: läkt fullt')}
   gmLog('self-heal',hero.name);renderPnl()},'gold'),
  Bt('Gudläge: '+(P.god?'på':'av'),()=>{if(!adm())return;P.god=!P.god;msg('Odödlig: '+(P.god?'på':'av'));gmLog('god',hero.name,{on:P.god?1:0});renderPnl()}),
  Bt('Fart ×'+(typeof admSpeed!=='undefined'?admSpeed:1),()=>{if(!adm())return;
   const n=(typeof admSpeed!=='undefined'?admSpeed:1)%5+1;admCmd('fart',String(n));gmLog('speed',hero.name,{n});renderPnl()}),
  Bt('Teleportera till Kronstad',()=>{if(!adm())return;closePnl();travel('stad');gmLog('tp-self','Kronstad')}),
  Bt('GM Island',()=>{if(!adm())return;closePnl();travel('gmo')}),
  Bt('Botar',()=>{if(!adm())return;openPnl('gmbot')}),
  Bt(FAKE.length?'Ta bort låtsasspelare ('+FAKE.length+')':'👥 Summon 25 låtsasspelare',()=>{if(!adm())return;if(FAKE.length)fakeClear();else fakeSummon(25);closePnl()},'gold')));
 if(!q){pnlB.append(Pp('Välj en spelare ovan för åtgärder mot spelaren.','small'));return}
 pnlB.append(H3('Vald spelare: '+q.n),
  kv([['Nivå / klass',q.l+' / '+(CL[q.c]?CL[q.c].n:q.c)],['Zon',ZN[q.z]||q.z],
   ['Liv',Math.round((q.hp||0)*100)+' %'+(q.dead?' (död)':'')],['Klan',q.gn||'ingen'],
   ['Gearscore',(q.iv&&q.iv.gs)||0],['Admin',ADMU.has(q.by)?'ja':'nej']]),
  grid(
   Bt('Inspektera karaktär',()=>{inspSel=q.id;inspTab='char';openPnl('pinsp')},'gold'),
   Bt('Teleportera till spelaren',()=>{if(!adm())return;closePnl();admCmd('tp',q.n);gmLog('tp-to',q.n,{targetUid:q.by||''})}),
   cfBtn('summon','Teleportera spelaren till mig',()=>{admCmd('kalla',q.n);gmLog('summon',q.n,{targetUid:q.by||'',z:Z.z});renderPnl()}),
   Bt('Läk spelaren',()=>{if(!adm())return;admCmd('läk',q.n);gmLog('heal',q.n,{targetUid:q.by||''})}),
   Bt('Ge 1 000 guld',()=>{if(!adm())return;admCmd('guld','1000 '+q.n);gmLog('gold',q.n,{targetUid:q.by||'',n:1000})}),
   cfBtn('kick','Kicka spelaren',()=>{admCmd('kick',q.n);gmLog('kick',q.n,{targetUid:q.by||''});renderPnl()},'red'),
   ADMU.has(q.by)
    ?cfBtn('unadm','Ta bort admin',()=>{admSetList(false,q);gmLog('admin-remove',q.n,{targetUid:q.by||''});renderPnl()},'red')
    :cfBtn('adm','Gör till admin',()=>{admSetList(true,q);gmLog('admin-add',q.n,{targetUid:q.by||''});renderPnl()},'gold')),
  H3('Demoninvasion (befintliga /invasion)'),
  grid(
   Bt('Invasion: status',()=>window.gmInvasion&&gmInvasion('status',q.n)),
   cfBtn('invgrant','Invasion: ge demonhund + titel',()=>{window.gmInvasion&&gmInvasion('grant',q.n);renderPnl()},'gold'),
   Bt('Invasion: +5 poäng',()=>window.gmInvasion&&gmInvasion('add',q.n,5)),
   Bt('Invasion: −5 poäng',()=>window.gmInvasion&&gmInvasion('remove',q.n,5)),
   cfBtn('invrevoke','Invasion: återkalla allt',()=>{window.gmInvasion&&gmInvasion('revoke',q.n);renderPnl()},'red')),
  H3('Kräver serverstöd (ej aktiverat)'),
  Pp('Mute/ban/unban, återuppliva en annan spelare och teleportera en annan spelare till en vald punkt kan inte göras säkert med bara en klientflagga. Knapparna är låsta tills Cloud Functions + Firebase-regler finns — se design/GM-SERVER-PLAN.md.','small'),
  grid(lockBtn('Mute spelaren'),lockBtn('Ban spelaren'),lockBtn('Unban spelaren'),
   lockBtn('Återuppliva spelaren'),lockBtn('Teleportera spelaren till punkt…')))}
/* ================= flik: Värld ================= */
function tabVarld(){
 const invZ=typeof evZone==='function'?evZone():null,invA=typeof evOn==='function'&&evOn();
 const leftMs=typeof invLeftMs==='function'?invLeftMs():Math.max(0,(30-(Date.now()/6e4)%60)*6e4);
 const wb=typeof worldBoss==='function'?worldBoss():null;
 const perZone={};for(const p of peerList())perZone[p.z]=(perZone[p.z]||0)+1;
 const wx=typeof weather==='function'?weather():null;
 pnlB.append(H3('Världen just nu'),
  kv([['Din zon',(ZN[Z.z]||Z.z)+' · '+mobs.filter(m=>!m.dead).length+' levande monster här'],
   ['Demoninvasion',invA?(ZN[invZ]||invZ)+' · '+Math.ceil(leftMs/6e4)+' min kvar':'ingen just nu (varje heltimme, 30 min)'],
   ['Världsboss',wb?'Jättedraken i '+(ZN[wb.z]||wb.z):'ingen aktiv'],
   ['Väder här',(wx?wx.k:'klart')+(GMP.wx?' (ditt lokala override)':'')],
   ['Klocka',new Date().toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'})]]),
  H3('Aktiva zoner (spelare per zon)'),
  el('div',{className:'list'},
   LI(ZN[Z.z]||Z.z,'du är här'+(perZone[Z.z]?' · '+perZone[Z.z]+' andra spelare':''),'#9fe39a'),
   ...Object.keys(perZone).filter(z=>z!==Z.z).sort().map(z=>
    LI(ZN[z]||z,perZone[z]+' spelare','#8fd0ff',
     Bt('Res dit',()=>{if(!adm())return;closePnl();travel(z);gmLog('tp-zone',ZN[z]||z)})))),
  H3('Spawna monster (lokalt test hos dig)'),
  Pp('Spawnade monster syns bara hos dig, ger ingen XP och försvinner vid zonbyte. Nivå = din nivå ('+hero.lvl+').','small'),
  grid(...MT.map((m,t)=>Bt(m.n+' ×5',()=>{gmSpawn(t,5,false);renderPnl()}))),
  grid(Bt('Boss: Demon ×1',()=>{gmSpawn(3,1,true,'Testboss');renderPnl()},'gold'),
   Bt("Boss: Mal'Zareth (lokal)",()=>{gmSpawn(3,1,true,"Mal'Zareth");renderPnl()},'gold'),
   Bt('Testdemoner ×10',()=>{gmSpawn(3,10,false,'Testdemon');renderPnl()}),
   cfBtn('clrspawn','Ta bort testmonster',gmClearSpawn,'red')),
  H3('Demoninvasion'),
  grid(
   Bt('Res till invasionszonen',()=>{if(!adm()||!invZ)return;closePnl();travel(invZ);gmLog('tp-invasion',ZN[invZ]||invZ)},'gold',!invA),
   Bt('Spawna testdemoner här',()=>{gmSpawn(3,10,false,'Testdemon');renderPnl()}),
   lockBtn('Starta invasion globalt'),lockBtn('Avsluta invasion globalt')),
  Pp('Invasionen styrs av klockan (deterministisk zon per timme, samma för alla). Att starta/stoppa den globalt kräver serverstöd — låst tills vidare, se design/GM-SERVER-PLAN.md. Testdemoner ovan är lokala.','small'),
  H3('Världshändelser & annonsering'),
  grid(Bt('Res till världsbossen',()=>{if(!adm()||!wb)return;closePnl();travel(wb.z)},'',!wb),
   Bt('Öppna världskartan',()=>{mapTab='varld';openPnl('map')})));
 const ann=el('input',{type:'text',placeholder:'Annons till alla spelare…',maxLength:160,
  style:'width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #6b5230;background:#17100c;color:#f2e3c2'});
 ann.value=GMP.ann;ann.addEventListener('input',()=>GMP.ann=ann.value);
 pnlB.append(ann,el('div',{className:'row'},cfBtn('ann','📢 Skicka annons till alla',()=>{
   const t=esc(GMP.ann);if(!t){msg('Skriv en annons först');return}
   admCmd('ann',t);gmLog('announce','*',{text:t});GMP.ann='';renderPnl()},'gold')),
  H3('Väder & tid (lokalt override, bara din vy)'),
  grid(...[['','Auto (spelets väder)'],['klart','Klart'],['regn','Regn'],['sno','Snö'],
    ['dimma','Dimma'],['aska','Askregn'],['sand','Sandstorm'],['bubblor','Bubblor'],['vind','Vind']]
   .map(([k,n])=>Bt(n,()=>{if(!adm())return;GMP.wx=k||null;gmLog('weather-local',n);renderPnl()},
    (GMP.wx||'')===k?'gold':''))),
  Pp('Vädret är deterministiskt per zon/tid för alla spelare; override här ändrar bara vad du ser, för test. Global väder-/tidkontroll kräver serverstöd.','small'))}
/* ================= flik: Belöningar ================= */
function tabBeloning(){
 const q=selPeer();
 pnlB.append(H3('Till dig själv'),
  grid(
   Bt('+1 000 guld',()=>{if(!adm())return;hero.gold+=1000;dirty=1;msg('+1 000 guld');gmLog('reward-self-gold',hero.name,{n:1000});renderPnl()}),
   Bt('+10 000 guld',()=>{if(!adm())return;hero.gold+=10000;dirty=1;msg('+10 000 guld');gmLog('reward-self-gold',hero.name,{n:10000});renderPnl()}),
   Bt('+500 ära',()=>{if(!adm())return;hero.honor+=500;dirty=1;msg('+500 ära');gmLog('reward-self-honor',hero.name,{n:500});renderPnl()}),
   Bt('+10 orber',()=>{if(!adm())return;gainMat('orb',10);dirty=1;msg('+10 orber');gmLog('reward-self-orb',hero.name,{n:10});renderPnl()}),
   Bt('EXP +10 % av nivån',()=>{if(!adm())return;const x=Math.round(need(Math.min(59,hero.lvl))*.1);gainXp(x);dirty=1;msg('+'+x+' EXP');gmLog('reward-self-xp',hero.name,{n:x});renderPnl()}),
   Bt('Nivå +1',()=>{if(!adm())return;if(hero.lvl<60){hero.lvl++;hero.xp=0;recalc();P.hp=S.mhp;P.mp=S.mmp;dirty=1;msg('Nivå '+hero.lvl)}gmLog('reward-self-lvl',hero.name,{n:hero.lvl});renderPnl()}),
   Bt('Legendariskt föremål',()=>{if(!adm())return;admDrop('legendarisk '+(CLW[hero.cls]||['svärd'])[0].toLowerCase()+' '+hero.lvl);gmLog('reward-self-item',hero.name);renderPnl()}),
   Bt('GM Island-förråden',()=>{if(!adm())return;closePnl();travel('gmo')})),
  H3('Riddjur till dig'),
  grid(...Object.keys(MOUNTS).map(k=>Bt(MOUNTS[k].n+(hero.mounts.includes(k)?' ✓':''),()=>{
    if(!adm())return;if(hero.mounts.includes(k)){msg('Du har redan '+MOUNTS[k].n);return}
    hero.mounts.push(k);dirty=1;msg('Nytt riddjur: '+MOUNTS[k].n);gmLog('reward-self-mount',hero.name,{mount:k});renderPnl()},
    hero.mounts.includes(k)?'gold':''))),
  H3('Titlar till dig'),
  grid(...Object.keys(TI).map(k=>Bt(TI[k].t+(hero.unl.includes('ti:'+k)?' ✓':''),()=>{
    if(!adm())return;if(hero.unl.includes('ti:'+k)){msg('Titeln är redan upplåst');return}
    hero.unl.push('ti:'+k);dirty=1;msg('Titel upplåst: '+TI[k].t);gmLog('reward-self-title',hero.name,{title:k});renderPnl()},
    hero.unl.includes('ti:'+k)?'gold':''))));
 const drop=el('input',{type:'text',placeholder:'Föremål via /drop, t.ex. legendarisk yxa 30 eller järnmalm 50',maxLength:80,
  style:'width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #6b5230;background:#17100c;color:#f2e3c2'});
 pnlB.append(H3('Skapa föremål/material (befintliga /drop)'),drop,
  el('div',{className:'row'},Bt('Skapa åt mig',()=>{if(!adm())return;const v=drop.value.trim();
   if(!v){msg('Skriv vad som ska skapas');return}admDrop(v);gmLog('reward-self-drop',hero.name,{text:esc(v)})},'gold')));
 if(!q){pnlB.append(Pp('Välj en spelare i Spelare-fliken för belöningar till en annan spelare.','small'));return}
 pnlB.append(H3('Till vald spelare: '+q.n),
  Pp('Guld/nivå går via befintliga adm-kommandon, invasionsbelöningar via gminv-dokument (fungerar även offline). Allt loggas i gmlogg.','small'),
  grid(
   Bt('Ge 1 000 guld',()=>{if(!adm())return;admCmd('guld','1000 '+q.n);gmLog('gold',q.n,{targetUid:q.by||'',n:1000})}),
   Bt('Ge 10 000 guld',()=>{if(!adm())return;admCmd('guld','10000 '+q.n);gmLog('gold',q.n,{targetUid:q.by||'',n:10000})}),
   cfBtn('lvlup','Sätt nivå +1 ('+Math.min(60,q.l+1)+')',()=>{admCmd('nivå',Math.min(60,q.l+1)+' '+q.n);gmLog('lvl',q.n,{targetUid:q.by||'',n:Math.min(60,q.l+1)});renderPnl()}),
   Bt('Invasion: status',()=>window.gmInvasion&&gmInvasion('status',q.n)),
   cfBtn('invgrant2','Invasion: demonhund + titel',()=>{window.gmInvasion&&gmInvasion('grant',q.n);renderPnl()},'gold')),
  H3('Kräver serverstöd (ej aktiverat)'),
  Pp('Föremål, riddjur, titlar och EXP till en annan spelare måste skrivas av servern (annars kan vem som helst förfalska dem). Låst tills Cloud Functions finns — se design/GM-SERVER-PLAN.md.','small'),
  grid(lockBtn('Ge föremål till spelaren'),lockBtn('Ge riddjur till spelaren'),
   lockBtn('Ge titel till spelaren'),lockBtn('Ge EXP till spelaren')))}
/* ================= flik: Verktyg ================= */
function tabVerktyg(){
 const t=GMP.simT,lv=Math.max(1,Math.min(60,hero.lvl+GMP.simLv));
 pnlB.append(H3('Combat Simulator'),
  Pp('Teoretisk jämförelse med dina nuvarande stats (S) mot ett monster på vald nivå. Antaganden: bara grundattacker, kritisk chans inräknad som snitt, ingen försvarsmildring på din skada, monstrets skada mildras av ditt försvar (def/(def+60)). Träningsdockan i Kronstad mäter verklig DPS.','small'),
  grid(...MT.map((m,i)=>Bt(m.n,()=>{GMP.simT=i;GMP.combat=null;renderPnl()},i===t?'gold':''))),
  grid(...[-10,-5,0,5,10].map(d=>Bt('Nivå '+(d>0?'+':'')+d,()=>{GMP.simLv=d;GMP.combat=null;renderPnl()},GMP.simLv===d?'gold':''))),
  el('div',{className:'row'},Bt('Simulera mot '+MT[t].n+' nivå '+lv,()=>{
   if(!adm())return;const m=mkMobFrom(t,lv,P.x,P.y,{local:1});
   const cd=(CL[hero.cls]&&CL[hero.cls].cd)||.45;
   const dps=S.dmg/cd*(1+(S.crit||0)*.5);
   const ttk=m.mhp/Math.max(1,dps);
   const taken=m.dmg*(1-S.def/(S.def+60))*(1-(S.dodge||0))*(1-(S.block||0)*.7);
   GMP.combat={n:MT[t].n,lv,mhp:Math.round(m.mhp),mdmg:Math.round(m.dmg),dps:Math.round(dps),
    ttk:+ttk.toFixed(1),taken:Math.round(taken),survive:taken>0?Math.round(S.mhp/Math.max(1,taken)):999};
   renderPnl()},'gold'),
   Bt('Träningsdockan (verklig DPS)',()=>openPnl('dummy'))));
 if(GMP.combat){const c=GMP.combat;
  pnlB.append(kv([['Monster',c.n+' nivå '+c.lv],['Monsterliv',c.mhp],['Monsterskada/slag',c.mdmg],
   ['Din teoretiska DPS',c.dps],['Tid att döda',c.ttk+' s'],
   ['Skada du tar/slag',c.taken],['Slag du överlever',c.survive]]))}
 pnlB.append(H3('Monster Editor (lokalt testläge)'),
  Pp('Ändrar monstertypens grundvärden bara i din klient — nya spawns hos dig påverkas, andra spelare och sparad data aldrig. Återställs vid omladdning eller med knappen.','small'));
 if(!GMP.mtOrig)GMP.mtOrig=MT.map(m=>({hp:m.hp,dmg:m.dmg,sp:m.sp,xp:m.xp}));
 pnlB.append(el('div',{className:'list'},...MT.map((m,i)=>LI(m.n,
   'liv '+m.hp+' · skada '+m.dmg+' · fart '+m.sp+' · XP '+m.xp,m.col,
   Bt('Liv ×1,5',()=>{if(!adm())return;m.hp=Math.round(m.hp*1.5);renderPnl()}),
   Bt('Skada ×1,5',()=>{if(!adm())return;m.dmg=Math.round(m.dmg*1.5*10)/10;renderPnl()}),
   Bt('Återställ',()=>{if(!adm())return;Object.assign(m,GMP.mtOrig[i]);renderPnl()})))),
  el('div',{className:'row'},Bt('Återställ alla monster',()=>{if(!adm())return;
   MT.forEach((m,i)=>Object.assign(m,GMP.mtOrig[i]));msg('GM: monstervärden återställda');renderPnl()})));
 pnlB.append(H3('Spell Editor (lokalt testläge)'),
  Pp('Din klass förmågor. Ändringar gäller bara din klient och dina kast, sparas aldrig och syns aldrig för andra.','small'));
 const abs=(AB[hero.cls]||[]);
 if(!GMP.abOrig)GMP.abOrig={};if(!GMP.abOrig[hero.cls])GMP.abOrig[hero.cls]=abs.map(a=>({cd:a.cd,mp:a.mp,m:a.m}));
 pnlB.append(el('div',{className:'list'},...abs.map((a,i)=>LI(a.n,
   'nivå '+a.lvl+' · mana '+a.mp+' · cd '+a.cd+' s'+(a.m?' · ×'+a.m+' skada':''),'#8fd0ff',
   Bt('Cd halverad',()=>{if(!adm())return;a.cd=Math.max(.5,Math.round(a.cd*5)/10);renderPnl()}),
   Bt('Mana 0',()=>{if(!adm())return;a.mp=0;renderPnl()}),
   Bt('Återställ',()=>{if(!adm())return;Object.assign(a,GMP.abOrig[hero.cls][i]);renderPnl()})))),
  el('div',{className:'row'},Bt('Återställ alla förmågor',()=>{if(!adm())return;
   abs.forEach((a,i)=>Object.assign(a,GMP.abOrig[hero.cls][i]));msg('GM: förmågor återställda');renderPnl()}),
   Bt('Öppna spellboken',()=>{spSel=null;openPnl('spb')})));
 pnlB.append(H3('Map Editor'),
  Pp('Kartbyggaren och zonredigeringen är de befintliga editorerna — de byggs inte om här. I live-vy kräver de ?dev=1 (Robins regel v468, kvar 2026-12-14); GM-panelen och övriga adminverktyg syns för admin utan dev. Admin-kravet gäller alltid.','small'),
  grid(Bt('Kartbyggaren',()=>{if(!adm())return;closePnl();const b=$('#bGm');if(b)b.click()}),
   Bt('Redigera zonen',()=>{if(!adm())return;zeToggle(true)}),
   Bt('GM Island',()=>{if(!adm())return;closePnl();travel('gmo')})));
 pnlB.append(H3('Loot Simulator'),
  Pp('Simulerar 1 000 föremål med spelets egen mkItem på din nivå och klass (boost 0,4 som vanlig loot). Inget skapas på riktigt.','small'),
  el('div',{className:'row'},Bt('Simulera 1 000 föremål',()=>{
   if(!adm())return;const dist=[0,0,0,0,0,0];let val=0,score=0,best=null;
   for(let i=0;i<1000;i++){const it=mkItem(hero.lvl,.4,hero.cls);dist[it.r]++;val+=it.v;
    const sc=typeof iScore==='function'?iScore(it):it.v;score+=sc;
    if(!best||sc>best.sc)best={n:it.n,r:it.r,sc:Math.round(sc)}}
   GMP.loot={dist,avgV:Math.round(val/1000),avgS:Math.round(score/1000),best};renderPnl()},'gold')));
 if(GMP.loot){const L=GMP.loot;
  pnlB.append(kv([...RAR.map((r,i)=>[r.n,L.dist[i]+' ('+(L.dist[i]/10)+' %)']),
   ['Snittvärde',L.avgV+' guld'],['Snittpoäng',L.avgS],
   ['Bästa fynd',L.best.n+' ('+RAR[L.best.r].n+', '+L.best.sc+' poäng)']]))}
 const errs=typeof ERRS!=='undefined'?ERRS:[];
 pnlB.append(H3('Error Logger ('+errs.length+' på den här enheten)'),
  errs.length?el('div',{className:'list'},...errs.slice().reverse().slice(0,10).map(e=>
   LI(e.m,new Date(e.t).toLocaleString('sv-SE')+' · '+(e.z||'')+' · '+e.s,'#ff9c9c')))
   :Pp('Inga fel loggade på den här enheten.','small'),
  grid(Bt('Alla felrapporter',()=>openPnl('errs')),
   cfBtn('clrerr','Rensa lokala fel',()=>{try{localStorage.removeItem('mv_err')}catch(_){}
    if(typeof ERRS!=='undefined')ERRS.length=0;msg('GM: lokala fel rensade');renderPnl()},'red')),
  H3('Administrativa åtgärder (den här sessionen)'),
  GMP.log.length?el('div',{className:'list'},...GMP.log.slice(0,12).map(e=>
   LI(e.cmd+(e.target?' → '+e.target:''),
    new Date(e.t).toLocaleTimeString('sv-SE')+' · '+e.gmName+' · loggas i gmlogg','#4ad0ff')))
   :Pp('Inga åtgärder ännu i den här sessionen. Alla åtgärder loggas i gmlogg/ med uid, tid, mål och åtgärd.','small'))}
/* ================= flik: Prestanda ================= */
function perfRows(){
 const n=a=>Array.isArray(a)?a.length:0;
 const parts=n(typeof PT!=='undefined'?PT:[])+n(GFX.wp)+n(GFX.amb)+n(GFX.dec)+n(GFX.crit);
 const rendered=n(fx)+n(txt)+n(shots)+n(loot)+mobs.length+peers.size+parts+n(GFX.lights);
 const ages=peerList().map(p=>performance.now()-(p.seenAt||performance.now()));
 const ageAvg=ages.length?Math.round(ages.reduce((a,b)=>a+b,0)/ages.length):0;
 const ageMax=ages.length?Math.round(Math.max(...ages)):0;
 const mem=performance&&performance.memory?
  Math.round(performance.memory.usedJSHeapSize/1048576)+' / '+
  Math.round(performance.memory.jsHeapSizeLimit/1048576)+' MB':'stöds inte av webbläsaren';
 return[['FPS',Math.round(typeof fpsA!=='undefined'?fpsA:0)+' (partikelnivå '+
    (typeof pTier==='function'?pTier():'?')+', skala '+(typeof pScale==='function'?Math.round(pScale()*100):100)+' %)'],
  ['Frame time',GMP.frameMs.toFixed(1)+' ms snitt · '+GMP.frameWorst.toFixed(1)+' ms värst (2 s)'],
  ['Aktiva partiklar',parts+' (PT '+n(typeof PT!=='undefined'?PT:[])+' · väder '+n(GFX.wp)+
    ' · omgivning '+n(GFX.amb)+' · dekor '+n(GFX.dec)+')'],
  ['Renderade objekt',rendered+' (effekter '+n(fx)+' · siffror '+n(txt)+' · projektiler '+n(shots)+
    ' · loot '+n(loot)+' · ljus '+n(GFX.lights)+')'],
  ['Monster',mobs.filter(m=>!m.dead).length+' levande / '+mobs.length+' totalt i zonen'],
  ['Spelare',(peerList().length+1)+' online inkl. dig · '+peerList().filter(p=>p.z===Z.z).length+' i din zon'],
  ['Latency (presence-ålder)',ages.length?ageAvg+' ms snitt · '+ageMax+' ms äldst':'inga andra spelare online'],
  ['Minne (JS-heap)',mem],
  ['Zon / build',(ZN[Z.z]||Z.z)+' · v'+(typeof BUILD!=='undefined'?BUILD:'?')]]}
function tabPrestanda(){
 pnlB.append(H3('Prestanda i realtid'),kv(perfRows()),
  Pp('Uppdateras automatiskt varannan sekund medan fliken är öppen. Latency mäts som åldern på senaste presence-paket från andra spelare (spelet har ingen separat ping).','small'),
  H3('Object pooling (js/pool.js)'));
 if(typeof POOL!=='undefined'){
  pnlB.append(el('div',{className:'list'},...Object.keys(POOL.cap).map(k=>{const s=POOL.stats[k];
   return LI(k,'lediga '+POOL.free[k].length+'/'+POOL.cap[k]+' · hämtade '+s.get+
    ' · återanvända '+s.reuse+(s.get?' ('+Math.round(s.reuse/s.get*100)+' %)':'')+
    ' · släppta '+s.release+' · tappade '+s.drop,'#9fe39a')})))}
 pnlB.append(H3('Spatial hashing (js/spatial.js)'));
 if(typeof SPH!=='undefined'){
  pnlB.append(kv([['Läge',SPH.small?'linjärt (liten scen)':'cellgrid '+SPH.cell+' px'],
   ['Monster / peers / loot i grid',SPH.nM+' / '+SPH.nP+' / '+SPH.nL],
   ['Rebuilds',SPH.stats.rebuild],['Frågor',SPH.stats.query],
   ['Kandidater totalt',SPH.stats.cand],
   ['Snitt kandidater/fråga',SPH.stats.query?(SPH.stats.cand/SPH.stats.query).toFixed(1):'0'],
   ['Fallbacks till linjärt',SPH.stats.fallback],
   ['Beläggning monster',SPH.mOcc?SPH.mOcc.toFixed(1)+' / cell':'–']]))}
 pnlB.append(H3('Nätverk'),
  kv([['Rum (RTDB)',typeof room!=='undefined'&&room?'anslutet':'ej anslutet'],
   ['Databas (Firestore)',typeof db!=='undefined'&&db?'ansluten':'ej ansluten'],
   ['Ditt uid',typeof uid!=='undefined'&&uid?String(uid).slice(0,12)+'…':'gäst/okänt'],
   ['Presence-paket',typeof presK!=='undefined'&&presK?presK.length+' byte (senaste fulla)':'–'],
   ['Admin',adm()?'ja (isAdmin)':'nej']]),
  el('div',{className:'row'},Bt('Uppdatera nu',()=>renderPnl())))}

/* ---------- summon 25 låtsasspelare (Robin 2026-12-22) ----------
   Lokala dummy-peers för multiplayer-/prestandatest: syns bara hos
   admin, skickas aldrig över nätverket, går inte att interagera med
   (dummy=1 exkluderas ur party/heal/PvP/aggro överallt), följer med
   vid zonbyte och vandrar runt admin. /fake25 · /fake bort */
const FAKE=[];let fakeN=0;
const FAKE_NAMES=['Aldric','Bryn','Caspian','Disa','Einar','Freja','Gorm','Hilda','Ivar','Jorun','Kael','Liv','Magnus','Nora','Odd','Petra','Ragnar','Sigrid','Tor','Ulf','Vera','Wiggo','Ylva','Zara','Aske'];
function fakeSpot(a,r){for(let k=0;k<24;k++){const aa=a+k*.7,rr=r+(k%5)*36,x=P.x+Math.cos(aa)*rr,y=P.y+Math.sin(aa)*rr;
 if(typeof blocked!=='function'||!blocked(x,y,22))return{x,y}}return{x:P.x+80,y:P.y+60}}
function fakeSummon(n){if(!adm()||!hero||!Z)return 0;fakeClear(true);
 const cls=Object.keys(CL),gear={krigare:['Hjälm','Pansar','Svärd',1],paladin:['Hjälm','Pansar','Klubba',1],
  rogue:['Huva','Pansar','Dolk',0],dh:['Huva','Pansar','Glaiv',0],jagare:['Huva','Brynja','Båge',0],
  magiker:['Spetshatt','Klädnad','Stav',0],warlock:['Huva','Klädnad','Stav',0],druid:['Huva','Klädnad','Stav',0]};
 for(let i=0;i<n;i++){const c=cls[i%cls.length],g=gear[c]||gear.krigare;
  const a=i/n*Math.PI*2,r=110+(i%3)*75,sp=fakeSpot(a,r);
  const ap=fixAp(defAp('bask'));ap[0]=i%6;ap[1]=i%7;ap[9]=i%2;
  const q={id:'fake:'+(++fakeN),dummy:1,fake:1,z:Z.z,x:sp.x,y:sp.y,tx:sp.x,ty:sp.y,px:sp.x,py:sp.y,
   n:FAKE_NAMES[i%FAKE_NAMES.length]+(i>=FAKE_NAMES.length?' '+(1+(i/FAKE_NAMES.length|0)):''),c,r:'bask',
   fa:typeof FA==='function'?FA(hero.race):0,l:Math.max(1,hero.lvl-(i%9)),hp:.55+((i*37)%45)/100,dead:0,
   lk:{h:g[0],a:g[1],w:g[2],sh:g[3],ap,ro:i%5===0?'tank':i%5===1?'heal':'dmg'},
   f:a+Math.PI,wk:0,swing:0,pv:0,u:'',by:'',iv:{},ar:1500,gn:'',sw:0,seenAt:performance.now(),
   _a:a,_r:r,_ph:i*1.37,_sp:.25+(i%5)*.07};
  FAKE.push(q);peers.set(q.id,q)}
 msg('GM: '+FAKE.length+' låtsasspelare runt dig (bara hos dig, /fake bort tar bort)');
 gmLog('fake-summon','',{n:FAKE.length,z:Z.z});return FAKE.length}
function fakeClear(quiet){const n=FAKE.length;for(const q of FAKE)peers.delete(q.id);FAKE.length=0;
 if(n&&!quiet){msg('GM: låtsasspelarna borta');gmLog('fake-clear','',{n})}return n}
function fakeTick(dt){if(!FAKE.length||!hero||!Z)return;const t=performance.now()/1000;
 for(const q of FAKE){if(q.z!==Z.z){const sp=fakeSpot(q._a,q._r);q.x=q.tx=q.px=sp.x;q.y=q.ty=q.py=sp.y;q.z=Z.z}
  const a=q._a+Math.sin(t*q._sp+q._ph)*.9,r=q._r+Math.sin(t*.31+q._ph*2)*45;
  const tx=P.x+Math.cos(a)*r,ty=P.y+Math.sin(a)*r,dx=tx-q.x,dy=ty-q.y,d=Math.hypot(dx,dy);
  if(d>14){const v=Math.min(d,150*dt);q.x+=dx/d*v;q.y+=dy/d*v;q.f=Math.atan2(dy,dx);q.wk+=dt*9}
  else q.f=Math.atan2(P.y-q.y,P.x-q.x);
  q.tx=q.x;q.ty=q.y;q.px=q.x;q.py=q.y;q.seenAt=performance.now();
  q.swing=(t+q._ph)%7<.35?1:0;peers.set(q.id,q)}}
{const _uF=update;update=function(dt,now){_uF(dt,now);try{fakeTick(dt)}catch(e){}}}
/* ================= panelen ================= */
PANELS.gmp=T2=>{T2.textContent='GM-panel';
 if(!adm()){pnlB.append(Pp('Bara för admins.'));return}
 pnlB.append(tabs(GMP.tab,[['spelare','Spelare'],['varld','Värld'],['beloning','Belöningar'],
  ['verktyg','Verktyg'],['prestanda','Prestanda']],k=>{GMP.tab=k;GMP.confirm=''}));
 if(GMP.tab==='varld')tabVarld();
 else if(GMP.tab==='beloning')tabBeloning();
 else if(GMP.tab==='verktyg')tabVerktyg();
 else if(GMP.tab==='prestanda')tabPrestanda();
 else tabSpelare()};
/* live-uppdatering bara på Prestanda-fliken (inputs på andra flikar störs inte) */
setInterval(()=>{if(pnlK==='gmp'&&GMP.tab==='prestanda'&&adm()&&!document.hidden)renderPnl()},2000);
/* menyknapp bara för admin (samma mönster som GM Island/Botar) */
{const _mn=PANELS.meny;PANELS.meny=T2=>{_mn(T2);if(!adm())return;
 const g0=pnlB.querySelector('.mtg.big');if(g0)g0.append(
  el('button',{type:'button',className:'mt',on:()=>openPnl('gmp')},
   el('i',{textContent:'🛡️'}),el('span',{textContent:'GM-panel'})))}}
/* /gm i chatten */
{const _sc=sendChat;sendChat=function(t){const s=clean(t);
 if(/^\/gm\b/i.test(s)&&hero){if(!adm()){msg('Bara admins kan använda det kommandot');return}
  openPnl('gmp');return}
 const fm=/^\/(?:fake25|fake|summon25)\b\s*(.*)$/i.exec(s);
 if(fm&&hero){if(!adm()){msg('Bara admins kan använda det kommandot');return}
  const a=fm[1].trim().toLowerCase();
  if(/^(bort|ta bort|clear|remove|0)$/.test(a))fakeClear();
  else fakeSummon(Math.max(1,Math.min(50,parseInt(a)||25)));return}
 return _sc(t)}}
if(typeof ADMH!=='undefined')ADMH.push(['/gm','Öppnar GM-panelen (spelare, värld, belöningar, verktyg, prestanda)'],['/fake25','Summon 25 låtsasspelare runt dig (bara hos dig)'],['/fake bort','Ta bort låtsasspelarna']);
window.__gmp={state:GMP,log:gmLog,spawn:gmSpawn,perf:perfRows,fake:FAKE,fakeSummon,fakeClear}; /* probe */
})();
