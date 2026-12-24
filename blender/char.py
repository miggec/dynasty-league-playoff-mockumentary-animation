"""Build a character in Blender (MakeHuman body, simulated clothes, clumped hair) and write it out for the web page."""
import os
from hum import *
import bmesh,random,json,base64,numpy as np
from mathutils.bvhtree import BVHTree
from mathutils import noise
S=bpy.context.scene;D=bpy.data
OUT=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'2026','cast','');os.makedirs(OUT,exist_ok=True)
lerp=lambda a,b,t:a+(b-a)*t
clamp=lambda v,a=0.,b=1.:max(a,min(b,v))
def ss(a,b,t): t=clamp((t-a)/(b-a));return t*t*(3-2*t)
def link(o): S.collection.objects.link(o);return o
BN=['hips','spine','chest','neck','head','armL','foreL','handL','f1L','f2L','thL','armR','foreR','handR','f1R','f2R','thR','legL','shinL','footL','legR','shinR','footR']
PAR=[-1,0,1,2,3,2,5,6,7,8,7,2,11,12,13,14,13,0,17,18,0,20,21]
for s in 'LR':
    for n,p in (('clav','chest'),('uarm','chest'),('fore1','arm'),('thb','th'),('thc','thb'),('leg1','hips')):
        BN.append(n+s);PAR.append(BN.index(p if p in BN else p+s))
    for f in 'impk':
        for i,c in enumerate('abc'): BN.append(f+c+s);PAR.append(BN.index('hand'+s) if i==0 else BN.index(f+'abc'[i-1]+s))
BI={n:i for i,n in enumerate(BN)}
MAP={'root':'hips','spine05':'hips','spine04':'spine','spine03':'spine','spine02':'chest','spine01':'chest','neck01':'neck','neck02':'neck','neck03':('neck','head')}
def mapb(n):
    if n in MAP: return MAP[n]
    b,_,s=n.partition('.')
    if s in('L','R'):
        if b=='pelvis': return 'hips'
        if b=='breast': return 'chest'
        if b in('clavicle','shoulder01'): return 'clav'+s
        d={'upperarm01':'uarm','upperarm02':'arm','lowerarm01':'fore1','lowerarm02':'fore','wrist':'hand','upperleg01':'leg1','upperleg02':'leg','lowerleg01':'shin','lowerleg02':'shin','foot':'foot'}
        if b in d: return d[b]+s
        if b.startswith('metacarpal'): return 'hand'+s
        if b.startswith('toe'): return 'foot'+s
        if b.startswith('finger'):
            f,j=b[6:].split('-');f=int(f);j=int(j)
            return (['th','thb','thc'][j-1] if f==1 else 'impk'[f-2]+'abc'[j-1])+s
    return 'head'
js=lambda v:Vector((v[0],v[2],-v[1]))
def arc(a,b): return a.normalized().rotation_difference(b.normalized()).to_matrix()
def basis(y,z):
    y=y.normalized();z=(z-y*z.dot(y)).normalized();x=y.cross(z);return Matrix((x,y,z)).transposed()
OLD={'closeL','closeR','wide','brow','worry','up','open','smile','sad','grit','purse','snarl'}
RICH={'georgeB','offb','offs','offc','offd','offe'}  # close-up faces: one shape per muscle, left and right apart
class Char:
    def rich(c,deltas):
        X=np.array([tuple(p) for p in c.co],np.float32);sd={'L':np.clip((X[:,0]+.011)/.022,0,1),'R':np.clip((.011-X[:,0])/.022,0,1)};sd={k:(v*v*(3-2*v))[:,None] for k,v in sd.items()};one=lambda n,k=1.:deltas([(n,k)]);d=c.delta
        lips=np.array([any(n in g for n in('lips',)) for g in c.grp]);lc=X[lips].mean(0);nl=lambda n:{'L':n.replace('*','left'),'R':n.replace('*','right')}
        for s in 'LR':
            for k,n in (('browDn','eyebrows-*-down'),('browIn','eyebrows-*-inner-up'),('browOut','eyebrows-*-extern-up'),('squint','eye-*-slit')): d[k+s]=one(nl(n)[s])
        ur,co,dp,rt=one('mouth-upward-retraction'),one('mouth-corner-puller'),one('mouth-depression'),one('mouth-retraction')
        for s in 'LR': d['sneer'+s]=one(nl('nose-*-elevation')[s])+ur*sd[s]*.9;d['corn'+s]=co*sd[s];d['down'+s]=dp*sd[s];d['stretch'+s]=rt*sd[s]
        d['pinch']=one('nose-compression');d['flare']=one('nose-left-dilatation')+one('nose-right-dilatation');d['press']=one('mouth-compression');d['evert']=one('mouth-eversion');d['chin']=one('mouth-elevation');d['prot']=one('mouth-protusion');d['part']=one('mouth-part-later');d['neck']=one('neck-platysma')
        jw=np.linalg.norm(d['open'],axis=1);jw=np.clip(jw/np.percentile(jw[jw>1e-4],92),0,1)[:,None]
        d['jawS']=jw*np.array([[.0075,0,0]],np.float32);d['jawF']=jw*np.array([[0,-.008,.0015]],np.float32)
        no=np.array([tuple(n) for n in c.no],np.float32)
        for s,q in(('L',1),('R',-1)): r=np.linalg.norm((X-(lc+np.array([q*.031,.012,.008],np.float32)))/np.array([.020,.030,.022]),axis=1);d['puff'+s]=(np.exp(-r*r*1.1)*.0085)[:,None]*no*(jw*.0+1)
        for k in d: d[k]=d[k].astype(np.float32)
    def __init__(c,id,macro,targets,expr=1.0,neckcut=None):
        clear();c.id=id;t={}
        for k,v in targets.items():
            if '*' in k:
                for s in 'lr': t[k.replace('*',s)]=v
            else: t[k]=v
        for k in t: assert os.path.exists(os.path.join(TR,k+'.target.gz')),k
        m=dict(gender=1.0,age=.5,muscle=.5,weight=.5,height=.5,proportions=.6,caucasian=1.0,african=0.,asian=0.);m.update(macro)
        c.b,c.r=human(id,m,t);b,r=c.b,c.r;TS.bake_targets(b)
        gi={g.index:g.name for g in b.vertex_groups};c.gn=gi;me=b.data
        c.co=[v.co.copy() for v in me.vertices];c.grp=[{gi[q.group]:q.weight for q in v.groups} for v in me.vertices];c.no=[v.normal.copy() for v in me.vertices]
        c.w=[]
        for g in c.grp:
            d={}
            for n,w in g.items():
                if n in r.data.bones:
                    k=mapb(n)
                    for q,f in ((k,1),) if isinstance(k,str) else ((k[0],.5),(k[1],.5)): d[q]=d.get(q,0)+w*f
            c.w.append(d)
        c.polys=[tuple(p.vertices) for p in me.polygons]
        body=[all('body' in c.grp[i] for i in p) for p in c.polys];c.bodyp=[p for p,k in zip(c.polys,body) if k]
        c.bv=BVHTree.FromPolygons(c.co,c.bodyp);c.zmin=min(c.co[i].z for p in c.bodyp for i in p)
        # expression deltas, measured one target at a time
        c.delta={}
        def deltas(names):
            if b.data.shape_keys: b.shape_key_clear()
            out=np.zeros((len(me.vertices),3),np.float32)
            for n,k in names:
                TS.load_target(b,os.path.join(TR,'expression/units/caucasian',n+'.target.gz'),weight=1)
            kb=b.data.shape_keys.key_blocks;base=np.empty(len(me.vertices)*3,np.float32);kb[0].data.foreach_get('co',base);i=0
            for q in list(kb)[1:]:
                a=np.empty_like(base);q.data.foreach_get('co',a);out+=((a-base)*names[i][1]).reshape(-1,3);i+=1
            b.shape_key_clear();return out
        L=lambda n:[(n.replace('*','left'),1),(n.replace('*','right'),1)]
        for nm,ls in {'closeL':[('eye-left-closure',1)],'closeR':[('eye-right-closure',1)],'wide':L('eye-*-opened-up'),'brow':L('eyebrows-*-down')+[('nose-compression',.6)],'worry':L('eyebrows-*-inner-up'),'up':L('eyebrows-*-up'),'open':[('mouth-open',1)],'smile':[('mouth-corner-puller',1)],'sad':[('mouth-depression',1),('mouth-depression-retraction',.5)],'grit':[('mouth-retraction',.8),('mouth-parling',.0),('mouth-part-later',1)],'purse':[('mouth-pursing',1),('mouth-protusion',.5)],'snarl':[('mouth-upward-retraction',1),('nose-left-elevation',.7),('nose-right-elevation',.7)]}.items(): c.delta[nm]=deltas(ls)
        if id in RICH: c.rich(deltas)
        c.joints();c.gap=.006;c.parts=[];c.meta={'id':id}
    def h(c,n): return c.r.data.bones[n].head_local.copy()
    def joints(c):
        J={}
        J['hips']=(c.h('upperleg01.L')+c.h('upperleg01.R'))/2+Vector((0,0,.035));J['spine']=c.h('spine04');J['chest']=c.h('spine02');J['neck']=c.h('neck01');J['head']=c.h('head');J['spine'].x=J['chest'].x=J['neck'].x=J['head'].x=0
        for s in 'LR':
            q=lambda n:c.h(n+'.'+s);J['clav'+s]=q('clavicle');J['arm'+s]=J['uarm'+s]=q('upperarm01');J['fore'+s]=J['fore1'+s]=q('lowerarm01');J['hand'+s]=q('wrist')
            for f,k in zip('impk',(2,3,4,5)):
                for a,i in zip('abc',(1,2,3)): J[f+a+s]=q(f'finger{k}-{i}')
            J['th'+s],J['thb'+s],J['thc'+s]=q('finger1-1'),q('finger1-2'),q('finger1-3');J['f1'+s]=(J['ia'+s]+J['ma'+s]+J['pa'+s]+J['ka'+s])/4;J['f2'+s]=(J['ib'+s]+J['mb'+s]+J['pb'+s]+J['kb'+s])/4
            J['leg'+s]=J['leg1'+s]=q('upperleg01');J['shin'+s]=q('lowerleg01');J['foot'+s]=q('foot')
        J={k:js(v-Vector((0,0,c.zmin))) for k,v in J.items()};I=Matrix.Identity(3);R={k:I for k in BN};dn=Vector((0,-1,0));tl=lambda n:js(c.r.data.bones[n].tail_local-Vector((0,0,c.zmin)))
        for s in 'LR':
            Ra=arc(dn,J['fore'+s]-J['arm'+s]);da=J['fore'+s]-J['arm'+s];df=J['hand'+s]-J['fore'+s];Rf=arc(da,df)@Ra
            zh=J['ia'+s]-J['ka'+s];dh=J['f1'+s]-J['hand'+s];Rh=basis(-dh,zh)
            # spread the wrist's twist between forearm and hand
            loc=Rf.transposed()@(zh-df.normalized()*zh.dot(df.normalized()));tw=math.atan2(loc.x,loc.z);c.meta_tw=tw
            Rf=Rf@Matrix.Rotation(tw*.8,3,'Y');Ra2=Ra@Matrix.Rotation(tw*.25,3,'Y')
            R['arm'+s]=Ra2;R['uarm'+s]=Ra2;R['fore'+s]=Rf;R['fore1'+s]=arc(da,df)@Ra@Matrix.Rotation(tw*.5,3,'Y');R['hand'+s]=Rh;print('twist',s,round(math.degrees(tw)))
            for f,k in zip('impk',(2,3,4,5)):
                P=[J[f+'a'+s],J[f+'b'+s],J[f+'c'+s],tl(f'finger{k}-3.'+s)]
                for i,a in enumerate('abc'): R[f+a+s]=basis(P[i]-P[i+1],zh)
            R['f1'+s]=basis(J['f1'+s]-J['f2'+s],zh);R['f2'+s]=R['f1'+s]
            P=[J['th'+s],J['thb'+s],J['thc'+s],tl('finger1-3.'+s)];nrm=Rh@Vector((1 if s=='L' else -1,0,0))
            for i,a in enumerate(('th','thb','thc')): R[a+s]=basis(P[i]-P[i+1],zh)
            dt=J['shin'+s]-J['leg'+s];ds=J['foot'+s]-J['shin'+s];R['leg'+s]=R['leg1'+s]=arc(dn,dt);R['shin'+s]=arc(dt,ds)@R['leg'+s]
        LT=(J['shinL']-J['legL']).length;LS=(J['footL']-J['shinL']).length;hip=J['footL'].y+LT+LS+(J['hips'].y-J['legL'].y);c.J=J;c.R=R;c.unit=hip/1.02
    # ---- meshes ----
    def raw(c,sel): return [p for p in c.polys if all(sel(i) for i in p)]
    def peel(c,name,groups,sel,sub=0,off=None):
        """take part of the MakeHuman mesh, optionally subdivided; keeps skeleton weights"""
        G=set(groups);keep=[p for p in c.polys if all((G & c.grp[i].keys()) and sel(c.co[i]) for i in p)];ids=sorted({i for p in keep for i in p});m={i:k for k,i in enumerate(ids)}
        me=D.meshes.new(name);me.from_pydata([c.co[i]+(c.no[i]*off(c.co[i]) if off else Vector()) for i in ids],[],[tuple(m[i] for i in p) for p in keep]);o=link(D.objects.new(name,me));me.update()
        for n in BN:
            vs=[(m[i],c.w[i][n]) for i in ids if n in c.w[i]]
            if vs:
                g=o.vertex_groups.new(name=n)
                for i,w in vs: g.add([i],w,'REPLACE')
        for q in me.polygons: q.use_smooth=True
        o['src']=1;o.data.attributes.new('src','INT','POINT').data.foreach_set('value',ids)
        if sub:
            md=o.modifiers.new('s','SUBSURF');md.levels=md.render_levels=sub;c.apply(o)
        return o
    def slice(c,o,co,no,clear=False,where=None):
        """cut straight along a plane; clear removes the side the normal points to"""
        bm=bmesh.new();bm.from_mesh(o.data);no=Vector(no).normalized();co=Vector(co);G=[f for f in bm.faces if not where or where(f.calc_center_median())];es={e for f in G for e in f.edges};vs={v for f in G for v in f.verts}
        bmesh.ops.bisect_plane(bm,geom=G+list(es)+list(vs),dist=1e-5,plane_co=co,plane_no=no)
        if clear:
            k=[f for f in bm.faces if (not where or where(f.calc_center_median())) and (f.calc_center_median()-co).dot(no)>0];bmesh.ops.delete(bm,geom=k,context='FACES')
        bm.to_mesh(o.data);bm.free()
        for q in o.data.polygons: q.use_smooth=True
        return o
    def armhole(c,o,t=.012):
        """straight sleeve seams"""
        for s in(1,-1):
            a=c.h('upperarm01.L');b=c.h('lowerarm01.L');d=(b-a).normalized();d=Vector((d.x,d.y*.3,d.z*.35)).normalized();c.seam=(a+d*t,d);c.slice(o,Vector((s*(a+d*t).x,(a+d*t).y,(a+d*t).z)),Vector((s*d.x,d.y,d.z)),where=lambda p:p.x*s>.05)
        return o
    def apply(c,o):
        dg=bpy.context.evaluated_depsgraph_get();dg.update();e=o.evaluated_get(dg);me=D.meshes.new_from_object(e,preserve_all_data_layers=True,depsgraph=dg);gs=[g.name for g in o.vertex_groups];o.modifiers.clear();o.data=me
        return o
    def drape(c,o,pin,frames=26,shrink=0.,stiff=6,bend=.05,mass=.25,grav=1.,ex=(),pressure=0):
        """let real cloth settle on the body; pin(co)->0..1 how firmly it stays put"""
        col=D.objects.get('_col')
        if not col:
            me=D.meshes.new('_col');me.from_pydata(c.co,[],c.bodyp);me.update();col=link(D.objects.new('_col',me));k=col.modifiers.new('c','COLLISION');col.collision.thickness_outer=c.gap;col.collision.cloth_friction=8
        for q in D.objects:
            if q.type=='MESH' and q!=o and q!=col: q.hide_viewport=q not in ex
        g=o.vertex_groups.new(name='_pin')
        for v in o.data.vertices: g.add([v.index],clamp(pin(v.co)),'REPLACE')
        m=o.modifiers.new('cl','CLOTH');q=m.settings;q.quality=6;q.mass=mass;q.tension_stiffness=q.compression_stiffness=stiff;q.shear_stiffness=stiff*.4;q.bending_stiffness=bend;q.air_damping=3;q.vertex_group_mass='_pin';q.shrink_min=shrink;q.effector_weights.gravity=grav;q.pin_stiffness=2
        m.collision_settings.distance_min=.003;m.collision_settings.collision_quality=3;m.collision_settings.use_self_collision=False;m.point_cache.frame_start=1;m.point_cache.frame_end=frames;t=time.time()
        S.frame_start=1;S.frame_end=frames
        for f in range(1,frames+1): S.frame_set(f);bpy.context.evaluated_depsgraph_get()
        c.apply(o);S.frame_set(1);o.vertex_groups.remove(o.vertex_groups['_pin'])
        for q in D.objects: q.hide_viewport=False
        print('drape',o.name,len(o.data.vertices),round(time.time()-t,1));return o
    def outside(c,o,inner,d=.004,where=None):
        """push cloth clear of what it covers"""
        me=inner.data;bv=BVHTree.FromPolygons([v.co for v in me.vertices],[tuple(p.vertices) for p in me.polygons]);n_=0
        for v in o.data.vertices:
            if where and not where(v.co): continue
            h,n,_,r=bv.find_nearest(v.co,.05)
            if h is None: continue
            q=(v.co-h).dot(n)
            if q<d: v.co=v.co+n*(d-q);n_+=1
        o.data.update();print('pushed',o.name,n_);return o
    def hem(c,o,d=0,t=.007,sel=None):
        """turn open edges inward so cloth has a visible thickness"""
        bm=bmesh.new();bm.from_mesh(o.data);bm.normal_update();be=[e for e in bm.edges if e.is_boundary and (not sel or sel((e.verts[0].co+e.verts[1].co)/2))]
        N={v:v.normal.copy() for e in be for v in e.verts};r=bmesh.ops.extrude_edge_only(bm,edges=be);nv=[g for g in r['geom'] if isinstance(g,bmesh.types.BMVert)]
        for v in nv:
            old=[e.other_vert(v) for e in v.link_edges if e.other_vert(v) in N];q=old[0] if old else None
            if q:
                up=Vector()
                for e in q.link_edges:
                    w=e.other_vert(q)
                    if w not in N and w not in nv: up+=(w.co-q.co)
                v.co=q.co-N[q]*t+(up.normalized()*d if up.length>0 else Vector())
        bm.to_mesh(o.data);bm.free()
        for p in o.data.polygons: p.use_smooth=True
        return o
    def band(c,o,sel,up,h,t,sw,grow=1.0,n=40,smooth_=40,drop=.004,gap=0,kind='sw',w=None):
        """a sewn band (collar, cuff, waistband) riding on an open edge of o; gap leaves it open at the front"""
        bm=bmesh.new();bm.from_mesh(o.data);E=[e for e in bm.edges if e.is_boundary and sel((e.verts[0].co+e.verts[1].co)/2)];A={}
        for e in E:
            for v in e.verts: A.setdefault(v.index,[]).append(e.other_vert(v).index)
        st=next(iter(A));L=[st];pv=None
        while True:
            nx=[q for q in A[L[-1]] if q!=pv and (q not in L or q==st)]
            if not nx or nx[0]==st: break
            pv=L[-1];L.append(nx[0])
        bm.verts.ensure_lookup_table();P=[bm.verts[i].co.copy() for i in L];bm.free();up=Vector(up).normalized();ce=sum(P,Vector())/len(P)
        ds=[0]
        for i in range(len(P)): ds.append(ds[-1]+(P[(i+1)%len(P)]-P[i]).length)
        def at(u):
            d=(u%1)*ds[-1];i=max(k for k in range(len(P)) if ds[k]<=d);return P[i].lerp(P[(i+1)%len(P)],(d-ds[i])/max(1e-9,ds[i+1]-ds[i]))
        R=[at(i/n) for i in range(n)]
        for _ in range(smooth_): R=[(R[i-1]+R[i]*2+R[(i+1)%n])/4 for i in range(n)]
        rows=[]
        for z,q in((-drop,-t*.4),(-drop,t),(h*.5,t*1.1),(h,t),(h,-t*.4),(h*.4,-t*.4)):
            row=[]
            for p in R: d=p-ce;d-=up*d.dot(up);d.normalize();row.append(p+up*z+d*(q+(grow-1)*max(0,z)))
            rows.append(row)
        V=[p for r in rows for p in r];F=[]
        for i in range(len(rows)-1):
            for j in range(n):
                f0=abs(((j+.5)/n)-.5) if False else None;m=(rows[i][j]+rows[i][(j+1)%n])/2
                if gap and m.y<ce.y and abs(m.x)<gap: continue
                F.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
        me=D.meshes.new('band');me.from_pydata(V,[],F);q=link(D.objects.new('band',me));bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
        for f in me.polygons: f.use_smooth=True
        
        if w:
            for k_,x in w.items(): q.vertex_groups.new(name=k_).add(list(range(len(V))),x,'REPLACE')
        else: c.copyw(q,[o],16)
        return c.add(q,kind,sw=sw)
    def copyw(c,q,src,k=6):
        """skin a new object from the nearest points of existing ones"""
        from mathutils.kdtree import KDTree
        P=[(v.co.copy(),w) for o in src for v,w in zip(o.data.vertices,c.tight(o))];kd=KDTree(len(P))
        for i,(p,_) in enumerate(P): kd.insert(p,i)
        kd.balance()
        for v in q.data.vertices:
            d={}
            for _,i,r in kd.find_n(v.co,k):
                for n,w in P[i][1].items(): d[n]=d.get(n,0)+w/(r+.004)
            t=sum(d.values())
            for n,w in d.items():
                g=q.vertex_groups.get(n) or q.vertex_groups.new(name=n);g.add([v.index],w/t,'REPLACE')
    def tight(c,me):  # weights of a mesh object -> list of dict
        o=me;gi={g.index:g.name for g in o.vertex_groups};return [{gi[q.group]:q.weight for q in v.groups if q.weight>.004} for v in o.data.vertices]
    # uv regions, same atlas as the painted clothes
    RG={'torso':(0,0,.5,.5),'arm':(.5,0,.25,.5),'leg':(.75,0,.25,.5),'helm':(0,.5,.5,.5),'coat':(.5,.5,.25,.5),'sw':(.75,.5,.25,.5)}
    def cuv(c,part,p,dom,vr):
        """p: js position in metres; -> (region,u,v)"""
        J,R=c.J,c.R
        def along(a,b,x,rot):
            d=J[b]-J[a];k=(p-J[a]).dot(d)/d.dot(d);l=rot.transposed()@(p-J[a]-d*k);return k,math.atan2(l.x,l.z)
        s='L' if p.x>0 else 'R'
        if part=='arm':
            k,a=along('arm'+s,'fore'+s,p,R['arm'+s]) 
            if dom in('fore'+s,'fore1'+s,'hand'+s): k2,a2=along('fore'+s,'hand'+s,p,R['fore1'+s]);k=max(1,1+k2);a=a2
            return 'arm',.5+a/math.tau,clamp((k+.12)/2.06,.004,.996)
        if part=='leg':
            k,a=along('leg'+s,'shin'+s,p,R['leg'+s])
            if dom in('shin'+s,'foot'+s): k2,a2=along('shin'+s,'foot'+s,p,R['shin'+s]);k=max(1,1+k2);a=a2
            return 'leg',.5+a/math.tau,clamp((k+.02)/2.03,.004,.996)
        q=(p.y-J['hips'].y)/c.unit;zc=lerp(J['hips'].z,J['chest'].z+.02,clamp(q/.4));a=math.atan2(p.x*.8,p.z-zc);return 'torso',.5+a/math.tau,clamp((.69-q)/.84,vr[0],vr[1])
    def add(c,o,kind,**k):
        """register a finished object. kind: cloth (atlas uv), sw (flat swatch), head, rigid (palette colours on the head)"""
        c.parts.append((o,kind,k));return o
    def pack_cloth(c):
        V=[];UV=[];SI=[];SW=[];IX=[];NO=[];SY=[]
        for o,kind,k in c.parts:
            if kind not in('cloth','sw'): continue
            if getattr(c,'lod',0):
                md=o.modifiers.new('dec','DECIMATE');md.ratio=c.lod;c.apply(o)
                for q_ in o.data.polygons: q_.use_smooth=True
            me=o.data;W=c.tight(o)
            if not k.get('hands'):
                for w in W:
                    if 'head' in w: w['neck']=w.get('neck',0)+w.pop('head')
            co=[js(v.co-Vector((0,0,c.zmin))) for v in me.vertices];me.update();no=[js(v.normal) for v in me.vertices];key={}
            sway=k.get('sway');v0=len(V)
            for p in me.polygons:
                vs=list(p.vertices)
                if kind=='cloth':
                    dw={}
                    for i in vs:
                        for n,w in W[i].items(): dw[n]=dw.get(n,0)+w
                    dom=max(dw,key=dw.get);b=dom.rstrip('LR');mp=sum((me.vertices[i].co for i in vs),Vector())/len(vs);sm=getattr(c,'seam',None);aw=sum(w for n,w in dw.items() if n[:-1] in('uarm','arm','fore','fore1','hand'))/len(vs);pt=('arm' if b in('fore','fore1','hand') or (sm and aw>.12 and (Vector((abs(mp.x),mp.y,mp.z))-sm[0]).dot(sm[1])>0) else 'torso') if b in('uarm','arm','fore','fore1','hand','clav','chest','spine') else 'leg' if b in('leg','shin','foot','leg1') else 'torso'
                    if k.get('region'): pt=k['region']
                    if pt in('coat',): uv=[k['uvf'](me.vertices[i].co) for i in vs];uv=[('coat',a,b_) for a,b_ in uv]
                    else: uv=[c.cuv(pt,co[i],dom,k.get('vr',(.004,.79))) for i in vs]
                    us=[q[1] for q in uv]
                    if max(us)-min(us)>.5: us=[u+1 if u<.5 else u for u in us];
                    mu=sum(us)/len(us);us=[u-1 if mu>1 else u for u in us]
                    X,Y,w_,h_=c.RG[uv[0][0]];uv=[(X+clamp(u,.004,.996)*w_,Y+q[2]*h_) for u,q in zip(us,uv)]
                else:
                    sw=k['sw'](sum((me.vertices[i].co for i in vs),Vector())/len(vs)) if callable(k['sw']) else k['sw'];X,Y,w_,h_=c.RG['sw'];uv=[(X+(sw%2+.5)*.125,Y+((sw>>1)+.5)*.0625)]*len(vs)
                ix=[]
                for i,t in zip(vs,uv):
                    kk=(i,round(t[0],4),round(t[1],4))
                    if kk not in key:
                        key[kk]=len(V);V.append(co[i]);NO.append(no[i]);UV.append(t);w=sorted(W[i].items(),key=lambda a:-a[1])[:4] or [(k.get('bone','hips'),1)];s=sum(a[1] for a in w);w+=[('hips',0)]*(4-len(w));SI.append([BI[a[0]] for a in w]);SW.append([a[1]/s for a in w]);SY.append(sway(me.vertices[i].co) if sway else 0)
                    ix.append(key[kk])
                for j in range(1,len(ix)-1): IX.append((ix[0],ix[j],ix[j+1]))
            print('  part',o.name,len(me.vertices),len(V)-v0)
        return dict(V=V,N=NO,UV=UV,SI=SI,SW=SW,IX=IX,SY=SY)
    def headuv(c,p):  # p blender metres -> the face canvas
        e=c.eyec;k=.052/abs(e['L'].x);return .5+p.x*k/.28,.52-((p.z-(e['L'].z+e['R'].z)/2)*k*c.fy+.012)/.34
    def write(c):
        b=bytearray();H=dict(c.meta);u=c.unit
        def put(a):
            while len(b)%4: b.append(0)
            q=len(b);b.extend(a.tobytes());return q
        def mesh(M,morph=None,local=None):
            P=np.array([list((v-local if local else v)/u) for v in M['V']],np.float32);lo=P.min(0);sp=float((P.max(0)-lo).max());Q=np.round((P-lo)/sp*65535).astype(np.uint16);N=np.array([list(n.normalized() if n.length>0 else Vector((0,1,0))) for n in M['N']],np.float32);h=dict(nv=len(P),lo=[round(float(x),5) for x in lo],sp=round(sp,6),pos=put(Q),nor=put(np.round(N*127).astype(np.int8)))
            I=np.array(M['IX'],np.uint32).ravel();h['ni']=len(I);h.update({'nk':c.nk} if morph else {});h['ix']=put(I.astype(np.uint16) if len(P)<65536 else I);h['i32']=len(P)>=65536
            if M.get('UV'): h['uv']=put(np.round(np.clip(np.array(M['UV'],np.float32),0,1)*65535).astype(np.uint16))
            if M.get('SI'): h['si']=put(np.array(M['SI'],np.uint8));h['sw']=put(np.round(np.array(M['SW'],np.float32)*255).astype(np.uint8))
            if M.get('SY') and max(M['SY'])>0: h['sy']=put(np.round(np.clip(np.array(M['SY'],np.float32),0,1)*255).astype(np.uint8))
            if M.get('CI'): h['ci']=put(np.array(M['CI'],np.uint8));h['pal']=M['pal']
            if morph:
                h['mo']=[]
                for n,d in morph.items():
                    d=np.asarray(d,np.float32)/u;i=np.where(np.abs(d).max(1)>2e-4)[0]
                    if not len(i): continue
                    m=float(np.abs(d[i]).max());h['mo'].append(dict(n=n,c=len(i),k=round(m,6),i=put(i.astype(np.uint16)),d=put(np.round(d[i]/m*32767).astype(np.int16))))
            return h
        H['bones']=BN;H['par']=PAR;J,R=c.J,c.R
        H['off']=[[round(x/u,5) for x in ((R[BN[PAR[i]]].transposed()@(J[n]-J[BN[PAR[i]]])) if PAR[i]>=0 else Vector((0,1.02*u,J['hips'].z)))] for i,n in enumerate(BN)]
        H['bind']=[[round(x/ (u if k>8 else 1),5) for k,x in enumerate([R[n][i][j] for j in range(3) for i in range(3)]+list(J[n]))] for n in BN]
        H['s']=round(u,4);H['meshes']={}
        H['meshes'].update({} if H.get('base') else {'cloth':mesh(c.pack_cloth())});M,mo=c.head;H['meshes']['head']=mesh(M,mo)
        for o,kind,k in c.parts:
            if kind=='rigid': H['meshes'][k['name']]=mesh(k['M'],None,J['head'])
        e=c.eyec;H['eyes']={s:[round(x,5) for x in (js(e[s]-Vector((0,0,c.zmin)))-J['head'])/u]+[round(c.eyer/u,5)] for s in 'LR'}
        top=max(c.co[i].z for p in c.bodyp for i in p);H['top']=round((top-c.zmin-J['head'].y)/u,4)
        hd=json.dumps(H,separators=(',',':')).encode();hd+=b' '*((4-len(hd)%4)%4);raw=len(hd).to_bytes(4,'little')+hd+bytes(b);p=OUT+c.id+'.js';open(p,'w').write(f"CAST.{c.id}='{base64.b64encode(raw).decode()}';\n");print('WROTE',p,os.path.getsize(p)//1024,'KB',{k:(m['nv'],m['ni']//3) for k,m in H['meshes'].items()})
    # ---- head ----
    def makehead(c,cut,brows=None,sph=.6,lash=(2,)):
        """face skin with lashes, teeth, tongue and brows in one morphing mesh"""
        c.eyec={};c.fy=.82
        for s,g in(('L','helper-l-eye'),('R','helper-r-eye')):
            vs=[c.co[i] for i in range(len(c.co)) if g in c.grp[i]];q=sum(vs,Vector())/len(vs);c.eyec[s]=q;c.eyer=max((v-q).length for v in vs)
        V=[];N=[];UV=[];SI=[];SW=[];IX=[];src=[];ec=(c.eyec['L']+c.eyec['R'])/2;mid=Vector((0,ec.y+.075,ec.z-.005));mo={k:[] for k in c.delta}
        SWX=lambda k:((k+.5)/16,1-.5/32)  # colour chips along the bottom of the face canvas
        def part(ps,uvf,flip=False,sm=0,push=0):
            m={}
            for p in ps:
                ix=[]
                for i in p:
                    if i not in m:
                        m[i]=len(V);n=c.no[i]
                        if sm:
                            f=ss(-.02,.05,mid.y-c.co[i].y)*sm;n=(n.normalized()*(1-f)+(c.co[i]-mid).normalized()*f).normalized()
                        V.append(js(c.co[i]+c.no[i]*push-Vector((0,0,c.zmin))));N.append(js(n));UV.append(uvf(c.co[i]));w=sorted(c.w[i].items(),key=lambda a:-a[1])[:4] or [('head',1)];s=sum(a[1] for a in w);w+=[('hips',0)]*(4-len(w));SI.append([BI[a[0]] for a in w]);SW.append([a[1]/s for a in w])
                        for k in mo: mo[k].append(tuple(js(c.delta[k][i])))
                    ix.append(m[i])
                if flip: ix=ix[::-1]
                for j in range(1,len(ix)-1): IX.append((ix[0],ix[j],ix[j+1]))
        # inside of the mouth: faces far behind the lips
        lipy=min(c.co[i].y for i in range(len(c.co)) if 'lips' in c.grp[i]);lz=[c.co[i].z for i in range(len(c.co)) if 'lips' in c.grp[i]];lz0,lz1=min(lz),max(lz);lx=max(abs(c.co[i].x) for i in range(len(c.co)) if 'lips' in c.grp[i]);c.lip=(lipy,lz0,lz1,lx)
        sk=[p for p in c.bodyp if all(cut(c.co[i]) for i in p)];cen=[sum((c.co[i] for i in p),Vector())/len(p) for p in sk];hid=[lz0-.06<q.z<lz1+.05 and abs(q.x)<.05 and lipy+.004<q.y<lipy+.13 and c.bv.ray_cast(q+Vector((0,-.0008,0)),Vector((0,-1,0)))[0] is not None and sum((c.no[i].y for i in p))/len(p)>-.45 for p,q in zip(sk,cen)]
        ev={}
        for k,p in enumerate(sk):
            for a,b in zip(p,p[1:]+p[:1]): ev.setdefault((min(a,b),max(a,b)),[]).append(k)
        st=[k for k in range(len(sk)) if hid[k] and lipy+.009<cen[k].y<lipy+.02 and abs(cen[k].x)<.01 and lz0<cen[k].z<lz1];si=set(st)
        while st:
            k=st.pop();p=sk[k]
            for a,b in zip(p,p[1:]+p[:1]):
                for q in ev[(min(a,b),max(a,b))]:
                    if hid[q] and q not in si: si.add(q);st.append(q)
        # the lip line: where the skin stops and the mouth begins
        rim={}
        for e,ks in ev.items():
            if len(ks)==2 and (ks[0] in si)!=(ks[1] in si): rim.setdefault(e[0],[]).append(e[1]);rim.setdefault(e[1],[]).append(e[0])
        left=set(rim);loops=[]
        while left:
            L=[left.pop()]
            while True:
                n=[q for q in rim[L[-1]] if q in left]
                if not n: break
                left.discard(n[0]);L.append(n[0])
            loops.append(L)
        loop=min((L for L in loops if len(L)>12),key=lambda L:sum(c.co[i].y for i in L)/len(L));lk=set(zip(loop,loop[1:]+loop[:1]));lk|={(b,a) for a,b in lk};st=[k for k in si if cen[k].y<lipy+.02 and abs(cen[k].x)<.01];si=set(st)
        while st:
            k=st.pop();p=sk[k]
            for a,b in zip(p,p[1:]+p[:1]):
                if (a,b) in lk: continue
                for q in ev[(min(a,b),max(a,b))]:
                    if q not in si: si.add(q);st.append(q)
        print('  lip line',len(loop),'of',[len(L) for L in loops],'mouth faces',len(si),'width',round(max(c.co[i].x for i in loop)/lx,2));assert all((min(a,b),max(a,b)) in ev for a,b in lk) and len(si)<900,'mouth is not closed'
        out=[p for k,p in enumerate(sk) if k not in si];c.headp=out
        if c.id in RICH:  # outline of the lips on the face canvas: [u, top, seam, bottom] from one corner to the other
            lv={i for p in out for i in p if 'lips' in c.grp[i]};mx=max(abs(c.co[i].x) for i in lv);lp=[]
            for k in range(-6,7):
                x=k/6*mx*.985;q=[c.co[i] for i in lv if abs(c.co[i].x-x)<mx*.14] or [c.co[i] for i in lv];sm_=min((c.co[i] for i in loop),key=lambda v:abs(v.x-x));top=max(q,key=lambda v:v.z);bot=min(q,key=lambda v:v.z);lp.append([round(c.headuv(Vector((x,0,0)))[0],4)]+[round(c.headuv(Vector((x,0,v.z)))[1],4) for v in (top,sm_,bot)])
            c.meta['lip']=lp;print('  lips',lp[0],lp[6],lp[12])
        # shut the lips completely at rest: no sliver of teeth
        cu=[sorted((c.co[i].x,c.co[i].z) for i in loop if (c.delta['open'][i][2]>-.012)==u) for u in(True,False)];at=lambda L,x:float(np.interp(x,[p[0] for p in L],[p[1] for p in L]))
        for i in loop: x=c.co[i].x;c.co[i].z=(at(cu[0],x)+at(cu[1],x))/2+(-.0003 if c.delta['open'][i][2]>-.012 else .0003)
        zc=min(c.co[i].z for p in out for i in p if abs(c.co[i].x)<.01 and c.co[i].y<ec.y+.01 and c.co[i].z>lz0-.07);far=lambda p:(lambda q:q.y>ec.y+.075 or q.z<zc-.004)(sum((c.co[i] for i in p),Vector())/len(p));fr=[p for p in out if not far(p)];bk=[p for p in out if far(p)]
        part(fr,lambda p:tuple(clamp(x,.004,.996) if j==0 else clamp(x,.004,.965) for j,x in enumerate(c.headuv(p))),sm=sph);part(bk,lambda p:SWX(0),sm=sph);c.nk=len(IX)*3;
        # inside of the mouth: a closed dark bag hung from the lip line, so it moves with the lips and nothing shows through
        mc=sum((c.co[i] for i in loop),Vector())/len(loop);b0=len(V);nl=len(loop);md={k:sum((Vector(c.delta[k][i]) for i in loop),Vector())/nl for k in mo}
        for dy,sx,sz,kd in((0,1,0,1),(.0045,1.0,.0115,1),(.016,.86,.007,.9),(.034,.6,.004,.7),(.040,.02,.0,.6)):
            for i in loop:
                p=c.co[i];up=1 if c.delta['open'][i][2]>-.012 else -1;q=Vector((mc.x+(p.x-mc.x)*sx,p.y+dy if dy<.03 else mc.y+dy,p.z+up*sz*max(0,1-(abs(p.x-mc.x)/lx)**2)))
                V.append(js(q-Vector((0,0,c.zmin))));N.append(js(Vector((0,-1,0))));UV.append(SWX(1));SI.append([BI['head'],0,0,0]);SW.append([1,0,0,0])
                for k in mo: d=Vector(c.delta[k][i]);mo[k].append(tuple(js(d.lerp(md[k],1-kd)*(1 if dy<.02 else .9))))
        for r in range(4):
            for i in range(nl):
                a,b=b0+r*nl+i,b0+r*nl+(i+1)%nl
                for t in((a,b,b+nl),(a,b+nl,a+nl)): IX.append(t);IX.append(t[::-1])
        # teeth: two clean arcs; the lower one drops with the jaw
        zl=mc.z;low_=[i for i in loop if abs(c.co[i].x-mc.x)<lx*.4 and c.delta['open'][i][2]<-.01];up_=[i for i in loop if abs(c.co[i].x-mc.x)<lx*.4 and i not in low_];jw=lambda k,g:sum((Vector(c.delta[k][i]) for i in g),Vector())/max(1,len(g))
        for z0,z1,low in((zl-.0020,zl+.0145,0),(zl-.0100,zl+.0012,1)):
            b0=len(V);n=14;wd=.70 if low else .86
            for i in range(n+1):
                a=(i/n-.5)*2.3
                for z in(z0,z1):
                    q=Vector((math.sin(a)*lx*wd,mc.y+(.0085 if low else .0065)+(1-math.cos(a))*lx*1.0,z));V.append(js(q-Vector((0,0,c.zmin))));N.append(js(Vector((math.sin(a)*.5,-1,.2)).normalized()));UV.append(SWX(2));SI.append([BI['head'],0,0,0]);SW.append([1,0,0,0])
                    for k in mo: mo[k].append(tuple(js(jw(k,low_)*{'open':.96,'grit':0,'snarl':.3,'smile':.6,'jawS':1,'jawF':1}.get(k,1.05 if k in OLD else 0) if low else Vector((0,jw(k,up_).y if k in OLD else 0,0)))))
            for i in range(n): a=b0+2*i;IX.extend([(a,a+2,a+3),(a,a+3,a+1)])
        part([p for p in c.polys if all('helper-tongue' in c.grp[i] for i in p)],lambda p:SWX(3))
        for s in 'lr':
            for k,fl,pu in((2,0,.0004),(2,1,-.0002),(1,0,.0)): part([p for p in c.polys if all(f'helper-{s}-eyelashes-{k}' in c.grp[i] for i in p)] if k in lash else [],lambda p:SWX(4),flip=fl,push=pu)
        # brows ride on the skin beneath them
        fp=[p for p in c.headp];tr=[t for p in fp for t in ([(p[0],p[1],p[2]),(p[0],p[2],p[3])] if len(p)==4 else [p])];bv=BVHTree.FromPolygons(c.co,tr);c.fbv=bv;c.ftr=tr
        B=dict(w=.024,h=.0045,th=.002,z=.024,arch=.004,tilt=0.,taper=.7,n=10,out=1.15);B.update(brows or {});gain=B.get('gain',1.5)
        for s,sg in(('L',1),('R',-1)):
            e=c.eyec[s];n=B['n'];rows=[]
            for i in range(n+1):
                t=i/n;x=e.x+sg*lerp(-B['w'],B['w']*B['out'],t);z=e.z+B['z']+B['arch']*math.sin(t*math.pi*.9)+B['tilt']*t;hh=B['h']*(ss(-.12,.12,t)*(1-B['taper']*t**1.6)) ;row=[]
                for q,o in((-1,0),(-.55,1),(.0,1.25),(.6,1),(1,0)):
                    jag=B.get('jag',0)*math.sin(i*2.4+q*2)*(abs(q)>.9);hit,nn,fi,_=bv.ray_cast(Vector((x+sg*jag*.5,-1,z+q*hh+jag)),Vector((0,1,0)))
                    if hit is None: hit,nn,fi,_=bv.find_nearest(Vector((x,e.y-.02,z+q*hh)))
                    row.append((hit+nn*(.0008+B['th']*o*(1-t*.5)),nn,fi,hit))
                rows.append(row)
            base=len(V)
            for i,row in enumerate(rows):
                for j,(p,nn,fi,hit) in enumerate(row):
                    V.append(js(p-Vector((0,0,c.zmin))));tt=(j-2)/2;N.append(js((nn+Vector((0,0,tt*.8))).normalized()));UV.append(SWX(5));SI.append([BI['head'],0,0,0]);SW.append([1,0,0,0]);T=tr[fi];A=[c.co[k] for k in T];wa=bary(hit,*A)
                    for k in mo: d=sum((Vector(c.delta[k][T[a]])*float(wa[a]) for a in range(3)),Vector());mo[k].append(tuple(js(d*(gain if k in('brow','worry','up') or k[:4]=='brow' else 1))))
            w=len(rows[0])
            for i in range(n):
                for j in range(w-1):
                    a=base+i*w+j;q=(a,a+1,a+w+1,a+w);q=q if sg<0 else q[::-1];IX.append((q[0],q[1],q[2]));IX.append((q[0],q[2],q[3]))
        c.head=(dict(V=V,N=N,UV=UV,SI=SI,SW=SW,IX=IX),mo)
    def beard(c,h,chips):
        M,mo=c.head;b=len(M['V']);I0=len(M['IX'])
        for i,v in enumerate(h.V):
            M['V'].append(js(v-Vector((0,0,c.zmin))));M['N'].append(js(h.N[i]));M['UV'].append(((chips[h.pal[h.CI[i]]]+.5)/16,1-.5/32));M['SI'].append([BI['head'],0,0,0]);M['SW'].append([1,0,0,0])
            hit,_,fi,_=c.fbv.find_nearest(h.RT[i]);T=c.ftr[fi];wa=bary(hit,*[c.co[k] for k in T])
            for k in mo: mo[k].append(tuple(js(sum((Vector(c.delta[k][T[a]])*float(wa[a]) for a in range(3)),Vector()))))
        M['IX'][:0]=[(x+b,y+b,z+b) for x,y,z in h.IX];c.nk+=3*len(h.IX)
    def hands(c,cutx=None,sw=0,off=0,name='hands',sel=None):
        wr=c.h('wrist.L');el=c.h('lowerarm01.L');ax=(wr-el).normalized()
        f=sel or (lambda p:(Vector((abs(p.x),p.y,p.z))-wr).dot(ax)>-.05 and p.z>.35*c.J['hips'].y)
        return c.add(c.peel(name,['body'],f,0,(lambda p:off) if off else None),'sw',sw=sw,hands=1)
def bary(p,a,b,c):
    v0,v1,v2=b-a,c-a,p-a;d00,d01,d11,d20,d21=v0.dot(v0),v0.dot(v1),v1.dot(v1),v2.dot(v0),v2.dot(v1);dn=d00*d11-d01*d01 or 1e-9;v=(d11*d20-d01*d21)/dn;w=(d00*d21-d01*d20)/dn;return (1-v-w,v,w)
class Shape:
    """palette-coloured mesh in head space (hair, hats, glasses)"""
    def __init__(s): s.V=[];s.N=[];s.IX=[];s.CI=[];s.SY=[];s.pal=[];s.RT=[]
    def col(s,h):
        if h not in s.pal: s.pal.append(h)
        return s.pal.index(h)
    def grid(s,rows,cols,closed=False,sway=None,flip=False,cap=False,hard=False):
        """rows of points (blender metres); cols[i] hex per row or fn(i,j)"""
        n=len(rows[0]);b=len(s.V);P=[[Vector(p) for p in r] for r in rows];nr=len(rows)
        for i in range(nr):
            for j in range(n):
                du=P[i][(j+1)%n if closed else min(n-1,j+1)]-P[i][(j-1)%n if closed else max(0,j-1)];dv=P[min(nr-1,i+1)][j]-P[max(0,i-1)][j];q=du.cross(dv);q=q.normalized() if q.length>1e-12 else (P[i][j]-sum(P[i],Vector())/n)
                if flip: q=-q
                s.V.append(P[i][j]);s.N.append(q);s.CI.append(s.col(cols(i,j) if callable(cols) else cols[i] if isinstance(cols,(list,tuple)) else cols));s.SY.append(sway(i/(nr-1)) if sway else 0)
        if hard:
            VV=s.V[b:];NN=s.N[b:];SS=s.SY[b:];del s.V[b:],s.N[b:],s.CI[b:],s.SY[b:];key={}
            def vx(k,h):
                if (k,h) not in key: key[(k,h)]=len(s.V);s.V.append(VV[k]);s.N.append(NN[k]);s.SY.append(SS[k]);s.CI.append(s.col(h))
                return key[(k,h)]
        for i in range(nr-1):
            for j in range(n if closed else n-1):
                if hard: h=cols(i,j);a0=i*n+j;d0=i*n+(j+1)%n;q=tuple(vx(k,h) for k in(a0,d0,d0+n,a0+n));q=q[::-1] if flip else q;s.IX+=[(q[0],q[1],q[2]),(q[0],q[2],q[3])];continue
                a=b+i*n+j;d=b+i*n+(j+1)%n;q=(a,d,d+n,a+n);q=q[::-1] if flip else q;s.IX+=[(q[0],q[1],q[2]),(q[0],q[2],q[3])]
        return s
    def out(s,c): return dict(V=[js(v-Vector((0,0,c.zmin))) for v in s.V],N=[js(n) for n in s.N],IX=s.IX,CI=s.CI,pal=s.pal,SY=s.SY)
    def tube(s,pts,r,col,n=8,ry=1,up=Vector((0,0,1)),cols=None,sway=None):
        P=[Vector(p) for p in pts];rows=[]
        for i,p in enumerate(P):
            t=(P[min(len(P)-1,i+1)]-P[max(0,i-1)]).normalized();x=t.cross(up);x=x.normalized() if x.length>1e-4 else Vector((1,0,0));y=x.cross(t);k=r(i/(len(P)-1)) if callable(r) else r;rows.append([p+x*math.cos(a)*k+y*math.sin(a)*k*ry for a in [j*math.tau/n for j in range(n)]])
        return s.grid(rows,cols or col,True,sway)
    def ring(s,c,R,r,col,rot=Matrix.Identity(3),n=28,m=8,sx=1,sy=1):
        rows=[[Vector(c)+rot@Vector(((R+r*math.cos(b))*math.cos(a)*sx,(R+r*math.cos(b))*math.sin(a)*sy,r*math.sin(b))) for b in [j*math.tau/m for j in range(m)]] for a in [i*math.tau/n for i in range(n+1)]];return s.grid(rows,col,True,flip=True)
    def ell(s,c,r,col,rot=Matrix.Identity(3),n=20,m=12,cols=None):
        rows=[[Vector(c)+rot@Vector((r[0]*math.sin(b)*math.cos(a),r[1]*math.sin(b)*math.sin(a),r[2]*math.cos(b))) for a in [j*math.tau/n for j in range(n)]] for b in [max(.02,min(math.pi-.02,i*math.pi/m)) for i in range(m+1)]];return s.grid(rows,cols or col,True,flip=True)
class Hair(Shape):
    """anime hair: thick tapered clumps that follow the skull, over a painted scalp"""
    def __init__(s,c):
        super().__init__();s.c=c;hp=[c.co[i] for p in c.headp for i in p];s.top=max(p.z for p in hp);s.e=(c.eyec['L']+c.eyec['R'])/2;z=s.top-.07;ys=[p.y for p in hp if p.z>s.e.z+.02];s.o=Vector((0,(min(ys)+max(ys))/2,s.e.z+.03))
    def root(s,yaw,pit):
        d=Vector((math.sin(yaw)*math.cos(pit),-math.cos(yaw)*math.cos(pit),math.sin(pit)));h=s.c.fbv.ray_cast(s.o+d*.3,-d);return (h[0] or s.o+d*.09),(h[1] or d)
    def out(s,p,lift):
        h,n,_,dist=s.c.fbv.find_nearest(p)
        if h is None: return p
        d=(p-h).dot(n);return p+n*(lift-d) if d<lift and dist<.06 else p
    def lock(s,yaw,pit,dirs,ln,w,col,hi=None,th=.45,lift=.004,n=7,curl=0,sway=.0,tipk=1.0,rise=.0,band=(.3,.5),root=None):
        """dirs: direction, or (start,end) directions, in head axes x right-of-page, y back, z up"""
        p,nn=root or s.root(yaw,pit);d0,d1=(Vector(dirs[0]),Vector(dirs[1])) if isinstance(dirs[0],(tuple,list,Vector)) else (Vector(dirs),Vector(dirs));p0=p;P=[p-nn*.004];st=ln/n;nm=[nn]
        for i in range(1,n+1):
            t=i/n;d=(d0.normalized()*(1-t)+d1.normalized()*t).normalized();
            if curl: d=(Matrix.Rotation(curl*t*4,3,nn)@d)
            q=P[-1]+d*st+nn*rise*st*(1-t);q=s.out(q,lift+w*th*.6*(1-t));P.append(q);nm.append((s.c.fbv.find_nearest(q)[1] or nn))
        rows=[]
        for i,p in enumerate(P):
            t=i/n;tg=(P[min(n,i+1)]-P[max(0,i-1)]).normalized();up=(nm[i]-tg*nm[i].dot(tg)).normalized();x=tg.cross(up);k=w*(min(1,.62+t*1.6) if t<.24 else 1-((t-.24)/.76)**1.9*.985*tipk);rows.append([p+x*k*a+up*k*th*b for a,b in((-1,0),(-.55,.62),(0,1),(.55,.62),(1,0),(0,-.45))])
        lo=lambda i,j:hi if hi and band[0]<=i/n<=band[1] and j in(1,2,3) else col
        s.grid(rows,lo,True,(lambda t:sway*t*t) if sway else None);s.RT+=[p0]*(len(s.V)-len(s.RT));return s
    def cap(s,col,line,off=.004,nu=48,nv=16,sway=None):
        """scalp shell; line(yaw)->lowest pitch"""
        rows=[]
        for j in range(nv+1):
            r=[]
            for i in range(nu):
                a=i*math.tau/nu;p=lerp(math.pi/2-.02,line((a+math.pi)%math.tau-math.pi),j/nv);h,n=s.root(a,p);r.append(h+n*(off if j<nv else -.002))
            rows.append(r)
        return s.grid(rows,col,True,flip=True)
