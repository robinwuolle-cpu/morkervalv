/* Mörkervalv · 12-hudfit */
/* =================== håller förmågeknappar, minikarta och chatt isär =================== */
/* Körs vid resize och en gång per sekund (billigt: ~15 getBoundingClientRect, inga nya objekt per frame).
   1) Krymper hela knappklustret (#pad) om en knapp hamnar under minikartan/menyknapparna.
   2) Flyttar chattrutan åt vänster om den krockar med knapparna.
   3) Sparar HUD-ytorna i HUDR så att namn i världen inte ritas under knapparna. */
const HUDFIT={s:1,cl:-1,cw:-1};
function fitHud(){
 const pad=$('#pad'),tr=$('.tr'),chw=$('.chw'),evt=$('.evt'),tl=$('.tl');
 HUDR.length=0;
 if(!pad||!tr||!chw||!document.body.classList.contains('playing')||document.body.classList.contains('photo'))return;
 const B=document.body.classList.contains('layedit');
 /* v203 · PC-actionbar: i PC-läge ligger knapparna i en rad längst ner (CSS i index.html)
    och chatten nere vänster — fitHud ska varken skala klustret (inline transform skulle
    slå ut barens translateX(-50%)) eller flytta chatten (inline left/width skulle slå ut
    CSS:en). Rensa bara ev. inline-stilar kvar från touchläget. */
 const PC=document.body.classList.contains('pc');
 /* 1. skala knappklustret */
 let s=1;
 if(!B&&!PC){const trR=tr.getBoundingClientRect(),pr=pad.getBoundingClientRect(),cur=HUDFIT.s,lim=trR.bottom+6;
  if(trR.width&&pr.height){for(const id of PADIDS){const b=document.getElementById(id);if(!b||b.hidden)continue;const r=b.getBoundingClientRect();if(!r.width)continue;
   /* läget utan skalning, räknat från nuvarande skala */
   const top=pr.bottom-(pr.bottom-r.top)/cur,left=pr.right-(pr.right-r.left)/cur,right=pr.right-(pr.right-r.right)/cur;
   if(right<trR.left||left>trR.right||top>=lim)continue;const d=pr.bottom-top;if(d>0)s=Math.min(s,(pr.bottom-lim)/d)}}
  s=Math.max(.7,Math.min(1,s))}
 if(PC){if(pad.style.transform)pad.style.transform='';HUDFIT.s=1}
 else if(Math.abs(s-HUDFIT.s)>.004){HUDFIT.s=s;pad.style.transform=s<1?'scale('+s.toFixed(3)+')':''}
 /* 2. chatten: standard är centrerad, min(30vw,280px) bred */
 const c=chw.getBoundingClientRect(),w0=Math.min(innerWidth*.3,280);let padL=1e9;
 for(const id of PADIDS){const b=document.getElementById(id);if(!b||b.hidden)continue;const r=b.getBoundingClientRect();if(!r.width)continue;HUDR.push(r);if(r.bottom>c.top-4&&r.left<padL)padL=r.left}
 const minL=10;
 let L=-1,Wd=-1;
 if(innerWidth/2+w0/2>padL-8){const right=padL-8;Wd=Math.max(150,Math.min(w0,right-minL));L=Math.max(minL,right-Wd)}
 /* Fas B (c): spelaren har flyttat chatten (LAYP.chw i localStorage) eller drar just nu
    (layEdit) — då äger spelarens placering, inte fitHud:s automatik. Utan detta rensar
    fitHud:s 1-sekundstick inline-left på PC (chw.style.left='') så fort draget släpps. */
 const chwMoved=(typeof LAYP!=='undefined'&&Array.isArray(LAYP.chw))||(typeof layEdit!=='undefined'&&layEdit);
 if(PC){if(!chwMoved&&(chw.style.left||chw.style.width||chw.style.transform)){chw.style.left='';chw.style.width='';chw.style.transform='';HUDFIT.cl=-1;HUDFIT.cw=-1}}
 else if(!chwMoved&&(L!==HUDFIT.cl||Wd!==HUDFIT.cw)){HUDFIT.cl=L;HUDFIT.cw=Wd;
  if(L<0){chw.style.left='';chw.style.width='';chw.style.transform=''}else{chw.style.left=L+'px';chw.style.width=Wd+'px';chw.style.transform='none'}}
 /* tutorialrutan: centrera i luckan mellan livbarerna och menyknapparna */
 const tut=$('#tut');if(tut&&!tut.hidden){const br=$('.bars'),tb=$('.trb');if(br&&tb){const l=br.getBoundingClientRect().right+8,r=tb.getBoundingClientRect().left-8,gap=r-l;
  if(gap>=200&&gap<Math.min(innerWidth*.52,420)){const k=Math.round((l+r)/2)+'px|'+Math.round(gap)+'px';if(tut.dataset.fit!==k){tut.dataset.fit=k;tut.style.left=Math.round((l+r)/2)+'px';tut.style.maxWidth=Math.round(gap)+'px'}}
  else if(tut.dataset.fit){tut.dataset.fit='';tut.style.left='';tut.style.maxWidth=''}}}
 /* 3. övriga HUD-ytor */
 for(const e of [chw,tr,evt,tl]){if(!e)continue;const r=e.getBoundingClientRect();if(r.width)HUDR.push(r)}
}
addEventListener('resize',()=>requestAnimationFrame(fitHud));
addEventListener('orientationchange',()=>setTimeout(fitHud,300));
setInterval(fitHud,1000);
/* direkt efter att knapplayouten sparats */
/* knappredigering: ingen skalning medan man drar knappar (annars stämmer inte dragmåtten) */
if(typeof layStart==='function'){const _la=layStart;layStart=function(){_la();fitHud()}}
if(typeof layStop==='function'){const _ls=layStop;layStop=function(){_ls();fitHud()}}
fitHud();
