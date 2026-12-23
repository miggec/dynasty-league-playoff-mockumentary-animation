import bpy,json,math,sys,os,time,numpy as np
from mathutils import Vector
S=bpy.context.scene;D=bpy.data
for o in list(D.objects): D.objects.remove(o)
W=os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','');ld=lambda n:json.load(open(W+'pose/'+n+'.json'));bl=lambda a:np.stack([a[:,0],-a[:,2],a[:,1]],1);pg=lambda a:np.stack([a[:,0],a[:,2],-a[:,1]],1)
ss=lambda a,b,t:(lambda t:t*t*(3-2*t))(max(0,min(1,(t-a)/(b-a))))
d=ld('patient');Vb=bl(np.array(d['V']).reshape(-1,3));F=np.array(d['I']).reshape(-1,3);SL=.9
from mathutils.bvhtree import BVHTree
import bmesh
NB=d['nb'];BF=F[(F<NB).all(1)]
def hull():
    bm=bmesh.new();[bm.verts.new(v) for v in Vb[NB:]];q=bmesh.ops.convex_hull(bm,input=bm.verts);bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bmesh.ops.triangulate(bm,faces=bm.faces);bmesh.ops.subdivide_edges(bm,edges=[e for e in bm.edges if e.calc_length()>.05],cuts=1);bmesh.ops.triangulate(bm,faces=bm.faces);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.verts.index_update();V=[tuple(v.co) for v in bm.verts];G=[tuple(v.index for v in f.verts) for f in bm.faces];return np.array(V),G
HV,HF=None,None
# loose hair and goggles make a bad collider: keep body, head and cap
NX,NZ=60,54;X0,X1=-.52,.98;Z0,Z1=-.70,.64
def mesh(n,V,F): me=D.meshes.new(n);me.from_pydata([tuple(v) for v in V],[],[tuple(int(i) for i in f) for f in F]);me.update();o=D.objects.new(n,me);S.collection.objects.link(o);return o
def solid(o,t=.007,fr=12): o.modifiers.new('c','COLLISION');o.collision.thickness_outer=t;o.collision.cloth_friction=fr;o.collision.damping=.3;return o
def world(body): 
    for o in list(D.objects): D.objects.remove(o)
    b=solid(mesh('body',body[:NB],BF)) if body is not None else None;bpy.ops.mesh.primitive_cube_add(size=1);c=bpy.context.object;c.scale=(2.27,.84,.12);c.location=(0,0,SL-.005-.0);c.location.z=.925-.06;bpy.ops.object.transform_apply(scale=True,location=True);solid(c);return b
FA=[(j*(NX+1)+i,j*(NX+1)+i+1,(j+1)*(NX+1)+i+1,(j+1)*(NX+1)+i) for j in range(NZ) for i in range(NX)]
def cloth(V,pins=None,path=None,frames=40,rest=None,ss_q=8,anim=None,fric=5,gone=False):
    body=world(None if gone else Vb);o=mesh('sheet',V,FA)
    for p in o.data.polygons: p.use_smooth=True
    if rest is not None:
        o.shape_key_add(name='Basis');k=o.shape_key_add(name='rest');k.data.foreach_set('co',np.asarray(rest,np.float32).ravel());k.value=0
    m=o.modifiers.new('cl','CLOTH');q=m.settings;q.quality=ss_q;q.mass=.3;q.tension_stiffness=q.compression_stiffness=25;q.shear_stiffness=8;q.bending_stiffness=.12;q.air_damping=1.5;q.tension_damping=q.compression_damping=8
    if rest is not None: q.rest_shape_key=k
    c=m.collision_settings;c.distance_min=.006;c.collision_quality=4;c.use_self_collision=True;c.self_distance_min=.005;c.friction=fric
    if pins:
        g=o.vertex_groups.new(name='pin');[g.add([i],w,'REPLACE') for i,w in pins.items()];q.vertex_group_mass='pin';q.pin_stiffness=5
    m.point_cache.frame_start=1;m.point_cache.frame_end=frames;S.frame_start=1;S.frame_end=frames;out=[];t=time.time();base=np.array(V,np.float32)
    if pins and path:
        if o.data.shape_keys is None: o.shape_key_add(name='Basis')
        for f in range(1,frames+1,2):
            P=base.copy()
            for i in pins: P[i]=path(base[i],(f-1)/(frames-1))
            sk=o.shape_key_add(name=f'p{f}');sk.data.foreach_set('co',P.ravel());sk.value=0
            for ff,v in((f-2,0),(f,1),(f+2,0)): sk.value=v;sk.keyframe_insert('value',frame=ff)
        ac=o.data.shape_keys.animation_data.action
        for fc in (ac.fcurves if hasattr(ac,'fcurves') else [x for l in ac.layers for st in l.strips for cb in st.channelbags for x in cb.fcurves]):
            for kp in fc.keyframe_points: kp.interpolation='LINEAR'
    if anim:
        body.shape_key_add(name='Basis');n=len(anim)
        for j in range(1,n):
            sk=body.shape_key_add(name=f'a{j}');sk.data.foreach_set('co',np.asarray(anim[j][:NB],np.float32).ravel());f=1+j*(frames*.7)/(n-1);st=(frames*.7)/(n-1)
            for ff,v in((f-st,0),(f,1))+(((f+st,0),) if j<n-1 else ()): sk.value=v;sk.keyframe_insert('value',frame=ff)
        ac=body.data.shape_keys.animation_data.action
        for fc in (ac.fcurves if hasattr(ac,'fcurves') else [x for l in ac.layers for st in l.strips for cb in st.channelbags for x in cb.fcurves]):
            for kp in fc.keyframe_points: kp.interpolation='LINEAR'
    for f in range(1,frames+1):
        S.frame_set(f);e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());a=np.empty(len(e.data.vertices)*3,np.float32);e.data.vertices.foreach_get('co',a);out.append(a.reshape(-1,3))
    print('sim',frames,round(time.time()-t,1),'y',out[-1][:,2].min(),out[-1][:,2].max());sys.stdout.flush();return out
flat=np.array([[X0+(X1-X0)*i/NX,-(Z0+(Z1-Z0)*j/NZ),1.62+.012*math.sin(i*.9)+.010*math.sin(j*1.1+i*.3)] for j in range(NZ+1) for i in range(NX+1)],np.float32)

import base64
A=cloth(flat,frames=75)[-1];C=np.array(cloth(A,frames=40,rest=flat,gone=True));A=A.copy()
T=BVHTree.FromPolygons(Vb.tolist(),F.tolist())
for it in range(3):
    for k,v in enumerate(A):
        h,n,_,dd=T.find_nearest(Vector(v),.03)
        if h is not None and (Vector(v)-h).dot(n)<.0055: A[k]=h+n*.0065
print('crossing',len(BVHTree.FromPolygons(A.tolist(),FA).overlap(T)))
C[0]=A;C=np.concatenate([C[:-1:2],C[-1:]]);P=np.stack([C[...,0],C[...,2],-C[...,1]],-1);lo=P.reshape(-1,3).min(0);sp=float((P.reshape(-1,3).max(0)-lo).max());Q=np.round((P-lo)/sp*65535).astype(np.uint16)
d=dict(nx=NX,nz=NZ,lo=[round(float(x),5) for x in lo],sp=round(sp,6),clips=dict(drop=[0,len(C)]),b=base64.b64encode(Q.tobytes()).decode())
p=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'2026','cast','')+'patient.js';open(p,'w').write('const PSHEET='+json.dumps(d,separators=(',',':'))+';\n');print(os.path.getsize(p)//1024,'KB',lo,P.reshape(-1,3).max(0));sys.stdout.flush();os._exit(0)
