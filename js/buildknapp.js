/* Mörkervalv · PvP/PvE-buildknapp (Robin 2026-12-23)
   Ett tryck på PvE eller PvP ställer om ALLTING till meta-builden för klassen:
   specialisering, förmågor på knapparna, talanger, statpoäng, förmågeträd
   och mästarträd. Är du tank eller healer behåller du rollen (tank/heal-variant).
   Gratis, men går inte i combat. Valet sparas på hjälten (hero.build). */
const BUILDS={
 krigare:{main:'str',
  pve:{spec:'vapen',bar:['Virvelvind','Dödsstöt','Exekvera','Stridsrop','Åskknall']},
  pvp:{spec:'vapen',bar:['Virvelvind','Dödsstöt','Exekvera','Storma','Sista striden']},
  pveTank:{spec:'skydd',bar:['Virvelvind','Hån','Sköldvägg','Åskknall','Sista striden']},
  pvpTank:{spec:'skydd',bar:['Virvelvind','Hån','Sköldvägg','Storma','Sista striden']}},
 paladin:{main:'str',
  pve:{spec:'vederg',bar:['Heligt ljus','Gudomlig storm','Domens slag','Konsekrering','Hämnande vrede']},
  pvp:{spec:'vederg',bar:['Heligt ljus','Domens slag','Gudomlig storm','Gudomlig sköld','Läkande hand']},
  pveTank:{spec:'skydd',bar:['Heligt ljus','Hån','Konsekrering','Gudomlig sköld','Helig sköld']},
  pvpTank:{spec:'skydd',bar:['Heligt ljus','Hån','Gudomlig sköld','Domens slag','Läkande hand']},
  pveHeal:{spec:'helig',bar:['Heligt ljus','Läkande ljus','Läkande hand','Försoning','Välsignelse']},
  pvpHeal:{spec:'helig',bar:['Heligt ljus','Läkande ljus','Gudomlig sköld','Läkande hand','Domens slag']}},
 rogue:{main:'agi',
  pve:{spec:'mord',bar:['Skuggsteg','Garrott','Mordförsök','Ryggstöt','Adrenalin']},
  pvp:{spec:'mord',bar:['Osynlighet','Skuggsteg','Mordförsök','Ryggstöt','Vanish']}},
 prast:{main:'int',
  pve:{spec:'skuggpr',bar:['Helig eld','Sinnesplåga','Smärta','Kraftord: Barriär','Helig nova']},
  pvp:{spec:'skuggpr',bar:['Helig eld','Kraftord: Barriär','Bleknande','Skyddande ande','Kedjeläkning']},
  pveHeal:{spec:'ljus',bar:['Helig eld','Helande ström','Kedjeläkning','Förnyelse','Bön om läkning']},
  pvpHeal:{spec:'disc',bar:['Helig eld','Kraftord: Barriär','Bleknande','Skyddande ande','Kedjeläkning']}},
 magiker:{main:'int',
  pve:{spec:'eld',bar:['Eldklot','Pyroblast','Arkan explosion','Meteor','Flamstråle']},
  pvp:{spec:'eld',bar:['Eldklot','Pyroblast','Isblock','Teleport','Manasköld']}},
 dh:{main:'agi',
  pve:{spec:'forodelse',bar:['Kaosrus','Metamorfos','Själsklyvning','Ögonstråle','Glaivstorm']},
  pvp:{spec:'forodelse',bar:['Kaosrus','Själsklyvning','Metamorfos','Undanglidning','Fel-rus']},
  pveTank:{spec:'hamnd',bar:['Kaosrus','Demonspikar','Själsklyvning','Immolering','Mörker']},
  pvpTank:{spec:'hamnd',bar:['Kaosrus','Demonspikar','Själsklyvning','Undanglidning','Mörker']}},
 jagare:{main:'agi',
  pve:{spec:'skytte',bar:['Pilregn','Siktat skott','Dödande skott','Eldpil','Mångskott']},
  pvp:{spec:'skytte',bar:['Pilregn','Siktat skott','Dödande skott','Avstånd','Kallt öga']}},
 warlock:{main:'int',
  pve:{spec:'forstor',bar:['Själsdränering','Kaosbult','Förbannelse','Korruption','Helvetesbrand']},
  pvp:{spec:'forstor',bar:['Själsdränering','Kaosbult','Själssköld','Livstapp','Dödsspiral']}},
 druid:{main:'int',
  pve:{spec:'balans',bar:['Naturens vrede','Stjärnfall','Månskott','Orkan','Vrede']},
  pvp:{spec:'balans',bar:['Naturens vrede','Stjärnfall','Barkhud','Föryngring','Törnmur']},
  pveHeal:{spec:'aterst',bar:['Naturens vrede','Läkande blom','Läkande beröring','Livsblom','Vildväxt']},
  pvpHeal:{spec:'aterst',bar:['Naturens vrede','Läkande blom','Barkhud','Föryngring','Livsblom']}}};
function buildVariant(mode){
 const B=BUILDS[hero.cls];if(!B)return null;
 const cur=typeof specOf==='function'?specOf():null,role=cur?cur.r:'';
 const key=mode+(role==='tank'?'Tank':role==='heal'?'Heal':'');
 return B[key]||B[mode]||null}
function applyBuild(mode){
 if(!hero||!BUILDS[hero.cls])return false;
 if(typeof inCombat==='function'&&inCombat()){msg('Du kan inte byta build i combat');return false}
 const B=BUILDS[hero.cls],v=buildVariant(mode);if(!v)return false;
 /* specialisering (gratis via buildknappen) */
 if(hero.lvl>=10&&v.spec)hero.tal={spec:v.spec,p:{}};
 /* talanger: PvE skada först, PvP uthållighet före precision */
 if(v.spec&&hero.lvl>=10){
  const pts=talPts(),order=mode==='pvp'?[1,0,3,2]:[0,2,3,1],p={};let left=pts;
  for(const i of order){const take=Math.min(3,left);if(take>0)p[v.spec+':'+i]=take;left-=take}
  hero.tal.p=p}
 /* statpoäng: PvE allt i huvudstat, PvP 70 % huvudstat + 30 % uthållighet */
 {const s=hero.st,total=hero.sp+s.str+s.agi+s.int+s.sta;
  s.str=s.agi=s.int=s.sta=0;hero.sp=0;
  if(mode==='pvp'&&B.main!=='sta'){s.sta=Math.round(total*.3);s[B.main]=total-s.sta}
  else s[B.main]=total}
 /* förmågor på knapparna: bara upplåsta, fyll på med bokens övriga */
 {const book=typeof spBook==='function'?spBook():[];
  const ok=n=>{const a=book.find(x=>x.n===n);return a&&hero.lvl>=(a.lvl||1)&&(!a.spec||a.spec===v.spec)};
  const bar=v.bar.filter(ok);
  for(const a of book){if(bar.length>=5)break;if(!bar.includes(a.n)&&hero.lvl>=(a.lvl||1)&&(!a.spec||a.spec===v.spec))bar.push(a.n)}
  hero.sbar=bar.slice(0,5);
  if(typeof P!=='undefined'&&P.acd)P.acd=P.acd.map(()=>0)}
 /* förmågeträd: poängen på knappförmågornas starkaste noder först */
 if(typeof skNodes==='function'&&typeof spBook==='function'){
  hero.sk={};let left=Math.max(0,hero.lvl-1);
  const book=spBook(),prio=['dmg','f','v','dd','r','n2','len','dur','cd','range','mp'];
  const spells=hero.sbar.map(n=>book.find(a=>a.n===n)).filter(Boolean);
  const fillNodes=ab=>{const nodes=skNodes(ab,book.indexOf(ab)).slice().sort((a,b)=>prio.indexOf(a.id.split('|')[1])-prio.indexOf(b.id.split('|')[1]));
   for(const n of nodes){if(left<=0)break;const cur=hero.sk[n.id]||0,take=Math.min(n.max-cur,left);
    if(take>0){hero.sk[n.id]=cur+take;left-=take}}};
  for(const ab of spells)fillNodes(ab);
  /* poäng kvar när knappförmågornas noder är fulla: resten av boken */
  for(const ab of book){if(left<=0)break;if(!spells.includes(ab)&&hero.lvl>=(ab.lvl||1)&&(!ab.spec||ab.spec===v.spec))fillNodes(ab)}}
 /* mästarträd: PvE Kraft+Precision, PvP Livskraft+Kraft */
 if(typeof X10==='function'){const x=X10();for(const k in x.pt)x.pt[k]=0;
  let left=hero.lvl;const fill=(k,mx)=>{const take=Math.min(mx,left);x.pt[k]=take;left-=take};
  if(mode==='pvp'){fill('liv',40);fill('kraft',40);fill('skydd',40)}
  else{fill('kraft',40);fill('krit',25);fill('liv',40)}}
 hero.build=mode;
 if(typeof P!=='undefined')P.cp=null;
 recalc();dirty=1;
 msg(mode==='pvp'?'PvP-build aktiv: spec, förmågor, talanger och träd omställda':'PvE-build aktiv: spec, förmågor, talanger och träd omställda');
 snd('lvl');renderPnl();return true}
function buildRow(){
 const cur=hero&&hero.build;
 const row=el('div',{className:'row buildRow',style:'align-items:center'},
  el('b',{textContent:'Build:',style:'margin-right:2px'}),
  Bt('⚔️ PvE'+(cur==='pve'?' ✓':''),()=>applyBuild('pve'),cur==='pve'?'gold':''),
  Bt('🛡️ PvP'+(cur==='pvp'?' ✓':''),()=>applyBuild('pvp'),cur==='pvp'?'gold':''),
  el('small',{className:'buildHint',textContent:'ställer om spec, förmågor, talanger och träd',style:'opacity:.75'}));
 return row}
/* knapparna överst i väskan/talanger och spellboken */
{const _invB=PANELS.inv;PANELS.inv=function(T2){_invB.apply(this,arguments);try{const r=buildRow(),bagR=pnlB.querySelector('.bagR');if(bagR&&invTab==='eq'){r.classList.add('inBag');bagR.insertBefore(r,bagR.children[1]||null)}else pnlB.prepend(r)}catch(e){}}}
{const _spbB=PANELS.spb;PANELS.spb=function(T2){_spbB.apply(this,arguments);try{pnlB.prepend(buildRow())}catch(e){}}}
{const _ptB=PANELS.ptree;if(_ptB)PANELS.ptree=function(T2){_ptB.apply(this,arguments);try{pnlB.prepend(buildRow())}catch(e){}}}
/* spellboken trunkerade bort sista förmågan för rogue/warlock (Adrenalin/
   Helvetesbrand syntes aldrig) — ta med hela SPN-listan */
{const _sbB=spBook;spBook=function(cls){const out=_sbB(cls),c=cls||(hero&&hero.cls);
 for(const x of (typeof SPN!=='undefined'&&SPN[c])||[])if(!out.some(o=>o.n===x.n))out.push(x);
 return out}}
/* build-valet överlever sparning/laddning */
{const _fhB=fixHero;fixHero=function(h){const n=_fhB(h);if(n&&h&&(h.build==='pve'||h.build==='pvp'))n.build=h.build;return n}}
