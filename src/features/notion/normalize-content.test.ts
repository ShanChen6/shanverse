import assert from "node:assert/strict";
import test from "node:test";

import type { NotionContentBlock } from "@/types/notion";
import { normalizeContent, stripLeadingEmoji } from "./normalize-content";

const annotations = { bold: false, italic: false, strikethrough: false, underline: false, code: false, color: "default" };
const rt = (...parts: string[]) => parts.map((plainText) => ({ plainText, href: null, annotations }));
const block = (id: string, type: string, ...text: string[]): NotionContentBlock => ({ id, type, richText: rt(...text), children: [] });
const texts = (blocks: NotionContentBlock[]) => blocks.map((item) => `${item.type}:${item.richText.map((part) => part.plainText).join("")}`);

test("a leading emoji is removed from headings, even when it is its own rich-text part", () => {
	assert.deepEqual(stripLeadingEmoji(rt("🚀 Bắt đầu")).map((item) => item.plainText), ["Bắt đầu"]);
	assert.deepEqual(stripLeadingEmoji(rt("🛠️ ", "Cài đặt")).map((item) => item.plainText), ["Cài đặt"]);
	assert.deepEqual(stripLeadingEmoji(rt("👨‍💻Code")).map((item) => item.plainText), ["Code"]);
	assert.deepEqual(stripLeadingEmoji(rt("1. Bước một")).map((item) => item.plainText), ["1. Bước một"]);
});

test("a body H1 repeating the title is dropped and other H1s become H2", () => {
	const result = normalizeContent([
		block("a", "heading_1", "📘 Học React cơ bản"),
		block("b", "paragraph", "Mở đầu"),
		block("c", "heading_1", "Phần chính"),
		block("d", "heading_3", "✨ Chi tiết"),
	], "Học React  cơ bản");
	assert.deepEqual(texts(result), ["paragraph:Mở đầu", "heading_2:Phần chính", "heading_3:Chi tiết"]);
});

test("top-level dividers are dropped; everything else is kept as is", () => {
	const callout = { ...block("c", "callout", "🔥 Note"), children: [block("x", "divider")] };
	const result = normalizeContent([block("a", "divider"), block("b", "paragraph", "🎉 vui"), callout], "T");
	assert.deepEqual(texts(result), ["paragraph:🎉 vui", "callout:🔥 Note"]);
	assert.equal(result[1].children.length, 1);
});
