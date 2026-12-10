import re
P='/home/user/shanverse/prototype/home-redesign/'
idx=open(P+'index.html').read()
style=idx[idx.index('<style>')+7:idx.index('</style>')]
header=idx[idx.index('<header class="top"'):idx.index('</header>')+9]
footer=idx[idx.index('<footer class="ft">'):idx.index('</footer>')+9]
totop=re.search(r'<a class="totop".*?</a>',idx,re.S).group(0)
hjs_start=idx.index("const sun=");hjs_end=idx.index("addEventListener(\"keydown\",e=>{if(e.key===\"Escape\"){lang")
hjs=idx[hjs_start:hjs_end]+'addEventListener("keydown",e=>{if(e.key==="Escape"){lang.classList.remove("open");lb.setAttribute("aria-expanded",false)}});'
def nav(active):
    h=header
    h=re.sub(r'<nav>.*?</nav>',lambda m:'<nav>'+''.join(f'<a{" class=\"on\"" if n==active else ""} href="{u}">{n}</a>' for n,u in [("Home","index.html#a"),("Blog","blog.html"),("Projects","projects.html"),("Games","games.html"),("About","about.html")])+'</nav>',h,flags=re.S)
    return h
L=lambda d,cls="":f'<svg {cls}viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
I={
 "cal":L('<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>'),
 "clock":L('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
 "eye":L('<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>'),
 "share":L('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>'),
 "link":L('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
 "grid":L('<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>'),
 "list":L('<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>'),
 "left":L('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'),
 "right":L('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
 "toc":L('<path d="M21 12h-8"/><path d="M21 6H8"/><path d="M21 18h-8"/><path d="M3 6v4c0 1.1.9 2 2 2h3"/><path d="M3 10v6c0 1.1.9 2 2 2h3"/>'),
 "msg":L('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'),
 "doc":L('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'),
 "lang":L('<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>'),
 "search":L('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
 "spark":L('<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>'),
}
AR='<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>'
glyph={'write':'<path d="M8 6 2 12l6 6M16 6l6 6-6 6M14 4l-4 16"/>'}
def esc(s): return str(s).replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;')
def fb(k,t,s):
    return f'<div class="tc write"><svg class="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{glyph["write"]}</svg><img class="ic" src="img/icon.png" alt=""><span class="k">{esc(k)}</span><span class="t">{esc(t)}</span><span class="s">{esc(s)}</span></div>'
POSTS=[
 dict(id="agent-web",au="Shan Dev",t="Cách thêm Agent Skills của Matt Pocock vào Claude.ai (Web & Desktop App)",d="Hướng dẫn chi tiết cách tải và đưa bộ kỹ năng lập trình chuyên nghiệp của Matt Pocock vào giao diện Claude.ai Web/Desktop thông qua Skills Settings và Project Knowledge.",c="Productivity & Tools",date="12 Oct 2026",m="3 min",tags=["AI Coding","AI Agents","Claude","Developer Tools"],img=None,feat=True),
 dict(id="agent-cli",au="Shan Dev",t="Hướng dẫn tích hợp bộ Agent Skills của Matt Pocock vào Claude Code CLI (Linux & Windows)",d="Hướng dẫn từng bước cài đặt và cấu hình bộ Agent Skills của Matt Pocock cho Claude Code CLI trên Linux và Windows. Tự động hóa quy trình TDD, refactor code và quản lý task dự án.",c="Productivity & Tools",date="12 Oct 2026",m="",tags=["Linux","AI Agents","AI Coding"],img=None,feat=True),
 dict(id="postgres",au="Shan Dev",t="Hướng dẫn cài đặt PostgreSQL trên Ubuntu",d="Hướng dẫn cài đặt PostgreSQL trên Ubuntu chi tiết từ A-Z: cài đặt, tạo database và user, cấu hình remote access, UFW, backup, restore và xử lý lỗi thường gặp.",c="Backend & Database",date="26 Sep 2026",m="",tags=["PostgreSQL","Linux","Database"],img="img/posts/postgres.webp",feat=False),
 dict(id="zero",au="Shanverse",t="Zero-Downtime Deployment cho Banking: Nâng cấp ứng dụng và Database an toàn",d="Hướng dẫn Zero-Downtime Deployment cho banking: Kubernetes rolling update, blue-green/canary, graceful shutdown, backward-compatible database migration.",c="DevOps & Cloud",date="03 Sep 2026",m="11 min",tags=["Deployment","PostgreSQL","Kubernetes","Banking"],img="img/posts/zero-downtime.webp",feat=False),
 dict(id="queue",au="Shanverse",t="Xử lý bão giao dịch: Queue, Rate Limiting và Circuit Breaker cho hệ thống thanh toán",d="Hướng dẫn xử lý transaction storm trong flash sale và quyết toán lương với RabbitMQ/Kafka, rate limiting, backpressure, circuit breaker, load shedding, idempotency.",c="Backend & Database",date="03 Sep 2026",m="10 min",tags=["Message Queue","Rate Limiting","Payment Systems","Kafka","RabbitMQ","Banking"],img="img/posts/queue.webp",feat=False),
 dict(id="ha",au="Shanverse",t="High Availability và Multi-Region Active-Active: Failover Banking trong vài giây",d="Hướng dẫn kiến trúc High Availability Multi-Region Active-Active: RTO/RPO, global load balancing, health checks, failover, split-brain prevention, database replication và chaos testing.",c="DevOps & Cloud",date="03 Sep 2026",m="11 min",tags=["High Availability","Distributed Systems","Kubernetes","Load Balancing","Banking"],img="img/posts/ha.webp",feat=True),
 dict(id="ai-agent",au="Shanverse",t="Xây dựng AI Coding Agent cá nhân cho Cursor/VS Code: Review code, chạy test và tạo Pull Request",d="Tự xây AI Coding Agent cho Cursor và VS Code bằng TypeScript: kiến trúc agent loop, code review, sandbox chạy test, GitHub App và tạo draft Pull Request an toàn.",c="AI & Data",date="27 Aug 2026",m="11 min",tags=["AI Coding","AI Agents"],img=None,feat=False),
]
def tg(p,n=3):
    t=p["tags"]; sh=t[:n]; rest=t[n:]
    h="".join(f'<span class="chip" role="link" tabindex="0" data-tag="{esc(x)}">{esc(x)}</span>' for x in sh)
    if rest: h+=f'<span class="chip more-t" tabindex="0" aria-label="{len(rest)} more tags" aria-haspopup="true">+{len(rest)}<span class="tip" role="list">'+"".join(f'<span role="link" data-tag="{esc(x)}">{esc(x)}</span>' for x in rest)+'</span></span>'
    return f'<div class="tg">{h}</div>'
def au(p): return f'<span class="au"><img src="img/icon.png" alt="">{esc(p["au"])}</span>'
def cover(p,cls="shot"):
    return f'<img class="{cls}" src="{p["img"]}" alt="">' if p["img"] else fb(p["c"],p["t"],p["date"])
def page(title,active,body,extra_css="",extra_js="",search_meta=""):
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{search_meta}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap">
<style>{style}
{extra_css}
.pnav{{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:20;display:flex;gap:4px;padding:6px;border-radius:12px;background:#1a2338;border:1px solid #3a4a6e;box-shadow:0 10px 30px rgb(0 0 0 / .45)}}
.pnav a{{min-height:40px;display:inline-flex;align-items:center;padding:0 14px;border-radius:8px;font:600 14px Geist,sans-serif;color:var(--fg2)}}
.pnav a.on{{background:var(--g-deep);color:#fff}}
.hsb{{min-height:40px;padding:0 14px;border:0;border-inline-start:1px solid #3a4a6e;background:none;color:var(--fg2);font:600 14px Geist,sans-serif;cursor:pointer}}
</style><style>@view-transition{{navigation:auto}}.top{{view-transition-name:site-header}}.pnav{{view-transition-name:proto-bar}}.totop{{view-transition-name:to-top}}
::view-transition-old(root),::view-transition-new(root){{animation-duration:.2s}}::view-transition-group(site-header){{animation:none}}
@media(prefers-reduced-motion:reduce){{@view-transition{{navigation:none}}}}</style>
<script>/* prefetch internal pages on hover/focus so navigation feels instant */
(()=>{{const seen=new Set();const pf=e=>{{const a=e.target.closest&&e.target.closest("a[href$='.html'],a[href*='.html?'],a[href*='.html#']");if(!a||a.target==="_blank")return;const u=a.href.split("#")[0];if(seen.has(u))return;seen.add(u);const l=document.createElement("link");l.rel="prefetch";l.href=u;document.head.appendChild(l)}};addEventListener("pointerover",pf,{{passive:true}});addEventListener("focusin",pf)}})();</script>
</head>
<body class="grad">
{nav(active)}
{body}
{footer}
{totop}
<nav class="pnav" aria-label="Prototype pages"><a href="index.html#a">Home</a><a href="blog.html"{' class="on"' if title.startswith("Blog") else ''}>Blog</a><a href="post.html"{' class="on"' if title.startswith("Post") else ''}>Post</a><a href="tag.html"{' class="on"' if title.startswith("Tag") else ''}>Tag</a><a href="projects.html"{' class="on"' if title.startswith("Projects") else ''}>Projects</a><a href="project.html"{' class="on"' if title.startswith("Project ·") else ''}>Project</a><a href="games.html"{' class="on"' if title.startswith("Games") else ''}>Games</a><a href="game.html"{' class="on"' if title.startswith("Game ·") else ''}>Game</a><a href="about.html"{' class="on"' if title.startswith("About") else ''}>About</a><a href="blocks.html"{' class="on"' if title.startswith("Blocks") else ''}>Blocks</a></nav>
<script>{{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}}[c]));
{hjs}
document.addEventListener("click",e=>{{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const id=a.getAttribute("href").slice(1);const bh=matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";if(id==="top"){{scrollTo({{top:0,behavior:bh}});return}}const el=id&&document.getElementById(id);if(el)el.scrollIntoView({{behavior:bh}})}});
document.addEventListener("click",e=>{{const t=e.target.closest("[data-tag]");if(!t)return;e.preventDefault();e.stopPropagation();location.href="tag.html?t="+encodeURIComponent(t.dataset.tag)}},true);
document.addEventListener("keydown",e=>{{const t=e.target.closest&&e.target.closest("[data-tag]");if(t&&e.key==="Enter"){{e.preventDefault();location.href="tag.html?t="+encodeURIComponent(t.dataset.tag)}}}});
document.addEventListener("click",e=>{{const m=e.target.closest(".more-t");document.querySelectorAll(".more-t.open").forEach(x=>{{if(x!==m)x.classList.remove("open")}});if(!m||e.target.closest("[data-tag]"))return;e.preventDefault();e.stopPropagation();m.classList.toggle("open")}},true);
{extra_js}
document.addEventListener("scroll",e=>{{const t=e.target;if(!(t instanceof Element))return;t.classList.add("is-scrolling");clearTimeout(t._sbt);t._sbt=setTimeout(()=>t.classList.remove("is-scrolling"),1200)}},true);
(()=>{{const t=document.getElementById("theme");if(t)t.addEventListener("click",()=>t.classList.toggle("spin"));
let on=true;try{{on=localStorage.getItem("proto-reveal")!=="off"}}catch(e){{}}
const io=new IntersectionObserver(es=>es.forEach(e=>{{if(e.isIntersecting){{e.target.classList.add("in");io.unobserve(e.target)}}}}),{{rootMargin:"0px 0px -8% 0px"}});
const scan=()=>document.querySelectorAll("main section:not(.rv), #app > :not(.rv), #app > .wrap > section:not(.rv), .ft:not(.rv)").forEach(s=>{{s.classList.add("rv");if(s.getBoundingClientRect().top<innerHeight)s.classList.add("in");else io.observe(s)}});
document.body.classList.toggle("rv-on",on);scan();new MutationObserver(scan).observe(document.body,{{childList:true,subtree:true}});
const bar=document.querySelector(".pnav,.sw-bar");if(bar){{const b=document.createElement("button");b.type="button";b.className="mvb";const lab=()=>b.textContent="Reveal: "+(document.body.classList.contains("rv-on")?"on":"off");lab();
b.onclick=()=>{{const v=document.body.classList.toggle("rv-on");try{{localStorage.setItem("proto-reveal",v?"on":"off")}}catch(e){{}}lab();if(v){{document.querySelectorAll(".rv").forEach(s=>{{if(s.getBoundingClientRect().top>innerHeight){{s.classList.remove("in");io.observe(s)}}}})}}}};bar.appendChild(b)}}}})();


}}</script>
</body></html>'''
