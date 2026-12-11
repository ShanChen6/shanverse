import type { NotionContentBlock, NotionRichText } from "@/types/notion";

/*
 * Older Notion posts were written before the content convention existed. Rather than
 * bulk-editing Notion, the site tidies them at render time:
 * - headings lose a leading emoji or icon,
 * - a body H1 that repeats the page title is dropped (the page already shows it),
 *   and any other body H1 becomes an H2 so it joins the table of contents,
 * - top-level dividers are dropped, because the site draws its own line above each H2.
 */

const HEADINGS = new Set(["heading_1", "heading_2", "heading_3"]);
const LEADING_EMOJI = /^(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|\u{FE0F}|\u{200D}|\u{20E3}|\s)+/u;

const comparable = (value: string) =>
	value.normalize("NFC").replace(LEADING_EMOJI, "").replace(/\s+/g, " ").trim().toLowerCase();

const plainText = (items: NotionRichText[]) => items.map((item) => item.plainText).join("");

export function stripLeadingEmoji(items: NotionRichText[]): NotionRichText[] {
	const result = [...items];
	while (result.length) {
		const [first] = result;
		const stripped = first.plainText.replace(LEADING_EMOJI, "");
		if (stripped === first.plainText) break;
		if (stripped) {
			result[0] = { ...first, plainText: stripped };
			break;
		}
		result.shift();
	}
	return result;
}

export function normalizeContent(blocks: NotionContentBlock[], title: string): NotionContentBlock[] {
	const pageTitle = comparable(title);
	const output: NotionContentBlock[] = [];
	for (const block of blocks) {
		if (block.type === "divider") continue;
		if (!HEADINGS.has(block.type)) {
			output.push(block);
			continue;
		}
		const richText = stripLeadingEmoji(block.richText);
		if (block.type === "heading_1" && pageTitle && comparable(plainText(richText)) === pageTitle) continue;
		output.push({ ...block, type: block.type === "heading_1" ? "heading_2" : block.type, richText });
	}
	return output;
}
