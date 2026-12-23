from outfit import *
def bare(c,start,off=.0005):
    """bare forearms below a short sleeve; start as in shirt()"""
    a,e,w=c.h('upperarm01.L'),c.h('lowerarm01.L'),c.h('wrist.L');sd=(e-a).normalized() if start<1 else (w-e).normalized();sp=a+(e-a)*start if start<1 else e+(w-e)*(start-1);ab=lambda p:Vector((abs(p.x),p.y,p.z))
    o=c.peel('arms',['body'],lambda p:abs(p.x)>c.shx+.02 and p.z>c.hipz-.12 and (ab(p)-sp).dot(sd)>-.035,0,lambda p:off)
    for s in 'LR':
        wr=c.h('wrist.'+s);d=(wr-c.h('lowerarm01.'+s)).normalized();c.slice(o,tuple(wr),tuple(d),True,lambda p,s=s:(p.x>0)==(s=='L'))
    return c.add(o,'cloth',region='arm')
def beard(c,col,hi,rows=5,cols=26,amax=1.75,ln=.0125,lv=.004,w=.0066,drop=.036,fwd=.4,grow=0,seed=1,must=.016,mw=.0045,lift=.0008,n=4,sway=0,mcurl=0,mn=6,top=.030):
    random.seed(seed);b=Hair(c);ly,lz0,lz1,lx=c.lip;ce=Vector((0,ly+.055,0));pick=lambda k:col if k%3 else hi
    for r in range(rows):
        for k in range(cols):
            a=lerp(-amax,amax,(k+.5*(r%2))/(cols-1));z=lerp(lz0-.004,lz0-drop,r/max(1,rows-1))+.028*(1-math.cos(a))*(1-.12*r)+top*ss(1.2,1.75,abs(a));d=Vector((math.sin(a),-math.cos(a),0))
            if abs(a)<.42 and r==0: continue
            h0=c.fbv.ray_cast(Vector((ce.x,ce.y,z))+d*.2,-d)
            if h0[0] is None: continue
            L=(ln+lv*random.random())*(1+grow*max(0,math.cos(a))**2);b.lock(0,0,((d.x*.3+random.uniform(-.3,.3)*(1 if grow==0 else .4),d.y*fwd,-1),(d.x*.1,-d.y*.2 if not grow else d.y*.12,-1)),L,w*(1+.35*grow*max(0,math.cos(a))*.4),pick(k+r),lift=lift,n=n,root=(h0[0],h0[1]),th=.6)
    if must:
        for s in(1,-1):
            for k in range(mn):
                x=s*(.004+.0065*k);h0=c.fbv.ray_cast(Vector((x,-1,lz1+.0045-.0008*k)),Vector((0,1,0)))
                if h0[0] is not None: b.lock(0,0,((s*.6,-.3,-.6),(s*.7,.1,-1+mcurl)),must+.002*k,mw,pick(k),lift=.001,n=4,root=(h0[0],h0[1]),th=.6)
    c.beard(b,{col:6,hi:7});return b
def dome(c,dz=-.056,pad=.011,up=.022,sq=.62):
    h=Hair(c);t=h.top;cz=t+dz;hp=[c.co[i] for p in c.headp for i in p];rx=max(abs(p.x) for p in hp if p.z>cz)+pad;ys=[p.y for p in hp if p.z>cz];ry=(max(ys)-min(ys))/2+pad+.001;cy=(max(ys)+min(ys))/2;H=t-cz+up
    def cp(a,v,g=1.): k=math.cos(v*math.pi/2)**sq*g;return Vector((rx*k*math.sin(a),cy-ry*k*math.cos(a),cz+H*math.sin(v*math.pi/2)**.95))
    return cp,rx,ry,cy,cz,H,h
def loop(c,o,w,z1,r,sw,n=40,back=.03):
    """a chain round the neck lying on the garment"""
    me=o.data;bv=BVHTree.FromPolygons([v.co for v in me.vertices],[tuple(p.vertices) for p in me.polygons]);P=[];z0=c.nz+.004
    for i in range(n):
        a=i*math.tau/n;t=(1-math.cos(a))/2;x=w*math.sin(a)*(1-.25*(t-.5));z=lerp(z0+back,z1,t**1.4);f=math.cos(a)<0;d=Vector((0,1,0))
        if t>.32: h=bv.ray_cast(Vector((x,-1,z)),d);p=(h[0]+h[1]*r*1.2) if h[0] else None
        else: h=c.bv.ray_cast(Vector((x,1,z)),Vector((0,-1,0))) if t<.12 else (None,);p=(h[0]+h[1]*r*1.5) if h[0] else None
        P.append(p)
    G=[i for i in range(n) if P[i] is not None]
    for i in range(n):
        if P[i] is None:
            a=max([g for g in G if g<i] or [G[-1]-n]);b=min([g for g in G if g>i] or [G[0]+n]);P[i]=P[a%n].lerp(P[b%n],(i-a)/(b-a));P[i].z=max(P[i].z,lerp(P[a%n].z,P[b%n].z,(i-a)/(b-a))+.004)
    for _ in range(3): P=[(P[i-1]+P[i]*2+P[(i+1)%n])/4 for i in range(n)]
    s=Shape();s.tube(P+[P[0]],r,'#ffffff',6);m=D.meshes.new('chain');m.from_pydata(s.V,[],s.IX);q=link(D.objects.new('chain',m))
    for f in m.polygons: f.use_smooth=True
    c.copyw(q,[o],8);c.add(q,'sw',sw=sw);lo=min(P,key=lambda p:p.z);return lo
def disc(c,o,p,r,th,sw):
    s=Shape();s.ell(p+Vector((0,-th,-r)),(r,th,r),'#fff',n=18,m=10);m=D.meshes.new('disc');m.from_pydata(s.V,[],s.IX);q=link(D.objects.new('disc',m))
    for f in m.polygons: f.use_smooth=True
    c.copyw(q,[o],8);c.add(q,'sw',sw=sw)
def peaked(c,top,band,pip,brim='#0b0b0d',dz=-.050):
    cp,rx,ry,cy,cz,H,h=dome(c,dz,.010,.0);g=Hair(c);nu=48;P=lambda k,z,i,sl=0:Vector((rx*k*math.sin(i*math.tau/nu),cy-ry*k*math.cos(i*math.tau/nu),z+sl*math.cos(i*math.tau/nu)))
    R=[(.985,cz-.004,0),(1.02,cz-.004,0),(1.03,cz+.030,.002),(1.0,cz+.033,.002)];g.grid([[P(k,z,i,s) for i in range(nu)] for k,z,s in R],band,True)
    R=[(1.0,cz+.031,.002),(1.24,cz+.052,.012),(1.27,cz+.060,.015),(1.18,cz+.070,.016),(.7,cz+.078,.010),(.02,cz+.080,.004)];g.grid([[P(k,z,i,s) for i in range(nu)] for k,z,s in R],[top,top,top,top,top,top],True)
    def pk(u,v,d): a=(u-.5)*2.3;k=max(0,math.cos(a*1.3))**.7;return Vector(((rx*1.02)*math.sin(a)*(1+v*.10*k),cy-ry*1.02*math.cos(a)-v*.040*k,cz+.002+d-.022*v*k))
    g.grid([[pk(i/24,j/6,0) for i in range(25)] for j in range(7)]+[[pk(i/24,1-j/6,-.004) for i in range(25)] for j in range(7)],brim,False,flip=True)
    g.ell(Vector((0,cy-ry*1.12,cz+.044)),(.010,.006,.010),pip);return g
def cropped(c,col,hi,line,k=70,ln=.02,w=.008,seed=2,front=1):
    h=Hair(c);random.seed(seed);h.cap(col,line,.004)
    for i in range(k):
        a=i*2.399963;p=1.5-1.6*math.sqrt(i/k);q=(a+math.pi)%math.tau-math.pi
        if p<line(q)+.03: continue
        h.lock(a,p,((math.sin(a)*.4+random.uniform(-.2,.2),-math.cos(a)*.3+.35,.5 if p>.8 else -.6),(math.sin(a)*.3,-math.cos(a)*.2+.5,-.2 if p>.8 else -1)),ln+.01*random.random(),w,hi if i%4==0 else col,lift=.002,rise=.3)
    if front:
        for r in range(3):
            for i in range(15): a=lerp(-.95,.95,(i+.5*(r%2))/14);h.lock(a,.66+.24*r-.1*abs(a),((a*.5+.15,-.35,1),(a*.4+.25,.7,.35)),ln*1.35+.006*random.random(),w*1.25,hi if (i+r)%4==0 else col,lift=.004,rise=.45)
    return h
