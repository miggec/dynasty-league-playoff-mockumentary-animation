from outfit import *
GB=sys.argv[-1]=='b'
c=Char('georgeB' if GB else 'george',dict(age=.46,muscle=.5,weight=.33,height=.28,proportions=.75),{'eyes/*-eye-scale-incr':2.0,'eyes/*-eye-height2-incr':1.0,'nose/nose-scale-vert-decr':.4,'nose/nose-scale-horiz-decr':.5,'nose/nose-point-up':.4,'chin/chin-triangle':.6,'head/head-invertedtriangular':.45,'chin/chin-width-decr':.4,'mouth/mouth-scale-horiz-decr':.15})
marks(c);c.makehead(lambda p:p.z>c.nz-.045 and abs(p.x)<.13,dict(w=.021,h=.0042,th=.0016,z=.0225,arch=.005))
if GB: pn=pants(c,.004,.010,-.005,c.ank+.2);t0=shirt(c,.020,-.06,.002,.012,1.93,arm=.008,inner=pn,gap=.008);collar(c,t0,.030,.005,4,1.5,gap=.03,lean=-.1);cuffs(c,t0,.030,.005,4);skirt(c,t0,.30,.05,.012);shoes(c,.24,.013,.0245);c.hands(sw=0)
else: pn=pants(c,.004,.003,-.005,c.ank+.25);t0=shirt(c,.014,-.05,inner=pn);collar(c,t0);cuffs(c,t0,.018);shoes(c,.295,.013,.0245,cuff=.262);c.hands(sw=0)
h=Hair(c);t=h.top;e=h.e;HC='#6b4a2f';HH='#a9794f';random.seed(3)
def line(a): f=abs(a);return .42 if f<.9 else lerp(.42,-.10,ss(.9,1.4,f)) if f<1.4 else lerp(-.10,-.36,ss(1.4,2.2,f))
h.cap(HC,line)
for k in range(40):
    a=lerp(1.2,math.tau-1.2,k/39);f=math.cos(a);h.lock(a,-.02-.12*(f<-.2)+random.uniform(-.05,.05),((math.sin(a)*.2,-f*.2+.1,-1),(math.sin(a)*.3,-f*.35,-.9)),.042+.016*random.random(),.0095,HC,HH if k%2 else None,lift=.002,band=(.2,.5))
for s in(1,-1):
    for k in range(4): h.lock(s*(.98+.09*k),.1,((s*.1,-.12,-1),(s*.05,-.1,-1)),.052-.006*k,.0085,HC,HH if k%2 else None,lift=.002)
put(c,'hair',h)
g=Hair(c);R='#c8203a';B='#1f4fc0';BD='#163a94'
cz=t-.056;hp=[c.co[i] for p in c.headp for i in p];rx=max(abs(p.x) for p in hp if p.z>cz)+.011;ys=[p.y for p in hp if p.z>cz];ry=(max(ys)-min(ys))/2+.012;cy=(max(ys)+min(ys))/2;H=t-cz+.022
def cp(a,v): k=math.cos(v*math.pi/2)**.62;return Vector((rx*k*math.sin(a),cy-ry*k*math.cos(a),cz+H*math.sin(v*math.pi/2)**.95))
nu=48;g.grid([[cp(i*math.tau/nu,min(.985,j/14)) for i in range(nu)] for j in range(15)],lambda j,i:(R if (i//6)%2 else B),True,hard=True)
g.grid([[cp(i*math.tau/nu,0)+Vector((math.sin(i*math.tau/nu)*o,-math.cos(i*math.tau/nu)*o,z)) for i in range(nu)] for z,o in((-.006,-.004),(-.006,.003),(.006,.0035),(.007,0))],BD,True)
def pk(u,v,dz): a=(u-.5)*2.5;k=max(0,math.cos(a*1.22))**.8;return Vector(((rx+.001)*math.sin(a)*(1+v*.16*k),cy-(ry+.001)*math.cos(a)-v*.062*k,cz-.002+dz-.010*v*v-.012*math.sin(a)**2*v))
rows=[[pk(i/24,j/7,0) for i in range(25)] for j in range(8)]+[[pk(i/24,1-j/7,-.005) for i in range(25)] for j in range(8)];g.grid(rows,lambda i,j:R if i<7 else '#7c1226',False,flip=True)
g.ell(cp(0,.985)+Vector((0,0,.002)),(.009,.009,.006),R);put(c,'hat',g)
q=Shape();gz=.30
def rim(a,o=0): p=cp(a,gz);n=Vector((math.sin(a),-math.cos(a),.25)).normalized();return p+n*o,n
q.grid([[rim(i*math.tau/nu)[0]+rim(i*math.tau/nu)[1]*o+Vector((0,0,z)) for i in range(nu)] for z,o in((-.009,0),(-.009,.004),(.009,.004),(.009,0))],'#2a2026',True)
for s in(1,-1):
    a=s*.36;p,n=rim(a,.008);x=Vector((0,0,1)).cross(n).normalized();y=n.cross(x);M=Matrix((x,y,n)).transposed();q.ell(p,(.027,.02,.009),'#a9e2f6',M,cols=lambda i,j:'#eefcff' if i<=6 and 2<=j<=8 else '#8fd0ea');q.ring(p+n*.001,.0275,.0052,'#2a2026',M,sx=1.0,sy=.78)
put(c,'gog',q);c.write()
