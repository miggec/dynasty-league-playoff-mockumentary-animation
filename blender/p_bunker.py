"""The bunker's own set: a steel door that opens, pipes, lamps and the clutter on the table."""
from props import *
R9=math.pi/2;ST='#56707a';SD='#455a63';SR='#33444c';ME='#9aa7ab';DK='#1b1e22'
def bolt(x,y,z,r=.012,c=SR,d=.012): cyl(r,r,d,c,(x,y,z),(R9,0,0),8,b=.004)
# ---- the leaf: hinge edge at x=0, .93 wide, 2.02 high, 5 cm thick, standing on y=.02
grp('leaf');W,H=.93,2.02;box(W-.02,H,.044,ST,(W/2,.02+H/2,0),bev=.008)
for s in(1,-1):
    z=s*.026
    for x in(.055,W-.055): box(.075,H-.03,.016,SD,(x,.02+H/2,z),bev=.006)
    for y in(.075,.72,1.36,H-.045): box(W-.04,.075,.016,SD,(W/2,y,z),bev=.006)
    for x in(.055,W-.055): [bolt(x,.12+i*.150,s*.037) for i in range(13)]
    for y in(.72,1.36): [bolt(.17+i*.148,y,s*.037) for i in range(5)]
    box(.10,.20,.014,ME,(W-.085,1.02,s*.040),bev=.006);[bolt(W-.085,1.02+d,s*.049,.007,SR,.008) for d in(-.08,.08)];cyl(.026,.026,.03,ME,(W-.085,1.045,s*.052),(R9,0,0))
    box(.30,.12,.006,'#caa24a',(W/2,1.60,s*.026),bev=.002)
box(.012,.13,.03,ME,(W-.008,1.045,0),bev=.003)
for y in(.26,1.05,1.84): cyl(.022,.022,.17,SR,(-.012,y,.030),n=14);box(.15,.09,.012,SR,(.07,y,.046),bev=.004)
# ---- lever, turning about its spindle at the origin; the grip runs towards the hinge
grp('lever');cyl(.016,.016,.150,ME,(0,0,0),(R9,0,0),12)
for s in(1,-1): tube([(0,0,s*.070),(-.02,0,s*.079),(-.06,-.001,s*.080),(-.125,-.004,s*.080),(-.137,-.004,s*.070)],.0115,ME,10,6);ball=None
# ---- the frame: the hole is .96 x 2.06, the wall is 24 cm thick behind z=0
grp('frame');w,h=.96,2.06
for s in(1,-1): box(.13,h+.12,.05,SD,(w/2+s*(w/2+.055),(h+.12)/2,.012),bev=.010);box(.03,h,.27,SR,(w/2+s*(w/2+.010),h/2,-.115),bev=.004);[bolt(w/2+s*(w/2+.075),.18+i*.30,.040,.013) for i in range(7)]
box(w+.24,.13,.05,SD,(w/2,h+.055,.012),bev=.010);box(w+.05,.03,.27,SR,(w/2,h+.008,-.115),bev=.004);box(w+.04,.024,.30,SR,(w/2,.006,-.10),bev=.006);[bolt(.05+i*.215,h+.075,.040,.013) for i in range(5)]
# stop that the leaf closes against, on the room side
for s in(1,-1): box(.022,h,.022,SR,(w/2+s*(w/2-.012),h/2,-.012),bev=.004)
box(w,.022,.022,SR,(w/2,h-.012,-.012),bev=.004)
# ---- a caged bulkhead lamp, facing +z
grp('cage');cyl(.105,.105,.035,SR,(0,0,.0175),(R9,0,0),24)
for a in range(4): t=a*math.pi/4;tube([(math.cos(t)*.092*k,math.sin(t)*.092*k,.02+.085*(1-k*k)**.5) for k in(-1,-.8,-.4,0,.4,.8,1)],.0045,DK,6,4)
tube([(math.cos(a*math.tau/16)*.070,math.sin(a*math.tau/16)*.070,.075) for a in range(16)],.0045,DK,6,2,True)
grp('bulb');o=lathe([(.001,.0),(.066,.0),(.070,.02),(.056,.05),(.03,.066),(0,.070)],'#fff2cc',(0,0,.028),(R9,0,0),20)
# ---- pipework, 6.4 m along x, with brackets, a joint and a valve
grp('pipes');P1='#7a4a34';P2='#6d6f62'
cyl(.055,.055,6.5,P2,(0,0,0),(0,0,R9),16);cyl(.032,.032,6.5,P1,(0,-.125,.02),(0,0,R9),12);cyl(.016,.016,6.5,ME,(0,.095,.0),(0,0,R9),8)
for x in(-2.7,-1.35,0,1.35,2.7): box(.05,.30,.03,SR,(x,-.02,-.055),bev=.006);tube([(x,.0,-.05),(x,.060,-.02),(x,.062,.03),(x,.0,.062),(x,-.062,.03),(x,-.060,-.02)],.009,SR,6,3,True)
for x in(-2.0,.75,2.35): cyl(.072,.072,.09,P2,(x,0,0),(0,0,R9),16);[cyl(.080,.080,.014,SR,(x+d,0,0),(0,0,R9),8) for d in(-.045,.045)]
cyl(.018,.018,.09,ME,(-2.35,-.125,.07),(R9,0,0),10);tube([(-2.35+math.cos(a*math.tau/18)*.065,-.125+math.sin(a*math.tau/18)*.065,.115) for a in range(18)],.0085,'#a8322a',8,2,True);[tube([(-2.35,-.125,.112),(-2.35+math.cos(a)*.062,-.125+math.sin(a)*.062,.115)],.005,'#a8322a',6,0) for a in(.5,2.07,3.64,5.21)]
# ---- on the table
grp('mug');CU='#dfe3da';lathe([(0,.004),(.034,.004),(.038,.010),(.040,.088),(.0415,.093),(.0385,.094),(.036,.088),(.034,.014),(0,.012)],CU,(0,0,0),n=28);tube([(.038,.074,0),(.060,.076,0),(.069,.055,0),(.060,.032,0),(.038,.026,0)],.0058,CU,8,6);lathe([(.0402,.066),(.0412,.066),(.0415,.074),(.0406,.074)],'#2b4c8c',(0,0,0),n=28)
grp('tea');lathe([(0,.074),(.0355,.074)],'#7a4418',(0,0,0),n=24)
grp('pencil');cyl(.0042,.0042,.150,'#d9a21c',(0,.078,0),n=6,b=.0005);lathe([(.0004,-.015),(.0014,-.011),(.0042,.0)],'#e8c792',(0,.003,0),n=8);cyl(.0044,.0044,.012,'#b9c4c9',(0,.158,0),n=8);cyl(.0040,.0040,.010,'#d9707c',(0,.168,0),n=8)
grp('ruler');box(.32,.0035,.032,'#c79a5a',(0,.0018,0),bev=.001)
grp('stapler');box(.040,.012,.150,DK,(0,.006,0),bev=.004);box(.034,.022,.145,'#8a2a2a',(0,.034,-.002),(-.10,0,0),bev=.009,seg=3);box(.028,.012,.135,ME,(0,.020,0),(-.05,0,0),bev=.003)
# ---- filing cabinet, a drawer not quite shut, and a stack of box files
grp('cabinet');CB='#5d6a58';CE='#4b5747';box(.48,1.32,.58,CB,(0,.67,0),bev=.012)
for i in range(4): z=.291+(.10 if i==2 else 0);y=.19+i*.325;box(.44,.300,.024,CE,(0,y,z),bev=.008);box(.13,.022,.030,ME,(0,y+.02,z+.022),bev=.006);box(.12,.045,.006,'#e4dcc0',(0,y+.085,z+.014),bev=.001);(box(.42,.26,.10,CE,(0,y,.24),bev=.004) if i==2 else 0)
for i,(c,r) in enumerate((('#7a3a30',.05),('#3f4f6a',-.08),('#6a5a34',.03))): box(.33,.075,.26,c,(-.02,1.372+i*.077,.0),(0,r,0),bev=.006);box(.30,.055,.24,'#e6dfc8',(-.012,1.372+i*.077,.013),(0,r,0),bev=.002)
write('bset')
