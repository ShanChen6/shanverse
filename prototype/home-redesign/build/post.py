import sys; sys.path.insert(0,'/tmp/build')
from common import *
P_={p["id"]:p for p in POSTS}
p=P_["agent-web"]
code=lambda t:f'<code>{esc(t)}</code>'
link=lambda t:f'<a class="al" href="#">{esc(t)}</a>'
article=f'''
<p>Nếu bạn sử dụng giao diện web hoặc ứng dụng desktop của {link("Claude.ai")} để lập trình, lên kế hoạch hoặc phân tích hệ thống, bạn hoàn toàn có thể áp dụng bộ tư duy và quy trình làm việc kỹ thuật cao từ bộ <b>Matt Pocock Skills</b>.</p>
<p>Bài viết này sẽ hướng dẫn bạn cách lấy các file cấu hình kỹ năng từ GitHub và tích hợp trực tiếp vào {link("Claude.ai")}.</p>
<h2 id="s1">Bước 1: Lấy dữ liệu skill từ GitHub</h2>
<ol><li>Truy cập vào kho mã nguồn chính thức: {code("github.com/mattpocock/skills")}.</li>
<li>Chọn thư mục skill bạn muốn áp dụng (Ví dụ: {code("skills/engineering/tdd")} hoặc {code("skills/productivity/grill-me")}).</li>
<li>Mở file {code("SKILL.md")} (hoặc các file {code(".md")} hướng dẫn) và <b>sao chép toàn bộ nội dung text</b> hoặc <b>tải file</b> {code(".md")} <b>về máy</b>.</li></ol>
<h2 id="s2">Bước 2: Tích hợp vào Claude.ai</h2>
<h3 id="s2a">Cách 1: Sử dụng tính năng Skills / Capabilities (Toàn tài khoản)</h3>
<ol><li>Đăng nhập tài khoản tại {link("Claude.ai")}.</li><li>Nhấp vào biểu tượng Tài khoản (góc dưới bên trái) &gt; Chọn <b>Settings</b> (Cài đặt).</li><li>Tìm đến mục <b>Capabilities</b> (Tính năng) hoặc <b>Skills</b> (Kỹ năng).</li><li>Nhấn <b>Add Skill</b> hoặc <b>Upload Skill</b>:<ul><li>Tải file {code(".md")} / {code(".zip")} chứa nội dung skill lên.</li><li>Đặt tên và kích hoạt trạng thái <b>On</b> cho skill đó.</li></ul></li></ol>
<h3 id="s2b">Cách 2: Sử dụng Project Knowledge (Theo từng dự án riêng biệt)</h3>
<p>Nếu bạn muốn áp dụng bộ skill này cho một dự án cụ thể mà không ảnh hưởng đến các đoạn chat chung khác:</p>
<ol><li>Mở {link("Claude.ai")} &gt; Chuyển sang mục <b>Projects</b> ở thanh điều hướng.</li><li>Tạo một <b>New Project</b> mới (hoặc chọn project có sẵn của bạn).</li><li>Ở bảng điều khiển bên phải, tìm phần <b>Project Knowledge</b> &gt; Nhấn <b>Add Content</b>.</li><li>Chọn <b>Upload File</b> (tải file {code("SKILL.md")} lên) hoặc dán trực tiếp đoạn văn bản quy trình của Matt Pocock vào.</li></ol>
<h2 id="s3">Bước 3: Cách tương tác hiệu quả sau khi cài đặt</h2>
<p>Khi bắt đầu một đoạn chat mới trong Project hoặc khi đã bật Skill:</p>
<ul><li><b>Ví dụ 1 (Phản biện thiết kế):</b><blockquote>"Áp dụng quy trình {code("/grill-me")}, hãy đặt câu hỏi để làm rõ yêu cầu cho tính năng xác thực người dùng mới này trước khi đưa ra giải pháp."</blockquote></li>
<li><b>Ví dụ 2 (Viết code chuẩn TDD):</b><blockquote>"Hãy tuân theo quy tắc {code("/tdd")} để viết các test case bằng Jest cho hàm tính giá cước mua hàng trước."</blockquote></li></ul>
<figure class="cb" data-lines="37"><figcaption><span class="lg">TypeScript</span><span class="fn">tools/runner.ts</span><button type="button" class="cp">Copy</button></figcaption><pre><code><span class="ln">import &#123; spawn &#125; from &#x27;node:child_process&#x27;;</span><span class="ln"> </span><span class="ln">export async function runAllowed(</span><span class="ln">  cwd: string,</span><span class="ln">  command: string,</span><span class="ln">  args: string[],</span><span class="ln">  timeoutMs: number</span><span class="ln">): Promise&lt;&#123; code: number; stdout: string; stderr: string &#125;&gt; &#123;</span><span class="ln">  return await new Promise((resolve, reject) =&gt; &#123;</span><span class="ln">    const child = spawn(command, args, &#123;</span><span class="ln">      cwd,</span><span class="ln">      shell: false,</span><span class="ln">      env: &#123;</span><span class="ln">        PATH: process.env.PATH ?? &#x27;&#x27;,</span><span class="ln">        CI: &#x27;true&#x27;,</span><span class="ln">        NODE_ENV: &#x27;test&#x27;</span><span class="ln">      &#125;,</span><span class="ln">      stdio: [&#x27;ignore&#x27;, &#x27;pipe&#x27;, &#x27;pipe&#x27;]</span><span class="ln">    &#125;);</span><span class="ln"> </span><span class="ln">    let stdout = &#x27;&#x27;;</span><span class="ln">    let stderr = &#x27;&#x27;;</span><span class="ln">    const timer = setTimeout(() =&gt; child.kill(&#x27;SIGKILL&#x27;), timeoutMs);</span><span class="ln"> </span><span class="ln">    child.stdout.on(&#x27;data&#x27;, chunk =&gt; &#123;</span><span class="ln">      if (stdout.length &lt; 1_000_000) stdout += chunk.toString();</span><span class="ln">    &#125;);</span><span class="ln">    child.stderr.on(&#x27;data&#x27;, chunk =&gt; &#123;</span><span class="ln">      if (stderr.length &lt; 1_000_000) stderr += chunk.toString();</span><span class="ln">    &#125;);</span><span class="ln">    child.on(&#x27;error&#x27;, reject);</span><span class="ln">    child.on(&#x27;close&#x27;, code =&gt; &#123;</span><span class="ln">      clearTimeout(timer);</span><span class="ln">      resolve(&#123; code: code ?? -1, stdout, stderr &#125;);</span><span class="ln">    &#125;);</span><span class="ln">  &#125;);</span><span class="ln">&#125;</span></code></pre><button type="button" class="more-c">Show all 37 lines</button></figure>
<p class="muted" style="font-size:13px">Prototype only: a long code block from another post, to show how blocks over 20 lines collapse.</p>
<h2 id="s4">Kết luận</h2>
<p>Nhờ vào tính linh hoạt của Claude Projects và Skills, bạn có thể biến {link("Claude.ai")} thành một người trợ lý kỹ thuật luôn tuân thủ đúng các nguyên tắc lập trình sạch và quy trình làm việc chuẩn hóa.</p><section class="refs" aria-labelledby="refs-h"><h2 id="refs-h">Tài liệu tham khảo</h2><ul><li><a href="https://github.com/mattpocock/skills" target="_blank" rel="noopener noreferrer"><span class="rt">Matt Pocock Skills</span><span class="rd">github.com/mattpocock/skills</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg></a></li><li><a href="https://claude.ai/" target="_blank" rel="noopener noreferrer"><span class="rt">Claude</span><span class="rd">claude.ai</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg></a></li></ul><p class="muted" style="font-size:13px">Prototype only: sample references.</p></section>
'''
toc=[("s1","Bước 1: Lấy dữ liệu skill từ GitHub",0),("s2","Bước 2: Tích hợp vào Claude.ai",0),("s2a","Cách 1: Sử dụng tính năng Skills / Capabilities",1),("s2b","Cách 2: Sử dụng Project Knowledge",1),("s3","Bước 3: Cách tương tác hiệu quả sau khi cài đặt",0),("s4","Kết luận",0)]
tochtml="".join(f'<a href="#{i}" data-id="{i}" class="{"sub" if l else ""}">{esc(t)}</a>' for i,t,l in toc)
mask=lambda n,l:f'<a class="sb" href="#" aria-label="Share on {l}"><span class="sm" style="--m:url(img/social/{n}.png)"></span></a>'
rel=[P_["agent-cli"],P_["ai-agent"],P_["postgres"]]
def rcard(q): return f'<a class="card pc" href="post.html"><div class="pc-img">{cover(q)}<span class="pill-c">{esc(q["c"])}</span></div><div class="b">{tg(q)}<h3 lang="vi">{esc(q["t"])}</h3><div class="mt">{au(q)}<span>{I["cal"]}{esc(q["date"])}</span>{f"<span>{I["clock"]}{esc(q["m"])} read</span>" if q["m"] else ""}</div></div></a>'
body=f'''<div class="prog" aria-hidden="true"><i id="bar"></i></div>
<main class="wrap post">
<nav class="crumb" aria-label="Breadcrumb"><a href="index.html#a">Home</a><span>/</span><a href="blog.html">Blog</a><span>/</span><b lang="vi">{esc(p["t"])}</b></nav>
<header class="phd">
<div class="chipsl"><a class="pill-w" href="blog.html">{esc(p["c"])}</a><span class="lang">Written in Vietnamese</span></div>
<h1 lang="vi">{esc(p["t"])}</h1>
<p class="desc" lang="vi">{esc(p["d"])}</p>
<div class="byline"><img src="img/icon.png" alt="" class="av"><span><b>ShanDev</b></span><span class="sep"></span><span>{I["cal"]}12 Oct 2026</span><span>{I["clock"]}3 min read</span><span>{I["eye"]}1 view</span></div>
<div class="tagl">{"".join(f'<a class="chip" href="tag.html?t={esc(t)}">{esc(t)}</a>' for t in p["tags"])}</div>
</header>
<div class="cov">{fb(p["c"],p["t"],p["date"])}</div>
<div class="layout">
<article class="prose" lang="vi" id="art"><aside class="sum" aria-label="Summary"><span class="sum-k">Summary</span><p>{esc(p["d"])}</p></aside>{article}
<footer class="af">
<div class="share"><span class="muted" style="font-size:14px">Share</span><button class="sb" type="button" id="copy" aria-label="Copy link">{I["link"]}</button>{mask("facebook","Facebook")}{mask("linkedin","LinkedIn")}{mask("x","X")}<span id="copied" class="muted" style="font-size:13px" role="status"></span></div>
<a class="back" href="blog.html">{I["left"]}All articles</a></footer>
<section class="author"><img src="img/icon.png" alt="" class="av-l"><div><p class="muted" style="font-size:13px">Written by</p><h3>ShanDev</h3><p class="fg2">Full-stack developer leaning frontend, based in Hà Nội. I write up what I try in real projects.</p>
<div class="arow"><span class="pill">Open to full-time and freelance</span><a class="btn gold" href="#">Work with me</a></div></div></section>
<nav class="pn" aria-label="More articles"><a href="post.html"><span class="muted">{I["left"]} Previous</span><b lang="vi">{esc(P_["agent-cli"]["t"])}</b></a><a href="post.html" class="nx"><span class="muted">Next {I["right"]}</span><b lang="vi">{esc(P_["postgres"]["t"])}</b></a></nav>
</article>
<aside class="toc"><details open id="tocd"><summary>{I["toc"]}On this page</summary><nav>{tochtml}</nav></details></aside>
</div>
<section class="sec"><div class="head"><div><span class="tag write">Keep reading</span><h2 style="margin-top:6px">Related posts</h2><p class="sub">More on the same topics.</p></div><a class="more tag write" href="blog.html">All articles{AR}</a></div><div class="posts">{"".join(rcard(q) for q in rel)}</div></section>
<section class="sec cm"><h2>{I["msg"]}Comments</h2><div class="gis"><p class="muted">Comments are powered by GitHub Discussions (Giscus).</p><a class="btn" href="#">Sign in with GitHub to comment</a></div></section>
</main>'''
css='''
details::details-content{block-size:0;overflow:hidden;transition:block-size .25s ease,content-visibility .25s allow-discrete}
details[open]::details-content{block-size:auto}

.prose>h2~h2{border-top:1px solid var(--line);padding-top:36px;margin-top:48px}

.prose .refs{margin-top:8px}.prose .refs h2{font-size:18px;margin:0 0 10px;color:var(--fg)}
.prose .refs ul{list-style:none;padding:0;margin:0;border:1px solid var(--line);border-radius:8px;overflow:hidden}
.prose .refs li{margin:0}.prose .refs li+li{border-top:1px solid var(--line)}
.prose .refs a{display:flex;align-items:center;gap:12px;padding:12px 16px;text-decoration:none;color:var(--fg)}
.prose .refs a:hover{background:var(--hover)}.prose .refs .rt{font-weight:500}
.prose .refs .rd{margin-left:auto;font-size:13px;color:var(--muted);font-family:"Geist Mono",monospace}
.prose .refs svg{width:15px;height:15px;color:var(--muted);flex:none}

.prose .sum{margin:0 0 28px;padding:18px 20px;border-radius:8px;background:var(--surface);border:1px solid var(--line);position:relative;overflow:hidden}
.prose .sum::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(#6A92FF,#F2B544)}
.prose .sum-k{display:block;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--write);margin-bottom:6px}
.prose .sum p{margin:0;color:var(--fg);font-size:17px;line-height:1.65}

.cb{margin:24px 0;border:1px solid var(--line);border-radius:8px;background:#0A0F1D;overflow:hidden;position:relative}
.cb figcaption{display:flex;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid var(--line);font-size:12.5px;color:var(--muted)}
.cb .lg{font-weight:600;color:var(--fg2)}.cb .fn{font-family:"Geist Mono",monospace}
.cb .cp{margin-left:auto;background:none;border:1px solid var(--line);border-radius:6px;color:var(--fg2);font:12.5px Geist,sans-serif;padding:3px 10px;cursor:pointer}.cb .cp:hover{color:var(--fg);border-color:#6A92FF}
.prose .cb code{all:unset;display:block}.prose .cb pre{box-shadow:none;margin:0;border:0;border-radius:0;background:none;padding:14px 0;overflow-x:auto;font:13.5px/1.65 "Geist Mono",monospace;color:#D7DEEA;counter-reset:l}
.cb .ln{display:block;padding:0 16px 0 52px;position:relative;white-space:pre}.cb .ln::before{counter-increment:l;content:counter(l);position:absolute;left:0;width:36px;text-align:right;color:#4D5B78}
.cb pre{transition:max-height .3s ease}.cb.clip pre{max-height:460px;overflow-y:hidden}.cb.open pre{max-height:var(--h);overflow-y:hidden}
.cb.clip::after{content:"";position:absolute;left:0;right:0;bottom:44px;height:90px;background:linear-gradient(transparent,#0A0F1D);pointer-events:none}
.cb .more-c{display:none;width:100%;min-height:44px;border:0;border-top:1px solid var(--line);background:#0E1426;color:var(--fg2);font:600 13.5px Geist,sans-serif;cursor:pointer}.cb .more-c:hover{color:var(--fg)}
.cb.clip .more-c,.cb.open .more-c{display:block}

.post{padding-bottom:48px}
.crumb{display:flex;gap:8px;font-size:14px;color:var(--muted);padding-top:28px;white-space:nowrap;overflow:hidden}.crumb a,.crumb span{flex:none}.crumb b{min-width:0;color:var(--fg2);font-weight:500;overflow:hidden;text-overflow:ellipsis}.crumb a:hover{color:var(--fg)}
.phd{max-width:860px;padding-top:28px}
.chipsl{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.pill-w{font-size:13px;font-weight:600;color:var(--write);border:1px solid color-mix(in srgb,var(--write) 40%,transparent);background:color-mix(in srgb,var(--write) 10%,transparent);padding:4px 12px;border-radius:99px}
.lang{font-size:13px;color:var(--muted)}
.phd h1{margin:16px 0 14px;font-size:clamp(30px,3.6vw,46px);line-height:1.12}
.desc{font-size:18px;color:var(--fg2);max-width:66ch}
.byline{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin:22px 0 14px;font-size:14px;color:var(--muted)}
.byline span{display:inline-flex;align-items:center;gap:6px}.byline svg{width:15px;height:15px}.byline b{color:var(--fg);font-weight:600}
.byline .sep{width:1px;height:16px;background:var(--line)}
.av{width:28px;height:28px;object-fit:contain;border-radius:50%;background:var(--elev);padding:3px;border:1px solid var(--line)}
.tagl{display:flex;gap:6px;flex-wrap:wrap}
.cov{margin:28px 0 8px;border-radius:12px;overflow:hidden;border:1px solid var(--line);aspect-ratio:3.2/1}
.cov .tc{min-height:0;height:100%;padding:clamp(20px,3vw,36px)}.cov .tc .t{font-size:clamp(22px,2.6vw,34px);max-width:24ch}.cov .tc .gl{width:34%}.cov .tc .t{flex:none;-webkit-line-clamp:2}
.layout{display:grid;grid-template-columns:minmax(0,720px) 280px;gap:clamp(32px,5vw,72px);justify-content:space-between;margin-top:28px}
.prose{font-size:17px;line-height:1.8;color:#DCE2EC}
.prose p{margin:0 0 18px}.prose .intro-h{font-weight:600;color:var(--fg)}
.prose h2{font-size:26px;line-height:1.3;margin:52px 0 16px;color:var(--fg)}
.prose h3{font-size:20px;margin:30px 0 12px;color:var(--fg)}
.prose ol,.prose ul{padding-inline-start:24px;margin:0 0 18px}.prose li{margin:6px 0}.prose li::marker{color:var(--write)}
.prose b{color:var(--fg);font-weight:600}
.prose code{font:14px "Geist Mono",monospace;background:#17213a;border:1px solid var(--line);border-radius:5px;padding:2px 6px;color:#F2C879}
.prose .al{color:var(--write);text-decoration:underline;text-decoration-color:color-mix(in srgb,var(--write) 45%,transparent);text-underline-offset:3px}
.prose .al:hover{text-decoration-color:var(--write)}
.prose blockquote{margin:12px 0 16px;padding:14px 18px;border-radius:0 8px 8px 0;background:var(--surface);border-inline-start:3px solid;border-image:linear-gradient(#6A92FF,#F2B544) 1;font-style:italic;color:var(--fg2)}
.toc{position:relative}
.toc details{position:sticky;top:88px;border:1px solid var(--line);border-radius:10px;background:var(--surface);padding:6px 0}
.toc summary{display:flex;align-items:center;gap:8px;padding:10px 16px;font-size:14px;font-weight:600;cursor:pointer;list-style:none}
.toc summary svg{width:16px;height:16px;color:var(--muted)}
.toc nav{display:grid;padding:4px 8px 10px}
.toc nav a{display:block;padding:7px 10px 7px 14px;font-size:13.5px;line-height:1.4;color:var(--muted);border-inline-start:2px solid transparent;border-radius:0 6px 6px 0}
.toc nav a.sub{padding-inline-start:26px;font-size:13px}
.toc nav a:hover{color:var(--fg)}
.toc nav{position:relative}.toc nav a{transition:color .2s,background .2s}.toc nav a.on{color:var(--fg);background:var(--elev)}
.toc nav .ind{position:absolute;left:0;width:2px;border-radius:2px;background:linear-gradient(#6A92FF,#F2B544);transition:top .25s ease,height .25s ease;pointer-events:none}
.prog{position:fixed;top:64px;left:0;right:0;height:3px;z-index:6;background:transparent}
.prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#6A92FF,#F2B544)}
.af{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:36px;padding:18px 0;border-block:1px solid var(--line)}
.share{display:flex;align-items:center;gap:4px}
.sb{display:grid;place-items:center;width:44px;height:44px;border:0;background:none;color:var(--fg2);cursor:pointer;border-radius:50%}
.sb>svg{width:18px;height:18px;padding:0}
#copy{width:34px;height:34px;margin:5px;background:var(--fg2);color:var(--surface)}#copy:hover{background:linear-gradient(135deg,#6A92FF,#F2B544)}
.sb .sm{display:block;width:34px;height:34px;background:var(--fg2);-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat}
.sb:hover .sm{background:linear-gradient(135deg,#6A92FF,#F2B544)}
.back{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:600;color:var(--write)}.back svg{width:16px;height:16px}
.author{display:grid;grid-template-columns:72px minmax(0,1fr);gap:18px;margin-top:28px;padding:22px;border-radius:12px;border:1px solid transparent;background:linear-gradient(var(--surface),var(--surface)) padding-box,var(--g-deep) border-box}
.av-l{width:72px;height:72px;object-fit:contain;border-radius:50%;background:var(--elev);padding:10px;border:1px solid var(--line)}
.author h3{margin:2px 0 6px}.author .fg2{font-size:15px}
.arow{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px}
.pn{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px}
.pn a{display:grid;gap:6px;padding:16px 18px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}
.pn a:hover{border-color:var(--sel)}.pn .nx{text-align:end}
.pn span{display:inline-flex;align-items:center;gap:6px;font-size:13px}.pn .nx span{justify-content:flex-end}.pn svg{width:14px;height:14px}
.pn b{font-weight:600;font-size:15px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.sec{padding:clamp(40px,5vw,64px) 0 0}
.posts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.pc{display:flex;flex-direction:column;overflow:visible;position:relative}.pc:hover,.pc:focus-within{z-index:5}.pc .pc-img{border-top-left-radius:inherit;border-top-right-radius:inherit}.pc .b{padding:16px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1}
.pc h3{font-size:17px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pc-img{position:relative;aspect-ratio:16/9;overflow:hidden;border-bottom:1px solid var(--line)}
.pc-img .shot{aspect-ratio:auto;height:100%;object-fit:cover}
.pc-img .tc{position:absolute;inset:0;min-height:0;justify-content:center}.pc-img .tc .k,.pc-img .tc .s{display:none}.pc-img .tc .t{flex:none;-webkit-line-clamp:2;font-size:clamp(18px,1.7vw,22px);padding-top:18px}
.pill-c{position:absolute;left:12px;top:12px;font-size:12.5px;font-weight:600;color:#fff;background:rgb(8 12 24 / .72);border:1px solid rgb(255 255 255 / .18);padding:4px 10px;border-radius:99px}
.mt{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:var(--muted);margin-top:auto}.mt span{display:inline-flex;align-items:center;gap:6px}.mt svg{width:14px;height:14px}
.cm{max-width:760px}.cm h2{display:flex;align-items:center;gap:10px;margin-bottom:18px}.cm h2 svg{width:22px;height:22px;color:var(--write)}
.gis{border:1px dashed var(--line);border-radius:12px;padding:28px;display:grid;gap:14px;justify-items:start;background:var(--surface)}
@media(max-width:1080px){.layout{grid-template-columns:1fr}.toc{order:-1}.toc details{position:static}.toc details:not([open]){padding:0}}
@media(max-width:640px){.posts,.pn{grid-template-columns:1fr}.pn .nx{text-align:start}.pn .nx span{justify-content:flex-start}.cov{aspect-ratio:auto}.cov .tc{gap:10px}.cov .tc .s{display:none}.prose{font-size:16px}.author{grid-template-columns:1fr}}
'''
js='''{const nv=document.querySelector(".toc nav");if(nv){const ind=document.createElement("i");ind.className="ind";nv.appendChild(ind);const mv=()=>{const a=nv.querySelector("a.on");ind.style.opacity=a?1:0;if(a){ind.style.top=a.offsetTop+"px";ind.style.height=a.offsetHeight+"px"}};new MutationObserver(mv).observe(nv,{subtree:true,attributes:true,attributeFilter:["class"]});mv()}}
document.querySelectorAll(".cb").forEach(f=>{const n=+f.dataset.lines,b=f.querySelector(".more-c");if(n>20){f.classList.add("clip");b.onclick=()=>{f.style.setProperty("--h",f.querySelector("pre").scrollHeight+"px");const c=f.classList.toggle("clip");f.classList.toggle("open",!c);b.textContent=c?`Show all ${n} lines`:"Show less";if(c)f.scrollIntoView({block:"nearest"})}}
f.querySelector(".cp").onclick=e=>{navigator.clipboard?.writeText(f.querySelector("code").innerText);e.target.textContent="Copied";setTimeout(()=>e.target.textContent="Copy",1500)}});
const art=document.getElementById("art"),bar=document.getElementById("bar"),links=[...document.querySelectorAll(".toc nav a")],heads=links.map(a=>document.getElementById(a.dataset.id));
const onScroll=()=>{const r=art.getBoundingClientRect(),h=r.height-innerHeight*.6;bar.style.width=Math.min(100,Math.max(0,(-r.top+80)/h*100))+"%";let cur=heads[0];for(const h of heads)if(h.getBoundingClientRect().top<140)cur=h;links.forEach(a=>a.classList.toggle("on",a.dataset.id===cur.id))};
addEventListener("scroll",onScroll,{passive:true});onScroll();
if(matchMedia("(max-width:1080px)").matches)document.getElementById("tocd").removeAttribute("open");
document.getElementById("copy").onclick=async()=>{const s=document.getElementById("copied");try{await navigator.clipboard.writeText(location.href);s.textContent="Link copied"}catch(e){s.textContent="Copy not allowed here"}setTimeout(()=>s.textContent="",2000)};'''
open(P+'post.html','w').write(page("Post · Shanverse prototype","Blog",body,css,js,"A prototype of a developer blog article page: breadcrumb, title, byline, cover, a readable article column with a sticky table of contents and reading progress bar, share icons, author card, previous and next links, related posts and comments. Dark navy theme with a navy-to-gold gradient."))
print("ok")
