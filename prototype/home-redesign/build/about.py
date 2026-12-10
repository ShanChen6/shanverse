import sys,runpy; sys.path.insert(0,'/tmp/build')
from common import *
G_blog=runpy.run_path('/tmp/build/blog.py'); G=runpy.run_path('/tmp/build/games.py')
L2=G["L2"]
PIN=L2('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>')
CLK=I["clock"]; BRF=L2('<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>')
GLB=L2('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>')
FILE=L2('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/>')
MSG=I["msg"]
dev={"HTML":"html5-plain","CSS":"css3-plain","JavaScript":"javascript-plain","TypeScript":"typescript-plain","React":"react-original","Next.js":"nextjs-plain","Tailwind CSS":"tailwindcss-original","Node.js":"nodejs-plain","NestJS":"nestjs-plain","Notion API":"notion-plain","Git":"git-plain","GitHub":"github-original","VS Code":"vscode-plain","Vercel":"vercel-original"}
groups=[("Frontend",["HTML","CSS","JavaScript","TypeScript","React","Next.js","Tailwind CSS","Responsive Design"]),("Backend & Data",["Node.js","NestJS","REST API","Notion API"]),("Tools",["Git","GitHub","VS Code","Vercel"]),("Focus areas",["UI/UX","Accessibility","Performance","Design Systems","Web Security"])]
def chip(s): return f'<span class="sk">{f"<i class=\"devicon-{dev[s]} colored\" aria-hidden=\"true\"></i>" if s in dev else ""}{esc(s)}</span>'
jr=[("Studying Management Information Systems","Thuongmai University","Learned how business processes, data and software fit together."),("Learning frontend","","HTML, CSS and JavaScript first, then TypeScript, React and Next.js, all through personal projects."),("Building my own products","","Small web apps where I practised product thinking, UI design and code structure."),("Building Shanverse","","A blog and portfolio on Next.js, TypeScript and Tailwind CSS, with Notion as the CMS.")]
how=[("Understand the problem","Find out what the user is trying to do before picking a tool."),("Build in small, typed pieces","Clear components, TypeScript throughout, and a structure that's easy to change later."),("Check the details","Try it on a phone, with a keyboard and a screen reader, and keep pages fast."),("Ship, then improve","Release, collect feedback, note what I learned and fix it in the next version.")]
GH='<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'
LI='<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>'
EXP=[("2025 – 2026","Junior Frontend Developer","C-Labs Technology JSC","Full-time","Built the web frontend for trading and signal products: sign-in flows, market charts and realtime data.",["Next.js","React","TypeScript"],["Mirroto","Signal Trading Platform"]),
("2023 – 2024","Frontend Intern","Sapo Technology JSC","Internship","Learned on the job alongside the team, while building my own projects on the side.",["React","TypeScript"],[]),
("2023 – now","Side projects","Personal and with friends","Side project","Personal and collaborative products I build end to end, from UI to API and deployment.",["Next.js","TypeScript","Notion API"],["Shanverse","Shanflow","Shanity","Scrap"])]
DEMO=[]
def tli(yr,role,org,kind,desc,tech,projs,demo=False):
    pj=f'<div class="kp"><span>Key projects</span>{"".join(f"<a href=project.html>{esc(x)}{AR}</a>" for x in projs[:3])}{f'<a class="all" href="projects.html">+{len(projs)-3} more</a>' if len(projs)>3 else ""}</div>' if projs else ""
    return f'<li{" data-demo" if demo else ""}><span class="yr">{esc(yr)}</span><div class="tb"><h3>{esc(role)}</h3><p class="org">{esc(org)}<span class="kd">{esc(kind)}</span></p><p>{esc(desc)}</p>{pj}<div class="tt">{"".join(f"<span>{esc(t)}</span>" for t in tech)}</div></div></li>'
def head(k,h,s,cls="play",more=""): return f'<div class="head"><div><span class="tag {cls}">{k}</span><h2 style="margin-top:6px">{h}</h2><p class="sub">{s}</p></div>{more}</div>'
body=f'''<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/devicon@2.16.0/devicon.min.css">
<main class="wrap about">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><b>About</b></nav>
<section class="ahero"><div class="at"><span class="tag work">About Shan</span><h1>I build web products and write down what I learn.</h1>
<p class="fg2 lead">I'm Shan, a full-stack developer who spends most of my time on the frontend: React, Next.js and TypeScript, plus the backend and data work behind them.</p>
<ul class="facts"><li>{BRF}<span><b>Open to full-time and freelance</b><em>3+ years building for the web</em></span></li><li>{PIN}<span><b>Based in Hà Nội, Vietnam</b><em>Open to remote</em></span></li><li>{CLK}<span><b id="lt">--:--</b><em>Local time, GMT+7</em></span></li></ul>
<div class="ab-acts"><a class="btn gold" href="#">{MSG}Send me a message</a><a class="btn" href="#">{FILE}Download CV</a><span class="ab-soc"><a href="#" aria-label="GitHub">{L2(GH)}</a><a href="#" aria-label="LinkedIn">{L2(LI)}</a></span></div></div>
<figure class="por"><img src="img/portrait.webp" alt="Portrait of Shan" width="480" height="640"><figcaption><span class="dot"></span>Available for new work</figcaption></figure></section>
<section class="sec">{head("Experience","Where I've worked","Newest first, by workplace. Each role links to the projects I built there.","work")}
<ol class="tl" id="tl">{"".join(tli(*x,demo=True) for x in DEMO)}{"".join(tli(*x) for x in EXP)}</ol>
<button type="button" class="tl-more" id="tlm" hidden></button>
<div class="edu"><span class="tag work">Education</span><ul><li><b>Management Information Systems</b><span>Thuongmai University</span><em>2020 – 2022</em></li><li><b>Business Administration</b><span>Thuongmai University</span><em>2016 – 2020</em></li></ul></div></section>
<section class="sec">{head("Toolkit","What I work with","The stack behind Shanverse and my other projects.","work")}
<div class="skg">{"".join(f'<div class="skc"><h3>{esc(g)}</h3><div class="sks">{"".join(chip(s) for s in ss)}</div></div>' for g,ss in groups)}</div></section>
<section class="sec">{head("How I build","How I work","Four steps I follow on most projects.","work")}
<ol class="how">{"".join(f'<li><span>{k+1:02d}</span><h3>{esc(a)}</h3><p>{esc(b)}</p></li>' for k,(a,b) in enumerate(how))}</ol></section>
<section class="sec story">{head("My story","From information systems to the web","Why I ended up on the frontend.","write")}
<div class="sty"><div class="stx"><p>I studied Management Information Systems at Thuongmai University. The course was about how software supports real work, and the part I kept coming back to was the screen people actually use.</p><p>Frontend is where engineering, product and design meet, so that's where I settled. I've since moved into the backend too, because a good interface depends on the API and data behind it.</p><p>I started Shanverse to keep track of what I learn, show what I've built and share notes that might save another developer some time.</p></div>
<aside class="tw"><img src="img/icon.png" alt=""><h3>Meet Tianwu, the astronaut turtle</h3><p>I do everything slowly, and people often compare me to a turtle. Instead of arguing, I drew that turtle, gave him an astronaut helmet and made him Shanverse's travel companion.</p><blockquote>Slow and steady. Never give up.</blockquote><a class="tag play" href="game.html">Play Tianwu's crate puzzle{AR}</a></aside></div></section>
<section class="ab-cta"><div><h2>Want to work together?</h2><p>I'm open to full-time roles and freelance projects, and always happy to talk about frontend.</p></div><div class="ab-acts"><a class="btn gold" href="#">{MSG}Send me a message</a><a class="btn" href="projects.html">Explore projects</a></div></section>
</main>'''
css=G_blog["css"]+'''
[hidden]{display:none!important}
.ahero{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:56px;align-items:center;padding:24px 0 8px!important}
.ahero h1{font-size:clamp(34px,4.4vw,54px);line-height:1.08;margin:12px 0 16px;max-width:16ch}.ahero .lead{font-size:17px;max-width:60ch}
.facts{list-style:none;padding:0;margin:26px 0 0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.facts li{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}.facts svg{width:18px;height:18px;color:#D9AF62;flex:none;margin-top:2px}.facts span{display:grid;gap:2px}.facts b{font-size:14px}.facts em{font-style:normal;font-size:13px;color:var(--muted)}
.ab-acts{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:24px}.ab-acts .btn{display:inline-flex;gap:8px;align-items:center}.ab-acts .btn svg{width:16px;height:16px}
.ab-soc{display:inline-flex;gap:6px;margin-left:6px}.ab-soc a{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);color:var(--fg2)}.ab-soc a:hover{color:var(--fg);border-color:var(--sel)}.ab-soc svg{width:17px;height:17px}
.por{margin:0;position:relative;border-radius:16px;padding:2px;background:linear-gradient(140deg,#2A4A9E,#8E5446 60%,#D9AF62)}.por img{display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;border-radius:14px}
.por figcaption{position:absolute;left:14px;bottom:14px;display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;padding:6px 12px;border-radius:99px;background:rgb(11 16 32 / .82);backdrop-filter:blur(6px);border:1px solid var(--line)}.dot{width:8px;height:8px;border-radius:50%;background:#6FCF97;box-shadow:0 0 0 3px rgb(111 207 151 / .2)}
.tl{list-style:none;padding:0;margin:0;position:relative;display:grid;gap:0}
.tl::before{content:"";position:absolute;left:131px;top:8px;bottom:8px;width:2px;background:linear-gradient(#2A4A9E,#8E5446 60%,#D9AF62);opacity:.6}
.tl li{display:grid;grid-template-columns:116px 1fr;gap:32px;padding:0 0 28px;position:relative}
.tl li::before{content:"";position:absolute;left:126px;top:8px;width:12px;height:12px;border-radius:50%;background:var(--bg);border:2px solid #D9AF62}
.tl .yr{font:600 13px/1.4 "Geist Mono",monospace;color:#D9AF62;padding-top:4px;text-align:right}
.tl .tb{padding:16px 20px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}.tl h3{font-size:17px}
.tl .org{display:flex;gap:10px;align-items:center;color:var(--fg2);font-size:14px;margin-top:2px}.tl .kd{font-size:12px;padding:2px 8px;border-radius:99px;border:1px solid var(--line);color:var(--muted)}
.tl p{font-size:14.5px;color:var(--fg2);line-height:1.6;margin-top:8px}.tl .kp{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;margin-top:10px;font-size:14px}.tl .kp span{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}.tl .kp a{display:inline-flex;align-items:center;gap:4px;color:#D9AF62;font-weight:600}.tl .kp a.all{color:var(--fg2);font-weight:500;border:1px solid var(--line);border-radius:99px;padding:2px 10px}.tl .kp svg{width:14px;height:14px}
.tl .tt{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.tl .tt span{font-size:12.5px;padding:3px 9px;border-radius:6px;background:var(--elev);border:1px solid var(--line);color:var(--fg2)}
.tl li.cut{display:none}.tl-more{margin:0 0 0 148px;font:inherit;font-size:14px;font-weight:600;color:#D9AF62;background:none;border:1px solid var(--line);border-radius:99px;padding:8px 16px;cursor:pointer}
.edu{display:flex;gap:20px;align-items:center;margin-top:28px;padding:16px 20px;border:1px dashed var(--line);border-radius:10px}.edu{align-items:flex-start}.edu ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}.edu li{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline}.edu span:not(.tag){color:var(--fg2)}.edu em{font-style:normal;font:13px "Geist Mono",monospace;color:var(--muted)}
.fv{display:flex;gap:6px;align-items:center;margin-top:18px;padding:8px 10px;border:1px dashed var(--line);border-radius:8px;font-size:13px;color:var(--muted);width:max-content}.fv button{font:inherit;font-size:13px;padding:4px 10px;border-radius:99px;border:1px solid var(--line);background:none;color:var(--fg2);cursor:pointer}.fv button[aria-pressed=true]{border:0;color:#fff;background:linear-gradient(100deg,#2A4A9E,#8E5446 62%,#B9803F)}
.ph-note{margin-top:18px;font-size:13px;color:var(--muted);border:1px dashed var(--line);border-radius:8px;padding:6px 10px;width:max-content;max-width:100%}
.skg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.skc{padding:18px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}.skc h3{font-size:15px;margin-bottom:12px}
.sks{display:flex;flex-wrap:wrap;gap:8px}.sk{display:inline-flex;align-items:center;gap:7px;font-size:13.5px;padding:6px 10px;border-radius:8px;border:1px solid var(--line);background:var(--elev);color:var(--fg2)}.sk i{font-size:16px}
.sk .devicon-nextjs-plain,.sk .devicon-notion-plain,.sk .devicon-github-original,.sk .devicon-vercel-original{color:var(--fg)!important}
.how{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.how li{padding:20px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}.how span{font:600 20px/1 "Geist Mono",monospace;background:linear-gradient(100deg,#6A92FF,#F2B544);-webkit-background-clip:text;background-clip:text;color:transparent}.how h3{font-size:16px;margin:12px 0 6px}.how p{font-size:14px;color:var(--fg2);line-height:1.6}
.sty{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:32px;align-items:start}.stx p{color:var(--fg2);line-height:1.8;font-size:16px;margin-bottom:14px}
.tw{padding:22px;border:1px solid var(--line);border-radius:12px;background:var(--surface);display:grid;gap:10px}.tw img{width:56px;height:56px}.tw h3{font-size:17px}.tw p{font-size:14.5px;color:var(--fg2);line-height:1.65}.tw blockquote{margin:0;padding-left:12px;border-left:3px solid #D9AF62;font-weight:600}
.ab-cta{margin:56px 0 72px;padding:32px 36px!important;border-radius:16px;display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;border:1px solid transparent;background:linear-gradient(var(--surface),var(--surface)) padding-box,linear-gradient(100deg,#2A4A9E,#8E5446 60%,#D9AF62) border-box}.ab-cta h2{font-size:28px}.ab-cta p{color:var(--fg2);margin-top:6px}.ab-cta .ab-acts{margin:0}
@media(max-width:1020px){.ahero{grid-template-columns:1fr 280px;gap:32px}.facts{grid-template-columns:1fr}.skg,.how{grid-template-columns:1fr 1fr}.sty{grid-template-columns:1fr}}
@media(max-width:700px){.ahero{grid-template-columns:1fr}.por{order:-1;max-width:260px}.skg,.how{grid-template-columns:1fr}.tl::before{left:5px}.tl li{grid-template-columns:1fr;gap:6px;padding-left:28px}.tl li::before{left:0}.tl .yr{text-align:left}.tl-more{margin-left:28px}}
'''
js='''{const tl=document.getElementById("tl"),mb=document.getElementById("tlm"),mn=document.getElementById("many")||document.createElement("i");let many=false,open=false;const SHOW=4;
function r(){const li=[...tl.children].filter(l=>many||!l.hasAttribute("data-demo"));[...tl.children].forEach(l=>{l.hidden=!li.includes(l);l.classList.remove("cut")});if(!open)li.slice(SHOW).forEach(l=>l.classList.add("cut"));mb.hidden=li.length<=SHOW;mb.textContent=open?"Show less":"Show all experience";mn.setAttribute("aria-pressed",many)}
mb.onclick=()=>{open=!open;r()};mn.onclick=()=>{many=!many;open=false;r()};r()}
{const el=document.getElementById("lt");const f=()=>{el.textContent=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Ho_Chi_Minh"}).format(new Date())};f();setInterval(f,30000)}'''
open(P+'about.html','w').write(page("About · Shanverse prototype","About",body,css,js,"A prototype of a developer About page aimed at recruiters: portrait, role, location, local time, availability, CV and contact, then experience timeline, toolkit, working process, story and a contact call to action. Dark navy theme."))
print("ok")
