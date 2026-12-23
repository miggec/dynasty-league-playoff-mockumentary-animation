from outfit import *
c=Char('ben',dict(age=.5,muscle=.42,weight=.62,height=.42,proportions=.5),{'eyes/*-eye-scale-incr':1.6,'eyes/*-eye-height2-incr':.6,'head/head-round':.6,'cheek/l-cheek-volume-incr':.6,'cheek/r-cheek-volume-incr':.6,'nose/nose-scale-horiz-incr':.15,'nose/nose-point-up':.2,'chin/chin-width-incr':.2,'mouth/mouth-scale-horiz-incr':.1})
marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.13,dict(w=.022,h=.0052,th=.002,z=.0235,arch=.003))
pn=pants(c,.006,.014,-.005,c.ank+.005,flare=.012,sim=1);co=shirt(c,.02,-.06,.012,.012,1.93,arm=.008,inner=pn,gap=.008);collar(c,co,.034,.004,4,1.5,gap=.03,lean=-.1);sk=skirt(c,co,.44,.05,.03);shoes(c,.03,.012,.0245);c.hands(sw=0)
C1='#c9541c';C2='#de6a26';HI='#ffa45a';h=Hair(c);random.seed(7)
def line(a): f=abs(a);return .62 if f<.7 else lerp(.62,-.05,ss(.7,1.35,f)) if f<1.35 else lerp(-.05,-.42,ss(1.4,2.2,f))
h.cap('#a8431a',line,.006)
for k in range(130): # a thick tousled mop
    a=k*2.399963;p=1.5-1.75*math.sqrt(k/130);w=(a+math.pi)%math.tau-math.pi
    if p<line(w)+.05: continue
    j=random.uniform(-.8,.8);f=max(0,math.cos(a));sx,cy_=math.sin(a),-math.cos(a);d1=(sx+math.cos(a)*j,cy_+math.sin(a)*j,-.7);d0=(sx*.8+math.cos(a)*j,cy_*.8+math.sin(a)*j,.55);h.lock(a,p,(d0,d1),.052+.018*random.random(),.0145,C2 if k%3 else C1,HI if k%2 else None,lift=.007,rise=.35,curl=random.uniform(-.2,.2),sway=.015,th=.6)
for k in range(17): # fringe falling over the forehead
    a=lerp(-.95,.95,k/16);j=(-.55 if k%3 else .5);h.lock(a,.74-.12*abs(a),((a*.6+j*.4,-1,.25),(a*.7+j*.5,-.25,-1)),.056+.016*random.random(),.0125,C2 if k%2 else C1,HI if k%3==0 else None,lift=.007,rise=.35,sway=.02,th=.55)
for k in range(26):
    a=lerp(1.25,math.tau-1.25,k/25);h.lock(a,.02-.2*(math.cos(a)<-.3),((math.sin(a)*.3,-math.cos(a)*.3,-.8),(math.sin(a)*.1,-math.cos(a)*.1,-1)),.04+.012*random.random(),.0115,C1,lift=.002)
put(c,'hair',h)
b=Hair(c);ly,lz0,lz1,lx=c.lip;ce=Vector((0,ly+.055,0)) # close beard
for r in range(5):
    for k in range(26):
        a=lerp(-1.75,1.75,(k+.5*(r%2))/25);z=lerp(lz0-.004,lz0-.036,r/4)+.028*(1-math.cos(a))*(1-.12*r)+.030*ss(1.2,1.75,abs(a));d=Vector((math.sin(a),-math.cos(a),0))
        if abs(a)<.42 and r==0: continue
        h0=c.fbv.ray_cast(Vector((ce.x,ce.y,z))+d*.2,-d)
        if h0[0] is None: continue
        b.lock(0,0,((d.x*.3+random.uniform(-.3,.3),d.y*.4,-1),(d.x*.1,-d.y*.2,-1)),.0125+.004*random.random(),.0066,'#c4571f' if (k+r)%3 else '#dd7430',lift=.0008,n=4,root=(h0[0],h0[1]),th=.6)
for s in(1,-1):
    for k in range(6): x=s*(.004+.0065*k);h0=c.fbv.ray_cast(Vector((x,-1,lz1+.0045-.0008*k)),Vector((0,1,0)));b.lock(0,0,((s*.6,-.3,-.6),(s*.7,.1,-1)),.016+.002*k,.0045,'#c4571f' if k%2 else '#dd7430',lift=.001,n=4,root=(h0[0],h0[1]),th=.6)
c.beard(b,{'#c4571f':6,'#dd7430':7});specs(c,.0225);c.write()
