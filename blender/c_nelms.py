from more import *
c=Char('nelms',dict(age=.62,muscle=.44,weight=.22,height=.6,proportions=.62),{'eyes/*-eye-scale-incr':2.4,'eyes/*-eye-height2-incr':1.0,'head/head-invertedtriangular':.7,'head/head-scale-vert-incr':.3,'cheek/*-cheek-volume-decr':.9,'cheek/*-cheek-bones-incr':.6,'nose/nose-scale-horiz-decr':.7,'nose/nose-scale-depth-decr':.6,'chin/chin-triangle':.6,'mouth/mouth-scale-horiz-incr':.5,'ears/*-ear-shape-pointed':.8,'ears/*-ear-scale-incr':.4})
marks(c);c.makehead(lambda p:p.z>c.nz-.085 and abs(p.x)<.13,dict(w=.020,h=.0024,th=.0014,z=.0245,arch=.004))
pn=pants(c,.006,.018,-.005,c.ank+.02,flare=.006,sim=1);t=shirt(c,.013,-.03,sleeve=1.12,inner=pn,loose=.008,neck=.002,tilt=-.6);collar(c,t,.012,.004,4,1.,lean=-.6,sm=10);bare(c,1.12);cuffs(c,t,.022,.006,4);shoes(c,.10,.016,.0245);c.hands(sw=0)
h=Hair(c);random.seed(4)
for k in range(34): # a few pale strings, no more
    a=lerp(1.25,math.tau-1.25,k/33);h.lock(a,.25-.3*random.random(),((math.sin(a)*.25,-math.cos(a)*.3+.1,-1),(math.sin(a)*.2,-math.cos(a)*.2,-1)),.10+.07*random.random(),.0042,'#d5dadd',lift=.002,n=9,sway=.05,th=.5)
put(c,'hair',h)
w=Shape();ly,lz0,lz1,lx=c.lip # barbels, like the cave catfish he is becoming
for s in(1,-1):
    for x,z,l,r,o in((.022,lz1+.004,.20,.0030,1.),(.030,lz1-.002,.14,.0024,.5),(.012,lz0-.022,.11,.0021,.12)):
        q=c.fbv.ray_cast(Vector((s*x,-1,z)),Vector((0,1,0)))[0];w.tube([q+Vector((s*o*l*(.62*math.sin(min(1,u*1.6)*1.57)),-.030*math.sin(u*2.6),-l*u**1.7+.018*math.sin(u*5)*o)) for u in [i/12 for i in range(13)]],lambda u,r=r:r*(1-u*.85)+.0002,'#dccac6',6,sway=lambda u:.09*u*u)
c.add(None,'rigid',name='whisk',M=Shape.out(w,c))
cp,rx,ry,cy,cz,H,_=dome(c,-.050,.013,.026,.55);g=Hair(c);nu=48;G='#c9a566';G2='#a8854a'
g.grid([[cp(i*math.tau/nu,min(.985,j/14)) for i in range(nu)] for j in range(15)],lambda j,i:G2 if j<1 or (i%24 in(23,0) and j<13) else G,True,hard=True)
g.grid([[Vector((rx*k*math.sin(a),cy-ry*k*math.cos(a)*(1.06 if math.cos(a)>0 else 1),cz+z-.006*max(0,math.cos(a)))) for a in [i*math.tau/nu for i in range(nu)]] for k,z in((1.0,-.004),(1.17,-.012),(1.18,-.008),(1.0,.004))],G2,True)
f=cp(0,.42);M=Matrix.Rotation(math.pi/2-.10,3,'X');g.ell(f+Vector((0,-.004,0)),(.026,.026,.016),'#2f3036',M);g.ring(f+Vector((0,-.018,.002)),.021,.004,'#5a5d66',M);g.ell(f+Vector((0,-.018,.002)),(.019,.019,.006),'#fff6cf',M);c.meta['lamp']=[round(x/c.unit,4) for x in js(f+Vector((0,-.03,.002))-c.h('head'))]
put(c,'hat',g);c.write()
