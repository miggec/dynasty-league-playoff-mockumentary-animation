import os
from george import *
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','')+'au/';os.makedirs(OUT,exist_ok=True)
clear();U=['eye-left-closure','eye-right-closure','eye-left-opened-up','eye-right-opened-up','eyebrows-left-up','eyebrows-right-up','mouth-open'];P=george(keys=U);r=P['rig']
def rot(bn,ax,deg):
    bpy.context.view_layer.update();p=r.pose.bones[bn];h=p.matrix.translation.copy();p.matrix=Matrix.Translation(h)@Matrix.Rotation(math.radians(deg),4,ax)@Matrix.Translation(-h)@p.matrix;bpy.context.view_layer.update()

def aim(bns,d):
    for bn in bns:
        bpy.context.view_layer.update();p=r.pose.bones[bn];h=p.matrix.translation.copy();q=(p.tail-p.head).normalized().rotation_difference(Vector(d).normalized()).to_matrix().to_4x4();p.matrix=Matrix.Translation(h)@q@Matrix.Translation(-h)@p.matrix
    bpy.context.view_layer.update()
for s_,x in(('L',1),('R',-1)): aim(['upperarm01.'+s_,'upperarm02.'+s_],(.20*x,.03,-1));aim(['lowerarm01.'+s_,'lowerarm02.'+s_,'wrist.'+s_],(.07*x,-.02,-1))
rot('upperleg01.L','Y',5);rot('upperleg01.R','Y',-5);rot('foot.L','X',30);rot('foot.R','X',30)
TOP=.93;r.rotation_euler=(-math.pi/2,0,0);r.location=(0,0,TOP+.135) # head toward +y, face up
bpy.context.view_layer.update()
dg=bpy.context.evaluated_depsgraph_get();lo=min((P[k].evaluated_get(dg).matrix_world@v.co).z for k in('shirt','pants') for v in P[k].evaluated_get(dg).data.vertices);r.location.z-=lo-TOP-.004;bpy.context.view_layer.update();dg.update()
ys=[(P[k].evaluated_get(dg).matrix_world@v.co).y for k in('skin','boots') for v in P[k].evaluated_get(dg).data.vertices];y0,y1=min(ys),max(ys);print('len',y0,y1)
# collider: a frozen, joined copy of the posed body
vs=[];fs=[]
for k in('skin','shirt','pants','boots'):
    e=P[k].evaluated_get(dg);m=e.data;o=len(vs);vs+=[e.matrix_world@v.co for v in m.vertices];fs+=[tuple(i+o for i in p.vertices) for p in m.polygons]
me=D.meshes.new('col');me.from_pydata(vs,[],fs);col=link(D.objects.new('col',me));col.hide_render=True;cm=(y0+y1)/2
steel=toon('steel','#9db0bd','#465a78','#dcebf2',rim=.2);dk=toon('dk','#5a6a7a','#232c44','#8ea0ae')
sl=box('slab',(.78,y1-y0+.36,.06),(0,cm,TOP-.03),steel,.02,.004);box('ped',(.3,.5,TOP-.05),(0,cm,TOP/2-.03),dk,.03,.004)
box('pillow',(.24,.13,.05),(0,y1-.13,TOP+.02),dk,.02,.003)
for o,t,f in((col,.006,20),(sl,.006,20)):
    o.modifiers.new('c','COLLISION');o.collision.thickness_outer=t;o.collision.cloth_friction=f
def tiles(name,c,sh,hi,line,sc):
    def tx(N,L,A,B,cc,shc,hc):
        tc=N.new('ShaderNodeTexCoord');bk=N.new('ShaderNodeTexBrick');bk.offset=0;bk.inputs['Scale'].default_value=1;bk.inputs['Brick Width'].default_value=sc;bk.inputs['Row Height'].default_value=sc;bk.inputs['Mortar Size'].default_value=sc*.018;bk.inputs['Mortar Smooth'].default_value=.1;L.new(tc.outputs['Generated' if 0 else 'UV'],bk.inputs['Vector'])
        for sock,x in((A[0],shc),(A[1],cc),(B[1],hc)):
            q=N.new('ShaderNodeMix');q.data_type='RGBA';Q=[s for s in q.inputs if s.type=='RGBA'];Q[0].default_value=x;Q[1].default_value=tuple(v*line for v in x[:3])+(1,);L.new(bk.outputs['Fac'],q.inputs[0]);L.new([s for s in q.outputs if s.type=='RGBA'][0],sock)
    return toon(name,c,sh,hi,tex=tx,steps=(.10,.55))
def quad(name,pts,uv,mat):
    m=D.meshes.new(name);m.from_pydata(pts,[],[(0,1,2,3)]);u=m.uv_layers.new();[setattr(u.data[i],'uv',q) for i,q in enumerate(uv)];o=link(D.objects.new(name,m));m.materials.append(mat);return o
quad('floor',[(-5,-4,0),(5,-4,0),(5,5,0),(-5,5,0)],[(0,0),(10,0),(10,9),(0,9)],tiles('fl','#557584','#1d2c48','#7fa3ae',.55,.5));quad('wall',[(-2.6,-4,0),(-2.6,5,0),(-2.6,5,4),(-2.6,-4,4)],[(0,0),(9,0),(9,4),(0,4)],tiles('wl','#3f6070','#16223c','#628a98',.6,.3));quad('wall2',[(-5,3.2,0),(5,3.2,0),(5,3.2,4),(-5,3.2,4)],[(0,0),(10,0),(10,4),(0,4)],tiles('wl2','#3f6070','#16223c','#628a98',.6,.3))
# toe tag
tag=box('tag',(.075,.004,.05),(0,0,0),toon('tag','#ecd9a4','#a8845c','#fff2cc'),.002,.0015)
# the sheet: real cloth
nx,ny=84,96;Wd,Ln=1.28,(y1-y0)*.86;yy=y0-.10;ve=[((i/nx-.5)*Wd,yy+j/ny*Ln,TOP+.36+.05*math.sin(j/ny*7)+.03*math.sin(i/nx*9)) for j in range(ny+1) for i in range(nx+1)];fa=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]
sm=D.meshes.new('sheet');sm.from_pydata(ve,[],fa);sh=link(D.objects.new('sheet',sm));sm.materials.append(toon('linen','#a9d3dc','#3f6a96','#e6f7f8',rim=.15,steps=(.2,.58)));smooth(sh)
c=sh.modifiers.new('cloth','CLOTH');q=c.settings;q.quality=7;q.mass=.35;q.tension_stiffness=q.compression_stiffness=18;q.shear_stiffness=8;q.bending_stiffness=.35;q.air_damping=1.6;c.collision_settings.distance_min=.006;c.collision_settings.collision_quality=3;c.collision_settings.use_self_collision=True;c.collision_settings.self_distance_min=.006
ss_=sh.modifiers.new('s','SUBSURF');ss_.levels=ss_.render_levels=1;so=sh.modifiers.new('th','SOLIDIFY');so.thickness=.004
import numpy as np
FEND=90;S.frame_start=1;S.frame_end=FEND;S.render.fps=24;NPY=OUT+'sheet.npy'
if os.environ.get('SIM'):
    c.point_cache.frame_start=1;c.point_cache.frame_end=FEND;ss_.show_viewport=so.show_viewport=False
    for o in D.objects:
        if o not in(sh,col,sl): o.hide_viewport=True
    t0=time.time();A=np.zeros((FEND,len(sm.vertices)*3),np.float32)
    for f in range(1,FEND+1):
        S.frame_set(f);e=sh.evaluated_get(bpy.context.evaluated_depsgraph_get());e.data.vertices.foreach_get('co',A[f-1])
    np.save(NPY,A);print('SIM',round(time.time()-t0,1));sys.stdout.flush();os._exit(0)
sh.modifiers.remove(c);A=np.load(NPY)
INK_sheet=(sh,.003)
def keyv(nm,fr,v):
    for o in P.values():
        if isinstance(o,bpy.types.Object) and o.type=='MESH' and o.data.shape_keys:
            for k in o.data.shape_keys.key_blocks:
                if k.name.startswith(nm): k.value=v;k.keyframe_insert('value',frame=fr)
for s in('left','right'):
    for f,v in((1,1),(66,1),(69,0),(90,0)): keyv(f'eye-{s}-closure',f,v)
    for f,v in((1,0),(67,0),(71,1),(90,.9)): keyv(f'eye-{s}-opened-up',f,v)
    for f,v in((1,0),(67,0),(71,1),(90,.9)): keyv(f'eyebrows-{s}-up',f,v)
print('keys on skin',[k.name for k in P['skin'].data.shape_keys.key_blocks])
inkall()
cam=setup(int(os.environ.get('RX','960')),int(os.environ.get('RY','540')),int(os.environ.get('SP','10')));world('#2a3a62',.22)
light('SPOT',(.55,cm+1.0,3.0),(0,cm,TOP),330,'#fff4dc',.03,spot_size=1.0,spot_blend=.25);light('AREA',(2.6,-1.6,2.4),(0,cm,TOP),26,'#8fb4ff',1.5)
sp=None
for s_ in 'LR':
    e=P['eye'+s_];e.rotation_mode='XYZ'
    for f,v in((1,0),(76,0),(79,.42),(90,.42)): e.rotation_euler=(0,0,v);e.keyframe_insert('rotation_euler',frame=f)
def campos(f):
    t=(f-1)/89
    if f<=62: u=(f-1)/61;u=u*u*(3-2*u);look(cam,(lerp(1.5,.95,u),lerp(y0-1.15,y0-.25,u),lerp(1.95,1.62,u)),(0,lerp(cm-.1,cm+.22,u),TOP+.08),lerp(38,44,u))
    else: u=(f-63)/27;look(cam,(lerp(.16,.12,u),lerp(y1-.62,y1-.52,u),TOP+lerp(1.02,.86,u)),(0,y1-.10,TOP+.12),66)
F=[int(x) for x in os.environ.get('F','40,86').split(',')] if os.environ.get('F')!='all' else range(1,FEND+1,2)
a,bn=(int(x) for x in os.environ.get('PART','0/1').split('/'))
for i,f in enumerate(F):
    if i%bn!=a: continue
    S.frame_set(f);sm.vertices.foreach_set('co',A[f-1]);sm.update();campos(f);bpy.context.view_layer.update();lf=(P['boots'].matrix_world@r.pose.bones['toe1-1.L'].head) if 0 else r.matrix_world@r.pose.bones['toe1-1.L'].head;tag.location=(lf.x+.03,lf.y-.035,lf.z-.03);tag.rotation_euler=(.1,.06*math.sin(f*.12),.35);p=OUT+f'{f:04d}.png';(os.path.exists(p) and not os.environ.get('FORCE')) or shoot(p)
