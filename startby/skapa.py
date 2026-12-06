"""Bygger startby/karta.glb och startby/paladin.glb. All geometri och alla texturer skapas här.
Kör i mappen startby: python3 skapa.py (kräver numpy och Pillow)."""
import json,struct,io,math,random,numpy as np
from PIL import Image,ImageDraw,ImageFilter
random.seed(7);np.random.seed(7)

def noise(n,cells):
    a=Image.fromarray((np.random.rand(cells,cells)*255).astype('uint8'))
    b=Image.new('L',(cells*3,cells*3))
    for i in range(3):
        for j in range(3): b.paste(a,(i*cells,j*cells))
    return np.asarray(b.resize((n*3,n*3),Image.BICUBIC).crop((n,n,2*n,2*n)),float)/255-.5
def paint(img,amt=34):
    a=np.asarray(img.convert('RGB'),float); n=a.shape[0]
    a+=(noise(n,6)*amt+noise(n,24)*amt*.6+noise(n,80)*amt*.35)[...,None]
    return Image.fromarray(a.clip(0,255).astype('uint8'))
def jit(c,k=18):
    d=random.randint(-k,k); return tuple(max(0,min(255,v+d)) for v in c)
def tiles(c):
    im=Image.new('RGB',(256,256),tuple(v//2 for v in c));d=ImageDraw.Draw(im);h=32;w=32
    for r in range(9,-2,-1):
        for k in range(-1,9):
            x=k*w+(w//2 if r%2 else 0);y=r*h;col=jit(c,22)
            d.rounded_rectangle([x+1,y-8,x+w-2,y+h],radius=14,fill=col,outline=tuple(v//2 for v in col),width=2)
            d.line([x+8,y+h-5,x+w-9,y+h-5],fill=tuple(min(255,int(v*1.35)) for v in col),width=3)
    return paint(im,26)
def stones():
    im=Image.new('RGB',(256,256),(48,44,42));d=ImageDraw.Draw(im)
    for r in range(6):
        x=-random.randint(0,30)
        while x<256:
            w=random.randint(36,66);col=jit((122,114,104),20)
            for off in (0,256): d.rounded_rectangle([x+off+2,r*43+2,x+off+w-2,r*43+40],radius=10,fill=col,outline=jit((84,78,72),6),width=3)
            x+=w
    return paint(im,30)
def planks(c):
    im=Image.new('RGB',(256,256),c);d=ImageDraw.Draw(im)
    for i in range(8):
        d.rectangle([i*32,0,i*32+31,255],fill=jit(c,16));d.line([i*32,0,i*32,255],fill=tuple(v//2 for v in c),width=3)
        for _ in range(7):
            x=i*32+random.randint(5,27);y=random.randint(0,230);d.line([x,y,x+random.randint(-2,2),y+random.randint(20,70)],fill=tuple(int(v*.72) for v in c),width=2)
    return paint(im,22)
def plaster(): return paint(Image.new('RGB',(256,256),(232,208,160)),30)
def window():
    im=Image.new('RGB',(128,128),(60,112,150));d=ImageDraw.Draw(im)
    for y in range(128): d.line([0,y,127,y],fill=(70+y//3,125+y//3,165+y//4))
    for k in range(-128,256,28):
        d.line([k,0,k+128,128],fill=(70,48,30),width=4);d.line([k,128,k+128,0],fill=(70,48,30),width=4)
    return paint(im,18)
def leaves(): 
    im=Image.new('RGB',(256,256),(50,84,48));d=ImageDraw.Draw(im)
    for _ in range(700):
        x,y=random.randrange(256),random.randrange(256);col=jit((58,100,54),24)
        d.polygon([(x,y),(x-7,y+4),(x,y+20),(x+7,y+4)],fill=col)
    return paint(im,20)

# ---------- scen ----------
W=44.0
PATHS=[[(0,22),(0,12),(0,1),(0,-8)],[(-17,2),(-8,1),(0,1),(8,1),(15,5)],[(0,-5),(7,-7),(11,-11)],[(0,-5),(-8,-9),(-11,-12)],[(0,9),(-7,9)],[(-8,1),(-13,8)],[(0,8),(4,12)]]
SHADOWS=[]
class Mesh:
    def __init__(s): s.g={}
    def tri(s,mat,pts,uvs,shade=None):
        a,b,c=[np.array(p,float) for p in pts];n=np.cross(b-a,c-a);l=np.linalg.norm(n)
        if l<1e-9: return
        g=s.g.setdefault(mat,[[],[],[],[]])
        for i,p in enumerate((a,b,c)):
            g[0]+=list(p);g[1]+=list(n/l);g[2]+=list(uvs[i])
            k=shade if shade is not None else min(1.0,.84+.16*max(0,p[1])/1.6)
            if i==0: s.j=random.uniform(.93,1.06) if mat not in ('ljus','blaljus') else 1
            k*=s.j
            g[3]+=[k,k,k]
    def poly(s,mat,pts,scale=.5,uvs=None,shade=None):
        P=[np.array(p,float) for p in pts]
        if uvs is None:
            n=np.cross(P[1]-P[0],P[2]-P[0]);n/=np.linalg.norm(n)
            u=np.cross([0,1,0],n) if abs(n[1])<.99 else np.array([1.,0,0]);u/=np.linalg.norm(u);v=np.cross(n,u)
            uvs=[(np.dot(p,u)*scale,-np.dot(p,v)*scale) for p in P]
        for i in range(1,len(P)-1): s.tri(mat,[P[0],P[i],P[i+1]],[uvs[0],uvs[i],uvs[i+1]],shade)
    def box(s,mat,c,size,scale=.5,rot=0,shade=None):
        x,y,z=c;a,b,d=[v/2 for v in size];ca,sa=math.cos(rot),math.sin(rot)
        P=lambda i,j,k:(x+i*a*ca+k*d*sa,y+j*b,z-i*a*sa+k*d*ca)
        for f in ([(-1,-1,1),(1,-1,1),(1,1,1),(-1,1,1)],[(1,-1,-1),(-1,-1,-1),(-1,1,-1),(1,1,-1)],[(1,-1,1),(1,-1,-1),(1,1,-1),(1,1,1)],[(-1,-1,-1),(-1,-1,1),(-1,1,1),(-1,1,-1)],[(-1,1,1),(1,1,1),(1,1,-1),(-1,1,-1)],[(-1,-1,-1),(1,-1,-1),(1,-1,1),(-1,-1,1)]):
            s.poly(mat,[P(*q) for q in f],scale,shade=shade)
    def cyl(s,mat,a,b,r0,r1,n=10,cap=None,scale=.8):
        a=np.array(a,float);b=np.array(b,float);ax=(b-a)/np.linalg.norm(b-a)
        u=np.cross(ax,[0,0,1] if abs(ax[2])<.9 else [1,0,0]);u/=np.linalg.norm(u);v=np.cross(ax,u)
        ring=lambda c,r,i:c+r*(u*math.cos(i/n*2*math.pi)+v*math.sin(i/n*2*math.pi))
        for i in range(n):
            q=[ring(a,r0,i),ring(a,r0,i+1),ring(b,r1,i+1),ring(b,r1,i)];U=[(i/n*3,1),((i+1)/n*3,1),((i+1)/n*3,0),(i/n*3,0)]
            if r1<1e-6: s.poly(mat,q[:3],uvs=U[:3])
            else: s.poly(mat,q,uvs=U)
        if r1>1e-6: s.poly(cap or mat,[ring(b,r1,i) for i in range(n)],scale)
        s.poly(cap or mat,[ring(a,r0,i) for i in range(n)][::-1],scale)

def house(w,d,h,roof,wall='puts',rise=1.9,chimney=True,sign=False):
    m=Mesh();h+=.45;rise*=.92;base=.55;top=base+h;x,z=w/2,d/2;o=.36
    m.box('sten',(0,base/2,0),(w+.3,base,d+.3),.6)
    m.box(wall,(0,base+h/2,0),(w,h,d),.45)
    for i in (-x,x):
        for k in (-z,z): m.box('timmer',(i,base+h/2,k),(.24,h,.24),.8)
    for k in (-z,z): m.box('timmer',(0,top-.08,k),(w+.2,.2,.14),.8);m.box('timmer',(0,base+.08,k),(w+.2,.16,.14),.8)
    ry=top+rise
    for sx in (-x,x):
        pts=[(sx,top,z),(sx,top,-z),(sx,ry,0)]
        m.poly(wall,pts if sx>0 else pts[::-1],.45,shade=.92)
        m.box('timmer',(sx,top+rise*.45,0),(.12,rise*.9,.16),.8)
    ey=top-o*rise/z
    for k in (1,-1):
        e1,e2,r1,r2=(-x-o,ey,k*(z+o)),(x+o,ey,k*(z+o)),(x+o,ry+.06,0),(-x-o,ry+.06,0)
        q=[e1,e2,r1,r2];U=[(0,2),((w+2*o)/2,2),((w+2*o)/2,0),(0,0)]
        if k<0: q=[e2,e1,r2,r1]
        m.poly(roof,q,uvs=U,shade=1)
        low=[(p[0],p[1]-.16,p[2]) for p in q]; m.poly('timmer',low[::-1],.8,shade=.6)
        for i,j in ((0,1),(1,2),(3,0)): m.poly('timmer',[low[i],low[j],q[j],q[i]],.8,shade=.95)
    m.box('timmer',(0,ry+.1,0),(w+2*o+.15,.2,.24),.8)
    if chimney:
        m.box('sten',(x*.5,top+rise*.8,-z*.45),(.55,rise*1.1,.55),.9);m.box('timmer',(x*.5,top+rise*1.38,-z*.45),(.72,.16,.72),.8)
    # dörr med båge, trappa
    dz=z+.07;dx=-w*.18
    arch=lambda r,hh:[(dx-r,base,dz),(dx+r,base,dz)]+[(dx+r*math.cos(t),base+hh+r*math.sin(t),dz) for t in np.linspace(0,math.pi,7)]
    m.poly('timmer',arch(.62,1.0),1,shade=.75);dz+=.03;m.poly('plank',arch(.46,.98),1,shade=1)
    m.box('timmer',(dx+.25,base+.7,dz+.03),(.09,.09,.06))
    for i in range(3): m.box('sten',(dx,(base-i*.18)/2,z+.3+i*.28),(1.4,base-i*.18,.3),.9)
    def win(cx,cy,cz,face):
        if face=='z':
            m.box('timmer',(cx,cy,cz),(.9,.9,.1));m.poly('ruta',[(cx-.34,cy-.34,cz+.07),(cx+.34,cy-.34,cz+.07),(cx+.34,cy+.34,cz+.07),(cx-.34,cy+.34,cz+.07)],uvs=[(0,1),(1,1),(1,0),(0,0)],shade=1)
            m.box('timmer',(cx,cy-.5,cz+.08),(1.04,.12,.22))
        else:
            sg=1 if cx>0 else -1;m.box('timmer',(cx,cy,cz),(.1,.9,.9))
            q=[(cx+sg*.07,cy-.34,cz+sg*.34),(cx+sg*.07,cy-.34,cz-sg*.34),(cx+sg*.07,cy+.34,cz-sg*.34),(cx+sg*.07,cy+.34,cz+sg*.34)]
            m.poly('ruta',q,uvs=[(0,1),(1,1),(1,0),(0,0)],shade=1)
    win(w*.24,base+1.15,z+.03,'z');win(0,base+1.15,-z-.03,'-')  if False else None
    win(x+.03,base+1.15,0,'x');win(-x-.03,base+1.15,0,'x');win(x+.03,top+rise*.34,0,'x')
    if h>2.6: win(-w*.2,base+2.45,z+.03,'z');win(w*.24,base+2.45,z+.03,'z')
    if sign:
        m.box('timmer',(x+.55,base+2.05,z-.1),(1.1,.1,.1));m.box('plank',(x+.7,base+1.6,z-.1),(.7,.6,.1))
    return m
def tree(s):
    m=Mesh();green=random.choice(('barr','barr','barr2','barr3'));turn=random.random()
    m.cyl('bark',(0,0,0),(0,.8*s,0),.17*s,.13*s,5)
    if random.random()<.14:
        blob(m,'barr3',(0,1.55*s,0),.95*s);return m
    for y,r,h in ((.6,1.02,1.45),(1.35,.8,1.3),(2.05,.57,1.25)): m.cyl(green,(0,y*s,0),(0,(y+h)*s,0),r*s,0,6)
    return m
def blob(m,mat,c,r,sq=1.0):
    """kantig klump: en oktaeder delad en gång, med lite slump"""
    base=[np.array(v,float) for v in ((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1))]
    cache={}
    def P(v):
        v=v/np.linalg.norm(v);k=tuple(np.round(v,3))
        if k not in cache: cache[k]=np.array(c,float)+v*r*random.uniform(.84,1.14)*np.array([1,sq,1])
        return cache[k]
    for x in (0,1):
        for y in (2,3):
            for z in (4,5):
                A,B,C=base[x],base[y],base[z]
                if np.dot(np.cross(B-A,C-A),A+B+C)<0: B,C=C,B
                ab,bc,ca=A+B,B+C,C+A
                for t in ((A,ab,ca),(ab,B,bc),(ca,bc,C),(ab,bc,ca)): m.tri(mat,[P(v) for v in t],[(0,0)]*3,shade=1)
def barrel(m,x,z,lie=False,y=0):
    if lie:
        for a,b,r0,r1 in ((-.45,0,.27,.34),(0,.45,.34,.27)): m.cyl('plank',(x,y+.34,z+a),(x,y+.34,z+b),r0,r1,10)
    else:
        for a,b,r0,r1 in ((0,.4,.28,.35),(.4,.8,.35,.28)): m.cyl('plank',(x,y+a,z),(x,y+b,z),r0,r1,10)
        m.cyl('jarn',(x,y+.37,z),(x,y+.44,z),.365,.365,10)
def props():
    m=Mesh()
    for x,z in ((0,0),(.65,.1),(.3,.65)): barrel(m,x,z)
    return m
def crates():
    m=Mesh()
    for x,y,z,r in ((0,.35,0,.1),(.85,.35,.15,-.15),(.4,1.05,.05,.25)):
        m.box('plank',(x,y,z),(.7,.7,.7),1.2,r)
        for k in (-.3,.3): m.box('timmer',(x,y+k,z),(.74,.1,.74),1,r)
    for i,col in enumerate(('frukt','gront')):
        cx=-.2+i*1.15;m.box('plank',(cx,.2,1.2),(.95,.35,.75),1)
        for a in range(4):
            for b in range(3): m.box(col,(cx-.31+a*.21,.42,.97+b*.22),(.17,.17,.17),1,random.random())
    return m
def well():
    m=Mesh()
    for i in range(10):
        t=i/10*2*math.pi;m.box('sten',(math.cos(t)*.72,.35,math.sin(t)*.72),(.3,.7,.5),1,-t)
    m.cyl('vatten',(0,.0,0),(0,.3,0),.65,.65,10)
    for k in (-.75,.75): m.box('timmer',(k,1.15,0),(.14,1.7,.14))
    for k in (1,-1):
        q=[(-1.0,1.85,k*.75),(1.0,1.85,k*.75),(1.0,2.45,0),(-1.0,2.45,0)]
        if k<0: q=[q[1],q[0],q[3],q[2]]
        m.poly('tak_rod',q,uvs=[(0,1),(1,1),(1,0),(0,0)],shade=1);m.poly('timmer',q[::-1],shade=.6)
    return m
def lamp():
    m=Mesh();m.box('sten',(0,.12,0),(.45,.24,.45),1);m.box('timmer',(0,1.3,0),(.16,2.4,.16));m.box('timmer',(.38,2.42,0),(.9,.13,.13))
    m.box('ljus',(.72,2.1,0),(.26,.32,.26),shade=1);m.box('jarn',(.72,2.3,0),(.34,.1,.34))
    return m
def logs():
    m=Mesh()
    for row,n in enumerate((4,3,2)):
        for i in range(n): m.cyl('bark',(-1.2,.25+row*.43,(i-(n-1)/2)*.52),(1.2,.25+row*.43,(i-(n-1)/2)*.52),.26,.26,8,'andtra')
    return m
def rock(s):
    m=Mesh()
    for x,z,r,h in ((0,0,.8,1.0),(.6,.3,.5,.6),(-.5,.4,.4,.45)): m.cyl('sten',(x*s,-.05,z*s),(x*s+.1,h*s,z*s),r*s,r*s*.45,6)
    return m
def fence(n):
    m=Mesh()
    for i in range(n+1): m.box('timmer',(i*1.1,.45,0),(.17,.9,.17))
    for y in (.35,.68): m.box('plank',(n*.55,y,0),(n*1.1,.11,.08),1)
    return m
def stonewall(n):
    m=Mesh()
    for i in range(n):
        m.box('sten',(i*1.5,.45,0),(1.52,.9,.55),.6);m.box('sten',(i*1.5,.97,0),(1.4,.16,.7),.9)
    return m

objects=[]
def place(name,mesh,x,z,rot=0,shadow=0):
    objects.append((name,mesh,x,z,rot))
    if shadow: SHADOWS.append((x,z,shadow))
place('Vardshus',house(5.4,3.8,3.2,'tak_rod',rise=2.3,sign=True),-10,-4,.35,3.9)
place('Stuga_rod',house(3.6,3.0,2.1,'tak_rod'),7,11,-.3,2.8)
place('Smedja',house(4.4,3.2,2.3,'tak_orange'),9,-3.5,-.45,3.2)
place('Sagverk',house(5.0,3.4,2.4,'tak_skiffer',wall='plank',chimney=False),12,-14,-.2,3.5)
place('Torphus',house(3.2,2.8,1.9,'tak_rod',rise=1.7),-11,-14,.2,2.5)
place('Handelsbod',house(4.0,3.2,2.2,'tak_orange',sign=True),14,9,-.7,3.0)
place('Bondgard',house(4.2,3.0,2.0,'tak_skiffer'),-14,5,.6,3.0)

def sun(m,c,R,axis='z'):
    x,y,z=c
    m.cyl('guld',(x,y,z),(x,y,z+.09),R*.55,R*.55,12)
    for i in range(8):
        t=i/8*2*math.pi;u=np.array([math.cos(t),math.sin(t),0]);v=np.array([-math.sin(t),math.cos(t),0]);C=np.array([x,y,z+.06])
        m.poly('guld',[C+u*R*.62+v*R*.13,C+u*R,C+u*R*.62-v*R*.13][::-1],shade=1)
def gable(m,mat,w,d,y,rise,o=.35):
    x,z=w/2,d/2   # nock längs z, gavel mot +z
    for k in (1,-1):
        q=[(k*(x+o),y-.15,z+o),(k*(x+o),y-.15,-z-o),(0,y+rise,-z-o),(0,y+rise,z+o)]
        if k<0: q=[q[1],q[0],q[3],q[2]]
        m.poly(mat,q,uvs=[(0,2.5),(d/2,2.5),(d/2,0),(0,0)],shade=1);m.poly('timmer',[(a,b-.14,c) for a,b,c in q][::-1],shade=.6)
    for sz in (z,-z):
        p=[(-x,y,sz),(x,y,sz),(0,y+rise,sz)];m.poly('elfenben',p if sz>0 else p[::-1],.45,shade=.95)
    m.box('guld',(0,y+rise+.06,0),(.22,.18,d+2*o+.1))
def arch(m,mat,cx,y0,z,r,h):
    m.poly(mat,[(cx-r,y0,z),(cx+r,y0,z)]+[(cx+r*math.cos(t),y0+h+r*math.sin(t),z) for t in np.linspace(0,math.pi,9)],1,shade=1)
def chapel():
    m=Mesh();m.box('sten',(0,.4,0),(7.0,.8,7.4),.5)
    for i in range(4): m.box('sten',(0,(.8-i*.2)/2,3.85+i*.32),(3.4,.8-i*.2,.34),.7)
    m.box('elfenben',(0,2.7,0),(5.6,3.8,6.2),.4);gable(m,'tak_bla',5.6,6.2,4.6,2.9)
    for sx in (-2.95,2.95):
        for z in (-2.4,0,2.4): m.box('sten',(sx,2.2,z),(.55,2.9,.6),.8);m.box('guld',(sx,3.72,z),(.62,.14,.68))
        for z in (-1.2,1.2): m.box('guld',(sx*.96,2.8,z),(.1,1.7,.75));m.box('ljus',(sx*.975,2.8,z),(.12,1.45,.52),shade=1)
    arch(m,'sten',0,.8,3.15,1.15,1.55);arch(m,'guld',0,.8,3.17,.95,1.5);arch(m,'plank',0,.8,3.19,.8,1.46)
    sun(m,(0,5.45,3.14),.85)
    for k in (-1.95,1.95): arch(m,'guld',k,2.0,3.13,.46,1.2);arch(m,'ljus',k,2.08,3.15,.34,1.12)
    # klocktorn
    tx,tz=-3.4,-2.2
    m.box('elfenben',(tx,3.9,tz),(2.3,7.8,2.3),.45)
    for y in (4.9,7.75): m.box('sten',(tx,y,tz),(2.6,.35,2.6),.7)
    arch(m,'timmer',tx,5.6,tz+1.17,.45,.9);m.cyl('guld',(tx,5.9,tz+1.25),(tx,6.5,tz+1.25),.3,.12,8)
    m.cyl('tak_bla',(tx,7.9,tz),(tx,11.2,tz),1.95,0,8);m.cyl('guld',(tx,11.0,tz),(tx,12.0,tz),.09,.09,6);sun(m,(tx,12.15,tz),.45)
    return m
def banner(h=3.4):
    m=Mesh();m.box('sten',(0,.15,0),(.5,.3,.5),1);m.box('timmer',(0,h/2,0),(.13,h,.13));m.box('guld',(.45,h-.08,0),(1.05,.1,.1))
    p=[(.1,h-1.9,.02),(.5,h-1.6,.02),(.9,h-1.9,.02),(.9,h-.15,.02),(.1,h-.15,.02)]
    m.poly('duk',p,1,shade=1);m.poly('duk',[(x,y,-.02) for x,y,z in p][::-1],1,shade=.85);sun(m,(.5,h-.85,.02),.29);m.box('guld',(0,h+.1,0),(.24,.24,.24))
    return m
def fountain():
    m=Mesh()
    for i in range(14):
        t=i/14*2*math.pi;m.box('sten',(math.cos(t)*1.6,.28,math.sin(t)*1.6),(.4,.56,.75),1,-t)
    m.cyl('vatten',(0,0,0),(0,.36,0),1.5,1.5,14);m.cyl('sten',(0,0,0),(0,1.5,0),.5,.32,8);m.cyl('elfenben',(0,1.5,0),(0,1.72,0),.65,.65,10)
    m.cyl('guld',(0,1.7,0),(0,2.3,0),.09,.09,6);sun(m,(0,2.75,-.04),.62)
    return m
def dummy():
    m=Mesh();m.box('timmer',(0,.6,0),(.17,1.2,.17));m.cyl('halm',(0,.8,0),(0,1.55,0),.32,.28,8);m.cyl('halm',(0,1.55,0),(0,1.98,0),.22,.2,8);m.box('timmer',(0,1.38,0),(1.2,.13,.13));m.cyl('tak_rod',(0,1.15,.3),(0,1.15,.37),.2,.2,10)
    return m
def rack():
    m=Mesh()
    for x in (-.9,.9): m.box('timmer',(x,.55,0),(.14,1.1,.14))
    m.box('plank',(0,.95,0),(2.0,.12,.12))
    for x in (-.55,0,.55): m.box('timmer',(x,.75,.16),(.09,1.4,.09));m.box('jarn',(x,1.5,.16),(.42,.28,.3))
    return m
def wallrun(a,b):
    m=Mesh();a=np.array(a,float);b=np.array(b,float);L=np.linalg.norm(b-a);n=max(1,round(L/1.5));ang=-math.atan2(b[1]-a[1],b[0]-a[0])
    for i in range(n):
        x,z=a+(b-a)*(i+.5)/n;m.box('sten',(x,.85,z),(L/n+.03,1.7,.7),.55,ang);m.box('sten',(x,1.9,z),(L/n*.5,.42,.78),.9,ang)
    return m
def tower(h=3.4):
    m=Mesh();m.cyl('sten',(0,0,0),(0,h,0),1.15,1.0,10);m.cyl('sten',(0,h,0),(0,h+.4,0),1.3,1.3,10);m.cyl('tak_bla',(0,h+.4,0),(0,h+2.5,0),1.4,0,10);m.cyl('guld',(0,h+2.4,0),(0,h+3.0,0),.07,.07,6)
    return m
place('Gryningskapellet',chapel(),0,-13,0,4.8)
place('Solbrunnen',fountain(),0,1,0,2.0)
for i,(x,z) in enumerate(((-3.3,-7.2),(2.3,-7.2),(-5.4,5.2),(4.6,5.2))): place('Baner_%d'%(i+1),banner(),x,z,0,.4)
for i,(x,z) in enumerate(((-8.8,7.6),(-6.6,7.3),(-9.2,10.4))): place('Traningsdocka_%d'%(i+1),dummy(),x,z,.3*i,.5)
place('Vapenstall',rack(),-5.6,12.2,.2,1.0);place('Staket_traning',fence(5),-11,13.6,.0)
place('Lador',crates(),5.2,-3.6,.2,1.2);place('Tunnor',props(),-6.6,-2.2,.1,.9);place('Tunnor_smedja',props(),11.4,-1.4,.8,.9)
place('Timmerstock',logs(),15.5,-10.5,1.4,1.6);place('Brunn',well(),13,15,0,1.3)
for i,(x,z,rr) in enumerate(((-2.4,-2.8,3.1),(2.6,4.4,0),(8.8,6,3.1),(-12,-1.6,.5),(2.2,14,3.1))): place('Lykta_%d'%(i+1),lamp(),x,z,rr,.4)
for i,(a,b) in enumerate((((-18,-18),(18,-18)),((-18,-18),(-18,18)),((18,-18),(18,18)),((-18,18),(-3.2,18)),((3.2,18),(18,18)))): place('Mur_%d'%(i+1),wallrun(a,b),0,0)
for i,(x,z) in enumerate(((-18,-18),(18,-18),(-18,18),(18,18))): place('Torn_%d'%(i+1),tower(),x,z,0,1.6)
for n_,x in (('Porttorn_V',-3.2),('Porttorn_O',3.2)): place(n_,tower(3.8),x,18,0,1.6)
for n_,x in (('Portbaner_V',-5.4),('Portbaner_O',4.4)): place(n_,banner(),x,16.6,0,.4)
def seg(p,a,b):
    p,a,b=map(np.array,(p,a,b));t=np.clip(np.dot(p-a,b-a)/np.dot(b-a,b-a),0,1);return np.linalg.norm(p-a-t*(b-a))
def pdist(p): return min(seg(p,P[i],P[i+1]) for P in PATHS for i in range(len(P)-1))
n=0;tries=0
trees=[]
while n<125 and tries<20000:
    tries+=1;x,z=random.uniform(-21.5,21.5),random.uniform(-21.5,21.5)
    edge=abs(z)>19.4 or abs(x)>19.4
    if not edge and random.random()>.008: continue
    if pdist((x,z))<2.4 or math.hypot(x,z-1)<7 or (-12<x<-3 and 5<z<15) or (not edge and (abs(x)>16.5 or abs(z)>16.5)) or any(math.hypot(x-a,z-b)<r+1.3 for a,b,r in SHADOWS) or any(math.hypot(x-a,z-b)<1.5 for a,b in trees): continue
    trees.append((x,z));n+=1
groves=Mesh()
for x,z in trees:
    s=random.uniform(.85,1.35);t=tree(s)
    for mat,g in t.g.items():
        h=groves.g.setdefault(mat,[[],[],[],[]]);P=np.array(g[0]).reshape(-1,3)+[x,0,z]
        h[0]+=list(P.ravel());h[1]+=g[1];h[2]+=g[2];h[3]+=g[3]
    SHADOWS.append((x,z,1.0*s))
objects.append(('Skog',groves,0,0,0))

def paladin():
    """Gryningsväktaren: elfenben #e8e2d0, guld #e0b440, blå sten #5ab0ff. Varje del har egen ledpunkt."""
    P=[]
    def part(name,pivot,build):
        m=Mesh();build(m)
        for g in m.g.values():
            g[0]=list((np.array(g[0]).reshape(-1,3)-pivot).ravel());g[3]=[1.0]*len(g[3])
        P.append((name,m,pivot))
    for n_,k in (('Ben_V',-1),('Ben_H',1)):
        def leg(m,k=k):
            m.box('elfenben',(k*.17,.34,0),(.24,.5,.27),2);m.box('guld',(k*.17,.46,.09),(.27,.13,.16));m.box('jarn',(k*.18,.09,.06),(.31,.18,.42),2)
        part(n_,(k*.17,.6,0),leg)
    def torso(m):
        m.cyl('elfenben',(0,.62,0),(0,1.28,0),.3,.45,8);m.cyl('guld',(0,.6,0),(0,.72,0),.34,.35,8)
        m.poly('duk',[(-.2,.3,.34),(.2,.3,.34),(.24,.66,.36),(-.24,.66,.36)],shade=1);m.box('guld',(0,.31,.35),(.42,.06,.03))
        sun(m,(0,1.0,.39),.2);m.box('blaljus',(0,1.0,.49),(.07,.07,.04))
    part('Bal',(0,.65,0),torso)
    def head(m):
        m.box('hud',(0,1.43,.02),(.26,.24,.26));m.cyl('elfenben',(0,1.43,-.02),(0,1.72,-.02),.23,.17,8);m.cyl('elfenben',(0,1.72,-.02),(0,1.8,-.02),.17,0,8)
        m.box('guld',(0,1.56,.17),(.36,.07,.08));m.box('guld',(0,1.43,.19),(.05,.22,.05));m.box('guld',(0,1.76,-.04),(.06,.16,.34))
        for x in (-.07,.07): m.box('blaljus',(x,1.47,.16),(.05,.035,.02))
    part('Huvud',(0,1.3,0),head)
    for n_,k in (('Axel_V',-1),('Axel_H',1)):
        def sh(m,k=k):
            m.cyl('elfenben',(k*.46,1.18,0),(k*.54,1.44,0),.3,.15,8);m.cyl('guld',(k*.45,1.15,0),(k*.46,1.21,0),.33,.33,8);m.box('blaljus',(k*.55,1.45,0),(.09,.09,.09))
        part(n_,(k*.42,1.25,0),sh)
    def armL(m):
        m.box('elfenben',(-.54,.96,0),(.19,.44,.21),2);m.box('guld',(-.55,.74,0),(.23,.2,.25))
    part('Arm_V',(-.5,1.18,0),armL)
    def armR(m):
        m.box('elfenben',(.54,.96,0),(.19,.44,.21),2);m.box('guld',(.55,.74,0),(.23,.2,.25));m.box('guld',(.66,.8,.15),(.22,.17,.24))
    part('Arm_H',(.5,1.18,0),armR)
    def hammer(m):
        m.cyl('timmer',(.74,.3,.24),(.74,1.02,.24),.045,.045,8);m.box('elfenben',(.74,.19,.24),(.46,.34,.34),2)
        for x in (.53,.95): m.box('guld',(x,.19,.24),(.08,.39,.39))
        m.box('blaljus',(.74,.19,.425),(.11,.11,.03));m.box('guld',(.74,1.07,.24),(.13,.13,.13))
    part('Hammare',(.7,.8,.2),hammer)
    def shield(m):
        o=[(-.99,1.14,.24),(-.99,.76,.24),(-.7,.4,.24),(-.41,.76,.24),(-.41,1.14,.24)]
        m.poly('guld',o,shade=1);m.poly('guld',[(x,y,.17) for x,y,z in o][::-1],shade=.8)
        for i in range(5):
            a,b=o[i],o[(i+1)%5];m.poly('guld',[(a[0],a[1],.17),(b[0],b[1],.17),b,a],shade=.9)
        m.poly('mantel',[(-.7+(x+.7)*.8,.82+(y-.82)*.8,.246) for x,y,z in o],shade=1);sun(m,(-.7,.86,.25),.19)
    part('Skold',(-.58,.8,.15),shield)
    def cape(m):
        q=[(-.5,.18,-.46),(.5,.18,-.46),(.34,1.27,-.31),(-.34,1.27,-.31)]
        m.poly('mantel',q,shade=1);m.poly('mantel',q[::-1],shade=.9);m.box('guld',(0,.2,-.465),(1.02,.07,.03))
    part('Mantel',(0,1.27,-.31),cape)
    return P

# ---------- mark och landskap ----------
def axis():
    out=[-75.0]
    while out[-1]<75:
        v=out[-1];out.append(v+(.9 if -24<v<24 else 2.7))
    return out
XS=axis();ZS=axis()
def river(z): return -31+5*math.sin(z/11.0)
def height(x,z):
    d=max(abs(x),abs(z))
    if d<=23: return 0.0
    ramp=min(1.0,(d-23)/16)
    h=ramp*(3.4+3.0*math.sin(x/9.0+1.3)*math.cos(z/11.0)+1.8*math.sin((x+z)/6.5)+.045*max(0,d-34)*max(0,-z/40+.7)*3)
    h=max(h,0.0)
    w=abs(x-river(z));lake=math.hypot((x-30)/1.5,z+34)
    if w<3.2 or lake<7: return -.55
    if w<8: h*=(w-3.2)/4.8
    if lake<12: h*=(lake-7)/5
    return h
V={}
for i,x in enumerate(XS):
    for j,z in enumerate(ZS):
        sp=.9 if max(abs(x),abs(z))<23 else 2.7
        px_,pz_=x+random.uniform(-.28,.28)*sp,z+random.uniform(-.28,.28)*sp
        h=height(px_,pz_)
        if h>0: h+=random.uniform(-.25,.35)*min(1,h)
        V[i,j]=(px_,h,pz_)
ground=Mesh()
for i in range(len(XS)-1):
    for j in range(len(ZS)-1):
        q=[V[i,j],V[i,j+1],V[i+1,j+1],V[i+1,j]]
        for t in (((0,1,2),(0,2,3)) if random.random()<.5 else ((0,1,3),(1,2,3))):
            p=[q[k] for k in t];c=np.mean(p,axis=0);x,y,z=c;d=max(abs(x),abs(z))
            if min(v[1] for v in p)<-.5 and y<-.3: mat='vatten'
            elif y<-.02: mat='sand'
            elif math.hypot(x,z-1)<6.2 or math.hypot(x,z+8)<3.6: mat='torg' if random.random()<.55 else 'torg2'
            elif d<23 and pdist((x,z))<1.05+random.uniform(-.25,.25): mat='stig'
            elif y>9: mat='berg'
            elif y>3.8: mat='kulle'
            else: mat=random.choice(('gras','gras','gras2'))
            ground.tri(mat,p,[(0,0)]*3,shade=1)
objects.insert(0,('Mark',ground,0,0,0))
def spot(lo,hi):
    while True:
        x,z=random.uniform(-hi,hi),random.uniform(-hi,hi);y=height(x,z)
        if max(abs(x),abs(z))>lo and y>=0 and abs(x-river(z))>5: return x,y,z
def stamp(dst,m,x,y,z):
    for mat,g in m.g.items():
        h=dst.g.setdefault(mat,[[],[],[],[]]);h[0]+=list((np.array(g[0]).reshape(-1,3)+[x,y,z]).ravel())
        for k in (1,2,3): h[k]+=g[k]
far=Mesh()
for _ in range(46):
    x,y,z=spot(23.5,58)
    for k in range(random.randint(3,8)):
        a,b=x+random.uniform(-3,3),z+random.uniform(-3,3)
        if max(abs(a),abs(b))>23 and height(a,b)>=0: stamp(far,tree(random.uniform(.75,1.25)),a,height(a,b)-.2,b)
objects.append(('Fjarran_skog',far,0,0,0))
town2=Mesh()
for cx,cz in ((30,-14),(-44,-26),(8,-36),(40,22),(-42,18)):
    for k in range(13):
        a,b=cx+random.uniform(-5,5),cz+random.uniform(-4,4);y=height(a,b)
        if y<0: continue
        w,h_,d_=random.uniform(1,2.4),random.uniform(.9,2.6),random.uniform(1,2.2);rot=random.uniform(-.4,.4)
        town2.box('vitsten',(a,y+h_/2-.3,b),(w,h_,d_),1,rot);town2.box('vitsten',(a,y+h_-.2,b),(w*1.08,.2,d_*1.08),1,rot)
        if k%4==0: town2.cyl(random.choice(('tak_bla','tak_orange')),(a,y+h_-.1,b),(a,y+h_+1.2,b),w*.7,0,4)
objects.append(('Fjarran_byar',town2,0,0,0))
sky=Mesh()
for cx,cy,cz in ((-30,19,-52),(14,24,-60),(46,17,-34),(-54,21,-6),(56,22,18)):
    for k in range(5): blob(sky,'moln',(cx+k*2.4-5,cy+random.uniform(-.6,.9),cz+random.uniform(-1,1)),random.uniform(1.4,2.8)*(1 if 0<k<4 else .7),.62)
objects.append(('Moln',sky,0,0,0))

def write(path,statics,pals):
    BIN=bytearray();views=[];acc=[];meshes=[];nodes=[];roots=[];used=[]
    def view(b):
        while len(BIN)%4: BIN.append(0)
        views.append({'buffer':0,'byteOffset':len(BIN),'byteLength':len(b)});BIN.extend(b);return len(views)-1
    def add(a,t,mm=False):
        a=np.ascontiguousarray(a,'<f4');o={'bufferView':view(a.tobytes()),'componentType':5126,'count':len(a),'type':t}
        if mm: o['min']=np.atleast_1d(a.min(0)).tolist();o['max']=np.atleast_1d(a.max(0)).tolist()
        acc.append(o);return len(acc)-1
    def node(name,m,t,rot=0):
        prims=[]
        for mat,g in m.g.items():
            if mat not in used: used.append(mat)
            prims.append({'attributes':{'POSITION':add(np.reshape(g[0],(-1,3)),'VEC3',True),'NORMAL':add(np.reshape(g[1],(-1,3)),'VEC3'),
              'TEXCOORD_0':add(np.reshape(g[2],(-1,2)),'VEC2'),'COLOR_0':add(np.reshape(g[3],(-1,3)),'VEC3')},'material':used.index(mat)})
        meshes.append({'primitives':prims});nodes.append({'name':name,'mesh':len(meshes)-1,'translation':[float(v) for v in t],'rotation':[0,math.sin(rot/2),0,math.cos(rot/2)]});return len(nodes)-1
    for name,m,x,z,rot in statics: roots.append(node(name,m,(x,0,z),rot))
    anims=[]
    for pname,(x,y,z),rot,scale in pals:
        kids={n_:node(n_,m,p) for n_,m,p in paladin()}
        nodes.append({'name':pname,'children':list(kids.values()),'translation':[x,y,z],'rotation':[0,math.sin(rot/2),0,math.cos(rot/2)],'scale':[scale]*3});roots.append(len(nodes)-1)
        T=np.array([0,.75,1.5,2.25,3.0],'<f4');ti=add(T,'SCALAR',True);ch=[];sm=[]
        def track(n_,path,vals,t):
            sm.append({'input':ti,'output':add(vals,t)});ch.append({'sampler':len(sm)-1,'target':{'node':kids[n_],'path':path}})
        base={n_:np.array(p) for n_,m,p in paladin()}
        for n_,amp in (('Bal',.012),('Huvud',.03),('Axel_V',.035),('Axel_H',.035),('Arm_V',.025),('Arm_H',.025),('Hammare',.025),('Skold',.025)):
            track(n_,'translation',np.array([base[n_]+[0,amp*k,0] for k in (0,.6,1,.6,0)]),'VEC3')
        track('Mantel','rotation',np.array([[math.sin(a_/2),0,0,math.cos(a_/2)] for a_ in (0,.06,.11,.06,0)]),'VEC4')
        anims.append({'name':'Idle','samplers':sm,'channels':ch})
    images=[];materials=[]
    for i,k in enumerate(used):
        f=io.BytesIO();mats[k].save(f,'JPEG',quality=88);images.append({'bufferView':view(f.getvalue()),'mimeType':'image/jpeg'})
        m={'name':k,'pbrMetallicRoughness':{'baseColorTexture':{'index':i},'metallicFactor':0,'roughnessFactor':1}}
        if k=='moln': m['emissiveFactor']=[.12,.12,.14]
        if k=='ljus': m['emissiveFactor']=[.5,.35,.08]
        if k=='blaljus': m['emissiveFactor']=[.05,.3,.7]
        materials.append(m)
    while len(BIN)%4: BIN.append(0)
    doc={'asset':{'version':'2.0','generator':'morkervalv-startby'},'scene':0,'scenes':[{'nodes':roots}],'nodes':nodes,'meshes':meshes,'materials':materials,
      'textures':[{'source':i} for i in range(len(images))],'images':images,'accessors':acc,'bufferViews':views,'buffers':[{'byteLength':len(BIN)}]}
    if anims: doc['animations']=anims
    J=json.dumps(doc).encode();J+=b' '*((4-len(J)%4)%4)
    open(path,'wb').write(struct.pack('<III',0x46546C67,2,28+len(J)+len(BIN))+struct.pack('<II',len(J),0x4E4F534A)+J+struct.pack('<II',len(BIN),0x004E4942)+bytes(BIN))
PALETT={'puts':(244,232,206),'sten':(205,196,178),'plank':(196,136,82),'timmer':(136,92,62),'bark':(140,98,68),'andtra':(224,188,132),
 'tak_rod':(228,104,84),'tak_orange':(242,158,76),'tak_bla':(86,140,214),'tak_skiffer':(92,170,184),'ruta':(108,190,226),
 'barr':(112,170,90),'barr2':(142,190,92),'barr3':(176,208,100),'jarn':(128,132,148),'vatten':(76,184,226),'ljus':(255,220,120),'blaljus':(100,190,255),
 'frukt':(224,82,66),'gront':(180,200,80),'elfenben':(250,244,228),'guld':(240,190,66),'duk':(248,242,226),'halm':(232,200,112),'hud':(236,180,138),'mantel':(60,96,190),
 'gras':(188,214,112),'gras2':(180,208,110),'kulle':(222,226,132),'berg':(238,232,204),'sand':(240,224,164),'stig':(220,200,146),'torg':(204,197,180),'torg2':(192,185,170),
 'vitsten':(246,240,222),'moln':(246,246,240)}
mats={k:Image.new('RGB',(4,4),c) for k,c in PALETT.items()}
write('karta.glb',objects,[])
write('paladin.glb',[],[('Paladin',(0,0,0),0,1)])
