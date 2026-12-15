/* Party-frames uppe till vänster (Robin 2026-12-15 01:32 + kompakt
   omgörning 01:44 efter Diablo Immortal-bilden: v599 tog för mycket plats).
   skärmbild): egen frame (.tl med portrait + HP/mana) och under den
   party-medlemmar + följarbottar med avatar, namn, nivå och HP-bar
   (mana där den är känd: bottar; peer-mana synkas inte i presence).
   Bygger på befintliga gruppramen (#partyF/pfUI i 10-v11.js) — den
   dekoreras i stället för att ersättas, så läkfokus-klick, far/dead/
   offline och mobTop-positioneringen fungerar som förut. "Me"-raden
   döljs (egen frame finns redan överst); läkfokus på sig själv sätts
   genom att trycka på egen portrait. Döljs i portrait (chatten) och
   i Valvets prövning (pv-on döljer den redan, explicit här också). */
(function(){
'use strict';
const st=document.createElement('style');
st.textContent=`
/* Kompakt Diablo Immortal-stil (Robin 2026-12-15 01:44: v599 tog
   väldigt mycket plats): ingen kortbakgrund, liten avatarcirkel med
   guldring, namn bredvid, tunn HP-bar under namnet, liten nivåbadge.
   Mobil: 128 px bred, ~26 px per rad (v599: 154 px, ~37 px/rad). */
#partyF{width:136px;gap:2px}
#partyF .pf{display:grid;grid-template-columns:30px 1fr;gap:6px;align-items:center;
 padding:1px 6px 2px 1px;background:linear-gradient(90deg,#00000073,#00000033 75%,transparent);
 border:none;border-radius:15px;box-shadow:none}
#partyF .pf.me{display:none}
#partyF .pf.sel{border:none;box-shadow:none;background:linear-gradient(90deg,#1d3a1d73,#00000026 75%,transparent)}
#partyF .pf.sel .pfa{box-shadow:0 0 0 1.5px #7dff9a}
.pfa{position:relative;width:30px;height:30px;border-radius:50%;padding:2px;flex:none;
 background:conic-gradient(from 200deg,#8a6a3a,#f3d58a,#7a5a2a,#e8c070,#8a6a3a);
 box-shadow:0 0 0 1.5px #000}
.pfa canvas{width:26px;height:26px;border-radius:50%;display:block;
 background:radial-gradient(circle at 50% 35%,#4a2a24,#120a0a)}
.pflv{position:absolute;right:-5px;bottom:-3px;min-width:16px;height:13px;border-radius:7px;
 background:linear-gradient(#3a2418,#120a08);border:1px solid #e8c070;
 font:800 8.5px/11px Cinzel,serif;color:#f3d58a;text-align:center;padding:0 2px}
.pfr{min-width:0;display:grid;gap:1px}
#partyF .pn{font-size:11px;line-height:13px;gap:3px;padding-right:26px;text-shadow:0 1px 2px #000}
#partyF .pn i{display:none}
#partyF .pb{height:5px;margin-top:0;overflow:visible;background:#000000b3;
 border:1px solid #00000099;border-radius:3px}
#partyF .pb b{border-radius:2px}
#partyF .pb small{position:absolute;right:0;top:-13px;font-size:8.5px;line-height:12px;
 color:#fff;text-shadow:0 1px 2px #000}
.pmp{height:3px;background:#000a;border-radius:2px;overflow:hidden}
.pmp b{display:block;height:100%;background:linear-gradient(#8fb2ff,#2a52c8 55%,#0d1d6a);
 transition:width .2s}
.pfw{cursor:pointer}
.pfw.pfsel{box-shadow:0 0 0 2px #7dff9a,0 4px 14px #000c}
@media (pointer:coarse){
 body:not(.pc) #partyF{width:128px;gap:1px}
 #partyF .pf{grid-template-columns:24px 1fr;gap:5px;padding:1px 5px 2px 1px;border-radius:12px}
 .pfa{width:24px;height:24px}
 .pfa canvas{width:20px;height:20px}
 .pflv{min-width:14px;height:12px;font-size:8px;line-height:10px;right:-4px;bottom:-3px}
 #partyF .pn{font-size:10px;line-height:12px}
 #partyF .pb{height:5px}
 #partyF .pb small{font-size:8px;top:-12px}
 .pmp{height:3px}
}
@media (orientation:portrait){#partyF{display:none!important}}
body.pv-on #partyF{display:none!important}
`;
document.head.appendChild(st);

/* Avatar-cache: en canvas per medlem, ritas om bara när utseendet ändras. */
const avCache=new Map();
function avatarFor(id,cls,race,lk){
  const clean=Object.assign({},lk||{});
  for(const k of ['mo','fo','st','em','sw','cc','au','phone','bag','map','rl','sk'])delete clean[k];
  clean.wt=0;
  let key;try{key=cls+'|'+race+'|'+JSON.stringify(clean)}catch(e){key=cls+'|'+race}
  const hit=avCache.get(id);
  if(hit&&hit.key===key)return hit.cv;
  const cv=document.createElement('canvas');cv.width=96;cv.height=96;
  try{
    const pc=cv.getContext('2d'),old=g;g=pc;
    try{
      const col=(typeof CL!=='undefined'&&CL[cls]&&CL[cls].col)||'#8a6a3a';
      const gr=pc.createRadialGradient(48,38,5,48,48,54);
      gr.addColorStop(0,col+'88');gr.addColorStop(1,'#0a0606');
      pc.fillStyle=gr;pc.fillRect(0,0,96,96);
      pc.setTransform(3.1,0,0,3.1,45,34+44*3.1);
      const draw=(typeof drawPhonePoseHero==='function')?drawPhonePoseHero:drawHero;
      draw(0,0,cls,race,clean,Math.PI/2,0,0,0,0,false,0);
    }finally{g=old}
  }catch(e){}
  avCache.set(id,{key,cv});
  return cv;
}

/* Data per rad ur pfList()-ordningen: nivå, mana, utseende. */
function rowData(x){
  if(x.id==='me')return{lv:hero.lvl,mp:S.mmp?P.mp/S.mmp:null,cls:hero.cls,race:hero.race,
    lk:Object.assign({},typeof LKF!=='undefined'&&LKF?LKF:{},{ap:hero.app})};
  const b=(typeof BOTS!=='undefined')?BOTS.find(y=>y.id===x.id):null;
  if(b)return{lv:hero.lvl,mp:b.mmp?b.mp/b.mmp:null,cls:b.c,race:b.r,lk:b.lk};
  const q=(typeof peers!=='undefined')?peers.get(x.id):null;
  if(q)return{lv:q.l||null,mp:null,cls:q.c||x.c,race:q.r||'bask',lk:q.lk};
  return{lv:null,mp:null,cls:x.c,race:'bask',lk:null};
}

function decorate(){
  const f=document.querySelector('#partyF');
  if(!f||f.hidden||typeof pfList!=='function'||typeof hero==='undefined'||!hero)return;
  let L;try{L=pfList()}catch(e){return}
  const rows=[...f.children];
  rows.forEach((btn,i)=>{
    const x=L[i];if(!x)return;
    btn.classList.toggle('me',x.id==='me');
    const d=rowData(x);
    let av=btn.querySelector('.pfa');
    if(!av){
      av=document.createElement('span');av.className='pfa';
      const lv=document.createElement('b');lv.className='pflv';av.appendChild(lv);
      const right=document.createElement('span');right.className='pfr';
      const pn=btn.querySelector('.pn'),pb=btn.querySelector('.pb');
      if(pn)right.appendChild(pn);
      if(pb)right.appendChild(pb);
      const mp=document.createElement('span');mp.className='pmp';
      mp.innerHTML='<b></b>';right.appendChild(mp);
      btn.append(av,right);
    }
    const cv=avatarFor(x.id,d.cls,d.race,d.lk);
    const oldCv=av.querySelector('canvas');
    if(oldCv!==cv){if(oldCv)oldCv.remove();av.prepend(cv)}
    const lv=av.querySelector('.pflv');
    if(lv){lv.textContent=d.lv||'';lv.style.display=d.lv?'':'none'}
    const mp=btn.querySelector('.pmp');
    if(mp){
      mp.style.display=(d.mp==null)?'none':'';
      if(d.mp!=null)mp.firstChild.style.width=
        Math.max(0,Math.min(1,d.mp))*100+'%';
    }
  });
  /* städa cache för medlemmar som lämnat */
  if(avCache.size>12)for(const id of [...avCache.keys()])
    if(!L.some(x=>x.id===id))avCache.delete(id);
  /* egen portrait visar läkfokus-valet */
  const pfw=document.querySelector('.pfw');
  if(pfw)pfw.classList.toggle('pfsel',
    typeof allyF!=='undefined'&&allyF==='me');
}

if(typeof pfUI==='function'){
  const _pf=pfUI;
  pfUI=function(){const r=_pf.apply(this,arguments);
    try{decorate()}catch(e){}return r};
}
/* läkfokus på sig själv via egen portrait (me-raden är dold) */
document.addEventListener('click',e=>{
  const pfw=e.target.closest&&e.target.closest('.pfw');
  if(!pfw||typeof hero==='undefined'||!hero)return;
  if(typeof allyF==='undefined')return;
  allyF=allyF==='me'?null:'me';
  try{pfLast='';pfUI()}catch(err){}
  if(allyF&&typeof msg==='function')msg('Läkfokus: '+hero.name);
},true);
window.__partyFrames={decorate,avatarFor};
})();
