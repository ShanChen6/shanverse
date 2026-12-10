import sys,runpy; sys.path.insert(0,'/tmp/build')
from common import *
G=runpy.run_path('/tmp/build/projects.py'); G_blocks=runpy.run_path('/tmp/build/blocks.py'); G_blog=runpy.run_path('/tmp/build/blog.py')
PR=G["PR"]; p=[x for x in PR if x["id"]=="mirroto"][0]
ic=G_blocks["ic"]
GH='<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'
USER='<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
CAL=I["cal"]
rows=[("Hạng mục","Công nghệ"),("Framework","Next.js 16 App Router"),("UI","React 19, TypeScript, Tailwind CSS 4"),("Data fetching/cache","TanStack Query"),("State","Zustand"),("Xác thực","NextAuth, Google OAuth; Telegram OIDC và WalletConnect được cấu hình trong Mirroto"),("Realtime","Socket.IO client, WebSocket"),("Biểu đồ","Chart API và socket tích hợp với ứng dụng"),("Triển khai","Docker, Docker Compose, Next.js standalone output"),("Package manager","Yarn 1.x")]
table='<div class="tbw" tabindex="0" role="region" aria-label="Kiến trúc và công nghệ"><table><thead><tr>'+''.join(f'<th>{esc(c)}</th>' for c in rows[0])+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{esc(c)}</td>' for c in r)+'</tr>' for r in rows[1:])+'</tbody></table></div>'
feats=[("Đăng nhập và phiên","NextAuth, Google OAuth; Mirroto có cấu hình Telegram OIDC/Web Login và đăng nhập ví qua WalletConnect/RainbowKit."),("Biểu đồ thị trường","tích hợp API biểu đồ và socket riêng; các biến môi trường khai báo endpoint chart API và socket."),("Dữ liệu realtime và lệnh","cấu hình WebSocket cho cập nhật lệnh; client dùng Socket.IO."),("Giao diện web","Next.js App Router, component UI, trang và API routes trong <code>src/app/</code>."),("Đa ngôn ngữ","Mirroto có công cụ đồng bộ bản dịch JSON/TypeScript và kiểm tra nội dung còn thiếu."),("Triển khai","Docker multi-stage build, Docker Compose cho môi trường phát triển và production, healthcheck, chạy container bằng user không đặc quyền."),("Tương thích cài đặt","Mirroto khai báo PWA install; README cũng có cấu hình liên kết tới ứng dụng native/APK.")]
FI=['<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>', '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>', '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>', '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>', '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>', '<path d="M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z"/><path d="M10 21.9V14L2.1 9.1"/><path d="m10 14 11.9-6.9"/><path d="M14 19.8v-8.1"/><path d="M18 17.5V9.4"/>', '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>']
featl='<div class="fv" role="group" aria-label="Prototype: feature layout"><span>Prototype, kiểu hiển thị:</span><button type="button" data-v="a" aria-pressed="true">A Thẻ xếp dọc</button><button type="button" data-v="b" aria-pressed="false">B Lưới 2 cột có icon</button><button type="button" data-v="c" aria-pressed="false">C Danh sách đánh số</button></div><ul class="feat-l" data-v="a">'+''.join(f'<li><i class="fi">{ic(FI[k])}</i><em class="fn">{k+1:02d}</em><div><b>{esc(a)}</b><span>{b}</span></div></li>' for k,(a,b) in enumerate(feats))+'</ul>'
secs=[("p1","Tổng quan",'<p><b>Mirroto</b> là ứng dụng web cho nền tảng giao dịch/tín hiệu, xây dựng bằng Next.js App Router. Repository chính mô tả luồng đăng nhập, biểu đồ thị trường và kết nối realtime; ứng dụng hướng tới trải nghiệm web responsive và có cấu hình cho các kênh đăng nhập như Google, Telegram và ví Web3.</p>'),
("p2","Tính năng khó đã làm",featl+'<p>Các tích hợp được liệt kê theo README và cấu hình trong repository; khả năng sử dụng thực tế phụ thuộc vào biến môi trường và dịch vụ backend tương ứng.</p>'),
("p3","Kiến trúc và công nghệ",table),
("p4","Kết quả và bài học",'<div class="ph-hint">Prototype only: Mirroto chưa có phần này trong Notion. Trên site thật, section trống sẽ tự ẩn. Gợi ý nội dung: con số hoặc phản hồi thực tế, điều khó nhất, điều sẽ làm khác đi.</div>')]
art=''.join(f'<h2 id="{i}">{esc(t)}</h2>{h}' for i,t,h in secs)
art+=f'''<details class="tg-b run"><summary>{ic('<path d="m9 18 6-6-6-6"/>',"chev")}Chạy dự án ở máy local</summary><div class="tg-c"><ol><li>Sao chép <code>.env.example</code> thành <code>.env</code> và điền các thông tin xác thực cùng endpoint backend.</li><li>Cài dependencies và chạy development server:</li></ol>
<figure class="cb" data-lines="2"><figcaption><span class="lg">Bash</span><button type="button" class="cp">Copy</button></figcaption><pre><code><span class="ln">yarn install</span><span class="ln">yarn dev</span></code></pre><button type="button" class="more-c">Show all</button></figure>
<p>Mirroto mặc định mở tại <code>http://localhost:3000</code>. Với Docker, các biến <code>NEXT_PUBLIC_*</code> được nhúng vào client bundle lúc build; cần build lại image sau khi thay đổi các giá trị này.</p></div></details>
<p class="src-note">Nội dung được tổng hợp từ README, package manifest và cấu hình công khai của hai repository.</p>'''
toch=''.join(f'<a href="#{i}" data-id="{i}">{esc(t)}</a>' for i,t,h in secs)
rel=[x for x in PR if x["id"] in ("signal","shanflow","reed")]
body=f'''<div class="prog" aria-hidden="true"><i id="bar"></i></div>
<main class="wrap post">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><a href="projects.html">Projects</a><span>/</span><b>{esc(p["n"])}</b></nav>
<header class="phd">{G["st"](p)}<h1>{esc(p["n"])}</h1><p class="desc" lang="vi">{esc(p["d"])}</p>
<div class="pmeta meta-i"><span>{ic(USER)}Frontend Developer</span><span>{CAL}10/2025 – 09/2026</span></div>
<div class="pact"><a class="btn gold" href="#">{ic(GH)}View source</a></div>
<div class="tagl">{"".join(f'<span class="chip">{esc(t)}</span>' for t in p["stack"])}</div></header>
<div class="cov">{G["vis"](p)}</div>
<div class="layout"><article class="prose" lang="vi" id="art">{art}
<nav class="pn" aria-label="More projects"><a href="project.html"><span class="muted">{I["left"]} Previous</span><b>Shanity</b></a><a href="project.html" class="nx"><span class="muted">Next {I["right"]}</span><b>Signal Trading Platform</b></a></nav></article>
<aside class="toc"><div class="side"><details open id="tocd"><summary>{I["toc"]}On this page</summary><nav>{toch}</nav></details>
<div class="ptags"><p class="muted" style="font-size:13px;margin-bottom:8px">Tags</p><div class="tg">{"".join(f'<span class="chip">{t}</span>' for t in ["Fintech","Saas","Dashboard"])}</div></div></div></aside></div>
<section class="sec"><div class="head"><div><span class="tag work">Keep exploring</span><h2 style="margin-top:6px">Related projects</h2><p class="sub">Other things I built with a similar stack.</p></div><a class="more tag work" href="projects.html">All projects{AR}</a></div><div class="posts">{"".join(G["pcard"](x) for x in rel)}</div></section>
</main>'''
css=G_blocks["css"]+G["PCSS"]+'''
.pc-img{position:relative;aspect-ratio:16/9;overflow:hidden;border-bottom:1px solid var(--line)}.pc-img .shot{height:100%;width:100%;object-fit:cover}.pc-img .tc{position:absolute;inset:0;min-height:0;justify-content:center}.pc-img .tc .k,.pc-img .tc .s{display:none}
.posts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.pc{display:flex;flex-direction:column;overflow:visible;position:relative}.pc .pc-img{border-top-left-radius:inherit;border-top-right-radius:inherit}.pc .b{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}.pc h3{font-size:18px}.pc p{font-size:14px;color:var(--fg2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pmeta{display:flex;flex-wrap:wrap;gap:8px 20px;color:var(--fg2);font-size:14px;margin-top:14px}.pmeta span{display:inline-flex;gap:6px;align-items:center}.pmeta svg{width:15px;height:15px}
.pact{display:flex;gap:10px;margin:18px 0 6px}.pact .btn{display:inline-flex;gap:8px;align-items:center}.pact svg{width:16px;height:16px}
.cov .tc{width:100%;aspect-ratio:21/9;min-height:0;border-radius:inherit}.prose td:first-child,.prose th:first-child{white-space:nowrap}
.prose .feat-l{list-style:none;padding:0;display:grid;gap:10px;margin:16px 0}.prose .feat-l li{display:grid;gap:2px;grid-template-columns:1fr;padding:12px 16px;border:1px solid var(--line);border-radius:8px;background:var(--surface);margin:0}.prose .feat-l li::marker{content:none}.prose .feat-l b{color:var(--fg);display:block}.prose .feat-l .fi,.prose .feat-l .fn{display:none}
.fv{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:14px 0 4px;padding:8px 10px;border:1px dashed var(--line);border-radius:8px;font-size:13px;color:var(--muted)}.fv button{font:inherit;font-size:13px;padding:4px 10px;border-radius:99px;border:1px solid var(--line);background:none;color:var(--fg2);cursor:pointer}.fv button[aria-pressed=true]{border:0;color:#fff;background:linear-gradient(100deg,#2A4A9E,#8E5446 62%,#B9803F)}
.prose .feat-l[data-v=b]{grid-template-columns:1fr 1fr;gap:12px}.prose .feat-l[data-v=b] li{grid-template-columns:auto 1fr;gap:12px;align-items:start;padding:14px 16px}.prose .feat-l[data-v=b] .fi{display:grid;place-items:center;width:34px;height:34px;border-radius:8px;background:var(--elev);color:#D9AF62}.prose .feat-l[data-v=b] .fi svg{width:18px;height:18px}.prose .feat-l[data-v=b] span{display:block;font-size:14.5px;line-height:1.55;margin-top:4px}
.prose .feat-l[data-v=c]{gap:0}.prose .feat-l[data-v=c] li{grid-template-columns:52px 1fr;gap:4px;border:0;border-radius:0;background:none;padding:18px 0;border-top:1px solid var(--line)}.prose .feat-l[data-v=c] li:first-child{border-top:0}.prose .feat-l[data-v=c] .fn{display:block;font-style:normal;font-family:var(--mono,ui-monospace,monospace);font-size:20px;font-weight:600;line-height:1.3;background:linear-gradient(100deg,#6A92FF,#F2B544);-webkit-background-clip:text;background-clip:text;color:transparent}
@media(max-width:640px){.prose .feat-l[data-v=b]{grid-template-columns:1fr}}
.prose .ph-hint{padding:14px 16px;border:1px dashed var(--line);border-radius:8px;color:var(--muted);font-size:14px;line-height:1.6}
.prose .run{margin-top:40px}.prose .run ol{padding-inline-start:20px}
.prose .src-note{margin-top:24px;font-size:14px;color:var(--muted);font-style:italic}
.toc .side{position:sticky;top:88px;display:grid;gap:16px}.toc .side details{position:static}
@media(max-width:1080px){.toc .side{position:static}}
.ptags{padding:16px;border:1px solid var(--line);border-radius:12px;background:var(--surface)}
@media(max-width:1020px){.posts{grid-template-columns:1fr 1fr}}@media(max-width:640px){.posts{grid-template-columns:1fr}.cov .tc{aspect-ratio:16/9}}
'''
js=G_blocks["js"]+'''
{const fl=document.querySelector(".feat-l"),fb=[...document.querySelectorAll(".fv button")];fb.forEach(b=>b.onclick=()=>{fl.dataset.v=b.dataset.v;fb.forEach(x=>x.setAttribute("aria-pressed",x===b))})}'''
open(P+'project.html','w').write(page("Project · Shanverse prototype","Projects",body,css,js,"A prototype of a developer portfolio project detail page laid out as a case study: overview, key features, an architecture and tech table, results, and a collapsible local setup guide. Dark navy theme."))
print("ok")
