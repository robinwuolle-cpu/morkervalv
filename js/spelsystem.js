/* Mörkervalv · spelsystem.js — dödsrapport, väska/handlare, stat-system, spellbok-grupper, båtregler
   Utbruten ur js/11-start.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/11-start.js; flytta inte script-taggen. */
// ======= Fas A (Claude): dödsrapport, nivåvarning i målramen, tydligare förvarningar med ljud =======
// --- vem/vad skadar dig: sätts av fiendens AI, markeringar och bossmekaniker, läses av dödsrapporten ---
let FA_MOB=null,FA_CTX=null,FA_SAY='';const FA_HITS=[];
{const _ai=mobAI;mobAI=function(m,dt){const p=FA_MOB;FA_MOB=m;try{return _ai.apply(this,arguments)}finally{FA_MOB=p}}}
{const _vb=vdBoss;vdBoss=function(m){const p=FA_MOB;FA_MOB=m;try{return _vb.apply(this,arguments)}finally{FA_MOB=p}}}
function faSay(t){if(typeof t==='string'&&t.length<48)FA_SAY=t.replace(/[!…]+.*$/,'').trim()}
const faName=m=>m?(m.bn||m.name||(typeof tgtName==='function'?tgtName(m):'')||(MT[m.t]&&MT[m.t].n)||'Fiende'):'';
// markeringar får namn och avsändare när de skapas
{const _ut=urTel;urTel=function(o){try{if(o&&!o.who){o.who=FA_MOB?faName(FA_MOB):'';o.what=FA_SAY||'';o.born=performance.now();faSnd('tel')}}catch(e){}return _ut.apply(this,arguments)}}
// när en markering löser ut vet hurtP vilken det var
{const _tk=urTick;urTick=function(dt){let ctx=null;try{for(const o of UTG){if(o.t-dt<=0&&o.k!=='glade'&&o.k!=='soak'&&urInside(o,P.x,P.y)){ctx={who:o.who||'',what:o.what||'Markering',tele:1};break}}}catch(e){}const p=FA_CTX;FA_CTX=ctx||p;try{return _tk.apply(this,arguments)}finally{FA_CTX=p}}}
{const _hp=hurtP;hurtP=function(d,pvp,src){const h0=P.hp;const r=_hp.apply(this,arguments);try{const got=h0-P.hp;if(got>0){const c=FA_CTX||(FA_MOB?{who:faName(FA_MOB),what:FA_MOB.chan>0||FA_MOB.vchan>0?'Kanalisering':'Slag',lvd:FA_MOB.lvd|0}:pvp?{who:'En annan spelare',what:'Slag'}:{who:'',what:'Skada'});FA_HITS.push({t:performance.now(),d:got,who:c.who,what:c.what,tele:!!c.tele,lvd:c.lvd|0,hp:h0});if(FA_HITS.length>12)FA_HITS.shift()}}catch(e){}return r}}
// --- dödsrapport ---
function faTip(h,all){const w=(h.what||'').toLowerCase();
 if(h.tele)return 'Du stod kvar i den röda markeringen. Rulla (Shift) eller gå ur den innan den fylls helt.';
 if(/dränering|kanalis|återhämt|härda/.test(w))return 'Bossen kanaliserade. Avbryt med en bedövning (t.ex. Rättvisans hammare) medan den gula ringen pulserar.';
 if(/kedj/.test(w))return 'Skuggkedjan bröts av avståndet. Håll dig nära den du är kedjad till.';
 if(/kollaps|golv/.test(w))return 'Golvet brann utanför ringen. Gå in mot mitten när kanten spricker.';
 if(h.lvd>=4)return 'Fienden var +'+h.lvd+' nivåer över dig. Kliv ur Krossande slag och spara en bedövning till Återhämtning – eller ta med en vän.';
 const big=all.filter(x=>x.d>S.mhp*.25).length;if(big>=2)return 'Flera stora träffar i rad. Blocka/parera (R) eller använd en sköld när fienden laddar.';
 return 'Använd läkedryck (E) tidigare, och dra färre fiender samtidigt.'}
/* dödsrapporten stängs med kontroll-X eller Mellanslag (Robin 16:28) */
let faPrevX=true,faPrevSp=true;
setInterval(()=>{const e=document.getElementById('faDeath');
 const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g&&g.connected):null;
 const x=!!(gp&&gp.buttons[0]&&gp.buttons[0].pressed);
 const sp=typeof spAct!=='undefined'&&!!spAct;
 if(e&&!e.hidden&&((x&&!faPrevX)||(sp&&!faPrevSp))){e.hidden=true;clearTimeout(e._t)}
 faPrevX=x;faPrevSp=sp},50);
function faReport(){try{const now=performance.now(),recent=FA_HITS.filter(h=>now-h.t<10000);if(!recent.length)return;const last=recent[recent.length-1],top=[...recent].sort((a,b)=>b.d-a.d).slice(0,3);
 let e=document.getElementById('faDeath');if(!e){e=document.createElement('div');e.id='faDeath';e.style.cssText='position:fixed;left:50%;top:108px;transform:translateX(-50%);z-index:46;width:min(420px,86vw);background:#140c0aee;border:2px solid #8a3a2a;border-radius:12px;padding:10px 14px;color:#f3ead8;font:15px/1.4 "Alegreya Sans",sans-serif;box-shadow:0 8px 30px #000c';e.addEventListener('click',()=>{e.hidden=true});document.body.append(e)}
 e.textContent='';const h=document.createElement('div');h.style.cssText='font:700 17px Cinzel,serif;color:#ff8a6a';h.textContent='Du dog';const c=document.createElement('div');c.style.marginTop='2px';c.textContent='Dödsorsak: '+(last.what||'Skada')+(last.who?' från '+last.who:'')+' · '+Math.round(last.d)+' skada';
 const ul=document.createElement('div');ul.style.cssText='margin-top:6px;font-size:14px;opacity:.9';ul.textContent='Största träffarna: '+top.map(x=>Math.round(x.d)+' ('+(x.what||'Skada')+(x.who?', '+x.who:'')+')').join(' · ');
 const tp=document.createElement('div');tp.style.cssText='margin-top:8px;color:#ffd27a;font-size:14px';tp.textContent='Tips: '+faTip(last,recent);const cl=document.createElement('div');cl.style.cssText='margin-top:6px;font-size:12px;opacity:.6';cl.textContent='Tryck för att stänga · ✕ på kontrollen eller Mellanslag på PC';
 const xb=document.createElement('button');xb.type='button';xb.textContent='✕';xb.setAttribute('aria-label','Stäng dödsrapporten');xb.style.cssText='position:absolute;right:6px;top:6px;width:44px;height:44px;border:0;border-radius:10px;background:transparent;color:#ffb09a;font-size:20px;line-height:1;cursor:pointer';xb.addEventListener('click',ev=>{ev.stopPropagation();e.hidden=true;clearTimeout(e._t)});h.style.paddingRight='44px';e.append(xb,h,c,ul,tp,cl);e.hidden=false;clearTimeout(e._t);e._t=setTimeout(()=>{e.hidden=true},12000);FA_HITS.length=0}catch(x){}}
{const _di=die;die=function(){const was=P.dead>0;const r=_di.apply(this,arguments);try{if(!was&&P.dead>0&&!(P.duel))setTimeout(faReport,0)}catch(e){}return r}} /* die anropas inifrån hurtP: vänta tills den dödande träffen hunnit registreras (ChatGPT #23) */
// --- nivåvarning i målramen ---
const FA_LV=['', 'Lite starkare', 'Starkare', 'Krossande slag (kliv ur konen)', 'Krossande slag · läker sig vid 50 % – avbryt!', 'Krossande slag · läker sig – avbryt! · raseri under 25 %'];
const FA_LVC=['', '#ffe28a', '#ffc85a', '#ff9a3a', '#ff5a3a', '#ff3a6a'];
{const _tu=tgtUI;tgtUI=function(force){const r=_tu.apply(this,arguments);try{const f=document.getElementById('tgtF');if(!f||f.hidden)return r;let w=f.querySelector('.fa-lv');if(!w){w=document.createElement('div');w.className='fa-lv';w.style.cssText='font:700 12px/1.25 "Alegreya Sans",sans-serif;margin-top:2px';f.insertBefore(w,f.querySelector('.tb'))}
 const m=TGT,d=m&&m.lvd|0;const t=d>0?'+'+d+' nivå'+(d>1?'er':'')+' · '+FA_LV[d]:'';if(w._t!==t){w._t=t;w.textContent=t;w.hidden=!t;w.style.color=FA_LVC[d]||''}}catch(e){}return r}}
// --- tydligare förvarningar: »flytta dig« = röd markering som blinkar snabbare mot slutet + varningsljud; »avbryt« = gul ring + AVBRYT! över fienden + klockljud ---
function faSnd(k){try{if(!AC||!AUD||!AUD.sfx||!SETG.sfx)return;const t=AC.currentTime+.01;
 if(k==='tel'){if(performance.now()-(faSnd.lt||0)<250)return;faSnd.lt=performance.now();aTone(t,180,.35,{type:'sawtooth',f2:120,v:.045,lp:900})}
 else if(k==='tick'){aTone(t,660,.08,{type:'square',v:.03,lp:2000})}
 else if(k==='kick'){[0,7,12].forEach((s,i)=>aTone(t+i*.06,880*Math.pow(2,s/12),.25,{type:'triangle',v:.05,rv:.3}))}}catch(e){}}
{const _u=update;update=function(dt){_u.apply(this,arguments);try{if(!Z||P.dead>0)return;
 // en kort tick strax innan en markering du står i löser ut, och "Flytta dig!" en gång
 for(const o of UTG){if(o.k==='glade'||o.k==='soak')continue;if(!o.faW&&o.t<.45&&urInside(o,P.x,P.y)){o.faW=1;faSnd('tick');pop(P.x,P.y-96,'Flytta dig!','#ff6a4a')}}
 // kanalisering som går att avbryta: klocka när den börjar
 for(const m of mobs){const ch=(m.chan>0||m.vchan>0)&&!m.dead;if(ch&&!m.faCh){m.faCh=1;if(Math.hypot(m.x-P.x,m.y-P.y)<700)faSnd('kick')}else if(!ch&&m.faCh)m.faCh=0}}catch(e){}}}
// pulserande kant på markeringarna (2D) – snabbare puls ju närmare träffen
{const _fl=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_fl.apply(this,arguments);try{if(!Z||!UTG.length)return;for(const o of UTG){if(o.k==='glade'||o.k==='soak')continue;const left=Math.max(0,o.t),hz=left<.5?14:left<1?8:4,a=.45+.45*Math.abs(Math.sin(tm*hz));g.save();g.strokeStyle='rgba(255,235,200,'+a.toFixed(2)+')';g.lineWidth=3;g.setLineDash([10,6]);g.lineDashOffset=-tm*40;
  if(o.k==='circle'||o.k==='ring'){g.beginPath();g.ellipse(o.x,o.y,o.r,o.r*.62,0,0,7);g.stroke()}
  else if(o.k==='cone'){g.translate(o.x,o.y);g.scale(1,.62);g.beginPath();g.moveTo(0,0);g.arc(0,0,o.r,o.a-o.sp,o.a+o.sp);g.closePath();g.stroke()}
  else if(o.k==='line'){g.translate(o.x,o.y);g.rotate(o.a);g.strokeRect(0,-o.w/2,o.len,o.w)}g.restore()}}catch(e){}}}
// AVBRYT! över en fiende som kanaliserar
{const _dm=drawMob;drawMob=function(m,tm){_dm.apply(this,arguments);try{if(m&&!m.dead&&(m.chan>0||m.vchan>0)){const y=m.y-(m.r||16)*2.6-34,s=1+.12*Math.sin(tm*10);g.save();g.translate(m.x,y);g.scale(s,s);g.font='900 17px Cinzel,serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='#1a0f08';g.strokeText('AVBRYT!',0,0);g.fillStyle='#ffd34d';g.fillText('AVBRYT!',0,0);g.restore();g.save();g.strokeStyle='rgba(255,211,77,.9)';g.lineWidth=3;g.beginPath();g.ellipse(m.x,m.y,(m.r||16)*2.4,(m.r||16)*1.1,0,0,7);g.stroke();g.restore()}}catch(e){}}}
requestAnimationFrame(frame);

// ===== v191 · mobilvänlig väska och handlare (Robins #21, ChatGPT #24) =====
// På korta/smala skärmar öppnas föremålsdetaljen som egen helskärmsvy med Tillbaka överst
// och knapparna i en fast list längst ner. Rutnätet får då hela panelen.
{
 const MQ='(max-width:900px),(max-height:600px)';
 const st=document.createElement('style');st.id='mvSheetCss';
 st.textContent=`.sheetBack,.sheetX{display:none}
@media ${MQ}{
 .det.sheet{position:fixed;top:0;left:0;right:0;bottom:0;z-index:60;background:#140c0a;margin:0;border:0;max-height:none!important;overflow:hidden;display:flex;flex-direction:column;
  padding:max(8px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) 0 max(14px,env(safe-area-inset-left))}
 .det.sheet .sheetTop{display:flex;gap:8px;flex:none;padding-bottom:6px;border-bottom:1px solid #3a2c26}
 .det.sheet .sheetBack{display:flex;align-items:center;justify-content:center;min-height:46px;font-size:17px;flex:1 1 auto}
 .det.sheet .sheetX{display:flex;align-items:center;justify-content:center;min-height:46px;min-width:52px;font-size:18px;flex:none}
 .det.sheet .sheetBody{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:8px 0;display:flex;flex-direction:column;gap:8px}
 .det.sheet .sheetBar{flex:none;background:#140c0a;border-top:1px solid #3a2c26;padding:8px 0 max(10px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px}
 .det.sheet .sheetBar .row{display:flex;flex-wrap:wrap;gap:8px;margin:0}
 .det.sheet .sheetBar .btn{flex:1 1 30%;min-height:48px;font-size:16px}
 .det.sheet .sheetBar input{min-height:44px;font-size:16px;flex:1 1 40%}
 .det.sheet .cmp,.det.sheet .icard{flex:0 0 auto}
 #pnl .btn{min-height:44px}
 #pnl .tabs .btn,#pnl .tab{min-height:42px}
 #pnl .grid.bag{grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}
 #pnl .li,#pnl li{min-height:44px}
 #pnl .tabs{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch}
 #pnl .tabs::-webkit-scrollbar{display:none}
 #pnl .tabs>*{flex:none}
}
@media (orientation:landscape) and (max-height:600px){
 .panel.bagPnl #pnlB>.bag2{display:grid!important;grid-template-columns:minmax(230px,40%) minmax(0,1fr);gap:10px}
 .panel.bagPnl .bagR>h3{margin:0 0 2px}
 .panel.bagPnl .bagR .srch{padding:6px 10px;margin:0 0 4px}
 .panel.bagPnl .bagR .row{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;gap:6px}
 .panel.bagPnl .bagR .row .btn{flex:none;min-height:38px}
 .panel.bagPnl #pnlB>p.small{display:none}
 .panel.bagPnl #pnlB>.row{margin:4px 0 0}
 .panel.bagPnl #pnlB>.row .btn{min-height:40px}
 .panel.bagPnl .bagR .grid.bag{min-height:0}
}
@media (orientation:portrait) and (max-width:900px){
 .panel.bagPnl .bagL{flex:0 0 min(42%,270px)}
}
@media (orientation:portrait) and (max-width:900px),(orientation:landscape) and (max-height:600px){
 .panel.bagPnl .bagL{display:grid;grid-template-rows:minmax(0,1fr);overflow:clip}
 .panel.bagPnl #pnlB:has(>.det>.cmp2)>.bag2 .bagL{display:grid}
 .panel.bagPnl .bagL h3,.panel.bagPnl .bagL .rotB{display:none}
 .panel.bagPnl .cpaper{grid-template-columns:clamp(34px,6vw,48px) minmax(0,1fr) clamp(34px,6vw,48px);grid-template-rows:minmax(0,1fr);align-items:stretch;gap:4px;padding:4px;min-height:0}
 .panel.bagPnl .ccol{grid-template-rows:repeat(5,minmax(0,1fr));gap:3px;min-height:0}
 .panel.bagPnl .cpaper .cslot{min-height:0!important;padding:0;display:grid;place-items:center}
 .panel.bagPnl .cslot .cellBase,.panel.bagPnl .cslot .cellStat{display:none}
 .panel.bagPnl .cslot>.iicon{display:block;width:min(34px,88%)!important;height:auto!important;aspect-ratio:1}
 .panel.bagPnl .cslot .slotLab{display:block;font-size:10px;line-height:1.1;color:#c9b58c}
 .panel.bagPnl .cmid{grid-template-rows:minmax(0,1fr) auto;align-content:stretch;gap:3px;min-height:0;min-width:0}
 .panel.bagPnl .cmid canvas{height:100%;min-height:0;object-fit:contain}
 .panel.bagPnl .charStats{grid-template-columns:repeat(3,minmax(0,1fr))}
}`;
 document.head.appendChild(st);
 const SELV=['sel','sellSel','binSel','spSel','secSel','inspSel'];
 const clearSel=()=>{for(const v of SELV){try{if(eval('typeof '+v)!=='undefined')eval(v+'=null')}catch(e){}}};
 const mobile=()=>{try{return matchMedia(MQ).matches}catch(e){return false}};
 const sheetify=(d,it)=>{try{
  if(!it||!d||!mobile())return d;
  d.classList.add('sheet');
  const back=Bt('← Tillbaka',()=>{clearSel();d.remove();try{renderPnl()}catch(e){}});back.classList.add('sheetBack');
  const x=Bt('✕',()=>{clearSel();d.remove();try{closePnl()}catch(e){}});x.classList.add('sheetX');x.setAttribute('aria-label','Stäng');
  const kids=[...d.childNodes],rows=kids.filter(c=>c.classList&&c.classList.contains('row'));
  const body=el('div',{className:'sheetBody'});kids.filter(c=>!rows.includes(c)).forEach(c=>body.append(c));
  d.append(el('div',{className:'sheetTop'},back,x),body);
  if(rows.length){const bar=el('div',{className:'sheetBar'});rows.forEach(r=>bar.append(r));d.append(bar)}
 }catch(e){}return d};
 {const _f=itemDetail;itemDetail=function(it,buttons){return sheetify(_f.apply(this,arguments),it)}}
 {const _f=itemCompare;itemCompare=function(it){return sheetify(_f.apply(this,arguments),it)}}
 // Stäng arket med webbläsarens/telefonens bakåt-tangent (Escape på PC)
 addEventListener('keydown',e=>{if(e.key==='Escape'){const s=document.querySelector('.det.sheet .sheetBack');if(s){e.stopPropagation();s.click()}}},true);
}

// ===== v200 · DI-layout (Robin 18:34): förmågorna i en båge runt attackknappen,
// försvar (rulla, parera, rasförmåga) i en yttre båge vid sidan, ult ovanför attack,
// drycken uppe vid attacken (som i Diablo Immortal) och maten längst ut.
// Primary är nu dominant (~2× förmågorna, som DI) och rulla är en diamant (CSS i index.html). =====
{
 const st=document.createElement('style');st.id='mvRingCss';document.head.appendChild(st);
 // cx,cy = attackknappens mitt mätt från höger/nederkant. Vinkel 180 = rakt åt vänster, 90 = rakt upp.
 const place=(cx,cy,R,deg,size)=>{const a=deg*Math.PI/180,L=-R*Math.cos(a),U=R*Math.sin(a);return{r:Math.max(4,Math.round(cx+L-size/2)),b:Math.max(4,Math.round(cy+U-size/2))}};
 const build=()=>{
  const h=innerHeight,k=Math.max(.72,Math.min(1,(h-40)/340)); // krymp på låga skärmar
  const A=Math.round(96*k),cx=6+A/2,cy=6+A/2;
  const S=Math.max(54,Math.round(58*k)),R1=Math.round(170*k);
  const D=Math.max(50,Math.round(50*k)),R2=Math.round(214*k);
  const css=[`#pad #bAtk{right:6px;bottom:6px;width:${A}px;height:${A}px}`];
  // bA0 närmast tummen (vänster), sedan uppåt i bågen; bA4 (blå kant) högst upp
  ['bA0','bA1','bA2','bA3'].forEach((id,i)=>{const p=place(cx,cy,R1,184-i*30,S);css.push(`#pad #${id}{right:${p.r}px;bottom:${p.b}px;width:${S}px;height:${S}px}`)});
  // Innerbågen håller försvaret nära attack, med rasförmågan i ytterbågen.
  const defenseSize=Math.max(44,Math.round(48*k));
  const defenseRadius=A/2+defenseSize/2+10;
  for(const [id,p,size] of [
   ['bRoll',place(cx,cy,defenseRadius,180,defenseSize),defenseSize],
   ['bPar',place(cx,cy,defenseRadius,130,defenseSize),defenseSize],
  ])css.push(`#pad #${id}{right:${p.r}px;bottom:${p.b}px;width:${size}px;height:${size}px}`);
  // Lägg ult och mat längs bågens vänsterkant, ovanför chatten.
  const utilitySize=Math.max(42,Math.round(44*k));
  const utilityRight=Math.round(cx+R1+48-utilitySize/2);
  css.push(`#pad #bPot{right:6px;bottom:${6+A+Math.round(10*k)}px;width:${utilitySize}px;height:${utilitySize}px}`);
  ['bUlt','bQk'].forEach((id,i)=>{
   const bottom=Math.round(145*k+i*(utilitySize+8)-utilitySize/2);
   css.push(`#pad #${id}{right:${utilityRight}px;bottom:${bottom}px;width:${utilitySize}px;height:${utilitySize}px}`);
  });
  css.push(`#pad #bPar{border-color:#e8e1cf}#pad #bRoll{border-color:#7fd0ff}`);
  st.textContent=css.join('\n');
 };
 build();addEventListener('resize',build);addEventListener('orientationchange',()=>setTimeout(build,200));
 // En gång: gamla egna knapplägen nollställs så att den nya layouten syns (de kan flyttas igen i Inställningar)
 try{if(!localStorage.getItem('mv_lay200')){localStorage.setItem('mv_lay200','1');if(typeof LAY!=='undefined'&&Object.keys(LAY).some(k=>k!=='s')){const s=LAY.s;LAY={};if(s)LAY.s=s;saveLay();applyLay()}}}catch(e){}
}

// ===== v223 · Nytt stat-system (Robin 23:26, #64): föremål ger inga stats – styrkan kommer från level
// och från uppgraderingar per plats som betalas med Raidessens från raidbossar (förut valvorber). Litet tak (+12,5 %). =====
const VO_MAX=50,VO_STEP=.0025,VO_SLOTS=[...SLOTS,'skold'];
const voCost=u=>1+Math.floor(u/20); // v329: Raidessens för nivå u→u+1 (90 per plats, ~810 totalt ≈ 3 mån på Normal)
const voN={vapen:'Vapen',hjalm:'Hjälm',axlar:'Axlar',rustning:'Rustning',handskar:'Handskar',stovlar:'Stövlar',mantel:'Mantel',ring:'Ring',skold:'Sköld'};
{
 let vcK='',vcE=null;
 // en "normalgrej" per plats på spelarens level (Uncommon-nivå), förstärkt med platsens uppgradering
 const virtEq=()=>{const up=hero.vu||(hero.vu={}),l=hero.lvl|0,key=l+'|'+VO_SLOTS.map(k=>(up[k]|0)+(hero.eq[k]?hero.eq[k].id:'')).join(',')+'|'+(hero.eq.dolk2?hero.eq.dolk2.id:'');
  if(key===vcK&&vcE)return vcE;const e={};
  for(const k of [...VO_SLOTS,'dolk2']){const r=hero.eq[k];if((k==='skold'||k==='dolk2')&&!r)continue;
   const it={id:'v'+k,s:k,b:r?r.b:(SL[k]||[''])[0],r:1,lv:Math.max(1,l),dmg:0,def:0,hp:0,mp:0,res:0,crit:0,block:0,hit:0,dodge:0,vg:1};
   baseStats(it,RAR[1].m*(1+VO_STEP*(up[k]|0)));
   if(r){for(const f of ['fx','en','imm','pvp'])if(r[f]!=null)it[f]=r[f];if(r.pvp)it.res=r.res|0}
   e[k]=it}
  vcK=key;vcE=e;return e};
 {const _st=st;st=function(){if(!hero||!hero.eq)return _st.apply(this,arguments);const real=hero.eq;hero.eq=virtEq();try{return _st.apply(this,arguments)}finally{hero.eq=real}}}
 {const _sl=statLines;statLines=function(it){if(it&&!it.vg){const o=[];if(it.fx&&FXN[it.fx])o.push(FXN[it.fx]+'-effekt');if(it.ru&&RUNES[it.ru])o.push(RUNES[it.ru].n+': '+RUNES[it.ru].d);if(it.pvp)o.push('PvP-motstånd');if(VO_SLOTS.includes(it.s))o.push('Platsnivå '+((hero.vu||{})[it.s]|0));return o}return _sl.apply(this,arguments)}}
 // Valvorber borttagna 2026-12-16 (rensning, Robin 02:53): de gick inte att använda till något sedan v329.
 // Gamla värden i sparfilen (hero.vo) ligger kvar men läses inte. Platsuppgraderingen betalas med Raidessens.
 // ---- panel: Platsuppgradering ----
 PANELS.vorb=function(T){try{T.textContent='Platsuppgradering'}catch(e){}const up=hero.vu||(hero.vu={});let tot=0;VO_SLOTS.forEach(k=>tot+=up[k]|0);
  const kids=[el('h2',{},'Platsuppgradering'),
   el('p',{className:'small'},'Föremål ger inga stats. Uppgradera platserna med Raidessens från raidbossar. Varje nivå ger +0,25 % på platsens grundvärden, högst nivå '+VO_MAX+' (+12,5 %). Nivån sitter på platsen – du kan byta föremål fritt.'),
   el('p',{},'Raidessens: '+(hero.mat.essens|0)+' · Total nivå: '+tot+' / '+VO_MAX*VO_SLOTS.length)];
  for(const k of VO_SLOTS){const u=up[k]|0,c=voCost(u),mx=u>=VO_MAX;
   kids.push(el('div',{className:'row'},el('span',{style:'flex:1'},(voN[k]||k)+' · nivå '+u+(mx?' (max)':'')),
    mx?el('span',{},'✔'):Bt('+1 ('+c+' essens)',()=>{if((hero.mat.essens|0)<c){msg('Du behöver '+c+' Raidessens.');return}hero.mat.essens-=c;up[k]=u+1;recalc();try{save&&save()}catch(e){};renderPnl()})))}
  kids.push(el('p',{className:'small'},'Raidessens (en gång per boss och vecka): Gravvaktaren, Frostdrottningen, Själaslukaren 10 · Ärkedemonen 20 · Nidhögg 25. Svårare nivå ger mer. Du kan också trycka på ett föremål du har på dig (B eller C) och uppgradera där.'));
  pnlB.append(...kids.slice(1))};
 // ▲ betyder nu bara att platsen är tom (föremål har inga stats att jämföra)
 if(typeof isUpg==='function'){isUpg=function(it){return !!(it&&VO_SLOTS.includes(it.s)&&hero&&hero.eq&&!hero.eq[it.s])}}
 if(PANELS.smith){const _sm=PANELS.smith;PANELS.smith=function(){const r=_sm.apply(this,arguments),b=Bt('⬆ Platsuppgradering ('+(hero.mat.essens|0)+' Raidessens)',()=>{closePnl();openPnl('vorb')});
  if(Array.isArray(r)){r.unshift(b);return r}try{(r&&r.prepend?r:pnlB).prepend(b)}catch(e){}return r}}
}

// ===== v225 · Rättvis styrka (Robin 23:37): alla level 60 lika starka (paragon ger ingen styrka),
// mana-kostnad i procent av maxmana (läkning dyrare), blocktak 30 %, och PvP-regler mot "omöjlig att döda" =====
{
 const HEALRX=/läk|heligt ljus|helande|förnyelse|vård|bön|livets|regn|ljusbarriär/i;
 const isHealAb=a=>a&&(a.t==='allyheal'||a.t==='hot'||HEALRX.test(a.n||''));
 // 1) paragon ger ingen styrka i stats (nivån och titeln finns kvar)
 {const _st=st;st=function(){if(!hero)return _st.apply(this,arguments);const rp=hero.par;hero.par=0;let o;try{o=_st.apply(this,arguments)}finally{hero.par=rp}
  try{if(o){if(o.block>.3)o.block=.3;
   // 4) PvP: tankrollens bonus halveras (liv +10 % i st f +20 %, försvar +7,5 % i st f +15 %)
   const sp=specOf();if(sp&&sp.r==='tank'&&typeof pvpCtx==='function'&&pvpCtx()){o.mhp=Math.round(o.mhp*1.1/1.2);o.def=Math.round(o.def*1.075/1.15)}}}catch(e){}return o}}
 // 2) mana-kostnad: grundkostnaden räknas om till procent av maxmana (designat för ~500 mana); läkning ×1,25
 {const _al=abList;abList=function(){const l=_al.apply(this,arguments);try{const mm=(S&&S.mmp)||400;return l.map(a=>{if(!a||!a.mp||a.mpPct)return a;const pct=a.mp/500*(isHealAb(a)?1.25:1);return Object.assign({},a,{mp:Math.max(1,Math.round(mm*pct)),mpPct:1})})}catch(e){return l}}}
 // 3) PvP: läkningen avtar 1 % per 10 s strid (minst 40 %), utöver den gamla −30 %
 let pvp0=0;{const _he=heal;heal=function(f){try{if(typeof pvpCtx==='function'&&pvpCtx()){const now=performance.now();if(!pvp0||now-pvp0>60000&&!P.duel)pvp0=now;f*=Math.max(.4,1-.01*Math.floor((now-pvp0)/10000))}else pvp0=0}catch(e){}return _he.call(this,f)}}
}

// ===== Legendariska krafter borttagna (Robin 23:39): nya föremål får ingen kraft, gamla tappar den vid inloggning =====
{
 const strip=it=>{if(it&&it.pw!=null)delete it.pw;return it};
 {const _mk=mkItem;mkItem=function(){return strip(_mk.apply(this,arguments))}}
 if(typeof mkSet==='function'){const _ms=mkSet;mkSet=function(){return strip(_ms.apply(this,arguments))}}
 {const _bg=begin;begin=function(h){try{if(h){for(const it of (h.bag||[]))strip(it);for(const k in (h.eq||{}))strip(h.eq[k]);for(const it of (h.bank||[]))strip(it)}}catch(e){}return _bg.apply(this,arguments)}}
}
// Setbonusar borttagna (Robin 23:40): set räknas för utseende (4 delar ger nytt utseende via look()) men ger inga bonusar — bonusblocket i st() (js/2-regler.js) är borttaget.
// ===== Förmågeträd försvagade (Robin 23:45): varje nod ger högst 5 % totalt vid full nivå.
// Procentnoder skalas så att max-nivån = 5 %; övriga noder (radie, sekunder, effekter) ger högst en poängs effekt totalt. =====
{
 const pctOf=d=>{const m=String(d||'').match(/(\d+(?:[.,]\d+)?)\s*%/);return m?parseFloat(m[1].replace(',','.')):0};
 const fmt=v=>(Math.round(v*100)/100).toString().replace('.',',');
 {const _sk=skNodes;skNodes=function(){const N=_sk.apply(this,arguments),A=arguments;try{return N.map(n=>{if(!n||n.weak||!n.ap)return n;const mx=Math.max(1,n.max|0),p=pctOf(n.d);
  // mät den verkliga effekten vid full nivå och skala så att inget värde ändras mer än 5 %
  let s=p>0?Math.min(1,5/(p*mx)):1/mx;const ap=n.ap;
  try{const ab=A[0],b=JSON.parse(JSON.stringify(ab)),x=JSON.parse(JSON.stringify(ab));ap(x,mx);let rel=0;
   for(const k in x){if(typeof x[k]!=='number')continue;const o=b[k];if(typeof o==='number'&&o!==0)rel=Math.max(rel,Math.abs(x[k]/o-1));else if(o==null&&k!=='dmx')rel=Math.max(rel,Math.abs(x[k]-1))}
   if(rel>0)s=Math.min(1,.05/rel)}catch(e){}
  const d=String(n.d).replace(/(\d+(?:[.,]\d+)?)/,v=>fmt(parseFloat(v.replace(',','.'))*s));
  return Object.assign({},n,{weak:1,d,ap:(a,r)=>ap(a,r*s)})})}catch(e){return N}}}
}
// ===== Spellboken grupperad (Robin 23:50): Healing, Damage, Protection, Övrigt =====
{
 /* Kategorier efter förmågans data (Robin 2026-12-16): Damage, Healing, Tank & skydd, CC, Mobilitet, Förstärkning, Övrigt */
 const ORD=['Damage','Healing','Tank & skydd','CC','Mobilitet','Förstärkning','Övrigt'];
 const HEAL=/^(allyheal|chainheal|hotally|hz|hot|grpheal|nova)$/,MOB=/^(leap|charge|tele|blink|gate|vanish|stealth)$/,
  DMG=/^(basic|target|ring|shot|dot|volley|thunder|beam|execute)$/,CCD=/^(stun|fear|freeze|slow|root|silence|sleep)$/;
 const catAb=a=>{if(!a)return 'Övrigt';const t=a.t||'';
  if(HEAL.test(t))return 'Healing';
  if(t==='taunt'||a.taunt||t==='absorb'||t==='wall'||(t==='buff'&&/^(dr|immune|dodge)$/.test(a.k||'')))return 'Tank & skydd';
  if(MOB.test(t))return 'Mobilitet';
  if(CCD.test(a.deb||''))return 'CC';
  if(DMG.test(t)||a.m>0)return 'Damage';
  if(t==='buff')return 'Förstärkning';
  return 'Övrigt'};
 window.spCatAb=catAb;
 {const _rp=renderPnl;renderPnl=function(){const r=_rp.apply(this,arguments);try{const g=pnlB.querySelector('.spgrid:not(.spcat)');if(!g)return r;const h=g.previousElementSibling;if(!h||!/Alla förmågor/.test(h.textContent))return r;
  const groups={};ORD.forEach(k=>groups[k]=[]);
  const book=spBook(),kids=[...g.children];
  kids.forEach((c,i)=>{const ab=book.length===kids.length?book[i]:book.find(x=>(c.textContent||'').indexOf(x.n)>=0);groups[catAb(ab)].push(c)});
  const frag=document.createDocumentFragment();
  for(const k of ORD){if(!groups[k].length)continue;frag.append(H3(k),el('div',{className:'spgrid spcat'},...groups[k]))}
  h.textContent='Alla förmågor';h.after(frag);g.remove()}catch(e){}return r}}
}
// ===== Förmågor nerfade/komprimerade (Robin 23:51): stora multiplikatorer krymps.
// Skada: upp till 150 % oförändrat, däröver halveras överskottet (300 % → 225 %, 400 % → 275 %, 500 % → 325 %).
// Läkning i % av liv: upp till 10 % oförändrat, däröver halveras överskottet (35 % → 22,5 %). =====
{
 const cm=m=>m>1.5?+(1.5+(m-1.5)*.5).toFixed(3):m, cf=f=>f>.1?+(.1+(f-.1)*.5).toFixed(3):f;
 const nerf=a=>{if(!a||a.nrf)return a;const o=Object.assign({},a,{nrf:1});if(typeof o.m==='number')o.m=cm(o.m);if(typeof o.f==='number'&&o.f<1)o.f=cf(o.f);return o};
 {const _al=abList;abList=function(){const l=_al.apply(this,arguments);try{return l.map(nerf)}catch(e){return l}}}
 if(typeof spBook==='function'){const _sb=spBook;spBook=function(){const l=_sb.apply(this,arguments);try{return l.map(nerf)}catch(e){return l}}}
}
// Paladin, Warrior, Rogue, Priest och Mage (Robin 22:44) går att välja för nya hjältar (Robin 00:05). Befintliga hjältar av andra klasser finns kvar.
{const KEEP=['paladin','krigare','rogue','prast','magiker'];for(const c of Object.keys(CL))if(!KEEP.includes(c))CL[c].hidden=1}

// ===== Håll och släpp (Robin 00:14) =====
// Heligt ljus: sikta en cirkel på dig själv eller en vän, släpp för att läka ETT mål (lägst liv i cirkeln).
// Läkande ljus: studsar till upp till 3 kamrater: 20 %, 11 %, 4 % av livet, med ljusbåge.
// Försoning: sikta en större ring och släpp. PC: håll in tangenten för att sikta, släpp för att kasta.
{
 const HL={t:'allyheal',f:.09,aimT:1,ground:1,r:60,range:364,allyAim:1};let NOAIM=0;
 const FSZ=[];window.FSZQ=FSZ;
 const fszTick=z=>{const f=z.f*Math.pow(.958,z.n);z.n++;z.nx=z.t0+z.n*3000;let n=0;
  if(P.dead<=0&&Math.hypot(P.x-z.x,P.y-z.y)<=z.r){heal(f);n++}
  for(const q of sphPeers(z.x,z.y,z.r)){if(q.z!==Z.z||q.dead||enemyPeer(q)||Math.hypot(q.x-z.x,q.y-z.y)>z.r)continue;try{room&&room.emit('heal',{to:q.id,f:Math.min(.8,f)}).catch(()=>{})}catch(e){}pop(q.x,q.y-70,'+','#7dff9a',0,'other');n++}
  if(z.n>1)fxAdd({k:'ring',x:z.x,y:z.y,r:z.r,c:'#fff3b0',t:.6,m:.6});return n};
 {const _u=update;update=function(dt,now){_u.apply(this,arguments);try{const t=performance.now();for(let i=FSZ.length-1;i>=0;i--){const z=FSZ[i];if(!Z||z.z!==Z.z||t-z.t0>10000){FSZ.splice(i,1);continue}if(!z.rem&&t>=z.nx&&t-z.t0<10000)(typeof RLB!=='undefined'&&RLB.cast++,(()=>{try{return fszTick(z)}finally{if(typeof RLB!=='undefined')RLB.cast--}})())}}catch(e){}}}
 {const _vw=v5World;v5World=function(tm){const r=_vw.apply(this,arguments);try{const t=performance.now();for(const z of FSZ){const k=Math.max(0,1-(t-z.t0)/10000);g.save();g.globalAlpha=.18+.15*k;g.fillStyle='#fff3b0';g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.62,0,0,7);g.fill();g.globalAlpha=.85;g.strokeStyle='#ffe27a';g.lineWidth=2.5;g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.62,0,-1.5708,-1.5708+6.283*k);g.stroke();g.restore()}}catch(e){}return r}}
 /* v243 · vän-förmågor: sikta en cirkel på en vän (som Heligt ljus). Fiende-förmågor: markmål (aimT) eller riktning (cone). */
 const HS_ALLY={'Läkande blom':1,'Läkande beröring':1,'Livsblom':1,'Helande ström':1,'Förnyelse':1,'Kraftord: Barriär':1,'Kedjeläkning':1,'Läkande hand':1,'Välsignelse':1,'Läkande ljus':1};
 const HS_FOE={'Storma':{aimT:1},'Exekvera':{aimT:1},'Sköldslag':{aimT:1},'Blind':{aimT:1},'Njurstöt':{aimT:1},'Garrott':{aimT:1},'Ryggstöt':{aimT:1},'Smygattack':{aimT:1},'Dolkkast':{cone:.15,range:500},'Sinnesplåga':{aimT:1},'Smärta':{aimT:1},'Domens slag':{aimT:1}};
 const TF=a=>{if(!a)return a;
  if(a.n==='Heligt ljus')return Object.assign({},a,HL,{d:'Håll in och sikta en cirkel på dig eller en vän, släpp för att läka den med minst liv i cirkeln (9 % av livet)'},NOAIM?{aimT:0}:{});
  if(a.n==='Läkande ljus')return Object.assign({},a,{t:'chainheal',jumps:3,fseq:[.2,.11,.04],f:.2,d:'Läker den som behöver det mest och studsar till 2 kamrater till i närheten: 20 %, 11 % och 4 % av livet. Håll in och sikta för att välja vem den börjar på'},{aimT:NOAIM?0:1,ground:1,r:70,range:630,allyAim:1});
  if(a.n==='Försoning')return Object.assign({},a,{aim:1,ground:1,r:180,range:364,ringHeal:1,d:'Håll in och sikta en stor ring, släpp: ringen ligger kvar i 10 s och läker alla i den 10 % av livet direkt och var 3:e s (varje läkning 4,2 % svagare)'});
  // v243 · håll och släpp även för övriga förmågor (Robin punkt 6)
  if(HS_ALLY[a.n]&&!a.self)return Object.assign({},a,{aimT:NOAIM?0:1,ground:1,r:70,range:450,allyAim:1});
  if(HS_FOE[a.n])return Object.assign({},a,HS_FOE[a.n]);
  return a};
 {const _al=abList;abList=function(){const l=_al.apply(this,arguments);try{return l.map(TF)}catch(e){return l}}}
 if(typeof spBook==='function'){const _sb=spBook;spBook=function(){const l=_sb.apply(this,arguments);try{return l.map(TF)}catch(e){return l}}}
 // välj vän i cirkeln (lägst andel liv); peers utan fiender i samma zon
 /* v243 · aggro-prioritet (Robin #67): den som har aggro från monster eller står nära en PvP-motståndare går före,
    om ingen annan i cirkeln har minst 25 procentenheter mindre liv. Den som har fullt liv väljs bara om ingen annan finns. */
 const hasAggro=q=>{const id=q.id==='me'?'':q.id;for(const m of sphMobsOnly(q.x,q.y,700)){if(m.dead||!m.aggro)continue;if((m.tk||'')!==id)continue;if(Math.hypot(m.x-q.x,m.y-q.y)<700)return true}
  if(typeof pvpTargets==='function')for(const e of sphPeers(q.x,q.y,300)){if(e&&enemyPeer(e)&&!e.dead&&Math.hypot(e.x-q.x,e.y-q.y)<300)return true}return false};
 const pickIn=(t,r)=>{let best=null,bs=9;const me={id:'me',x:P.x,y:P.y,hp:P.hp/S.mhp};
  for(const q of [me,...peers.values()]){if(q!==me&&(q.z!==Z.z||q.dead||enemyPeer(q)))continue;if(Math.hypot(q.x-t.x,q.y-t.y)>r)continue;const h=q===me?me.hp:num(q.hp,1);const sc=h>=.999?h+1:h-(hasAggro(q)?.25:0);if(sc<bs){bs=sc;best=q}}return best};
 // Robin 12:16: snällt sikte — träffar cirkeln ingen men en vän står nära, centreras healen på den närmaste
 const pickNear=(t,r)=>{let best=null,bd=r;for(const q of sphPeers(t.x,t.y,r)){if(q.z!==Z.z||q.dead||enemyPeer(q))continue;const d=Math.hypot(q.x-t.x,q.y-t.y);if(d<bd){bd=d;best=q}}return best};
 window.aimFriend=(ab,t)=>pickIn(t,ab.r)||pickNear(t,ab.r+30);
 window.aimHealCenter=(ab,t)=>{
  if(!ab.ringHeal||pickNear(t,ab.r)||Math.hypot(P.x-t.x,P.y-t.y)<=ab.r)return t;
  const q=pickNear(t,ab.r+30);return q?{x:q.x,y:q.y}:t;
 };
 {const _ua=useAb;useAb=function(i,tg){try{const ab=abList()[i];
  if(ab&&ab.ringHeal&&tg&&typeof tg.x==='number')tg=aimHealCenter(ab,tg);
  if(ab?.n==='Helig sköld'&&hero.holyShieldUntil){
   syncHolyShieldCd();if(P.acd[i]>0)return;
  }
  if(ab&&ab.allyAim){const aimed=tg&&typeof tg.x==='number';if(aimed&&!(P.acd[i]>0)&&P.dead<=0)try{if(room)room.emit('hvis',{k:'tc',z:Z.z,x:Math.round(tg.x),y:Math.round(tg.y),r:Math.round(ab.r||60),big:ab.ringHeal||(ab.r||0)>100?1:0}).catch(()=>{})}catch(e){}const q=aimed?aimFriend(ab,tg):null;
   // Robin 12:38: siktat men ingen där → healen landar där du markerade och träffar ingen
   if(aimed&&!q){if(!hero||P.dead>0||P.db.stun||P.db.freeze||P.db.silence||P.acd[i]>0)return;const mc=mpCost(ab);if(P.mp<mc){msg('Inte nog med mana');return}
    P.mp-=mc;P.acd[i]=ab.cd*S.cdm;try{hpoolDrop(tg.x,tg.y,Math.min(.8,(ab.f||.2)*S.healm))}catch(e){}try{snd('cast')}catch(e){}return}
   // v243 · ingen i cirkeln eller inget sikte (snabbtryck/handkontroll) → vanligt automatiskt val (den som behöver det mest)
   if(!q){NOAIM=1;try{return _ua.call(this,i)}finally{NOAIM=0}}
   const o=allyF,c0=P.acd[i]||0;allyF=q.id==='me'?'me':q.id;NOAIM=1;try{return _ua.call(this,i)}finally{allyF=o;NOAIM=0;if((P.acd[i]||0)>c0&&q.id!=='me'){/* Robin 14:50: mana tillbaka bara var 2–5:e direktträff */if(P._hmN==null)P._hmN=2+(Math.random()*4|0);if(--P._hmN<=0){P._hmN=2+(Math.random()*4|0);hpoolMana()}}}}
  if(ab&&ab.ringHeal&&tg&&typeof tg.x==='number'){if(!hero||P.dead>0||P.db.stun||P.db.freeze||P.db.silence||P.acd[i]>0)return;if(P.mp<ab.mp){msg('Inte nog med mana');return}
   P.mp-=ab.mp;P.acd[i]=ab.cd*S.cdm;
   // Robin 05:23: Försoning ligger kvar på marken i 10 s och läker direkt + var 3:e s; varje läkning 4,2 % svagare än den förra
   const z={x:tg.x,y:tg.y,r:ab.r,f:.10,t0:performance.now(),nx:0,n:0,z:Z.z};FSZ.push(z);try{if(room)room.emit('hvis',{k:'fsz',z:Z.z,x:Math.round(tg.x),y:Math.round(tg.y),r:Math.round(ab.r)}).catch(()=>{})}catch(e){}const n=fszTick(z);
   forsStart(tg.x,tg.y,ab.r,true);if(Math.hypot(P.x-tg.x,P.y-tg.y)<=ab.r)fxAdd({k:'pillar',x:P.x,y:P.y,t:.8,m:.8});for(const q of sphPeers(tg.x,tg.y,ab.r))if(q.z===Z.z&&!q.dead&&!enemyPeer(q)&&Math.hypot(q.x-tg.x,q.y-tg.y)<=ab.r)fxAdd({k:'pillar',x:q.x,y:q.y,t:.8,m:.8});pop(tg.x,tg.y-40,ab.n+(n?'':' – ingen i ringen'),'#fff3b0');try{snd('cast')}catch(e){}return}
 }catch(e){}return _ua.apply(this,arguments)}}
 // PC: håll tangent = sikta med musen, släpp = kasta
 const KS={q:0,1:0,2:1,3:2,4:3,5:4};let kbIv=0;
 const kbUpd=()=>{if(!AIM||!AIM.kb){clearInterval(kbIv);kbIv=0;return}const ab=abList()[AIM.i];if(!ab||!mouseW)return;const w=gmWorld(mouseW.cx,mouseW.cy),dx=w.x-P.x,dy=w.y-P.y,d=Math.hypot(dx,dy)||1,f=Math.min(1,d/ab.range);AIM.v={x:dx/d*f,y:dy/d*f}};
 {const _am=aimMouse;aimMouse=function(i){const ab=abList()[i];if(!ab||!isAim(ab)||!mouseW||hero.lvl<ab.lvl)return _am.apply(this,arguments);if(AIM)return;AIM={i,kb:1,dragging:1,v:null,t:null};kbUpd();if(!kbIv)kbIv=setInterval(kbUpd,30)}}
 addEventListener('keyup',e=>{const s=KS[(e.key||'').toLowerCase()];if(s==null||!AIM||!AIM.kb||AIM.i!==s)return;const a=AIM;AIM=null;const ab=abList()[a.i];const t=ab&&a.v?clampAim(ab,P.x+a.v.x*ab.range,P.y+a.v.y*ab.range):a.t||(ab?aimHome(ab):null);useAb(a.i,t)});
 addEventListener('blur',()=>{if(AIM&&AIM.kb)AIM=null});
}
{const _sd=spDesc;spDesc=function(ab){return ab&&ab.d&&(ab.allyAim||ab.fseq||ab.ringHeal)?ab.d:_sd.apply(this,arguments)}}
// ===== Manaåterhämtning (Robin 00:30): platsuppgraderingen ger också mana-regen, och healers får mer regen =====
{
 const MPR_MAX=.25; // +25 % manaåterhämtning vid alla platser på max
 const upTot=()=>{const u=(hero&&hero.vu)||{};let t=0;for(const k of VO_SLOTS)t+=u[k]|0;return t};
 {const _st=st;st=function(){const o=_st.apply(this,arguments);try{if(o&&hero){let m=MPR_MAX*upTot()/(VO_MAX*VO_SLOTS.length);const sp=specOf();if(sp&&sp.r==='heal')m+=.6;o.mpr=m}}catch(e){}return o}}
 if(PANELS.vorb){const _pv=PANELS.vorb;PANELS.vorb=function(T){const r=_pv.apply(this,arguments);try{const m=Math.round(MPR_MAX*upTot()/(VO_MAX*VO_SLOTS.length)*1000)/10;pnlB.insertBefore(el('p',{className:'small'},'Varje nivå ger också manaåterhämtning: nu +'+String(m).replace('.',',')+' % (max +25 %). Healer-spec får dessutom +60 %.'),pnlB.children[2]||null)}catch(e){}return r}}
}
// ===== Båt (#70 punkt 4): ombord kan monster varken aggra eller träffa spelaren =====
{
 {const _h=hurtP;hurtP=function(d,pvp,src){if(P.boat&&!pvp)return;return _h.apply(this,arguments)}}
 /* v242 · ombord är spelaren onåbar för monstren redan i målvalet (ChatGPT #83): bas-AI:n kollar P.dead<=0 innan aggro/angrepp,
    så P.dead sätts tillfälligt till ett litet positivt tal under anropet. Debuffar och timers tickar som vanligt, monstret går hem. */
 {const _m=mobAI;mobAI=function(m,dt){if(P.boat&&m&&!m.pet&&P.dead<=0){const pd=P.dead;P.dead=1e-6;try{return _m.apply(this,arguments)}finally{P.dead=pd;m.aggro=0}}return _m.apply(this,arguments)}}
}

/* v242 · Sken på gearet efter platsnivå (Robin): varje synlig plats lyser starkare ju högre platsnivå
   (hero.vu) den har. Nivå 1–10 → steg 1 … 41–50 → steg 5, med färgen vit → grön → blå → lila → guld.
   Skickas med utseendet som lk.gv (7 siffror: vapen, hjälm, axlar, rustning, handskar, stövlar, mantel)
   så andra ser det. Ersätter det gamla skenet efter raritet (föremål har inga stats längre).
   Ritas i drawHero2/drawHero2Old (GW) utan nya objekt per bildruta; av med "låga effekter". */
const VG_C=['','#e6eef5','#6fe07a','#5aa8ff','#b46bff','#ffb43a'],VG_S=['vapen','hjalm','axlar','rustning','handskar','stovlar','mantel'];
function vgTier(n){n=n|0;return n<=0?0:Math.min(5,Math.ceil(n/10))}
{const _lkV=look;look=function(){const o=_lkV.apply(this,arguments);try{if(o&&hero){const up=hero.vu||{};let gl=0,gv='';
 for(let i=0;i<VG_S.length;i++){const t=hero.eq&&hero.eq[VG_S[i]]?vgTier(up[VG_S[i]]):0;gv+=t;if(t)gl|=1<<i}
 if(gl){o.gl=gl;o.gv=gv}else{delete o.gl;delete o.gv}}}catch(e){}return o}}
{const _flV=fixLook;fixLook=function(l){const o=_flV(l);if(o&&l&&typeof l.gv==='string'&&/^[0-5]{7}$/.test(l.gv))o.gv=l.gv;return o}}
/* v242 · ny platsnivå → uppdatera utseendet direkt (jämför bara 7 tecken, ingen allokering i onödan) */
function vgKey(){const up=(hero&&hero.vu)||{};let s='';for(const k of VG_S)s+=hero&&hero.eq&&hero.eq[k]?vgTier(up[k]):0;return s}
{const _rcV=recalc;recalc=function(){const r=_rcV.apply(this,arguments);try{if(hero&&typeof LK==='object'&&LK){const k=vgKey();if((LK.gv||'0000000')!==k){LK=look();try{LKF=lkFull()}catch(e){}}}}catch(e){}return r}}

/* v243 · Försoning-animation (Robin punkt 6): en gyllene runring med roterande kors vecklas ut över siktpunkten,
   ljuskorn dras in mot mitten och en ljuspelare faller på var och en som läks. Skickas med utseendet (lk.fz) så andra ser den. */
const FZ=[];let fzMine=null;const FZ_SEEN=new Map();
function forsStart(x,y,r,mine){const z={x,y,r,t:1.4,m:1.4};FZ.push(z);if(FZ.length>8)FZ.shift();if(mine){fzMine=z;if(hero&&hero.cls==='paladin'&&typeof paSet==='function'&&PAD.fs)paSet('fs');try{LKF=lkFull()}catch(e){}}}
function drawFors(z,tm){const k=1-z.t/z.m,op=Math.min(1,k/.18),al=op*Math.min(1,z.t/.45),rr=z.r*(.55+.45*Math.min(1,k/.25));g.save();g.translate(z.x,z.y);g.scale(1,.62);
 g.globalCompositeOperation='lighter';
 const gr=g.createRadialGradient(0,0,0,0,0,rr);gr.addColorStop(0,'rgba(255,250,220,'+.6*al+')');gr.addColorStop(.7,'rgba(255,215,110,'+.35*al+')');gr.addColorStop(1,'rgba(255,190,60,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,rr,0,7);g.fill();
 g.shadowColor='#ffd76a';g.shadowBlur=14;g.strokeStyle='rgba(255,236,160,'+al+')';g.lineWidth=5;g.beginPath();g.arc(0,0,rr,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(0,0,rr*.82,0,7);g.stroke();
 g.save();g.rotate(tm*.8);for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.fillStyle='rgba(255,240,180,'+.85*al+')';g.fillRect(rr*.86,-2,7,4)}g.restore();
 g.save();g.rotate(-tm*.5);g.strokeStyle='rgba(255,248,210,'+al+')';g.lineWidth=7;const c=rr*.55;g.beginPath();g.moveTo(-c,0);g.lineTo(c,0);g.moveTo(0,-c);g.lineTo(0,c);g.stroke();g.restore();
 for(let i=0;i<14;i++){const a=i*.449+tm*.3,ph=(k*1.6+i*.137)%1,d=rr*(1-ph);g.fillStyle='rgba(255,250,215,'+al*(.4+.6*ph)+')';g.beginPath();g.arc(Math.cos(a)*d,Math.sin(a)*d,2.2,0,7);g.fill()}
 g.restore();
 try{if(typeof GFX!=='undefined'&&GQ()){gLight(z.x,z.y,z.r*1.15,'#ffe08a',.55*al);gLight(z.x,z.y,z.r*.5,'#fff6d0',.5*al)}}catch(e){}}
{const _flF=v5Floor;v5Floor=function(x0,x1,y0,y1,tm){_flF.apply(this,arguments);try{
 for(const q of peers.values()){if(q.z!==Z.z||!q.lk||!q.lk.fz){continue}const f=q.lk.fz,key=q.id+':'+f.join(',');if(!FZ_SEEN.has(key)){FZ_SEEN.set(key,1);if(FZ_SEEN.size>40)FZ_SEEN.delete(FZ_SEEN.keys().next().value);forsStart(f[0],f[1],f[2],false)}}
 for(const z of FZ)if(z.t>0)drawFors(z,tm)}catch(e){}}}
{const _uF=update;update=function(dt,now){_uF(dt,now);for(let i=FZ.length-1;i>=0;i--){FZ[i].t-=dt;if(FZ[i].t<=0){if(FZ[i]===fzMine){fzMine=null;try{LKF=lkFull()}catch(e){}}FZ.splice(i,1)}}}}
{const _lpF=lkFull;lkFull=function(){const o=_lpF.apply(this,arguments);try{if(fzMine&&fzMine.t>0)o.fz=[Math.round(fzMine.x),Math.round(fzMine.y),Math.round(fzMine.r)]}catch(e){}return o}}
{const _fpF=fixLook;fixLook=function(l){const o=_fpF(l);if(l&&Array.isArray(l.fz)&&l.fz.length===3&&l.fz.every(v=>Number.isFinite(+v)))o.fz=[+l.fz[0],+l.fz[1],Math.max(20,Math.min(400,+l.fz[2]))];return o}}
/* v243 · melee-markmål får inte träffa någon långt bort, och Storma/Exekvera följer siktat mål (de valde förut alltid närmaste fiende) */
{const _caT=castAb;castAb=function(ab,tg){if(ab&&tg&&typeof tg.x==='number'&&(ab.t==='target'||ab.t==='dot'||ab.t==='execute'||ab.t==='charge')&&ab.range){
  const d=Math.hypot(tg.x-P.x,tg.y-P.y)-(tg.r||14);if(ab.t!=='charge'&&d>ab.range+40){msg('För långt bort');return false}
  if(ab.t==='execute'||ab.t==='charge'){const n0=nearest;nearest=r=>tg.dead?null:tg;try{return _caT.apply(this,arguments)}finally{nearest=n0}}}
 return _caT.apply(this,arguments)}}
/* v243 · Ljusflöde (helarspecens 4:e talang) ger också manaåterhämtning (Robin 01:49): +15 % per rank, max +45 % */
TAL4.heal.d='+12 % läkning och +15 % manaåterhämtning per rank';
{const _stLF=st;st=function(){const o=_stLF.apply(this,arguments);try{if(o&&hero&&hero.tal){const sp=specOf();if(sp&&sp.r==='heal'){const r=talR(3);if(r)o.mpr=(o.mpr||0)+.15*r}}}catch(e){}return o}}

/* v244 · Siktesmarkören ser olika ut per förmåga (Robin 01:55). Färgen kommer från förmågans element (ICON/ELC).
   - Läkning (vän-cirkel, Försoning, läkande zoner): grön cirkel med guldgrön yta och gröna plustecken som stiger.
     När den kastas blir det kvar ett grönt sken med plustecken en stund.
   - Markmål mot fiende: roterande sikte (hårkors med fyra hakar) i elementets färg.
   - Markyta/språng: runcirkel med ekrar i elementets färg.
   Inga nya objekt per bildruta utöver gradienterna. */
const AIM_HEALN={'Ljusbrunn':1,'Bön om läkning':1,'Försoning':1,'Botgöring':1};
function aimIsHeal(ab){return !!(ab&&(ab.allyAim||ab.t==='hz'||ab.ringHeal||AIM_HEALN[ab.n]||/heal|hot|absorb/.test(ab.t||'')))}
function aimCol(ab){const ic=typeof ICON!=='undefined'&&ICON[ab.n],e=(ic&&ic[0])||ab.e||'arcane';return ELC[e]||ELC.arcane}
function drawPlusRing(x,y,r,tm,al,n){g.save();g.translate(x,y);g.scale(1,.5);
 const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,'rgba(255,230,120,'+.32*al+')');gr.addColorStop(.6,'rgba(120,230,110,'+.26*al+')');gr.addColorStop(1,'rgba(80,220,110,'+.05*al+')');g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,7);g.fill();
 g.shadowColor='#5dff8a';g.shadowBlur=10;g.strokeStyle='rgba(120,255,150,'+al+')';g.lineWidth=3;g.beginPath();g.arc(0,0,r,0,7);g.stroke();
 g.setLineDash([10,8]);g.lineDashOffset=-tm*30;g.strokeStyle='rgba(255,226,130,'+.8*al+')';g.lineWidth=1.6;g.beginPath();g.arc(0,0,r*.84,0,7);g.stroke();g.setLineDash([]);g.shadowBlur=0;g.restore();
 // stigande plustecken
 g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=i*2.399,d=r*(.15+.8*((i*.618)%1)),ph=(tm*.7+i*.29)%1,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d*.5-ph*34,s=3+3*Math.sin(ph*Math.PI),o=al*Math.sin(ph*Math.PI);
  g.fillStyle='rgba(110,255,140,'+o+')';g.fillRect(px-s,py-s*.33,s*2,s*.66);g.fillRect(px-s*.33,py-s,s*.66,s*2)}g.restore()}
function aimMark(ab,t,tm){const c=aimCol(ab),r=ab.ground?ab.r:26;
 // bågen från spelaren till siktet i förmågans färg
 g.save();g.strokeStyle=aimIsHeal(ab)?'rgba(120,255,150,.7)':c[1];g.globalAlpha=.7;g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(P.x,P.y-10);g.quadraticCurveTo((P.x+t.x)/2,Math.min(P.y,t.y)-60,t.x,t.y);g.stroke();g.setLineDash([]);g.restore();
 if(aimIsHeal(ab)){drawPlusRing(t.x,t.y,Math.max(40,r),tm,1,ab.ringHeal||r>100?14:8);return true}
 g.save();g.translate(t.x,t.y);g.scale(1,.5);g.shadowColor=c[1];g.shadowBlur=10;
 if(ab.aimT&&!ab.ground){// sikte mot ett mål
  const R=34;g.fillStyle=c[2]+'33';g.beginPath();g.arc(0,0,R,0,7);g.fill();g.strokeStyle=c[1];g.lineWidth=3;g.beginPath();g.arc(0,0,R,0,7);g.stroke();
  g.rotate(tm*1.6);g.strokeStyle=c[0];g.lineWidth=4;for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(R-12,0);g.lineTo(R+8,0);g.stroke()}
  g.rotate(-tm*3.2);g.lineWidth=2;g.beginPath();g.arc(0,0,R*.45,.3,1.3);g.stroke();g.beginPath();g.arc(0,0,R*.45,3.44,4.44);g.stroke()}
 else{// markyta / språng: runcirkel med ekrar
  const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,c[0]+'44');gr.addColorStop(1,c[2]+'22');g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,7);g.fill();
  g.strokeStyle=c[1];g.lineWidth=3;g.beginPath();g.arc(0,0,r,0,7);g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(0,0,r*.78,0,7);g.stroke();
  g.save();g.rotate(tm*.9);g.strokeStyle=c[0];g.lineWidth=2;for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(r*.78,0);g.lineTo(r,0);g.stroke()}g.restore();
  if(ab.t==='leap'||ab.t==='tele'){g.fillStyle=c[1];g.beginPath();g.moveTo(0,-r*.35);g.lineTo(r*.22,0);g.lineTo(-r*.22,0);g.closePath();g.fill()}}
 g.restore();return true}
/* kastad läkning på marken: grönt sken med plustecken som tonar ut */
const HGL=[];
{const _uaH=useAb;useAb=function(i,tg){const ab=abList()[i],a0=ab?P.acd[i]:0;const r=_uaH.apply(this,arguments);try{if(ab&&tg&&typeof tg.x==='number'&&!ab.autoHeal&&ab.t!=='grpheal'&&!ab.partyShield&&aimIsHeal(ab)&&P.acd[i]>a0+.05){const c=clampAim?clampAim(ab,tg.x,tg.y):tg;HGL.push({x:c.x,y:c.y,r:Math.max(40,ab.r||60),s:performance.now()});if(HGL.length>6)HGL.shift()}}catch(e){}return r}}
{const _vwH=v5World;v5World=function(tm){const r=_vwH.apply(this,arguments);try{for(let i=HGL.length-1;i>=0;i--){const h=HGL[i],k=1-(performance.now()-h.s)/1100;if(k<=0){HGL.splice(i,1);continue}drawPlusRing(h.x,h.y,h.r,tm,Math.min(1,k*1.6),12)}}catch(e){}return r}}
