import os
import bpy,re
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pack.py')).read().split("p=os.path")[0]
exec(src)
import collections
for nm,A,arm in(('fold',B,lambda f:0),('hand',H,lambda f:min(30,round(f*2/(48*.7)*30)))):
    out=[]
    for f in range(0,len(A),4):
        T=tr[arm(f)];o=BVHTree.FromPolygons(A[f].tolist(),FA).overlap(T);c=collections.Counter()
        for a,b in o:
            q=bod[arm(f)][Fc[b][0]];dp=max(( -((Vector(A[f][k])-T.find_nearest(Vector(A[f][k]))[0]).dot(T.find_nearest(Vector(A[f][k]))[1])) for k in FA[a]));c[(round(float(q[0]),1),round(float(-q[1]),1),'deep' if dp>.004 else 'graze')]+=1
        out.append((f,len(o),c.most_common(4)))
    print(nm,*out,sep='\n ')
