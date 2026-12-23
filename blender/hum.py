import bpy,importlib,sys,os,math,time,addon_utils
from mathutils import Vector,Matrix,Euler
import logging
sys.stdout.flush()
addon_utils.enable('cycles',default_set=True);addon_utils.enable('bl_ext.user_default.mpfb',default_set=True)
def imp(p,k):
    for a in list(sys.modules):
        if a.endswith(p): return getattr(importlib.import_module(a),k)
HS=imp('mpfb.services.humanservice','HumanService');TS=imp('mpfb.services.targetservice','TargetService');HP=imp('mpfb.entities.objectproperties','HumanObjectProperties');LS=imp('mpfb.services.locationservice','LocationService')
TR=LS.get_mpfb_data('targets')
def clear():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
def human(name,macro,targets):
    b=HS.create_human();b.name=name
    for k,v in macro.items(): HP.set_value(k,v,entity_reference=b)
    TS.reapply_macro_details(b)
    for k,v in targets.items(): TS.load_target(b,os.path.join(TR,k+'.target.gz'),weight=v)
    r=HS.add_builtin_rig(b,'default')
    return b,r
if __name__=='__main__':
    clear();b,r=human('george',dict(gender=1.0,age=.5,muscle=.45,weight=.35,height=.3,proportions=.6,caucasian=1.0,african=0.,asian=0.),{'nose/nose-point-up':.4})
    print('dims',b.dimensions[:],'verts',len(b.data.vertices),[m.type for m in b.modifiers],[g.name for g in b.vertex_groups if not g.name.startswith('joint')][:40])
    print('keys',[k.name for k in b.data.shape_keys.key_blocks][:20])
    print('bones',[x.name for x in r.data.bones][:200])
