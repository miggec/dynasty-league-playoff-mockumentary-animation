from char import *
def marks(c):
    c.nz=c.h('neck01').z;c.ny=c.h('neck01').y;c.waist=c.h('spine05').z+.045;c.ank=c.h('foot.L').z;c.wr=abs(c.h('wrist.L').x);c.knee=c.h('lowerleg01.L').z;c.hipz=c.h('upperleg01.L').z
    c.shx=c.h('upperarm01.L').x
def pants(c,off=.004,loose=.012,top=0,bottom=None,vr=(.81,.996),flare=0,sim=0,legs=None):
    b=c.ank-.01 if bottom is None else bottom
    o=c.peel('pants',['helper-tights'],lambda p:p.z<c.waist+.03 and p.z>b-.04 and abs(p.x)<c.wr-.05,1,lambda p:off+loose*ss(c.waist-.02,c.waist-.18,p.z)+flare*ss(c.knee,b,p.z));c.slice(o,(0,0,c.waist+top),(0,0,1),True);c.slice(o,(0,0,b),(0,0,-1),True)
    if sim: c.drape(o,lambda p:ss(c.waist-.08,c.waist-.02,p.z),22,-.02,8,.05,ex=())
    c.hem(o,sel=lambda p:p.z<b+.03);c.add(o,'cloth',vr=vr);return o
def shirt(c,off=.014,hem=-.05,belly=0,loose=.01,sleeve=2.,cuff=0,neck=.012,inner=None,shrink=-.03,sim=24,tilt=-.45,arm=0,gap=.006):
    """sleeve: where it ends, 1 elbow .. 2 wrist"""
    a,e,w=c.h('upperarm01.L'),c.h('lowerarm01.L'),c.h('wrist.L');sp=a+(e-a)*sleeve if sleeve<1 else e+(w-e)*(sleeve-1);sd=(e-a if sleeve<1 else w-e).normalized();ab=lambda p:Vector((abs(p.x),p.y,p.z))
    c.gap=gap;o=c.peel('shirt',['helper-tights'],lambda p:p.z>c.waist+hem-.06 and p.z<c.nz+.07 and (p.z>c.hipz or abs(p.x)>.2),1,lambda p:off+loose*ss(c.waist+.16,c.waist-.02,p.z)*(abs(p.x)<c.shx)+belly*math.exp(-((p.z-c.waist-.03)/.09)**2)*(p.y<0)+arm*ss(.02,.12,(ab(p)-a).dot(sd))-off*.4*ss(c.nz-.04,c.nz+.02,p.z))
    wf=lambda p:abs(p.x)<c.shx*.9;c.slice(o,(0,0,c.waist+hem),(0,0,-1),True,wf);c.slice(o,(0,c.ny,c.nz+neck),(0,tilt,1),True,lambda p:abs(p.x)<.16 and p.z>c.nz-.10)
    for s in(1,-1): c.slice(o,(s*sp.x,sp.y,sp.z),(s*sd.x,sd.y,sd.z),True,lambda p:p.x*s>c.shx)
    c.armhole(o)
    if sim: c.drape(o,lambda p:max(ss(c.nz-.06,c.nz-.02,p.z),ss(-.03,-.006,(ab(p)-sp).dot(sd))*(abs(p.x)>c.shx)),sim,shrink,8,.04)
    if inner: c.outside(o,inner,.006)
    c.hem(o);c.add(o,'cloth',vr=(.004,.79));c.sp=sp;c.sd=sd;return o
def collar(c,o,h=.016,t=.004,sw=4,grow=1.,gap=0,lean=-.35,sm=40): return c.band(o,lambda p:p.z>c.nz-.12 and abs(p.x)<.17,(0,lean,1),h,t,sw,grow,gap=gap,smooth_=sm,w={'chest':.55,'neck':.45})
def cuffs(c,o,h=.02,t=.0035,sw=4):
    for s in(1,-1): c.band(o,lambda p:p.x*s>c.sp.x-.06,Vector((-c.sd.x*s,-c.sd.y,-c.sd.z)),h,t,sw,drop=.006,smooth_=8)
def shoes(c,top=.03,off=.012,sole=.014,sw=2,cuff=None,fat=0):
    """top: height above the ankle; cuff: height of a turned-down top"""
    z=c.ank+top;b=c.zmin;o=c.peel('shoes',['body'],lambda p:p.z<z+.05,0,lambda p:off+.004*ss(c.ank+.1,c.ank+.28,p.z)+fat*ss(c.ank,b,p.z)*(p.z>b+.004));c.slice(o,(0,0,z),(0,0,1),True)
    for q in ([b+sole-.012] if sole else [])+([cuff+c.ank] if cuff else []): c.slice(o,(0,0,q),(0,0,1))
    c.hem(o);c.add(o,'sw',sw=lambda p:3 if p.z<b+sole-.0115 else 6 if cuff and p.z>c.ank+cuff else sw);return o
def skirt(c,o,length,flare=.05,gap=.04,z0=None,sim=1,start=.03,sway=.25):
    """the hanging part of a coat, open at the front, settled by cloth simulation"""
    z0=c.waist+(-.02 if z0 is None else z0);n=56;nv=16;P=[v.co for v in o.data.vertices if abs(v.co.z-z0-.0)<.025 and abs(v.co.x)<c.shx];ce=sum(P,Vector())/len(P);pr=[]
    for i in range(n+1):
        a=(i/n-.5)*(math.tau-gap*2/.15)+math.pi;q=[(p.x**2+(p.y-ce.y)**2)**.5 for p in P if abs((math.atan2(p.x,-(p.y-ce.y))-a+math.pi)%math.tau-math.pi)<.16];pr.append((a,max(q or [.14])))
    r=[x[1] for x in pr]
    for _ in range(3): r=[(r[max(0,i-1)]+2*r[i]+r[min(n,i+1)])/4 for i in range(n+1)]
    V=[];F=[]
    for j in range(nv+1):
        t=j/nv
        for i in range(n+1): a=pr[i][0];k=r[i]+.002+flare*t+.012*t*math.sin(i*1.7);V.append((math.sin(a)*k,ce.y-math.cos(a)*k,z0+start*(1-min(1,t*8))-length*t))
    for j in range(nv):
        for i in range(n): F.append((j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i))
    me=D.meshes.new('skirt');me.from_pydata(V,[],F);q=link(D.objects.new('skirt',me));bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    for f in me.polygons: f.use_smooth=True
    if sum(f.normal.dot(f.center-Vector((0,ce.y,f.center.z))) for f in me.polygons)<0: me.flip_normals()
    c.gap=.012
    if sim: c.drape(q,lambda p:ss(z0-.05,z0-.01,p.z),30,0,6,.12)
    for g in list(q.vertex_groups): q.vertex_groups.remove(g)
    G={k:q.vertex_groups.new(name=k) for k in('hips','spine','legL','legR')}
    for v in q.data.vertices:
        t=clamp((z0-v.co.z)/length);k=ss(0,.75,t)*.72*ss(0,.10,abs(v.co.x)) if t>0 else 0;up=ss(0,.04,v.co.z-z0+.02)*.5;G['hips'].add([v.index],(1-k)*(1-up),'REPLACE');G['spine'].add([v.index],(1-k)*up,'REPLACE');G['legL' if v.co.x>0 else 'legR'].add([v.index],k,'REPLACE')
    from mathutils.kdtree import KDTree
    kd=KDTree(len(q.data.vertices));[kd.insert(v.co,v.index) for v in q.data.vertices];kd.balance()
    c.hem(q,t=.006);c.add(q,'cloth',region='coat',uvf=lambda p:(lambda i:(clamp(.5+(i%(n+1)/n-.5)*.985,.004,.996),clamp(i//(n+1)/nv,.004,.996)))(kd.find(p)[1]),sway=lambda p:sway*clamp((z0-p.z)/length)**2);return q
def specs(c,r=.021,col='#1b1b20',th=.0017):
    """round glasses that sit on this face"""
    g=Shape();e=c.eyec;y=min(e['L'].y,e['R'].y)-c.eyer-.0105;ear=[c.co[i] for i in range(len(c.co)) if 'ears' in c.grp[i]];ey=min(p.y for p in ear)+.006;ez=max(p.z for p in ear)-.018;ex=max(abs(p.x) for p in ear)-.012
    for s,k in(('L',1),('R',-1)):
        p=Vector((e[s].x*1.04,y,e[s].z-.002));R=Matrix.Rotation(k*.12,3,'Z')@Matrix.Rotation(math.pi/2,3,'X');g.ring(p,r,th,col,R,sx=1.08);o=p+Matrix.Rotation(k*.12,3,'Z')@Vector((k*r*1.08,0,.006));g.tube([o,o+Vector((k*.006,.006,.001)),Vector((k*(ex+.004),ey-.03,ez+.004)),Vector((k*(ex+.002),ey+.004,ez))],th*.95,col,6)
    a=e['L'].x*1.04-r*1.06;g.tube([(a,y-.001,e['L'].z+.003),(0,y-.004,e['L'].z+.006),(-a,y-.001,e['L'].z+.003)],th*.95,col,6);c.add(None,'rigid',name='specs',M=Shape.out(g,c))
def put(c,name,h): c.add(None,'rigid',name=name,M=Shape.out(h,c))
