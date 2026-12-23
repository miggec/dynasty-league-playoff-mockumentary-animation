from outfit import *
c=Char('phil',dict(age=.48,muscle=.74,weight=.46,height=.82,proportions=.85),{'eyes/*-eye-scale-incr':1.5,'eyes/*-eye-height2-incr':.5,'chin/chin-width-incr':.45,'chin/chin-prominent-incr':.3,'head/head-rectangular':.5,'nose/nose-scale-vert-incr':.15,'cheek/l-cheek-bones-incr':.4,'cheek/r-cheek-bones-incr':.4})
marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.14,dict(w=.031,h=.0125,th=.0085,z=.0265,arch=.006,out=1.35,taper=.55,jag=.0022,n=14,gain=1.7))
pn=pants(c,.006,.014,-.005,c.ank+.005,flare=.014,sim=1);co=shirt(c,.02,-.06,0,.012,1.95,arm=.008,inner=pn,gap=.008);collar(c,co,.036,.004,4,1.5,gap=.03,lean=-.1);sk=skirt(c,co,.52,.06,.03);shoes(c,.03,.012,.0245);c.hands(sw=0)
C1='#d9a548';C2='#ecc067';HI='#fff0b8';h=Hair(c);random.seed(5)
def line(a): f=abs(a);return .74 if f<.75 else lerp(.74,0,ss(.75,1.3,f)) if f<1.3 else lerp(0,-.42,ss(1.4,2.2,f))
h.cap('#b98434',line,.005)
for k in range(26): # swept back in a loose quiff
    a=lerp(-.9,.9,(k%13)/12);r=k//13;h.lock(a,.84-.12*abs(a)+.26*r,((a*.45+.12,-.35 if r==0 else .1,1),(a*.5+.25,1.4,-.05)),.082+.016*random.random(),.0165,C2 if k%2 else C1,HI if k%2 else None,lift=.012,rise=.75-.25*r,sway=.02,band=(.3,.6),th=.55)
for k in range(60):
    a=lerp(.95,math.tau-.95,(k%20)/19);p=(.5,.86,1.25)[k//20];h.lock(a,p,((math.sin(a)*.5,-math.cos(a)*.3+.7,.12),(math.sin(a)*.2,-math.cos(a)*.15+.45,-1)),.07+.015*random.random(),.0155,C1 if k%2 else C2,HI if k%4==0 else None,lift=.004,rise=.18)
for k in range(24):
    a=lerp(1.22,math.tau-1.22,k/23);h.lock(a,.12-.2*(math.cos(a)<-.3),((math.sin(a)*.2,-math.cos(a)*.1+.35,-.9),(0,.1,-1)),.05,.0095,C1,lift=.001)
put(c,'hair',h);c.write()
