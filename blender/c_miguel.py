from more import *
c=Char('miguel',dict(age=.55,muscle=.62,weight=.55,height=.5,proportions=.6),{'eyes/*-eye-scale-incr':1.4,'eyes/*-eye-height2-incr':.4,'head/head-oval':.4,'cheek/*-cheek-bones-incr':.3,'nose/nose-scale-horiz-incr':.2,'nose/nose-scale-depth-incr':.2,'chin/chin-prominent-incr':.3,'chin/chin-width-incr':.2})
marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.13,dict(w=.025,h=.0070,th=.0028,z=.0235,arch=.006,tilt=.001))
pn=pants(c,.006,.016,-.005,c.ank+.18,flare=-.004,sim=1);co=shirt(c,.017,-.05,.004,.010,1.93,arm=.006,inner=pn,gap=.008);collar(c,co,.034,.005,5,1.05,gap=.006,lean=-.1);cuffs(c,co,.030,.005,5);sk=skirt(c,co,.15,.035,.012,sway=.1);shoes(c,.30,.014,.0245,cuff=.285);c.hands(sw=1,off=.0015)
HC='#1a1411';HH='#4e3f36';random.seed(6);h=Hair(c)
line=lambda a:(lambda f:.42 if f<.9 else lerp(.42,-.10,ss(.9,1.35,f)) if f<1.35 else lerp(-.10,-.38,ss(1.4,2.2,f)))(abs(a));h.cap(HC,line)
for k in range(40): a=lerp(1.15,math.tau-1.15,k/39);f=math.cos(a);h.lock(a,-.02-.14*(f<-.2)+random.uniform(-.05,.05),((math.sin(a)*.15,-f*.15+.15,-1),(math.sin(a)*.1,-f*.1,-1)),.040+.012*random.random(),.0095,HC,HH if k%2 else None,lift=.002,band=(.2,.5))
put(c,'hair',h);b=Hair(c);ly,lz0,lz1,lx=c.lip # waxed moustache
for s in(1,-1):
    for k in range(9): x=s*(.002+.004*k);q=c.fbv.ray_cast(Vector((x,-1,lz1+.0065-.0006*k)),Vector((0,1,0)));b.lock(0,0,((s*1,-.35,-.35),(s*.9,.35,.95)),.040-.0015*k,.0062,HC if k%3 else HH,lift=.003,n=7,root=(q[0],q[1]),th=.8)
c.beard(b,{HC:6,HH:7});g=peaked(c,'#0c7f89','#084a51','#ffd34d','#101418');put(c,'hat',g);c.write()
