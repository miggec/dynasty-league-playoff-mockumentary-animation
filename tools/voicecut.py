"""Cut the bunker recording and read the mouth shapes from it.
python3 tools/voicecut.py full.wav out_dir   (full.wav: 44.1 kHz stereo; needs numpy and ffmpeg)
Cuts fall only in pauses. Writes downfall.mp3 and visemes.js (30 frames a second: how open, how wide or round, how hissing)."""
import sys,wave,subprocess,numpy as np,json
CUT=[(0,6.2),(10.42,35.2),(36.5,42.2),(49.6,60.0),(67.8,109.3),(165.85,180.3),(195.9,198.8),(201.6,205.7),(210.6,219.7),(222.9,226.4)];XF=.10
def cut(src,out):
    w=wave.open(src);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32)/32768;y=np.zeros((0,2),np.float32);n=int(XF*sr);T=[];t=0
    for a,b in CUT:
        s=x[int(a*sr):int(b*sr)].copy()
        if len(y): r=np.sin(np.linspace(0,np.pi/2,n))[:,None];y[-n:]=y[-n:]*r[::-1]+s[:n]*r;T.append((round(len(y)/sr-XF,3),a,b));y=np.concatenate([y,s[n:]])
        else: T.append((0,a,b));y=s
    f=int(.25*sr);y[:f]*=np.linspace(0,1,f)[:,None];y[-f*3:]*=np.linspace(1,0,f*3)[:,None];w=wave.open(out+'/cut.wav','w');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(y*1.8,-1,1)*32767).astype(np.int16).tobytes());w.close();return T,len(y)/sr
def visemes(path):
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',path,'-ac','1','-ar','12000',path+'.12k.wav'],check=True);w=wave.open(path+'.12k.wav');sr=12000;x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float64)/32768;N=int(len(x)/sr*30);O=[];W=[];S=[];win=np.hamming(300)
    pre=np.append(x[0],x[1:]-.95*x[:-1]);E=[];F1=[];F2=[];Z=[]
    for i in range(N):
        c=int((i+.5)/30*sr);a=x[max(0,c-150):c+150];p=pre[max(0,c-150):c+150]
        if len(a)<300: E.append(-60);F1.append(500);F2.append(1400);Z.append(0);continue
        E.append(20*np.log10(np.sqrt((a**2).mean())+1e-5));sp=np.abs(np.fft.rfft(p*win,512))**2;f=np.arange(257)*sr/512;Z.append(sp[f>3200].sum()/(sp.sum()+1e-12))
        r=np.correlate(p*win,p*win,'full')[299:299+13];r[0]=r[0]*1.001+1e-9;R=np.array([[r[abs(j-k)] for k in range(12)] for j in range(12)]);lp=np.linalg.solve(R,r[1:]);z=np.roots(np.append(1,-lp));z=z[z.imag>.01];fr=np.angle(z)*sr/2/np.pi;bw=-np.log(np.abs(z))*sr/np.pi;q=sorted(fr[(bw<600)&(fr>220)&(fr<3300)])
        F1.append(q[0] if q else 500);F2.append(next((v for v in q[1:] if v>q[0]+250),1400) if q else 1400)
    med=lambda v,k=1:np.array([np.median(v[max(0,i-k):i+k+1]) for i in range(len(v))]);E,F1,F2,Z=np.array(E),med(F1),med(F2),np.array(Z)
    lo=np.array([np.percentile(E[max(0,i-150):i+150],12) for i in range(N)]);hi=np.array([np.percentile(E[max(0,i-45):i+45],96) for i in range(N)]);g=np.clip((E-np.maximum(lo+5,hi-26))/12,0,1)*np.clip((hi-lo-9)/8,0,1)
    loud=np.clip((hi+34)/20,.35,1);sib=np.clip((Z-.35)*3,0,1)*g;op=g*np.clip((F1-250)/480,.18,1)*(1-.8*sib)*(.55+.45*loud);wd=np.clip((F2-1350)/900,-1,1)*g
    sm=lambda v:np.convolve(np.pad(v,1,'edge'),[.22,.56,.22],'valid');D='0123456789abcdefghijklmnopqrstuvwxyz';e=lambda v:''.join(D[int(round(float(np.clip(k,0,1))*35))] for k in v);return e(sm(op)),e(sm(wd)*.5+.5),e(sm(sib)),e(np.clip(np.convolve(np.pad(g*loud,3,'edge'),np.ones(7)/7,'valid'),0,1))
if __name__=='__main__':
    src,out=sys.argv[1:3];T,L=cut(src,out);subprocess.run(['ffmpeg','-loglevel','error','-y','-i',out+'/cut.wav','-af','highpass=f=80,acompressor=threshold=-26dB:ratio=2.2:attack=8:release=180:makeup=7dB,alimiter=limit=0.92:level=false','-c:a','libmp3lame','-q:a','3',out+'/downfall.mp3'],check=True)
    v=visemes(out+'/cut.wav');open(out+'/visemes.js','w').write("// Mouth shapes read from the bunker recording by tools/voicecut.py, 30 a second: open, wide or round, hiss, loudness\nconst LIPS = "+json.dumps(v)+";\n");print('length',round(L,2));[print(*t) for t in T]
