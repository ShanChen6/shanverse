import sys,runpy; sys.path.insert(0,'/tmp/build')
from common import *
G_blog=runpy.run_path('/tmp/build/blog.py'); G_blocks=runpy.run_path('/tmp/build/blocks.py')
WG='<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20"/><circle cx="5.5" cy="6.5" r=".6"/><circle cx="8" cy="6.5" r=".6"/>'
def wcover(t,s): return f'<div class="tc work"><svg class="gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{WG}</svg><img class="ic" src="img/icon.png" alt=""><span class="k">Project</span><span class="t">{esc(t)}</span><span class="s">{esc(s)}</span></div>'
PR=[
 dict(id="shanflow",n="Shanflow",s="In progress",feat=True,img=None,d="Shanflow là ứng dụng quản lý công việc cá nhân, giúp gom task hằng ngày vào Inbox, tổ chức theo project và theo dõi ưu tiên, hạn chót, tiến độ.",stack=["Next.js","React","TypeScript","Tailwind CSS"],did=["Inbox-first capture flow","Projects with priorities and deadlines","Progress tracking per project"]),
 dict(id="shanity",n="Shanity",s="In progress",feat=True,img=None,d="An eLearning platform with role-based student, instructor, and admin experiences for courses, quizzes, payments, chat, and live sessions.",stack=["Next.js","React","TypeScript","Tailwind CSS"],did=["Separate experiences for students, instructors and admins","Courses and quizzes","Payments, chat and live sessions"]),
 dict(id="shanverse",n="Shanverse",s="In progress",feat=True,img=None,d="Personal website, Vietnamese tech blog, portfolio, and browser mini-game hub built with Next.js and Notion CMS.",stack=["Vercel","Notion","Tailwind CSS","Next.js","React","TypeScript"],did=["Notion API as a headless CMS","Browser games, from Go to match-3","Responsive from 375px to 1920px"]),
 dict(id="mirroto",n="Mirroto",s="Completed",feat=False,img=None,d="Ứng dụng web giao dịch/tín hiệu xây dựng với Next.js, gồm tích hợp xác thực, biểu đồ và dữ liệu realtime.",stack=["Next.js","React","TypeScript","Tailwind CSS"]),
 dict(id="signal",n="Signal Trading Platform",s="Completed",feat=False,img=None,d="Nền tảng tín hiệu giao dịch gồm ứng dụng đa nền tảng Signal App và dashboard quản trị Signal Admin.",stack=["React","TypeScript","Tailwind CSS"]),
 dict(id="reed",n="Reed Banner",s="In progress",feat=False,img="img/co-lau.webp",d="Web game chiến thuật match-3 theo lượt lấy cảm hứng từ Loạn 12 Sứ Quân, kết hợp đội hình tướng, hệ nguyên tố, AI và nhiều chế độ chơi.",stack=["Next.js","React","TypeScript","Tailwind CSS","Vercel"]),
]
def vis(p): return f'<img class="shot" src="{p["img"]}" alt="">' if p["img"] else wcover(p["n"],", ".join(p["stack"][:3]))
def stk(p,n=3): return '<div class="tg">'+''.join(f'<span class="chip">{esc(x)}</span>' for x in p["stack"][:n])+(f'<span class="chip more-t" tabindex="0">+{len(p["stack"])-n}<span class="tip">'+''.join(f'<span>{esc(x)}</span>' for x in p["stack"][n:])+'</span></span>' if len(p["stack"])>n else '')+'</div>'
def st(p): return f'<span class="stt {"ok" if p["s"]=="Completed" else "wip"}">{esc(p["s"])}</span>'
def pcard(p): return f'<a class="card pc" href="project.html" data-s="{esc(p["s"])}"><div class="pc-img">{vis(p)}</div><div class="b">{st(p)}<h3>{esc(p["n"])}</h3><p>{esc(p["d"])}</p>{stk(p)}</div></a>'
def prow(p): return f'<div class="A-proj" data-s="{esc(p["s"])}"><a class="vis" href="project.html">{vis(p)}</a><div>{st(p)}<h3 style="font-size:26px;margin-top:12px">{esc(p["n"])}</h3><p class="fg2" style="margin-top:8px">{esc(p["d"])}</p><ul>{"".join(f"<li>{esc(d)}</li>" for d in p["did"])}</ul>{stk(p)}<a class="tag work" href="project.html" style="display:inline-block;margin-top:16px">Read the case study{AR}</a></div></div>'
PCSS='''
[hidden]{display:none!important}
.stt{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;padding:3px 10px;border-radius:99px;border:1px solid var(--line);width:max-content}
.stt::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.stt.ok{color:#6FCF97}.stt.wip{color:#F2B544}
.pc .tg{margin-top:auto;padding-top:4px}
'''
if __name__=="__main__":
    feat=[p for p in PR if p["feat"]]; rest=[p for p in PR if not p["feat"]]
    body=f'''<main class="wrap blog">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><b>Projects</b></nav>
<header class="ph"><span class="tag work">Work</span><h1>Things I've built.</h1><p class="fg2">Products I ship and experiments I learn from. Each one comes with the hard parts explained.</p></header>
<div class="chips stf" role="group" aria-label="Filter by status" style="margin-top:24px"><button type="button" aria-pressed="true" data-f="">All</button><button type="button" aria-pressed="false" data-f="In progress">In progress</button><button type="button" aria-pressed="false" data-f="Completed">Completed</button></div>
<section class="sec" id="fs"><div class="head"><div><span class="tag work">Selected work</span><h2 style="margin-top:6px">Featured</h2><p class="sub">The projects I'd show first, with what I built in each.</p></div></div>
<div class="frows">{"".join(prow(p) for p in feat)}</div></section>
<section class="sec" id="ms"><div class="head"><div><span class="tag work">Work</span><h2 style="margin-top:6px">More projects</h2><p class="sub">Smaller products, client work and experiments.</p></div></div>
<div class="posts" id="grid">{"".join(pcard(p) for p in rest)}</div>
<div class="empty" id="pempty" hidden><h3>Nothing here yet</h3><p>No projects with this status right now.</p><button type="button" class="btn" id="pall">Show all projects</button></div></section></main>'''
    css=G_blog["css"]+PCSS+'.A-proj{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(20px,4vw,56px);align-items:center;padding:28px 0;border-top:1px solid var(--line)}.A-proj:nth-child(even) .vis{order:2}.A-proj .vis{border-radius:8px;overflow:hidden;border:1px solid var(--line);aspect-ratio:16/10;display:block}.A-proj .vis .tc{border:0;height:100%}.A-proj ul{margin:14px 0 4px;padding-inline-start:18px;color:var(--fg2)}.A-proj li{margin:4px 0}@media(max-width:860px){.A-proj{grid-template-columns:1fr}.A-proj:nth-child(even) .vis{order:0}}'
    js='''const fbt=[...document.querySelectorAll(".stf button")];const apply=f=>{fbt.forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f));let fv=0,gv=0;document.querySelectorAll(".A-proj").forEach(r=>{const ok=!f||r.dataset.s===f;r.hidden=!ok;fv+=ok});document.querySelectorAll("#grid .card").forEach(c=>{const ok=!f||c.dataset.s===f;c.hidden=!ok;gv+=ok});document.getElementById("fs").hidden=!fv;document.getElementById("grid").hidden=!gv;document.getElementById("pempty").hidden=!!(fv+gv);document.getElementById("ms").hidden=!gv&&!!fv};
fbt.forEach(b=>b.onclick=()=>apply(b.dataset.f));document.getElementById("pall").onclick=()=>apply("");'''
    open(P+'projects.html','w').write(page("Projects · Shanverse prototype","Projects",body,css,js,"A prototype of a developer portfolio projects page: status filter chips, featured projects as case-study rows and a grid of other projects with designed fallback covers. Dark navy theme."))
    print("ok")
