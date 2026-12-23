"""Bevelled props and sets modelled in Blender, exported as palette-coloured meshes (page axes: x right, y up, z towards camera)."""
import bpy,bmesh,math,json,base64,sys,os,numpy as np,random
from mathutils import Vector,Matrix,Euler
S=bpy.context.scene;D=bpy.data;OUT=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'2026','cast','')
for o in list(D.objects): D.objects.remove(o)
OBJ=[];CUR=['main']
def grp(n): CUR[0]=n
def J(v): return Vector((v[0],-v[2],v[1]))  # page -> blender
def reg(me,col,loc=(0,0,0),rot=(0,0,0),bev=.01,seg=2,sub=0,ang=35):
    o=D.objects.new('p',me);S.collection.objects.link(o);o.matrix_world=Matrix.Translation(J(loc))@(Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)))@Euler(rot,'XYZ').to_matrix().to_4x4()@Matrix(((1,0,0,0),(0,0,1,0),(0,-1,0,0),(0,0,0,1))))
    if sub: m=o.modifiers.new('s','SUBSURF');m.levels=sub
    if bev: m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=seg;m.limit_method='ANGLE';m.angle_limit=math.radians(ang)
    for p in me.polygons: p.use_smooth=True
    OBJ.append((o,col,CUR[0],bool(bev)));return o
def box(w,h,d,col,loc=(0,0,0),rot=(0,0,0),bev=.012,seg=2):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=(w,d,h),verts=bm.verts);me=D.meshes.new('b');bm.to_mesh(me);return reg(me,col,loc,rot,min(bev,w*.45,h*.45,d*.45),seg)
def lathe(prof,col,loc=(0,0,0),rot=(0,0,0),n=28,a0=0,a1=math.tau,sx=1,sz=1):
    full=abs(a1-a0-math.tau)<1e-6;V=[];F=[];m=n if full else n+1
    for r,y in prof:
        for i in range(m): a=a0+(a1-a0)*i/n;V.append((max(r,1e-4)*math.cos(a)*sx,-max(r,1e-4)*math.sin(a)*sz,y))
    for j in range(len(prof)-1):
        for i in range(n): b=(i+1)%m if full else i+1;F.append((j*m+i,(j+1)*m+i,(j+1)*m+b,j*m+b))
    me=D.meshes.new('l');me.from_pydata(V,[],F);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);return reg(me,col,loc,rot,0)
def cyl(r0,r1,h,col,loc=(0,0,0),rot=(0,0,0),n=24,b=.006): b=min(b,h*.4,max(r0,r1)*.4);return lathe([(0,-h/2),(max(r0-b,0),-h/2),(r0,-h/2+b),(r1,h/2-b),(max(r1-b,0),h/2),(0,h/2)],col,loc,rot,n)
def tube(pts,r,col,n=10,res=6,closed=False):
    P=[J(p) for p in pts];
    if len(P)>2 and res:
        Q=[]
        for i in range(len(P)-(0 if closed else 1)):
            a,b,c,d=(P[(i-1)%len(P)] if closed or i>0 else P[0]),P[i],P[(i+1)%len(P)],(P[(i+2)%len(P)] if closed or i+2<len(P) else P[-1])
            for k in range(res): t=k/res;Q.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
        P=Q+([] if closed else [P[-1]])
    V=[];F=[];m=len(P);up=Vector((0,0,1))
    for i,p in enumerate(P):
        t=((P[(i+1)%m]-P[i-1]) if closed or 0<i<m-1 else (P[1]-P[0] if i==0 else P[-1]-P[-2])).normalized();x=t.cross(up)
        if x.length<.05: x=t.cross(Vector((1,0,0)))
        x.normalize();y=x.cross(t);k=r(i/(m-1)) if callable(r) else r
        for j in range(n): a=j*math.tau/n;V.append(p+x*math.cos(a)*k+y*math.sin(a)*k)
    for i in range(m if closed else m-1):
        for j in range(n): a,b=i*n+j,i*n+(j+1)%n;c=((i+1)%m)*n;F.append((a,b,c+(j+1)%n,c+j))
    if not closed: F+=[tuple(range(n))[::-1],tuple((m-1)*n+j for j in range(n))]
    me=D.meshes.new('t');me.from_pydata(V,[],F);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);return reg(me,col,(0,0,0),(0,0,0),0)
def write(id):
    dg=bpy.context.evaluated_depsgraph_get();G={}
    for o,col,g,flat in OBJ:
        e=o.evaluated_get(dg);me=e.to_mesh();M=G.setdefault(g,dict(V=[],N=[],C=[],I=[],pal=[]))
        if col not in M['pal']: M['pal'].append(col)
        ci=M['pal'].index(col);mw=e.matrix_world;nm=mw.to_3x3().inverted().transposed();me.calc_loop_triangles();co=[mw@v.co for v in me.vertices]
        # split normals only where faces meet sharply
        if hasattr(me,'corner_normals'): cn=[Vector(c.vector) for c in me.corner_normals]
        key={}
        big={}
        for p in me.polygons:
            for l in p.loop_indices:
                v=me.loops[l].vertex_index;big.setdefault(v,Vector());big[v]+=p.normal*p.area
        for t in me.loop_triangles:
            ix=[]
            for v,l in zip(t.vertices,t.loops):
                n=(nm@big[v]).normalized();k=v
                if k not in key: key[k]=len(M['V']);M['V'].append(co[v]);M['N'].append(n);M['C'].append(ci)
                ix.append(key[k])
            M['I'].append(ix)
    b=bytearray();H=dict(id=id,bones=[],par=[],off=[],bind=[],meshes={})
    def put(a):
        while len(b)%4: b.append(0)
        q=len(b);b.extend(a.tobytes());return q
    for g,M in G.items():
        P=np.array([[v.x,v.z,-v.y] for v in M['V']],np.float32);N=np.array([[v.x,v.z,-v.y] for v in M['N']],np.float32);lo=P.min(0);sp=float((P.max(0)-lo).max());I=np.array(M['I'],np.uint32).ravel();big=len(P)>65535
        H['meshes'][g]=dict(nv=len(P),lo=[round(float(x),5) for x in lo],sp=round(sp,6),pos=put(np.round((P-lo)/sp*65535).astype(np.uint16)),nor=put(np.round(N*127).astype(np.int8)),ni=len(I),ix=put(I if big else I.astype(np.uint16)),i32=big,ci=put(np.array(M['C'],np.uint8)),pal=M['pal'])
    hd=json.dumps(H,separators=(',',':')).encode();hd+=b' '*((4-len(hd)%4)%4);p=OUT+id+'.js';open(p,'w').write(f"CAST.{id}='{base64.b64encode(len(hd).to_bytes(4,'little')+hd+bytes(b)).decode()}';\n");print('WROTE',p,os.path.getsize(p)//1024,'KB',{k:(m['nv'],m['ni']//3) for k,m in H['meshes'].items()})
