import sys,re; sys.path.insert(0,'/tmp/build')
from common import *
src=open('/tmp/build/blog.py').read()
bcss=re.search(r"css='''(.*?)'''",src,re.S).group(1)
known=dict([("Docker",20),("Git",20),("Developer Tools",16),("Algorithms",14),("Payment Systems",13),("Deployment",11),("WebSocket",11),("EdTech",9),("API Security",8),("Next.js",8),("Data Structures",7),("Authentication",5),("Cryptography",5),("Performance",5)])
for p in POSTS:
    for t in p["tags"]: known.setdefault(t,sum(t in q["tags"] for q in POSTS))
groups={}
for t in sorted(known,key=str.lower): groups.setdefault(t[0].upper(),[]).append(t)
letters=sorted(groups)
body=f'''<main class="wrap blog">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><a href="blog.html">Blog</a><span>/</span><b>Tags</b></nav>
<header class="ph"><span class="tag write">Browse</span><h1>All tags</h1><p class="fg2">Every topic I've written about. Pick one to see all its articles.</p>
<div class="ph-meta meta-i"><span>{I["doc"]}{len(known)} tags</span><a href="blog.html" class="tag write">All articles{AR}</a></div></header>
<section class="sec"><div class="tf"><label class="sbox">{I["search"]}<input id="tq" type="search" autocomplete="off" placeholder="Filter tags" aria-label="Filter tags"></label>
<nav class="az" aria-label="Jump to letter">{"".join(f'<a href="#l-{l}">{l}</a>' for l in letters)}</nav></div>
<div class="tgroups">{"".join(f'<section class="tgp" id="l-{l}"><h2>{l}</h2><div class="chips">'+"".join(f'<a class="tchip" href="tag.html?t={esc(t)}" data-n="{esc(t.lower())}">{esc(t)}<i>{known[t]}</i></a>' for t in groups[l])+'</div></section>' for l in letters)}</div>
<p class="muted" id="tnone" hidden>No tags match this filter.</p></section></main>'''
css=bcss+'''
[hidden]{display:none!important}
.tf{display:grid;gap:14px;margin-bottom:28px}.tf .sbox{max-width:420px;background:var(--surface)}
.az{display:flex;flex-wrap:wrap;gap:4px}.az a{min-width:32px;height:32px;display:grid;place-items:center;border-radius:6px;font-size:13px;font-weight:600;color:var(--fg2)}.az a:hover{background:var(--hover);color:var(--fg)}
.tgroups{display:grid;gap:28px}.tgp{display:grid;grid-template-columns:48px 1fr;gap:16px;align-items:start;padding:0;scroll-margin-top:90px}
.tgp h2{font-size:22px;color:var(--muted);line-height:36px}
.tchip{min-height:36px;padding:0 14px;border-radius:99px;border:1px solid var(--line);color:var(--fg2);font-size:14px;display:inline-flex;gap:8px;align-items:center;transition:border-color .15s,color .15s}
.tchip i{font-style:normal;font-size:12px;color:var(--muted)}.tchip:hover{border-color:#4A6BB8;color:var(--fg)}
@media(max-width:640px){.tgp{grid-template-columns:1fr;gap:8px}}
'''
js='''const tq=document.getElementById("tq");tq.addEventListener("input",()=>{const v=tq.value.trim().toLowerCase();let any=0;document.querySelectorAll(".tgp").forEach(g=>{let n=0;g.querySelectorAll(".tchip").forEach(c=>{const ok=!v||c.dataset.n.includes(v);c.hidden=!ok;n+=ok});g.hidden=!n;any+=n});document.getElementById("tnone").hidden=!!any;document.querySelector(".az").hidden=!!v});'''
open(P+'tags.html','w').write(page("Tags · Shanverse prototype","Blog",body,css,js,"A prototype of a blog page listing every tag with its article count, grouped by first letter, with a quick filter. Dark navy theme."))
print("ok")
