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
DEMO=[dict(id=f"demo{k}",n=f"Sample project {k:02d}",s=("Completed" if k%3 else "In progress"),feat=False,img=None,d="Placeholder card to preview how the page behaves once there are many projects.",stack=["Next.js","React","TypeScript","Node.js"][:2+k%3]) for k in range(1,19)]
if __name__=="__main__":
    feat=[p for p in PR if p["feat"]][:3]; allp=PR+DEMO
    def gcard(p): return pcard(p).replace('<a class="card pc"',f'<a class="card pc" data-feat="{1 if p in feat else 0}" data-demo="{1 if p in DEMO else 0}"',1)
    body=f'''<main class="wrap blog">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><b>Projects</b></nav>
<header class="ph"><span class="tag work">Work</span><h1>Things I've built.</h1><p class="fg2">Products I ship and experiments I learn from. Each one comes with the hard parts explained.</p></header>
<div class="chips stf" role="group" aria-label="Filter by status" style="margin-top:24px"><button type="button" aria-pressed="true" data-f="">All</button><button type="button" aria-pressed="false" data-f="In progress">In progress</button><button type="button" aria-pressed="false" data-f="Completed">Completed</button></div>
<div class="fv demo-t"><span>Prototype:</span><button type="button" id="many" aria-pressed="false">Xem khi có nhiều dự án</button></div>
<section class="sec" id="fs"><div class="head"><div><span class="tag work">Selected work</span><h2 style="margin-top:6px">Featured</h2><p class="sub">The projects I'd show first, with what I built in each.</p></div></div>
<div class="frows">{"".join(prow(p) for p in feat)}</div></section>
<section class="sec" id="ms"><div class="head"><div><span class="tag work" id="gk">Work</span><h2 style="margin-top:6px" id="gh">More projects</h2><p class="sub" id="gs">Smaller products, client work and experiments.</p></div></div>
<div class="posts" id="grid">{"".join(gcard(p) for p in allp)}</div>
<nav class="pager" id="pager" aria-label="Pagination" hidden></nav>
<div class="empty" id="pempty" hidden><h3>Nothing here yet</h3><p>No projects with this status right now.</p><button type="button" class="btn" id="pall">Show all projects</button></div></section></main>'''
    css=G_blog["css"]+PCSS+'.A-proj{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(20px,4vw,56px);align-items:center;padding:28px 0;border-top:1px solid var(--line)}.A-proj:nth-child(even) .vis{order:2}.A-proj .vis{border-radius:8px;overflow:hidden;border:1px solid var(--line);aspect-ratio:16/10;display:block}.A-proj .vis .tc{border:0;height:100%}.A-proj ul{margin:14px 0 4px;padding-inline-start:18px;color:var(--fg2)}.A-proj li{margin:4px 0}@media(max-width:860px){.A-proj{grid-template-columns:1fr}.A-proj:nth-child(even) .vis{order:0}}'+'.fv{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:14px 0 4px;padding:8px 10px;border:1px dashed var(--line);border-radius:8px;font-size:13px;color:var(--muted);width:max-content;max-width:100%}.fv button{font:inherit;font-size:13px;padding:4px 10px;border-radius:99px;border:1px solid var(--line);background:none;color:var(--fg2);cursor:pointer}.fv button[aria-pressed=true]{border:0;color:#fff;background:linear-gradient(100deg,#2A4A9E,#8E5446 62%,#B9803F)}'
    js='''{const PER=9,fbt=[...document.querySelectorAll(".stf button")],cards=[...document.querySelectorAll("#grid .card")],pager=document.getElementById("pager"),mb=document.getElementById("many");
const L=document.querySelector(".pager"),ICL=%r,ICR=%r;let f="",pg=1,many=false;
const T={"":["Work","More projects","Smaller products, client work and experiments."],"In progress":["Status","In progress","Things I'm still building, newest first."],"Completed":["Status","Completed","Shipped work, newest first."]};
function render(){fbt.forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f));mb.setAttribute("aria-pressed",many);
const list=cards.filter(c=>(many||c.dataset.demo==="0")&&(f?c.dataset.s===f:c.dataset.feat==="0"));const n=Math.max(1,Math.ceil(list.length/PER));pg=Math.min(pg,n);
cards.forEach(c=>c.hidden=true);list.slice((pg-1)*PER,pg*PER).forEach(c=>c.hidden=false);
document.getElementById("fs").hidden=!!f;const t=T[f];gk.textContent=t[0];gh.textContent=t[1];gs.textContent=t[2];
document.getElementById("pempty").hidden=!!list.length;document.getElementById("grid").hidden=!list.length;
pager.hidden=n<2;if(n>1){let h=`<a class="pg${pg<2?" off":""}" data-p="${pg-1}" href="#">${ICL}Prev</a>`;for(let k=1;k<=n;k++)h+=`<a class="pg${k===pg?" on":""}" data-p="${k}" href="#"${k===pg?' aria-current="page"':""}>${k}</a>`;h+=`<a class="pg${pg>=n?" off":""}" data-p="${pg+1}" href="#">Next${ICR}</a>`;pager.innerHTML=h}}
pager.onclick=e=>{const a=e.target.closest("a[data-p]");if(!a)return;e.preventDefault();pg=+a.dataset.p;render();document.getElementById("ms").scrollIntoView({behavior:"smooth"})};
fbt.forEach(b=>b.onclick=()=>{f=b.dataset.f;pg=1;render()});mb.onclick=()=>{many=!many;pg=1;render()};document.getElementById("pall").onclick=()=>{f="";pg=1;render()};render()}'''%(I["left"],I["right"])
    open(P+'projects.html','w').write(page("Projects · Shanverse prototype","Projects",body,css,js,"A prototype of a developer portfolio projects page: status filter chips, featured projects as case-study rows and a paginated grid of other projects with designed fallback covers. Dark navy theme."))
    print("ok")
