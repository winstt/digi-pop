import numpy as np,json,subprocess,sys
def load(p,sr=22050):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
def melfb(sr,n,nb,fmin=30,fmax=10000):
    m=lambda f:2595*np.log10(1+f/700);im=lambda x:700*(10**(x/2595)-1)
    pts=im(np.linspace(m(fmin),m(fmax),nb+2));fr=np.fft.rfftfreq(n,1/sr);W=np.zeros((nb,len(fr)))
    for i in range(nb):
        a,b,c=pts[i:i+3];W[i]=np.clip(np.minimum((fr-a)/(b-a),(c-fr)/(c-b)),0,None)
    return W,pts[1:-1]
def analyse(path,grid,name):
    sr=22050;x=load(path,sr);n=2048;h=512;win=np.hanning(n)
    F=np.array([np.abs(np.fft.rfft(x[i:i+n]*win)) for i in range(0,len(x)-n,h)]);t=(np.arange(len(F))*h+n/2)/sr
    W,cf=melfb(sr,n,32);M=np.log1p(F@W.T*20)
    flux=np.r_[0,np.maximum(np.diff(M,axis=0),0).sum(1)]
    db=np.array(grid['downbeats']);bars=[(db[i],db[i+1]) for i in range(len(db)-1)]
    B=len(bars);S=8;X=np.zeros((B,S,32));sc=np.zeros((B,5))
    for b,(a,e) in enumerate(bars):
        for s in range(S):
            m=(t>=a+(e-a)*s/S)&(t<a+(e-a)*(s+1)/S)
            if m.any():X[b,s]=M[m].mean(0)
        m=(t>=a)&(t<e);seg=M[m]
        sc[b]=[seg.mean(),seg[:,:5].mean(),seg[:,22:].mean(),flux[m].mean(),seg[:,:5].max(0).mean()-seg[:,:5].mean()]
    # robust 0..1 per descriptor
    def rk(v):
        lo,hi=np.percentile(v,5),np.percentile(v,95);return np.clip((v-lo)/(hi-lo+1e-9),0,1)
    loud,bass,high,dens,punch=[rk(sc[:,i]) for i in range(5)]
    V=X.reshape(B,-1);V=V-V.mean(0);V/=np.linalg.norm(V,axis=1,keepdims=True)+1e-9;SSM=V@V.T
    def nov(L):
        g=np.exp(-.5*(np.arange(-L,L)+.5)**2/(L*.5)**2);K=np.outer(g,g)*np.outer(np.sign(np.arange(-L,L)+.5),np.sign(np.arange(-L,L)+.5))
        P=np.pad(SSM,L,mode='edge');return np.array([(P[i:i+2*L,i:i+2*L]*K).sum() for i in range(B)])/K.__abs__().sum()
    N=np.maximum(nov(4),0)+np.maximum(nov(8),0);N/=N.max()+1e-9
    # phrase phase: boundaries prefer multiples of 4 bars from some offset
    ph=max(range(4),key=lambda o:N[o::4].sum());share=N[ph::4].sum()/N.sum()
    cand=[i for i in range(1,B-1) if N[i]>=N[i-1] and N[i]>=N[i+1] and N[i]>.18]
    bnd=[0]
    for i in sorted(cand,key=lambda i:-N[i]):
        j=i if share<.45 else min(range(ph,B,4),key=lambda k:abs(k-i))
        if abs(j-i)<=1 and all(abs(j-k)>=4 for k in bnd) and j<B-2:bnd.append(j)
    bnd=sorted(bnd)+[B]
    I=.45*loud+.35*bass+.2*dens  # intensity per bar
    segs=[]
    for a,e in zip(bnd[:-1],bnd[1:]):
        k=np.arange(e-a);sl=lambda v:np.polyfit(k,v[a:e],1)[0]*(e-a) if e-a>2 else 0
        segs.append(dict(a=a,e=e,t0=bars[a][0],t1=bars[e-1][1],I=I[a:e].mean(),bass=bass[a:e].mean(),high=high[a:e].mean(),dens=dens[a:e].mean(),
            rise=sl(high)+sl(dens)+.5*sl(loud),mean=V[a:e].mean(0)))
    # families by similarity of segment means
    fam=[];
    for s in segs:
        m=s['mean']/ (np.linalg.norm(s['mean'])+1e-9);best=None
        for f in fam:
            if m@f['m']>.55 and abs(s['I']-f['I'])<.2:best=f;break
        if best is None:best=dict(m=m,I=s['I'],id=chr(65+len(fam)));fam.append(best)
        s['fam']=best['id']
    print(f"\n== {name}: {B} bars, phrase phase {ph}, share of novelty on 4-bar lines {share:.2f}")
    prev=None
    for s in segs:
        jump=(s['I']-prev['I']) if prev else 0
        # tension: energy up top while bass is away and things rise; release: bass and intensity jump in
        T=np.clip((1-s['bass'])*(.5*s['high']+.5*s['dens'])+max(0,s['rise'])*.6,0,1)
        role='release' if jump>.25 and s['bass']>.6 else 'tension' if T>.45 and s['bass']<.45 else 'low' if s['I']<.3 else 'high' if s['I']>.65 else 'mid'
        print(f"{s['t0']:6.1f}-{s['t1']:6.1f}s bars {s['a']:3d}-{s['e']:3d} ({s['e']-s['a']:2d}) fam {s['fam']} I={s['I']:.2f} bass={s['bass']:.2f} high={s['high']:.2f} dens={s['dens']:.2f} rise={s['rise']:+.2f} jump={jump:+.2f} T={T:.2f} -> {role}")
        prev=s
    return dict(I=I,bass=bass,high=high,dens=dens,N=N,bars=bars,segs=segs)
if __name__=='__main__':
    analyse(sys.argv[1],json.load(open(sys.argv[2])),sys.argv[3])

# ---- beat-level arrivals and breaks (see DIRECTOR_PLAN.md, section 4) ----
# python3 tools/director_proto.py song.mp3 grid.json Name   -> sections
# grid.json = {"beats":[s...],"downbeats":[s...]} as stored by the app under IndexedDB key bg:<name>|<N>
