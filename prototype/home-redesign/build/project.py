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
featl='<ul class="feat-l">'+''.join(f'<li><b>{esc(a)}</b><span>{b}</span></li>' for a,b in feats)+'</ul>'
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
<aside class="toc"><details open id="tocd"><summary>{I["toc"]}On this page</summary><nav>{toch}</nav></details>
<div class="ptags"><p class="muted" style="font-size:13px;margin-bottom:8px">Tags</p><div class="tg">{"".join(f'<span class="chip">{t}</span>' for t in ["Fintech","Saas","Dashboard"])}</div></div></aside></div>
<section class="sec"><div class="head"><div><span class="tag work">Keep exploring</span><h2 style="margin-top:6px">Related projects</h2><p class="sub">Other things I built with a similar stack.</p></div><a class="more tag work" href="projects.html">All projects{AR}</a></div><div class="posts">{"".join(G["pcard"](x) for x in rel)}</div></section>
</main>'''
css=G_blocks["css"]+G["PCSS"]+'''
.pc-img{position:relative;aspect-ratio:16/9;overflow:hidden;border-bottom:1px solid var(--line)}.pc-img .shot{height:100%;width:100%;object-fit:cover}.pc-img .tc{position:absolute;inset:0;min-height:0;justify-content:center}.pc-img .tc .k,.pc-img .tc .s{display:none}
.posts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.pc{display:flex;flex-direction:column;overflow:visible;position:relative}.pc .pc-img{border-top-left-radius:inherit;border-top-right-radius:inherit}.pc .b{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}.pc h3{font-size:18px}.pc p{font-size:14px;color:var(--fg2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pmeta{display:flex;flex-wrap:wrap;gap:8px 20px;color:var(--fg2);font-size:14px;margin-top:14px}.pmeta span{display:inline-flex;gap:6px;align-items:center}.pmeta svg{width:15px;height:15px}
.pact{display:flex;gap:10px;margin:18px 0 6px}.pact .btn{display:inline-flex;gap:8px;align-items:center}.pact svg{width:16px;height:16px}
.cov .tc{width:100%;aspect-ratio:21/9;min-height:0;border-radius:inherit}.prose td:first-child,.prose th:first-child{white-space:nowrap}
.prose .feat-l{list-style:none;padding:0;display:grid;gap:10px;margin:16px 0}.prose .feat-l li{display:grid;gap:2px;padding:12px 16px;border:1px solid var(--line);border-radius:8px;background:var(--surface);margin:0}.prose .feat-l li::marker{content:none}.prose .feat-l b{color:var(--fg)}
.prose .ph-hint{padding:14px 16px;border:1px dashed var(--line);border-radius:8px;color:var(--muted);font-size:14px;line-height:1.6}
.prose .run{margin-top:40px}.prose .run ol{padding-inline-start:20px}
.prose .src-note{margin-top:24px;font-size:14px;color:var(--muted);font-style:italic}
.ptags{margin-top:16px;padding:16px;border:1px solid var(--line);border-radius:12px;background:var(--surface)}
@media(max-width:1020px){.posts{grid-template-columns:1fr 1fr}}@media(max-width:640px){.posts{grid-template-columns:1fr}.cov .tc{aspect-ratio:16/9}}
'''
js=G_blocks["js"]
open(P+'project.html','w').write(page("Project · Shanverse prototype","Projects",body,css,js,"A prototype of a developer portfolio project detail page laid out as a case study: overview, key features, an architecture and tech table, results, and a collapsible local setup guide. Dark navy theme."))
print("ok")
