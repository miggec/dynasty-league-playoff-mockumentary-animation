import os
import bpy,bmesh,math,random,json,base64,numpy as np,sys
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
D=bpy.data;S=bpy.context.scene
for o in list(D.objects): D.objects.remove(o)
lerp=lambda a,b,t:a+(b-a)*t
def ss(a,b,t): t=max(0,min(1,(t-a)/(b-a)));return t*t*(3-2*t)
# everything below is in page coordinates: x right, y up, z forward
def ring_mesh(R,n=22,cap=True):
    """R: [(x,y,z,rx,rh)], ellipses square to the path in the yz plane"""
    V=[];F=[];C=[Vector(r[:3]) for r in R]
    for i,r in enumerate(R):
        t=(C[min(i+1,len(R)-1)]-C[max(i-1,0)]);t.x=0;t.normalize();u=Vector((0,-t.z,t.y))
        for k in range(n): a=k*math.tau/n;V.append(C[i]+Vector((1,0,0))*math.cos(a)*r[3]+u*math.sin(a)*r[4])
    m=len(R)
    for i in range(m-1):
        for k in range(n): F.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k))
    for e,i in((0,0),(1,m-1)):
        q=len(V);t=(C[0]-C[1]) if e==0 else (C[-1]-C[-2]);V.append(C[i]+t.normalized()*min(R[i][3],R[i][4])*.55)
        for k in range(n): F.append((i*n+(k+1)%n,i*n+k,q) if e==0 else (i*n+k,i*n+(k+1)%n,q))
    return V,F
def sm(R,n=4):
    """smooth ring list with Catmull-Rom"""
    o=[]
    for i in range(len(R)-1):
        p=[np.array(R[max(0,min(len(R)-1,i+k))],float) for k in(-1,0,1,2)]
        for j in range(n): u=j/n;o.append(tuple(p[1]+.5*u*(p[2]-p[0]+u*(2*p[0]-5*p[1]+4*p[2]-p[3]+u*(3*(p[1]-p[2])+p[3]-p[0])))))
    o.append(tuple(R[-1]));return o
def ell(c,r,rot=0,n=20,m=12):
    V=[];F=[];M=Matrix.Rotation(rot,3,'X')
    for j in range(1,m):
        for k in range(n): a=k*math.tau/n;b=j*math.pi/m;V.append(Vector(c)+M@Vector((r[0]*math.sin(b)*math.cos(a),r[1]*math.cos(b),r[2]*math.sin(b)*math.sin(a))))
    for j in range(m-2):
        for k in range(n): F.append((j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k))
    t=len(V);V+= [Vector(c)+M@Vector((0,r[1],0)),Vector(c)-M@Vector((0,r[1],0))]
    for k in range(n): F.append((k,t,(k+1)%n));F.append(((m-2)*n+k,(m-2)*n+(k+1)%n,t+1))
    return V,F
P=[]
P.append(ring_mesh(sm([(0,1.30,-.90,.09,.12),(0,1.31,-.80,.20,.23),(0,1.30,-.62,.265,.295),(0,1.27,-.40,.262,.295),(0,1.215,-.15,.262,.295),(0,1.185,.10,.265,.315),(0,1.205,.30,.25,.335),(0,1.25,.48,.225,.33),(0,1.28,.64,.175,.25),(0,1.28,.75,.10,.15)]),26))
P.append(ring_mesh(sm([(0,1.34,.38,.13,.28),(0,1.52,.62,.105,.235),(0,1.75,.83,.083,.185),(0,1.96,1.0,.072,.15),(0,2.08,1.09,.068,.115)]),22))
P.append(ring_mesh(sm([(0,2.13,1.07,.066,.08),(0,2.085,1.18,.094,.128),(0,2.0,1.28,.088,.122),(0,1.905,1.375,.066,.090),(0,1.82,1.46,.054,.068),(0,1.76,1.52,.056,.064),(0,1.725,1.555,.045,.045)]),22))
FL=[.17,1.22,.50],[.17,.93,.40],[.165,.53,.425],[.165,.19,.425],[.165,.07,.485]
HL=[.13,1.28,-.52],[.17,.96,-.44],[.165,.575,-.745],[.165,.2,-.705],[.165,.07,-.64]
for s in(1,-1):
    P.append(ell((s*.052,1.985,1.17),(.045,.105,.095),-.5));P.append(ell((s*.072,2.115,1.215),(.026,.026,.04),.7))
    P.append(ell((s*.15,1.22,.47),(.095,.27,.17),.35));P.append(ell((s*.145,1.2,-.60),(.135,.30,.25),-.15));P.append(ell((s*.075,1.12,.66),(.09,.14,.09)))
    P.append(ring_mesh(sm([(s*.165,1.05,.42,.085,.125),(s*.17,.92,.405,.072,.10),(s*.168,.76,.412,.056,.070),(s*.166,.62,.42,.045,.050),(s*.165,.53,.428,.047,.051),(s*.165,.45,.422,.037,.040),(s*.165,.33,.42,.028,.036),(s*.165,.24,.42,.029,.036),(s*.165,.19,.422,.036,.043),(s*.165,.135,.45,.029,.033),(s*.165,.085,.478,.040,.044)]),16))
    P.append(ring_mesh(sm([(s*.155,1.12,-.50,.125,.20),(s*.165,.95,-.475,.100,.155),(s*.168,.82,-.56,.076,.105),(s*.167,.69,-.67,.052,.068),(s*.165,.585,-.745,.048,.064),(s*.165,.49,-.742,.037,.047),(s*.165,.34,-.72,.030,.038),(s*.165,.25,-.71,.030,.038),(s*.165,.2,-.70,.038,.045),(s*.165,.14,-.67,.030,.034),(s*.165,.085,-.645,.041,.045)]),16))
V=[];F=[]
for v,f in P: b=len(V);V+=v;F+=[tuple(i+b for i in q) for q in f]
me=D.meshes.new('h');me.from_pydata(V,[],F);o=D.objects.new('h',me);S.collection.objects.link(o)
bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
def ap(o):
    dg=bpy.context.evaluated_depsgraph_get();dg.update();m=D.meshes.new_from_object(o.evaluated_get(dg),depsgraph=dg);o.modifiers.clear();o.data=m
m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=.0085;ap(o)
m=o.modifiers.new('s','SMOOTH');m.factor=.5;m.iterations=9;ap(o)
m=o.modifiers.new('d','DECIMATE');m.ratio=13000/max(1,len(o.data.polygons)*2);ap(o)
SO=.31;SH=.46
bm=bmesh.new();bm.from_mesh(o.data)
for y in(SO,SO+.006): bmesh.ops.bisect_plane(bm,geom=[g for g in list(bm.verts)+list(bm.edges)+list(bm.faces)],dist=1e-5,plane_co=(0,y,0),plane_no=(0,1,0))
bmesh.ops.triangulate(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free();o.data.update()
co=[v.co.copy() for v in o.data.vertices];no=[v.normal.copy() for v in o.data.vertices];fa=[tuple(p.vertices) for p in o.data.polygons];bv=BVHTree.FromPolygons(co,fa);print('body',len(co),len(fa))
# ---- bones
J=[[0,1.32,0],[0,1.36,.36],[0,1.44,.56],[0,2.07,1.07],[0,1.40,-.34],[0,1.48,-.84]];PAR=[-1,0,1,-9,0,4];LG=[]
for s,L,p in((1,FL,1),(-1,FL,1),(1,HL,4),(-1,HL,4)):
    LG.append(len(J))
    for i,q in enumerate(L): PAR.append(p if i==0 else len(J)-1);J.append([s*q[0],q[1],q[2]])
tl=len(J);J+=[[0,1.44,-.92],[0,1.18,-1.02],[0,.90,-1.06]];PAR+=[5,tl,tl+1];n2=len(J);J.append([0,1.74,.83]);PAR.append(2);PAR[3]=n2
seg=[(0,(0,1.3,-.28),(0,1.3,.24),.26),(1,(0,1.3,.32),(0,1.3,.62),.23),(2,J[2],J[n2],.13),(n2,J[n2],J[3],.09),(3,(0,2.09,1.12),(0,1.75,1.53),.08),(4,(0,1.32,-.42),(0,1.32,-.8),.24)]
for i,k in enumerate(LG):
    r=[.12,.085,.036,.032,.04] if i<2 else [.15,.10,.038,.032,.04]
    for j in range(4): seg.append((k+j,J[k+j],J[k+j+1],r[j]))
    seg.append((k+4,J[k+4],[J[k+4][0],0,J[k+4][2]+.02],.04))
def sd(p,a,b):
    a=Vector(a);b=Vector(b);d=b-a;t=max(0,min(1,(p-a).dot(d)/d.dot(d)));return (p-a-d*t).length
W=np.zeros((len(co),len(J)))
for i,p in enumerate(co):
    for b,a,c,r in seg:
        if b>=LG[0] and b<tl:
            sx=J[b][0]
            if p.x*sx<0: continue
        q=sd(p,a,c)/r
        if b in(2,n2,3) and p.z<.3: q+=2
        W[i,b]+=math.exp(-(q*1.9)**2)+1e-9
W/=W.sum(1,keepdims=True);nb=[set() for _ in co]
for f in fa:
    for a in range(3): nb[f[a]].update((f[a-1],f[(a+1)%3]))
E=np.array([(i,j) for i,s_ in enumerate(nb) for j in s_]);deg=np.bincount(E[:,0],minlength=len(co))[:,None]
for _ in range(14):
    A=np.zeros_like(W);np.add.at(A,E[:,0],W[E[:,1]]);W=W*.4+.6*A/np.maximum(deg,1)
# ---- output buffers
PAL=[];OV=[];ON=[];OC=[];OW=[];OI=[];OS=[]
def pal(c):
    if c not in PAL: PAL.append(c)
    return PAL.index(c)
COAT='#7a4323';DK='#4a2614';BK='#1d1412';WH='#f3efe6';HF='#2b211c'
def colour(p):
    if p.y<SO+.003 and abs(p.x)>.06 and not(p.x<0 and p.z>0): return WH
    if p.z>1.44 and p.y<1.90: return DK
    return COAT
def emit(V_,F_,c,w,sway=None,nrm=None):
    b=len(OV);N=nrm
    if N is None:
        N=[Vector() for _ in V_]
        for f in F_:
            q=(V_[f[1]]-V_[f[0]]).cross(V_[f[2]]-V_[f[0]])
            for i in f: N[i]+=q
    for i,p in enumerate(V_): OV.append(p);ON.append(N[i].normalized() if N[i].length>0 else Vector((0,1,0)));OC.append(pal(c(p) if callable(c) else c));OW.append(w(p,i) if callable(w) else w);OS.append(sway(p,i) if sway else 0)
    for f in F_:
        for j in range(1,len(f)-1): OI.append((b+f[0],b+f[j],b+f[j+1]))
emit(co,fa,colour,lambda p,i:sorted([(k,x) for k,x in enumerate(W[i])],key=lambda a:-a[1])[:4],None,no)
near=lambda p:(lambda h:sorted([(k,x) for k,x in enumerate(W[fa[h[2]][0]])],key=lambda a:-a[1])[:4])(bv.find_nearest(p))
hd=[(3,1)]
for k in LG: # hooves
    x,_,z=J[k+4];V_,F_=ring_mesh([(x,.004,z+.028,.057,.072),(x,.02,z+.028,.058,.073),(x,.085,z+.004,.045,.052),(x,.097,z,.043,.048)],18);emit(V_,F_,HF,[(k+4,1)])
def pt(d0,d1): h=bv.ray_cast(Vector(d0),(Vector(d1)-Vector(d0)).normalized());return h[0],h[1]
for s in(1,-1): # ears, eyes, nostrils
    V_=[];F_=[];b=Vector((s*.045,2.155,1.08));n=10
    for i in range(7):
        t=i/6;r=.032*math.sin(math.pi*(.22+.78*t))**.8*(1-t*.35)+.001;c=b+Vector((s*.030*t,.165*t,.012*t+.02*t*t))
        for k in range(n):
            a=k*math.tau/n;q=Vector((math.sin(a)*r,0,math.cos(a)*r*(.75 if math.cos(a)<0 else .15)));V_.append(c+q)
    for i in range(6):
        for k in range(n): F_.append((i*n+k,(i+1)*n+k,(i+1)*n+(k+1)%n,i*n+(k+1)%n)[::-1])
    emit(V_,F_,COAT,hd)
    q=[]
    for k in range(3): q.append(b+Vector((s*(.004+.010*k),.03+.055*k,.012+.006*k)))
    h=pt((s*.4,2.075,1.24),(0,2.075,1.225));e=h[0];eye=e
    V_,F_=ell(e-h[1]*.012,(.016,.022,.027),.5);emit(V_,F_,'#120b08',hd);V_,F_=ell(e+h[1]*.004+Vector((0,.008,.007)),(.004,.005,.005));emit(V_,F_,'#ffffff',hd)
    L_=[] # upper lid
    for k in range(9): a=lerp(-1.35,1.25,k/8);L_.append((0,e.y+.024*math.cos(a)+.004,e.z+.034*math.sin(a),0,0))
    V_=[];F_=[]
    for k,l in enumerate(L_):
        h=pt((s*.4,l[1],l[2]),(0,l[1],l[2]-.01));c=h[0] if h[0] else e;r=.0075*math.sin(math.pi*(k+.6)/9.2)+.001
        for j in range(6): a=j*math.tau/6;V_.append(c+h[1]*r*(.5+math.cos(a))+Vector((0,1,0))*r*math.sin(a))
    for k in range(8):
        for j in range(6): F_.append((k*6+j,k*6+(j+1)%6,(k+1)*6+(j+1)%6,(k+1)*6+j))
    emit(V_,F_,DK,hd)
    h=pt((s*.3,1.80,1.62),(0,1.775,1.50));V_,F_=ell(h[0]-h[1]*.006,(.010,.019,.012),.6);emit(V_,F_,'#120b08',hd)
    # mouth line
    V_=[];F_=[]
    for k in range(9):
        t=k/8;y=lerp(1.735,1.765,t);z=lerp(1.60,1.425,t);h=pt((s*.35,y,z-.02),(0,y,z-.055*(1-t)-.02));
        if h[0] is None: h=bv.find_nearest((s*.05,y,z))
        c=h[0];r=.0035*(1-t*.6)
        for j in range(5): a=j*math.tau/5;V_.append(c+h[1]*r*math.cos(a)*.7+Vector((0,1,.3))*r*math.sin(a))
    for k in range(8):
        for j in range(5): F_.append((k*5+j,k*5+(j+1)%5,(k+1)*5+(j+1)%5,(k+1)*5+j))
    emit(V_,F_,'#1a0f0c',hd)
# blaze, laid on the face
V_=[];F_=[];nu=6;nv=22
for j in range(nv+1):
    t=j/nv;c0=Vector((0,lerp(2.20,1.80,t),lerp(1.20,1.60,t)));w=.034*(1-.55*math.sin(math.pi*min(1,t*1.2))**2)*(ss(0,.12,t))+.004
    for i in range(nu+1): h=bv.ray_cast(c0+Vector((lerp(-w,w,i/nu),.18,.18)),Vector((0,-1,-1)).normalized());V_.append((h[0]+h[1]*.0025) if h[0] else V_[-1].copy())
for j in range(nv):
    for i in range(nu): a=j*(nu+1)+i;F_.append((a,a+nu+1,a+nu+2,a+1))
emit(V_,F_,WH,hd)
random.seed(5)
def lock(P0,r0,c,w,sway,flat=.45,seg=7,n=11,prof=None,side=(1,0,0)):
    """clump of hair along a curve"""
    P0=[Vector(p) for p in P0];pts=[]
    for i in range(n):
        t=i/(n-1)*(len(P0)-1);k=min(int(t),len(P0)-2);u=t-k;p=[P0[max(0,min(len(P0)-1,k+q))] for q in(-1,0,1,2)];pts.append(p[1]+.5*u*(p[2]-p[0]+u*(2*p[0]-5*p[1]+4*p[2]-p[3]+u*(3*(p[1]-p[2])+p[3]-p[0]))))
    V_=[];F_=[]
    for i,q in enumerate(pts):
        t=(pts[min(n-1,i+1)]-pts[max(0,i-1)]).normalized();u=(Vector(side)-t*Vector(side).dot(t)).normalized();v=t.cross(u);s=i/(n-1);r=(prof(s) if prof else r0*(math.sin(math.pi*min(1,.22+s*.5))*(1-s**2.4)+.02))
        for k in range(seg): a=k*math.tau/seg;V_.append(q+u*math.cos(a)*r*flat+v*math.sin(a)*r)
    for i in range(n-1):
        for k in range(seg): F_.append((i*seg+k,i*seg+(k+1)%seg,(i+1)*seg+(k+1)%seg,(i+1)*seg+k))
    emit(V_,F_,c,(lambda p,i:w(i//seg/(n-1))) if callable(w) else w,lambda p,i:sway*(i//seg/(n-1))**1.6)
for i in range(46): # mane, falls to the right with some flying up
    t=(i+.5)/46;z=lerp(.50,1.075,t**.95);h=bv.ray_cast(Vector((0,2.6,z-.35)),Vector((0,-1,.35)).normalized());p=h[0] or Vector((0,2.1,z));s=-1 if i%5 else 1;L=lerp(.24,.30,math.sin(t*3))+.05*random.random();j=random.uniform(-.03,.03)
    lock([p+Vector((0,-.02,.01)),p+Vector((s*.045,.022,-.03)),p+Vector((s*(.105+.02*random.random()),-.09,-.055+j)),p+Vector((s*(.12+.02*random.random()),-L,-.075+j*1.5))],.036,BK if i%3 else '#33231d',near(p),.42)
for i in range(7): # forelock
    a=(i-3)/3;p=Vector((a*.02,2.185,1.10));lock([p,p+Vector((a*.02,.02,.06)),p+Vector((a*.045,-.05,.13)),p+Vector((a*.05,-.14-.03*random.random(),.185))],.022,BK if i%2 else '#33231d',hd,.25)
for i in range(26): # tail
    a=random.uniform(-1,1);b=random.uniform(-1,1);L=random.uniform(.78,1.0);c=BK if i%3 else '#33231d'
    def tw(s): y=1.44-s*.95;k=[(5,ss(.10,0,s)),(tl,ss(0,.08,s)*(1-ss(.22,.38,s))),(tl+1,ss(.22,.38,s)*(1-ss(.5,.68,s))),(tl+2,ss(.5,.68,s))];return k
    lock([(a*.018,1.50,-.83),(a*.035,1.49,-.93+b*.015),(a*.055,1.32,-1.02+b*.03),(a*.075,1.05,-1.06+b*.05),(a*.06,1.46-L,-1.05+b*.05)],.046,c,tw,.30,n=15,prof=lambda s:.045*(.35+1.0*math.sin(math.pi*min(1,s*.62+.12)))*(1-s**5)+.001)
# ---- tack: cloth, saddle, girth, bridle
BL='#1744a0';RD='#d02334';LE='#3b2115';LD='#24130c'
def lay(u,v,rows,z0,z1,a0,a1,off,edge):
    V_=[];F_=[]
    for j in range(rows+1):
        z=lerp(z0(u),z1(u),j/rows)
    return V_,F_
def drape_patch(zf,af,c,th=.010,nu=26,nv=14,w=None):
    """a pad wrapped over the back: angle from the spine by u, along the back by v"""
    V_=[];F_=[]
    for lay_ in(1,0):
        for j in range(nv+1):
            for i in range(nu+1):
                u=i/nu*2-1;v=j/nv;z=zf(u,v);a=af(u,v)*u;ce=Vector((0,1.20,z));d=Vector((math.sin(a),math.cos(a),0));h=bv.ray_cast(ce+d*.8,-d);e=min(min(i,nu-i)/1.5,min(j,nv-j)/1.5,1);V_.append(h[0]+h[1]*(.004+(th*e if lay_ else 0)))
    M_=(nu+1)*(nv+1)
    for q in range(2):
        for j in range(nv):
            for i in range(nu): a=q*M_+j*(nu+1)+i;f=(a,a+1,a+nu+2,a+nu+1);F_.append(f[::-1] if q==0 else f)
    emit(V_,F_,c,lambda p,i:near(p))
drape_patch(lambda u,v:lerp(-.36,.27,v)+.03*abs(u)*(v-.5),lambda u,v:1.28,lambda p:RD if (abs(p.x)>.0 and (p.z<-.335 or p.z>.245 or p.y<1.235)) else BL,.012,30,20)
drape_patch(lambda u,v:lerp(-.23,.20,v)+.10*max(0,abs(u)-.35)*(1),lambda u,v:1.22-.0*v,LE,.024,26,14)
def sad(p): return near(p)
V_,F_=ring_mesh(sm([(0,1.565,-.27,.06,.018),(0,1.60,-.24,.115,.030),(0,1.572,-.14,.115,.034),(0,1.553,-.02,.095,.034),(0,1.572,.09,.085,.034),(0,1.612,.16,.055,.022),(0,1.60,.185,.03,.012)]),20);emit(V_,F_,LD,[(0,1)])
def strap(pts,r,c,w,closed=False,flat=.4):
    n=len(pts);V_=[];F_=[]
    for i,(p,nn) in enumerate(pts):
        t=((pts[(i+1)%n][0] if closed or i<n-1 else p)-(pts[i-1][0] if closed or i>0 else p)).normalized();b=t.cross(nn).normalized()
        for k in range(6): a=k*math.tau/6;V_.append(p+nn*(math.cos(a)*r*flat+r*flat)+b*math.sin(a)*r)
    for i in range(n if closed else n-1):
        for k in range(6): F_.append((i*6+k,((i+1)%n)*6+k,((i+1)%n)*6+(k+1)%6,i*6+(k+1)%6))
    emit(V_,F_,c,w)
def loop(ce,ax,up,n=40,a0=0,a1=math.tau,lift=.002):
    ax=Vector(ax).normalized();up=Vector(up).normalized();sd_=ax.cross(up);o_=[]
    for i in range(n):
        a=lerp(a0,a1,i/(n if a1-a0>6.2 else n-1));d=up*math.cos(a)+sd_*math.sin(a);h=bv.ray_cast(Vector(ce)+d*.7,-d);
        if h[0]: o_.append((h[0]+h[1]*lift,h[1]))
    return o_
strap(loop((0,1.18,.12),(0,0,1),(0,1,0),40,1.15,math.tau-1.15,.008),.028,LD,lambda p,i:near(p))
strap(loop((0,1.84,1.44),(0,-.70,.71),(0,.71,.70),28),.0085,LD,hd,True);strap(loop((0,1.99,1.22),(0,-.35,.94),(0,.94,.35),34),.0085,LD,hd,True)
strap(loop((0,2.075,1.16),(0,-.75,.66),(0,.66,.75),30,-1.9,1.9),.0085,LD,hd)
bits=[]
for s in(1,-1):
    a=pt((s*.4,2.12,1.10),(0,2.1,1.11));P_=[]
    for k in range(10):
        t=k/9;y=lerp(2.14,1.775,t);z=lerp(1.115,1.43,t);h=pt((s*.4,y,z),(0,y,z));P_.append((h[0]+h[1]*.002,h[1]))
    strap(P_,.0085,LD,hd);b=P_[-1][0];bits.append([round(x,4) for x in b]);V_=[];F_=[]
    for i in range(16):
        a=i*math.tau/16
        for k in range(6): q=k*math.tau/6;V_.append(b+Vector((s*(.006+.004*math.cos(q)),math.sin(a)*(.022+.004*math.sin(q)),math.cos(a)*(.022+.004*math.sin(q)))))
    for i in range(16):
        for k in range(6): F_.append((i*6+k,i*6+(k+1)%6,((i+1)%16)*6+(k+1)%6,((i+1)%16)*6+k)[::s])
    emit(V_,F_,'#d8dde2',hd)
    # stirrup leather and iron
    P_=[]
    for k in range(6): y=lerp(1.46,1.16,k/5);h=pt((s*.6,y,.05),(0,y,.05));P_.append((h[0]+h[1]*.026,h[1]))
    strap(P_,.012,LD,[(0,1)]);c=P_[-1][0]+Vector((s*.02,-.05,0));V_=[];F_=[]
    for i in range(18):
        a=i*math.tau/18
        for k in range(6): q=k*math.tau/6;V_.append(c+Vector((s*.02*math.sin(q)*1.0,max(-.045,math.cos(a)*(.058+.006*math.cos(q))),math.sin(a)*(.048+.006*math.cos(q)))))
    for i in range(18):
        for k in range(6): F_.append((i*6+k,i*6+(k+1)%6,((i+1)%18)*6+(k+1)%6,((i+1)%18)*6+k)[::-s])
    emit(V_,F_,'#d8dde2',[(0,1)])
# ---- write
b=bytearray()
def put(a):
    while len(b)%4: b.append(0)
    q=len(b);b.extend(a.tobytes());return q
P_=np.array([list(p) for p in OV],np.float32);lo=P_.min(0);sp=float((P_.max(0)-lo).max());I=np.array(OI,np.uint32).ravel();SI=[];SW=[]
for w in OW:
    w=[(int(k),float(x)) for k,x in w if x>.004][:4] or [(0,1.)];t=sum(x for _,x in w);w=w+[(0,0)]*(4-len(w));SI.append([k for k,_ in w]);SW.append([x/t for _,x in w])
h=dict(nv=len(P_),lo=[round(float(x),5) for x in lo],sp=round(sp,6),pos=put(np.round((P_-lo)/sp*65535).astype(np.uint16)),nor=put(np.round(np.array([list(n) for n in ON],np.float32)*127).astype(np.int8)),ni=len(I),ix=put(I.astype(np.uint16) if len(P_)<65536 else I),i32=len(P_)>=65536,si=put(np.array(SI,np.uint8)),sw=put(np.round(np.array(SW)*255).astype(np.uint8)),sy=put(np.round(np.clip(OS,0,1)*np.float32(255)).astype(np.uint8)),ci=put(np.array(OC,np.uint8)),pal=PAL)
H=dict(id='horse',bones=[str(i) for i in range(len(J))],par=PAR,J=[[round(x,4) for x in j] for j in J],bind=[[1,0,0,0,1,0,0,0,1]+j for j in J],L=LG,tl=tl,n2=n2,bits=bits,meshes={'body':h})
hd_=json.dumps(H,separators=(',',':')).encode();hd_+=b' '*((4-len(hd_)%4)%4);raw=len(hd_).to_bytes(4,'little')+hd_+bytes(b)
open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'2026','cast','')+'horse.js','w').write(f"CAST.horse='{base64.b64encode(raw).decode()}';\n");print('WROTE horse',len(P_),len(I)//3,len(raw)//1024,'KB')
