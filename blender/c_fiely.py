from more import *
c=Char('fiely',dict(age=.5,muscle=.98,weight=.68,height=.82,proportions=.62),{'eyes/*-eye-scale-incr':1.1,'eyes/*-eye-height2-incr':.3,'head/head-square':.6,'chin/chin-width-incr':.6,'chin/chin-height-incr':.2,'nose/nose-scale-horiz-incr':.25,'neck/neck-scale-horiz-incr':.6,'arms/*-upperarm-muscle-incr':.7,'torso/torso-vshape-incr':.6,'torso/torso-muscle-pectoral-incr':.7})
marks(c);c.makehead(lambda p:p.z>c.nz-.095 and abs(p.x)<.15,dict(w=.026,h=.0068,th=.003,z=.0235,arch=.003))
pn=pants(c,.006,.014,-.005,c.ank+.005,flare=.004,sim=1);t=shirt(c,.012,-.055,0,.010,.52,arm=.004,inner=pn,neck=.004,tilt=-.55,gap=.006);collar(c,t,.012,.004,5,1.0,lean=-.55,sm=10);cuffs(c,t,.016,.004,5);bare(c,.52);shoes(c,.028,.012,.0245);c.hands(sw=0)
p=loop(c,t,.085,c.nz-.125,.0026,7);disc(c,t,p,.022,.006,7);c.meta['loc']=[round(x/c.unit,4) for x in js(p-Vector((0,0,c.zmin)))]
C1='#5a3a22';C2='#6d492c';HI='#9c7044'
line=lambda a:(lambda f:.68 if f<.8 else lerp(.68,.02,ss(.8,1.3,f)) if f<1.3 else lerp(.02,-.38,ss(1.4,2.2,f)))(abs(a))
h=cropped(c,C1,HI,line,110,.026,.0092,3,0);random.seed(8)
for k in range(15): a=lerp(-.85,.85,k/14);h.lock(a,.72-.1*abs(a),((a*.5,-.35,1),(a*.4+.1,.4,.8)),.034,.0105,C2 if k%2 else C1,HI if k%2 else None,lift=.004,rise=.5)
put(c,'hair',h);beard(c,C1,C2,rows=6,cols=30,ln=.016,w=.0076,drop=.042,seed=2,must=.018,mw=.0054);c.write()
