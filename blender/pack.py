import bpy
import numpy as np,json,base64,os
W=os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','')
B=np.load(W+'sB.npy');H=np.load(W+'sH.npy');import json as J,sys
from mathutils.bvhtree import BVHTree
from mathutils import Vector
ld=lambda n:J.load(open(W+'pose/'+n+'.json'));bl=lambda a:np.stack([a[:,0],-a[:,2],a[:,1]],1);ds=ld('dead');Fc=np.array(ds['I']).reshape(-1,3).tolist()
NX,NZ=72,60;FA=[(j*(NX+1)+i,j*(NX+1)+i+1,(j+1)*(NX+1)+i+1,(j+1)*(NX+1)+i) for j in range(NZ) for i in range(NX)]
bod=[bl(np.array(ld(f'arm{i}')['V']).reshape(-1,3)) for i in range(31)]
tr=[BVHTree.FromPolygons(b.tolist(),Fc) for b in bod]
def fix(A,arm):
    n0=n1=0
    for f in range(len(A)):
        T=tr[arm(f)]
        for it in range(3):
            for k,v in enumerate(A[f]):
                h,n,_,dd=T.find_nearest(Vector(v),.03)
                if h is None: continue
                s=(Vector(v)-h).dot(n)
                if s<.0055: A[f][k]=h+n*.0065
        n0=max(n0,len(BVHTree.FromPolygons(A[f].tolist(),FA).overlap(T)))
    print('worst crossing pairs left',n0)
print(B.shape,H.shape,'nan',np.isnan(B).any(),np.isnan(H).any())
sub=lambda A:np.concatenate([A[:-1:2],A[-1:]])
B=sub(B);H=sub(H);fix(B,lambda f:0);nh=len(H);fix(H,lambda f:min(30,round(f*2/(48*.7)*30)));A=np.concatenate([B,H]);P=np.stack([A[...,0],A[...,2],-A[...,1]],-1)
print('first frames differ by',np.abs(B[0]-H[0]).max())
lo=P.reshape(-1,3).min(0);sp=float((P.reshape(-1,3).max(0)-lo).max());Q=np.round((P-lo)/sp*65535).astype(np.uint16)
d=dict(nx=72,nz=60,lo=[round(float(x),5) for x in lo],sp=round(sp,6),clips=dict(fold=[0,len(B)],hand=[len(B),len(H)]),b=base64.b64encode(Q.tobytes()).decode())
p=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'2026','cast','')+'sheet.js';open(p,'w').write('const SHEET='+json.dumps(d,separators=(',',':'))+';\n');print(os.path.getsize(p)//1024,'KB',d['clips'],'lo',lo,'hi',P.reshape(-1,3).max(0))
