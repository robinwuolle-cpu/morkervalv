/* Mörkervalv · hjalteritning.js — drawHero + hjälte/peers-ritning, hjälm, vault
   Utbruten ur js/5-grafik.js v732 (Robin: kategorisera det mesta i egna filer).
   Laddas i exakt samma ordning som koden låg i js/5-grafik.js; flytta inte script-taggen. */
function drawHero(x,y,cls,race,lk,f,wk,sw,spin,hurt,dead,tm,ref){const c=CL[cls]||CL.krigare,rc=RC[race]||RC.human;lk=lk||{};const ap=lk.ap||defAp(race),fem=(ap[9]|0)===1;g.save();g.translate(x,y);const GX0=lk.gx&&g.getTransform?g.getTransform():null;
 if(lk.ins&&!dead){
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.6+.25*Math.sin(tm*6);
  g.drawImage(spr('#ff2a2a'),-80,-180,160,200);g.restore();g.scale(2,2);
 }
 if(lk.au&&!dead&&!lk.sw&&lk.au!=='runor')drawAura(lk.au,tm);
 const fly=!!(lk.mo&&MOUNTS[lk.mo]&&MOUNTS[lk.mo].fly&&!dead);g.fillStyle='rgba(0,0,0,'+(fly?.25:.42)+')';g.beginPath();g.ellipse(0,2,lk.mo||lk.fo?24:12,4.5,0,0,7);if(!lk.sw&&!lk.reflection)g.fill();
 if(lk.st)g.globalAlpha=.3;if(dead){g.globalAlpha=.6;g.rotate(1.4)}if(lk.em==='sova'&&!dead&&!lk.mo){g.translate(0,-3);g.rotate(1.45)}
 if(ref&&!lk.phone&&!dead){
  const dt=tm-(ref._baseFacingAt??tm);
  if(ref._baseFacing==null||dt<0||dt>1)ref._baseFacing=f;
  else{
   const turn=f-ref._baseFacing;
   ref._baseFacing+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*20);
  }
  ref._baseFacingAt=tm;
  f=ref._baseFacing;
 }
 const L=Math.cos(f)<0?-1:1;
 if(lk.fo&&!dead){drawForm(lk.fo,L,wk,sw,hurt,tm);g.restore();return}
 // movement state
 let mv=false;if(ref){const now=tm;if(ref._lwk!==wk){ref._lwk=wk;ref._mvt=now}mv=now-(ref._mvt||-9)<.12}
 const resting=lk.rest,mapAge=lk.mapAge,juggle=lk.juggle,bagPose=lk.bagPose;
 const relaxed=resting&&!lk.vault;
 const mapStow=mapAge==null?null:poseEase(mapAge/.24);
 const mapReach=mapStow==null?0:poseEase((mapAge-.27)/.32);
 const mapUnroll=mapStow==null?0:poseEase((mapAge-.55)/.31);
 const phone=lk.phone&&!dead&&!lk.gx&&!lk.rl&&!lk.pb&&!lk.sw&&!(sw>0)&&!(spin>0);
 /* Mobilpose alltid lite pa sidan (Robin 2026-12-14 00:24): trekvarts-
    profil oavsett riktning peers ser, sa telefon+hander alltid syns.
    Forut tvingade wrappern i 11-start.js ren profil (+-0,42) dar
    telefonen gomdes vid hoften; nu normaliseras vinkeln har i
    drawHero sa alla anropare (peer, egen, direkt) far samma pose.
    Sidan valjs efter ursprunglig facing (cos-tecken) sa figuren
    vander sig at det hall den redan tittade. */
 if(phone)f=Math.cos(f)<0?Math.PI-.95:.95;
 const em=phone?'':lk.em;if(em==='dans')g.rotate(Math.sin(tm*8)*.22);if(em==='skratta')g.translate(Math.sin(tm*40)*1.2,0);if(em==='buga')g.rotate(L*.42);
 const swimming=!!lk.sw&&!lk.mo&&!dead&&!lk.gx&&lk.rl==null&&!em;
 const cc=dead?'':lk.cc;
 const rolling=lk.rl!=null&&!lk.mo&&!dead;
 const tuck=rolling?Math.sin(Math.PI*Math.max(0,Math.min(1,lk.rl))):0;
 let special=0;
 const action=lk.pa||(lk.tau?'tau':'');
 if(ref){
  if(action!==ref._baseAction||tm<(ref._baseActionAt??tm)){
   ref._baseAction=action;ref._baseActionAt=tm;
  }
  const span={gs:.5,kon:.8,hl:1.3,hj:.45,tau:1.1}[action];
  if(span&&!dead&&!lk.mo&&!swimming){
   const progress=Math.max(0,Math.min(1,(tm-ref._baseActionAt)/span));
   special=Math.sin(Math.PI*progress);
  }
 }
 const spell=ref&&!dead&&!phone&&!swimming&&lk.sm?.[0]===cls?SpellMotion.sample(ref,lk.sm,tm):null;
 if(spell)SpellMotion.canvas(g,spell,Math.PI/2-f,14,SETG.lowfx);
 const mounted=!!(lk.mo&&!dead),sit=(em==='sitt'||(lk.gx==='herb'&&!dead))&&!mounted,sk=!!lk.sk&&!mounted&&!dead,run=mv&&!phone&&!rolling&&!swimming&&!spell&&!special&&!lk.pb&&!cc&&!sk&&!mounted&&!sit&&!(sw>0)&&!(spin>0)&&!em&&!dead,RL=run?.27*Math.min(1,Math.abs(Math.cos(f))*1.4):sk?-.65*Math.min(1,Math.abs(Math.cos(f))*1.4):0;
 let mountFront=null,mountTransform=null;
 if(mounted){
  if(fly)g.translate(0,-30+Math.sin(tm*3)*4);
  if(lk.ml)mountGlow(lk.ml,tm);
  if(ELEM(lk.mo))drawElemMount(lk.mo,L,wk,tm);
  else{
   const turn=Math.PI/2-f;
   mountFront=drawMount3(lk.mo,Math.atan2(Math.sin(turn),Math.cos(turn)),wk,tm,mv,ref);
   mountTransform=g.getTransform();
  }
  g.translate(0,lk.mo==='hast'?-8:-20);
 }
 if(rc.sh)g.scale(rc.sh>1?1.03:1.1,rc.sh);
 const depth=Math.sin(f),back=depth<-.55&&!mounted,fa=Math.atan2(depth,Math.abs(Math.cos(f))+.0001);
 const sv=Math.abs(Math.cos(f)),front=depth>.55&&!mounted,fz=mounted?0:Math.abs(depth),ka=.3+.7*(1-fz);
 if(swimming){
  if(!lk.reflection)swimRipples(tm,mv,f);
  g.beginPath();g.rect(-100,-160,200,150);g.clip();
  g.translate(0,8+Math.sin(tm*5)*1.5);
 }
 g.scale(L*(1.02+.14*fz),1);{const bb=(lk.ap||[])[5]|0;if(bb===1)g.scale(.9,1.04);else if(bb===2)g.scale(1.14,.98);if(fem)g.scale(.92,1)}
 const tier=lk.set==='l'?TIER[cls]:null;
 const so=tier?{a:tier.a,t:tier.t,h:tier.h}:lk.set?SETC[lk.set]:null,stc=so?(so.t||c.col):null;
 const gearFlash=hurt>0?'#ffffff':null;
 const wb=lk.w||c.w,wr=lk.w?lk.wr:0,melee=wb!=='Båge'&&wb!=='Stav',ranged=wb==='Båge',staff=wb==='Stav';
 const dual=lk.d2!=null&&wb==='Dolk'&&cls==='rogue',wr2=dual?Math.max(0,Math.min(5,lk.d2-1)):0; /* dubbla dolkar (Robin 2026-12-14): lk.d2 = andra dolkens rarity+1 */
 const p=sw>0?Math.max(0,Math.min(1,1-sw/.27)):-1,att=p>=0;
 const ph=wk,armBeat=Math.cos(ph);
 const yaw360=Math.PI/2-f,stride=run?1:0,width360=1.08*(1.02+.14*fz),headY=-52,hy=5+.9*(headY-3.4);
 const dawnHelm=cls==='paladin'&&lk.hs==='l'&&lk.h==='Hjälm';
 const model=Hero360.model(ap,rc.skin,dawnHelm?{...lk,dawnHelm:true}:lk,yaw360,ph,stride,!!(resting&&!lk.vault)||em==='sova'||em==='skratta'||dead,hurt,att);
 const runNear=run?heroRunStep(ph):null,runFar=run?heroRunStep(ph+Math.PI):null;
 const thigh=7.6,shin=7.7;
 const reach=step=>Math.cos(step[0]*ka)*thigh+Math.cos(step[1]*ka)*shin;
 const support=run?Math.max(0,Math.max(reach(runNear),reach(runFar))-10):0;
 const halfStep=((ph%Math.PI)+Math.PI)%Math.PI/Math.PI;
 const flight=Math.sin(Math.PI*Math.max(0,Math.min(1,(halfStep-.69)/.31)));
 const bob=sit?6:resting?6*resting:run?-support-flight*(2.25+.8*sv):mv?-Math.abs(Math.sin(ph))*1.8:Math.sin(tm*2.2)*.55;
 const lean=run?.045+armBeat*.014:mv?.08:0,lunge=att&&melee?Math.sin(Math.min(1,p*1.6)*Math.PI)*3:0;
 g.translate(lunge,cc==='freeze'?0:bob);
 if(sk)g.translate(0,8);
 if(rolling){
  const roll=tuck;
  g.save();g.strokeStyle='rgba(255,235,203,'+(.24*roll)+')';g.lineWidth=1.4;
  for(let i=0;i<4;i++){g.beginPath();g.moveTo(-9,-12-i*7);g.lineTo(-18-17*roll,-10-i*7);g.stroke()}
  g.restore();
  g.translate(0,-2*roll);g.rotate((.08+.27*sv)*roll);g.scale(1,1-.12*roll);
 }
 if(lk.pb&&!dead){g.translate(0,2);g.scale(1,.93)}
 if(ref?.leap&&!mounted&&!dead)g.scale(1,.94);
 if(spell){g.translate(spell.motion.lean*spell.weight*8,-spell.weight*2);g.rotate(spell.motion.yaw*spell.weight*.13)}
 const M0=g.getTransform();
 const breathe=resting?1:1+Math.sin(tm*2.2)*.015;
 // colours
 // Class-specific plate families; existing equipment and animation state remain unchanged.
 const plateClass=(cls==='paladin'||cls==='warrior')&&lk.a==='Pansar';
 const plateRank=Math.min(2,Math.floor((lk.ar||0)/2));
 const platePalette=plateClass?(cls==='paladin'?[['#aab9c8','#c5a45c'],['#355b92','#e9c16b'],['#eee5cf','#ffce55']]:[['#50545a','#96918a'],['#442c32','#b64b42'],['#24232b','#ff8438']])[plateRank]:null;
 const plateMark=(x,y,s=1)=>{if(!platePalette)return;g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=platePalette[1];g.fillStyle=platePalette[1];g.lineWidth=.85;g.beginPath();if(cls==='paladin'){g.arc(0,0,1.8,0,Math.PI*2);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(Math.cos(a)*2.4,Math.sin(a)*2.4);g.lineTo(Math.cos(a)*3.5,Math.sin(a)*3.5);g.stroke()}}else{g.moveTo(-2.8,-3);g.lineTo(0,1);g.lineTo(2.8,-3);g.lineTo(1.7,2);g.lineTo(0,3.4);g.lineTo(-1.7,2);g.closePath();g.fill()}g.restore()};
 const ac=lk.dy&&!so?lk.dy:so?so.a:lk.a==='Klädnad'?c.col:lk.a?(platePalette?platePalette[0]:ACOL[lk.a]):'#5e4b3c',acS=shadeC(ac,-.32),acH=shadeC(ac,.22),robe=lk.a==='Klädnad'&&!so;
 const pants=robe?shadeC(ac,-.45):shadeC(ac,-.55),bootc=so?so.h:lk.b!=null?(lk.b>=2?RAR[lk.b].c:lk.b===1?'#3b4a7a':'#5a2a1a'):'#4a2418';
 const skin=rc.skin,skinS=shadeC(skin,-.22),hcol=HC[ap[1]],hs=ap[0],hcolS=shadeC(hcol,-.35),hcolH=shadeC(hcol,.35);
 const glove=lk.hd?(so?stc:lk.hdr>=1?RAR[lk.hdr].c:'#6a3a22'):so?stc:skin;
 const gl=lk.gl|0,GW=b=>{if(gl&b&&!SETG.lowfx){g.shadowColor='#ff9a2e';g.shadowBlur=6+Math.sin(tm*4+b)*3}};
 const xt=lk.x||(lk.a==='Pansar'?'Axelskydd':so?(lk.set==='r'||lk.set==='l'?'Kristallaxlar':lk.set==='g'?'Skallaxlar':'Pälskrage'):null),xcol=stc||(lk.x?(lk.xr>=1?RAR[lk.xr].c:'#8d949c'):(lk.ar>=1?RAR[lk.ar].c:'#9aa0a6')),PD=(x,y)=>{
  if(tier){h2tierPauld(tier,x,y,Math.sign(x),gearFlash,tm);return}
  if(!xt)return;
  g.save();GW(4);h2pauld(xt,platePalette&&lk.x?platePalette[0]:xcol,x,y,sv,gearFlash,tm,lk.xr>=4,lk.x&&typeof lkDesign==='function'?lkDesign(lk,'axlar',xt,lk.xr):null);if(platePalette&&lk.x&&!gearFlash){g.strokeStyle=platePalette[1];g.lineWidth=1;g.beginPath();g.moveTo(x-3,y+1);g.lineTo(x,y-2-plateRank);g.lineTo(x+3,y+1);g.stroke();if(plateRank===2&&cls==='warrior'){g.fillStyle=platePalette[1];g.beginPath();g.moveTo(x-2,y-2);g.lineTo(x,y-7);g.lineTo(x+2,y-2);g.fill()}}g.restore();
 };
 const cyl=(c0,x0,x1)=>{if(!CHIBI_GRAD)return c0;const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,shadeC(c0,-.4));q.addColorStop(.42,c0);q.addColorStop(.7,shadeC(c0,.3));q.addColorStop(1,shadeC(c0,-.18));return q};
 if(RL){g.translate(0,-13);g.rotate(RL);g.translate(0,13)}
 // ---------- wings ----------
 if(lk.wg){const sp=Math.sin(tm*20)*.15;g.fillStyle='#173a1a';g.strokeStyle='#7dff6a';g.lineWidth=1.5;for(const sd of [-1,1]){g.beginPath();g.moveTo(sd*3-2,-30);g.quadraticCurveTo(sd*30-4,-62-sp*20,sd*40-4,-28);g.lineTo(sd*27-4,-32);g.lineTo(sd*29-4,-16);g.lineTo(sd*16-4,-26);g.closePath();g.fill();g.stroke()}}
 const backLayer=()=>{if(lk.wt&&!lk.wg&&!dead){g.save();g.setTransform(M0);const cr=Math.cos(RL),sr=Math.sin(RL),ax=-cr+18*sr,ay=-13-sr-18*cr;g.translate(ax-(1-fz)*5,ay);g.scale(.6+.4*fz,1);g.translate(1,31);drawWings(lk.wt,tm,lk.set==='l',mv,lk.ws);g.restore()}};
 if(!back)backLayer();
 const capeOverBody=poseEase((-depth-.08)/.54);
 const capeBehindBody=poseEase((1-depth)/.35)*(1-capeOverBody);
 const drawCape=alpha=>{
  if(lk.m==null||alpha<=0)return;
  g.save();g.globalAlpha*=alpha;g.setTransform(M0);
  if(RL){g.translate(0,-13);g.rotate(RL);g.translate(0,13)}
  const wv=Math.sin(tm*(mv?12:2))*(mv?2.5:1);
  const trail=-(mv?12:8)*sv;
  const halfWidth=4.2+3.7*fz;
  const hemX=trail+wv*.35,hemY=-3+wv*.55;
  const color=tier?shadeC(tier.a,tier.k==='robe'||cls==='paladin'?-.05:-.15):
   so?(lk.set==='r'||lk.set==='l'?stc:so.a):CAPEC[Math.min(5,lk.m)];
  const cloth=g.createLinearGradient(-halfWidth+trail,0,halfWidth,0);
  if(lk.im){
   const hue=(tm*60)%360;
   cloth.addColorStop(0,'hsl('+hue+',80%,60%)');
   cloth.addColorStop(.5,'hsl('+((hue+120)%360)+',80%,72%)');
   cloth.addColorStop(1,'hsl('+((hue+240)%360)+',80%,52%)');
   g.shadowColor='#e7a6ff';g.shadowBlur=14;
  }else{
   GW(64);cloth.addColorStop(0,shadeC(color,-.32));
   cloth.addColorStop(.52,color);cloth.addColorStop(1,shadeC(color,.21));
  }
  g.beginPath();g.moveTo(-halfWidth,-33);g.lineTo(halfWidth,-33);
  g.quadraticCurveTo(halfWidth+trail*.28,-18,hemX+halfWidth+2,hemY);
  g.quadraticCurveTo(hemX,hemY+3,hemX-halfWidth-2,hemY-1);
  g.quadraticCurveTo(-halfWidth+trail*.5,-18,-halfWidth,-33);g.closePath();
  fs(gearFlash||cloth);g.shadowBlur=0;
  g.strokeStyle='rgba(0,0,0,.24)';g.lineWidth=.9;
  for(const fold of [-.5,.4]){
   g.beginPath();g.moveTo(fold*halfWidth,-30);
   g.quadraticCurveTo(fold*(halfWidth+2)+trail*.4,-16,hemX+fold*(halfWidth+1),hemY-.8);g.stroke();
  }
  g.strokeStyle=lk.m>=2?RAR[Math.min(5,lk.m)].c:'#c9a26a';g.lineWidth=1.2;
  g.beginPath();g.moveTo(hemX-halfWidth-2,hemY-1);
  g.quadraticCurveTo(hemX,hemY+3,hemX+halfWidth+2,hemY);g.stroke();
  if(lk.im)for(let k=0;k<3;k++){
   const t=(tm*.8+k/3)%1;
   g.fillStyle='rgba(255,230,255,'+(1-t)+')';g.fillRect(trail-6+k*6,-4-t*24,2,2);
  }
  g.restore();
 };
 drawCape(capeBehindBody);
 /* Inga vapen i mobilposen (Robin 2026-12-14 07:54): skold/vapen
    stuvade pa ryggen syntes som taggar vid sidorna + hjalt/orb over
    axeln. Phone undertrycker ryggstuvningen helt (aven om resting/
    juggle/bag/map skulle vara aktiv samtidigt); de poserna utan
    phone behaller sin stuvning som forut. */
 if(!phone&&(resting||juggle||bagPose||mapStow!=null)&&!back)drawChatGear(wb,wr,lk,c,so,stc,tm,mapStow);
  g.save();g.scale(L/(1.02+.14*fz),1);model.behind(tm);g.restore();
 const tail360=()=>{if(ap[7]){g.save();g.scale(L,1);drawTail(ap[7],hcol,tm,mv,yaw360);g.restore()}};
 if(depth>=0)tail360();
 // ---------- legs ----------
 const hipY=-11;
 const drawFoot=(leg,angle,far=false,old=false)=>{
  const bare=lk.b==null&&!so;
  if(!bare){
   const [x,y,kx,ky]=leg;
   const cuff=[x+(kx-x)*.55,y+(ky-y)*.55];
   GW(32);h2cap(cuff,[x,y],4.6,far?shadeC(bootc,-.25):bootc,gearFlash);
   g.fillStyle=gearFlash||shadeC(bootc,.3);g.save();g.translate(cuff[0],cuff[1]);g.rotate(Math.atan2(y-ky,x-kx)-Math.PI/2);g.fillRect(-2.3,-.75,4.6,1.5);if(platePalette){g.fillStyle=platePalette[1];g.fillRect(-2.3,-.4,4.6,.8);}g.restore();
   if(lk.b!=null&&typeof cbDesignOrn==='function'&&typeof lkDesign==='function')
    cbDesignOrn(lkDesign(lk,'stovlar',null,lk.b),cuff[0],cuff[1]+2.5,.5,lk.b>=1?RAR[lk.b].c:'#e2b04d',gearFlash);
  }
  /* Fot rakt fram/bak: förkorta längs tåriktningen och dra tillbaka
     mot hälen, annars försvinner stöveln upp under kjolen bakifrån
     och hälen når aldrig marken. ff=0 i profil/sittande = oförändrat. */
  const ff=old?0:Math.min(1,Math.abs(Math.sin(angle))),backFoot=depth<-.5;
  g.save();g.translate(leg[0],leg[1]);g.rotate(angle);g.translate(-(backFoot?1.2:2)*ff,0);g.scale(old?1-fz*.32:1.18-(backFoot?.38:.5)*ff,old?1:1.18+(backFoot?.22:-.08)*ff);
  drawEquipmentFoot(bare?skin:far?shadeC(bootc,-.25):bootc,skin,bare,gearFlash);
  g.restore();g.shadowBlur=0;
 };
 const handTargets=relaxed?[-12,-20].map((x,i)=>{
  const matrix=g.getTransform(),px=x*resting,py=-22+(17+i)*resting;
  return {x:matrix.a*px+matrix.c*py+matrix.e,y:matrix.b*px+matrix.d*py+matrix.f};
 }):(juggle||bagPose)?.hands.map(([x,y])=>M0.transformPoint({x,y}))||lk.vaultGrip;
 let ll=[0,0],rl=[0,0];g.save();if(RL){g.translate(0,-13);g.rotate(-RL);g.translate(0,13)}
 /* Rollback till v544 (Robin 12:14): ridbenet som nar galoppen satt —
    ett ben, ingen omritning efter mountens framre pass. hipY var -8 i
    v544 (v550 QA hojde till -11 till fots) och fotskalan den gamla. */
 if(mounted)drawFoot(limb(1,-8,.9,7,.2,7,4.2,pants),0,false,true);
 else if(resting){
  for(const [x,a1,l1,a2,l2,col] of [[-2,relaxed?1.42:1.9,8,relaxed?1.52:.35,5,shadeC(pants,-.2)],[2,1.2,9,1.65,11,pants]]){
   const thigh=lk.vaultRise?4.4+(l1-4.4)*resting:l1;
   const shin=lk.vaultRise?4.6+(l2-4.6)*resting:l2;
   drawFoot(limb(x,hipY,a1*resting,thigh,a2*resting,shin,4.7,col),0,x<0);
  }
 }
 else if(sit){drawFoot(limb(-2,hipY,1.5,7,0,7,4.2,shadeC(pants,-.2)),0,true);drawFoot(limb(2,hipY,1.4,7,.1,7,4.2,pants),0)}
 else{
  const legA=o=>mv?Math.sin(ph+o)*.9:0,kneeB=o=>mv?Math.max(0,-Math.sin(ph+o+.9))*1.15:.04;
  const atkS=att&&melee?Math.sin(p*Math.PI)*.35:0;
  for(const [sd,o,col,step] of [[-1,Math.PI,shadeC(pants,-.25),runFar],[1,0,pants,runNear]]){
   const a1=step?step[0]:sk?(sd>0?1.35:.6):legA(o)+(sd>0?atkS:-atkS*.6)+tuck*.8;
   const a2=step?step[1]:sk?(sd>0?1.5:-1.5):a1-kneeB(o)-tuck*1.3;
   /* Fötter upp/ned (Robin 2026-12-13 13:07, frames UPP/NED 1-8):
      UPP 5-7 + NED 4-7 var på rätt spår — fötterna under kroppen,
      staggrade i djupled. Övriga faser spretade utåt eftersom stegets
      framåt-rörelse projicerades i skärm-x även rakt fram/bak
      (ka=.3 + höft ±6.7), lyftförkortningen låg på STÖDbenet
      (sin(ph)) i stället för svingbenet, och tån pekade i sidled.
      Nu: benets x-stride skalas med sidledskomponenten (profil
      oförändrad, fram/bak ~0), höften smalare fram/bak, lyftet
      följer knäböjen (svingbenet tuckas, stödbenet når marken),
      framåt/bakåt i steget blir djupförskjutning i y, och tån
      pekar i färdriktningen (nedåt mot betraktaren, uppåt bort). */
   const lift=step?Math.max(0,Math.min(1,(-step[1]-.3)/1.4))*fz*fz:0;
   const legKa=.08+.92*Math.pow(sv,1.5),hipX=sd*(2.6+fz*2.3);
   let r;
   if(step){
    const l1=thigh*(1-.23*lift),l2=shin*(1-.42*lift);
    const kneeFwd=Math.sin(step[0])*thigh,shinFwd=Math.sin(step[1])*shin;
    const dyF=depth*(depth<0?.045:.1)*fz;
    const kx=hipX+Math.sin(a1*legKa)*l1,ky=hipY+Math.cos(a1*legKa)*l1+kneeFwd*dyF;
    const fx=kx+Math.sin(a2*legKa)*l2,fy=ky+Math.cos(a2*legKa)*l2+shinFwd*dyF;
    r=limb(hipX,hipY,Math.atan2(kx-hipX,ky-hipY),Math.hypot(kx-hipX,ky-hipY),
     Math.atan2(fx-kx,fy-ky),Math.hypot(fx-kx,fy-ky),5.4,col);
   }else r=limb(hipX,hipY,a1*ka,6.4,a2*ka,6.6*(1-fz*.3*Math.min(1,a1-a2)),5.4,col);
   const toeA=Math.atan2(depth*fz,Math.max(sv,.001));
   drawFoot(r,step?toeA+step[2]*legKa+depth*lift*.3:toeA-a2*ka*.6,sd<0);if(sd>0)rl=r;else ll=r}}
 g.restore();
 if(relaxed){g.translate(0,hipY);g.rotate(-.37*resting);g.translate(0,-hipY)}
 g.translate(0,5);g.scale(1.08,.9);g.translate(0,-3.4);
 // ---------- back arm ----------
 const shY=-31,armSw=mv?Math.sin(ph)*.6:Math.sin(tm*2.2)*.05;
 let backA1=sk?-.95:run?.43+armBeat*.72:-armSw+.15,backA2=sk?-.95:run?backA1+.95:backA1-.35;
 if(att&&ranged){backA1=-Math.PI/2-fa+(p<.2?0:-.5*Math.min(1,(p-.2)*4));backA2=backA1+.2}
 if(att&&staff&&p<.6){backA1=-Math.PI/2-fa+.3;backA2=backA1}
 if(spin>0){backA1=-1.6;backA2=-1.6}if(em==='jubla'){backA1=Math.PI-.5+Math.sin(tm*10)*.15;backA2=backA1}
 if(swimming){backA1=1.5+Math.sin(tm*7+Math.PI)*.85;backA2=backA1+.45}
 if(spell){const m=spell.motion.arms,w=spell.weight;backA1+=(m[3]-backA1)*w;backA2+=(m[3]+m[4]-backA2)*w}
 if(special&&(action==='gs'||action==='hl'||action==='tau')){backA1=.3+2.25*special;backA2=.8+1.6*special}
 if(lk.sh&&!phone&&!resting&&!juggle&&!bagPose&&mapStow==null&&!att&&!spell&&!special&&!spin&&!em&&!sk&&!swimming&&!dead&&L>0){
  const guard=sv*sv;
  backA1+=(.95-backA1)*guard;backA2+=(1.5-backA2)*guard;
 }
 if(lk.pb&&!dead){backA1=1.22;backA2=2.1}
 if(cc==='freeze'){backA1=.12;backA2=.18}
 if(resting){backA1=-.42;backA2=-.26}
 if(mapStow!=null){backA1=-.22-.38*mapReach;backA2=-.21-2.36*mapReach}
 let a1,a2,wa;// a in "limb" convention: 0 = straight down, +ve = forward
 if(phone&&back){a1=.16;a2=.55;backA1=-.16;backA2=-.55}
 else if(phone){const lift=lk.phoneLift??1;a1=.14+1.05*lift;a2=.5+1.58*lift;if(lk.signal){a1=2.05+Math.sin(tm*9)*.28;a2=2.74}}
 else if(spin>0){a1=Math.PI/2;a2=Math.PI/2;wa=spin*28}
 else if(att&&melee){const k=p<.28?p/.28:p<.62?(p-.28)/.34:1;const wind=3.7,hit=.75;let s;if(p<.28)s=.35+(wind-.35)*k*k;else if(p<.62){const e=1-Math.pow(1-k,3);s=wind+(hit-wind)*e}else s=hit+(.35-hit)*((p-.62)/.38);a1=s+(-fa)*.35;a2=a1-.25;wa=null}
 else if(att&&ranged){a1=Math.PI/2-fa;a2=a1}
 else if(att&&staff){const k=Math.min(1,p/.25);a1=.4+(Math.PI/2-fa*.7-.4+.25)*k;a2=a1-.2*k}
 else if(em==='jubla'){a1=Math.PI-.4+Math.sin(tm*10+1)*.15;a2=a1}
 else if(em==='peka'){a1=1.45;a2=1.5}
 else if(em==='salut'){a1=2.5;a2=-2.7}
 else if(sk){a1=-1.6;a2=-2.1;if(melee)wa=Math.PI+.5}
 else if(run&&melee){a1=.52-armBeat*.26;a2=1.42-armBeat*.16;wa=-1.05+armBeat*.08}
 else if(run){a1=.38-armBeat*.58;a2=a1+1.08}
 else{a1=armSw*-1+.12;a2=a1+(melee?.65:.4);if(ranged){a1=.2+armSw*-.6;a2=.55}if(staff){a1=1.15+armSw*-.4;a2=.95}}
 /* Dubbla dolkar: egen primary-attack-animation — snabba alternerande
    hugg, hoger dolk forsta halvan av svinget, vanster andra halvan,
    den andra armen cockad bakat under tiden. Idle/gang: bada dolkarna
    redo framfor kroppen, armarna pumpar mot varandra i gang. */
 if(dual&&!phone&&!swimming&&!spell&&!special&&!cc&&!lk.pb&&!em&&!sk&&!(spin>0)&&!mounted){
  const wind=3.35-1.15*fz,stab=q=>q<.3?.35+(wind-.35)*(q/.3)*(q/.3):q<.65?wind+(.55-wind)*(1-Math.pow(1-(q-.3)/.35,3)):.55+(2.6-.55)*((q-.65)/.35);
  if(att&&melee){
   if(p<.5){a1=stab(p*2);backA1=wind-Math.sin(p*Math.PI)*.2}
   else{backA1=stab((p-.5)*2);a1=wind-Math.sin((p-.5)*Math.PI)*.2}
   a1+=(-fa)*.35;backA1+=(-fa)*.35;a2=a1-.25;backA2=backA1-.25;wa=null;
  }else if(run){a1=1.05-armBeat*.55;a2=a1+.75;backA1=1.05+armBeat*.55;backA2=backA1+.75;wa=-.5}
  else if(mv){a1=1+armSw*.7;a2=a1+.8;backA1=1-armSw*.7;backA2=backA1+.8;wa=-.35}
  else{a1=1+Math.sin(tm*2.2)*.04;a2=a1+.85;backA1=1-Math.sin(tm*2.2)*.04;backA2=backA1+.85;wa=-.35}
 }
 const GX=!dead&&!mounted&&lk.gx?lk.gx:'';let gph=0;
 if(GX==='herb'){a1=.95+Math.sin(tm*7)*.22;a2=a1+.75}
 else if(GX==='mine'){gph=(tm/.65)%1;const s2=gph<.62?.5+3*Math.pow(gph/.62,1.4):gph<.74?3.5-2.5*((gph-.62)/.12):1;a1=s2;a2=s2-.25}
 else if(GX==='fish'||GX==='reel'){a1=1.25+(GX==='reel'?Math.sin(tm*16)*.12:Math.sin(tm*1.5)*.05);a2=1.75}
 if(swimming){a1=1.52+Math.sin(tm*7)*.85;a2=a1+.45}
 if(spell){const m=spell.motion.arms,w=spell.weight;a1+=(m[0]-a1)*w;a2+=(m[0]+m[1]-a2)*w}
 if(special&&(action==='kon'||action==='hj'||action==='tau')){
  a1=.35+1.85*special;a2=.8+1.5*special;wa=-.95-special*.63;
 }
 if(lk.pb&&!dead){a1=.48;a2=1.2;wa=-.92}
 if(cc==='freeze'){a1=.08;a2=.22}
 if(resting){a1=-.53;a2=-.38}
 if(lk.vaultBrush){a1=.1-.5*lk.vaultBrush;a2=.4+2.35*lk.vaultBrush}
 if(mapStow!=null){
  const pocket=poseEase((mapAge-.12)/.14);
  a1=.35-.68*pocket+1.04*mapReach;
  a2=.55-.43*pocket+2.42*mapReach;
 }
 const carry=!resting&&!dead&&!att&&!(spin>0)&&!phone&&!swimming&&!rolling&&!sk&&!em&&!GX&&!spell&&!special&&!cc&&!lk.pb;
 const carryAngle=depth*1.1-(run?.92:.36)*sv;
 const playerRef=ref&&(ref===P||(typeof peers!=='undefined'&&peers.get(ref.id)===ref));
 const busy=att||spin>0||hurt>0||spell||special||lk.pb||cc||(playerRef&&ref===P&&typeof inFight==='function'&&inFight()===2);
 const eligible=playerRef&&carry&&!mounted&&!sit&&!juggle&&!bagPose&&mapStow==null&&!lk.vault&&!lk.nw&&!lk.reflection;
 let stow=0;if(playerRef&&!lk.reflection){if(ref._backAt==null||tm<ref._backAt||busy)ref._backAt=tm;const dt=Math.max(0,Math.min(.1,tm-(ref._backTick??tm)));ref._backTick=tm;const goal=eligible&&tm-ref._backAt>=5?1:0;ref._backBlend=busy||!eligible?0:Math.max(0,Math.min(1,(ref._backBlend||0)+Math.sign(goal-(ref._backBlend||0))*Math.min(Math.abs(goal-(ref._backBlend||0)),dt/.8)));stow=ref._backBlend;}
 if(mounted&&!lk.nw)stow=1;
 const reachBack=poseEase(Math.min(1,stow*2)),freeBack=poseEase(Math.max(0,stow*2-1));

 if(carry){
  a1-=depth*.25;a2-=depth*.38;
  if(melee&&!dual)wa=carryAngle+(run?Math.sin(ph)*.09:0);
 }
 if(stow>0&&!mounted){const mix=(a,b,t)=>a+(b-a)*t;const reach=reachBack*(1-freeBack);const swg=mv&&!run?Math.sin(ph)*.55:0;a1=mix(mix(a1,run?-.35-armBeat*.45:-swg,freeBack),2.6,reach);a2=mix(mix(a2,run?.45-armBeat*.45:.28+Math.max(0,-swg)*.3,freeBack),3.1,reach);backA1=mix(backA1,run?.35+armBeat*.45:swg,freeBack);backA2=mix(backA2,run?.65+armBeat*.45:.28+Math.max(0,swg)*.3,freeBack);}
 // Projektera höger och vänster axel separat från figurens spegling.
 const fixedPose=phone||resting||juggle||bagPose||mapStow!=null||em==='vinka';
 const rightNear=fixedPose||L>0;
 let shoulder=fixedPose?3.6+fz*4.5:3.6*sv-7.5*depth;if(stow>=.5&&!mounted&&!fixedPose)shoulder-=depth*2.2;
 let farX=-shoulder,nearX=shoulder;
 /* Overlay per frame (Robin 2026-12-13 12:41, numrerade gångframes 1-72):
    varje axels djup = sidodjup (höger axel cos(f), vänster -cos(f)) plus
    gångvridningen — höger axel går bakåt när sin(ph)>0, vänster framåt,
    och tvärtom i andra halvan av steget. Djup > 0 ritas arm+axelskydd
    EFTER torson, djup < 0 FÖRE torson, så lagerordningen skiftar mjukt
    med riktning+fas och rotationen känns i varje frame:
    1-16 (0-60°) höger arm framför torson/synlig, 18 (80° fas 2) vänster
    (betraktarens vänster = höger axel) bakom kroppen, 19 (80° fas 3)
    betraktarens höger axel bakom kroppen. Axlarna förskjuts också i
    skärmled med vridningen (framåt axel mot färdriktningen). */
 const stowWalk=stow>=.5&&mv&&!mounted&&!fixedPose&&!dead&&!swimming&&!em;
 let nearFront=false,farFront=false,nearShY=shY,farShY=shY;
 if(stowWalk){
  const tw=Math.sin(ph),dR=Math.cos(f)-tw*depth*.45,dL=-Math.cos(f)+tw*depth*.45;
  const dNear=rightNear?dR:dL,dFar=rightNear?dL:dR;
  nearFront=dNear>0;farFront=dFar>0;
  const dxNear=(rightNear?-1:1)*tw*Math.cos(f)*2;
  nearX+=L*dxNear;farX-=L*dxNear;
  /* Axelrullning: axeln mot betraktaren sitter lite lägre, bakåtaxeln lite
     högre — förstärker den roterande känslan mellan frames. */
  nearShY=shY+Math.max(-1,Math.min(1,dNear))*1.1;
  farShY=shY+Math.max(-1,Math.min(1,dFar))*1.1;
 }
 let rideLag=0,rideTurn=0;
 if(mounted&&ref){const dt=Math.max(0,Math.min(.08,tm-(ref._rideArmAt??tm))),old=ref._rideArmSpeed??(mv?1:0),speed=old+((mv?1:0)-old)*Math.min(1,dt*9),turn=Math.atan2(Math.sin(f-(ref._rideArmF??f)),Math.cos(f-(ref._rideArmF??f)));ref._rideArmLag=(ref._rideArmLag||0)*Math.exp(-dt*7)-(speed-old)*.9;ref._rideArmTurn=(ref._rideArmTurn||0)*Math.exp(-dt*8)+turn*.35;ref._rideArmSpeed=speed;ref._rideArmF=f;ref._rideArmAt=tm;rideLag=Math.max(-.32,Math.min(.32,ref._rideArmLag));rideTurn=Math.max(-.25,Math.min(.25,ref._rideArmTurn));}
 else if(ref){ref._rideArmAt=null;ref._rideArmSpeed=null;ref._rideArmLag=0;ref._rideArmTurn=0;ref._rideArmF=f;}
 const drawArm=(x,near,paint=true,shYv=shY)=>{
  const right=near===rightNear;
  const color=near?(robe?ac:acH):shadeC(robe?ac:acS,-.1);
  const width=near?3.8:3.6;
  if(mounted&&(lk.mo==='hast'||lk.mo==='skelett'||lk.mo==='demonhund')){const reach=7+5*sv,tx=x*.48+reach,ty=-10+depth*2,ex=x+sv*2.5,ey=-20;return limb(x,shYv,Math.atan2(ex-x,ey-shYv),Math.hypot(ex-x,ey-shYv),Math.atan2(tx-ex,ty-ey),Math.hypot(tx-ex,ty-ey),width,color,paint);}
  if(mounted&&right&&!phone){const a=(-.12+rideLag)*sv;return limb(x,shYv,a,7,a+.04+rideTurn,7-Math.abs(rideTurn)*3,width,color,paint);}
  if(handTargets)return limbTo(x,shYv,handTargets[near?1:0],width,color,paint);
  // Dämpa rörelsen i sidled framifrån och bakifrån så handen inte hoppar när speglingen byts.
  const projected=ka*(fixedPose?1:sv);
  if(stow>=.5&&!mounted&&mv&&!fixedPose){const beat=(right?-1:1)*armBeat,foreshorten=Math.abs(depth),lift=beat*foreshorten;return limb(x,shYv,(right?a1:backA1)*projected,7-lift*1.35,(right?a2:backA2)*projected,7-lift*1.55,width,color,paint);}
  return limb(x,shYv,(right?a1:backA1)*projected,resting?(near?11:10):7,
   (right?a2:backA2)*projected,resting?(near?12:11):7,width,color,paint);
 };
 const drawGlove=(hand,far)=>{
  const color=far?shadeC(glove,-.15):glove;
  const [x,y,ex,ey]=hand;
  if(lk.hd||lk.a==='Pansar'){
   const cuff=[ex+(x-ex)*.45,ey+(y-ey)*.45];
   h2cap(cuff,[x,y],5.3,shadeC(color,-.15),gearFlash);
   if(lk.hd&&typeof cbDesignOrn==='function'&&typeof lkDesign==='function')
    cbDesignOrn(lkDesign(lk,'handskar',lk.hd,lk.hdr),cuff[0],cuff[1],.5,lk.hdr>=1?RAR[lk.hdr].c:'#e2b04d',gearFlash);
  }
  g.save();g.translate(x,y);g.rotate(Math.atan2(y-ey,x-ex));
  g.beginPath();g.ellipse(lk.hd?.65:0,0,lk.hd?3.65:3.55,lk.hd?3.05:2.85,0,0,7);fs(gearFlash||color,1.1);
  if(platePalette&&lk.hd&&!gearFlash){g.strokeStyle=platePalette[1];g.lineWidth=.7;g.beginPath();g.moveTo(-1,-2);g.lineTo(1,0);g.lineTo(-1,2);g.stroke();}g.restore();
 };
 const shieldHeld=lk.sh&&stow<.5&&!dead&&!phone&&!resting&&!juggle&&!bagPose&&mapStow==null&&!swimming;
 // Sköldens normal pekar snett framåt från vänster underarm.
 // Beräkna i skärmkoordinater så speglingen inte vänder motivet eller lutningen.
 const shieldBehind=depth<-.55;
 const drawHeldShield=hand=>{
  if(!shieldHeld)return;
  const [x,y,ex,ey]=hand;
  const forwardX=L*sv;
  const normalZ=.8*depth-.6*forwardX;
  const normalX=.8*forwardX+.6*depth;
  const rear=poseEase((-depth-.1)/.8);
  const face=.19+.81*Math.max(0,normalZ)+.13*rear;
  const rim=normalX*3.1;
  const reach=depth*(3.4+2.6*rear)+forwardX*3;
  g.save();
  g.translate(x+(ex-x)*.28+L*reach,y+(ey-y)*.28-3);
  g.scale(L,1);
  g.rotate(.09*depth-.12*forwardX+(lk.pb?.12*forwardX:0));
  if(lk.sh===2)g.scale(hs===1&&depth<0?.54:.72,.72); /* langt har bakifran: tornskoldens taggar innanfor harfallet */
  g.transform(face,-normalX*.10,0,.96,0,0);
  if(Math.abs(rim)>.2){
   g.save();
   g.translate(-rim/face,0);
   drawEquipmentShield(lk,so,stc,c.col,tm,-1,gearFlash||'#433643');
   g.restore();
  }
  drawEquipmentShield(lk,so,stc,c.col,tm,-1,gearFlash);
  g.restore();
 };

 const drawRightHandGear=(hand,sx2,left=false)=>{
  const [hx2,hy2]=hand;
 // trail for melee
 const pp=dual?(left?(p-.5)*2:p*2):p;if(att&&melee&&!phone&&pp>.25&&pp<.78){/* ingen svingbage i mobilposen (Robin 07:54) */g.save();g.globalCompositeOperation='lighter';const tc=(left?lk.d2f:lk.wf)?FXC[left?lk.d2f:lk.wf][0]:(left?wr2:wr)>=2?RAR[left?wr2:wr].c:'#e8f0ff';const r0=dual?21:27,aS=Math.PI/2-(dual?2.7:3.7)-(-fa)*.35,aN=Math.PI/2-(left?backA1:a1);g.globalAlpha=Math.sin((pp-.25)/.53*Math.PI)*(dual?.3:.42);
  const gr=g.createRadialGradient(sx2,shY,8,sx2,shY,r0+14);gr.addColorStop(0,tc+'00');gr.addColorStop(.7,tc+'66');gr.addColorStop(1,tc);g.fillStyle=gr;g.beginPath();g.arc(sx2,shY,r0+9,Math.min(aS,aN)-.05,Math.max(aS,aN)+.05,false);g.arc(sx2,shY,r0-2,Math.max(aS,aN)+.05,Math.min(aS,aN)-.05,true);g.closePath();g.fill();g.restore()}
 if(stow<.5&&!lk.nw&&!GX&&!phone&&!resting&&!juggle&&!bagPose&&mapStow==null&&!swimming){
  g.save();g.translate(hx2,hy2);GW(16);
  /* Alla vapen som svärdet (Robin 2026-12-13 14:44, helt nöjd med
     svärdets overlay, exakt likadant på övriga vapen med svärdet som
     referens): samma lagerprincip i bärläge + primary attack för
     Yxa/Klubba/Dolk/Glaiv/Båge/Stav — vapenarm+vapen bakom
     torso/mantel/huvud i bakre halvan (omritningen efter torson
     borttagen nedan), vinkeln styrs i skärmled på vapenhandens sida
     med samma lutning (gaussisk sänkning runt 252°) och samma
     fasstyrda attackvinkel för närstridsvapnen. Båge/Stav behåller
     sin karaktär: bågen står upprätt längs sidan (lemmarna lodräta,
     liten fasgungning i attack), staven med orben uppåt längs sidan
     och mildare fasvinkel. Ridning/skills/spells/special/pb/spin
     orörda, precis som för svärdet. */
  const overlayW=!sk&&!spell&&!special&&!lk.pb&&!(spin>0);
  let rot;
  if(mounted)rot=Math.atan2(1,(-.38+rideLag*.5)*sv)+rideTurn*.25;
  else if(ranged)rot=(att?fa:carry?carryAngle*.4:.95*(1-fz)+.15*fz)+Math.PI/2;
  else if(staff)rot=(att?-(Math.PI/2-a1)*.2:carry?-.85+depth*.5:-.85)-Math.PI/2;
  else if(left)rot=att?-1.1+Math.max(0,pp)*1.4:-.9; /* vanster blad upp-ut, syns utanfor silhuetten fram/bak */
  else rot=wa??(att?-(a2*ka)+Math.PI/2:(-(a2*ka)+Math.PI/2-.25)*(1-fz)+(Math.PI/2+.2)*fz);
  if(!mounted){const original=rot;const rear=poseEase((-depth-.05)/.75);/* Svärd bakom kroppen (Robin 2026-12-13 13:55+14:06, frames 41-56):
   i bakre halvan lutar bladet diagonalt utåt längs sidan (som 57-60)
   och hela svärd+vapenarm ligger bakom torso/mantel/huvud — bara
   delen utanför silhuetten syns. Målet räknas i skärmled och
   översätts till speglade lokala koordinater; övergången sker
   gradvis (rear /0.75) så 37-40 -> 41-56 -> 57-60 hänger ihop. */
   /* Bladvinkeln 49-52 (Robin 2026-12-13 14:13, 240-260°): .6 rad
      lutning pekade för mycket åt höger där. Lutningen sänks mjukt
      runt 252° (gaussisk sänkning, .6 -> ~.37) så bladet står mer
      upprätt längs sidan i 49-56 och sveper tillbaka mot diagonalen
      i 45-48 och 57-60 utan pop. */
   const lean=.6-.25*Math.exp(-Math.pow(Math.atan2(Math.sin(f-4.4),Math.cos(f-4.4))/.55,2));
   /* Attack bakom kroppen (Robin 2026-12-13 14:31, attackframes 41-56):
      med bara omritningen borttagen försvann bladet nästan helt bakom
      manteln (spets vänster om skölden, knopp höger) och poppade fram
      som lång horisontell klinga vid 57. I bakre halvan styrs bladet
      därför i skärmled på vapenhandens sida: rest uppåt-höger i
      vindup, svep ned mot horisontellt i träff, tillbaka i återgång.
      Samma skärmsida på båda sidor om norr (260° bakom kroppen,
      280° framför) så 53-56 -> 57-60 hänger ihop utan pop, och
      rear-vikten gör 37-40 -> 41-56 gradvis. Kroppen täcker
      fortfarande överlappet 41-56; bara bladet utanför silhuetten
      syns, plus svingbågen runt kroppen. */
   const ap2=dual?(left?(p-.5)*2:p*2):p;const attTheta=ap2<.28?-1.15+.6*(ap2/.28):ap2<.62?-.55+.75*((ap2-.28)/.34):.2-.95*((ap2-.62)/.38);
   /* Korta vapen (Dolk/Glaiv) och bågen försvann helt bakom kroppen
      220-260° med svärdets lutning — större lutning så spetsen/lemmen
      sticker fram utanför silhuetten längs sidan, som svärdsbladet.
      Stavens attack likaså: orben ska synas bredvid huvudet. */
   const leanK=(wb==='Dolk'||wb==='Glaiv')?1.8:ranged?1.5:1;
   let theta=att?(ranged?-Math.PI/2+lean*1.5+(p<.18?-.18:.22*Math.min(1,(p-.18)*4)):staff?-Math.PI/2+lean*1.6+attTheta*.35:attTheta+((wb==='Dolk'||wb==='Glaiv')?.3:0)):-Math.PI/2+lean*leanK;
   if(left)theta=-Math.PI-theta; /* vanster dolk lutar at andra hallet bakifran */
   const safe=Math.atan2(Math.sin(theta),L*Math.cos(theta));const weight=overlayW?rear*(att?.9:1):0;rot=original+Math.atan2(Math.sin(safe-original),Math.cos(safe-original))*weight;}
  g.rotate(rot);
  const bowDraw=ranged&&att?(p<.18?1:Math.max(0,1-(p-.18)*6)):0;
  // Idle north: the body fully occludes the held sword; reveal smoothly on turning.
  if(!mv&&!att&&!spell&&!special&&!sk&&!lk.pb&&!mounted&&!em&&!(spin>0)&&depth<0)g.globalAlpha*=poseEase((depth+0.995)/0.12);
  h2weapon(left?'Dolk':wb,left?wr2:wr,left?{...lk,wf:lk.d2f,wv:lk.d2v}:lk,tm,c,gearFlash,bowDraw);
  g.restore();
 }
 if(GX)gxTool(GX,hx2,hy2,a2*ka,tm,gph,lk,GX0);
 };
 const backEquipment=()=>{if(phone||stow<.5)return;/* inga vapen i mobilposen (Robin 07:54): tacker ridning (stow=1) och stow-blendens avklingning nar posen startar */const bx=-sv*9,dx=L*depth*21,dy=27,sway=mv?Math.sin(ph)*.035:0;g.save();g.translate(bx-dx*.55,-36);g.rotate(Math.atan2(dy,dx)+sway);g.scale(Math.hypot(dx,dy)/35,.78);h2weapon(wb,wr,lk,tm,c,gearFlash);g.restore();if(dual){g.save();g.translate(bx+dx*.55,-36);g.rotate(Math.atan2(dy,-dx)-sway);g.scale(Math.hypot(dx,dy)/35,.78);h2weapon('Dolk',wr2,{...lk,wf:lk.d2f,wv:lk.d2v},tm,c,gearFlash);g.restore();}if(lk.sh){g.save();g.translate(bx,-26.5);g.rotate(sway);g.scale(L*(hs===1&&depth<0?.52:.74)*Math.max(.12,Math.abs(depth)),.74);drawEquipmentShield(lk,so,stc,c.col,tm,-1,gearFlash);g.restore();}};
 /* Ryggutrustning (Robin 2026-12-13): när vapen/sköld sitter på ryggen ritas BÅDA
    armarna före torson — framifrån täcker bröstet armen (bara delen utanför
    silhuetten syns), bakifrån ritas ryggutrustningen efter torso+armar så skölden
    täcker armarna där de överlappar. I profil avgör depth samma sak dynamiskt.
    Strid med utrustningen i händerna (stow<.5) behåller gamla ordningen exakt. */
 const stowedBack=stow>=.5&&!dead&&!phone&&!resting&&!juggle&&!bagPose&&mapStow==null&&!swimming&&!em;
 let fh=null,hx2=0,hy2=0,bh=null;
 const drawNearArm=early=>{if(phone&&!back){fh=[nearX,-20];hx2=fh[0];hy2=fh[1];PD(nearX,nearShY+1.5);return}fh=drawArm(nearX,true,true,nearShY);hx2=fh[0];hy2=fh[1];
  if(rightNear)drawRightHandGear(fh,nearX);else if(dual)drawRightHandGear(fh,nearX,true);
  drawGlove(fh,false);if(!early||stowWalk)PD(nearX,nearShY+1.5);
  if(!rightNear)drawHeldShield(fh);};
 const drawFarArm=()=>{bh=phone&&!back?null:drawArm(farX,false,true,farShY);
  if(bh){
   if(rightNear){
    if(att&&staff&&p<.6){
     g.save();g.globalCompositeOperation='lighter';g.globalAlpha=1-p/.6;
     g.drawImage(spr(c.gc||'#8fb0ff'),bh[0]-14,bh[1]-14,28,28);g.restore();
    }
    if(dual)drawRightHandGear(bh,farX,true);
    drawGlove(bh,true);
   }else{
    drawRightHandGear(bh,farX);
    drawGlove(bh,true);
   }
  }
  if(!stowedBack||stowWalk)PD(farX,farShY+1.5);
  if(bh&&rightNear)drawHeldShield(bh);};
 if(depth>=0)backEquipment();
 /* Bakifrån (Robin 05:52): skölden ritas EFTER sköldarmen, inte före.
    Före-fixet ritade den hållna skölden först och armen/handsken ovanpå,
    så armen syntes genom/över skölden när stow ännu inte slagit till
    (eller i bakåtvända vinklar). Nu täcker sköldens ytterface armen;
    torson täcker fortfarande sköldens innerkant bakifrån. */
 if(!stowWalk||!farFront)drawFarArm();
 if(stowedBack&&(!stowWalk||!nearFront))drawNearArm(true);
 // ---------- torso ----------
 g.save();g.translate(0,-22);g.rotate(lean+(att&&melee?(p<.3?-.18:Math.min(.2,(p-.3)*.8)):0));g.scale(.72+.28*Math.abs(depth),breathe*(robe&&run?1-.25*sv:1));g.translate(0,22);
 // Long chest silhouette, independent of movement and combat pose.
 if(lk.a||so){
  const w=10.8+2.6*sv, hem=mounted||sit||resting?-5:-4.5, trim=so?stc:lk.ar>=1?RAR[lk.ar].c:shadeC(ac,.35);
  g.save();g.beginPath();g.moveTo(-7,-23);g.lineTo(7,-23);g.quadraticCurveTo(8,-10,w,hem);g.quadraticCurveTo(0,hem+1.5,-w,hem);g.quadraticCurveTo(-8,-10,-7,-23);g.closePath();fs(gearFlash||cyl(ac,-w,w),1.2);
  g.save();g.clip();for(const k of [-.65,-.25,.25,.65]){g.beginPath();g.moveTo(k*7,-22);g.lineTo(k*w,hem);g.strokeStyle=shadeC(ac,-.3);g.lineWidth=.8;g.stroke();}
  if(lk.a==='Pansar'||lk.a==='Brynja'){for(let y=-10;y<hem-1;y+=4){g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(0,y+1.4,w,y);g.strokeStyle=shadeC(ac,-.35);g.lineWidth=.8;g.stroke();}}
  g.restore();g.strokeStyle=trim;g.lineWidth=1.2;g.beginPath();g.moveTo(-w,hem-.7);g.quadraticCurveTo(0,hem+.8,w,hem-.7);g.stroke();g.restore();
 }
 if(!lk.a&&!so&&!gearFlash){g.save();g.scale(L/width360,1/.9);Hero360.torso(yaw360,ph,stride);g.restore()}else if(back){
  const edge=robe?11:7,hem=robe?-4:-13;
  g.beginPath();g.moveTo(-7.5,-33);g.quadraticCurveTo(0,-36,7.5,-33);
  g.quadraticCurveTo(8,-23,edge,hem);g.quadraticCurveTo(0,hem+3,-edge,hem);
  g.quadraticCurveTo(-8,-23,-7.5,-33);g.closePath();
  const cloth=g.createLinearGradient(-edge,0,edge,0);
  cloth.addColorStop(0,acS);cloth.addColorStop(.53,ac);cloth.addColorStop(1,shadeC(ac,-.18));
  GW(8);fs(hurt>0?'#ffffff':cloth);g.shadowBlur=0;
 }else if(robe){g.beginPath();g.moveTo(-8,-33);g.lineTo(8,-33);g.quadraticCurveTo(10,-20,11+(mv?Math.sin(ph)*1.5:0),-4);g.quadraticCurveTo(0,-1,-11+(mv?-Math.sin(ph)*1.5:0),-4);g.quadraticCurveTo(-10,-20,-8,-33);g.closePath();GW(8);fs(hurt>0?'#ffffff':cyl(ac,-11,11));g.shadowBlur=0;
  g.beginPath();g.moveTo(-8,-33);g.quadraticCurveTo(-10,-20,-11,-4);g.lineTo(-5,-3);g.quadraticCurveTo(-5,-20,-3,-33);g.closePath();g.fillStyle=hurt>0?'#ffffff':acS;g.fill();
  g.strokeStyle=shadeC(ac,.4);g.lineWidth=1.2;g.beginPath();g.moveTo(2,-33);g.lineTo(3,-4);g.stroke();g.strokeStyle='#d9a441';g.lineWidth=1.4;g.beginPath();g.moveTo(-10.6,-4.8);g.quadraticCurveTo(0,-1.6,10.6,-4.8);g.stroke();g.fillStyle=shadeC(ac,-.45);g.fillRect(-8.4,-17.5,16.8,2.6);g.fillStyle='#d9a441';g.fillRect(-1.2,-17.8,2.6,3.2);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.45+Math.sin(tm*3)*.3;g.fillStyle=c.bc||'#9fd0ff';g.fillRect(1.6,-11,1.6,3);g.fillRect(2.2,-26,1.4,2.4);g.restore()}
 else{g.beginPath();g.moveTo(-7.5,-34);g.quadraticCurveTo(0,-36,7.5,-34);g.lineTo(6.5,-14);g.quadraticCurveTo(0,-12.5,-6.5,-14);g.closePath();if(lk.set==='r'||lk.set==='l'){g.shadowColor=stc;g.shadowBlur=10}else GW(8);fs(hurt>0?'#ffffff':cyl(ac,-7.5,7.5));g.shadowBlur=0;
  g.beginPath();g.moveTo(-7.5,-34);g.lineTo(-6.5,-14);g.lineTo(-2,-13.5);g.quadraticCurveTo(-3,-24,-2.5,-34.5);g.closePath();g.fillStyle=hurt>0?'#ffffff':acS;g.fill();
  g.strokeStyle=shadeC(ac,-.5);g.lineWidth=.9;g.beginPath();g.moveTo(-6,-26.5);g.quadraticCurveTo(0,-23,6,-26.5);g.moveTo(-4.5,-21.5);g.lineTo(4.5,-21.5);g.moveTo(-4,-18.5);g.lineTo(4,-18.5);g.stroke();g.fillStyle=shadeC(ac,-.25);g.beginPath();g.roundRect(-4,-36,8,2.6,1);g.fill();g.fillStyle='rgba(255,255,255,.26)';g.beginPath();g.ellipse(3.2,-29.5,1.5,3.4,.25,0,7);g.fill();
  if(lk.a==='Brynja'&&!so){g.fillStyle='#ffffff38';for(let yy=-31;yy<-15;yy+=3)for(let xx=-5;xx<7;xx+=3)g.fillRect(xx+(yy%2?1:0),yy,1.3,1.3)}
  if(lk.a==='Läderrustning'&&!so){g.strokeStyle='#2a180c';g.lineWidth=1.6;g.beginPath();g.moveTo(-6,-33);g.lineTo(6,-17);g.stroke();g.fillStyle='#c9a26a';g.fillRect(-1,-26,2.5,2.5)}
  if(lk.a==='Pansar'&&!so){g.fillStyle='#ffffff40';g.beginPath();g.ellipse(2,-27,3,6,.2,0,7);g.fill();g.strokeStyle='#5a6068';g.lineWidth=1;g.beginPath();g.moveTo(-6,-23);g.lineTo(6,-23);g.stroke()}
  if(so){g.strokeStyle=stc;g.lineWidth=2;g.beginPath();g.moveTo(0,-34);g.lineTo(0,-15);g.moveTo(-6,-26);g.lineTo(6,-26);g.stroke();if(lk.set==='g'){g.fillStyle=stc;g.beginPath();g.moveTo(-4,-32);g.lineTo(0,-38);g.lineTo(4,-32);g.fill()}}
  else if(lk.a&&lk.ar>=1){g.strokeStyle=RAR[lk.ar].c;g.lineWidth=1.5;g.beginPath();g.moveTo(-7,-34);g.lineTo(-6,-15);g.moveTo(7,-34);g.lineTo(6,-15);g.stroke()}
  for(const i of [-1,0,1]){g.save();g.translate(i*4.4,-13.5);g.rotate(mv?Math.sin(ph+i)*.12:i*.06);g.beginPath();g.moveTo(-2.3,0);g.lineTo(2.3,0);g.lineTo(2,5);g.quadraticCurveTo(0,6,-2,5);g.closePath();fs(cyl(shadeC(ac,-.08),-2.3,2.3),.8);g.restore()}g.fillStyle='#2a1a10';g.fillRect(-7,-16,14,3);g.fillStyle='#4a2e1a';g.beginPath();g.roundRect(4.2,-15.5,3.4,4,1);fs('#4a2e1a',.7);g.fillStyle=stc||'#d9a441';g.fillRect(-1.5,-16.5,3.5,4);g.fillStyle='#fff6';g.fillRect(-1,-16,1,3)}
 
 if(!back&&!gearFlash){
  if(lk.a&&!tier&&typeof lkDesign==='function'&&typeof cbDesignOrn==='function')cbDesignOrn(lkDesign(lk,'rustning',lk.a,lk.ar),0,-25,.78,lk.ar>=1?RAR[lk.ar].c:'#e2b04d',null);
  if(platePalette&&!tier&&(typeof lkDesign!=='function'||lkDesign(lk,'rustning',lk.a,lk.ar)===0)){plateMark(0,-27,.8+plateRank*.2);g.strokeStyle=platePalette[1];g.lineWidth=.8;g.beginPath();g.moveTo(-5,-19);g.lineTo(0,-17);g.lineTo(5,-19);g.stroke();}
  if(tier)h2emblem(tier,0,-24,.72+.28*fz,null,tm);
  else if(lk.a==='Brynja'){
   g.beginPath();g.moveTo(-4.5,-33);g.lineTo(4.5,-33);g.lineTo(4,-16);g.lineTo(-4,-16);g.closePath();fs(c.col,1);
   g.strokeStyle='#d9a441';g.lineWidth=.85;g.beginPath();g.arc(0,-25,2,0,7);g.stroke();
  }else if(lk.a==='Klädnad'){
   g.strokeStyle=stc||'#d9a441';g.lineWidth=1.2;g.beginPath();g.moveTo(-5,-33);g.lineTo(0,-22);g.lineTo(5,-33);g.moveTo(0,-22);g.lineTo(0,-16);g.stroke();
  }
 }
 g.restore();
 drawCape(capeOverBody);
 /* Langt har bakifran: over manteln, under armar/axelskydd/
    ryggskold+vapen (Robin 2026-12-15 21:46 frames 11-18 fel overlay:
    harfallet lag over allt). Samma huvudtransform som face() nedan. */
 if(depth<0){g.save();g.translate(0,headY);g.scale(L/width360,1/.9);model.rearHair(tm);g.restore()}
 if(depth<0)tail360(); /* svansen over manteln bakifran, annars dold av den */
 /* Svärd bakom kroppen också (Robin 2026-12-13 14:06, frames 41-56):
    omritningen här lade svärdet över torso+mantel igen (bara bakom
    huvudet). I bärläge med svärd står första ritningen kvar — vapenarm
    + svärd ritades före torso/mantel/huvud i drawFarArm, så kroppen
    täcker överlappet och bara det utanför silhuetten syns längs sidan.
    Samma i primary attack (Robin 14:31, attackframes 41-56): svärdet
    låg horisontellt tvärs genom kroppen/manteln 49-56; nu täcker
    kroppen överlappet även i attack och svingbågen (ritad i första
    passet, radie utanför silhuetten) läses fortfarande runt kroppen.
    Alla vapen likadant (Robin 14:44): omritningen gäller nu bara
    skills/spells/special/pb/spin, som för svärdet. */
 if(depth<-.15&&stow<.5&&!mounted&&bh&&!rightNear&&!(!sk&&!spell&&!special&&!lk.pb&&!(spin>0)))drawRightHandGear(bh,farX);
 /* Framför-torson-axlarna (overlay per frame) ritas här, efter torson men
    före ryggutrustningen bakifrån, så ryggskölden fortfarande täcker
    armarnas innerkant där de överlappar den. */
 if(stowWalk&&farFront)drawFarArm();
 if(stowWalk&&nearFront)drawNearArm(true);
 /* Axelskydden före ryggutrustningen när den sitter på ryggen, så skölden
    täcker deras innerkant i stället för att de ritas över skölden.
    I gång-stow följer varje axelskydd sin arms lager i stället. */
 if(stowedBack&&!stowWalk){PD(farX,shY+1.5);PD(nearX,shY+1.5);}
 if(depth<0)backEquipment();
 // Samma ansikte används i samtliga poser, även porträtt och spegling.
 g.save();g.translate(0,headY);g.scale(L/width360,1/.9);
 if(resting)g.rotate(-.07*resting*L);
 if(mapStow!=null)g.rotate(.15*mapReach*L);
 if(phone)g.rotate(.14*L);
 if(bagPose)g.rotate((.12*bagPose.lift-.18*bagPose.reach)*L);
 if(em==='vinka')g.rotate(.09*Math.sin(tm*6));
 if(em==='skratta')g.translate(0,-Math.abs(Math.sin(tm*10))*1.6);
 if(swimming)g.rotate(.045*Math.sin(tm*7)*L);
 
 if(spell)g.rotate(spell.motion.lean*spell.weight*.16*L);
 if(att&&melee)g.rotate((p<.3?-.08:.06)*L);
 if(swimming){g.fillStyle=skin;g.beginPath();g.moveTo(-4.5,14);g.lineTo(4.5,14);g.lineTo(6.5,26);g.lineTo(-6.5,26);g.closePath();g.fill()}
 if(ap[6]){g.save();g.scale(L*1.65,1.6);g.scale(L,1);drawHorns(ap[6],yaw360,-1);g.restore()}
 model.face(tm);
 if(dawnHelm)Hero360.dawnHelm(yaw360);
 g.scale(L*1.65,1.6);
 if(lk.h&&!dawnHelm){
  GW(2);const hc=so?stc:lk.hr>=1?RAR[lk.hr].c:null;
  const yaw=Math.atan2(sv,depth),face=cbRot(0,yaw,11);
  g.save();g.translate(0,lk.h==='Hjälm'?-1.4:lk.h==='Huva'?.2:1.7);g.scale(lk.h==='Huva'?.72:.88,lk.h==='Huva'?.76:.84);
  if(lk.h==='Hjälm'&&back&&hs!==1){const bandH=hs===2||hs===5?12:hs===0?7:9;cbRR(-11.5,-6,23,bandH,[0,0,7,7]);cbF(gearFlash||(hs===3||hs===4?skinS:hcol),1.5);
   if(hs===3&&!gearFlash){cbRR(-2.2,-6,4.4,bandH,[0,0,2,2]);cbF(hcol,1)}}
  cbHat2(lk.h,so?so.a:lk.h==='Huva'?'#3a3036':'#5b3fa8',hc,tm,lk,face,Math.abs(depth),sv,sv,yaw,gearFlash);
  g.restore()
 }
 if(ap[6]){g.save();g.scale(L,1);drawHorns(ap[6],yaw360,1);g.restore()}
 g.restore();
 // ---------- front arm + weapon ----------
 if(em==='vinka'){if(back)backLayer();limb(4,shY,Math.PI+.5+Math.sin(tm*12)*.4,7,Math.PI+.2+Math.sin(tm*12)*.4,7,3.8,robe?ac:acH);PD(3.6+fz*4.5,-29.5);if(mountFront){g.save();g.setTransform(mountTransform);mountFront();g.restore()}g.restore();return}
 if(sit&&!mounted&&!dead){g.save();g.lineCap='round';for(const sd of[-1,1]){g.strokeStyle=OL;g.lineWidth=7.4;g.beginPath();g.moveTo(sd*3,-10);g.quadraticCurveTo(sd*11,-9,sd*6,-4.5);g.stroke();g.strokeStyle=sd<0?shadeC(pants,-.2):pants;g.lineWidth=5.2;g.stroke();g.fillStyle=bootc;g.beginPath();g.ellipse(sd*7,-4,4.6,2.6,sd*.3,0,7);g.fill();g.strokeStyle=OL;g.lineWidth=1.1;g.stroke()}g.restore()}
 if(!stowedBack)drawNearArm(false);
 else{
  /* ridning: händerna framför kroppen (armarna bakom torson, händerna synliga) */
  if(mounted&&fh&&depth>=0){if(bh)drawGlove(bh,true);drawGlove(fh,false);}}
 if(lk.hd==='Klor'&&!phone){/* klor ar vapen — syns inte i mobilposen (Robin 07:54) */g.strokeStyle='#e8e1cf';g.lineWidth=1.2;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(hx2+2,hy2+i*2);g.lineTo(hx2+8,hy2+i*3);g.stroke()}}
 if(back)backLayer();
 if(mapAge>=.29){
  const width=3+mapUnroll*(hx2-(bh?.[0]??-12)-5);
  drawMapScroll(hx2-2-width/2,hy2-3,width);
 }
 if(cc==='stun'){
  g.save();g.setTransform(M0);g.fillStyle='#ffda65';
  for(let i=0;i<3;i++){const angle=tm*6+i*2.094;g.beginPath();g.arc(Math.cos(angle)*12,hy-19+Math.sin(angle)*3,1.8,0,7);g.fill()}
  g.restore();
 }
 if(cc==='freeze'){
  g.save();g.setTransform(M0);g.fillStyle='#9bdbff40';g.beginPath();g.ellipse(0,-23,14,25,0,0,7);g.fill();g.restore();
 }
 if(phone){
  if(!back)drawChatPhone(hx2,hy2,lk.phone===2,tm,ac,glove,{nearX,farX,sv,lift:lk.phoneLift??1,armFar:acS});
  if(lk.phone===2){
   g.save();g.setTransform(M0);g.fillStyle='#1a1412';g.strokeStyle='#8d7252';g.lineWidth=.8;
   g.beginPath();g.roundRect(-9,hy-29,18,8,4);g.fill();g.stroke();
   for(let i=0;i<3;i++){g.fillStyle=i===Math.floor(tm*4)%3?'#aaf0ff':'#e0cba9';g.beginPath();g.arc((i-1)*4,hy-25,1,0,7);g.fill()}
   g.restore();
  }
 }
 if(mountFront){g.save();g.setTransform(mountTransform);mountFront();g.restore()}
 if(bagPose){
  g.save();g.setTransform(M0);
  drawBagProp(bagPose,tm);
  g.restore();
 }
 if(juggle){
  g.save();g.setTransform(M0);
  for(const {x,y,color,alpha} of juggle.balls){
   if(alpha<=0)continue;
   g.globalAlpha*=alpha;
   g.beginPath();g.arc(x,y,3.8,0,7);fs(color,1);
   g.beginPath();g.arc(x-1,y-1.3,1.15,0,7);g.fillStyle='#fff9';g.fill();
   g.globalAlpha/=alpha;
  }
  g.restore();
 }
 g.restore()}
// Behåll renderaren med chattposen när de nyare figurstilarna laddas.
const drawPhonePoseHero=drawHero;
function drawTypingDots(x,y,look,tm){
 g.save();g.translate(x,y-(look.mo?95:77));
 g.beginPath();g.roundRect(-12,-5,24,11,4);fs('#211923',1);
 for(let i=0;i<3;i++){
  const lift=Math.max(0,Math.sin(tm*11-i*1.35));
  g.fillStyle=lift>.55?'#bceaff':'#7893aa';g.beginPath();g.arc((i-1)*6,-2*lift,1.65,0,7);g.fill();
 }
 g.restore();
}
const BAG_CLOSE_TIME=.72;
function bagSearchPose(age,closing){
 const opened=age-(closing??0);
 const lift=poseEase(opened/.48)*(closing==null?1:1-poseEase(closing/BAG_CLOSE_TIME));
 const elapsed=Math.max(0,age-.55),cycle=1.55,phase=elapsed%cycle;
 const item=closing==null&&age>=.55?Math.floor(elapsed/cycle)%3:-1;
 const reach=item<0?0:poseEase((phase-.16)/.27)*(1-poseEase((phase-.99)/.31));
 const rummage=item<0?0:Math.sin(phase*34)*(1-poseEase(phase/.22));
 const swing=Math.sin(Math.PI*lift);
 const x=8-8*lift,y=-13-12*lift-6*swing;
 const propX=x+8+reach*19,propY=y-5-reach*20;
 return {x,y,lift,item,reach,rummage,propX,propY,hands:[[x-13*lift,y-3],
  [propX,propY+3+4*rummage]]};
}
function drawBagProp(pose,tm){
 const {x,y,lift,item,reach,rummage,propX,propY,id}=pose;
 g.save();g.translate(x,y);g.rotate(.26*(1-lift)+rummage*.045);g.scale(.3+.98*lift,.3+.98*lift);
 g.globalAlpha*=lift;
 g.beginPath();g.moveTo(-9,-5);g.quadraticCurveTo(-17,5,-12,16);
 g.quadraticCurveTo(0,23,12,16);g.quadraticCurveTo(17,5,9,-5);g.closePath();
 const cloth=g.createLinearGradient(-14,0,14,0);
 cloth.addColorStop(0,'#64412f');cloth.addColorStop(.45,'#bc8855');cloth.addColorStop(1,'#805136');
 fs(cloth,1.5);
 g.strokeStyle='#e2b87b';g.lineWidth=.85;g.setLineDash([1.5,1.4]);
 g.beginPath();g.moveTo(-8,3);g.quadraticCurveTo(-14,12,-7,16);g.stroke();g.setLineDash([]);
 g.beginPath();g.ellipse(0,-4,10,3.8,0,0,7);fs('#382624',1.4);
 g.strokeStyle='#d5a862';g.lineWidth=1.3;g.beginPath();g.moveTo(-11,1);g.quadraticCurveTo(0,5,11,1);g.stroke();
 g.restore();
 if((!id&&item<0)||reach<.13)return;
 g.save();g.translate(propX,propY);g.scale(1.38,1.38);g.globalAlpha*=poseEase(reach/.3);
 if(id){
  if(id===2){
   g.scale(.74,.74);
   drawEquipmentShield({sh:4},null,null,'#d9b670',tm,1,null);
  }else{
   g.font='16px sans-serif';g.textAlign='center';g.textBaseline='middle';
   g.fillText(menuGestureIcons[id-1],0,-1);
  }
 }else if(item===1){
  g.rotate(-1.3);g.scale(.56,.56);
  h2weapon('Svärd',0,{},tm,CL.krigare,null);
 }else{
  const rabbit=item===0,fur=rabbit?'#e7d6bc':'#77b3ce';
  if(rabbit){
   for(const ear of [-1,1]){
    g.beginPath();g.ellipse(ear*2.7,-8,2,6,ear*.19,0,7);fs(fur,.8);
   }
  }else{
   const flap=Math.sin(tm*18)*2;
   g.beginPath();g.ellipse(-5,2+flap,6,2.4,.4,0,7);fs('#4489a8',.8);
  }
  g.beginPath();g.ellipse(0,1,6.1,5.2,0,0,7);fs(fur,1);
  g.beginPath();g.arc(2,-3,4.2,0,7);fs(fur,1);
  g.fillStyle='#211921';g.beginPath();g.arc(3.6,-4,1,0,7);g.fill();
  if(!rabbit){g.beginPath();g.moveTo(5,-3);g.lineTo(9,-1);g.lineTo(5,0);g.closePath();fs('#e6ab55',.7)}
 }
 g.restore();
}
function drawBagHero(x,y,cls,race,look,tm,age,closing){
 const bagPose=bagSearchPose(age,closing);
 drawPhonePoseHero(x,y,cls,race,{...look,bagPose,phone:0,em:'',pa:null,tau:0,sk:0},
  Math.PI/2,0,0,0,0,false,tm,null);
}
const MENU_GESTURES={
 'Mest använt':{id:1,icon:'✦'},Hjälten:{id:2,icon:'🛡️'},Äventyr:{id:3,icon:'🧭'},
 'PvP och socialt':{id:4,icon:'⚔️'},'Yrken och belöningar':{id:5,icon:'🔨'},
 Verktyg:{id:6,icon:'🔧'},Övrigt:{id:7,icon:'✨'}
};
const menuGestureIcons=Object.values(MENU_GESTURES).map(({icon})=>icon);
const MENU_GESTURE_TIME=1.65;
function menuBagPose(id,age){
 const lift=poseEase(age/.28)*(1-poseEase((age-1.3)/.35));
 const reach=poseEase((age-.37)/.28)*(1-poseEase((age-1.03)/.26));
 const x=8-8*lift,y=-13-12*lift;
 const propX=x+6+reach*23,propY=y-3-reach*18;
 const rummage=Math.sin(age*32)*(1-poseEase((age-.31)/.17))*lift;
 return {id,x,y,lift,reach,rummage,propX,propY,hands:[[x-13*lift,y-3],[propX,propY+4+3*rummage]]};
}
function drawMenuHero(x,y,cls,race,look,tm,id,age){
 const motion=menuBagPose(id,age);
 drawPhonePoseHero(x,y,cls,race,{...look,bagPose:motion,phone:0,em:'',pa:null,tau:0,sk:0},
  Math.PI/2,0,0,0,0,false,tm,null);
}
function drawMapHero(x,y,cls,race,look,f,hurt,tm,age){
 const pose={...look,mapAge:Math.max(0,age),phone:0,fo:null,mo:null,gx:null,rl:null,pb:0,sw:0,cc:null,pa:null,sm:null,tau:0,sk:0,em:''};
 drawPhonePoseHero(x,y,cls,race,pose,Math.cos(f)<0?Math.PI-.42:.42,0,0,0,hurt,false,tm,null);
}
const JUGGLE_CATCH_TIME=1;
function jugglePose(time,age){
 const hands=[[-13,-28],[13,-28]];
 const balls=['#ff7369','#ffd362','#75dbff'].map((color,i)=>{
  const phase=(Math.max(0,time)+i*1.6/3)%1.6;
  const side=phase<.8?-1:1,beat=phase%.8;
  const flight=Math.min(1,beat/.66);
  let x=side*(11-24*flight),y=-32-164*flight*(1-flight);
  if(age==null){
   if(beat>=.66){
    y+=3*Math.sin(Math.PI*(beat-.66)/.14);
    hands[side<0?1:0]=[x,y+4];
   }
   return {x,y,color,alpha:1};
  }
  const end=i===0?-13:13,catchAt=[.27,.41,.69][i];
  const pocket=poseEase((age-catchAt)/.23);
  if(age>=catchAt-.09&&age<catchAt+.23)hands[i===0?0:1]=[end*(1-.54*pocket),-28+14*pocket];
  const bounce=i===2?.44:0;
  if(age<bounce){
   const progress=poseEase(age/bounce);
   x*=1-progress;y+=(-66-y)*progress;
  }else if(age<catchAt){
   if(bounce){x=0;y=-66}
   const progress=(age-bounce)/(catchAt-bounce);
   x+=(end-x)*progress;
   y+=(-32-y)*progress**2;
   if(bounce)y-=8*Math.sin(Math.PI*progress);
  }else{
   x=end*(1-.54*pocket);y=-32+14*pocket;
  }
  return {x,y,color,alpha:1-pocket};
 });
 return {hands,balls};
}
function drawJugglingHero(x,y,cls,race,look,tm,started,returned){
 const juggle=jugglePose((returned??tm)-started,returned==null?null:tm-returned);
 drawPhonePoseHero(x,y,cls,race,{...look,juggle,phone:0,em:'',pa:null,tau:0,sk:0},
  Math.PI/2,0,0,0,0,false,tm,null);
}
function worldHeroLook(look){
 return look.m==null?look:{...look,m:undefined};
}
/* v546 · offline-markering (Robin 06:20): frusen/borttabbad peer far en
   streckad silhuettkontur runt figuren med varannan rod och gra
   streck, sa det syns att personen ar offline. peerOffline: away-flaggan
   (borttabbad) eller ingen presence pa 7 s. Stillastaende online
   skickar identisk presence dedupad till hjartslag var 5:e s, sa
   troeskeln maste ligga over 5 s; borttagning sker vid 20 s. */
function peerOffline(q){return !q.bot&&!q.dummy&&(!!q.lk?.away||(q.seenAt&&performance.now()-q.seenAt>7000))}
/* v626 · offline-randen borttagen helt (Robins val 2026-12-15
   15:21): ingen varningsrand och ingen gra toning pa offline/
   urtabbade peers langre, bara "· offline" i namnplattan.
   Silhuettmasken (v546/v551/v625) ar raderad; peers ritas som
   vanligt. */
function drawPeerHeroInner(q,tm){
 const look=worldHeroLook(q.lk);
 const ready=!q.dead&&!look.phone&&!look.map&&!look.fo&&!look.mo&&!look.sw&&!look.cc&&!look.gx&&!look.pb&&!look.sm&&look.rl==null&&!(q.swing>0);
 if(drawVaultArrival(q.vaultArrival,q.x,q.y,q.c,q.r,look,q.f,tm,ready&&!look.away))return;
 if(ready&&look.away){
  drawJugglingHero(q.x,q.y,q.c,q.r,look,tm,q.awayAt??tm);
  return;
 }
 if(!ready||Math.hypot(q.tx-q.backX,q.ty-q.backY)>2)q.backAt=null;
 if(q.backAt!=null&&tm-q.backAt<JUGGLE_CATCH_TIME){
  drawJugglingHero(q.x,q.y,q.c,q.r,look,tm,q.awayAt??q.backAt,q.backAt);
  return;
 }
 drawHero(q.x,q.y,q.c,q.r,look,q.f,q.wk,q.swing,q.spin||0,0,q.dead,tm,q);
}
function drawPeerHero(q,tm){drawPeerHeroInner(q,tm)}
function drawVaultMouth(opening,age){
 if(opening<=0)return 0;
 const width=29*opening,height=9*opening;
 const rim=g.createRadialGradient(0,3,1,0,3,36);
 rim.addColorStop(0,'#1a051a');rim.addColorStop(.58,'#671947');rim.addColorStop(1,'#e06a69');
 g.save();
 g.beginPath();g.ellipse(0,3,width,height,0,0,7);
 g.fillStyle=rim;g.fill();g.strokeStyle='#ffae91';g.lineWidth=1.5;g.stroke();
 g.globalAlpha*=opening*.75;
 for(let i=0;i<5;i++){
  const angle=i*2.4-age*4;
  g.fillStyle=i%2?'#f68c8e':'#ffe0ab';
  g.fillRect(Math.cos(angle)*width*1.1,3+Math.sin(angle)*height*1.4,1.6,1.6);
 }
 g.restore();
 return height;
}
function drawVaultArrival(arrival,x,y,cls,race,look,f,tm,ready){
 if(!arrival)return false;
 const age=tm-arrival.at;
 if(age<0||age>=VAULT_ARRIVAL_TIME)return false;
 const climb=poseEase((age-.12)/.77),land=poseEase((age-.89)/.2);
 const opening=poseEase(age/.18)*(1-poseEase((age-1.11)/.42));
 const closeEnough=Math.hypot(x-arrival.x,y-arrival.y)<14;
 if(!ready||!closeEnough)arrival.poseInterrupted=true;
 const poseActive=!arrival.poseInterrupted;
 g.save();g.translate(arrival.x,arrival.y);
 const height=drawVaultMouth(opening,-age);
 if(poseActive){
  const side=Math.cos(f)<0?-1:1;
  const grip=poseEase((age-.13)/.24)*(1-poseEase((age-.65)/.25));
  const transform=g.getTransform();
  const handAt=(px)=>{
   const py=5;
   return {x:transform.a*px+transform.c*py+transform.e,y:transform.b*px+transform.d*py+transform.f};
  };
  const brush=Math.sin(Math.PI*poseEase((age-1.02)/.43));
  const pose={...look,phone:0,fo:null,mo:null,gx:null,rl:null,pb:0,sw:0,cc:null,pa:null,sm:null,tau:0,sk:0,em:'',
   rest:Math.max(.001,(1-land)*.66),vault:1,vaultRise:1,vaultBrush:brush,
   vaultGrip:grip>.03?[handAt(-side*(8+9*grip)),handAt(side*(8+9*grip))]:null};
  if(climb<1){g.beginPath();g.rect(-100,-160,200,163+height*.48);g.clip()}
  if(age>.17){
   const blend=poseEase((age-1.42)/.23);
   g.translate((x-arrival.x)*blend,(y-arrival.y)*blend+67*(1-climb)-4*Math.sin(Math.PI*land));
   g.rotate(side*(-.18*climb*(1-land)));
   const turn=(side<0?Math.PI-.42:.42)-f;
   const face=f+(1-blend)*Math.atan2(Math.sin(turn),Math.cos(turn));
   drawPhonePoseHero(0,0,cls,race,blend>.75?look:pose,face,0,0,0,0,false,tm,null);
  }
  if(age>1.06&&age<1.46){
   const dust=(age-1.06)/.4;
   g.fillStyle='#dbc3a1';g.globalAlpha*=.6*(1-dust);
   for(let i=0;i<4;i++){g.beginPath();g.arc(side*(9+i*3+dust*9),-25+i*2+9*dust,1.3,0,7);g.fill()}
  }
 }
 g.restore();
 return poseActive;
}
function drawHeroHelmet(shell,trim,flash,crest){
 g.save();
 g.beginPath();g.arc(0,0,11,Math.PI,0);g.lineTo(11,3);g.lineTo(-11,3);g.closePath();
 g.fillStyle=shell||'#9aa2ac';g.fill();
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.stroke();
 g.fillStyle=trim||'#c9a26a';g.fillRect(-11,1,22,2.4);
 g.fillRect(-1.2,-11,2.4,12);
 if(crest){g.strokeStyle=crest;g.lineWidth=2.4;g.beginPath();g.arc(0,-2,12.5,Math.PI*1.08,Math.PI*1.92);g.stroke()}
 g.restore();
}
function drawLostPeer(q,age,tm){
 const opening=poseEase(age/.25)*(1-poseEase((age-2.32)/.38));
 const fall=poseEase((age-.19)/.32);
 const pull=.26*poseEase((age-.52)/.36)+.74*poseEase((age-1.11)/.55);
 g.save();g.translate(q.x,q.y);
 const height=drawVaultMouth(opening,age);
 {const lk={...worldHeroLook(q.look),au:null,wg:0,pe:null,away:0};
  g.save();g.globalAlpha*=Math.max(0,.95*(1-age/VAULT_EXIT_TIME));
  drawHero(0,0,q.cls,q.race,lk,q.face,0,0,0,0,false,tm,null);
  g.restore();}
 const helmet=q.look.h==='Hjälm',dropAt=1.13;
 const dx=Math.cos(q.face)<0?-1:1;
 const grip=poseEase((age-.42)/.24)*(1-poseEase((age-1.22)/.32));
 const transform=g.getTransform();
 const handAt=(side)=>{
  const x=side*dx*(9+8*grip),y=5+4*(1-grip);
  return {x:transform.a*x+transform.c*y+transform.e,y:transform.b*x+transform.d*y+transform.f};
 };
 if(pull<1){
  const look={...worldHeroLook(q.look),phone:0,bag:0,map:0,menuAct:null,typing:0,away:0,rest:fall, vault:1,fo:null,mo:null,gx:null,rl:null,pb:0,sw:0,cc:null,pa:null,sm:null,tau:0,sk:0,em:'',au:null,wg:0,wt:0,st:0,gl:0,pe:null,cp:null,ins:0};
  if(helmet&&age>=dropAt)look.h=null;
  g.save();
  g.beginPath();g.rect(-100,-160,200,163+height*.48);g.clip();
  if(grip>.02)look.vaultGrip=[handAt(-1),handAt(1)];
  g.translate(dx*(5*fall-5*pull),3*fall+74*pull);
  g.rotate(dx*(-.29*fall+.35*pull));
  drawPhonePoseHero(0,0,q.cls,q.race,look,dx<0?Math.PI-.33:.33,0,0,0,0,false,tm,null);
  g.restore();
 }
 if(helmet&&age>=dropAt&&age<2.31){
  const elapsed=age-dropAt,bounce=(elapsed-.61)/.3;
  const drop=poseEase((elapsed-.92)/.32);
  const y=elapsed<.61?-29+31*(elapsed/.61)**2:2-12*Math.sin(Math.PI*Math.min(1,bounce))+25*drop;
  const set=SETC[q.look.set],shell=set?set.a:'#9aa2ac',trim=set?(set.t||CL[q.cls]?.col):q.look.hr>=1?RAR[q.look.hr]?.c:null;
  g.save();g.beginPath();g.rect(-100,-160,200,164+height*.55);g.clip();
  g.translate(13*(1-drop),y);g.rotate(.24+elapsed*2.2);g.scale(.83,.83);
  drawHeroHelmet(shell,trim,0,q.look.set==='g'?trim:null);
  g.restore();
 }
 g.restore();
}
/* Jättedraken (världsboss) i 18 vinklar (Robin 2026-12-15, familj 5):
   samma projektion som monster familj 1–4 — blickriktningen kvantiseras
   till 18 steg à 20°, delarna (lon framåt/lat sidled/h höjd, mark-
   kompression 0,45) djupsorteras, ögon bara mot betraktaren.
   Svävande som förut (inga ben), vingflax + eldandning behållna. */
