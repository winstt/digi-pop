/* DIGI POP director: reads a whole song and says what the picture should do when. No labels such as intro or chorus,
   only how each moment compares with the rest of the same song. See DIRECTOR_PLAN.md.
   In:  s.MEL (24 log bands per frame), s.E[0] (bass 0..1), s.hits, s.N, s.G {beats, downbeats} in seconds
   Out: {D, sec, arr, eps, breaks, lvl, fam, kinds} with frames at 60 a second, or {no:'why it cannot'} */
function directorOf(s,FPS=60){
 const N=s.N,Q=24,MEL=s.MEL,clamp=(v,a,b)=>v<a?a:v>b?b:v,F=t=>clamp(Math.round(t*FPS),0,N),smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
 if(!MEL||!s.G)return{no:'grid'};if(N<FPS*30)return{no:'short'};
 const bt=s.G.beats.map(F).filter((f,i,a)=>!i||f>a[i-1]),db=s.G.downbeats.map(F).filter((f,i,a)=>!i||f>a[i-1]),K=bt.length-1,B=db.length-1;if(B<8||K<32)return{no:'short'};
 {const l=db.slice(1).map((f,i)=>f-db[i]).sort((a,b)=>a-b),md=l[l.length>>1];if(K/B<2.5||l.filter(x=>Math.abs(x-md)>md*.2).length>l.length*.25)return{no:'uneven'}}
 const pick=(v,q)=>Float32Array.from(v).sort()[Math.min(v.length-1,Math.floor(v.length*q))],rk=v=>{const z=pick(v,.95),a=Math.min(pick(v,.05),z*.85);return v.map(x=>clamp((x-a)/(z-a+1e-9),0,1))},mean=(v,a,b)=>{a=Math.max(0,a);b=Math.min(v.length,b);let q=0;for(let i=a;i<b;i++)q+=v[i];return b>a?q/(b-a):0};
 // beats. The last frames of a beat already hear the next one, so they are left out
 const flux=new Float32Array(N);for(let n=1;n<N;n++){let q=0;for(let b=0;b<Q;b++)q+=Math.max(0,MEL[n*Q+b]-MEL[(n-1)*Q+b]);flux[n]=q}
 const raw=[[],[],[],[]];for(let k=0;k<K;k++){const a=Math.max(0,bt[k]-1),z=Math.max(a+2,bt[k+1]-4);let l=0,h=0,d=0,bs=0;const mx=[0,0,0,0];for(let n=a;n<z;n++){for(let b=0;b<Q;b++){const v=MEL[n*Q+b];l+=v;if(b<4)mx[b]=Math.max(mx[b],v);if(b>=Q-7)h+=v}d+=flux[n]}for(const v of mx)bs+=v/4;raw[0].push(l/(z-a)/Q);raw[1].push(bs);raw[2].push(h/(z-a)/7);raw[3].push(d/(z-a))}
 const one=pick(raw[0],.95)-pick(raw[0],.05)<pick(raw[0],.95)*.15,[loud,bass,high,dens]=raw.map(rk),I=loud.map((v,k)=>one?.75:.45*v+.35*bass[k]+.2*dens[k]);
 const beatAt=f=>{let a=0,z=K-1;while(a<z){const c=a+z+1>>1;if(bt[c]<=f+2)a=c;else z=c-1}return a},b0=db.map(beatAt),bar=v=>Array.from({length:B},(_,b)=>mean(v,b0[b],Math.max(b0[b]+1,b0[b+1]))),Ib=bar(I),Bb=bar(bass),Hb=bar(high),Nb=bar(dens);
 // every bar as 8 steps of 24 bands, compared with every other bar
 const W=8*Q,X=Array.from({length:B},(_,b)=>{const v=new Float32Array(W);for(let p=0;p<8;p++){const a=Math.floor(db[b]+(db[b+1]-db[b])*p/8),z=Math.max(a+1,Math.floor(db[b]+(db[b+1]-db[b])*(p+1)/8));for(let n=a;n<z&&n<N;n++)for(let q=0;q<Q;q++)v[p*Q+q]+=MEL[n*Q+q]/(z-a)}return v}),av=new Float32Array(W);for(const v of X)for(let i=0;i<W;i++)av[i]+=v[i]/B;
 const dot=(a,b)=>{let q=0;for(let i=0;i<W;i++)q+=a[i]*b[i];return q},unit=v=>{const l=Math.sqrt(dot(v,v))||1;return v.map(x=>x/l)},V=X.map(v=>unit(v.map((x,i)=>x-av[i]))),SM=V.map(a=>V.map(b=>dot(a,b)));
 const nov=L=>{const g=Array.from({length:2*L},(_,i)=>Math.exp(-.5*((i-L+.5)/(L/2))**2)*(i<L?-1:1));return V.map((_,b)=>{let q=0;for(let i=0;i<2*L;i++)for(let j=0;j<2*L;j++)q+=SM[clamp(b+i-L,0,B-1)][clamp(b+j-L,0,B-1)]*g[i]*g[j];return Math.max(0,q)/(L*L)})},n4=nov(4),n8=nov(8);let nv=n4.map((v,i)=>v+n8[i]);{const m=Math.max(...nv)||1;nv=nv.map(v=>one?0:v/m)}
 let ph=0,best=0,all=nv.reduce((a,b)=>a+b,0)||1;for(let o=0;o<4;o++){let q=0;for(let b=o;b<B;b+=4)q+=nv[b];if(q>best){best=q;ph=o}}
 const cut=[0];for(const b of nv.map((_,i)=>i).filter(i=>i>1&&i<B-2&&nv[i]>.18&&nv[i]>=nv[i-1]&&nv[i]>=nv[i+1]).sort((a,b)=>nv[b]-nv[a])){let j=b;if(best/all>=.45){const q=Math.round((b-ph)/4)*4+ph;if(Math.abs(q-b)<=1)j=q}if(j<B-1&&cut.every(c=>Math.abs(c-j)>=4||c===0&&j>=2))cut.push(j)}cut.sort((a,b)=>a-b);cut.push(B);
 // parts that sound alike share a kind
 const kinds=[],sec=cut.slice(0,-1).map((a,i)=>{const e=cut[i+1],m=new Float32Array(W);for(let b=a;b<e;b++)for(let q=0;q<W;q++)m[q]+=V[b][q];const u=unit(m),J=mean(Ib,a,e);let f=-1,top=.55;kinds.forEach((q,j)=>{const c=dot(q.u,u);if(c>top&&Math.abs(q.I-J)<.2){top=c;f=j}});if(f<0){f=kinds.length;kinds.push({u,I:J})}return{b:a,to:e,a:i?db[a]:0,e:i===cut.length-2?N:db[e],fam:f,I:J}});
 // arrivals: the bass comes back after being away and stays, or a part starts that is clearly bigger than the one before
 const E0=s.E[0],up=(v,k,a,z)=>Math.max(0,mean(v,k,k+z)-mean(v,k-a,k)),cand=new Map(),got=[];
 for(let k=4;k<K-3;k++){const b=up(bass,k,4,8);if(b>.3&&bass[k]>.55&&mean(bass,k-4,k)<.5)cand.set(k,.6*b+.6*up(I,k,8,8))}
 for(const q of sec.slice(1)){const k=b0[q.b],n=Math.min(K,k+32)-k,g=.6*up(I,k,32,n)+.6*up(bass,k,32,n);if(g>.12)cand.set(k,Math.max(g,cand.get(k)||0))}
 for(const k of[...cand.keys()].sort((a,b)=>a-b)){const gain=cand.get(k);if([...cand].some(([i,g])=>i!==k&&Math.abs(i-k)<=6&&(g>gain||g===gain&&i<k)))continue;const dip=k>16&&mean(bass,k-4,k)<.5&&mean(bass,k-24,k)>.6;
  // land on the strongest hit near by, on the first beat of a bar if one is there
  const w=bt[k+1]-bt[k],from=Math.max(1,bt[k]-Math.round(w*.6)),to=Math.min(N-9,bt[k]+Math.round(w*1.1)),pk=f=>{let m=0;for(let i=f;i<f+8;i++)m=Math.max(m,E0[i]);return m},c=[];for(let f=from;f<=to;f++)if(s.hits[f])c.push([f,pk(f),db.some(q=>Math.abs(q-f)<=6)]);const m=Math.max(0,...c.map(q=>q[1])),ok=c.filter(q=>q[1]>=m*.6),n=(ok.find(q=>q[2])||ok.sort((p,q)=>Math.abs(p[0]-bt[k])-Math.abs(q[0]-bt[k]))[0]||[bt[k]])[0];
  got.push({k,n,gain,b:Math.max(0,b0.findLastIndex(q=>q<=k)),dip})}
 // arrivals close together, with nothing big and settled between them, are one drop that comes in steps
 const eps=[];for(const g of got){const e=eps.at(-1),p=e?.at(-1);let settled=false;if(p){let r=0;for(let b=p.b;b<g.b;b++){r=Ib[b]>.65?r+1:0;if(r>=8)settled=true}}if(p&&g.b-p.b<=16&&!settled&&!g.dip)e.push(g);else eps.push([g])}
 // the kind that lasts longest is the picture as it was set; the others are its variants
 {const len=kinds.map((_,f)=>sec.reduce((a,q)=>a+(q.fam===f?q.to-q.b:0),0)),o=kinds.map((_,f)=>f).sort((a,b)=>len[b]-len[a]);for(const q of sec)q.fam=o.indexOf(q.fam)}
 const D={c:new Float32Array(N),t:new Float32Array(N),d:new Float32Array(N),a:new Int16Array(N).fill(-1),f:new Uint8Array(N),drops:[]},lvl=new Float32Array(N),fam=new Uint8Array(N),hold=new Uint8Array(N);
 for(const q of sec)fam.fill(q.fam,q.a,q.e);
 // calm and level: the size of each beat's surroundings, up to but not past an arrival
 const wall=new Set(got.map(g=>beatAt(g.n))),Ls=I.map((_,k)=>{let a=k,z=k+1;while(a>k-3&&a>0&&!wall.has(a))a--;while(z<k+4&&z<K&&!wall.has(z))z++;return mean(I,a,z)});
 for(let k=0;k<K;k++){const a=k?bt[k]:0,z=k<K-1?bt[k+1]:N,nx=k<K-1&&!wall.has(k+1)?Ls[k+1]:Ls[k];for(let n=a;n<z;n++){const v=Ls[k]+(nx-Ls[k])*(n-a)/(z-a);lvl[n]=v;D.c[n]=1-smooth((v-.28)/.36)}}
 // one lane per effect: what is thin around here goes down, what is rich goes up, judged against the whole song and against the minute around it
 const lane=v=>{const m=v.map((_,k)=>{let a=k,z=k+1;while(a>k-3&&a>0&&!wall.has(a))a--;while(z<k+4&&z<K&&!wall.has(z))z++;return mean(v,a,z)}),o=new Float32Array(N),y=m.map((x,k)=>{let lo=9,hi=-9;for(let j=Math.max(0,k-32);j<Math.min(K,k+33);j++){lo=Math.min(lo,m[j]);hi=Math.max(hi,m[j])}const r=clamp((hi-lo-.1)/.2,0,1);return x*(1-.6*r)+.6*r*(x-lo)/(hi-lo+1e-6)});for(let k=0;k<K;k++){const a=k?bt[k]:0,z=k<K-1?bt[k+1]:N,q=k<K-1&&!wall.has(k+1)?y[k+1]:y[k];for(let n=a;n<z;n++)o[n]=y[k]+(q-y[k])*(n-a)/(z-a)}return o},lanes={spike:lane(high),trail:lane(dens),size:lane(bass),line:lane(loud)};
 // breaks: the bass drops out for a moment
 const breaks=[];for(let k=8;k<K-1;k++)if(bass[k]<.45&&mean(bass,k-8,k)>.6){let e=k;while(e<K&&bass[e]<.52)e++;if(e<K&&e-k>1&&e-k<=16)breaks.push({a:bt[k],e:bt[e],beats:e-k});k=e}
 for(const b of breaks)if(b.beats<=5)hold.fill(1,b.a,b.e);
 // how hard a moment really hits, in decibels, so a soft song keeps soft moments: how far it jumps, how near the top of the song it lands, how sharp the hit is
 const pw=new Float64Array(N+1),pb=new Float64Array(N+1);for(let n=0;n<N;n++){let a=0,l=0;for(let b=0;b<Q;b++){const v=(Math.exp(MEL[n*Q+b])-1)**2;a+=v;if(b<3)l+=v}pw[n+1]=pw[n]+a;pb[n+1]=pb[n]+l}
 const en=(p,a,z)=>{a=clamp(a,0,N-1);z=clamp(z,a+1,N);return(p[z]-p[a])/(z-a)},dB=(a,b)=>10*Math.log10((a+1e-4)/(b+1e-4)),tops=[];for(let n=0;n+240<N;n+=60)tops.push(en(pw,n,n+240));const top=pick(tops,.95),
  force=n=>{let j=0;for(const w of[60,120,240])j=Math.max(j,.5*dB(en(pw,n,n+w),en(pw,n-w,n-5))+.25*dB(en(pb,n,n+w),en(pb,n-w,n-5)));const hit=dB(en(pw,n-1,n+8),en(pw,n-20,n-3)),near=Math.pow(10,Math.min(0,dB(en(pw,n,n+240),top))/20);return clamp((.65*clamp(j/5,0,1)+.35*clamp(hit/10,0,1))*(.25+.75*near),.05,1)};
 const T=FPS*8;for(const e of eps){const sum=e.reduce((a,g)=>a+g.gain,0);let lev=0;
  e.forEach((g,i)=>{const w=g.gain/sum;lev+=w;let from=g.n;
   {const k=beatAt(g.n),p=got[got.indexOf(g)-1],stop=p?beatAt(p.n):0;let q=k,miss=0;while(q>stop&&k-q<64&&(bass[q-1]<.5||miss++<1&&bass[q-1]<.6))q--;if(k-q>=2){const m=k-q,x=(m-1)/2;let sl=0,sx=0;for(let j=0;j<m;j++){sl+=(j-x)*(high[q+j]+dens[q+j]);sx+=(j-x)**2}const rise=m>3&&sl/sx*m>.15,busy=(mean(high,q,k)+mean(dens,q,k))/2;if(rise){let lo=9,hi=-9;const y=j=>mean(high,j-1,j+3)+mean(dens,j-1,j+3)+mean(loud,j-1,j+3);for(let j=q;j<k;j++){lo=Math.min(lo,y(j));hi=Math.max(hi,y(j))}for(let j=q;j<k-4;j++)if(y(j)<lo+.2*(hi-lo))q=j}if(rise||busy>.45){from=bt[q];const G=rise?1:.65;for(let n=from;n<g.n;n++)D.t[n]=Math.max(D.t[n],G*Math.pow((n-from)/(g.n-from),1.5))}
     for(let n=Math.max(from,g.n-14);n<g.n;n++)D.f[n]=1}}
   const p=force(g.n);for(let n=g.n;n<Math.min(N,g.n+T);n++){D.d[n]=Math.max(n-g.n<48?0:D.d[n],p*Math.pow(1-(n-g.n)/T,1.3));D.a[n]=n-g.n}D.drops.push({n:g.n,s:p,from,w,level:lev,step:i,of:e.length})})}
 return{D,sec,arr:D.drops,eps:eps.length,steps:eps.filter(e=>e.length>1).length,breaks,hold,lvl,lanes,fam,kinds:kinds.length,bars:db,Ib,share:best/all}}
if(typeof module!=='undefined')module.exports={directorOf};
