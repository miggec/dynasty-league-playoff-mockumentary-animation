from more import *
c=Char('aaron',dict(age=.55,muscle=.86,weight=.62,height=.72,proportions=.6),{'eyes/*-eye-scale-incr':1.2,'eyes/*-eye-height2-incr':.3,'head/head-rectangular':.4,'head/head-square':.2,'cheek/*-cheek-bones-incr':.6,'nose/nose-scale-depth-incr':.3,'nose/nose-hump-incr':.4,'chin/chin-width-incr':.4,'eyebrows/eyebrows-trans-down':.4})
marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.14,dict(w=.027,h=.0074,th=.0034,z=.0225,arch=.001,tilt=.004))
pn=pants(c,.006,.014,-.005,c.ank+.005,flare=.012,sim=1);co=shirt(c,.021,-.06,0,.013,1.9,arm=.010,inner=pn,gap=.009);collar(c,co,.030,.005,4,1.5,gap=.03,lean=-.2);cuffs(c,co,.026,.004,4);sk=skirt(c,co,.15,.03,.045,sway=.15);shoes(c,.10,.015,.0245);c.hands(sw=0)
C1='#1b1512';C2='#2b221d';HI='#66544a';h=Hair(c);random.seed(21)
line=lambda a:(lambda f:.66 if f<.75 else lerp(.66,.0,ss(.75,1.25,f)) if f<1.25 else lerp(.0,-.44,ss(1.4,2.2,f)))(abs(a))
h.cap(C1,line,.005);kn=h.root(math.pi,.72)[0]+Vector((0,.012,.008))
for k in range(54): # pulled back tight into a knot
    a=lerp(-1.9,1.9,(k%27)/26);p=(.72 if abs(a)<.9 else .3) + .42*(k//27)-.10*abs(a)*(abs(a)<.9);r=h.root(a,p);d=(kn-r[0]);h.lock(a,p,((d.x*.4,d.y*.7,abs(d.z)+.03),(d.x,d.y,d.z-.02)),min(.13,d.length*1.02),.0125,C2 if k%2 else C1,HI if k%3==0 else None,lift=.005,rise=.12,band=(.15,.45),tipk=.7)
for k in range(22): a=lerp(1.25,math.tau-1.25,k/21);h.lock(a,-.05-.2*(math.cos(a)<-.3),((math.sin(a)*.2,-math.cos(a)*.1+.2,-1),(math.sin(a)*.25,-math.cos(a)*.3,-1)),.13+.05*random.random(),.013,C2 if k%2 else C1,HI if k%3==0 else None,lift=.004,n=9,sway=.05)
h.ell(kn+Vector((0,.012,.004)),(.026,.022,.024),C2);h.ring(kn,.018,.005,'#c3cad1',Matrix.Rotation(math.pi/2-.5,3,'X'))
for k in range(9): a=k*math.tau/9;h.lock(0,0,((math.cos(a)*.8,.6,math.sin(a)*.8+.3),(math.cos(a)*.3,.5,-1)),.055,.010,C1 if k%2 else C2,None,root=(kn+Vector((0,.018,.004)),Vector((math.cos(a),.3,math.sin(a))).normalized()),rise=.2)
put(c,'hair',h);beard(c,C1,C2,rows=7,cols=30,ln=.040,lv=.016,w=.0098,drop=.046,fwd=.55,grow=1.15,seed=5,must=.034,mw=.0072,n=6,mn=7,lift=.002)
b=Shape();ly,lz0,lz1,lx=c.lip # two plaits with silver beads
for s in(1,-1):
    r0=c.fbv.ray_cast(Vector((s*.020,-1,lz0-.030)),Vector((0,1,0)))[0]+Vector((0,-.018,-.03));P=[r0+Vector((s*.004*math.sin(u*3),-.012*math.sin(u*2.4),-.105*u)) for u in [i/14 for i in range(15)]];b.tube(P,lambda u:.0085*(1-.35*u)*(1+.22*math.sin(u*34)),C1,10,sway=lambda u:.03*u*u);
    for u in(.45,.86): b.ell(P[int(u*14)],(.0105,.0105,.0065),'#d3dae1',n=14,m=8)
c.add(None,'rigid',name='plait',M=Shape.out(b,c));c.write()
