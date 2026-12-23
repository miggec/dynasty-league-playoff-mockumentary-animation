from more import *
k=sys.argv[-1]
def coat(c,belly,ln=.44):
    pn=pants(c,.005,.010,-.005,c.ank+.235,flare=-.008,sim=1);co=shirt(c,.020,-.06,belly,.012,1.93,arm=.008,inner=pn,gap=.009);collar(c,co,.034,.005,4,1.5,gap=.03,lean=-.1);cuffs(c,co,.034,.005,4);skirt(c,co,ln,.05,.012);shoes(c,.26,.014,.0245);c.hands(sw=0)
line=lambda a:(lambda f:.56 if f<.7 else lerp(.56,-.05,ss(.7,1.3,f)) if f<1.3 else lerp(-.05,-.40,ss(1.4,2.2,f)))(abs(a))
if k=='big':
    c=Char('offb',dict(age=.72,muscle=.5,weight=.85,height=.55,proportions=.4),{'eyes/*-eye-scale-incr':1.0,'eyes/*-eye-bag-incr':.8,'head/head-square':.4,'neck/neck-double-incr':.6,'cheek/*-cheek-volume-incr':.6,'chin/chin-width-incr':.5,'nose/nose-volume-incr':.4,'nose/nose-scale-depth-incr':.4});marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.14,dict(w=.024,h=.0070,th=.003,z=.0235,arch=.003));coat(c,.022)
    put(c,'hair',cropped(c,'#d8d8dc','#ffffff',line,90,.020,.0088));g=peaked(c,'#26407c','#16244a','#ffffff');put(c,'hat',g);beard(c,'#8d8f94','#b9bbc0',rows=0,must=.016,mw=.0055,mn=5);c.write()
if k=='slim':
    c=Char('offs',dict(age=.5,muscle=.5,weight=.32,height=.72,proportions=.65),{'eyes/*-eye-scale-incr':1.5,'eyes/*-eye-height2-incr':.5,'head/head-rectangular':.5,'nose/nose-scale-vert-incr':.3,'nose/nose-scale-depth-incr':.3,'cheek/*-cheek-volume-decr':.4,'chin/chin-width-decr':.2});marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.13,dict(w=.023,h=.0048,th=.002,z=.0235,arch=.004));coat(c,0)
    put(c,'hair',cropped(c,'#d8d8dc','#ffffff',line,100,.026,.0095));g=peaked(c,'#26407c','#16244a','#ffffff');put(c,'hat',g);c.write()
if k=='ref':
    c=Char('ref',dict(age=.55,muscle=.62,weight=.5,height=.55,proportions=.6,african=.45,caucasian=.55),{'eyes/*-eye-scale-incr':1.3,'eyes/*-eye-height2-incr':.3});marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.13,dict(w=.024,h=.0062,th=.0022,z=.0235,arch=.004))
    pn=pants(c,.005,.012,-.005,c.ank+.005,flare=.006,sim=1);t=shirt(c,.013,-.045,0,.010,1.95,arm=.004,inner=pn,gap=.007);collar(c,t,.028,.004,4,1.3,gap=.02,lean=-.3);shoes(c,.028,.012,.0245);c.hands(sw=0)
    put(c,'hair',cropped(c,'#1a1412','#3a2e28',lambda a:max(-.40,line(a)-.12),60,.012,.007,2,0));cp,rx,ry,cy,cz,H,_=dome(c,-.052,.012,.016);g=Hair(c);nu=48;g.grid([[cp(i*math.tau/nu,min(.985,j/14)) for i in range(nu)] for j in range(15)],lambda j,i:'#c9c8c2' if i%8==0 else '#f6f5f0',True,hard=True)
    def pk(u,v,d): a=(u-.5)*2.3;q=max(0,math.cos(a*1.25))**.8;return Vector(((rx+.001)*math.sin(a)*(1+v*.14*q),cy-(ry+.001)*math.cos(a)-v*.055*q,cz-.001+d-.012*v*v))
    g.grid([[pk(i/24,j/7,0) for i in range(25)] for j in range(8)]+[[pk(i/24,1-j/7,-.005) for i in range(25)] for j in range(8)],'#eceae2',False,flip=True);g.ell(cp(0,.985)+Vector((0,0,.002)),(.008,.008,.005),'#c9c8c2');put(c,'hat',g);c.write()
