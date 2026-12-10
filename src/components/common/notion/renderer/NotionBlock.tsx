import * as React from "react";
import { Check, ChevronRight } from "lucide-react";

import { MermaidDiagram, NotionCallout, NotionImage } from "@/components/common/notion";
import { notionMessages, type NotionLocale } from "../notion-messages";
import { HighlightedCodeBlock } from "./HighlightedCodeBlock";
import { NotionRichText } from "./NotionRichText";
import type { NotionContentBlock } from "@/types/notion";

type Props = {
  block: NotionContentBlock;
  headingIds: Map<string, string>;
  renderChildren: (blocks: NotionContentBlock[]) => React.ReactNode;
  articleTitle: string;
  locale: NotionLocale;
};

function safeWebUrl(value?: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? value : null;
  } catch {
    return null;
  }
}

function NotionTable({ block }: { block: NotionContentBlock }) {
  const rows = block.children.filter((row) => row.type === "table_row");
  if (!rows.length) return null;
  const [head, ...rest] = block.hasColumnHeader ? rows : [undefined, ...rows];
  const cell = (row: NotionContentBlock, index: number, header: boolean) => {
    const content = <NotionRichText items={row.cells?.[index] ?? []} />;
    const className = "border-b border-border px-4 py-2.5 text-left align-top";
    return header
      ? <th key={index} scope={head === row ? "col" : "row"} className={`${className} whitespace-nowrap font-semibold text-foreground`}>{content}</th>
      : <td key={index} className={className}>{content}</td>;
  };
  const width = Math.max(...rows.map((row) => row.cells?.length ?? 0));
  const columns = Array.from({ length: width }, (_, index) => index);
  return (
    <div className="overflow-x-auto rounded-card border border-border bg-surface" tabIndex={0}>
      <table className="w-full border-collapse text-sm leading-6 [&_tbody_tr:last-child>*]:border-b-0">
        {head ? <thead className="bg-surface-elevated">{<tr>{columns.map((index) => cell(head, index, true))}</tr>}</thead> : null}
        <tbody>
          {rest.map((row) => row ? <tr key={row.id}>{columns.map((index) => cell(row, index, Boolean(block.hasRowHeader) && index === 0))}</tr> : null)}
        </tbody>
      </table>
    </div>
  );
}

export function NotionBlock({ block, headingIds, renderChildren, articleTitle, locale }: Props) {
  const text = <NotionRichText items={block.richText} />;
  const children = block.children.length ? (
    <div className="mt-3 pl-4 sm:pl-6">{renderChildren(block.children)}</div>
  ) : null;

  switch (block.type) {
    case "paragraph":
      return <div><p className="min-h-6">{text}</p>{children}</div>;
    case "heading_1":
      return <h2 className="scroll-mt-28 pt-5 text-3xl font-bold tracking-tight">{text}</h2>;
    case "heading_2":
      return <h2 id={headingIds.get(block.id)} className="scroll-mt-28 pt-5 text-2xl font-semibold tracking-tight">{text}</h2>;
    case "heading_3":
      return <h3 id={headingIds.get(block.id)} className="scroll-mt-28 pt-3 text-xl font-semibold tracking-tight">{text}</h3>;
    case "bulleted_list_item":
    case "numbered_list_item":
      return <li className="pl-1">{text}{children}</li>;
    case "to_do":
      return <div className="flex items-start gap-3"><span role="img" aria-label={`${notionMessages[locale].taskStatus}: ${block.checked ? "✓" : "○"}`} className={block.checked ? "bg-gradient-active mt-1.5 flex size-4 shrink-0 items-center justify-center rounded text-white" : "mt-1.5 size-4 shrink-0 rounded border border-border"}>{block.checked ? <Check aria-hidden="true" className="size-3" strokeWidth={3} /> : null}</span><div className={block.checked ? "text-muted line-through" : undefined}>{text}{children}</div></div>;
    case "quote":
      return <blockquote className="relative overflow-hidden rounded-r-card bg-surface py-3 pl-6 pr-5 italic text-foreground-secondary"><span aria-hidden="true" className="bg-gradient-deep absolute inset-y-0 left-0 w-1" />{text}{children}</blockquote>;
    case "callout":
      return <NotionCallout color={block.color} labels={notionMessages[locale]}><NotionRichText items={block.richText} />{children}</NotionCallout>;
    case "code": {
      const code = block.code ?? block.richText.map((item) => item.plainText).join("");
      const caption = block.caption?.map((item) => item.plainText).join("") || undefined;
      return block.language?.trim().toLowerCase() === "mermaid"
        ? <MermaidDiagram code={code} caption={caption} locale={locale} />
        : <HighlightedCodeBlock code={code} language={block.language} fileName={caption} locale={locale} />;
    }
    case "image": {
      const caption = block.caption ?? [];
      const alt = caption.map((item) => item.plainText).join("").trim() || `${articleTitle} illustration`;
      return <NotionImage url={block.url ?? ""} caption={caption} alt={alt} errorLabel={notionMessages[locale].imageError} enlargeLabel={notionMessages[locale].enlargeImage} />;
    }
    case "divider":
      return <hr className="my-8 border-border" />;
    case "bookmark": {
      const url = safeWebUrl(block.url);
      return url ? <a href={url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-card border border-border bg-surface p-4 font-medium text-primary hover:border-primary/40"><span className="break-all">{block.caption?.length ? <NotionRichText items={block.caption} /> : url}</span> ↗</a> : null;
    }
    case "table":
      return <NotionTable block={block} />;
    case "table_row":
      return null;
    case "toggle":
      return <details className="group/toggle rounded-card border border-border bg-surface px-4 py-3"><summary className="flex cursor-pointer list-none items-center gap-2 font-medium [&::-webkit-details-marker]:hidden"><ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted transition-transform duration-200 group-open/toggle:rotate-90" />{text}</summary>{children}</details>;
    default:
      return children;
  }
}
