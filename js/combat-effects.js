// Endast grafik. Händelser lever kort, statusar kommer från spelets stridsvärden.
Object.assign(combatFx,{burn:1024,fear:2048,chain:4096,curse:8192,shock:16384,
 hot:32768,power:65536,armor:131072,speed:262144,rage:524288,tired:1048576});
const fxLimit=2097151,fxMemory=new WeakMap(),fxNames=['heal','block','parry','dodge','clean','crit','interrupt','poison','bleed'];
const fxTags=new WeakMap();
function fxTaggedDebuff(k,tag){
 const old=P.db[k];applyPDeb(k);
 if(tag&&P.db[k]&&old!==P.db[k])fxTags.set(P.db[k],tag);
}
function fxState(a){
 let s=fxMemory.get(a);
 if(!s){s={at:{},seen:{},cap:0};fxMemory.set(a,s)}
 return s;
}
function fxMark(a,key){
 if(a&&!(a.dead>0))fxState(a).at[key]=performance.now();
}
function fxStatus(a){
 const d=a.db||{},F=combatFx;
 let n=0;
 if(d.burn)n|=F.burn;
 if(d.fear)n|=F.fear;
 if(d.root||fxTags.get(d.freeze)==="root")n|=F.chain;
 if(d.curse||fxTags.get(d.poison)==="curse")n|=F.curse;
 if(fxTags.get(d.stun)==="shock"||d.paralysis||d.paralyze||d.paralyse)n|=F.shock;
 if(a.hot?.t>0)n|=F.hot;
 if(a===P){
  if(buffV('dmg')>1||buffV('wings'))n|=F.power;
  if(buffV('def')>1||buffV('dr'))n|=F.armor;
  if(buffV('rkspd')||a.rollSpd>performance.now()||buffV('haste'))n|=F.speed;
  if(a.hp>0&&a.hp<S?.mhp*.2)n|=F.tired;
 }else if(a.enr||a.rage||a.af==='rasande'||(a===DM&&a.en))n|=F.rage;
 return n;
}
function fxCapacity(a){
 const value=combatAbsorb(a),s=fxState(a);
 if(!value){s.cap=0;return 0}
 if(a.absT!==s.until||value>s.cap){s.until=a.absT;s.cap=value}
 return Math.min(3,Math.floor(4*(1-value/s.cap)+1e-6));
}
// Garrott och Förbannelse använder giftets skadetimer men har egen grafik.
function fxDot(db,key){
 const tag=fxTags.get(db?.poison);
 if(key==='bleed')return db?.bleed||(tag==='bleed'?db.poison:null);
 return tag?null:db?.poison;
}
// Passiv regenerering ändrar HP direkt. Bara verkliga läkningskast ger ljus.
{const applyHeal=heal;heal=function(){
 const hp=P.hp,result=applyHeal.apply(this,arguments);
 if(P.hp>hp)fxMark(P,'heal');
 return result;
}}
// Botens nätverksvy återskapas varje bildruta, behåll effekternas starttid.
{const view=botPeer;botPeer=function(b){
 const q=view(b);
 fxMemory.set(q,fxState(b));
 return q;
}}
{const applyHeal=botHeal;botHeal=function(b){
 const hp=b.hp,result=applyHeal.apply(this,arguments);
 if(b.hp>hp)fxMark(b,'heal');
 return result;
}}
function fxObserve(a){
 const s=fxState(a);
 for(const k of ['poison','bleed']){
  const e=fxDot(a.db,k);
  if(e?.dps>0&&e.tk>s[k]&&s[k]!=null)fxMark(a,k);
  s[k]=e?.tk;
 }
 if(!combatAbsorb(a))s.cap=0;
}
function fxPacket(a){
 const s=fxMemory.get(a),now=performance.now();
 if(!s)return;
 const ids=[];
 fxNames.forEach((key,i)=>{const t=s.at[key];if(t!=null&&now-t<480)ids.push((Math.floor(t)%65536)*16+i)});
 if(ids.length)return ids;
}
function fxReceive(a,ids){
 if(!Array.isArray(ids))return;
 const s=fxState(a);
 for(const id of ids.slice(0,fxNames.length)){
  if(!Number.isInteger(id)||id<0||id>=1048576)continue;
  const key=fxNames[id%16];
  if(key&&s.seen[key]!==id){s.seen[key]=id;fxMark(a,key)}
 }
}
function fxMobSend(m){
 const mask=combatMask(m),events=fxPacket(m);
 return [m.cid,m.hp<m.mhp?Math.round(m.hp):0,mask,combatAbsorb(m)?fxCapacity(m):0,events||null];
}
function fxMobRead(m,e){
 if(!Number.isInteger(e[2])||e[2]<0||e[2]>fxLimit)return;
 const s=fxState(m);
 if(e[2]){s.net=e[2];s.exp=performance.now()+650;s.cracks=Number.isInteger(e[3])&&e[3]>=0&&e[3]<=3?e[3]:0}
 fxReceive(m,e[4]);
}
{const prev=critFx;critFx=function(m){fxMark(m,'crit');return prev.apply(this,arguments)}}
{const prev=parryMul;parryMul=function(){const v=prev.apply(this,arguments);if(v<1)fxMark(P,v?'block':'parry');return v}}
{const prev=spGiveAbsorb;spGiveAbsorb=function(){const r=prev.apply(this,arguments);fxState(P).cap=0;fxCapacity(P);return r}}
{const prev=begin;begin=function(){fxMemory.delete(P);combatVisuals.delete(P);return prev.apply(this,arguments)}}
var fxGear=null;
{const prev=h2weapon;h2weapon=function(){
 if(!fxGear?.power)return prev.apply(this,arguments);
 g.save();try{g.shadowColor='#ff172e';g.shadowBlur=10;const r=prev.apply(this,arguments);
 g.strokeStyle='rgba(255,47,37,.8)';g.lineWidth=2;g.beginPath();g.moveTo(6,0);g.lineTo(32,0);g.stroke();return r}finally{g.restore()}
}}
{const prev=drawEquipmentShield;drawEquipmentShield=function(){
 if(!fxGear?.recoil)return prev.apply(this,arguments);
 g.save();try{g.translate(-arguments[5]*fxGear.recoil,1);g.rotate(-.11*arguments[5]);return prev.apply(this,arguments)}finally{g.restore()}
}}
function fxCracks(x,y,r,ry,level,tm){
 if(!level)return;
 g.save();g.translate(x,y-ry*.77);g.scale(r,ry);
 g.strokeStyle='#fff9d6';g.lineWidth=1.4/r;
 if(level===3)g.globalAlpha*=.7+.3*Math.sin(tm*11);
 for(let i=0;i<level;i++){
  g.rotate(2.4);g.beginPath();g.moveTo(.98,0);g.lineTo(.79,.09);g.lineTo(.71,-.04);g.lineTo(.68-level*.079,.12);
  g.moveTo(.79,.09);g.lineTo(.71,.23);g.stroke();
 }
 g.restore();
}
function fxAge(s,key,now){return (now-(s.at[key]??-2000))/500}
function fxDecor(mask,s,x,y,r,tm,now,face,mob){
 const F=combatFx,low=SETG.lowfx,n=low?4:9,tau=Math.PI*2;
 const dot=(a,b,w,h,c,angle=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(a,b,w,h,angle,0,tau);g.fill()};
 const line=(a,b,c,d,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
 const h=mob?Math.max(48,r*3.6):60;
 g.save();g.translate(x,y);
 try{
 if(mask&F.burn)for(let i=0;i<n;i++){
  const p=(tm*1.7+i*.37)%1,a=Math.sin(i*9+tm*3)*r,b=-6-p*h*.8;
  g.fillStyle=i%2?'#ff6023ce':'#ffb229db';g.beginPath();g.moveTo(a-5,b);g.quadraticCurveTo(a-4,b-7,a+Math.cos(tm*9+i)*6,b-18);g.quadraticCurveTo(a+12,b+3,a-5,b);g.fill();
  dot(a,b-2,2,4,'#ffec70');dot(a*1.15,b-23,1.3,1.6,'#ffd77d');
 }
 if(mask&F.fear)for(let i=0;i<3;i++){
  const a=tm*4+i*tau/3,u=Math.cos(a)*r*1.25,v=-h-5+Math.sin(a)*7;
  dot(u,v,6,8,'#250d40df',a);dot(u-2,v,1,1.5,'#ffcaff');dot(u+2,v,1,1.5,'#ffcaff');
 }
 if(mask&F.chain)for(const side of [-1,1])for(let i=0;i<6;i++){
  g.strokeStyle=i%2?'#70839b':'#e0e6ee';g.lineWidth=2.3;g.beginPath();g.ellipse(side*(r+7-i*4),4-i*3,5,2.5,side*(i%2?.25:1),0,tau);g.stroke()
 }
 if(mask&F.curse)for(let i=0;i<4;i++){
  const p=(tm*.69+i*.25)%1,u=Math.sin(i*6.8+tm*3)*(r+5),v=-p*(h+18);
  dot(u,v,10,12,'#48126a80');dot(u,v,5,5,'#c894eb');g.fillRect(u-3,v+3,6,4);
  for(const a of [-2,2])dot(u+a,v,1.5,1.5,'#241334');
 }
 if(mask&F.shock)for(const side of [-1,1]){
  let u=side*r;
  for(let i=0;i<7;i++){const v=side*(r+Math.sin(i*5+Math.floor(tm*14))*9);
   line(u,-i*h/7,v,-(i+1)*h/7,'#488fff',4);line(u,-i*h/7,v,-(i+1)*h/7,'#e3ffff',1.6);u=v}
 }
 if(mask&F.hot)for(let i=0;i<5;i++){
  const a=tm*2+i*1.26;dot(Math.cos(a)*(r+7),-9-(tm*18+10*i)%52,2.6,6,'#8ff870',a);
 }
 if(mask&F.speed)for(let i=0;i<4;i++){
  const a=-(16+(tm*130+12*i)%29)*Math.cos(face),b=-9-10*i;
  line(a,b,a-18*Math.cos(face),b-12*Math.sin(face),'#ccf6ffbf',1.6);
 }
 if(mask&F.rage){
  for(let i=0;i<5;i++){const p=(tm+i*.2)%1;dot(Math.sin(i*9+tm)*(r+4),-h*.6-p*39,4+p*5,8,'#f8e9dc55')}

 }
 for(const key of fxNames){
  const p=fxAge(s,key,now);if(p<0||p>=1||key==='dodge')continue;
  g.save();g.globalAlpha*=1-p*p;
  const c=({heal:'#7effac',clean:'#b2ffff',block:'#ffc459',parry:'#fff',crit:'#ffb435',interrupt:'#d0aaff',poison:DEBC.poison,bleed:'#e81f43'})[key];
  const cx=key==='block'||key==='parry'?Math.cos(face)*21:0,cy=-h*.49;
  if(key==='clean'){g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(0,cy,12+p*48,0,tau);g.stroke()}
  if(key==='parry'||key==='crit')for(let i=0;i<4;i++){
   const a=i*Math.PI/4,L=(1-p)*(i%2?17:31);line(cx-L*Math.cos(a),cy-L*Math.sin(a),cx+L*Math.cos(a),cy+L*Math.sin(a),'#fff',3)
  }
  for(let i=0;i<n;i++){
   const a=i*2.4,L=9+34*p,u=cx+Math.cos(a)*L,v=cy+Math.sin(a)*L;
   if(key==='heal'){
    const dx=Math.cos(a)*13+Math.sin(a+p*4)*3,dy=-8-(i%3)*8-p*(32+i*2);
    dot(dx,dy,1.8,2.5,c);
    dot(dx,dy-1,.8,1.2,'#deffec');
   }
   else if(key==='poison'){g.strokeStyle=c;g.lineWidth=1.6;g.beginPath();g.arc(u,cy+10-i*2-p*30,2+i%3,0,tau);g.stroke()}
   else if(key==='bleed')dot(u,v+p*p*28,2,3.8,c,a);
   else if(key==='interrupt'||key==='clean'){g.fillStyle=c;g.beginPath();g.moveTo(u,v);g.lineTo(u+5,v-6);g.lineTo(u+7,v+4);g.fill()}
   else line(u,v,u+Math.cos(a)*9,v+Math.sin(a)*9,c,2);
  }
  g.restore()
 }
 }finally{g.restore()}
}
