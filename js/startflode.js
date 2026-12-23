/* Mörkervalv · startflode.js — UI/startflöde steg 2 (Robin 2026-12-23,
   punkt 7): snygg och tydlig spelstart för nya spelare.
   - Ny spelare (inga hjältar): en enda tydlig huvudhandling
     "Skapa din hjälte" + tre steg (skapa → vakna i Lindbyn →
     äventyr mot Kronstad) i stället för tre tomma platser.
   - Skapa hjälte: stegindikator, namnvalidering med tydlig hint,
     knappen säger vart man hamnar ("Börja i Lindbyn").
   - Första inträdet: välkomstkort efter introfilmen med kontroller
     (touch/PC/handkontroll) och första målet, en gång per hjälte
     (hero.start2). Befintliga hjältar påverkas inte. */
(function(){
'use strict';
const $q=s=>document.querySelector(s);
const css=document.createElement('style');css.textContent=`
#sfHero{margin:10px auto 4px;max-width:560px;text-align:center}
#sfHero .sfLead{color:#f3e6c8;font-size:16px;line-height:1.45;margin:0 0 10px;text-shadow:0 2px 8px #000}
#sfHero .sfLead b{color:#ffd97a}
#sfCta{display:block;width:min(420px,92%);margin:0 auto;padding:16px 20px;border:0;border-radius:14px;
 background:linear-gradient(180deg,#ffd97a,#d9a441 55%,#b57f26);color:#2a1c05;font:800 20px Georgia,serif;
 box-shadow:0 6px 22px rgba(217,164,65,.45),inset 0 1px 0 #fff8;cursor:pointer;min-height:56px}
#sfCta:active{transform:translateY(1px)}
#sfSteps{display:flex;gap:8px;justify-content:center;margin:14px auto 2px;max-width:620px;flex-wrap:wrap}
.sfStep{flex:1 1 150px;max-width:200px;background:rgba(24,18,10,.72);border:1px solid rgba(217,164,65,.45);
 border-radius:12px;padding:10px 8px;color:#e8dcc0;font-size:13px;line-height:1.35}
.sfStep i{display:flex;align-items:center;justify-content:center;width:26px;height:26px;margin:0 auto 5px;
 border-radius:50%;background:#d9a441;color:#2a1c05;font:800 15px Georgia,serif;font-style:normal}
.sfStep b{display:block;color:#ffe9a8;font-size:14px;margin-bottom:2px}
#sfClasses{margin-top:10px;color:#cbb98a;font-size:13px}
#sfClasses span{display:inline-block;margin:2px 3px;padding:3px 9px;border:1px solid rgba(217,164,65,.35);
 border-radius:999px;background:rgba(0,0,0,.35)}
#sfMkSteps{display:flex;gap:6px;justify-content:center;margin:6px 0 2px;flex-wrap:wrap}
#sfMkSteps span{padding:4px 12px;border-radius:999px;border:1px solid rgba(217,164,65,.4);
 color:#cbb98a;font-size:13px;background:rgba(0,0,0,.35)}
#sfMkSteps span.on{background:#d9a441;color:#2a1c05;font-weight:800}
#sfNameHint{color:#ff9a8a;font-size:13px;text-align:center;margin-top:4px;min-height:17px}
@keyframes sfShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.sfShake{animation:sfShake .3s}
#sfWelcome{position:fixed;inset:0;z-index:9600;background:rgba(8,5,2,.62);display:flex;
 align-items:center;justify-content:center;padding:14px;box-sizing:border-box}
#sfWelcome .sfCard{width:min(540px,94vw);max-height:92vh;overflow:auto;box-sizing:border-box;
 background:linear-gradient(180deg,rgba(38,28,14,.98),rgba(20,14,7,.98));border:2px solid #d9a441;
 border-radius:16px;padding:18px 20px;color:#f3e6c8;box-shadow:0 14px 44px rgba(0,0,0,.65);text-align:center}
#sfWelcome h2{margin:2px 0 4px;color:#ffd97a;font:800 24px Georgia,serif}
#sfWelcome .sfSub{color:#cbb98a;font-size:14px;margin-bottom:12px}
#sfWelcome .sfRow{display:flex;gap:10px;text-align:left;background:rgba(0,0,0,.3);
 border:1px solid rgba(217,164,65,.3);border-radius:12px;padding:10px 12px;margin:8px 0;font-size:14px;line-height:1.4}
#sfWelcome .sfRow .ic{font-size:22px;flex:none}
#sfWelcome .sfRow b{color:#ffe9a8}
#sfGo{margin-top:12px;width:100%;padding:15px;border:0;border-radius:12px;min-height:54px;
 background:linear-gradient(180deg,#ffd97a,#d9a441 55%,#b57f26);color:#2a1c05;
 font:800 18px Georgia,serif;cursor:pointer;box-shadow:0 6px 20px rgba(217,164,65,.4)}
@media (max-height:480px){#sfWelcome .sfCard{padding:10px 14px}#sfWelcome h2{font-size:19px}
 #sfWelcome .sfRow{padding:6px 10px;margin:5px 0;font-size:13px}#sfGo{padding:10px;min-height:46px;margin-top:8px}
 #sfWelcome .sfSub{margin-bottom:6px}#sfSteps{display:none}#sfHero .sfLead{font-size:14px;margin-bottom:6px}
 #sfCta{padding:12px;font-size:18px;min-height:50px}#sfClasses{display:none}}`;
document.head.append(css);

/* ---------- ny spelare: tydlig huvudhandling på startskärmen ---------- */
function classChips(){
 try{return Object.values(CL).map(c=>'<span>'+(c.ico||'★')+' '+c.n+'</span>').join('')}catch(e){return''}}
function syncStart(){
 const sel=$q('#selP'),cont=$q('#cont');if(!sel||!cont)return;
 const n=(typeof roster!=='undefined'&&Array.isArray(roster))?roster.length:0;
 let hero=$q('#sfHero');
 if(n>0){if(hero)hero.remove();return}
 if(!hero){
  hero=document.createElement('div');hero.id='sfHero';
  hero.innerHTML='<p class="sfLead">Välkommen till <b>Mörkervalv</b> — ett äventyr tillsammans med andra spelare. '
   +'Du vaknar i den lilla byn <b>Lindbyn</b>, lär känna folket där och ger dig sedan ut mot Kronstad.</p>'
   +'<button id="sfCta" type="button">⚔️ Skapa din hjälte</button>'
   +'<div id="sfSteps">'
   +'<div class="sfStep"><i>1</i><b>Skapa hjälte</b>Välj namn, klass och utseende</div>'
   +'<div class="sfStep"><i>2</i><b>Vakna i Lindbyn</b>Hjälp byborna och lär dig spelet</div>'
   +'<div class="sfStep"><i>3</i><b>Mot Kronstad</b>Vagnen tar dig till den stora staden</div></div>'
   +'<div id="sfClasses">'+classChips()+'</div>';
  sel.insertBefore(hero,cont);
  hero.querySelector('#sfCta').onclick=()=>{try{showMk(1)}catch(e){}};
 }
 /* tomma platser är brus för en ny spelare — huvudhandlingen räcker */
 cont.style.display='none';
 const bNew=$q('#bNew');if(bNew)bNew.style.display='none';
 const pm=$q('#bPlayMain');if(pm)pm.style.display='none';
}
/* renderRoster bygger om listan (molnet kan komma sent) — synka efteråt */
if(typeof renderRoster==='function'){const _rr=renderRoster;
 renderRoster=function(){const r=_rr.apply(this,arguments);
  try{const cont=$q('#cont');if(cont&&roster.length)cont.style.display='';
   syncStart()}catch(e){}return r}}
setInterval(()=>{try{if(!hero&&$q('#start')&&!$q('#start').hidden)syncStart()}catch(e){}},1200);

/* ---------- skapa hjälte: steg + namnvalidering ---------- */
function syncMk(){
 const form=$q('#newF');if(!form||form.hidden)return;
 if(!$q('#sfMkSteps')){
  const d=document.createElement('div');d.id='sfMkSteps';
  d.innerHTML='<span class="on">1 · Namn &amp; klass</span><span>2 · Utseende</span><span>3 · Börja i Lindbyn</span>';
  const head=form.querySelector('.mkh');if(head)head.after(d);
  const hint=document.createElement('div');hint.id='sfNameHint';
  const nm=$q('#nm');if(nm&&nm.closest('.mkName'))nm.closest('.mkName').after(hint);
 }
 form.noValidate=true;const nm0=$q('#nm');if(nm0)nm0.removeAttribute('required');
 const btn=form.querySelector('button.go');
 if(btn&&btn.textContent.trim()==='Skapa hjälte')btn.textContent='Börja i Lindbyn ▸';
}
if(typeof showMk==='function'){const _sm=showMk;
 showMk=function(on){const r=_sm.apply(this,arguments);
  try{if(on){syncMk();const nm=$q('#nm');if(nm)setTimeout(()=>nm.focus(),60)}}catch(e){}
  return r}}
const form=$q('#newF');
if(form)form.addEventListener('submit',e=>{
 const nm=$q('#nm'),hint=$q('#sfNameHint');
 const v=nm?nm.value.trim():'';
 if(v.length<2){e.preventDefault();e.stopImmediatePropagation();
  if(hint)hint.textContent='Ge din hjälte ett namn först (minst 2 tecken) — eller tryck 🎲 för ett slumpat.';
  if(nm){nm.classList.remove('sfShake');void nm.offsetWidth;nm.classList.add('sfShake');nm.focus()}
  return}
 if(hint)hint.textContent='';
},true);

/* ---------- välkomstkort vid första inträdet ---------- */
function welcome(h){
 if(document.querySelector('#sfWelcome'))return;
 const touch=navigator.maxTouchPoints>0;
 const ov=document.createElement('div');ov.id='sfWelcome';
 ov.innerHTML='<div class="sfCard" role="dialog" aria-modal="true" aria-label="Välkommen till Lindbyn">'
  +'<div style="font-size:34px">🌿</div><h2>Välkommen till Lindbyn, '+String(h.name||'hjälte').replace(/[<>&]/g,'')+'!</h2>'
  +'<div class="sfSub">Här börjar ditt äventyr. Tre saker att veta:</div>'
  +'<div class="sfRow"><span class="ic">🎯</span><div><b>Första målet:</b> prata med <b>Mormor Asta</b> — följ pilen och uppdragsrutan uppe till höger. Byborna lär dig allt steg för steg.</div></div>'
  +'<div class="sfRow"><span class="ic">'+(touch?'👍':'🖱️')+'</span><div><b>Kontroller:</b> '
  +(touch?'vänster tumme går, höger tumme slåss. Interaktionsknappen dyker upp när du kan prata, plocka eller öppna något.'
         :'gå med vänster musknapp eller WASD, förmågor på 1–5, attack med höger musknapp. F pratar/plockar.')
  +' Handkontroll fungerar också.</div></div>'
  +'<div class="sfRow"><span class="ic">🐴</span><div><b>Vägen vidare:</b> när byns uppdrag är klara kommer häst och vagn och kör dig till <b>Kronstad</b> — där väntar resten av världen.</div></div>'
  +'<button id="sfGo" type="button">Börja äventyret ▸</button></div>';
 document.body.append(ov);
 ov.querySelector('#sfGo').onclick=()=>{ov.remove();
  try{msg('Prata med Mormor Asta — följ pilen 🌿')}catch(e){}};
}
if(typeof begin==='function'){const _bg=begin;
 begin=function(h){const r=_bg.apply(this,arguments);
  try{
   const fresh=h&&!h.start2&&(h.lvl||1)<=1&&h.lstart&&(!h.lq||!h.lq.s);
   if(fresh){h.start2=1;try{dirty=1;save()}catch(e){}
    /* vänta ut introfilmen så kortet inte täcker den */
    let tries=0;const iv=setInterval(()=>{tries++;
     if(!document.querySelector('#lindIntro')||tries>40){clearInterval(iv);
      if(hero===h)welcome(h)}},700)}
  }catch(e){}
  return r}}
/* inloggningen är första steget för nya: gör valet tydligt */
setInterval(()=>{try{const lg=document.querySelector('#mvLogin');
 if(lg&&!lg.querySelector('#sfLoginHint')){const d=document.createElement('div');
  d.id='sfLoginHint';d.style.cssText='margin-top:10px;color:#cbb98a;font-size:13px;line-height:1.4';
  d.textContent='Ny här? Spela som gäst direkt — du skapar din hjälte i nästa steg och vaknar i Lindbyn.';
  lg.append(d)}}catch(e){}},800);
window.__startflode={sync:syncStart,welcome};
})();
