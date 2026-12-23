from hum import *
import bmesh,random
from mathutils import noise
S=bpy.context.scene;D=bpy.data
def lin(h): 
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
def link(o): S.collection.objects.link(o);return o
def toon(name,col,shade=None,hi=None,spec=0,rim=.0,tex=None,steps=(.22,.62)):
    """cel shader: light -> 3 flat bands, plus optional highlight and rim"""
    m=D.materials.new(name);m.use_nodes=True;n=m.node_tree;N=n.nodes;L=n.links;N.clear()
    o=N.new('ShaderNodeOutputMaterial');em=N.new('ShaderNodeEmission');L.new(em.outputs[0],o.inputs[0])
    d=N.new('ShaderNodeBsdfDiffuse');d.inputs[0].default_value=(1,1,1,1);sr=N.new('ShaderNodeShaderToRGB');L.new(d.outputs[0],sr.inputs[0])
    r=N.new('ShaderNodeValToRGB');r.color_ramp.interpolation='EASE'
    c=lin(col);sh=lin(shade) if shade else tuple(c[i]*(.30,.30,.46)[i] for i in range(3))+(1,);hc=lin(hi) if hi else tuple(min(1,c[i]*1.18+.02) for i in range(3))+(1,)
    e=r.color_ramp.elements;e[0].position=steps[0]-.012;e[0].color=(0,0,0,1);e[1].position=steps[0]+.012;e[1].color=(.5,.5,.5,1);a=e.new(steps[1]-.015);a.color=(.5,.5,.5,1);a=e.new(steps[1]+.015);a.color=(1,1,1,1)
    L.new(sr.outputs[0],r.inputs[0])
    mix1=N.new('ShaderNodeMix');mix1.data_type='RGBA';mix2=N.new('ShaderNodeMix');mix2.data_type='RGBA'
    mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=0;mr.inputs[2].default_value=.5;L.new(r.outputs[0],mr.inputs[0]);mr2=N.new('ShaderNodeMapRange');mr2.inputs[1].default_value=.5;mr2.inputs[2].default_value=1;L.new(r.outputs[0],mr2.inputs[0])
    A=[s for s in mix1.inputs if s.type=='RGBA'];B=[s for s in mix2.inputs if s.type=='RGBA'];o1=[s for s in mix1.outputs if s.type=='RGBA'][0];o2=[s for s in mix2.outputs if s.type=='RGBA'][0]
    L.new(mr.outputs[0],mix1.inputs[0]);L.new(mr2.outputs[0],mix2.inputs[0]);A[0].default_value=sh;A[1].default_value=c;B[1].default_value=hc;L.new(o1,B[0]);out=o2
    if tex: tex(N,L,A,B,c,sh,hc)
    if rim:
        lw=N.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.28;gt=N.new('ShaderNodeMath');gt.operation='GREATER_THAN';gt.inputs[1].default_value=.62;L.new(lw.outputs[1],gt.inputs[0]);mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=rim;L.new(gt.outputs[0],mu.inputs[0])
        ad=N.new('ShaderNodeMix');ad.data_type='RGBA';ad.blend_type='ADD';Q=[s for s in ad.inputs if s.type=='RGBA'];L.new(mu.outputs[0],ad.inputs[0]);L.new(out,Q[0]);Q[1].default_value=lin('#9fd6ff');out=[s for s in ad.outputs if s.type=='RGBA'][0]
    L.new(out,em.inputs[0]);return m
def ink():
    m=D.materials.get('ink')
    if m: return m
    m=D.materials.new('ink');m.use_nodes=True;n=m.node_tree;n.nodes.clear();o=n.nodes.new('ShaderNodeOutputMaterial');e=n.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=lin('#0d0a14');n.links.new(e.outputs[0],o.inputs[0]);m.use_backface_culling=True;return m
INK=[]
def outline(o,t=.0035,vg=None):
    INK.append((o,t));return o
def inkall():
    """outlines are separate shells that cast no shadow, so they never dirty the shading"""
    for o,t in INK:
        q=o.copy();q.data=o.data.copy();S.collection.objects.link(q);q.name=o.name+'_ink';q.data.materials.clear();q.data.materials.append(ink());m=q.modifiers.new('ink','SOLIDIFY');m.thickness=t;m.offset=1;m.use_flip_normals=True;m.use_rim=False;q.visible_shadow=False
        for p in q.data.polygons: p.material_index=0
        # keep only the flipped outer shell
        g=q.vertex_groups.new(name='shell');m.shell_vertex_group='shell';k=q.modifiers.new('mk','MASK');k.vertex_group='shell';k.invert_vertex_group=False
    INK.clear()
def smooth(o):
    for p in o.data.polygons: p.use_smooth=True
    return o
def box(name,size,loc,mat,bev=.01,ol=.004):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=size,verts=bm.verts);me=D.meshes.new(name);bm.to_mesh(me);o=link(D.objects.new(name,me));o.location=loc;me.materials.append(mat)
    if bev: b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3
    if ol: outline(o,ol)
    return o
def sub(body,name,groups,mat,lvl=1,off=0,ol=.003,extra=None):
    """peel a helper layer off the MakeHuman mesh so it deforms with the same skeleton"""
    o=body.copy();o.data=body.data.copy();link(o);o.name=name;ids={o.vertex_groups[g].index for g in groups}
    for m in list(o.modifiers):
        if m.type=='MASK': o.modifiers.remove(m)
    bm=bmesh.new();bm.from_mesh(o.data);dl=bm.verts.layers.deform.verify()
    kill=[v for v in bm.verts if not(ids & set(v[dl].keys())) or (extra and not extra(v.co))];bmesh.ops.delete(bm,geom=kill,context='VERTS');bm.to_mesh(o.data);bm.free();o.data.materials.clear();o.data.materials.append(mat)
    if off: d=o.modifiers.new('off','DISPLACE');d.strength=off;d.mid_level=0
    s=o.modifiers.new('sub','SUBSURF');s.levels=s.render_levels=lvl;smooth(o)
    if ol: outline(o,ol)
    return o
def look(cam,loc,tgt,lens=50):
    cam.location=loc;d=Vector(tgt)-Vector(loc);cam.rotation_euler=d.to_track_quat('-Z','Y').to_euler();cam.data.lens=lens
def light(kind,loc,tgt,e,col='#ffffff',size=.3,**k):
    l=D.lights.new(kind,kind);l.energy=e;l.color=lin(col)[:3];o=link(D.objects.new(kind,l));o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    if kind=='SUN': l.angle=size
    else: l.shadow_soft_size=size
    for a,b in k.items(): setattr(l,a,b)
    return o
