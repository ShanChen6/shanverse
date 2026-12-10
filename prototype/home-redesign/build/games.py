import sys,runpy; sys.path.insert(0,'/tmp/build')
from common import *
G_blog=runpy.run_path('/tmp/build/blog.py')
def L2(d): return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
CI={"Mouse":L2('<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>'),
"Keyboard":L2('<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>'),
"Touch":L2('<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>')}
EXT=L2('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>')
BOT=L2('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>')
GROUPS=[("strategy","Strategy & Board"),("puzzle","Puzzle & Logic"),("arcade","Arcade & Reflex"),("words","Words & Typing")]
GN=dict(GROUPS)
GM=[
 dict(s="bach-linh-ky",n="Bách Linh Kỳ",g=["strategy"],c=["Mouse","Touch"],ai=True,f=True,d="Vietnamese folklore chess: pick 5 of 50 spirits and heroes, keep them face down, and use the five elements to beat Tianwu's team."),
 dict(s="co-lau",n="Cờ Lau",ext="co-lau.vercel.app",g=["strategy","puzzle"],c=["Mouse","Keyboard","Touch"],ai=True,f=True,d="Turn-based match-3 in the age of the 12 Warlords: Đinh Bộ Lĩnh and friends use seven elements to beat Tianwu's team."),
 dict(s="go",n="Go with Tianwu",g=["strategy"],c=["Mouse","Touch"],ai=True,f=True,d="Play Go against Tianwu on a 9×9, 13×13 or 19×19 board, with full rules or a capture mode for beginners."),
 dict(s="nonogram",n="Nonogram",g=["puzzle"],c=["Mouse","Keyboard","Touch"],d="Fill cells by the numbers to reveal a pixel picture. A Tianwu and Shanverse picture set, plus an endless random mode."),
 dict(s="red-cliffs",n="Red Cliffs",g=["puzzle","strategy"],c=["Mouse","Touch"],d="Set off one blast and let it spread into a chain. Three themes: river lanterns, asteroids and the Red Cliffs fleet, with 10 shots."),
 dict(s="sokoban",n="Tianwu's Cargo Run",g=["puzzle"],c=["Keyboard","Touch"],d="Help Tianwu, the astronaut turtle, push cargo crates onto the landing pads. Five undos and one hint per attempt."),
 dict(s="hanoi",n="Tower of Hanoi",g=["puzzle"],c=["Mouse","Keyboard","Touch"],d="Move the whole tower to the last peg, one disk at a time, never a big disk on a small one. 3 to 8 disks, with undo and hints."),
 dict(s="2048",n="2048",g=["puzzle"],c=["Keyboard","Touch"],d="Slide numbered tiles, merge matching ones and reach the 2048 tile."),
 dict(s="minesweeper",n="Minesweeper",g=["puzzle"],c=["Mouse","Touch"],d="Open the safe cells, use the numbers to work out where the mines are and flag them."),
 dict(s="snake",n="Snake",g=["arcade"],c=["Keyboard","Touch"],d="Steer the snake to eat stars, grow longer and avoid the walls and yourself. It speeds up as you go."),
 dict(s="memory",n="Tech Memory",g=["arcade"],c=["Touch","Mouse"],d="Flip cards, remember where they are and pair up React, Next.js, TypeScript and more."),
 dict(s="word-guess",n="Guess the Word",g=["words"],c=["Keyboard","Touch"],d="Read the question and guess the keyword. Each wrong guess opens another hint, up to five."),
 dict(s="typing",n="Typing Speed",g=["words"],c=["Keyboard"],d="Measure your typing speed (WPM) and accuracy on real prose or real code."),
]
def ctl(g): return '<span class="ctl" role="img" aria-label="'+", ".join(g["c"])+'">'+"".join(CI[k] for k in g["c"])+'</span>'
def href(g): return 'game-ext.html' if g.get('ext') else 'game.html'
def own(g): return f'<span class="own">{EXT}Own site</span>' if g.get('ext') else ''
def gimg(g): return f'<img class="shot" src="img/{g["s"]}.webp" alt="" loading="lazy">'
def gcard(g,feat=False): return f'<a class="card pc gc" href="{href(g)}" data-s="{g["s"]}" data-g="{" ".join(g["g"])}" data-feat="{1 if g.get("f") else 0}"><div class="pc-img">{gimg(g)}<span class="pill-c">{GN[g["g"][0]]}</span>{own(g)}</div><div class="b"><h3>{esc(g["n"])}</h3><p>{esc(g["d"])}</p><div class="gm">{ctl(g)}{f'<span class="play">Play on its site{EXT}</span>' if g.get("ext") else f'<span class="play">Play{AR}</span>'}</div></div></a>'
FCSS='''
.own{position:absolute;top:12px;right:12px;display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:4px 10px;border-radius:99px;background:rgb(11 16 32 / .78);backdrop-filter:blur(6px);color:#F0A46B;border:1px solid rgb(240 164 107 / .35)}.own svg{width:13px;height:13px}
[hidden]{display:none!important}
.gc .gm{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px}
.ctl{display:inline-flex;gap:8px;color:var(--muted)}.ctl svg{width:16px;height:16px}
.play{display:inline-flex;align-items:center;gap:6px;font-weight:600;font-size:14px;color:#F0A46B}.play svg{width:16px;height:16px;transition:transform .2s}.card:hover .play svg{transform:translateX(3px)}
.gc .pc-img img,.gl .pc-img img{width:100%;height:100%;object-fit:cover;display:block}
.ai{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--fg2)}.ai svg{width:15px;height:15px;color:#F0A46B}
.gfeat{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:16px}
.gl{display:flex;flex-direction:column}.gl .pc-img{aspect-ratio:2/1}.gl .b{padding:20px 22px 22px;display:flex;flex-direction:column;gap:10px}.gl h3{font-size:26px}.gl p{color:var(--fg2);font-size:15px}
.gfeat>.gl .pc-img{aspect-ratio:auto;flex:1;min-height:300px}
.gside{display:grid;gap:16px;grid-template-rows:1fr 1fr}.gside .gl .pc-img{aspect-ratio:auto;flex:1;min-height:140px}.gside .gl .b{padding:14px 18px 16px;gap:6px}.gside .gl h3{font-size:18px}.gside .gl p{display:none}
.gl .gm{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.gl .gm .l{display:flex;gap:16px;align-items:center}
.btn-play{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:99px;font-weight:600;font-size:14px;color:#1A1208;background:#F0A46B}.btn-play svg{width:16px;height:16px}
.soon{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:24px;border:1px dashed var(--line);border-radius:8px;color:var(--fg2);font-size:14px;min-height:240px}.soon svg{width:24px;height:24px;color:#F0A46B}.soon a{color:#F0A46B;font-weight:600}
@media(max-width:1020px){.gfeat{grid-template-columns:1fr}.gside{grid-template-columns:1fr 1fr;grid-template-rows:none}}
@media(max-width:640px){.gside{grid-template-columns:1fr}}
'''
if __name__=="__main__":
    feat=[g for g in GM if g.get("f")]; lead,side=feat[0],feat[1:]
    PLAY=L2('<polygon points="6 3 20 12 6 21 6 3"/>')
    def fl(g,big):
        extra=f'<p>{esc(g["d"])}</p>' if big else ''
        btn=f'<span class="btn-play">{PLAY}Play now</span>' if big else (f'<span class="play">Play on its site{EXT}</span>' if g.get("ext") else f'<span class="play">Play{AR}</span>')
        return f'<a class="card gl" href="{href(g)}" data-s="{g["s"]}"><div class="pc-img">{gimg(g)}<span class="pill-c">{GN[g["g"][0]]}</span>{own(g)}</div><div class="b"><h3>{esc(g["n"])}</h3>{extra}<div class="gm"><div class="l"><span class="ai">{BOT}Play against Tianwu AI</span>{ctl(g)}</div>{btn}</div></div></a>'
    chips='<button type="button" aria-pressed="true" data-f="">All</button>'+''.join(f'<button type="button" aria-pressed="false" data-f="{k}">{esc(v)}</button>' for k,v in GROUPS)
    body=f'''<main class="wrap blog">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><b>Games</b></nav>
<header class="ph"><span class="tag play">Playground</span><h1>Take a short break.</h1><p class="fg2">Small games I built myself. They run right in your browser, with nothing to install and no sign-in.</p></header>
<div class="chips gf" role="group" aria-label="Filter by category" style="margin-top:24px">{chips}</div>
<section class="sec" id="fs"><div class="head"><div><span class="tag play">Featured</span><h2 style="margin-top:6px">The big ones</h2><p class="sub">Full games with an AI opponent, built over months.</p></div></div>
<div class="gfeat">{fl(lead,True)}<div class="gside">{"".join(fl(g,False) for g in side)}</div></div></section>
<section class="sec" id="rs" hidden><div class="head"><div><span class="tag play">Pick up where you left off</span><h2 style="margin-top:6px">Recently played</h2><p class="sub">Saved in this browser only.</p></div></div><div class="posts" id="recent"></div></section>
<section class="sec" id="as"><div class="head"><div><span class="tag play" id="gk">Quick play</span><h2 style="margin-top:6px" id="gh">More games</h2><p class="sub" id="gs">Short puzzles and arcade games for a coffee break.</p></div></div>
<div class="posts" id="grid">{"".join(gcard(g) for g in GM)}<div class="soon" id="soon">{L2('<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>')}<p>More games are on the way.<br>Got an idea? Send it my way.</p><a href="#">Get in touch</a></div></div></section>
<p class="fv-note">Prototype: click any game, then come back. It shows up under "Recently played".</p>
</main>'''
    css=G_blog["css"]+FCSS+'.fv-note{margin-top:28px;font-size:13px;color:var(--muted);border:1px dashed var(--line);border-radius:8px;padding:8px 12px;width:max-content;max-width:100%}'
    js='''{const bt=[...document.querySelectorAll(".gf button")],cards=[...document.querySelectorAll("#grid .gc")];
const T={"":["Quick play","More games","Short puzzles and arcade games for a coffee break."],strategy:["Category","Strategy & Board","Turn-based games against Tianwu."],puzzle:["Category","Puzzle & Logic","Think first, then move."],arcade:["Category","Arcade & Reflex","Fast rounds that test your hands and memory."],words:["Category","Words & Typing","Games about words, spelling and typing speed."]};
let f=new URLSearchParams(location.search).get("category")||"";
function render(){bt.forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f));cards.forEach(c=>c.hidden=f?!c.dataset.g.split(" ").includes(f):c.dataset.feat==="1");
document.getElementById("fs").hidden=!!f;const t=T[f]||T[""];gk.textContent=t[0];gh.textContent=t[1];gs.textContent=t[2];
const r=JSON.parse(localStorage.getItem("proto-recent")||"[]"),rs=document.getElementById("rs");rs.hidden=!!f||!r.length;document.getElementById("recent").innerHTML=r.slice(0,3).map(s=>{const c=document.querySelector(`#grid .gc[data-s="${s}"]`);return c?c.outerHTML.replace(" hidden",""):""}).join("");document.querySelectorAll("#recent .gc").forEach(c=>c.hidden=false);
const u=new URL(location.href);f?u.searchParams.set("category",f):u.searchParams.delete("category");history.replaceState(null,"",u)}
bt.forEach(b=>b.onclick=()=>{f=b.dataset.f;render()});
document.addEventListener("click",e=>{const a=e.target.closest("a[data-s]");if(!a)return;const r=JSON.parse(localStorage.getItem("proto-recent")||"[]").filter(x=>x!==a.dataset.s);r.unshift(a.dataset.s);localStorage.setItem("proto-recent",JSON.stringify(r.slice(0,3)))},true);render()}'''
    open(P+'games.html','w').write(page("Games · Shanverse prototype","Games",body,css,js,"A prototype of a games hub page: featured strategy games with an AI opponent, category filter chips, recently played row and a grid of small browser games. Dark navy theme."))
    print("ok")
