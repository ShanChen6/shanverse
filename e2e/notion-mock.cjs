// Stand-in for the Notion API during end-to-end tests: loaded with `node --require` so the app
// renders a small fixed set of posts, projects and games without a token or network.
const now = "2026-12-01T00:00:00.000Z";
const text = (content, extra = {}) => [{ type: "text", plain_text: content, href: null, text: { content, link: null }, annotations: { bold: false, italic: false, strikethrough: false, underline: false, code: false, color: "default" }, ...extra }];
const page = (id, properties) => ({ object: "page", id, url: `https://notion.so/${id}`, created_time: now, last_edited_time: now, icon: null, cover: null, parent: {}, archived: false, in_trash: false, properties });
const block = (id, type, body, hasChildren = false) => ({ object: "block", id, type, has_children: hasChildren, created_time: now, last_edited_time: now, [type]: body });
const heading = (id, level, content) => block(id, `heading_${level}`, { rich_text: text(content), color: "default" });
const paragraph = (id, content) => block(id, "paragraph", { rich_text: text(content), color: "default" });
const list = (results) => ({ object: "list", results, has_more: false, next_cursor: null });

const categories = ["Frontend", "Backend & Database"];
const posts = Array.from({ length: 15 }, (_, i) => page(`post-${i}`, {
  Title: { type: "title", title: text(i === 0 ? "Testing a Next.js app end to end" : `Sample article ${i + 1}`) },
  Slug: { type: "rich_text", rich_text: text(i === 0 ? "e2e-testing" : `sample-${i + 1}`) },
  Description: { type: "rich_text", rich_text: text(`Short summary of sample article ${i + 1}.`) },
  Category: { type: "select", select: { name: categories[i % 2] } },
  Tags: { type: "multi_select", multi_select: [{ name: "Testing" }, { name: i % 2 ? "PostgreSQL" : "React" }] },
  Published: { type: "checkbox", checkbox: true },
  Featured: { type: "checkbox", checkbox: i < 3 },
  "Reading Time": { type: "number", number: 4 + i },
  "Created Date": { type: "date", date: { start: `2026-11-${String(28 - i).padStart(2, "0")}` } },
}));
const postBlocks = (id) => [
  heading(`${id}-h1`, 2, "Setting up"),
  paragraph(`${id}-p1`, "Install the tools and start the dev server."),
  block(`${id}-code`, "code", { rich_text: text("pnpm install\npnpm dev"), caption: [], language: "bash" }),
  heading(`${id}-h2`, 2, "Writing the first test"),
  paragraph(`${id}-p2`, "Open the page and check what the reader sees."),
  heading(`${id}-h3`, 2, "Kết luận"),
  paragraph(`${id}-p3`, "Run the suite in CI on every push."),
];

const projects = ["Sample Dashboard", "Sample Mobile App", "Sample API"].map((name, i) => page(`proj-${i}`, {
  Name: { type: "title", title: text(name) },
  Slug: { type: "rich_text", rich_text: text(`sample-project-${i + 1}`) },
  Description: { type: "rich_text", rich_text: text(`What ${name} does, in one sentence.`) },
  Status: { type: "select", select: { name: i === 1 ? "In Progress" : "Completed" } },
  "Tech Stack": { type: "multi_select", multi_select: [{ name: "Next.js" }, { name: "TypeScript" }] },
  Published: { type: "checkbox", checkbox: true },
  Featured: { type: "checkbox", checkbox: i === 0 },
  Order: { type: "number", number: i },
  Role: { type: "select", select: { name: "Frontend Developer" } },
  Timeline: { type: "rich_text", rich_text: text("01/2026 – 06/2026") },
  "GitHub URL": { type: "url", url: "https://github.com/example/sample" },
}));
const projectBlocks = (id) => [
  heading(`${id}-h1`, 2, "Overview"),
  paragraph(`${id}-p1`, "A short overview of the sample project."),
  heading(`${id}-h2`, 2, "Key features"),
  block(`${id}-l1`, "bulleted_list_item", { rich_text: text("Sign in and sessions"), color: "default" }),
];

const json = (body) => new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  if (!url.startsWith("https://api.notion.com")) return realFetch(input, init);
  const path = new URL(url).pathname;
  let match;
  if ((match = path.match(/^\/v1\/databases\/([^/]+)$/))) return json({ object: "database", id: match[1], data_sources: [{ id: match[1] }] });
  if ((match = path.match(/^\/v1\/data_sources\/([^/]+)\/query$/))) return json(list(match[1] === "posts" ? posts : match[1] === "projects" ? projects : []));
  if ((match = path.match(/^\/v1\/blocks\/([^/]+)\/children$/))) {
    const id = match[1];
    return json(list(id.startsWith("post-") ? postBlocks(id) : id.startsWith("proj-") ? projectBlocks(id) : []));
  }
  return json(list([]));
};
