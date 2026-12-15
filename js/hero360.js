// Hjälten från 360°-demon. Vinkel noll är framifrån, positiv åt höger.
// Återanvänd konturer och färgskalor även när flera spelare syns samtidigt.
const Hero360=(()=>{
const {sin,cos,PI:pi}=Math,tau=2*pi,ink='#231713',ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const contours=new Map(),palettes=new Map();
function colors(base){
 if(!palettes.has(base))palettes.set(base,base==='#5a3a22'?['#895833','#613a23','#392119']: [shadeC(base,.27),base,shadeC(base,-.42)]);
 return palettes.get(base);
}
function paint(fill,stroke=ink,w=1.6){
 if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
}
function oval(x,y,w,h,col,edge=null,l=1.6){g.beginPath();g.ellipse(x,y,w,h,0,0,tau);paint(col,edge,l)}
function line(x,y,X,Y,col,w){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);paint(null,col,w)}
function path(d,col,edge=ink,w=1.6){
 let p=contours.get(d);if(!p){p=new Path2D(d);contours.set(d,p)}if(col){g.fillStyle=col;g.fill(p)}if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke(p)}
}
function grad(x,y,X,Y,...colors){const f=g.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>f.addColorStop(i/(colors.length-1),v));return f}

function model(ap,skin,lk,a,step,blend,closed,hurt,attacking){
 const style=ap[0]|0,hue=HC[ap[1]]||HC[1],tones=colors(hue);
 const eye=EC[ap[4]]||EC[0],natural=skin==='#e0b896';
 const dark=natural?'#c98e69':shadeC(skin,-.19),light=natural?'#ffdbb3':shadeC(skin,.22);
// Längre hår ritas bakom ansiktet eller framför ryggen efter huvudets vinkel.
function locks(a,t){
 const s=sin(a),c=cos(a),style=ap[0]|0;
 if(style!==1&&style!==2)return;
 g.save();g.translate(-s*(style===1?3:14),-49);
 g.rotate(.05*sin(t*2)+blend*.13*sin(step-.6)+s*.09);
 const brown=grad(-15,0,13,22,...tones);
 if(style===1){
  /* Bakifran smalare + avsmalnande + kortare (Robin 2026-12-15 21:46
     frames 11-18: bred gardin over hela kroppen, armar/skold dolda).
     Harfallet ligger over manteln men innanfor axlar/armar och under
     ryggutrustningen (rearHair-lagret i 5-grafik), spetsarna vid midjan. */
  const rear=ease((-c-.05)/.75);
  g.scale((.8+.12*Math.abs(c))*(1-.34*rear),.9-.16*rear);
  path('M-15 -4 Q-16 10 -17 20 L-12 18 L-9 26 L-5 20 Q0 26 4 21 L8 27 L11 19 L16 22 Q15 10 15 -4 Q0 -15 -15 -4Z',brown);
  for(let i=-2;i<=2;i++){
   g.save();g.translate(i*5,0);
   path('M0 5 Q3 19 -1 25',null,'#3b2119aa',1.1);
   path('M-1 6 Q1 13 0 17',null,'#be815248',1);g.restore()
  }
 }else{
  g.translate(0,-5);
  g.scale(s<0?-1:1,1);
  g.rotate(.4*Math.abs(s));
  path('M-3 -1 Q-12 5 -8 19 Q-7 26 -11 29 Q-2 30 2 23 L2 27 Q11 15 4 0Z',brown);
  path('M-3 5 Q-7 10 -5 19 M1 5 Q5 14 0 21',null,'#a4673c88',1.2);
  oval(0,0,4.2,3.1,'#d7a24c',ink,1.3);line(-3,-1,2,-1,'#ffe7a7',1)
 }
 g.restore()
}

/* Vikingaflator (Robin 2026-12-13 15:33, ny frisyr): tva flator fran
   mittbena, over axlarna framifran och langs ryggen bakifran. Varje
   flata projiceras fran sin sida (longitude +-1.05): bortre flatan
   ritas i behind() fore torso/axelskydd/huvud sa kroppen tacker
   overlappet, nara flatan (och bada bakifran, over mantel/ryggskold)
   i face() efter huvudet men fore hjalmen. Aldrig over ansiktet:
   rotterna sitter vid kinderna, topparna innanfor axelskydden. */
function braids(a,t,layer){
 const rear=cos(a)<0;
 for(const side of [-1,1]){
  const th=a+side*1.05,z=cos(th),near=rear||z>=-.08;
  if(layer<0===near)continue;
  const rootX=13.2*sin(th),tipX=rootX*.7;
  const sway=.05*sin(t*2+side)+blend*.16*sin(step-.6+side*1.7);
  const w=3.1+1.5*Math.abs(z);
  for(let j=0;j<8;j++){
   const u=j/7,x=rootX+(tipX-rootX)*u+Math.sin(u*2.2)*sway*8+(j%2?1:-1)*1.05*(1-u*.35);
   const y=-7+u*39;
   g.save();g.translate(x,y);g.rotate(side*(j%2?.5:-.5)+sway);
   oval(0,0,w*(1-u*.3),3.6,j%2?tones[0]:tones[1],ink,.95);
   line(-w*.45,-1.2,w*.3,1.4,'#e8b07a55',1);
   g.restore();
  }
  const rx=tipX+Math.sin(2.2)*sway*8;
  g.save();g.translate(rx,33.5);g.rotate(sway);
  g.beginPath();g.roundRect(-w*.72,-2,w*1.44,4,1.6);paint('#d7a24c',ink,1);
  line(-w*.5,-.8,w*.5,-.8,'#ffe7a7',1);
  path('M-2.4 2 Q0 9 2.4 2 L0 4.5Z',tones[1],ink,.9);
  g.restore();
 }
}
function beard(s,c,t){
 const style=ap[9]===1?0:ap[2]|0;
 if(!style||c<=-.34)return;
 const sway=.035*sin(t*2)+blend*.095*sin(step-.55);
 // Käkens närmaste sida förblir synlig när den bortre kinden vrids undan.
 const profile=Math.abs(s),turn=profile*profile,dir=s<0?-1:1;
 const cheek=-12+12.6*turn,chin=8.5*profile,far=12+3.45*profile;
 const mouth=13.7*profile,width=1-.43*turn;
 g.save();
 g.globalAlpha*=ease((c+.32)/.37);
 g.scale(dir,1);
 const shade=grad(dir>0?cheek:far,6,dir>0?far:cheek,18,...tones);
 if(style===3){
  for(const side of [-1,1]){
   g.save();g.translate(chin+side*5.2*width,12);g.scale(1-.17*turn,1);
   g.rotate(sway*dir+side*.09);
   for(let j=0;j<4;j++){
    g.save();g.translate(0,j*2.35);g.scale(j%2?-1:1,1);
    path('M-2 -1 Q-3 1 1 3 Q3 2 2 0 L0 -1Z',j%2?tones[0]:tones[1],ink,.8);
    line(-1,0,.4,1,'#a46a40',.65);g.restore();
   }
   path('M-1.6 9 L-2 13 L0 12 L1 13 L1.7 9Z',tones[1],ink,.8);
   path('M-2.4 8 H2.4 V10.3 H-2.4Z','#e7b45b',ink,.75);
   line(-1.3,8.7,.2,8.7,'#ffe9a4',.6);g.restore();
  }
 }
 // Endast spetsen svajar. Fästena mot kinden och underläppen ligger still.
 const tip=chin+dir*sway*8;
 g.beginPath();g.moveTo(cheek,4.7);
 g.bezierCurveTo(cheek+2,8,chin-4,9.5,mouth,9.5);
 g.quadraticCurveTo(mouth+(far-mouth)*.62,9.5,far,4.7+turn*2.7);
 if(style===2){
  g.bezierCurveTo(far,14,tip+7*width,20,tip+3*width,23);
  g.lineTo(tip+3*width,21);g.lineTo(tip,25);g.lineTo(tip-3*width,22);
  g.lineTo(tip-5*width,23);g.quadraticCurveTo(cheek,15,cheek,4.7);
 }else{
  g.quadraticCurveTo(far,14,chin+4*width,15);
  g.lineTo(chin+2*width,16);g.lineTo(chin,15.5);g.lineTo(chin-2*width,16);
  g.quadraticCurveTo(cheek,15,cheek,4.7);
 }
 g.closePath();paint(shade,ink,1.05);
 if(style===2){
  g.save();g.translate(chin,8);g.transform(width,0,(tip-chin)/17,1,0,0);
  path('M-7 4 Q-6 8 -3 11 M6 4 Q6 7 2 11 M-1 6 L0 14',null,'#3b2119aa',.9);
  path('M-5 5 L-3 8 M2 6 L1 9',null,'#b17b51',.7);g.restore();
 }
 // Mustaschen följer näsan men smalnar av på den bortre sidan.
 const start=mouth-7+turn,stop=Math.min(far+.15,mouth+7);
 g.beginPath();g.moveTo(start,9);g.quadraticCurveTo(start+2,5,mouth,6.7);
 g.quadraticCurveTo(stop,5.7,stop,9);g.quadraticCurveTo((stop+mouth)/2,9,mouth,7.8);
 g.quadraticCurveTo(mouth-2,9,start,9);g.closePath();paint(tones[1],tones[2],.65);

 g.restore()
}
function head(a,t){
 const style=lk.h?4:ap[0]|0,bare=style===3||style===4;
 const helmLong=lk.h==='Hjälm'&&!lk.dawnHelm&&(ap[0]|0)===1;
 const s=sin(a),c=cos(a);
 g.save();g.translate(s*1.1,0);g.rotate(s*.025+sin(step)*blend*.019);
 const hair=grad(-17,-18,14,9,...tones);
 // Bakre hårmassan och öronen har samma mittpunkt vid hela varvet.
 if(helmLong){
  /* Harbaksida under hjalmen (Robin 2026-12-15 frames 1-18): huvudet
     var barhuvat (style=4) sa ansiktsytan ritades full bredd statiskt
     och bara ogonen gled — ansiktet snurrade inte med haret. Nu ar
     huvudformen harfargad ned till axlarna och ansiktsytan nedan
     smalnar/vrider sig som utan hjalm; bakifran ar hela huvudet har
     som flyter ihop med lockarket over ryggen, inget separat band. */
  /* Avsmalnande nedat + stranglinjer: forut rektangulart block ned
     till axlarna som skar tvarsover ryggskolden (frames 11-18). */
  path('M-16.5 -6 Q-18 -18 -8 -20 Q0 -21.5 9 -20 Q18 -17 16.5 -5 Q15.5 6 11 14 L7.5 10.5 L4 16 L0 11.5 L-4 16.5 L-7.5 11 L-11 15 Q-15.5 6 -16.5 -6Z',hair);
  if(c<-.2){g.save();g.globalAlpha*=ease((-c-.2)/.6);
   for(const k of[-9,-4.5,0,4.5,9])path('M'+k+' -8 Q'+(k*1.08)+' 4 '+(k*.82)+' 13',null,'#2f181655',1.05);
   for(const k of[-6.5,2,7])path('M'+k+' -7 Q'+(k*1.05)+' 2 '+(k*.85)+' 10',null,'#e0924d33',.9);
   g.restore()}
 }else if(bare){
  g.beginPath();g.roundRect(-16,-17,32,30,[15,15,10,10]);
  paint(grad(-14,-4,12,10,dark,skin,light));
  oval(-6,-12,4,1.6,'#ffffff50');
 }else path('M-16 5 Q-21 -10 -10 -17 Q-5 -21 3 -19 Q16 -19 17 -6 Q19 2 15 10 L14 7 Q8 13 0 12 Q-8 13 -15 8 L-17 10Z',hair);
 for(let side of [-1,1]){
  const x=side*15*c+s*1.7;
  if(side*s>.18||c<-.55)continue;
  oval(x,3,2.9,3.8,skin,ink,1.3);oval(x,3,1.4,1.9,'#c38365')
 }
 /* Sidolockar under hjalmen, projicerade fran var sin sida (longitude
    +-1.5) som flatorna: nara locken foljer kinden runt, bortre locken
    ritas fore ansiktet och tacks av huvudet nar den vrider sig bakom,
    i profil syns bara nara locken vid orat/kaken. Forut satt bada
    symmetriskt fast vid +-14.6 oavsett vinkel (Robin frames 1-10).
    Hjalmen (ritad efter face()) tacker topparna. */
 const helmLock=layer=>{
  if(!helmLong||c<=-.45)return;
  for(const sd of[-1,1]){
   const ang=a+sd*1.5,z=cos(ang);
   if(layer<0!==z<0)continue;
   const x=15.2*sin(ang),w=2.5+1.5*Math.abs(sin(ang));
   const tip=x+(x<0?-1:1)*1.1-s*1.6;
   g.save();g.globalAlpha*=ease((z+.38)/.5)*ease((c+.45)/.6);
   g.beginPath();g.moveTo(x-w,-9);
   g.quadraticCurveTo(x-w-1,4,tip-w*.55,17);g.lineTo(tip,13.8);g.lineTo(tip+w*.6,18.6);
   g.quadraticCurveTo(x+w+.8,5,x+w,-9);g.quadraticCurveTo(x,-12.8,x-w,-9);g.closePath();
   paint(hair,ink,1.45);
   g.beginPath();g.moveTo(x-w*.25,-6);g.quadraticCurveTo(x-w*.4,5,tip-w*.15,14);
   paint(null,'#2f181655',.95);
   g.restore();
  }
 };
 helmLock(-1);
 // Ansiktsytan blir smalare när kinden vrids bort.
 const f=ease((c+.54)/1.36),left=-16+32*(1-f)*Math.max(0,s),right=16+32*(1-f)*Math.min(0,s);
 if((bare&&!helmLong)||c>-.54){
  g.save();g.beginPath();g.roundRect(-16,bare?-17:-14,32,bare?30:27,[13,13,10,10]);g.clip();
  if(!bare||helmLong){g.beginPath();g.rect(left,-15,right-left,30);g.clip();
  g.fillStyle=grad(-14,-4,12,10,dark,skin,light);g.fillRect(-18,-16,36,32)}
  const nose=s*15.25;
  if(ap[3]===3)oval(s*8,6,12,6,'#efe6d3');
  if(ap[3]===1)for(const y of [-1,3])line(nose-8,y,nose+8,y,'#b3122a',1.8);
  if(ap[3]===2)line(nose,-12,nose,2,'#5ab0ff',2.2);
  if(ap[8]===1)line(14*sin(a+.35)-2,-5,14*sin(a+.35)+2,6,'#a8505a',1.3);
  for(let side of [-1,1]){
   const ang=a+side*.39,vis=ease(cos(ang)/.38);if(!vis)continue;
   const ex=sin(ang)*14.4;
   g.save();g.translate(ex,1);g.scale(vis*(.73+.27*cos(ang)),1);
   oval(0,4.2,3,1.35,'#eb816844');
   line(-2.2,-4.4,2.2,-4.4+side*.4,tones[2],1.25);
   const blink=closed?0:1-.96*Math.pow(Math.max(0,cos(t*1.55+1.6)),140);
   if(blink<.14)line(-2,0,2,0,ink,.95);
   oval(0,0,2.54,3.35*blink,'#25151c');
   if(blink>.5){oval(.3,1.6,1.45,.95,ap[4]?eye:'#54312a');if(ap[9])line(side*2,-1.7,side*3,-2.5,ink,.8);oval(-.64,-1.23,.94,.98,'#fff');oval(.95,.55,.39,.39,'#ffecdb')}
   g.restore();
  }
  g.save();g.globalAlpha*=ease((c+.15)/.45);g.translate(nose,0);g.scale(.6+.4*Math.max(c,0),1);
  oval(0,5.1,2.5,1.6,'#cf926c');
  if(attacking||lk.em==='skratta')oval(0,8,2.1,1.4,'#7f3830',ink,.65);
  else path('M-2.1 7.8 Q0 9 2.1 7.6',null,'#814a35',1.05);g.restore();g.restore();
  g.save();g.beginPath();g.roundRect(-16,bare?-17:-14,32,bare?30:27,[13,13,10,10]);g.clip();
  g.strokeStyle=ink;g.lineWidth=2.7;g.beginPath();if(!bare){g.roundRect(-16,-14,32,27,[13,13,10,10]);g.stroke()}g.restore()
 }
 helmLock(1);
 beard(s,c,t);
 if(bare){
  if(style===3){
   // Kam längs hjässan, med en smalare profil framifrån.
   g.save();g.scale(.34+.66*Math.abs(s),1);
   path('M-14 -10 L-18 -18 L-11 -16 L-12 -23 L-5 -19 L-2 -26 L3 -20 L9 -24 L10 -17 L16 -19 L14 -9 Q0 -15 -14 -10Z',hair);
   path('M-10 -14 L-9 -18 M-3 -15 L-2 -21 M6 -14 L8 -19',null,'#b17143',1.4);
   g.restore();
   if(c<0){g.save();g.globalAlpha*=ease(-c*2);g.translate(-s*12,0);
    path('M-5 -15 Q-4 -1 -2 8 L0 11 L3 7 L5 -15',hair,null);g.restore()}
  }
  g.restore();return
 }
 // Pannluggen följer huvudets rundning och övergår i korta nacklockar.
 g.beginPath();g.moveTo(-17.4,2);g.bezierCurveTo(-20,-14,-9,-20,0,-19.7);g.bezierCurveTo(13,-20,19,-9,17.4,2);
 for(let i=72;i>=-72;i-=SETG.lowfx?4:2){
  const u=i*pi/144,longitude=u-a,v=cos(longitude),x=17.36*sin(u);
  const front=ease((v-.055)/.53);
  let fringe=-5.3+2.55*Math.cos(longitude*13+.2)+.55*sin(longitude*7);
  if(style===5)fringe=-6.9+1.5*Math.min(1,Math.abs(longitude)/.75)+.5*Math.cos(longitude*11);
  const long=style===1?ease((.35-v)/.72):0;
  const fall=long*(15+2.6*cos(10*u)+1.2*sin(17*u));
  const sway=long*(sin(t*2)*.7+blend*2*sin(step-.6)-s*3);
  const back=(style===5?8.4-2.2*Math.abs(sin(u)):10.4-3.8*Math.abs(sin(u)))+.85*sin(12*longitude)+fall;
  g.lineTo(x+sway,back*(1-front)+fringe*front);
 }
 g.closePath();paint(hair,ink,1.55);g.save();g.clip();
 for(let i=-9;i<10;i++){
  const u=i*.46+a;if(cos(u)<0)continue;
  const x=17*sin(u);
  g.beginPath();g.moveTo(.4*x,-18);g.quadraticCurveTo(x-3,-11,x+1,style===1?26:11);paint(null,'#2f181655',.94);
  g.beginPath();g.moveTo(.37*x,-18);g.quadraticCurveTo(x-4,-11,x-.5,8);paint(null,'#e0924d24',.86);
 }
 path('M-14 -9 Q-7 -20 6 -17 Q-4 -17 -14 -9','#ffdb9c52',null);g.restore();
 if(style===5&&c>.12){const px=15.5*s;path('M'+px+' -18.5 Q'+(px*1.04)+' -12 '+(px*1.1)+' -7.5',null,'#2f1816aa',1.5)}
 const tuft=-7*c+3*s;if(style!==5){g.save();g.translate(tuft,-18);g.scale(c,1);
 path('M-1 1 Q-4 -1 -7 -4 Q-1 -4 4 0',tones[1],null);path('M-1 1 L-7 -4 Q-1 -4 4 0',null,ink,1.3);g.restore()}
 g.restore()
}
return {
 rearHair(t){
  if(style===1&&cos(a)<0&&!lk.dawnHelm&&(!lk.h||lk.h==='Hjälm')){g.save();g.translate(0,52);locks(a,t);g.restore()}
 },
 behind(t){
  /* Langt har och hastsvans bakom kroppen i framre halvan. Bakifran
     ritas bada i face() over mantel/ryggskold, som pannluggen redan
     lag — annars lag sidorna under skolden och mitten over den. */
  if(!lk.dawnHelm&&(!lk.h||lk.h==='Hjälm')&&cos(a)>=0)locks(a,t);
  if(style===5&&!lk.dawnHelm&&(!lk.h||lk.h==='Hjälm')){g.save();g.translate(0,-49);braids(a,t,-1);g.restore()}
 },
 face(t){
  oval(0,13,4.1,4.8,dark,ink,1);
  /* Langt bakifran (Robin 2026-12-13 15:31, frames 41-72): tva harlager
     med fel ordning — lockarkets ovre bagkontur skar tvarsover huvudets
     harfall som en separat peruk. Lockarket ritas nu FORE huvudet, sa
     huvudets langa fall (det undre lagret) ligger OVER lockarket och
     tacker dess ovre kant; bara lockarnas nedre del sticker fram under
     fallet, over mantel/ryggskold (face() kallas efter ryggutrustningen).
     Hastsvansen behaller gamla ordningen: svansen + guldknappen ska ligga
     over huvudharet bakifran, annars forsvinner fastet bakom huvudet. */
  const rearLocks=cos(a)<0&&!lk.dawnHelm&&(!lk.h||lk.h==='Hjälm');
  /* Langt har bakifran ritas i rearHair() fore armar/axelskydd/
     ryggutrustning (5-grafik) — har over mantel, under skold/vapen.
     Har i face() lag det over allt som en gardin (Robin frames 11-18). */
  head(a,t);
  if(hurt>0){g.save();g.globalAlpha*=.28;oval(0,-2,16,15,'#fff');g.restore()}
  if(rearLocks&&style===2){g.save();g.translate(0,46);locks(a,t);g.restore()}
  if(style===5&&!lk.dawnHelm&&(!lk.h||lk.h==='Hjälm')){g.save();g.translate(0,3);braids(a,t,1);g.restore()}
 }
};
}
function torso(a,step,blend){
 const c=cos(a),s=sin(a);
 g.save();g.rotate(s*blend*.042+sin(step)*blend*.023);g.scale(.83+.17*Math.abs(c),1);
  path('M-10 -29 Q-9 -34 0 -33 Q9 -34 10 -29 L8.3 -10 Q0 -7 -8.3 -10 Z',grad(-10,0,10,0,'#47342a','#8e7764','#675245','#432f29'));
  path('M-8 -29 Q0 -22 8 -29 L7 -26 Q0 -20 -7 -26 Z','#37241e77',null);
  path('M-8 -18 Q0 -16 8 -18 L8 -14 Q0 -12 -8 -14 Z','#38261e',ink,1);
  const b=s*8;
  if(c>0){g.save();g.translate(b,-15.5);g.scale(c,1);path('M-3 -2H3V2H-3Z','#e7b45b',ink,1);g.restore()}
  else line(0,-25,0,-18,'#37261f70',.9);
  for(let j=-1;j<=1;j++)line(5*j,-12,5*j,-10,'#3f2a22',1);
  g.restore()

}
function dawnHelm(a){const s=sin(a),c=cos(a),gold=grad(-19,-24,19,10,'#fff2a1','#e8b83f','#9a6317');
g.save();g.translate(s*1.1,0);
const faces=[];const P=(x,y,z)=>[x*c+z*s,y+(z*c-x*s)*.08,z*c-x*s];
function poly(v,fill,w=1.2){const p=v.map(v=>P(...v));faces.push({d:p.reduce((n,v)=>n+v[2],0)/p.length,draw:()=>{g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();paint(fill,ink,w)}})}
for(let side of [-1,1]){for(let n=0;n<3;n++){const h=n*4;poly([[side*15,-11,0],[side*(27+n*2),-31+h,-3],[side*(24+n*2),-17+h,-2],[side*16,-7,0]],gold)}}
faces.filter(f=>f.d<0).sort((a,b)=>a.d-b.d).forEach(f=>f.draw());
g.beginPath();g.moveTo(-18,-3);g.bezierCurveTo(-19,-22,-9,-26,0,-29);g.bezierCurveTo(9,-26,19,-22,18,-3);g.quadraticCurveTo(0,-10,-18,-3);g.closePath();paint(gold,ink,1.7);
if(c<.95){const back=Math.max(0,Math.min(1,(1-c)/1.2)),edge=-18+36*back;g.save();if(s<0)g.scale(-1,1);g.beginPath();g.moveTo(-18,-7);g.quadraticCurveTo(-8,-11,edge,-7);g.lineTo(edge,12);g.quadraticCurveTo((edge-18)/2,17,-16,11);g.closePath();paint(gold,ink,1.4);g.restore()}
faces.length=0;
for(let side of [-1,1]){if(-side*s+c*.3<-.15)continue;poly([[side*15,-7,7],[side*12,-7,13],[side*12,10,13],[side*15,15,9],[side*17,8,5]],gold)}
if(c>0){for(let n=0;n<12;n++){const b=-1.05+n*2.1/12,e=b+2.1/12;poly([[17*sin(b),-10,15*cos(b)],[17*sin(e),-10,15*cos(e)],[17*sin(e),-4,15*cos(e)],[17*sin(b),-4,15*cos(b)]],gold,.35)}poly([[-1.8,-5,16],[1.8,-5,16],[1,7,17],[-1,7,17]],gold);poly([[0,-15,16],[3,-9,16],[0,-5,16],[-3,-9,16]],'#d42c36',1)}
faces.sort((a,b)=>a.d-b.d).forEach(f=>f.draw());
for(let side of [-1,1]){if(-side*s<-.05)continue;for(let n=0;n<3;n++){const h=n*4;poly([[side*15,-11,0],[side*(27+n*2),-31+h,-3],[side*(24+n*2),-17+h,-2],[side*16,-7,0]],gold);faces[faces.length-1].draw()}}
for(let n=-2;n<=2;n++)line(n*2,-30,n*3,-35+Math.abs(n)*2,'#ffe19a',.9);
g.restore()}

return {model,torso,dawnHelm};
})();
