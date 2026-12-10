import sys,runpy; sys.path.insert(0,'/tmp/build')
from common import *
G=runpy.run_path('/tmp/build/games.py'); G_blog=runpy.run_path('/tmp/build/blog.py'); GD=runpy.run_path('/tmp/build/game.py')
GM,GN,L2,ctl,BOT,gcard,EXT=G["GM"],G["GN"],G["L2"],G["ctl"],G["BOT"],G["gcard"],G["EXT"]
g=[x for x in GM if x["s"]=="co-lau"][0]
INFO=L2('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>')
HL=[(L2('<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>'),"Seven elements","Each tile kind does something different: Swords deal damage, War Drums build Rage."),
(L2('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M15 13v2"/><path d="M9 13v2"/>'),"Turn-based against Tianwu","Two teams take turns; cascades make special tiles and can grant an extra turn."),
(L2('<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'),"Character skills","Spend energy on one skill per turn. Wind characters can slide a whole row or column."),
(L2('<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/>'),"Age of the 12 Warlords","Đinh Bộ Lĩnh and friends, drawn from Vietnamese history.")]
steps=["Swap two neighbouring tiles to line up at least three of a kind.","The two teams take turns. Cascades make special tiles and may grant one extra turn.","With enough energy, use a character's skill before swapping, at most one skill per turn.","Knock out every character on the other team to win."]
rel=[x for x in GM if "strategy" in x["g"] and x["s"]!="co-lau"][:3]
body=f'''<main class="wrap gpage">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><a href="games.html">Games</a><span>/</span><b>{esc(g["n"])}</b></nav>
<section class="xhero"><div class="xt"><div class="xp"><span class="pill-c static">{GN[g["g"][0]]}</span><span class="own static">{EXT}Own site</span></div>
<h1>{esc(g["n"])}</h1><p class="fg2">Turn-based match-3 in the age of the 12 Warlords. Swap tiles to line up three, build energy, then unleash skills. Knock out Tianwu's whole team before yours falls.</p>
<div class="gmeta"><span class="ai">{BOT}Play against Tianwu AI</span>{ctl(g)}</div>
<div class="xa"><a class="btn-play big" href="https://co-lau.vercel.app" target="_blank" rel="noopener noreferrer">Play now{EXT}</a><span class="muted xs">Cờ Lau runs on its own website and opens in a new tab.</span></div></div>
<div class="xi"><img src="img/co-lau.webp" alt="Cờ Lau board with element tiles"></div></section>
<section class="sec"><div class="head"><div><span class="tag play">Inside the game</span><h2 style="margin-top:6px">What makes it different</h2><p class="sub">The parts that took the longest to get right.</p></div></div>
<ul class="xhl">{"".join(f'<li><i>{i}</i><b>{esc(a)}</b><span>{esc(b)}</span></li>' for i,a,b in HL)}</ul></section>
<section class="sec"><div class="xhow"><div class="box"><h2>How to play</h2><ol>{"".join(f"<li><span>{k+1}</span><p>{esc(s)}</p></li>" for k,s in enumerate(steps))}</ol></div>
<p class="saved">{INFO}Cờ Lau is still a demo and doesn't save progress yet. Reloading the page ends the match in play.</p></div></section>
<section class="sec"><div class="head"><div><span class="tag play">Keep playing</span><h2 style="margin-top:6px">More strategy games</h2><p class="sub">These ones play right here on Shanverse.</p></div><a class="more tag play" href="games.html?category=strategy">All strategy games{AR}</a></div><div class="posts">{"".join(gcard(x).replace(' data-feat="1"',' data-feat="0"') for x in rel)}</div></section>
</main>'''
css=GD["css"]+'''
.xhero{padding:20px 0 0!important;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:48px;align-items:center;margin-top:24px}
.xhero h1{font-size:clamp(36px,5vw,56px);margin:14px 0 10px}.xp{display:flex;gap:8px;align-items:center}
.own.static{position:static}
.xa{display:flex;flex-direction:column;gap:10px;margin-top:24px;align-items:flex-start}.btn-play.big{padding:12px 22px;font-size:15px}.xs{font-size:13px}
.xi{border-radius:12px;overflow:hidden;border:1px solid var(--line);aspect-ratio:16/10}.xi img{width:100%;height:100%;object-fit:cover;display:block}
.xhl{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.xhl li{display:grid;gap:6px;padding:18px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}.xhl i{display:grid;place-items:center;width:36px;height:36px;border-radius:8px;background:var(--elev);color:#F0A46B;margin-bottom:6px}.xhl i svg{width:18px;height:18px}.xhl span{font-size:14px;color:var(--fg2);line-height:1.55}
.xhow{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:16px;align-items:start}.xhow .box{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:20px 22px}.xhow h2{font-size:20px;margin:0}
.xhow ol{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:12px}.xhow li{display:grid;grid-template-columns:24px 1fr;gap:10px;font-size:15px;line-height:1.55;color:var(--fg2)}.xhow li span{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;font-size:12px;font-weight:700;color:#F0A46B;background:rgb(240 164 107 / .12)}
@media(max-width:1020px){.xhero{grid-template-columns:1fr}.xi{order:-1}.xhl{grid-template-columns:1fr 1fr}.xhow{grid-template-columns:1fr}}
@media(max-width:640px){.xhl{grid-template-columns:1fr}}
'''
open(P+'game-ext.html','w').write(page("Game · Cờ Lau · Shanverse prototype","Games",body,css,"","A prototype of a landing page for a browser game that runs on its own site: hero with play button that opens the external site, highlights, how to play and related games. Dark navy theme."))
print("ok")
