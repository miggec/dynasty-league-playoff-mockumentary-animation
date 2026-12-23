import subprocess,glob
F=sorted(glob.glob('au/*.png'));L=[]
for p in F:
    f=int(p[3:7]);d=1/12
    if f==61: d=.5
    if f==F and 0: pass
    L.append((p,d))
L[-1]=(L[-1][0],1.4)
open('list.txt','w').write(''.join(f"file '{p}'\nduration {d}\n" for p,d in L)+f"file '{L[-1][0]}'\n")
subprocess.run('ffmpeg -loglevel error -y -f concat -safe 0 -i list.txt -vf fps=24,format=yuv420p -c:v libx264 -crf 17 -movflags +faststart george-test.mp4',shell=True,check=True);print(len(F),'frames')
