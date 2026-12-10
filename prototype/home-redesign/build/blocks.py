import sys,re; sys.path.insert(0,'/tmp/build')
from common import *
src=open('/tmp/build/post.py').read()
pcss=re.search(r"css='''(.*?)'''",src,re.S).group(1)
def ic(p,cls=""): return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>'
INFO='<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
WARN='<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
OK='<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'
DANGER='<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>'
CHEV='<path d="m9 18 6-6-6-6"/>'
EXT='<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
ZOOM='<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>'
LINKI='<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'
def callout(kind,label,icon,html): return f'<aside class="co co-{kind}" role="note" aria-label="{label}">{ic(icon,"co-i")}<div><p class="co-k">{label}</p><p>{html}</p></div></aside>'
rows=[("Hành động","Mặc định","Yêu cầu"),("Đọc source trong allowlist","Tự động","Workspace trusted"),("Tạo plan/review","Tự động","Schema hợp lệ"),("Áp patch trong worktree","Xác nhận một lần","Diff preview + policy pass"),("Chạy allowlisted tests","Xác nhận theo phiên","Sandbox, timeout, không secrets"),("Push branch/tạo draft PR","Xác nhận","Checks pass + diff cuối"),("Merge/deploy/force-push","Cấm","Con người thực hiện ngoài agent")]
table='<div class="tbw" tabindex="0" role="region" aria-label="Approval matrix"><table><thead><tr>'+''.join(f'<th>{esc(c)}</th>' for c in rows[0])+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{esc(c)}</td>' for c in r)+'</tr>' for r in rows[1:])+'</tbody></table></div>'
todo=["CLI core chạy độc lập IDE","VS Code Workspace Trust được kiểm tra","Repo/path/command allowlist","Worktree hoặc container tách biệt","Structured review schema"]
todohtml='<ul class="todo">'+''.join(f'<li><span class="bx" aria-hidden="true"></span><span>{esc(t)}</span></li>' for t in todo[:3])+''.join(f'<li class="done"><span class="bx" aria-hidden="true">{ic("<path d=\"M20 6 9 17l-5-5\"/>")}</span><span>{esc(t)}</span></li>' for t in todo[3:])+'</ul>'
flow=["Yêu cầu trong IDE","Lập kế hoạch","Tạo patch","Chạy test","Draft Pull Request"]
W=200;H=44;G=28
svg=f'<svg viewBox="0 0 {W+40} {len(flow)*(H+G)-G+20}" role="img" aria-label="Luồng xử lý của agent" class="mmd">'
for i,t in enumerate(flow):
    y=10+i*(H+G)
    svg+=f'<rect x="20" y="{y}" width="{W}" height="{H}" rx="8" fill="#172034" stroke="#4A6BB8"/><text x="{20+W/2}" y="{y+H/2+5}" text-anchor="middle" fill="#F1EEE6" font-family="Geist,sans-serif" font-size="14">{esc(t)}</text>'
    if i<len(flow)-1: svg+=f'<path d="M{20+W/2} {y+H+3} V{y+H+G-5}" stroke="#98A3B8" stroke-width="1.5"/><path d="M{20+W/2-5} {y+H+G-10} L{20+W/2} {y+H+G-4} L{20+W/2+5} {y+H+G-10}" fill="none" stroke="#98A3B8" stroke-width="1.5"/>'
svg+='</svg>'
secs=[
("b-callout","Callout",f'''<p>Callout lấy màu từ Notion: vàng hoặc cam thành Warning, đỏ thành Important, xanh lá thành Tip, các màu còn lại thành Note. Emoji của callout được thay bằng icon theo loại để mọi bài giống nhau.</p>
{callout("info","Note",INFO,"Mục tiêu không phải tạo một bot có quyền sửa mọi thứ và tự merge. Một coding agent tốt là <b>pipeline có giới hạn</b>: đọc đúng phạm vi, lập kế hoạch, tạo patch có thể review và mở <b>draft Pull Request</b> để con người quyết định.")}
{callout("warn","Warning",WARN,"Chạy test nghĩa là chạy code từ repository. Với repo hoặc pull request không tin cậy, hãy dùng container/VM tạm thời, user không đặc quyền và không cấp cloud/GitHub secrets.")}
{callout("ok","Tip",OK,"Bắt đầu bằng <b>review-only</b>, sau đó mới thêm patch trong worktree, test sandbox và cuối cùng là draft PR.")}
{callout("danger","Important",DANGER,"Không để model tự merge hoặc approve PR của chính nó.")}'''),
("b-table","Bảng",f'''<p>Bảng có hàng tiêu đề nổi bật, đường kẻ mảnh giữa các hàng. Trên màn hình hẹp, bảng cuộn ngang trong khung riêng, chữ không bị bóp nhỏ.</p>{table}'''),
("b-todo","Checklist",f'''<p>Checklist chỉ để đọc, không bấm được. Mục đã xong có dấu tích và chữ mờ đi.</p>{todohtml}'''),
("b-toggle","Toggle",f'''<p>Toggle dùng cho phần phụ như cấu hình đầy đủ hoặc lời giải. Mặc định đóng.</p>
<details class="tg-b"><summary>{ic(CHEV,"chev")}Xem cấu hình policy đầy đủ</summary><div class="tg-c"><p>Cấu hình nằm trong repo là <b>dữ liệu không tin cậy</b> cho đến khi người dùng chấp nhận workspace.</p><pre class="mini"><code>{{
  "maxFilesChanged": 20,
  "commandTimeoutMs": 600000,
  "networkDuringTests": false,
  "autoMerge": false
}}</code></pre></div></details>'''),
("b-image","Ảnh và gallery",f'''<p>Ảnh đơn chiếm hết cột chữ, caption nằm dưới. Hover hiện nút phóng to, bấm vào mở lightbox như site hiện tại. Hai ảnh liền nhau thành gallery 2 cột.</p>
<figure class="fig"><button type="button" class="zoom" aria-label="Enlarge image">{ic(ZOOM)}</button><img src="img/posts/queue.webp" alt="Sơ đồ xử lý bão giao dịch"><figcaption>Queue, rate limiting và circuit breaker trong hệ thống thanh toán.</figcaption></figure>
<div class="gal"><figure class="fig"><img src="img/posts/ha.webp" alt=""><figcaption>Multi-region active-active.</figcaption></figure><figure class="fig"><img src="img/posts/zero-downtime.webp" alt=""><figcaption>Zero-downtime deployment.</figcaption></figure></div>'''),
("b-mermaid","Sơ đồ Mermaid",f'''<p>Code block có ngôn ngữ mermaid được vẽ thành sơ đồ theo màu của site, nằm trong khung như ảnh. Bản prototype là hình vẽ sẵn để xem bố cục.</p><figure class="fig mmdw">{svg}<figcaption>Luồng xử lý của agent, từ yêu cầu tới draft PR.</figcaption></figure>'''),
("b-bookmark","Bookmark",f'''<p>Bookmark thành thẻ link có tiêu đề, tên miền và icon mở tab mới, cùng kiểu với danh sách tài liệu tham khảo.</p>
<a class="bm" href="https://code.visualstudio.com/api" target="_blank" rel="noopener noreferrer">{ic(LINKI,"bm-i")}<span><b>VS Code Extension API</b><span class="rd">code.visualstudio.com</span></span>{ic(EXT,"bm-x")}</a>'''),
("b-quote","Quote và chữ trong dòng",f'''<blockquote><p>Không hard-code password database trong source code và không commit file <code>.env</code> lên Git.</p></blockquote>
<p>Chữ <b>đậm</b>, <i>nghiêng</i>, <code>inline code</code> và <a class="al" href="#">link</a> giữ nguyên như hiện tại.</p>'''),
]
art=''.join(f'<h2 id="{i}">{esc(t)}</h2>{h}' for i,t,h in secs)
toch=''.join(f'<a href="#{i}" data-id="{i}">{esc(t)}</a>' for i,t,h in secs)
body=f'''<div class="prog" aria-hidden="true"><i id="bar"></i></div>
<main class="wrap post">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><a href="blog.html">Blog</a><span>/</span><b>Block styles</b></nav>
<header class="phd"><span class="tag write">Prototype only</span><h1>How each Notion block looks</h1><p class="desc">Every block type a post can use, styled for the new article page. Content is taken from your posts.</p></header>
<div class="layout"><article class="prose" lang="vi" id="art">{art}</article>
<aside class="toc"><details open id="tocd"><summary>{I["toc"]}On this page</summary><nav>{toch}</nav></details></aside></div>
</main>'''
css=pcss+'''
.prose .co{display:flex;gap:14px;margin:20px 0;padding:16px 18px;border-radius:8px;border:1px solid var(--line);background:var(--surface);border-left:3px solid var(--c)}
.prose .co-info{--c:#8FB0F5}.prose .co-warn{--c:#F2B544}.prose .co-ok{--c:#6FCF97}.prose .co-danger{--c:#F07A6B}
.prose .co-i{width:20px;height:20px;flex:none;color:var(--c);margin-top:2px}
.prose .co-k{margin:0 0 4px;font-size:13px;font-weight:600;color:var(--c)}.prose .co p{margin:0}.prose .co div p+p{margin-top:6px;color:var(--fg)}
.prose .tbw{margin:20px 0;overflow-x:auto;border:1px solid var(--line);border-radius:8px}
.prose table{width:100%;border-collapse:collapse;font-size:15px;min-width:560px}
.prose th{text-align:left;font-weight:600;color:var(--fg);background:var(--elev);padding:10px 14px;border-bottom:1px solid var(--line)}
.prose td{padding:10px 14px;border-bottom:1px solid var(--line);color:var(--fg2);vertical-align:top}.prose tr:last-child td{border-bottom:0}
.prose td:first-child{color:var(--fg)}
.prose .todo{list-style:none;padding:0;margin:16px 0;display:grid;gap:8px}
.prose .todo li{display:flex;gap:12px;align-items:flex-start;margin:0}.prose .todo li::marker{content:none}
.prose .bx{width:18px;height:18px;flex:none;margin-top:5px;border:1.5px solid #4A6BB8;border-radius:4px;display:grid;place-items:center}
.prose .done .bx{background:linear-gradient(135deg,#2A4A9E,#B9803F);border-color:transparent;color:#fff}.prose .done .bx svg{width:13px;height:13px}
.prose .done>span:last-child{color:var(--muted);text-decoration:line-through}
.prose .tg-b{margin:20px 0;border:1px solid var(--line);border-radius:8px;background:var(--surface)}
.prose .tg-b summary{list-style:none;display:flex;align-items:center;gap:10px;padding:12px 16px;cursor:pointer;font-weight:600;color:var(--fg)}
.prose .tg-b summary::-webkit-details-marker{display:none}
.prose .tg-b .chev{width:16px;height:16px;transition:transform .15s;color:var(--muted)}.prose .tg-b[open] .chev{transform:rotate(90deg)}
.prose .tg-c{padding:0 16px 16px 42px}.prose .tg-c>p{margin:0 0 10px}
.prose pre.mini{line-height:1.6;font-size:13.5px;margin:0;padding:12px 14px;border-radius:6px;background:#0A0F1D;border:1px solid var(--line);overflow-x:auto}
.prose pre.mini code{all:unset;font:13.5px/1.6 "Geist Mono",monospace;color:#D7DEEA;white-space:pre}
.prose .fig{margin:20px 0;position:relative}.prose .fig img{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--line)}
.prose .fig figcaption{margin-top:8px;font-size:14px;color:var(--muted);text-align:center}
.prose .zoom{position:absolute;right:10px;top:10px;width:36px;height:36px;border-radius:99px;border:1px solid var(--line);background:rgb(11 16 32 / .75);color:var(--fg);display:grid;place-items:center;opacity:0;transition:opacity .15s;cursor:pointer}
.prose .zoom svg{width:16px;height:16px}.prose .fig:hover .zoom,.prose .zoom:focus-visible{opacity:1}
.prose .gal{display:grid;grid-template-columns:1fr 1fr;gap:12px}.prose .gal .fig{margin:0}.prose .gal img{aspect-ratio:16/10;object-fit:cover}
.prose .mmdw{padding:20px;border:1px solid var(--line);border-radius:8px;background:var(--surface)}.prose .mmd{display:block;margin:0 auto;max-width:280px;width:100%}
.prose .bm{display:flex;align-items:center;gap:14px;margin:20px 0;padding:14px 16px;border:1px solid var(--line);border-radius:8px;text-decoration:none;color:var(--fg);background:var(--surface)}
.prose .bm:hover{border-color:#4A6BB8}.prose .bm>span{display:grid;gap:2px;min-width:0}.prose .bm b{font-weight:600}
.prose .bm .rd{font-size:13px;color:var(--muted);font-family:"Geist Mono",monospace}
.prose .bm-i{width:20px;height:20px;color:var(--write);flex:none}.prose .bm-x{width:15px;height:15px;color:var(--muted);margin-left:auto;flex:none}
@media(max-width:640px){.prose .gal{grid-template-columns:1fr}.prose .tg-c{padding-left:16px}}
'''
js=re.search(r"js='''(.*?)'''",src,re.S).group(1).replace('document.getElementById("copy").onclick','(document.getElementById("copy")||{}).onclick')
open(P+'blocks.html','w').write(page("Blocks · Shanverse prototype","Blog",body,css,js,"A prototype page showing how each content block of a developer blog article is styled: callouts, tables, checklists, toggles, images, galleries, diagrams, bookmarks and quotes. Dark navy theme."))
print("ok")
