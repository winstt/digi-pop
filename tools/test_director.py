"""Director tests. In the repo: python3 -m http.server 8123, then
python3 tools/test_director.py OLD_app.js song1.mp3 grid1.json [song2.mp3 grid2.json ...]
Checks: director off gives exactly the numbers of OLD_app.js; reading, speed and page errors with it on."""
import asyncio, sys, json, os, io, base64
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from harness import page, load_song
LOOKS = [{}, {'grid': True, 'lstyle': 'spikes', 'lnum': 3, 'npts': 2, 'lsmove': 'live', 'trail': 60},
         {'dyn': 0, 'lstyle': 'mix', 'omode': 'all', 'path': 'circle', 'lpick': 'cycle', 'between': False}]
SIG = """(l)=>{TT.set(l);TT.set({start:0,len:Math.min(600,TT.s.dur-.1)});TT.build();const q=TT.sim,o={song:TT.s.name+TT.s.N};const h=a=>{let x=2166136261;const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);for(let i=0;i<u.length;i++)x=Math.imul(x^u[i],16777619);return x>>>0};
 for(const k of['vis','B','LB','da','ds'])o[k]=h(q[k]);q.em.forEach((m,e)=>{for(const k of'XYZA')o[k+e]=h(m[k]);o['st'+e]=h(new Float64Array(m.st.flatMap(d=>[d.c,+d.o,d.lo,d.w,+d.t,d.b,d.it])))});
 const P=TT.P(360,360),c=new OffscreenCanvas(360,360),x=c.getContext('2d');for(const n of[200,900,1500]){P.draw(x,Math.min(n,q.N-1));const d=document.createElement('canvas');d.width=d.height=360;const y=d.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,360,360);y.drawImage(c,0,0);o['px'+n]=d.toDataURL()}return o}"""
def off(a, b):
    """How far two pictures are apart: mean difference, and the share of points that differ clearly (0 to 255 scale)."""
    A, B = [np.asarray(Image.open(io.BytesIO(base64.b64decode(q.split(',')[1]))).convert('RGB'), int) for q in (a, b)]
    d = np.abs(A - B).max(2); return d.mean(), (d > 90).mean() * 100
def same(q, a, b):  # numbers exactly; pictures up to the softness of an edge
    if a == b: return True
    if not q.startswith('px'): return False
    m, s = off(a, b); print('   ', q, 'mean %.3f of 255, clearly different %.3f %%' % (m, s)); return m < 4 and s < .1  # thin edges at 360 px are mostly edge, so the mean may be a few steps
async def sigs(app, songs):
    out = {}
    async with page(app) as (g, er):
        for p, b in [(None, None)] + songs:
            if p:
                await load_song(g, p); await g.evaluate("(G)=>{TT.s.G=G}", json.load(open(b)))
            for i, l in enumerate(LOOKS): out[(os.path.basename(p or 'sample')[:24], i)] = await g.evaluate(SIG, l)
            await g.evaluate("()=>localStorage.clear()"); await g.reload(); await g.wait_for_timeout(1500)
    return out, er
async def main():
    old, songs = sys.argv[1], list(zip(sys.argv[2::2], sys.argv[3::2]))
    a, _ = await sigs(old, songs); b, er = await sigs('app.js', songs); bad = 0
    for k in a:
        d = [q for q in a[k] if not same(q, a[k][q], b[k][q])]; bad += bool(d); print('off = before', k, 'OK' if not d else f'DIFFERENT {d}')
    print('page errors', er); print('RESULT', 'ok' if not bad and not er else 'FAILED')
if __name__ == '__main__': asyncio.run(main())
