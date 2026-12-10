import assert from "node:assert/strict";
import test from "node:test";

import type { NotionContentBlock } from "@/types/notion";
import { splitReferences, splitSummary } from "./post-sections";

const annotations = { bold: false, italic: false, strikethrough: false, underline: false, code: false, color: "default" };
const block = (id: string, type: string, parts: Array<[string, string?]> = [], extra: Partial<NotionContentBlock> = {}): NotionContentBlock => ({
	id, type, children: [], richText: parts.map(([plainText, href]) => ({ plainText, href: href ?? null, annotations })), ...extra,
});

test("an opening callout becomes the summary; otherwise nothing is taken", () => {
	const callout = block("c", "callout", [["Tóm tắt"]]);
	assert.equal(splitSummary([callout, block("p", "paragraph")]).summary, callout);
	assert.equal(splitSummary([block("p", "paragraph"), callout]).summary, null);
});

test("a final references section turns into a link list and leaves the body", () => {
	const blocks = [
		block("h", "heading_2", [["Kết luận"]]),
		block("r", "heading_2", [["Tài liệu tham khảo"]]),
		block("a", "bulleted_list_item", [["MDN: "], ["Fetch API", "https://developer.mozilla.org/fetch"]]),
		block("b", "bookmark", [], { url: "https://nextjs.org/docs" }),
		block("c", "bulleted_list_item", [["https://react.dev"]]),
		block("d", "bulleted_list_item", [["bad", "javascript:alert(1)"]]),
	];
	const { body, references } = splitReferences(blocks);
	assert.deepEqual(body.map((item) => item.id), ["h"]);
	assert.deepEqual(references, [
		{ title: "MDN: Fetch API", url: "https://developer.mozilla.org/fetch" },
		{ title: "https://nextjs.org/docs", url: "https://nextjs.org/docs" },
		{ title: "https://react.dev/", url: "https://react.dev/" },
	]);
});

test("a references heading that is not the last section, or has no links, is left alone", () => {
	const early = [block("r", "heading_2", [["References"]]), block("a", "paragraph", [["x", "https://a.dev"]]), block("h", "heading_2", [["Kết luận"]])];
	assert.equal(splitReferences(early).references.length, 0);
	const empty = [block("r", "heading_2", [["Tài liệu nền tảng"]]), block("a", "paragraph", [["Sách Clean Code"]])];
	assert.equal(splitReferences(empty).body.length, 2);
});
