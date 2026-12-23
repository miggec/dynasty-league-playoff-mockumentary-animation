from more import *
c=Char('rosen',dict(age=.47,muscle=.55,weight=.45,height=.55,proportions=.65),{'eyes/*-eye-scale-incr':1.5,'eyes/*-eye-height2-incr':.4,'head/head-oval':.4,'nose/nose-scale-vert-incr':.2,'nose/nose-curve-convex':.3,'chin/chin-width-incr':.1,'chin/chin-prominent-incr':.2,'cheek/*-cheek-bones-incr':.3})
marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.13,dict(w=.024,h=.0060,th=.0022,z=.0235,arch=.004,tilt=.002))
pn=pants(c,.005,.013,-.005,c.ank+.005,flare=.006,sim=1);t=shirt(c,.016,-.05,0,.011,1.95,arm=.006,inner=pn,gap=.007);collar(c,t,.034,.0045,4,1.15,gap=.012,lean=-.2);cuffs(c,t,.022,.004,4);shoes(c,.028,.012,.0245);c.hands(sw=0)
C1='#2a211d';C2='#3b2f29';HI='#7a6456';h=Hair(c);random.seed(9)
def line(a): f=abs(a);return .66 if f<.75 else lerp(.66,-.05,ss(.75,1.3,f)) if f<1.3 else lerp(-.05,-.42,ss(1.4,2.2,f))
h.cap(C1,line,.005)
for k in range(30): # side parting, swept across
    a=lerp(-1.0,.85,(k%15)/14);r=k//15;h.lock(a,.80-.10*abs(a)+.3*r,((-.75,-.55 if r==0 else -.1,.75),(-1,.5,-.55)),.080+.014*random.random(),.0155,C2 if k%2 else C1,HI if k%3==0 else None,lift=.007,rise=.45-.2*r,sway=.015,band=(.3,.55),th=.55)
for k in range(66):
    a=lerp(.95,math.tau-.95,(k%22)/21);p=(.45,.82,1.22)[k//22];h.lock(a,p,((math.sin(a)*.4,-math.cos(a)*.3+.25,-.2),(math.sin(a)*.2,-math.cos(a)*.15+.2,-1)),.050+.010*random.random(),.0145,C1 if k%2 else C2,HI if k%6==0 else None,lift=.004,rise=.16)
for k in range(24): a=lerp(1.2,math.tau-1.2,k/23);h.lock(a,.10-.2*(math.cos(a)<-.3),((math.sin(a)*.2,-math.cos(a)*.1+.3,-.9),(0,.05,-1)),.046,.0095,C1,lift=.001)
put(c,'hair',h)
q=Shape();ear=[c.co[i] for i in range(len(c.co)) if 'ears' in c.grp[i]];ex=max(abs(p.x) for p in ear);ey=sum(p.y for p in ear)/len(ear);ez=sum(p.z for p in ear)/len(ear);tp=h.top+.030 # coach's headset
q.tube([Vector((math.sin(a)*(ex+.004),ey+.004,ez+(tp-ez)*math.cos(a))) for a in [lerp(-1.6,1.6,i/24) for i in range(25)]],.0052,'#16181d',8,ry=.55)
for s in(1,-1): M=Matrix.Rotation(s*math.pi/2,3,'Y');q.ell(Vector((s*(ex+.002),ey,ez)),(.030,.026,.011),'#16181d',M);q.ell(Vector((s*(ex+.011),ey,ez)),(.018,.016,.004),'#c8202f',M)
ly=c.lip[0];q.tube([Vector((-(ex+.008),ey-.01,ez-.02)),Vector((-(ex-.004),ey-.05,ez-.050)),Vector((-.045,ly-.010,c.lip[1]-.006)),Vector((-.026,ly-.018,c.lip[1]-.004))],.0021,'#16181d',6);q.ell(Vector((-.024,ly-.019,c.lip[1]-.004)),(.008,.006,.006),'#16181d');c.add(None,'rigid',name='set',M=Shape.out(q,c));c.write()
