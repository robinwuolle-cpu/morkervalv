/* Kör: node --test tests/*.test.js */
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),path=require('path');
const G=require('../startby/glb.js'),K=require('../startby/regler.js');
const load=f=>{const b=fs.readFileSync(path.join(__dirname,'..','startby',f));return G.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))};
const town=load('karta.glb'),grid=K.blockMap(town,G.pose(town,null,0)),R=.45;
/* kan man gå från startpunkten dit? */
function reachable(from){const S=.25,seen=new Set(),q=[[Math.round(from[0]/S),Math.round(from[1]/S)]];seen.add(q[0]+'');
 for(let h=0;h<q.length;h++)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=[q[h][0]+a,q[h][1]+b];if(!seen.has(n+'')&&!K.blocked(grid,n[0]*S,n[1]*S,R)){seen.add(n+'');q.push(n)}}
 return(x,z)=>q.some(c=>Math.hypot(c[0]*S-x,c[1]*S-z)<.6)}
test('startpunkten är fri och viktiga platser går att nå',()=>{assert.ok(!K.blocked(grid,1.2,4.9,R));const to=reachable([1.2,4.9]);
 for(const [namn,x,z] of [['kapelltrappan',0,-7],['träningsplanen',-7.5,9],['södra porten',0,17],['utanför porten',0,20]])assert.ok(to(x,z),namn)});
test('brunnen, muren och kapellet spärrar',()=>{for(const [x,z] of [[0,1],[10,-18],[-18,5],[0,-13+3]])assert.ok(K.blocked(grid,x,z,R),x+','+z)});
test('man kan inte gå igenom muren',()=>{const p=K.move(grid,[10,16],0,5,R);assert.ok(p[1]<18,'stannade vid '+p[1])});
test('slag träffar bara framåt och inom räckhåll',()=>{assert.ok(K.hits([0,0],0,[0,1.5],2));assert.ok(!K.hits([0,0],Math.PI,[0,1.5],2));assert.ok(!K.hits([0,0],0,[0,3],2))});
test('paladinen har delarna som animeras',()=>{const n=load('paladin.glb').nodes.map(x=>x.name);for(const d of ['Paladin','Ben_V','Ben_H','Arm_V','Arm_H','Grip','GripV','Hatt','Bal','Huvud'])assert.ok(n.includes(d),d)});
test('stationer.json: alla stånd, portar och dörrar går att nå',()=>{const S=JSON.parse(fs.readFileSync(path.join(__dirname,'..','startby','stationer.json'),'utf8')),to=reachable([1.2,4.9]);
 assert.ok(S.st.length>=23);for(const s of [...S.st,...S.portals,...S.doors]){let ok=false;for(let a=0;a<360&&!ok;a+=15)for(const r of [1.2,1.8,2.4])if(to(s.x+Math.cos(a*Math.PI/180)*r,s.z+Math.sin(a*Math.PI/180)*r))ok=true;assert.ok(ok,s.k||s.to||s.n)}});
