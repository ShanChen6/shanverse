import sys,re,json; sys.path.insert(0,'/tmp/build')
from common import *
src=open('/tmp/build/blog.py').read()
bcss=re.search(r"css='''(.*?)'''",src,re.S).group(1)
def meta(p): return au(p)+f'<span>{I["cal"]}{esc(p["date"])}</span>'+(f'<span>{I["clock"]}{esc(p["m"])} read</span>' if p["m"] else '')
def card(p):
    return f'''<a class="card pc" href="post.html" data-tags="{esc("|".join(p["tags"]))}"><div class="pc-img">{cover(p)}<span class="pill-c">{esc(p["c"])}</span></div>
<div class="b">{tg(p)}<h3 lang="vi">{esc(p["t"])}</h3><p lang="vi">{esc(p["d"])}</p><div class="mt">{meta(p)}</div></div></a>'''
alltags=sorted({t for p in POSTS for t in p["tags"]})
body=f'''<main class="wrap blog">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><a href="blog.html">Blog</a><span>/</span><a href="tags.html">Tags</a><span>/</span><b id="crumbT">PostgreSQL</b></nav>
<header class="ph"><span class="tag write">Tag</span><h1 id="tt">PostgreSQL</h1><p class="fg2" id="ts">Every article tagged PostgreSQL.</p>
<div class="ph-meta meta-i"><span>{I["doc"]}<b id="tn" style="font-weight:400">2 articles</b></span><span class="vi-note">{I["lang"]}Written in Vietnamese</span><a href="blog.html" class="tag write">All articles{AR}</a></div></header>
<section class="sec"><div class="head"><div><span class="tag write">Related</span><h2 style="margin-top:6px">Other tags</h2><p class="sub">Topics that often appear next to this one.</p></div></div>
<div class="chips" id="rel"></div></section>
<section class="sec"><div class="head"><div><span class="tag write">Writing</span><h2 style="margin-top:6px">Articles</h2><p class="sub">Newest first.</p></div></div>
<div class="posts" id="posts" data-view="grid">{"".join(card(p) for p in POSTS)}</div>
<p class="muted" id="empty" hidden>No articles with this tag yet.</p></section></main>'''
css=bcss+'\n.chips button{cursor:pointer}\n'
js='''const T=new URLSearchParams(location.search).get("t")||"PostgreSQL";
const cards=[...document.querySelectorAll("#posts>.card")];let n=0;const co={};
cards.forEach(c=>{const ts=c.dataset.tags.split("|");const on=ts.includes(T);c.hidden=!on;if(on){n++;ts.forEach(x=>{if(x!==T)co[x]=(co[x]||0)+1})}});
document.getElementById("tt").textContent=T;document.getElementById("crumbT").textContent=T;document.title=T+" · Shanverse prototype";
document.getElementById("ts").textContent="Every article tagged "+T+".";document.getElementById("tn").textContent=n+(n===1?" article":" articles");
document.getElementById("empty").hidden=n>0;
document.getElementById("rel").innerHTML=Object.entries(co).sort((a,b)=>b[1]-a[1]).map(([t,c])=>`<button type="button" data-tag="${esc(t)}">${esc(t)}<i>${c}</i></button>`).join("")||'<span class="muted">None yet.</span>';'''
open(P+'tag.html','w').write(page("Tag · Shanverse prototype","Blog",body,css,js,"A prototype of a blog tag page: the tag as a title, the number of articles, related tags and a grid of every article with that tag. Dark navy theme with a navy-to-gold brand gradient."))
print("ok")
