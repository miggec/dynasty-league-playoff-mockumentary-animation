from more import *
c=Char('okeefe',dict(age=.56,muscle=.95,weight=.80,height=.44,proportions=.45),{'eyes/*-eye-scale-incr':.7,'eyes/*-eye-height2-incr':.4,'head/head-round':.15,'head/head-square':.7,'head/head-scale-horiz-incr':.3,'chin/chin-width-incr':.9,'cheek/*-cheek-volume-incr':.15,'nose/nose-scale-vert-decr':.4,'nose/nose-scale-horiz-incr':.5,'mouth/mouth-scale-horiz-incr':.6,'arms/*-upperarm-muscle-incr':.5,'ears/*-ear-wing-incr':.8})
marks(c);c.makehead(lambda p:p.z>c.nz-.085 and abs(p.x)<.14,dict(w=.029,h=.0082,th=.004,z=.0235,arch=.001,taper=.4))
pn=pants(c,.006,.020,-.005,c.ank+.005,flare=.010,sim=1);t=shirt(c,.024,-.07,.006,.016,1.88,arm=.016,inner=pn,gap=.010,neck=.006,tilt=-.5);collar(c,t,.016,.005,5,1.0,lean=-.5,sm=10);cuffs(c,t,.024,.004,5);shoes(c,.028,.014,.0245);c.hands(sw=0)
C1='#1a1512';C2='#2a211c';HI='#5c4a3f';h=Hair(c);random.seed(12)
line=lambda a:(lambda f:.36 if f<.9 else lerp(.36,-.15,ss(.9,1.35,f)) if f<1.35 else lerp(-.15,-.46,ss(1.4,2.2,f)))(abs(a))
h.cap(C1,line,.007)
for k in range(90): # a thick, self-inflicted mop
    a=k*2.399963;p=1.5-1.5*math.sqrt(k/90);w=(a+math.pi)%math.tau-math.pi
    if p<line(w)+.12: continue
    j=random.uniform(-.35,.35);d1=(math.sin(a)*.6+j*.4,-math.cos(a)*.6+j*.3,-1);d0=(math.sin(a)+j,-math.cos(a)+j,.35);h.lock(a,p,(d0,d1),.064+.016*random.random(),.0215,C2 if k%3==0 else C1,HI if k%5==0 else None,lift=.008,rise=.3,sway=.02,th=.55)
for k in range(26): a=lerp(-1.15,1.15,(k%13+.5*(k//13))/12.5);j=random.uniform(-.2,.2);h.lock(a,.86-.12*abs(a)-.20*(k//13),((a*.7+j,-1,.2),(a*.55+j*.5,-.22,-1)),.078-.012*(k//13)+.012*random.random(),.0185,C2 if k%2 else C1,HI if k%3==0 else None,lift=.007,rise=.35,sway=.02)
h.lock(.2,1.45,((.5,.2,1),(.9,.6,.4)),.055,.010,C1,None,rise=.9);h.lock(-.5,1.4,((-.4,.2,1),(-.9,.2,.5)),.045,.010,C1,None,rise=.9);put(c,'hair',h);c.write()
