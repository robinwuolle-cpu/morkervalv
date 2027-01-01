/* Mörkervalv · spellbok.js — spellbok, mål/gruppram/mätare/hemsten
   Utbruten ur js/10-v11.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/10-v11.js; flytta inte script-taggen. */
/* =================== spellbok: 15 förmågor per klass, välj 5 till knapparna =================== */
const HOLY_SHIELD_CD=120,HOLY_SHIELD_RADIUS=140;
function holyShieldGroup(){
 const group=[P],inside=q=>!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<=HOLY_SHIELD_RADIUS;
 for(const member of P.party?.mem||[]){
  const q=peers.get(member.p);
  if(member.p!==myLab&&q&&!q.bot&&!q.dummy&&q.z===Z.z&&inside(q)&&!enemyPeer(q)&&!group.includes(q))group.push(q);
 }
 for(const bot of BOTS)if(inside(bot))group.push(bot);
 return group;
}
function castHolyShield(ab){
 if(holyShieldLeft()>0)return false;
 const v=spAbsorbAmt(ab);
 startHolyShieldCd();
 for(const q of holyShieldGroup()){
  if(q===P)spGiveAbsorb(v,ab.n);
  else if(q.bot){
   q.absorb=Math.max(combatAbsorb(q),v);
   q.absT=performance.now()+spShieldSeconds(ab.n)*1000;
  }else spSend(q,{k:'abs',v,name:ab.n});
  fxAdd({k:'ring',x:q.x,y:q.y,r:36,c:'#ffe9a0',t:.5,m:.5});
 }
}
function holyShieldLeft(){return Math.max(0,((hero?.holyShieldUntil||0)-Date.now())/1000)}
function startHolyShieldCd(){
 hero.holyShieldUntil=Date.now()+HOLY_SHIELD_CD*1000;
 dirty=1;
}
function syncHolyShieldCd(){
 if(!hero?.holyShieldUntil)return;
 const left=holyShieldLeft();
 hero.sbar?.forEach((name,i)=>{if(name==='Helig sköld')P.acd[i]=left});
 if(!left)delete hero.holyShieldUntil;
}
const SPN={
 krigare:[
  {n:'Hån',lvl:4,mp:5,cd:8,t:'taunt',e:'phys',g:'shout'},
  {n:'Åskknall',lvl:6,mp:10,cd:6,t:'thunder',r:140,m:1.1,deb:'slow',dd:4,e:'earth',g:'quake'},
  {n:'Storma',lvl:8,mp:8,cd:12,t:'charge',range:360,m:.8,e:'phys',g:'sword'},
  {n:'Sköldslag',lvl:12,mp:10,cd:8,t:'target',range:110,m:2,deb:'stun',dd:1.5,e:'phys',g:'shield'},
  {n:'Exekvera',lvl:15,mp:14,cd:10,t:'execute',range:110,m:3,e:'blood',g:'sword'},
  {n:'Sköldblock',lvl:18,mp:8,cd:20,t:'buff',k:'dr',v:.5,dur:4,e:'phys',g:'shield'},
  {n:'Sista striden',lvl:25,mp:10,cd:90,t:'buff',k:'dr',v:.7,dur:8,heal:.3,e:'blood',g:'drop'},
  {n:'Skräckrop',lvl:30,mp:12,cd:30,t:'ring',r:170,m:.3,deb:'fear',dd:3,e:'shadow',g:'shout'},
  {n:'Hjältemod',lvl:40,mp:15,cd:60,t:'buff',k:'haste',v:1.3,dur:10,e:'blood',g:'shout'}],
 paladin:[
  {n:'Hån',lvl:4,mp:5,cd:8,t:'taunt',e:'holy',g:'shout'},
  {n:'Läkande hand',lvl:6,mp:14,cd:5,t:'allyheal',f:.3,e:'holy',g:'cross'},
  {n:'Konsekrering',lvl:8,mp:14,cd:10,t:'thunder',r:130,m:1,deb:'burn',dd:5,e:'holy',g:'sun'},
  {n:'Helig sköld',lvl:12,mp:16,cd:HOLY_SHIELD_CD,t:'absorb',fixedArea:true,partyShield:true,aim:1,r:HOLY_SHIELD_RADIUS,range:HOLY_SHIELD_RADIUS,v:.9,e:'holy',g:'shield'},
  {n:'Domens slag',lvl:15,mp:12,cd:8,t:'target',range:120,m:3,e:'holy',g:'hammer'},
  {n:'Välsignelse',lvl:18,mp:12,cd:8,t:'hotally',v:1,dur:4,e:'holy',g:'sun'},
  {n:'Försoning',lvl:30,mp:24,cd:20,t:'grpheal',f:.2,e:'holy',g:'cross'},
  {n:'Hämnande vrede',lvl:40,mp:20,cd:90,t:'buff',k:'dmg',v:1.3,dur:12,wings:1,e:'holy',g:'sun'}],
 prast:[
  {n:'Förnyelse',lvl:2,mp:10,cd:3,t:'hotally',v:1,dur:4,e:'holy',g:'sun'},
  {n:'Kraftord: Barriär',lvl:4,mp:14,cd:6,t:'absorb',v:1.4,e:'holy',g:'shield'},
  {n:'Kedjeläkning',lvl:6,mp:18,cd:3,t:'chainheal',f:.28,jumps:3,e:'holy',g:'cross'},
  {n:'Smärta',lvl:8,mp:10,cd:6,t:'dot',range:400,deb:'burn',m:.6,dd:10,e:'shadow',g:'eye'},
  {n:'Bleknande',lvl:12,mp:8,cd:30,t:'buff',k:'dodge',v:1,dur:3,fade:1,e:'shadow',g:'eye'},
  {n:'Psykiskt skrik',lvl:15,mp:14,cd:25,t:'ring',r:160,m:.3,deb:'fear',dd:3,e:'shadow',g:'shout'},
  {n:'Helig nova',lvl:18,mp:18,cd:8,t:'nova',r:150,m:1,f:.12,e:'holy',g:'sun'},
  {n:'Skyddande ande',lvl:30,mp:20,cd:60,t:'buff',k:'dr',v:.6,dur:8,e:'holy',g:'shield'},
  {n:'Hymn',lvl:40,mp:35,cd:60,t:'grpheal',f:.5,e:'holy',g:'cross'}],
 rogue:[
  {n:'Ryggstöt',lvl:1,mp:10,cd:4,t:'target',range:110,m:2.2,e:'phys',g:'dagger'},
  {n:'Dolkkast',lvl:6,mp:8,cd:5,t:'shot',m:1.8,e:'phys',g:'dagger'},
  {n:'Njurstöt',lvl:8,mp:12,cd:15,t:'target',range:110,m:1.5,deb:'stun',dd:3,e:'phys',g:'dagger'},
  {n:'Fläkta knivar',lvl:12,mp:14,cd:8,t:'ring',r:110,m:1.2,deb:'poison',dd:4,e:'poison',g:'whirl'},
  {n:'Garrott',lvl:15,mp:12,cd:10,t:'dot',range:110,deb:'poison',m:.8,dd:8,e:'blood',g:'drop'},
  {n:'Undanflykt',lvl:18,mp:10,cd:40,t:'buff',k:'dodge',v:1,dur:4,e:'shadow',g:'eye'},
  {n:'Blind',lvl:25,mp:12,cd:30,t:'target',range:200,m:.1,deb:'fear',dd:5,e:'shadow',g:'eye'},
  {n:'Vanish',lvl:30,mp:10,cd:120,t:'vanish',e:'shadow',g:'eye'},
  {n:'Smygattack',lvl:35,mp:16,cd:12,t:'target',range:110,m:3,deb:'stun',dd:2,e:'shadow',g:'dagger'},
  {n:'Adrenalin',lvl:40,mp:15,cd:60,t:'buff',k:'haste',v:1.5,dur:8,e:'blood',g:'drop'}],
 dh:[
  {n:'Demonbett',lvl:1,mp:8,cd:4,t:'target',range:110,m:2,e:'fel',g:'dagger'},
  {n:'Immolering',lvl:6,mp:12,cd:10,t:'ring',r:120,m:1,deb:'burn',dd:5,e:'fel',g:'sun'},
  {n:'Fel-rus',lvl:8,mp:10,cd:10,t:'blink',d:200,e:'fel',g:'bolt'},
  {n:'Kaosnova',lvl:12,mp:16,cd:30,t:'ring',r:140,m:.8,deb:'stun',dd:2,e:'fel',g:'quake'},
  {n:'Själsklyvning',lvl:15,mp:14,cd:8,t:'target',range:110,m:3,e:'shadow',g:'sword'},
  {n:'Glaivstorm',lvl:18,mp:16,cd:10,t:'volley',n2:5,spread:.25,k2:'glaiv',m:1,e:'phys',g:'whirl'},
  {n:'Mörker',lvl:25,mp:12,cd:40,t:'buff',k:'dodge',v:1,dur:4,e:'shadow',g:'eye'},
  {n:'Feleld',lvl:30,mp:14,cd:8,t:'dot',range:380,deb:'burn',m:.8,dd:8,e:'fel',g:'sun'},
  {n:'Vredesbrand',lvl:40,mp:20,cd:60,t:'buff',k:'dmg',v:1.3,dur:10,e:'fel',g:'sun'}],
 jagare:[
  {n:'Arkant skott',lvl:1,mp:8,cd:4,t:'shot',m:2,e:'arcane',g:'bolt'},
  {n:'Mångskott',lvl:6,mp:12,cd:8,t:'volley',n2:5,spread:.18,k2:'pil',m:.9,e:'phys',g:'bolt'},
  {n:'Ormbett',lvl:8,mp:10,cd:8,t:'dot',range:420,deb:'poison',m:.7,dd:8,e:'poison',g:'drop'},
  {n:'Avstånd',lvl:12,mp:8,cd:14,t:'blink',d:200,e:'nature',g:'bolt'},
  {n:'Kallt öga',lvl:15,mp:12,cd:40,t:'buff',k:'crit',v:1,dur:5,e:'phys',g:'eye'},
  {n:'Eldpil',lvl:18,mp:14,cd:9,t:'shot',m:3,deb:'burn',dd:5,e:'fire',g:'sun'},
  {n:'Spikfälla',lvl:25,mp:14,cd:14,t:'ring',r:140,m:.8,deb:'slow',dd:5,e:'earth',g:'quake',aim:1,ground:1,range:300,trap:1},
  {n:'Dödande skott',lvl:35,mp:20,cd:14,t:'shot',m:5,e:'blood',g:'bolt'},
  {n:'Vilddjurets vrede',lvl:40,mp:20,cd:60,t:'buff',k:'dmg',v:1.3,dur:10,e:'nature',g:'shout'}],
 magiker:[
  {n:'Frostbult',lvl:1,mp:10,cd:3,t:'shot',m:2,deb:'slow',dd:3,e:'frost',g:'bolt'},
  {n:'Arkan explosion',lvl:6,mp:18,cd:1,t:'ring',r:140,m:1.5,e:'arcane',g:'quake'},
  {n:'Flamstråle',lvl:12,mp:16,cd:10,t:'beam',len:320,m:2.5,e:'fire',g:'bolt'},
  {n:'Förvandla',lvl:15,mp:14,cd:25,t:'target',range:380,m:.05,deb:'fear',dd:6,e:'arcane',g:'eye'},
  {n:'Isspjut',lvl:18,mp:16,cd:8,t:'shot',m:3,deb:'freeze',dd:1.5,e:'frost',g:'bolt'},
  {n:'Isblock',lvl:20,mp:20,cd:60,t:'buff',k:'immune',v:1,dur:4,e:'frost',g:'shield'},
  {n:'Manasköld',lvl:30,mp:20,cd:30,t:'absorb',v:1,self:1,e:'arcane',g:'shield'},
  {n:'Meteor',lvl:40,mp:30,cd:30,t:'ring',r:180,m:3,deb:'burn',dd:6,e:'fire',g:'sun'}],
 warlock:[
  {n:'Skuggbult',lvl:1,mp:10,cd:3,t:'shot',m:2.2,e:'shadow',g:'bolt'},
  {n:'Förbannelse',lvl:6,mp:10,cd:8,t:'dot',range:420,deb:'poison',m:.6,dd:10,e:'shadow',g:'eye'},
  {n:'Eldsregn',lvl:8,mp:16,cd:10,t:'ring',r:140,m:1.2,deb:'burn',dd:5,e:'fire',g:'sun'},
  {n:'Dödsspiral',lvl:12,mp:14,cd:20,t:'target',range:380,m:2,deb:'fear',dd:2,heal:.15,e:'shadow',g:'drop'},
  {n:'Livstapp',lvl:15,mp:12,cd:15,t:'hot',f:.3,dur:6,e:'shadow',g:'drop'},
  {n:'Själssköld',lvl:18,mp:14,cd:30,t:'absorb',v:1.2,self:1,e:'shadow',g:'shield'},
  {n:'Skuggraseri',lvl:25,mp:18,cd:30,t:'ring',r:150,m:1,deb:'stun',dd:2,e:'shadow',g:'quake'},
  {n:'Demonform',lvl:35,mp:20,cd:60,t:'buff',k:'dmg',v:1.3,dur:10,e:'fel',g:'sun'},
  {n:'Helvetesbrand',lvl:40,mp:25,cd:20,t:'ring',r:170,m:2.5,deb:'burn',dd:6,e:'fel',g:'sun'}],
 druid:[
  {n:'Vrede',lvl:1,mp:10,cd:3,t:'shot',m:2,e:'nature',g:'sun'},
  {n:'Månskott',lvl:6,mp:10,cd:8,t:'dot',range:400,deb:'burn',m:.7,dd:8,e:'arcane',g:'sun'},
  {n:'Livsblom',lvl:8,mp:12,cd:3,t:'hotally',v:1,dur:4,e:'nature',g:'drop'},
  {n:'Läkande beröring',lvl:10,mp:16,cd:5,t:'allyheal',f:.35,e:'nature',g:'cross'},
  {n:'Barkhud',lvl:15,mp:12,cd:40,t:'buff',k:'dr',v:.6,dur:8,e:'earth',g:'shield'},
  {n:'Tyfon',lvl:18,mp:16,cd:20,t:'ring',r:140,m:1,deb:'stun',dd:2,e:'nature',g:'whirl'},
  {n:'Orkan',lvl:25,mp:22,cd:30,t:'ring',r:170,m:1.6,deb:'slow',dd:4,e:'nature',g:'whirl'},
  {n:'Vildväxt',lvl:30,mp:24,cd:20,t:'grpheal',f:.25,e:'nature',g:'cross'}]};
for(const c in SPN)for(const s of SPN[c])if(!ICON[s.n])ICON[s.n]=[s.e||'arcane',s.g||'bolt'];
/* hela boken för en klass: grundförmågan, klassens gamla förmågor, de tre spec-förmågorna och de nya */
function spBook(cls){cls=cls||hero.cls;const base=_abBaseSP(),out=[];out.push(Object.assign({},base[0],{lvl:1}));
 for(const x of AB[cls]||[])out.push(x);if(UT[cls])out.push(UT[cls]);
 for(const sp of SPEC[cls]||[])if(SAB[sp.k])out.push(Object.assign({lvl:10,spec:sp.k,specN:sp.n},SAB[sp.k]));
 for(const x of SPN[cls]||[])if(!out.some(o=>o.n===x.n))out.push(x);
 return out.slice(0,cls==='rogue'?16:15)} /* rogue: Vanish ska få plats utan att Smygattack faller bort */
const _abBaseSP=abBase;
function spOK(ab){if(!ab)return 'Tom plats';if(hero.lvl<(ab.lvl||1))return 'Låses upp på nivå '+ab.lvl;if(ab.spec){const sp=specOf();if(!sp||sp.k!==ab.spec)return 'Kräver specen '+ab.specN;}return ''}
abBase=function(){const def=_abBaseSP();if(!hero||!Array.isArray(hero.sbar))return def;const book=spBook();
 return [0,1,2,3,4].map(i=>{const n=hero.sbar[i];const ab=n&&book.find(b=>b.n===n);if(!ab)return def[i]||{n:'Tom',lvl:1,t:'nospec',mp:0,cd:0};const why=spOK(ab);return why&&ab.spec?Object.assign({},ab,{t:'nospec',lockMsg:why}):ab})};
// grundförmågan körs via sin typ, inte via plats 1
{const _uaSP=useAb;useAb=function(i,tg){const ab=abList()[i];if(ab&&ab.lockMsg){msg(ab.lockMsg);return}return _uaSP(i,tg)}}
/* nya förmågetyper */
function spAlly(range,self){let best=self?{self:1,hp:P.hp/S.mhp}:null,bh=self?P.hp/S.mhp:1.01;for(const q of peers.values()){if(q.z!==Z.z||q.dead||enemyPeer(q))continue;if(Math.hypot(q.x-P.x,q.y-P.y)>range)continue;const h=num(q.hp,1);if(h<bh){bh=h;best=q}}return best}
function spSend(q,o){if(room&&q&&q.id)room.emit('spx',Object.assign({to:q.id},o)).catch(()=>{})}
function spShieldSeconds(name){return name==='Helig sköld'?6:15}
function spAbsorbAmt(ab){
 const fraction=.2*(ab.v||1)*S.healm;
 return Math.round(S.mhp*(ab.n==='Helig sköld'?Math.min(.24,fraction):fraction));
}
function spHotAmt(ab){return Math.round(S.mhp*.05*(ab.v||1)*S.healm)}
function spGiveAbsorb(v,name){
 if(!(v>0)||P.dead>0)return;
 const old=buffV('absorb'),seconds=spShieldSeconds(name);
 // En annan sköld ska inte kunna förlänga Helig sköld till 15 s eller korta en starkare barriär.
 if(old>v&&P.buffs.absorb.name!==name&&(name==='Helig sköld'||P.buffs.absorb.name==='Helig sköld'))return;
 const amount=Math.max(old,v);
 const label=['Helig sköld','Kraftord: Barriär','Manasköld','Själssköld'].includes(name)?name:'Absorptionssköld';
 P.buffs.absorb={v:amount,until:performance.now()+seconds*1000,_m:seconds,name:old>v?P.buffs.absorb.name:label};
 pop(P.x,P.y-90,'Sköld '+amount,'#ffe9a0');
}
function spGiveHot(v,dur){P.hot={t:dur,f:v/S.mhp};pop(P.x,P.y-90,'+'+v+'/s','#7dff9a')}
function nextHealJump(done,cx,cy){
 let nx=null,bd=240;
 const cand=[...peers.values()].filter(q=>q.z===Z.z&&!q.dead&&!enemyPeer(q)&&!done.has(q.id));
 if(!done.has('me'))cand.push({self:1,x:P.x,y:P.y});
 for(const q of cand){const d=Math.hypot(q.x-cx,q.y-cy);if(d<bd){bd=d;nx=q}}
 return nx;
}
{const _caSP=castAb;castAb=function(ab){const D=dmgNow()*S.abm*(P.stealth?2:1);
 switch(ab.t){
 case 'taunt':taunt();fxAdd({k:'ring',x:P.x,y:P.y,r:230,c:'#ff5a3a',t:.5,m:.5});for(const m of mobs)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<230){m.aggro=1;combatHit();stealthBreak('attack')}pop(P.x,P.y-74,ab.n,'#ff8a5a');return;
 case 'thunder':actBreak();area(ab.r,ab.m*S.abm,(ELC[ab.e]||ELC.earth)[1],ab.deb,ab.dd);for(const m of mobs)if(!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<ab.r+m.r){m.lth=(m.lth||0)+D*2;m.aggro=1}fxAdd({k:'shock',x:P.x,y:P.y,r:ab.r,t:.4,m:.4});return;
 case 'charge':{const t=nearest(ab.range);if(!t){msg('Inget mål');return false}actBreak();const a=Math.atan2(t.y-P.y,t.x-P.x),d=Math.max(0,Math.hypot(t.x-P.x,t.y-P.y)-(t.r||16)-24);fxAdd({k:'puff',x:P.x,y:P.y,c:'#c9b38a',t:.4,m:.4});for(let s=0;s<d;s+=16)move(P,Math.cos(a)*Math.min(16,d-s),Math.sin(a)*Math.min(16,d-s));P.face=a;if(Math.hypot(t.x-P.x,t.y-P.y)>(t.r||16)+60)return;if(t.id){pvpHit(t,D*ab.m,{k:'stun',dd:1,dps:0});return}hitMob(t,D*ab.m);if(!t.dead)applyDeb(t,'stun',1,0);return}
 case 'execute':{const t=nearest(ab.range);if(!t){msg('Inget mål');return false}actBreak();P.face=Math.atan2(t.y-P.y,t.x-P.x);const low=t.hp/t.mhp<.35;if(t.id){pvpHit(t,D*ab.m*(low?2:1));return}hitMob(t,D*ab.m*(low?2:1));if(low)pop(t.x,t.y-60,'Exekvera!','#ff3a4a');return}
 case 'chainheal':{let cur=spAlly(450,true);if(!cur){heal(ab.f*S.healm);return}let f=ab.f*S.healm,px=P.x,py=P.y;const done=new Set();
  for(let j=0;j<(ab.jumps||4)&&cur;j++){const cx=cur.self?P.x:cur.x,cy=cur.self?P.y:cur.y;fxAdd({k:'beam',x1:px,y1:py-20,x2:cx,y2:cy-20,c:'#fff3b0',t:.5,m:.5});
   fxAdd({k:'ring',x:cx,y:cy,r:30,c:'#ffe9a0',t:.4,m:.4});try{emit(cx,cy-24,5,{e:'holy',sp:70,life:.5,size:5,up:80,jit:20})}catch(e){}
   if(cur.self)heal(f);else{room&&room.emit('heal',{to:cur.id,f:Math.min(.8,f)}).catch(()=>{});pop(cx,cy-70,'+','#7dff9a',0,'other')}done.add(cur.self?'me':cur.id);px=cx;py=cy;f=ab.fseq?(ab.fseq[j+1]||0)*S.healm:f*.7;if(ab.fseq&&!f)break;
   cur=nextHealJump(done,cx,cy)}
  cntAdd('heals');thrHeal&&thrHeal(S.mhp*ab.f*S.healm);return}
 case 'absorb':{
  if(ab.partyShield)return castHolyShield(ab);
  const q=ab.self?null:spAlly(450,true),v=spAbsorbAmt(ab);if(!q||q.self)spGiveAbsorb(v,ab.n);else{spSend(q,{k:'abs',v,name:ab.n});fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:q.x,y2:q.y-20,c:'#ffe9a0',t:.5,m:.5});pop(q.x,q.y-70,'Sköld','#ffe9a0')}fxAdd({k:'ring',x:P.x,y:P.y,r:60,c:'#ffe9a0',t:.5,m:.5});return}
 case 'hotally':{const q=spAlly(450,true),v=spHotAmt(ab);if(!q||q.self)spGiveHot(v,ab.dur);else{spSend(q,{k:'hot',v,d:ab.dur});fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:q.x,y2:q.y-20,c:'#7dff9a',t:.5,m:.5});pop(q.x,q.y-70,'+'+v+'/s','#7dff9a',0,'other')}return}
 case 'nova':area(ab.r,ab.m*S.abm,'#fff3b0');heal(ab.f*S.healm);healParty(ab.f*S.healm,1);return;
 case 'stealth':return castStealth();
 case 'vanish':castVanish();return}
 const r=_caSP.apply(this,arguments);if(r!==false&&ab.heal&&ab.t==='target')heal(ab.heal*S.healm);if(r!==false&&ab.fade)for(const m of mobs)if(m.lth)m.lth*=.3;return r}}
// osynlighet: rogues smyger inte längre av sig själva
AB.rogue[1]=Object.assign({},AB.rogue[1],{n:'Osynlighet',cd:5,mp:5});if(ICON['Försvinna'])ICON['Osynlighet']=ICON['Försvinna'];
// Skölden räknas av i hurtP efter försvar och före HP, duell och skadetext.
{const prev=die;die=function(){delete P.buffs.absorb;delete P.buffs.immune;return prev.apply(this,arguments)}}
let spOn=0;function onSpx(m){const d=m.data||{};if(d.to!==myLab||m.sameTab||!hero||P.dead>0)return;const q=healSenderOk(m);if(!q)return;
 /* steg 2 (c) D-R5: clamp relativt mottagarens maxliv i stället för absoluta tal.
    Ärlig absorb = kastarens mhp*0,2*v(≤1,4)*healm(≤~2) ≈ ≤0,57 kastar-mhp → tak
    60 % av mottagarens mhp. Ärlig HoT = kastar-mhp*0,05*healm ≈ ≤0,10/s i 4 s →
    tak 15 % av mottagarens mhp/s och max 6 s. */
 if(d.k==='abs'){
  if(d.name==='Helig sköld'&&(!P.party?.mem.some(x=>x.p===m.peer)||enemyPeer(q)))return;
  spGiveAbsorb(Math.max(0,Math.min(Math.round(S.mhp*.6),num(d.v)|0)),d.name);msg(q.n+' skyddar dig')}else if(d.k==='hot'){spGiveHot(Math.max(0,Math.min(Math.round(S.mhp*.15),num(d.v)|0)),Math.max(1,Math.min(6,num(d.d)||4)))}}
function spTick(){if(!spOn&&room&&room.on){spOn=1;try{room.on('spx',onSpx,()=>{})}catch(e){}}}
{const _uSP=update;update=function(dt,now){_uSP(dt,now);syncHolyShieldCd();spTick()}}
/* spellboken */
/* Manakostnad (Robin 2026-12-23, del 1): gamla mp*mmp/220 straffade
   maxmana/Intellekt — mer mana gjorde varje spell dyrare, så långa
   fighter blev sämre ju mer Int man hade. Nu skalar kostnaden med
   NIVÅ (skadan skalar med nivå): mp*(1+nivå/60), nivå 60 = 2x,
   nivå 1 ~1x. Maxmana/Int är ren vinst: större pool + magikerns
   1 % maxmana/s-regen gör långa fighter hållbara. Grundförmågan
   (Eldklot m.fl.) har fast kostnad som förut. */
const mpCost=ab=>ab&&ab.mpFix?ab.mp:!ab||!ab.mp||ab.t==='basic'||!S?(ab&&ab.mp||0):Math.round(ab.mp*(1+(hero?hero.lvl:1)/60));
{const _alMP=abList;abList=function(){return _alMP().map(a=>a&&a.mp&&a.t!=='basic'?Object.assign({},a,{mp:mpCost(a)}):a)}}
let spSel=null;
/* v206 · drag-and-drop på PC: dra en spell till slot 1-5 (samma spPlace som klick-tilldelning). spDragT hindrar
   att klickhanteraren också körs efter en dragning. */
let spDragT=0;
PANELS.spb=T2=>{T2.textContent='Spellbok · '+CL[hero.cls].n;const book=spBook(),bar=abList(),pc=document.body.classList.contains('pc');
 pnlB.append(Pp('Din klass har '+book.length+' förmågor. Välj vilka fem som ska ligga på knapparna 1–5: tryck på en förmåga och sedan på en plats.'+(pc?' På PC kan du också dra en förmåga till en plats.':''),'small'));
 pnlB.append(H3('Dina knappar'),el('div',{className:'spbar'},...bar.map((ab,i)=>{const b=el('button',{type:'button',className:'spslot'+(spSel?' pick':''),on:()=>{if(!spSel)return;spPlace(i,spSel)}},el('b',{textContent:String(i+1)}),pc?el('i',{className:'spic',style:'background-image:'+abIcon(ab.n)}):null,el('span',{textContent:ab.lockMsg?ab.n+' (låst)':ab.n}));
  if(pc){b.addEventListener('dragover',e=>{e.preventDefault();b.classList.add('drp')});b.addEventListener('dragleave',()=>b.classList.remove('drp'));b.addEventListener('drop',e=>{e.preventDefault();b.classList.remove('drp');const ab2=spBook().find(a=>a.n===e.dataTransfer.getData('text/plain'));if(!ab2)return;const why=spOK(ab2);if(why&&!ab2.spec){msg(why);return}spPlace(i,ab2)})}
  return b})));
 if(spSel)pnlB.append(Pp('Välj en plats för '+spSel.n+' · eller tryck på förmågan igen för att avbryta.','','color:#ffd97a'));
 pnlB.append(H3('Alla förmågor'),el('div',{className:'spgrid'},...book.map(ab=>{const why=spOK(ab),el2=(ICON[ab.n]||['arcane'])[0],col=(ELC[el2]||ELC.arcane)[1],onBar=bar.some(x=>x.n===ab.n);
  const card=el('button',{type:'button',className:'spcard'+(why?' lock':'')+(spSel&&spSel.n===ab.n?' sel':''),style:'border-color:'+col+'66',draggable:pc,on:()=>{if(Date.now()-spDragT<500)return;if(why&&!ab.spec){msg(why);return}spSel=spSel&&spSel.n===ab.n?null:ab;renderPnl()}},
   el('div',{className:'sph'},el('i',{style:'background:'+col+(pc?';background-image:'+abIcon(ab.n)+';background-size:cover':'')}),el('b',{textContent:ab.n,style:'color:'+col}),onBar?el('em',{textContent:'På knapp'}):null),
   el('div',{className:'spd',textContent:spDesc(ab)}),
   el('div',{className:'spm',textContent:(ab.t==='basic'?'Grundförmåga':(ab.mp?mpCost(ab)+' mana':'')+(ab.cd?' · '+ab.cd+' s':''))+(why?' · '+why:' · nivå '+(ab.lvl||1))}));
  if(pc)card.addEventListener('dragstart',e=>{spDragT=Date.now();e.dataTransfer.setData('text/plain',ab.n);e.dataTransfer.effectAllowed='copyMove'});
  return card})));
 pnlB.append(el('div',{className:'row',style:'margin-top:8px'},Bt('Återställ standard',()=>{hero.sbar?.forEach((name,i)=>{if(name==='Helig sköld')P.acd[i]=0});delete hero.sbar;dirty=1;spSel=null;msg('Knapparna återställda');renderPnl()})))};
function spPlace(i,ab){if(!Array.isArray(hero.sbar))hero.sbar=abList().map(a=>a.n);const j=hero.sbar.indexOf(ab.n);if(j>=0&&j!==i){hero.sbar[j]=hero.sbar[i];const t=P.acd[j];P.acd[j]=P.acd[i];P.acd[i]=t}else{P.acd[i]=hero.sbar[i]==='Helig sköld'?3:Math.max(P.acd[i]||0,3)}hero.sbar[i]=ab.n;syncHolyShieldCd();spSel=null;dirty=1;msg(ab.n+' ligger nu på knapp '+(i+1));renderPnl()}
const SPBK={dmg:'Mer skada',haste:'Snabbare attacker',dr:'Tar mindre skada',immune:'Immun mot all skada',dodge:'Undviker alla attacker',crit:'Alla träffar blir kritiska'};
function spDesc(ab){const pc=m=>Math.round((m||0)*100)+' %',deb=ab.deb?' och ger '+DEBN[ab.deb].toLowerCase()+(ab.dd?' i '+ab.dd+' s':''):'';
 switch(ab.t){case 'basic':return CL[hero.cls].d;
 case 'buff':return SPBK[ab.k]+(ab.k==='dr'?' ('+Math.round((1-ab.v)*100)+' %)':'')+' i '+ab.dur+' s'+(ab.n==='Gudomlig sköld'?'. Tar bort alla DoTs, stuns och debuffs och kan kastas även bedövad, frusen eller tystad':ab.n==='Isblock'?'. Du fryser fast i ett isblock: kan inte röra dig eller kasta, men alla DoTs, stuns och debuffs försvinner':'')+(ab.heal?' och läker '+pc(ab.heal)+' av ditt liv':'')+(ab.fade?'. Monstren glömmer dig':'');
 case 'ring':if(ab.n==='Arkan explosion')return 'En dimensionsboll formas runt dig och exploderar: 120–250 skada (skalar med din nivå) till alla fiender runt dig. Ingen nedkylning utöver den globala (1 s) — manan är bromsen';return 'Skadar alla runt dig ('+pc(ab.m)+' av din skada)'+deb;
 case 'thunder':return 'Skadar alla runt dig ('+pc(ab.m)+')'+deb+'. Drar till sig monstrens hot';
 case 'target':return 'Slag mot ett mål ('+pc(ab.m)+' av din skada)'+deb+(ab.heal?' och läker dig '+pc(ab.heal):'');
 case 'dot':return 'Skada över tid på ett mål'+deb;
 case 'shot':return 'Kraftig projektil ('+pc(ab.m)+')'+deb;
 case 'volley':return ab.n2+' projektiler ('+pc(ab.m)+' var)';
 case 'beam':return 'Stråle som skadar allt i en linje ('+pc(ab.m)+')';
 case 'blink':return 'Teleporterar dig framåt';
 case 'stealth':return 'Bli osynlig · 5 s nedkylning · går inte att kasta i combat (i världen räknas monster-aggro, i arena/duell/slagfält bara landade träffar) · tryck igen för att synas. Gång −20 %, första slaget dubbel skada. Motståndare ser dig inte alls, grupp/klan ser dig svagt. Bryts av landad träff, rullning, död eller om någon kommer inom 2 m. Slag i luften och missar sätter dig inte i combat';
 case 'vanish':return 'Försvinn mitt i strid · 2 min nedkylning. Första 3 s bryter varken skada eller upptäckt inom 2 m den, all aggro tappas och du lämnar combat. Övergår sedan i vanlig osynlighet';
 case 'hot':return 'Läker dig '+pc(ab.f)+' av ditt liv under '+ab.dur+' s';
 case 'allyheal':return 'Läker den i gruppen som behöver det mest ('+pc(ab.f)+' av deras liv)';
 case 'grpheal':return 'Läker dig och hela gruppen runt dig ('+pc(ab.f)+')';
 case 'taunt':return 'Hånar alla fiender runt dig så att de anfaller dig';
 case 'charge':return 'Stormar fram till närmaste fiende, slår och bedövar 1 s';
 case 'execute':return 'Kraftigt slag ('+pc(ab.m)+'), dubbel skada mot mål under 35 % liv';
 case 'chainheal':return 'Läker den som behöver det mest och studsar vidare till '+((ab.jumps||4)-1)+' till i närheten, 30 % svagare för varje studs';
 case 'absorb':return 'Sköld som tar upp '+(hero?spAbsorbAmt(ab):'')+' skada på '+(ab.partyShield?'dig och alla gruppmedlemmar i cirkeln runt dig':ab.self?'dig':'den i gruppen som behöver det mest')+' ('+spShieldSeconds(ab.n)+' s)'+(ab.n==='Helig sköld'?'. Fast nedkylning 120 s från kastet. Grundskydd 18 % av ditt maxliv, högst 24 % med läkningsbonus.':'');
 case 'hotally':return 'Läker +'+(hero?spHotAmt(ab):'')+' liv per sekund i '+ab.dur+' s på den som behöver det mest';
 case 'nova':return 'Skadar alla runt dig och läker dig och gruppen '+pc(ab.f);
 case 'hz':return ab.dur?'Lägger en ring av ljus på marken där du siktar. Alla i ringen läks '+pc(ab.f)+' varje sekund i '+ab.dur+' s':'Läker alla i en stor ring där du siktar ('+pc(ab.f)+' av deras liv)';
 case 'leap':return 'Hoppar dit du siktar'+(ab.m?' och skadar alla där du landar ('+pc(ab.m)+')':'');case 'tele':return 'Teleporterar dig dit du siktar';case 'gate':return 'Öppnar en portal dit du siktar';
 case 'wall':return 'Bygger en mur där du siktar';case 'tame':return 'Tämj ett vilddjur som slåss för dig';case 'summon':return 'Frammanar en demon som slåss för dig';case 'gate':return 'Öppnar en portal';case 'grpheal2':return '';
 default:return ab.d||''}}
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;if(e.key.toLowerCase()==='p'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(e.stopImmediatePropagation)e.stopImmediatePropagation();if(pnlK==='spb')closePnl();else{spSel=null;openPnl('spb')}}},true);
/* sköldar */
SL.skold=['Rundsköld','Tornsköld','Drakfjällssköld','Riddarsköld','Spiksköld','Skallsköld','Solsköld'];SLN.skold='Sköld';LEG.skold=['Bastionen','Ekovalvet','Gryningsmuren'];
const TWOH=['Stav','Båge','Glaiv'],shieldCls=()=>!!hero&&(hero.cls==='krigare'||hero.cls==='paladin');
const shieldOK=()=>shieldCls()&&!!hero.eq.skold&&!(hero.eq.vapen&&TWOH.includes(hero.eq.vapen.b));
{const _mkSK=mkItem;mkItem=function(lv,boost,cls,slot){if(!slot&&cls==='rogue'&&Math.random()<.15)slot='dolk2';else if(!slot&&Math.random()<(shieldCls()?.18:.12))slot='skold';return _mkSK(lv,boost,cls,slot)}}
{const _etSK=equipToggle;equipToggle=function(it){if(it&&it.s==='dolk2'){const worn=hero.eq.dolk2&&hero.eq.dolk2.id===it.id;if(!worn&&hero.cls!=='rogue'){msg('Bara Rogues kan bära en andra dolk');return}
  if(worn){if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.eq.dolk2=null;hero.bag.push(it)}else{const old=hero.eq.dolk2;hero.eq.dolk2=it;hero.bag=hero.bag.filter(x=>x.id!==it.id);if(old)hero.bag.push(old);try{collect(it)}catch(e){}if(!(hero.eq.vapen&&hero.eq.vapen.b==='Dolk'))msg('Andra dolken aktiveras med en dolk i huvudhanden')}
  sel=null;recalc();LK=look();LKF=lkFull();dirty=1;renderPnl();return}
 if(it&&it.s==='skold'){const worn=hero.eq.skold&&hero.eq.skold.id===it.id;if(!worn){if(!shieldCls()){msg('Bara Warriors och Paladins kan bära sköld');return}if(hero.eq.vapen&&TWOH.includes(hero.eq.vapen.b)){msg('Du behöver ett enhandsvapen för att bära sköld');return}}
  if(worn){if(hero.bag.length>=BAG){msg('Väskan är full');return}hero.eq.skold=null;hero.bag.push(it)}else{const old=hero.eq.skold;hero.eq.skold=it;hero.bag=hero.bag.filter(x=>x.id!==it.id);if(old)hero.bag.push(old);try{collect(it)}catch(e){}}
  sel=null;recalc();LK=look();LKF=lkFull();dirty=1;renderPnl();return}
 const r=_etSK(it);if(it&&it.s==='vapen'&&hero.eq.vapen===it&&TWOH.includes(it.b)&&hero.eq.skold){if(hero.bag.length<BAG){hero.bag.push(hero.eq.skold);hero.eq.skold=null;msg('Tvåhandsvapen · skölden lades i väskan');recalc();LKF=lkFull()}}return r}}
{const _fhSK=fixHero;fixHero=function(h){const n=_fhSK(h);if(n&&h){
 const now=Date.now();
 if(Number.isFinite(h.holyShieldUntil)&&h.holyShieldUntil>now)n.holyShieldUntil=Math.min(h.holyShieldUntil,now+HOLY_SHIELD_CD*1000);
 if(n.sk)delete n.sk['Helig sköld|cd'];
 const it=fixItem(h.eq&&h.eq.skold);if(it&&it.s==='skold')n.eq.skold=it;if(Array.isArray(h.sbar))n.sbar=h.sbar.slice(0,5).map(x=>String(x||'').slice(0,40))}return n}}
{const _v11SK=v11St;v11St=function(o){_v11SK(o);if(shieldOK())o.block=Math.min(.6,(o.block||0)+.12)}}

/* läkringar på marken */
const HZL=[],HZV=[];
AB.prast[0]={n:'Ljusbrunn',lvl:10,mp:20,cd:16,t:'hz',aim:1,range:420,r:130,f:.06,dur:6,e:'holy'};AB.prast[1]={n:'Bön om läkning',lvl:20,mp:24,cd:12,t:'hz',aim:1,range:420,r:140,f:.3,e:'holy'};
ICON['Ljusbrunn']=['holy','sun'];
SPN.prast=SPN.prast.filter(x=>x.n!=='Hymn');
for(const x of SPN.paladin)if(x.n==='Försoning')Object.assign(x,{t:'hz',aim:1,range:400,r:140,f:.25});
for(const x of SPN.druid)if(x.n==='Vildväxt')Object.assign(x,{t:'hz',aim:1,range:400,r:140,f:.05,dur:6});
function hzAllies(x,y,r){const a=[];if(Math.hypot(P.x-x,P.y-y)<r&&P.dead<=0)a.push(null);for(const q of peers.values())if(q.z===Z.z&&!q.dead&&!enemyPeer(q)&&Math.hypot(q.x-x,q.y-y)<r)a.push(q);return a}
function hzHeal(x,y,r,f){let n=0;for(const q of hzAllies(x,y,r)){n++;if(!q)heal(f);else{room&&room.emit('heal',{to:q.id,f:Math.min(.8,f)}).catch(()=>{});pop(q.x,q.y-70,'+','#7dff9a',0,'other')}}if(n)cntAdd('heals');try{thrHeal(S.mhp*f*n)}catch(e){}return n}
{const _caHZ=castAim;castAim=function(ab,t){if(ab.t!=='hz')return _caHZ(ab,t);const c=clampAim(ab,t.x,t.y),f=ab.f*S.healm;P.face=Math.atan2(c.y-P.y,c.x-P.x);
 const z={x:c.x,y:c.y,r:ab.r,t:ab.dur||.9,m:ab.dur||.9,dur:!!ab.dur,c:hero.cls==='druid'?'nature':'holy'};HZV.push(z);
 if(ab.dur)HZL.push({x:c.x,y:c.y,r:ab.r,t:ab.dur,tk:0,f});else hzHeal(c.x,c.y,ab.r,f);
 if(room)room.emit('spx',{to:'*',k:'hz',z:Z.z,x:Math.round(c.x),y:Math.round(c.y),r:ab.r,d:ab.dur||.9,c:z.c}).catch(()=>{});
 fxAdd({k:'ring',x:c.x,y:c.y,r:ab.r,c:'#ffe9a0',t:.5,m:.5});pop(c.x,c.y-30,ab.n,'#ffe9a0');return}}
{const _uHZ=update;update=function(dt,now){_uHZ(dt,now);for(let i=HZL.length-1;i>=0;i--){const z=HZL[i];z.t-=dt;z.tk-=dt;if(z.tk<=0){z.tk=1;hzHeal(z.x,z.y,z.r,z.f)}if(z.t<=0)HZL.splice(i,1)}for(let i=HZV.length-1;i>=0;i--){HZV[i].t-=dt;if(HZV[i].t<=0)HZV.splice(i,1)}}}
{const _flHZ=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flHZ(x0,x1,y0,y1,tm);try{for(const z of HZV){const a=Math.min(1,z.t/.5,(z.m-z.t)/.25+.2),col=z.c==='nature'?['125,255,106','200,255,170']:['255,233,160','255,250,220'];
 g.save();g.globalAlpha=Math.max(0,Math.min(1,a));const gr=g.createRadialGradient(z.x,z.y,4,z.x,z.y,z.r);gr.addColorStop(0,'rgba('+col[1]+',.35)');gr.addColorStop(.7,'rgba('+col[0]+',.18)');gr.addColorStop(1,'rgba('+col[0]+',.05)');g.fillStyle=gr;g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.6,0,0,7);g.fill();
 g.strokeStyle='rgba('+col[0]+',.9)';g.lineWidth=3;g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.6,0,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.ellipse(z.x,z.y,z.r*.8,z.r*.48,tm*.5,0,7);g.stroke();
 g.globalCompositeOperation='lighter';for(let k=0;k<10;k++){const p=(tm*.7+k*.1)%1,an=k*2.4+z.x,rr=z.r*(.2+.7*((k*37)%10)/10);g.fillStyle='rgba('+col[1]+','+(1-p)*.8+')';g.beginPath();g.arc(z.x+Math.cos(an)*rr,z.y+Math.sin(an)*rr*.6-p*40,2.5,0,7);g.fill()}g.restore()}}catch(e){}}}
{const _spxOn=spTick;spTick=function(){const was=spOn;_spxOn();if(!was&&spOn&&room&&room.on){try{room.on('spx',m=>{const d=m.data||{};if(d.to!=='*'||d.k!=='hz'||m.sameTab||!Z||d.z!==Z.z)return;const dur=Math.max(.5,Math.min(10,num(d.d)||1));HZV.push({x:num(d.x),y:num(d.y),r:Math.max(40,Math.min(200,num(d.r)||130)),t:dur,m:dur,dur:dur>1,c:d.c==='nature'?'nature':'holy'})},()=>{})}catch(e){}}}}

/* läkdocka i Kronstad */
const HD={id:'__lakdocka',hp:.55,abs:0,hot:null,log:[],burstT:6};
function hdPeer(){const st=Z.st&&Z.st.find(s=>s.k==='dummy'),bx=st?st.x+110:30*T,by=st?st.y+70:36*T;
 return{id:HD.id,dummy:1,z:'stad',x:bx,y:by,tx:bx,ty:by,px:bx,py:by,n:'Skadad rekryt',c:'krigare',r:'bask',fa:FA(hero.race),l:hero.lvl,hp:HD.hp,lk:{h:'Hjälm',a:'Brynja',w:'Svärd',sh:1,ap:fixAp(defAp('bask'))},f:Math.PI/2,wk:0,swing:0,dead:0,pv:0,u:'',by:'',iv:{},ar:1500,gn:'',sw:0}}
function hdHeal(f,who){const before=HD.hp;HD.hp=Math.min(1,HD.hp+f);const eff=HD.hp-before;HD.log.push({t:performance.now(),e:eff,o:f-eff});const q=peers.get(HD.id);if(q)pop(q.x,q.y-70,'+'+Math.round(eff*100)+' %','#7dff9a',0,'other')}
function hdTick(dt){peers.delete(HD.id);return;if(!hero||!Z||Z.z!=='stad'){peers.delete(HD.id);return}
 HD.hp=Math.max(.08,HD.hp-.03*dt);HD.burstT-=dt;if(HD.burstT<=0){HD.burstT=7+Math.random()*4;let d=.22;if(HD.abs>0){const u=Math.min(HD.abs,d);HD.abs-=u;d-=u}HD.hp=Math.max(.05,HD.hp-d);const q0=peers.get(HD.id);if(q0){pop(q0.x,q0.y-60,d>0?'-'+Math.round(d*100)+' %':'Absorberat','#ff6a5a',0,'other');fxAdd({k:'boom',x:q0.x,y:q0.y,r:40,t:.3,m:.3})}}
 if(HD.hot){HD.hot.t-=dt;hdHeal(HD.hot.f*dt);if(HD.hot.t<=0)HD.hot=null}
 const now=performance.now();HD.log=HD.log.filter(x=>now-x.t<10000);const q=hdPeer();q.hp=HD.hp;peers.set(HD.id,q)}
{const _uHD=update;update=function(dt,now){_uHD(dt,now);try{hdTick(dt);hdWrapEmit()}catch(e){}}}
function hdWrapEmit(){if(!room||room._hd)return;room._hd=1;const em=room.emit.bind(room);room.emit=(topic,data)=>{if(data&&data.to===HD.id){if(topic==='heal')hdHeal(Math.max(0,Math.min(.8,num(data.f))));else if(topic==='spx'){if(data.k==='abs')HD.abs=Math.max(HD.abs,num(data.v)/S.mhp);if(data.k==='hot')HD.hot={t:num(data.d)||4,f:num(data.v)/S.mhp}}return Promise.resolve()}return em(topic,data)}}
{const _paHD=peerAt;peerAt=function(x,y){const q=_paHD(x,y);return q&&q.dummy?null:q}}
{const _wHD=drawWeather;drawWeather=function(){_wHD();try{const q=peers.get(HD.id);if(!q||Z.z!=='stad')return;const sum=HD.log.reduce((a,x)=>a+x.e,0),ov=HD.log.reduce((a,x)=>a+x.o,0);g.save();g.translate(-camX,-camY);
 tag(q.x,q.y-112,'Läkdocka · '+Math.round(HD.hp*100)+' %'+(HD.abs>0?' · sköld '+Math.round(HD.abs*100)+' %':''),'#7dff9a');if(HD.log.length)tag(q.x,q.y-126,'Läkt '+Math.round(sum*100)+' % senaste 10 s'+(ov>0?' · överläkning '+Math.round(ov*100)+' %':''),'#ffe9a0');g.restore()}catch(e){}}}

/* =================== mål, gruppram, mätare, hemsten, sömlösa kanter, dungeon journal =================== */
/* ---------- 4: målsystem ---------- */
let TGT=null;
const tgtOK=m=>!!m&&!m.dead&&!m.stealth&&targets().includes(m);
function mobAt(wx,wy){let best=null,bd=1e9;for(const m of sphMobs(wx,wy,26+sphMaxR())){if(m.dead||m.stealth)continue;const hy=m.y-(m.r||16);const d=Math.hypot(m.x-wx,hy-wy);if(d<(m.r||16)+26&&d<bd){bd=d;best=m}}return best}
function setTgt(m){TGT=m||null;tgtUI(true)}
{const _nrT=nearest;nearest=function(range){if(tgtOK(TGT)&&Math.hypot(TGT.x-P.x,TGT.y-P.y)-(TGT.r||16)<range)return TGT;return _nrT(range)}}
{const _hmT=hitMob;hitMob=function(m,d,o){const before=m&&m.hp;const r=_hmT(m,d,o);try{if(m&&!(o&&o.dot)&&(!tgtOK(TGT))&&!m.dead)setTgt(m);const dealt=Math.max(0,(before||0)-(m?m.hp:0));if(dealt>0&&!(o&&o.noMeter))mtAdd('d',dealt)}catch(e){}return r}}
addEventListener('pointerdown',e=>{if(!hero||!Z||e.target!==cv||P.dead>0||(typeof ZE!=='undefined'&&ZE.on))return;const w=gmWorld(e.clientX,e.clientY),m=mobAt(w.x,w.y);if(m)setTgt(m);else if(e.pointerType==='mouse'&&e.button===0&&!e.shiftKey){/* klick på marken behåller målet */}},true);
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;const k=e.key.toLowerCase();if(k==='tab'){e.preventDefault();const list=targets().filter(m=>!m.dead&&!m.stealth&&Math.hypot(m.x-P.x,m.y-P.y)<600).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));if(!list.length){setTgt(null);return}const i=list.indexOf(TGT);setTgt(list[(i+1)%list.length])}},true);
function tgtName(m){if(m===DM)return 'Nidhögg';if(m.raidb&&m.ri!=null)return RB[m.ri].n;if(m.raidb)return RB[m.st||0]?RB[m.st||0].n:'Boss';if(m.rare)return m.rare;return (m.el?'Mäster-':'')+(MT[m.t]?MT[m.t].n:'Fiende').toLowerCase().replace(/^./,c=>c.toUpperCase())}
let tgtLast='';function tgtUI(force){let f=$('#tgtF');if(!tgtOK(TGT)){TGT=null;if(f)f.hidden=true;return}
 if(!f){f=el('div',{id:'tgtF'},el('div',{className:'tn'}),el('div',{className:'tb'},el('i'),el('span')),el('div',{className:'td'}),el('button',{type:'button',className:'tx',textContent:'×',on:()=>setTgt(null)}));document.body.append(f)}
 f.hidden=false;const m=TGT,fr=Math.max(0,m.hp/m.mhp),nm=tgtName(m)+' · nv '+(m.lv||'?'),db=Object.keys(m.db||{}).map(k=>DEBN[k]).join(' · ');const key=nm+'|'+Math.round(fr*200)+'|'+db;if(key===tgtLast&&!force)return;tgtLast=key;
 f.querySelector('.tn').textContent=nm;f.querySelector('.tn').style.color=m.raidb||m.wb?'#ff5a3a':m.rare?'#ff8a1e':m.el?'#ffcf6a':'#f3ead8';f.querySelector('.tb i').style.width=(fr*100)+'%';f.querySelector('.tb span').textContent=Math.ceil(fr*100)+' %';f.querySelector('.td').textContent=db}
{const _flT=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flT(x0,x1,y0,y1,tm);try{if(tgtOK(TGT)){const r=(TGT.r||16)+10;g.save();g.strokeStyle='rgba(255,70,50,.9)';g.lineWidth=2.5;g.setLineDash([8,5]);g.lineDashOffset=-tm*20;g.beginPath();g.ellipse(TGT.x,TGT.y+2,r,r*.45,0,0,7);g.stroke();g.restore()}if(allyF){const q=allyF==='me'?P:peers.get(allyF);if(q&&(allyF==='me'||q.z===Z.z)){g.save();g.strokeStyle='rgba(125,255,154,.85)';g.lineWidth=2;g.beginPath();g.ellipse(q.x,q.y+2,24,11,0,0,7);g.stroke();g.restore()}}}catch(e){}}}
/* ---------- 3: gruppram och läkfokus ---------- */
let allyF=null,pfLast='';
function pfList(){const a=[{id:'me',n:hero.name,c:hero.cls,hp:P.hp/S.mhp,dead:P.dead>0,ro:myRole(),far:false}];
 if(P.party)for(const x of P.party.mem){if(x.p===myLab)continue;const q=peers.get(x.p);a.push(q?{id:q.id,n:q.n,c:q.c,hp:num(q.hp,1),dead:!!q.dead,ro:(q.lk&&q.lk.ro)||'dmg',far:q.z!==Z.z||Math.hypot(q.x-P.x,q.y-P.y)>630}:{id:x.p,n:x.n,c:'krigare',hp:0,dead:false,off:1,far:true})}
 const d=peers.get('__lakdocka');if(d&&Z.z==='stad'&&Math.hypot(d.x-P.x,d.y-P.y)<320)a.push({id:d.id,n:d.n,c:'krigare',hp:d.hp,dead:false,ro:'tank',far:false,dummy:1});return a}
function pfUI(){let f=$('#partyF');const L=pfList();if(L.length<2||(!P.party&&!L.some(x=>x.dummy||x.bot))){if(f)f.hidden=true;return}
 if(!f){f=el('div',{id:'partyF'});document.body.append(f)}f.hidden=false;
 const key=L.map(x=>x.id+':'+Math.round(x.hp*100)+(x.dead?'d':'')+(x.far?'f':'')+(allyF===x.id?'*':'')).join('|');if(key===pfLast)return;pfLast=key;
 f.replaceChildren(...L.map(x=>{const col=(CL[x.c]||{}).col||'#888',b=el('button',{type:'button',className:'pf'+(allyF===x.id?' sel':'')+(x.far?' far':'')+(x.dead?' dead':''),on:()=>{allyF=allyF===x.id?null:x.id;pfLast='';pfUI();if(allyF)msg('Läkfokus: '+x.n)}},
  el('div',{className:'pn'},el('i',{style:'background:'+col}),el('span',{textContent:x.n}),el('em',{textContent:x.ro==='tank'?'🛡':x.ro==='heal'?'✚':''})),el('div',{className:'pb'},el('b',{style:'width:'+(x.dead?0:Math.max(0,Math.min(1,x.hp))*100)+'%;background:'+(x.hp<.35?'#ff3a3a':x.hp<.7?'#ffb02a':'#3fd07a')}),el('small',{textContent:x.dead?'Död':x.off?'Offline':Math.round(x.hp*100)+' %'})));return b}))}
{const _saF=spAlly;spAlly=function(range,self){if(allyF){if(allyF==='me')return{self:1,hp:P.hp/S.mhp};const q=peers.get(allyF);if(q&&q.z===Z.z&&!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<=range)return q}return _saF(range,self)}}
{const _caF=castAb;castAb=function(ab){if(ab.t==='allyheal'&&allyF){const q=spAlly(450,true);if(q&&q.self){heal(ab.f*S.healm);return}if(q&&room){room.emit('heal',{to:q.id,f:Math.min(.8,ab.f*S.healm)}).catch(()=>{});fxAdd({k:'beam',x1:P.x,y1:P.y-20,x2:q.x,y2:q.y-20,c:'#7dff9a',t:.5,m:.5});pop(q.x,q.y-70,'Läkt','#7dff9a',0,'other');cntAdd('heals');return}}return _caF.apply(this,arguments)}}
/* ---------- 6: mätare för skada, läkning och hot ---------- */
const MTR={d:0,h:0,th:0,t0:0,last:0};let mtTab='d',mtOn=false,mtLast='';
function mtAdd(k,v){const now=performance.now();if(now-MTR.last>12000){MTR.d=0;MTR.h=0;MTR.th=0;MTR.t0=now}MTR.last=now;MTR[k]+=v;MTR.th+=k==='d'?v*THRM[myRole()]*thrClsMul(hero&&hero.cls):v*.5}
let mtSupp=0;function botMtAdd(b,k,v){if(!b||!(v>0))return;const now=performance.now();if(!b.mt||now-b.mt.last>12000)b.mt={d:0,h:0,th:0,t0:now,last:0};b.mt.last=now;b.mt[k]+=v;b.mt.th+=k==='d'?v*(b.role==='tank'?6:1):v*.5} /* botar i mätaren (Robin 2026-12-11): samma regler som MTR */
function botHealPlayer(b,f){const h0=P.hp;mtSupp++;try{heal(f)}finally{mtSupp--}botMtAdd(b,'h',P.hp-h0)} /* botens heal på spelaren krediteras boten, inte spelaren */
{const _heM=heal;heal=function(f){const b=P.hp;_heM(f);const v=P.hp-b;if(v>0&&!mtSupp)mtAdd('h',v)}}
{const _hdM=hdHeal;hdHeal=function(f,w){_hdM(f,w);mtAdd('h',f*S.mhp)}}
function mtWrapEmit(){if(!room||room._mt)return;room._mt=1;const em=room.emit.bind(room);room.emit=(topic,data)=>{try{if(topic==='heal'&&data&&data.to!==HD.id)mtAdd('h',num(data.f)*S.mhp*.95);if(topic==='spx'&&data&&data.k==='hot')mtAdd('h',num(data.v)*num(data.d||4)*.9)}catch(e){}return em(topic,data)}}
function mtRows(){const dur=s=>Math.max(1,s/1000),rows=[];const me=MTR.last?{n:hero.name,c:hero.cls,d:MTR.d,h:MTR.h,th:MTR.th,t:dur(MTR.last-MTR.t0)}:null;if(me)rows.push(me);
 for(const q of peers.values()){if(q.dummy||!q.mt||q.z!==Z.z)continue;if(!q.bot&&(!P.party||!P.party.mem.some(x=>x.p===q.id)))continue;rows.push({n:q.n,c:q.c,d:q.mt[0],h:q.mt[1],th:q.mt[2],t:Math.max(1,q.mt[3]/10)})}
 return rows.sort((a,b)=>b[mtTab]-a[mtTab])}
function mtUI(){let f=$('#meterF');if(!mtOn){if(f)f.hidden=true;return}if(!f){f=el('div',{id:'meterF'});document.body.append(f)}f.hidden=false;const rows=mtRows(),mx=Math.max(1,...rows.map(r=>r[mtTab]));
 const key=mtTab+'|'+rows.map(r=>r.n+Math.round(r[mtTab])).join(',');if(key===mtLast)return;mtLast=key;
 const head=el('div',{className:'mh'},...[['d','Skada'],['h','Läkning'],['th','Hot']].map(([k,n])=>el('button',{type:'button',className:mtTab===k?'on':'',textContent:n,on:()=>{mtTab=k;mtLast='';mtUI()}})),el('button',{type:'button',textContent:'↺',title:'Nollställ',on:()=>{MTR.d=MTR.h=MTR.th=0;MTR.last=0;for(const b of BOTS)b.mt=null;mtLast='';mtUI()}}),el('button',{type:'button',textContent:'×',on:()=>{mtOn=false;mtUI()}}));
 f.replaceChildren(head,...(rows.length?rows.map(r=>el('div',{className:'mr'},el('b',{style:'width:'+(r[mtTab]/mx*100)+'%;background:'+((CL[r.c]||{}).col||'#888')}),el('span',{textContent:r.n}),el('em',{textContent:mtFmt(r[mtTab])+(mtTab==='th'?'':' · '+mtFmt(r[mtTab]/r.t)+'/s')}))):[el('div',{className:'mr0',textContent:'Ingen strid än'})]))}
const mtFmt=v=>v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e4?(v/1e3).toFixed(0)+'k':v>=1e3?(v/1e3).toFixed(1)+'k':String(Math.round(v));
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;if(e.key.toLowerCase()==='k'&&!e.ctrlKey){e.preventDefault();mtOn=!mtOn;mtLast='';mtUI()}},true);
/* ---------- 2: hemsten ---------- */
const hsHome=()=>hero.hs&&ZN[hero.hs.z]?hero.hs:{z:'stad',x:0,y:0,n:'Kronstad'};
function hearth(){if(!hero)return;const left=(hero.hsT||0)+15*60e3-Date.now();if(left>0){msg('Hemstenen är inte redo · '+Math.ceil(left/60e3)+' min kvar');return}if(!canTp())return;const h=hsHome(),zn=getZone(h.z),x=h.x||zn.sx,y=h.y||zn.sy;closePnl();
 chan={k:'mtp',to:{z:h.z,x,y,hs:1},t:6,m:6,x:P.x,y:P.y};fxAdd({k:'ring',x:P.x,y:P.y,r:60,c:'#5ab0ff',t:.6,m:.6});msg('Hemstenen · reser hem till '+h.n+'…')}
{const _fmH=finishMtp;finishMtp=function(to){_fmH(to);if(to&&to.hs){hero.hsT=Date.now();dirty=1}}}
{const _a10H=act10;act10=function(){const r=_a10H();if(r)return r;if(!Z||!hero)return null;const w=(Z.wps||[]).find(w=>Math.hypot(w.x-P.x,w.y-P.y)<80),s=!w&&Z.z==='stad'?(Z.st||[]).find(s=>s.k==='wp'&&Math.hypot(s.x-P.x,s.y-P.y)<80):null,o=w||s;if(!o)return null;const h=hsHome();if(h.z===Z.z&&Math.hypot((h.x||0)-o.x,(h.y||0)-o.y)<120)return null;
 return{k:'v10',l:'Gör till hem för hemstenen',f:()=>{hero.hs={z:Z.z,x:o.x+40,y:o.y+30,n:Z.z==='stad'?'Kronstad':ZN[Z.z]};dirty=1;msg('Din hemsten leder nu till '+hero.hs.n)}}}}
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;if(e.key.toLowerCase()==='y'&&!e.ctrlKey){e.preventDefault();hearth()}},true);
{const _fhH=fixHero;fixHero=function(h){const n=_fhH(h);if(n&&h){if(h.hs&&typeof h.hs==='object'&&ZN[h.hs.z])n.hs={z:String(h.hs.z),x:num(h.hs.x),y:num(h.hs.y),n:clean(h.hs.n||'').slice(0,30)};n.hsT=num(h.hsT);if(h.lk2&&typeof h.lk2==='object')n.lk2={w:String(h.lk2.w||''),b:(Array.isArray(h.lk2.b)?h.lk2.b:[]).map(String).slice(0,40)}}return n}}
/* ---------- 1: sömlösa kanter ---------- */
{const _flS=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flS(x0,x1,y0,y1,tm);try{if(!Z||!Z.exits)return;const N=Z.N,W2=N*T;
 for(const e of Z.exits){if(!e.full)continue;const _ptx=(typeof P!=='undefined'&&P)?P.x/T:1e9,_pty=(typeof P!=='undefined'&&P)?P.y/T:1e9,_pd=e.d==='n'?_pty:e.d==='s'?N-1-_pty:e.d==='w'?_ptx:N-1-_ptx;if(_pd>15)continue; // streaming steg 2 (v207): samma 15-rutorsgräns som wNbDraw — annars genereras grannen varje bildruta här
  const zt=getZone(e.to);if(!zt||!zt.mm)continue;const Nt=zt.N,s=T*N/Nt;
  let dx=0,dy=0;if(e.d==='e')dx=W2;else if(e.d==='w')dx=-Nt*s;else if(e.d==='s')dy=W2;else dy=-Nt*s;
  if(dx+Nt*s<camX||dx>camX+W/ZOOM+T||dy+Nt*s<camY||dy>camY+H/ZOOM+T)continue;
  g.save();g.imageSmoothingEnabled=false;g.globalAlpha=.85;g.drawImage(zt.mm,dx,dy,Nt*s,Nt*s);g.globalAlpha=1;
  const gx0=e.d==='e'?W2:e.d==='w'?0:0,gy0=e.d==='s'?W2:e.d==='n'?0:0,len=6*T,gr=e.d==='e'?g.createLinearGradient(W2,0,W2+len,0):e.d==='w'?g.createLinearGradient(0,0,-len,0):e.d==='s'?g.createLinearGradient(0,W2,0,W2+len):g.createLinearGradient(0,0,0,-len);
  gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=gr;g.fillRect(dx,dy,Nt*s,Nt*s);g.restore()}}catch(e){}}}
/* ---------- 8: raid-lås och dungeon journal ---------- */
const NAMED={
 'raid:0':[['Gravvaktarens nyckel','ring','Ring'],['Benväktarens hjälm','hjalm','Hjälm'],['Kryptans klinga','vapen','Svärd']],
 'raid:1':[['Frostdrottningens krona','hjalm','Spetshatt'],['Iskall mantel','mantel','Mantel'],['Rimfrostens stav','vapen','Stav']],
 'raid:2':[['Själaslukarens klor','handskar','Klor'],['Skuggornas brynja','rustning','Läderrustning'],['Själsdolken','vapen','Dolk']],
 'raid:3':[['Ärkedemonens horn','hjalm','Hjälm'],['Helvetets axlar','axlar','Skallaxlar'],['Undergångens yxa','vapen','Yxa'],['Demonhjärtat','ring','Ring']],
 'raid2:b0':[['Frostväktarens sköld','skold','Tornsköld'],['Glaciärens stövlar','stovlar','Stövlar'],['Frostväktarens hammare','vapen','Klubba']],
 'raid2:b1':[['Isvävarens vingmantel','mantel','Mantel'],['Snöstormens båge','vapen','Båge'],['Isvävarens handskar','handskar','Handskar']],
 'raid2:b2':[['Isdrottningens tiara','hjalm','Spetshatt'],['Evig vinter','vapen','Stav'],['Drottningens isring','ring','Ring'],['Kristallbrynjan','rustning','Pansar']],
 'nid':[['Nidhöggs fjällsköld','skold','Drakfjällssköld'],['Världsträdets rot','vapen','Stav'],['Drakbanets klinga','vapen','Svärd'],['Nidhöggs öga','ring','Ring'],['Drakvingemantel','mantel','Mantel']]};
const JRN=[{n:'Ärkedemonens sal',z:'raid',lv:'Raid · 4 bossar · nivå 26+',d:'Tänd facklorna för att kalla fram bossarna. Flera samtidigt ger ×10 liv, +25 % rustning och ×3 skada per extra boss, men starkare loot.',b:[
  {id:'raid:0',n:'Gravvaktaren',d:'Röda cirklar faller under spelarna. Slå hårt i närstrid.'},{id:'raid:1',n:'Frostdrottningen',d:'Cirklar som fryser dig fast. Spring ur dem i tid.'},
  {id:'raid:2',n:'Själaslukaren',d:'Kallar på skuggor med jämna mellanrum. Döda dem innan de blir för många.'},{id:'raid:3',n:'Ärkedemonen',d:'Blir farligare under 60 % liv och rasar under 30 %. Fler cirklar ju närmare döden.'}]},
 {n:'Isdrottningens palats',z:'raid2',lv:'Raid · 3 bossar · nivå 58+',d:'Tre bossar i rad i det frusna palatset bakom Isborgen.',b:[{id:'raid2:b0',n:'Frostväktaren',d:'Stark närstridsboss med vakter.'},{id:'raid2:b1',n:'Isvävaren',d:'Snabb och svår att hålla fast.'},{id:'raid2:b2',n:'Isdrottningen',d:'Palatsets härskarinna. Släpper delar av det legendariska setet.'}]},
 {n:'Nidhöggs näste',z:'drake',lv:'Raid · 1 boss · nivå 58+',d:'Draken som gnager på världens rötter. Portalen finns i Eldfjället.',b:[{id:'nid',n:'Nidhögg',d:'Fem faser: eldandning, klor som staplas på tanken (byt tank), istappar från taket, pentagram av eld, rök, grönt slem, förstening i 20 s och han förvandlas till någon i gruppen. Rasar efter 8 minuter.'}]}];
const lkWeek=()=>weekKey();
function lkHas(id){return!!(hero.lk2&&hero.lk2.w===lkWeek()&&hero.lk2.b.includes(id))}
function lkTake(id){if(!hero.lk2||hero.lk2.w!==lkWeek())hero.lk2={w:lkWeek(),b:[]};if(hero.lk2.b.includes(id)){msg('Du har redan lootat den här bossen den här veckan · låset släpps på måndag');return false}hero.lk2.b.push(id);dirty=1;return true}
function namedDrop(id,lv,x,y){const L=NAMED[id];if(!L)return;const [n,s,b]=L[Math.random()*L.length|0];let it=admMk(s,b,4,lv,n);it.named=1;it=fixItem(it)||it;const a=Math.random()*6.28;loot.push({x:(x||P.x)+Math.cos(a)*60,y:(y||P.y)+50+Math.sin(a)*30,k:'sak',it});setTimeout(()=>msg('Namngivet föremål: '+n+'!'),1800)}
{const _rrL=raReward;raReward=function(k){const id='raid:'+k.i;if(!lkTake(id))return;_rrL(k);const m=RAM[k.i];namedDrop(id,Math.max(26,hero.lvl)+DIFF[k.df].ilv+6*(k.n-1)+2,m&&m.x,m&&m.y)}}
{const _drL=drReward;drReward=function(){if(Z.z!=='drake')return;if(!lkTake('nid')){cntAdd('nid');return}_drL();namedDrop('nid',Math.max(60,hero.lvl)+6,DM.x,DM.y)}}
function lkRaid2(cid,m){if(!lkTake(cid))return false;namedDrop(cid,Math.max(60,hero.lvl)+4,m.x,m.y);return true}
function jrnTp(inst){const from={raid:'stad',raid2:'borg',drake:'vulkan'}[inst];if(!from)return;if(!canTp())return;const zn=getZone(from),p=zn.portals.find(q=>q.to===inst);if(!p){msg('Hittar inte ingången');return}
 const s=openSpot(zn,p.x,p.y+70)||{x:p.x,y:p.y+70};closePnl();chan={k:'mtp',to:{z:from,x:s.x,y:s.y},t:3,m:3,x:P.x,y:P.y};fxAdd({k:'ring',x:P.x,y:P.y,r:60,c:'#5ab0ff',t:.6,m:.6});msg('Teleporterar till ingången till '+ZN[inst]+'…')}
function jrnDaysLeft(){const d=new Date(),day=(d.getDay()+6)%7;return 7-day}
PANELS.journal=T2=>{T2.textContent='Dungeon Journal';pnlB.append(Pp('Alla raider, deras bossar och vad de kan släppa. Varje boss ger loot en gång per vecka. Låsen släpps på måndag (om '+jrnDaysLeft()+' dagar).','small'));
 for(const r of JRN){pnlB.append(H3(r.n),Pp(r.lv+' · '+r.d,'small'),el('div',{className:'row',style:'margin:2px 0 6px'},Bt('Teleportera till ingången',()=>jrnTp(r.z),'gold')));
  pnlB.append(el('div',{className:'jgrid'},...r.b.map(b=>el('div',{className:'jcard'+(lkHas(b.id)?' done':'')},el('div',{className:'jh'},el('b',{textContent:b.n}),el('em',{textContent:lkHas(b.id)?'✓ Lootad denna vecka':'Tillgänglig'})),el('div',{className:'jd',textContent:b.d}),
   el('div',{className:'jl'},...(NAMED[b.id]||[]).map(([n,s])=>el('span',{textContent:n+' · '+SLN[s],style:'color:'+RAR[4].c})))))))}};
addEventListener('keydown',e=>{if(!hero||typing()||GM.on)return;if(e.key.toLowerCase()==='l'&&!e.ctrlKey){e.preventDefault();if(pnlK==='journal')closePnl();else openPnl('journal')}},true);
/* ---------- uppdatering ---------- */
function mobTop(){if(document.body.classList.contains('pc'))return;const e=document.querySelector('.evt'),b=e&&e.offsetParent?e.getBoundingClientRect().bottom:90,top=Math.round(Math.max(70,b+6))+'px';for(const id of ['#partyF','#meterF']){const f=$(id);if(f&&!f.hidden&&f.style.top!==top)f.style.top=top}}
{const _uB6=update;update=function(dt,now){_uB6(dt,now);try{tgtUI()}catch(e){}try{pfUI();mobTop();mtWrapEmit();if(now-(mtUI._t||0)>250){mtUI._t=now;mtUI()}/* skademätaren bygger om DOM:en — 4 ggr/s räcker, direktanrop (K/tabb/↺) går fortfarande direkt */;if(allyF&&allyF!=='me'&&!peers.has(allyF))allyF=null}catch(e){}}}
{const _trB6=travel;travel=function(to,o){const r=_trB6(to,o);TGT=null;tgtUI(true);return r}}

