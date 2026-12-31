"""Test harness for DIGI POP. Serves nothing itself: run `python3 -m http.server 8123` in the repo first.
It injects a hook (window.TT) into app.js so a test can reach the analysis, the sim and a Painter.
Usage:  from harness import page   (see DIRECTOR_PLAN.md, section 9)"""
import asyncio, contextlib, os
from playwright.async_api import async_playwright
HOOK = ("self.TT={analyse:(...a)=>analyse(...a),use(s){SRC.song=s;s.id='song';return pickSound('song')},"
        "get s(){return song},get sim(){return sim},build:()=>build(),set:(...a)=>set(...a),get S(){return S},"
        "words:t=>words(t),retime:(...a)=>retime(...a),get v(){return view()},P:(w,h)=>new Painter(w,h,S,sim)};")
@contextlib.asynccontextmanager
async def page(app_js='app.js', url='http://localhost:8123/'):
    """Yields (page, errors). app_js may be another file, to compare an old build with a new one."""
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        g = await (await b.new_context(viewport={'width': 1280, 'height': 900})).new_page()
        errors = []; g.on('pageerror', lambda e: errors.append(str(e)))
        src = open(app_js).read().replace("async function analyse(", HOOK + "async function analyse(", 1)
        async def h(r): await r.fulfill(body=src, content_type='text/javascript')
        await g.route('**/app.js*', h)
        await g.goto(url); await g.wait_for_timeout(1500)
        yield g, errors
        await b.close()
async def load_song(g, path):
    await g.set_input_files('#filesong', path)
    await g.wait_for_function("(n)=>TT.s&&TT.s.N>1000&&TT.s.name.includes(n)", arg=os.path.basename(path)[:8], timeout=180000)  # by name: the last song comes back by itself after a reload
