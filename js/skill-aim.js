/* Sikten i världskoordinater. Använd samma målval som kastet, utan att
   ändra spelaren, köpa kastet eller skicka nätverkshändelser vid förhandsvisning. */
function drawAreaGuide(ab,t,tm){
 if(AIM.atk||ab.t==='charge'||ab.t==='wall')return false;
 const green='#64ffac',gold='#ffd77b',taunt=ab.t==='taunt'||ab.taunt;
 const friendly=aimIsHeal(ab),color=friendly?green:taunt?'#ff814f':aimCol(ab)[1];
 function circle(c,r,col){
  g.save();g.translate(c.x,c.y);
  g.beginPath();g.arc(0,0,r,0,Math.PI*2);
  g.fillStyle=col;g.globalAlpha=.11;g.fill();
  g.globalAlpha=.65;g.lineWidth=5;g.strokeStyle='#151622';g.stroke();
  g.globalAlpha=.95;g.strokeStyle=col;g.lineWidth=2.5;g.stroke();
  g.rotate(tm*.35);g.lineWidth=2;g.strokeStyle='#fff4ce';
  for(let i=0;i<8;i++){
   g.rotate(Math.PI/4);g.beginPath();g.moveTo(r-7,0);g.lineTo(r+2,0);g.stroke();
  }
  g.restore();
 }
 function plus(q){
  if(!q||q.self)q=P;
  g.save();g.translate(q.x,q.y);
  g.beginPath();g.ellipse(0,0,20,11,0,0,Math.PI*2);
  g.moveTo(-6,-62);g.lineTo(6,-62);g.moveTo(0,-68);g.lineTo(0,-56);
  g.lineWidth=6;g.strokeStyle='#133524';g.stroke();
  g.lineWidth=3.5;g.strokeStyle=green;g.stroke();g.restore();
 }
 function recipients(first){
  const done=new Set();
  let q=first;
  for(let i=0;q&&i<(ab.jumps||4);i++){
   const self=q.self||q.id==='me',pos=self?P:q;
   plus(pos);
   if(ab.t!=='chainheal'||i+1===(ab.jumps||4))break;
   done.add(self?'me':q.id);
   q=nextHealJump(done,pos.x,pos.y);
   if(q){
    g.save();g.strokeStyle=green;g.lineWidth=2;g.setLineDash([6,5]);
    g.beginPath();g.moveTo(pos.x,pos.y);g.lineTo(q.x,q.y);g.stroke();g.restore();
   }
  }
 }
 function party(){
  plus(P);
  if(room&&P.party)for(const x of P.party.mem){
   const q=peers.get(x.p);
   if(x.p!==myLab&&q&&q.z===Z.z&&!q.dead&&Math.hypot(q.x-P.x,q.y-P.y)<=630)plus(q);
  }
 }
 function affected(c){
  const hit=(q,r)=>!q.dead&&Math.hypot(q.x-c.x,q.y-c.y)<ab.r+r&&losClear(c.x,c.y,q.x,q.y);
  for(const m of taunt?mobs:targets()){
   if(taunt?!m.dead&&Math.hypot(m.x-P.x,m.y-P.y)<=230:hit(m,m.r))aimHighlight(m,tm);
  }
  for(const q of pvpTargets())if(taunt?room&&Math.hypot(q.x-P.x,q.y-P.y)<230:hit(q,0))aimHighlight(q,tm);
 }
 g.save();g.globalCompositeOperation='source-over';
 try{
  if(ab.partyShield){
   circle(P,ab.r,gold);
   for(const q of holyShieldGroup())circle(q,18,gold);
  }else if(ab.autoHeal){
   const q=spAlly(450,true);
   recipients(q);if(q&&!q.self)drawPlusRing(q.x,q.y,36,tm,1,4);
  }else if(ab.fixedArea){
   circle(P,ab.r,color);
   if(ab.t==='tame')aimHighlight(tameCandidate(),tm);
   else if(ab.t!=='grpheal')affected(P);
   if(ab.t==='grpheal'||ab.t==='nova')party();
   if(ab.n==='Naturens vrede')plus(P);
  }else if(ab.allyAim){
   circle(t,ab.r,green);aimMark(ab,t,tm);
   recipients(aimFriend(ab,t));
  }else if(ab.aimT){
   const q=aimedEnemy(ab,t);
   aimMark(ab,q||t,tm);aimHighlight(q,tm);
   if(ab.n==='Helig eld'){plus(P);const ally=lowestAlly();if(ally&&room)plus(ally)}
  }else if(ab.t==='hz'||ab.ground){
   const c=ab.t==='hz'?aimHealCenter(ab,t):t;
   circle(c,ab.r,color);
   if(ab.t==='hz'){
    drawPlusRing(c.x,c.y,36,tm,1,5);
    for(const q of hzAllies(c.x,c.y,ab.r))plus(q);
   }else affected(c);
  }else if(ab.t==='blink'){
   const a=Math.atan2(t.y-P.y,t.x-P.x),end={x:P.x,y:P.y,r:P.r};
   for(let i=0;i<11;i++)move(end,Math.cos(a)*20,Math.sin(a)*20);
   aimLane(a,Math.hypot(end.x-P.x,end.y-P.y),16,gold,tm,0,true);
   circle(end,16,gold);
  }else if(ab.t==='leap'||ab.t==='tele'){
   const back=ab.t==='leap'&&hero.cls==='jagare';
   const x=back?P.x-Math.cos(P.face)*ab.range:t.x,y=back?P.y-Math.sin(P.face)*ab.range:t.y;
   const dest=landSpot(P.x,P.y,x,y);
   if(dest)aimMark(ab,dest,tm);else circle(t,20,'#ff534c');
  }else return false;
  return true;
 }finally{g.restore()}
}
