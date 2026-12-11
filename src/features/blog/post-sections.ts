import type { NotionContentBlock, NotionRichText } from "@/types/notion";

/*
 * Post body conventions, applied at render time (see normalize-content.ts for the rest):
 * - an opening callout is the post's summary and is shown in the summary box above the body;
 * - a final "Tài liệu tham khảo" / "Tài liệu nền tảng" / "References" section is shown as a
 *   compact link list and left out of the table of contents.
 */

export type Reference = { title: string; url: string };

const REFERENCES_HEADING = /^(tài liệu (tham khảo|nền tảng)|nguồn tham khảo|references?|further reading)\s*:?$/iu;

const text = (items: NotionRichText[]) => items.map((item) => item.plainText).join("").trim();

function webUrl(value: string | null | undefined): string | null {
	if (!value) return null;
	try {
		const url = new URL(value);
		return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
	} catch {
		return null;
	}
}

export function splitSummary(blocks: NotionContentBlock[]): { summary: NotionContentBlock | null; body: NotionContentBlock[] } {
	const [first, ...rest] = blocks;
	return first?.type === "callout" ? { summary: first, body: rest } : { summary: null, body: blocks };
}

function linksIn(block: NotionContentBlock): Reference[] {
	const own: Reference[] = [];
	if (block.type === "bookmark" || block.type === "link_preview" || block.type === "embed") {
		const url = webUrl(block.url);
		if (url) own.push({ title: (block.caption && text(block.caption)) || url, url });
	}
	const linked = block.richText.filter((item) => webUrl(item.href));
	if (linked.length) {
		const whole = text(block.richText);
		for (const item of linked) {
			// One link in a list item: the whole line is its title ("MDN: Fetch API").
			own.push({ title: (linked.length === 1 ? whole : item.plainText.trim()) || (item.href as string), url: webUrl(item.href) as string });
		}
	} else {
		const url = webUrl(text(block.richText));
		if (url) own.push({ title: url, url });
	}
	return [...own, ...block.children.flatMap(linksIn)];
}

export function splitReferences(blocks: NotionContentBlock[]): { body: NotionContentBlock[]; references: Reference[] } {
	let index = -1;
	for (let i = blocks.length - 1; i >= 0; i -= 1) {
		if (blocks[i].type === "heading_2" || blocks[i].type === "heading_3") {
			if (REFERENCES_HEADING.test(text(blocks[i].richText))) index = i;
			break;
		}
	}
	if (index < 0) return { body: blocks, references: [] };
	const references = blocks.slice(index + 1).flatMap(linksIn);
	const unique = [...new Map(references.map((item) => [item.url, item])).values()];
	return unique.length ? { body: blocks.slice(0, index), references: unique } : { body: blocks, references: [] };
}
