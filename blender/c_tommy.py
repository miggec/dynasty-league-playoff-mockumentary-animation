from more import *
c=Char('tommy',dict(age=.62,muscle=.5,weight=.7,height=.45,proportions=.45),{'eyes/*-eye-scale-incr':1.2,'eyes/*-eye-height2-incr':.3,'eyes/*-eye-bag-incr':.6,'head/head-oval':.3,'cheek/*-cheek-volume-incr':.4,'nose/nose-scale-horiz-incr':.35,'nose/nose-scale-depth-incr':.4,'nose/nose-hump-incr':.4,'chin/chin-width-incr':.3,'chin/chin-cleft-incr':.7,'mouth/mouth-scale-horiz-incr':.5,'mouth/mouth-laugh-lines-in':.5})
marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.13,dict(w=.024,h=.0062,th=.0024,z=.0235,arch=.006,tilt=.002))
pn=pants(c,.006,.014,-.005,c.ank+.005,flare=.01,sim=1);co=shirt(c,.026,-.06,.018,.014,1.93,arm=.012,inner=pn,gap=.010);c.band(co,lambda p:p.z>c.nz-.08 and abs(p.x)<.12,(0,-.25,1),.040,.016,4,1.75,gap=.028,w={'chest':.55,'neck':.45});cuffs(c,co,.030,.012,4);sk=skirt(c,co,.40,.06,.035);shoes(c,.03,.012,.0245);c.hands(sw=0)
HC='#3b2a20';HH='#6a4e3a';random.seed(6);h=Hair(c)
def line(a): f=abs(a);return .40 if f<.9 else lerp(.40,-.14,ss(.9,1.35,f)) if f<1.35 else lerp(-.14,-.40,ss(1.4,2.2,f))
h.cap(HC,line)
for k in range(44): a=lerp(1.15,math.tau-1.15,k/43);f=math.cos(a);h.lock(a,-.02-.14*(f<-.2)+random.uniform(-.05,.05),((math.sin(a)*.25,-f*.25+.1,-1),(math.sin(a)*.5,-f*.6,-.5)),.050+.02*random.random(),.0098,HC,HH if k%2 else None,lift=.003,band=(.2,.5))
put(c,'hair',h)
beard(c,HC,HH,rows=0,must=.014,mw=.0042,mn=7);b=Hair(c);ly,lz0,lz1,lx=c.lip
for k in range(15):
    x=lerp(-.013,.013,(k%5)/4);z=lz0-.010-.006*(k//5);q=c.fbv.ray_cast(Vector((x,-1,z)),Vector((0,1,0)));b.lock(0,0,((-x*8,-.5,-1),(-x*25,-.1,-1)),.020+.004*(k//5),.0056,HC if k%3 else HH,lift=.001,n=4,root=(q[0],q[1]),th=.6)
c.beard(b,{HC:6,HH:7})
cp,rx,ry,cy,cz,H,_=dome(c,-.052,.012,.010,.6);g=Hair(c);nu=48;A='#5d5f66';B='#474951'
def fc(a,v): p=cp(a,v,1.0);f=max(0,math.cos(a));e=math.sin(min(1,v*1.25)*math.pi);return p+Vector((math.sin(a)*.022*e,-math.cos(a)*(.030 if f>0 else .012)*e*(abs(math.cos(a))),-.022*f*e*v-.012*v*f))
g.grid([[fc(i*math.tau/nu,min(.985,j/14)) for i in range(nu)] for j in range(15)],lambda j,i:A if ((i//3)+(j//2))%2 else B,True,hard=True)
def pk(u,v,d): a=(u-.5)*2.1;k=max(0,math.cos(a*1.35))**.7;return Vector(((rx+.002)*math.sin(a)*(1+v*.12*k),cy-(ry+.002)*math.cos(a)-v*.040*k,cz+.001+d-.016*v*k))
g.grid([[pk(i/24,j/6,0) for i in range(25)] for j in range(7)]+[[pk(i/24,1-j/6,-.005) for i in range(25)] for j in range(7)],B,False,flip=True);g.ell(fc(0,.985)+Vector((0,0,.001)),(.008,.008,.004),B);put(c,'hat',g)
e=c.eyec['R'];q=Shape();p0=c.fbv.ray_cast(Vector((e.x*1.05,-1,e.z)),Vector((0,1,0)))[0];p=Vector((e.x*1.06,min(p0.y,e.y-c.eyer)-.002,e.z-.002));M=Matrix.Rotation(-.30,3,'Z')@Matrix.Rotation(math.pi/2,3,'X');q.ell(p,(.0225,.0205,.005),'#0c0c0f',M)
S0=[] # strap, laid on the head
for i in range(41):
    a=lerp(-.42,-.42+math.tau,i/40);z=e.z+.012+.030*(1-math.cos(a+.42))*.5;d=Vector((math.sin(a),-math.cos(a),0));hh=c.fbv.ray_cast(Vector((0,cy,z))+d*.3,-d);S0.append((hh[0] or Vector((0,cy,z))+d*.09)+d*.0035)
q.tube(S0,.0022,'#0c0c0f',6);c.add(None,'rigid',name='patch',M=Shape.out(q,c))
ear=[c.co[i] for i in range(len(c.co)) if 'ears' in c.grp[i] and c.co[i].x<0];lb=min(ear,key=lambda p:p.z);r=Shape();r.ring(lb+Vector((-.001,0,-.007)),.0085,.0016,'#ffd34d',Matrix.Rotation(math.pi/2,3,'Y')@Matrix.Rotation(.3,3,'X'));c.add(None,'rigid',name='ring',M=Shape.out(r,c));c.write()
