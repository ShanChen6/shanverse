import sys,runpy; sys.path.insert(0,'/tmp/build')
from common import *
G=runpy.run_path('/tmp/build/games.py'); G_blog=runpy.run_path('/tmp/build/blog.py')
GM,GN,L2,ctl,BOT,gcard=G["GM"],G["GN"],G["L2"],G["ctl"],G["BOT"],G["gcard"]
g=[x for x in GM if x["s"]=="go"][0]
steps=["Place stones on the intersections. On a computer, click to play. On a phone, tap once to preview and tap again to play.","A group that is completely surrounded, with no liberties (empty points next to it), is captured.","You can't play a stone with no liberties, and you can't immediately retake a single stone that just took yours (ko).","Full rules: when both players pass in a row, stones plus territory are counted. Capture: the first to capture wins."]
INFO=L2('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>')
rel=[x for x in GM if "strategy" in x["g"] and x["s"]!="go"][:3]
pts=''.join(f'<circle cx="{40+i*40}" cy="{40+j*40}" r="3" fill="#5a4325"/>' for i,j in [(2,2),(6,2),(4,4),(2,6),(6,6)])
board=f'''<svg viewBox="0 0 400 400" class="brd" role="img" aria-label="9 by 9 Go board"><rect width="400" height="400" rx="10" fill="#D9A55B"/>{"".join(f'<line x1="40" y1="{40+k*40}" x2="360" y2="{40+k*40}" stroke="#5a4325" stroke-width="1.4"/><line x1="{40+k*40}" y1="40" x2="{40+k*40}" y2="360" stroke="#5a4325" stroke-width="1.4"/>' for k in range(9))}{pts}
{"".join(f'<circle cx="{40+x*40}" cy="{40+y*40}" r="17" fill="{c}"/>' for x,y,c in [(2,2,"#111"),(3,2,"#f4f1ea"),(4,4,"#111"),(5,3,"#f4f1ea"),(5,4,"#f4f1ea"),(3,5,"#111"),(6,6,"#111"),(5,6,"#f4f1ea")])}</svg>'''
body=f'''<main class="wrap gpage">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><a href="games.html">Games</a><span>/</span><b>{esc(g["n"])}</b></nav>
<div class="glay"><section class="gmain" aria-labelledby="gt">
<header class="ghd"><span class="pill-c static">{GN[g["g"][0]]}</span><h1 id="gt">{esc(g["n"])}</h1><p class="fg2">Surround territory, capture stones and keep your groups breathing. Tianwu thinks slowly, but he's not easy to beat.</p>
<div class="gmeta"><span class="ai">{BOT}Play against Tianwu AI</span>{ctl(g)}</div></header>
<div class="stage"><div class="bar"><span>Your move</span><span class="muted">Captured 0 : 1</span><span class="muted">White +7.5</span></div>{board}<div class="bar act"><button type="button">Pass</button><button type="button">Resign</button><button type="button">New game</button></div><p class="ph-note">Prototype: the real game renders here unchanged; only the frame around it is new.</p></div>
</section>
<aside class="ghow" aria-labelledby="hw"><div class="box"><h2 id="hw">How to play</h2><ol>{"".join(f"<li><span>{i+1}</span><p>{esc(s)}</p></li>" for i,s in enumerate(steps))}</ol></div>
<p class="saved">{INFO}Your current game and record are saved in this browser.</p></aside></div>
<section class="sec"><div class="head"><div><span class="tag play">Keep playing</span><h2 style="margin-top:6px">More strategy games</h2><p class="sub">Other games where Tianwu is your opponent.</p></div><a class="more tag play" href="games.html?category=strategy">All strategy games{AR}</a></div><div class="posts">{"".join(gcard(x).replace(' data-feat="1"',' data-feat="0"') for x in rel)}</div></section>
</main>'''
css=G_blog["css"]+G["FCSS"]+'''
.gpage{padding-bottom:72px}.gmain{padding:0!important;margin:0!important}
.stage .bar.act button{font:inherit;font-size:14px;font-weight:600;padding:8px 16px;border-radius:99px;border:1px solid var(--line);background:var(--elev);color:var(--fg);cursor:pointer}.stage .bar.act button:hover{border-color:#F0A46B}
.glay{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:40px;align-items:start;margin-top:20px}
.ghd h1{font-size:clamp(32px,4vw,44px);margin:12px 0 8px}.ghd p{max-width:640px}
.pill-c.static{position:static;display:inline-block}
.gmeta{display:flex;gap:18px;align-items:center;margin-top:14px}
.stage{margin-top:24px;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:16px;display:grid;gap:14px;justify-items:center}
.stage .bar{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;font-size:14px;width:100%}.stage .bar.act .btn{font-size:14px}
.brd{width:min(100%,520px);height:auto;display:block;border-radius:10px;box-shadow:0 10px 30px rgb(0 0 0 / .35)}
.ph-note{font-size:12.5px;color:var(--muted);border:1px dashed var(--line);border-radius:8px;padding:6px 10px}
.ghow{position:sticky;top:88px;display:grid;gap:14px}.ghow .box{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:18px 20px}.ghow h2{font-size:17px;margin:0}
.ghow ol{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:12px}.ghow li{display:grid;grid-template-columns:24px 1fr;gap:10px;font-size:14px;line-height:1.55;color:var(--fg2)}
.ghow li span{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;font-size:12px;font-weight:700;color:#F0A46B;background:rgb(240 164 107 / .12)}
.saved{display:flex;gap:8px;font-size:13px;color:var(--muted);border:1px solid var(--line);border-radius:12px;padding:12px 14px}.saved svg{width:16px;height:16px;flex:none;margin-top:2px}
@media(max-width:1020px){.glay{grid-template-columns:1fr}.ghow{position:static}}
'''
open(P+'game.html','w').write(page("Game · Shanverse prototype","Games",body,css,"","A prototype of a browser game page: left-aligned title with category, AI and control info, the game stage, a sticky how-to-play column and related games. Dark navy theme."))
print("ok")
