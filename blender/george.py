import os
from kit import *
def silks(N,L,A,B,c,sh,hc):
    """orange silks with brown diamonds, painted in object space so it follows the body"""
    at=N.new('ShaderNodeAttribute');at.attribute_name='rest';sx=N.new('ShaderNodeSeparateXYZ');L.new(at.outputs[1],sx.inputs[0])
    def m(op,a,b=None):
        q=N.new('ShaderNodeMath');q.operation=op
        for i,v in enumerate((a,b)):
            if v is None: continue
            if isinstance(v,(int,float)): q.inputs[i].default_value=v
            else: L.new(v,q.inputs[i])
        return q.outputs[0]
    ax=m('ABSOLUTE',m('SUBTRACT',m('FRACT',m('ADD',m('DIVIDE',sx.outputs[0],.15),.5)),.5));az=m('ABSOLUTE',m('SUBTRACT',m('FRACT',m('DIVIDE',sx.outputs[2],.2)),.5));k=m('LESS_THAN',m('ADD',ax,az),.36)
    slv=m('GREATER_THAN',m('ABSOLUTE',sx.outputs[0]),.20);st=m('GREATER_THAN',m('FRACT',m('DIVIDE',m('ABSOLUTE',sx.outputs[0]),.13)),.5);ks=m('MULTIPLY',slv,st);kb=m('MULTIPLY',k,m('SUBTRACT',1,slv));K=m('MAXIMUM',ks,kb)
    for sock,(x,y) in ((A[0],(sh,lin('#5c1030'))),(A[1],(c,lin('#d0203a'))),(B[1],(hc,lin('#f04a5c')))):
        q=N.new('ShaderNodeMix');q.data_type='RGBA';Q=[s for s in q.inputs if s.type=='RGBA'];Q[0].default_value=x;Q[1].default_value=y;L.new(K,q.inputs[0]);L.new([s for s in q.outputs if s.type=='RGBA'][0],sock)
def face_tex(N,L,A,B,c,sh,hc): pass
def george(eyes=1.0,expr={},keys=()):
    U='expression/units/caucasian/'
    t={'eyes/l-eye-scale-incr':.9,'eyes/r-eye-scale-incr':.9,'eyes/l-eye-height2-incr':.5,'eyes/r-eye-height2-incr':.5,'nose/nose-scale-vert-decr':.35,'nose/nose-scale-horiz-decr':.5,'nose/nose-point-up':.35,'chin/chin-triangle':.55,'head/head-invertedtriangular':.4,'chin/chin-width-decr':.35,'mouth/mouth-scale-horiz-decr':.25}
    t={k:v for k,v in t.items() if os.path.exists(os.path.join(TR,k+'.target.gz'))}
    if eyes<1: t[U+'eye-left-closure']=t[U+'eye-right-closure']=1-eyes
    for k,v in expr.items(): t[U+k]=v
    b,r=human('george',dict(gender=1.0,age=.46,muscle=.5,weight=.33,height=.28,proportions=.75,caucasian=1.0,african=0.,asian=0.),t)
    TS.bake_targets(b)
    if keys:
        for nm in keys: TS.load_target(b,os.path.join(TR,U+nm+'.target.gz'),weight=0)
    at=b.data.attributes.new('rest','FLOAT_VECTOR','POINT');at.data.foreach_set('vector',[x for v in b.data.vertices for x in v.co])
    zs=[v.co.z for v in b.data.vertices];H=max(zs)
    tights=lambda f:(lambda co:f(co))
    B0=r.data.bones;bz=lambda n:(r.matrix_world@B0[n].head_local)
    waist=bz('spine05').z+.05;neck=bz('neck01').z;wr=abs(bz('wrist.L').x);ank=bz('foot.L').z
    skin=toon('skin','#f0b48c','#a8606a','#ffd2ae',rim=.25);silk=toon('silk','#1f55c8','#14206a','#3f82f0',tex=silks,rim=.25);white=toon('breech','#e9e6ea','#8488b4','#ffffff',rim=.2);boot=toon('boot','#2a2230','#0c0a14','#5a4c66',rim=.5);dark=toon('hair','#4a2a1c','#1c0e14','#8a5232',rim=.3)
    P={}
    P['shirt']=sub(b,'shirt',['helper-tights'],silk,1,.006,.0028,lambda c:c.z>waist-.05 and c.z<neck+.03)
    P['pants']=sub(b,'pants',['helper-tights'],white,1,.004,.0028,lambda c:c.z<waist+.0)
    for s in 'lr': P['lash'+s]=sub(b,'lash'+s,[f'helper-{s}-eyelashes-1',f'helper-{s}-eyelashes-2'],ink_plain(),1,0,0)
    # skin: body faces only, hide what the clothes cover
    P['skin']=sub(b,'skin',['body'],skin,1,0,.0022,lambda c:c.z>neck-.03 or abs(c.x)>wr-.07)
    # boots from the tights layer
    P['boots']=sub(b,'boots',['helper-tights','body'],boot,1,.014,.003,lambda c:c.z<ank+.30)
    # eyes
    EY=[]
    for s,g in (('L','helper-l-eye'),('R','helper-r-eye')):
        gi=b.vertex_groups[g].index;vs=[v.co for v in b.data.vertices if any(q.group==gi for q in v.groups)];c=sum(vs,Vector())/len(vs);rad=max((v-c).length for v in vs)
        e=eye(rad*1.0);e.location=c;EY.append(e);e.parent=r;e.parent_type='BONE';e.parent_bone='head';e.matrix_parent_inverse=(r.matrix_world@r.pose.bones['head'].matrix@Matrix.Translation((0,r.pose.bones['head'].length,0))).inverted();P['eye'+s]=e
    hd=[v.co for v in b.data.vertices if any(q.group==b.vertex_groups['body'].index for q in v.groups) and v.co.z>neck+.06];top=max(v.z for v in hd);cx=0;ys=[v.y for v in hd if v.z>top-.12];cy=(min(ys)+max(ys))/2;ry=(max(ys)-min(ys))/2;rx=max(abs(v.x) for v in hd if v.z>top-.12)
    def onhead(o): o.parent=r;o.parent_type='BONE';o.parent_bone='head';o.matrix_parent_inverse=(r.matrix_world@r.pose.bones['head'].matrix@Matrix.Translation((0,r.pose.bones['head'].length,0))).inverted();return o
    P['scalp']=onhead(cap((0,cy,top-.068),rx+.007,ry+.007,.086,dark));P['cap']=onhead(cap((0,cy,top-.058),rx+.012,ry+.012,.088,silk));P['peak']=onhead(peak((0,cy,top-.052),rx+.009,ry+.010,toon('peak','#c81f38','#520f2c','#ef5064',rim=.4)));P['hair']=onhead(hairfringe((0,cy,top-.062),rx+.004,ry+.004,dark))
    P['gog']=onhead(goggles((0,cy,top-.022),rx+.012,ry+.013))
    for s in(1,-1): P['brow%d'%s]=onhead(brow(b,EY[0 if s>0 else 1].location if False else None,s,EY,dark,hd))
    b.hide_render=True;b.hide_viewport=True;P['base']=b;P['rig']=r;P['H']=H;return P
def ink_plain():
    m=D.materials.new('lash');m.use_nodes=True;n=m.node_tree;n.nodes.clear();o=n.nodes.new('ShaderNodeOutputMaterial');e=n.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=lin('#120a12');n.links.new(e.outputs[0],o.inputs[0]);return m
def eye(r):
    """eyeball with a painted anime iris: ring, gradient, pupil, two highlights"""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=28,radius=r);o=bpy.context.object;smooth(o);m=D.materials.new('eye');m.use_nodes=True;n=m.node_tree;N=n.nodes;L=n.links;N.clear();out=N.new('ShaderNodeOutputMaterial');em=N.new('ShaderNodeEmission');L.new(em.outputs[0],out.inputs[0])
    tc=N.new('ShaderNodeTexCoord');s=N.new('ShaderNodeSeparateXYZ');L.new(tc.outputs['Object'],s.inputs[0])
    def ma(op,a,b=0):
        q=N.new('ShaderNodeMath');q.operation=op
        for i,v in enumerate((a,b)):
            if isinstance(v,(int,float)): q.inputs[i].default_value=v
            else: L.new(v,q.inputs[i])
        return q.outputs[0]
    x=ma('DIVIDE',s.outputs[0],r);z=ma('DIVIDE',s.outputs[2],r);dist=lambda cx,cz,sx=1,sz=1:ma('SQRT',ma('ADD',ma('POWER',ma('DIVIDE',ma('SUBTRACT',x,cx),sx),2),ma('POWER',ma('DIVIDE',ma('SUBTRACT',z,cz),sz),2)))
    cur=lin('#f4f1f6')
    def over(prev,mask,col):
        q=N.new('ShaderNodeMix');q.data_type='RGBA';Q=[t for t in q.inputs if t.type=='RGBA']
        if isinstance(prev,tuple): Q[0].default_value=prev
        else: L.new(prev,Q[0])
        if isinstance(col,tuple): Q[1].default_value=col
        else: L.new(col,Q[1])
        L.new(mask,q.inputs[0]);return [t for t in q.outputs if t.type=='RGBA'][0]
    d=dist(0,0,.52,.6);c=over(cur,ma('GREATER_THAN',z,.38),lin('#a9a6c8'));c=over(c,ma('LESS_THAN',d,1),lin('#1c2a3a'));gr=N.new('ShaderNodeValToRGB');gr.color_ramp.elements[0].color=lin('#8fe0f0');gr.color_ramp.elements[1].color=lin('#1f5878');mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=-.5;mr.inputs[2].default_value=.35;L.new(z,mr.inputs[0]);L.new(mr.outputs[0],gr.inputs[0]);c=over(c,ma('LESS_THAN',d,.84),gr.outputs[0]);c=over(c,ma('LESS_THAN',dist(0,0,.21,.27),1),lin('#08121c'));c=over(c,ma('LESS_THAN',dist(-.17,.24,.13,.15),1),(1.6,1.6,1.6,1));c=over(c,ma('LESS_THAN',dist(.18,-.24,.07,.07),1),(1.3,1.3,1.3,1))
    L.new(c,em.inputs[0]);o.data.materials.append(m);return o
def lathe(name,fn,nu,nv,mat,closed=True,ol=.003,sol=.0):
    vs=[];fs=[]
    for j in range(nv+1):
        for i in range(nu): vs.append(fn(i/nu if closed else i/(nu-1),j/nv))
    for j in range(nv):
        for i in range(nu if closed else nu-1): a=j*nu+i;b=j*nu+(i+1)%nu;fs.append((a,b,b+nu,a+nu))
    me=D.meshes.new(name);me.from_pydata(vs,[],fs);o=link(D.objects.new(name,me));me.materials.append(mat);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);smooth(o)
    if sol: s=o.modifiers.new('sol','SOLIDIFY');s.thickness=sol;s.offset=1
    if ol: outline(o,ol)
    return o
def cap(c,rx,ry,h,mat):
    def f(u,v):
        a=u*math.tau;e=math.cos(v*math.pi/2)**.72;z=math.sin(v*math.pi/2)**.9;pl=1+.012*math.cos(a*6);return (c[0]+rx*e*pl*math.sin(a),c[1]-ry*e*pl*math.cos(a),c[2]+h*z)
    o=lathe('cap',f,64,20,mat);at=o.data.attributes.new('rest','FLOAT_VECTOR','POINT');at.data.foreach_set('vector',[x for v in o.data.vertices for x in (math.atan2(v.co.x-c[0],-(v.co.y-c[1]))*.0955/2,0,(v.co.z-c[2])*.9+.02)]);return o
def peak(c,rx,ry,mat):
    def f(u,v):
        a=(u-.5)*2.3;k=1+v*.40*math.cos(a*1.25)**1.2 if math.cos(a*1.25)>0 else 1;return (c[0]+rx*k*math.sin(a),c[1]-ry*k*math.cos(a),c[2]+.004-.03*v*v-.018*math.sin(a)**2)
    return lathe('peak',f,30,8,mat,False,.003,.005)
def hairfringe(c,rx,ry,mat):
    random.seed(4);bm=bmesh.new()
    for k in range(84):
        a=math.pi*2*k/84+random.uniform(-.04,.04);fr=math.cos(a);ln=(.019 if fr>.75 else .05 if fr>.2 else .085)*random.uniform(.75,1.25);w=.0115*random.uniform(.8,1.2)
        if abs(math.sin(a))>.93: ln*=1.25
        base=Vector((c[0]+rx*math.sin(a),c[1]-ry*math.cos(a),c[2]+.002));out=Vector((math.sin(a),-math.cos(a),0));tan=Vector((math.cos(a),math.sin(a),0));sw=random.uniform(-.35,.35);rows=[]
        for j in range(5):
            t=j/4;ce=base+Vector((0,0,-ln*t))+out*(.006*math.sin(t*2.4)+.001-(.012*t if fr<.2 else 0))+tan*sw*ln*t*t;ww=w*(1-t**1.6)+.0004;rows.append([bm.verts.new(ce-tan*ww),bm.verts.new(ce+out*.006*(1-t)),bm.verts.new(ce+tan*ww)])
        for j in range(4):
            for i in range(2): bm.faces.new((rows[j][i],rows[j][i+1],rows[j+1][i+1],rows[j+1][i]))
    me=D.meshes.new('hair');bm.to_mesh(me);o=link(D.objects.new('hair',me));me.materials.append(mat);smooth(o);return outline(o,.0018)
def goggles(c,rx,ry):
    st=toon('strap','#2a2026','#0c0a10','#5a4a52');lens=toon('lens','#9fe4ff','#2c6c98','#f2fdff',rim=.6);objs=[lathe('strap',lambda u,v:(c[0]+rx*math.sin(u*math.tau),c[1]-ry*math.cos(u*math.tau),c[2]+(v-.5)*.017+.012*math.cos(u*math.tau)),64,2,st,True,.002,.004)]
    for s in(1,-1):
        a=s*.40;bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=1);o=bpy.context.object;o.scale=(.031,.015,.022);o.location=(c[0]+(rx+.004)*math.sin(a),c[1]-(ry+.004)*math.cos(a),c[2]+.012);o.rotation_euler=(-.15,0,a);o.data.materials.append(lens);smooth(o);objs.append(o)
        bpy.ops.mesh.primitive_torus_add(major_radius=.0265,minor_radius=.0055,major_segments=32,minor_segments=10);q=bpy.context.object;q.scale=(1.2,.86,1);q.rotation_euler=(math.pi/2-.15,0,a);q.location=o.location;q.data.materials.append(st);smooth(q);objs.append(q)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0];bpy.ops.object.convert(target='MESH');bpy.ops.object.transform_apply();bpy.ops.object.join();return bpy.context.object
def brow(b,_,s,EY,mat,hd):
    e=EY[0] if (EY[0].location.x>0)==(s>0) else EY[1];ex,ey,ez=e.matrix_world.translation if False else e.location;pts=[]
    from mathutils.bvhtree import BVHTree
    bv=BVHTree.FromPolygons([v.co for v in b.data.vertices],[p.vertices for p in b.data.polygons if len(set(p.vertices))>2 and all(any(q.group==b.vertex_groups['body'].index for q in b.data.vertices[i].groups) for i in p.vertices)])
    rows=[];w=.021
    for i in range(9):
        t=i/8;x=ex+s*lerp(-w,w*1.15,t);z=ez+.0235+.0045*math.sin(t*math.pi*.9)-.001*t;h=.0036*(1-.75*t);p=[]
        for q in(-1,1):
            hit=bv.ray_cast(Vector((x,-1,z+q*h)),Vector((0,1,0)))[0];p.append((hit if hit else Vector((x,ey-.03,z+q*h)))+Vector((0,-.0016,0)))
        rows.append(p)
    me=D.meshes.new('brow');me.from_pydata([v for r in rows for v in r],[],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(8)]);o=link(D.objects.new('brow',me));me.materials.append(ink_plain());return o
lerp=lambda a,b,t:a+(b-a)*t
def world(col,k=.35):
    w=D.worlds.new('w') if not S.world else S.world;S.world=w;w.use_nodes=True;bg=w.node_tree.nodes.get('Background');bg.inputs[0].default_value=lin(col);bg.inputs[1].default_value=k
def setup(w,h,samples=16):
    S.render.engine='BLENDER_EEVEE';S.render.resolution_x=w;S.render.resolution_y=h;S.eevee.taa_render_samples=samples;S.view_settings.view_transform='Standard';S.render.film_transparent=False
    c=link(D.objects.new('cam',D.cameras.new('cam')));S.camera=c;c.data.clip_start=.02;return c
def shoot(p):
    S.render.filepath=p;t=time.time();bpy.ops.render.render(write_still=True);print('SHOT',os.path.basename(p),round(time.time()-t,1))
if __name__=='__main__':
    clear();P=george();inkall();cam=setup(720,900);world('#26304e',.25);light('SUN',(-2,-3,4),(0,0,1),3.2,'#fff0dc',.02);print('H',P['H'],[k for k in P])
    e=P['eyeL'].matrix_world.translation;H=P['H']
    look(cam,(-.28,-1.05,e.z+.05),(0,0,e.z-.01),85);shoot(os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','')+'g1.png')
    look(cam,(-1.1,-3.6,1.1),(0,0,H*.5),62);shoot(os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','')+'g2.png')
