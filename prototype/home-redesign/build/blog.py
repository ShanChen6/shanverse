import sys; sys.path.insert(0,'/tmp/build')
from common import *
cats=[("All posts",119),("Backend & Database",30),("DevOps & Cloud",26),("Software Engineering",25),("Productivity & Tools",21),("Frontend",9),("AI & Data",7),("Career & Life",1),("Mobile Development",0)]
tags=[("Docker",20),("Git",20),("Developer Tools",16),("Algorithms",14),("Payment Systems",13),("Deployment",11),("WebSocket",11),("EdTech",9),("API Security",8),("Next.js",8),("Data Structures",7),("Authentication",5),("Cryptography",5),("Performance",5)]
P_={p["id"]:p for p in POSTS}
lead=P_["ha"]; side=[P_["agent-web"],P_["agent-cli"]]
latest=[P_[k] for k in ["postgres","zero","queue","ai-agent","agent-cli","agent-web"]]
def meta(p): return au(p)+f'<span>{I["cal"]}{esc(p["date"])}</span>'+(f'<span>{I["clock"]}{esc(p["m"])} read</span>' if p["m"] else '')
def card(p):
    return f'''<a class="card pc" href="post.html"><div class="pc-img">{cover(p)}<span class="pill-c">{esc(p["c"])}</span></div>
<div class="b">{tg(p)}<h3 lang="vi">{esc(p["t"])}</h3><p lang="vi">{esc(p["d"])}</p><div class="mt">{meta(p)}</div></div></a>'''
body=f'''<main class="wrap blog">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><b>Blog</b></nav>
<header class="ph"><span class="tag write">Writing</span><h1>Notes from building software.</h1><p class="fg2">Frontend, backend and system design, written up after I've tried them in a real project.</p>
<div class="ph-meta meta-i"><span>{I["doc"]}119 articles</span><span class="vi-note">{I["lang"]}Written in Vietnamese</span></div></header>

<section class="qs"><div class="srch"><div><p class="eb">Find your next read</p><h3 style="margin-top:4px">Search articles</h3></div>
<form class="srow" onsubmit="return false"><label class="sbox">{I["search"]}<input type="search" placeholder="Try “PostgreSQL”, “Next.js” or “Docker”" aria-label="Search articles"><kbd>/</kbd></label><button class="btn gold" type="submit">Search</button></form>
<div class="chips" id="cats" role="group" aria-label="Categories">{"".join(f'<button type="button" aria-pressed="{"true" if i==0 else "false"}">{esc(n)}<i>{c}</i></button>' for i,(n,c) in enumerate(cats) if c>0)}</div></div></section>

<section class="sec"><div class="head"><div><span class="tag write">Start here</span><h2 style="margin-top:6px">Featured</h2><p class="sub">Longer guides worth reading first.</p></div></div>
<div class="feat"><a class="card lead" href="post.html"><div class="pc-img">{cover(lead)}<span class="pill-c">{esc(lead["c"])}</span></div>
<div class="b">{tg(lead)}<h3 lang="vi">{esc(lead["t"])}</h3><p lang="vi">{esc(lead["d"])}</p><div class="mt">{meta(lead)}<span class="rm">Read article {I["right"]}</span></div></div></a>
<div class="side">{"".join(f'<a class="card pc mini" href="post.html"><div class="pc-img">{cover(p)}<span class="pill-c">{esc(p["c"])}</span></div><div class="b">{tg(p)}<h3 lang="vi">{esc(p["t"])}</h3><div class="mt">{meta(p)}</div></div></a>' for p in side)}</div></div></section>

<section class="sec"><div class="head"><div><span class="tag write">Writing</span><h2 style="margin-top:6px">Latest articles</h2><p class="sub">Everything I've published, newest first.</p></div>
<div class="tools"><div class="seg" role="group" aria-label="Layout"><button type="button" aria-pressed="true" data-v="grid" aria-label="Grid view">{I["grid"]}</button><button type="button" aria-pressed="false" data-v="list" aria-label="List view">{I["list"]}</button></div></div></div>
<div class="posts" id="posts" data-view="grid">{"".join(card(p) for p in latest)}</div>
<nav class="pager" aria-label="Pagination"><a class="pg off" aria-disabled="true">{I["left"]}Prev</a><a class="pg on" aria-current="page">1</a><a class="pg" href="#">2</a><a class="pg" href="#">3</a><span class="muted">…</span><a class="pg" href="#">20</a><a class="pg" href="#">Next{I["right"]}</a></nav>
</section></main>'''
css='''
.blog{padding-bottom:40px}
.crumb{display:flex;gap:8px;font-size:14px;color:var(--muted);padding-top:28px}.crumb a:hover{color:var(--fg)}.crumb b{color:var(--fg2);font-weight:500}
.ph{padding-top:28px}.ph h1{margin:8px 0 10px}.ph p{font-size:18px;max-width:60ch}
.ph-meta{display:flex;align-items:center;gap:10px;margin-top:16px;font-size:14px;color:var(--muted)}.ph-meta.meta-i{gap:8px 20px}.ph-meta .dot{width:4px;height:4px;border-radius:50%;background:var(--muted)}
.lbl{font-size:13px;color:var(--muted);margin-bottom:8px}
.qs{display:grid;gap:14px;margin-top:28px;padding:0}
.tagrow{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}
.tagrow a{flex:none;display:inline-flex;gap:6px;align-items:center;min-height:32px;padding:0 10px;border-radius:6px;background:var(--elev);border:1px solid var(--line);font-size:13px;color:var(--fg2)}
.tagrow a:hover{color:var(--fg);border-color:var(--sel)}.tagrow i{font-style:normal;color:var(--muted);font-size:12px}
.sec{padding:clamp(36px,5vw,56px) 0 0}
.sec h2{display:flex;align-items:center;gap:10px}.sec h2 svg{width:22px;height:22px;color:var(--write)}
.feat{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:16px}
.lead{display:flex;flex-direction:column}.lead .pc-img{aspect-ratio:2/1}
.lead .b{padding:20px 22px 22px;display:flex;flex-direction:column;gap:10px}.lead h3{font-size:24px;line-height:1.25}.lead p{color:var(--fg2);font-size:15px}
.tagl{display:flex;gap:6px;flex-wrap:wrap}
.side{display:grid;gap:16px;grid-template-rows:1fr 1fr}
.mini .pc-img{aspect-ratio:auto;flex:1;min-height:150px}.mini .b{flex:none}
.mini .mi{aspect-ratio:1;border-radius:6px;overflow:hidden}.mini .mi .tc{padding:10px;min-height:0;gap:4px}.mini .mi .tc .k,.mini .mi .tc .s,.mini .mi .tc .ic{display:none}.mini .mi .tc .t{font-size:13px;-webkit-line-clamp:4}
.mini .mi img{width:100%;height:100%;object-fit:cover}
.mini h4{margin:4px 0 8px;font-size:16px;line-height:1.3;font-weight:600;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.pc-img{position:relative;aspect-ratio:16/9;overflow:hidden;border-bottom:1px solid var(--line)}
.pc-img .shot{aspect-ratio:auto;height:100%;width:100%;object-fit:cover}
.pc-img .tc{position:absolute;inset:0;min-height:0;justify-content:center}.pc-img .tc .k,.pc-img .tc .s{display:none}.pc-img .tc .t{flex:none;-webkit-line-clamp:2;font-size:clamp(18px,1.7vw,24px);padding-top:18px}
.pill-c{position:absolute;left:12px;top:12px;font-size:12.5px;font-weight:600;color:#fff;background:rgb(8 12 24 / .72);backdrop-filter:blur(4px);border:1px solid rgb(255 255 255 / .18);padding:4px 10px;border-radius:99px}
.posts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.pc{display:flex;flex-direction:column;overflow:visible;position:relative}.pc:hover,.pc:focus-within{z-index:5}.pc .pc-img{border-top-left-radius:inherit;border-top-right-radius:inherit}
.pc .b{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}
.pc h3{font-size:18px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pc p{font-size:14px;color:var(--fg2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.mt{display:flex;gap:14px;flex-wrap:wrap;align-items:center;font-size:13px;color:var(--muted);margin-top:auto;padding-top:4px}
.mt span{display:inline-flex;align-items:center;gap:6px}.mt svg{width:14px;height:14px}
.mt .rm{margin-inline-start:auto;color:var(--write);font-weight:600}
.posts[data-view=list]{grid-template-columns:1fr;gap:0}
.posts[data-view=list] .pc{flex-direction:row;border-radius:0;border-width:0 0 1px;background:none;padding:18px 0;gap:20px}
.posts[data-view=list] .pc:first-child{border-top-width:1px}
.posts[data-view=list] .pc-img{width:220px;flex:none;border:1px solid var(--line);border-radius:8px}
.posts[data-view=list] .pc .b{padding:0}
.posts[data-view=list] .pill-c{display:none}
.tools{display:flex;align-items:center;gap:12px}
.seg{display:flex;border:1px solid var(--line);border-radius:8px;overflow:hidden}
.seg button{display:grid;place-items:center;width:40px;height:36px;background:none;border:0;color:var(--muted);cursor:pointer}
.seg button[aria-pressed=true]{background:var(--sel);color:var(--fg)}.seg svg{width:16px;height:16px}
.pager{display:flex;justify-content:center;align-items:center;gap:6px;margin-top:36px;padding-top:24px;border-top:1px solid var(--line)}
.pg{display:inline-flex;align-items:center;gap:6px;min-width:40px;height:40px;justify-content:center;padding:0 14px;border-radius:99px;border:1px solid var(--line);font-size:14px;color:var(--fg2)}
.pg svg{width:15px;height:15px}.pg:hover{color:var(--fg);border-color:var(--sel)}
.pg.on{border:0;color:#fff;background:linear-gradient(100deg,#2A4A9E,#8E5446 62%,#B9803F)}
.pg.off{opacity:.45;pointer-events:none}
@media(max-width:1020px){.feat{grid-template-columns:1fr}.side{grid-template-columns:1fr 1fr}.posts{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.side,.posts{grid-template-columns:1fr}.mini .pc-img{min-height:180px}.posts[data-view=list] .pc-img{width:110px}.posts[data-view=list] .pc p{display:none}.tools>span{display:none}}
'''
js='''const ps=document.getElementById("posts");document.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{ps.dataset.view=b.dataset.v;document.querySelectorAll(".seg button").forEach(x=>x.setAttribute("aria-pressed",x===b))});
document.getElementById("cats").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;document.querySelectorAll("#cats button").forEach(x=>x.setAttribute("aria-pressed",x===b))});
addEventListener("keydown",e=>{const q=document.querySelector(".sbox input");if(e.key==="/"&&document.activeElement!==q){e.preventDefault();q.focus()}});'''
open(P+'blog.html','w').write(page("Blog · Shanverse prototype","Blog",body,css,js,"A prototype of a developer blog listing page with search, category chips, popular tags, a featured article block and a grid or list of the latest articles. Dark navy theme with a navy-to-gold brand gradient. Similar to a tech blog index."))
print("ok")
