/* Mörkervalv · kamera — mjukare kamera (Performance Update steg 5)
   Förr satt kameran stelt på spelaren: camX=P.x-W/2 varje bildruta, så varje
   start, stopp och riktningsbyte slog igenom i bilden samma frame (ryckigt,
   särskilt på mobil). Nu följer kameran med en delta-time-baserad kritiskt
   dämpad fjäder med hastighets-feedforward: naturlig acceleration och
   inbromsning utan översläng, samma känsla vid 30/60/120 fps, och en diskret
   framförhållning i rörelseriktningen så man ser lite mer av dit man är på väg.
   I strid (eller medan man siktar) är fjädern styvare och framförhållningen
   mindre, så kameran aldrig känns fördröjd när det gäller. Små rörelser under
   deadzone flyttar inte kameran alls (ingen skakning vid finjustering).
   Omedelbar återställning (snap) vid teleport/respawn/zonbyte och stora hopp;
   sömlösa kantbyten (WSM) glider vidare som förut. Inomhus behåller sin
   dämpade målpunkt, GM-kameran är stel som förut, och den befintliga
   kamera-skakningen (shake) läggs ovanpå följningen precis som förut.
   Aiming: mus/touch räknas mot världen via camX/camY (gmWorld), alltså mot
   det man faktiskt ser — siktpunkten förskjuts aldrig av kameralagget.
   Touch-/handkontroll-siktet är riktningsbaserat (AIM.v från spelaren) och
   helt oberört. Ingen balans/utseende/overlay/animation/riddjur/synk ändras,
   inga nya beroenden. CAM.x/CAM.y är kamerans mittpunkt i världen. */
const CAM={x:0,y:0,vx:0,vy:0,px:0,py:0,svx:0,svy:0,lx:0,ly:0,t:0,z:'',init:0,snaps:0};
function camSnap(x,y){CAM.x=x;CAM.y=y;CAM.vx=0;CAM.vy=0;CAM.svx=0;CAM.svy=0;CAM.lx=0;CAM.ly=0;CAM.init=1;CAM.snaps++}
function camFrame(now){
 if(typeof GM!=='undefined'&&GM.on){camX=Math.round(GM.cx-W/2);camY=Math.round(GM.cy-H/2);CAM.init=0;CAM.t=now;return}
 const inside=!!(Z&&Z.inside),cin=typeof CIN!=='undefined'&&CIN;
 /* målpunkt (kamerans mitt): samma lägen som den stela kameran hade */
 let bx,by,shakeOn=0;
 if(inside){bx=10*T+(P.x-10*T)*.25;by=6.5*T+(P.y-8*T)*.15}
 else{const cp=cinCam();bx=cp.x;by=cp.y-H*.05;shakeOn=1} /* H*.55 från toppen = mitt -5 % av H */
 const dt=CAM.t?Math.min(.05,Math.max(0,(now-CAM.t)/1000)):0;CAM.t=now;
 const seam=typeof WSM!=='undefined'&&WSM.t>0; /* sömlöst kantbyte: glid, snappa inte */
 const jump=CAM.init&&Math.hypot(bx-CAM.px,by-CAM.py)>240;
 if(!CAM.init||jump||(CAM.z!==(Z&&Z.z)&&!seam)){camSnap(bx,by);CAM.px=bx;CAM.py=by;CAM.z=Z&&Z.z}
 else{
  CAM.z=Z&&Z.z;
  if(dt>0){
   /* spelarens hastighet, utjämnad (tau ~0,1 s) — feedforward + framförhållning */
   const ivx=(bx-CAM.px)/dt,ivy=(by-CAM.py)/dt,kv=1-Math.exp(-dt/.07);
   CAM.svx+=(ivx-CAM.svx)*kv;CAM.svy+=(ivy-CAM.svy)*kv;
   const spd=Math.hypot(CAM.svx,CAM.svy);
   const fight=!inside&&!cin&&((typeof AIM!=='undefined'&&AIM)||(typeof inFight==='function'&&inFight()>0));
   /* framförhållning: diskret, bara i verklig rörelse (deadzone 40 px/s),
      mindre i strid, utjämnad så riktningsbyten glider i stället för att rycka */
   let tlx=0,tly=0;
   if(!inside&&!cin&&spd>40){const f=(fight?.07:.12),cap=fight?30:40;
    tlx=Math.max(-cap,Math.min(cap,CAM.svx*f));tly=Math.max(-cap,Math.min(cap,CAM.svy*f))}
   const klx=1-Math.exp(-dt/(Math.abs(tlx)>Math.abs(CAM.lx)?.25:.08)),kly=1-Math.exp(-dt/(Math.abs(tly)>Math.abs(CAM.ly)?.25:.08));
   CAM.lx+=(tlx-CAM.lx)*klx;CAM.ly+=(tly-CAM.ly)*kly;
   const tx=bx+CAM.lx,ty=by+CAM.ly;
   /* kritiskt dämpad fjäder med hastighets-feedforward, delsteg för stabilitet
      även vid låg fps: stadig eftersläpning ~0, mjuk start/stopp, ingen översläng */
   const om=inside?5:cin?9:fight?10.5:8;
   const steps=Math.max(1,Math.ceil(dt/(1/120))),h=dt/steps;
   for(let i=0;i<steps;i++){
    CAM.vx+=(om*om*(tx-CAM.x)+2*om*(CAM.svx-CAM.vx))*h;
    CAM.vy+=(om*om*(ty-CAM.y)+2*om*(CAM.svy-CAM.vy))*h;
    CAM.x+=CAM.vx*h;CAM.y+=CAM.vy*h}
   /* deadzone: i vila låser kameran exakt på målet — ingen mikroskakning */
   if(spd<12&&Math.hypot(tx-CAM.x,ty-CAM.y)<1.5&&Math.hypot(CAM.vx,CAM.vy)<10){
    CAM.x=tx;CAM.y=ty;CAM.vx=0;CAM.vy=0}
  }
  CAM.px=bx;CAM.py=by;
 }
 camX=Math.round(CAM.x-W/2+(shakeOn?(Math.random()-.5)*shake:0));
 camY=Math.round(CAM.y-H/2+(shakeOn?(Math.random()-.5)*shake:0));
}
