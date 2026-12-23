from outfit import *
LO='lo' in sys.argv
def player(id,macro,pad,tg={}):
    c=Char(id+('_lo' if LO else ''),macro,{'eyes/*-eye-scale-incr':1.1,**tg});marks(c);c.lod=.24 if LO else 0;c.makehead((lambda p:p.z>c.nz-.075 and abs(p.x)<.14 and p.y<c.ny-.02) if LO else (lambda p:p.z>c.nz-.075 and abs(p.x)<.14))
    n0=len(c.parts);sh=c.h('upperarm01.L');b=c.zmin
    pn=c.peel('pants',['helper-tights'],lambda p:p.z<c.waist+.03 and p.z>c.ank-.03 and abs(p.x)<c.wr-.05,0,lambda p:.006+.006*ss(c.waist-.02,c.waist-.18,p.z)*ss(c.knee-.05,c.knee+.1,p.z));c.slice(pn,(0,0,c.waist-.0),(0,0,1),True);c.slice(pn,(0,0,c.ank-.005),(0,0,-1),True);c.add(pn,'cloth',vr=(.79,.996))
    # jersey stretched over shoulder pads
    ab=lambda p:Vector((abs(p.x),p.y,p.z))
    def off(p):
        q=ab(p);d=(q-sh-Vector((-.03,0,.03)));cap_=math.exp(-(d.x/.085)**2-(d.z/.075)**2);ch=math.exp(-((p.z-sh.z+.07)/.10)**2)*(abs(p.x)<sh.x);return .013+pad*(cap_*1.0+ch*.55)-.006*ss(c.nz-.03,c.nz+.02,p.z)
    t=c.peel('jersey',['helper-tights'],lambda p:p.z>c.waist-.1 and p.z<c.nz+.07 and (p.z>c.hipz or abs(p.x)>.2),1,off);a,e=sh,c.h('lowerarm01.L');sd=(e-a).normalized();sp=a+(e-a)*.47
    c.slice(t,(0,0,c.waist-.035),(0,0,-1),True,lambda p:abs(p.x)<sh.x*.9);c.slice(t,(0,c.ny,c.nz+.004),(0,-.45,1),True,lambda p:abs(p.x)<.17 and p.z>c.nz-.10)
    for s in(1,-1): c.slice(t,(s*sp.x,sp.y,sp.z),(s*sd.x,sd.y,sd.z),True,lambda p:p.x*s>sh.x)
    c.armhole(t);c.outside(t,pn,.004);c.hem(t);c.add(t,'cloth',vr=(.004,.79));collar(c,t,.012,.004,5,1.,lean=-.45,sm=10)
    ar=c.peel('arms',['body'],lambda p:abs(p.x)>sh.x+.02 and p.z>c.hipz-.1 and (ab(p)-a).dot(sd)>.05,0,lambda p:.0005);c.slice(ar,tuple(c.h('wrist.L')),tuple((c.h('wrist.L')-e).normalized()),True,lambda p:p.x>0);w=c.h('wrist.R');c.slice(ar,tuple(w),tuple((w-c.h('lowerarm01.R')).normalized()),True,lambda p:p.x<0);c.add(ar,'cloth',region='arm')
    wl=c.h('wrist.L');ax=(wl-c.h('lowerarm01.L')).normalized();c.hands(sw=1,off=.003,sel=lambda p:(ab(p)-wl).dot(ax)>-.03 and p.z>.35*c.J['hips'].y)
    shoes(c,.035,.013,.0245);c.meta['hr']=round(max(abs(c.co[i].x) for p in c.headp for i in p if c.co[i].z>c.eyec['L'].z and True)/c.unit,4);c.write()
if __name__=='__main__':
    k=sys.argv[1]
    if k=='back': player('pback',dict(age=.45,muscle=.86,weight=.5,height=.6,proportions=.8,african=.5,caucasian=.5),.034)
    if k=='line': player('pline',dict(age=.5,muscle=.85,weight=.92,height=.72,proportions=.5,african=.5,caucasian=.5),.04)
    if k=='end': player('pend',dict(age=.48,muscle=.88,weight=.62,height=.85,proportions=.85,african=.4,caucasian=.6),.036)
