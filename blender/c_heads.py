"""More officers: new heads that wear the uniforms of offb and offs (the body settings must match c_crew.py)."""
from more import *
k=sys.argv[-1];BIG=dict(age=.72,muscle=.5,weight=.85,height=.55,proportions=.4);SLIM=dict(age=.5,muscle=.5,weight=.32,height=.72,proportions=.65)
line=lambda a:(lambda f:.56 if f<.7 else lerp(.56,-.05,ss(.7,1.3,f)) if f<1.3 else lerp(-.05,-.40,ss(1.4,2.2,f)))(abs(a))
def head(id,base,body,t,w,brow): c=Char(id,body,t);c.meta['base']=base;marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<w,brow);return c
if k=='jowl': # heavy, balding, a big broken nose
    c=head('offc','offb',BIG,{'eyes/*-eye-scale-incr':.6,'eyes/*-eye-bag-incr':1.0,'eyes/*-eye-eyefold-down':.6,'head/head-fat-incr':.7,'head/head-round':.5,'neck/neck-double-incr':1.0,'cheek/*-cheek-volume-incr':1.0,'chin/chin-width-incr':.8,'chin/chin-prominent-decr':.4,'nose/nose-volume-incr':.9,'nose/nose-hump-incr':.7,'mouth/mouth-lowerlip-volume-incr':.6},.14,dict(w=.024,h=.0085,th=.0036,z=.0225,arch=.001,tilt=-.002))
    bald=lambda a:(lambda f:9 if f<.95 else lerp(.62,-.05,ss(.95,1.35,f)) if f<1.35 else lerp(-.05,-.42,ss(1.4,2.2,f)))(abs(a));h=Hair(c);random.seed(5);h.cap('#d8d8dc',lambda a:max(line(a),.10) if abs(a)>.95 else 1.2,.003)
    for i in range(80):
        a=lerp(1.0,math.tau-1.0,(i%40)/39);p=(.30,.02)[i//40]-.12*(math.cos(a)<-.3);h.lock(a,p,((math.sin(a)*.3,-math.cos(a)*.2+.3,-.6),(math.sin(a)*.2,.2,-1)),.026+.01*random.random(),.0090,'#ffffff' if i%4==0 else '#d8d8dc',lift=.003,rise=.2)
    put(c,'hair',h);beard(c,'#8d8f94','#b9bbc0',rows=0,must=.020,mw=.0066,mn=5,mcurl=.5);c.write()
if k=='broad': # square, hollow-cheeked, full short beard
    c=head('offd','offb',BIG,{'eyes/*-eye-scale-incr':1.1,'eyes/*-eye-bag-incr':.4,'head/head-square':.9,'head/head-fat-decr':.6,'cheek/*-cheek-bones-incr':.8,'cheek/*-cheek-volume-decr':.7,'chin/chin-width-incr':.6,'chin/chin-prominent-incr':.5,'nose/nose-scale-vert-incr':.5,'nose/nose-curve-convex':.6},.14,dict(w=.025,h=.0080,th=.0032,z=.0225,arch=.002,tilt=.001))
    put(c,'hair',cropped(c,'#d8d8dc','#ffffff',line,100,.024,.0092,seed=7));beard(c,'#8d8f94','#b9bbc0',rows=5,cols=30,ln=.011,w=.0062,drop=.034,must=.017,mw=.0050,mn=6,seed=4);c.write()
if k=='young': # round, wide-eyed, barely shaving
    c=head('offe','offs',SLIM,{'eyes/*-eye-scale-incr':2.0,'eyes/*-eye-height2-incr':.8,'head/head-round':.6,'head/head-age-decr':.6,'nose/nose-scale-vert-decr':.3,'nose/nose-point-up':.4,'nose/nose-scale-horiz-incr':.3,'cheek/*-cheek-volume-incr':.4,'chin/chin-width-decr':.3,'mouth/mouth-lowerlip-volume-incr':.6,'mouth/mouth-upperlip-volume-incr':.4,'ears/*-ear-wing-incr':.7},.13,dict(w=.022,h=.0052,th=.002,z=.0245,arch=.005))
    low=lambda a:line(a)+.02;h=cropped(c,'#d8d8dc','#ffffff',low,170,.012,.0078,seed=11,front=0);put(c,'hair',h);c.write()
