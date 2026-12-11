import * as React from "react";

import { NotionBlock } from "./NotionBlock";
import type { NotionContentBlock } from "@/types/notion";
import { NotionLightbox } from "../NotionLightbox";
import { notionMessages, type NotionLocale } from "../notion-messages";

export function NotionRenderer({ blocks, headingIds, articleTitle, locale = "en", galleries = false, lightbox = true }: { blocks: NotionContentBlock[]; headingIds: Map<string, string>; articleTitle: string; locale?: NotionLocale; /** Show two or more images in a row as a grid instead of one tall column. */ galleries?: boolean; /** Set to false when a parent already wraps the content in a NotionLightbox. */ lightbox?: boolean }) {
  const renderBlocks = (entries: NotionContentBlock[]): React.ReactNode[] => {
    const nodes: React.ReactNode[] = [];
    for (let index = 0; index < entries.length;) {
      const block = entries[index];
      if (block.type === "bulleted_list_item" || block.type === "numbered_list_item") {
        const type = block.type;
        const list: React.ReactNode[] = [];
        while (index < entries.length && entries[index].type === type) {
          const item = entries[index];
          list.push(<NotionBlock key={item.id} block={item} headingIds={headingIds} renderChildren={renderBlocks} articleTitle={articleTitle} locale={locale} />);
          index += 1;
        }
        const className = "space-y-2 pl-6 marker:text-primary";
        nodes.push(type === "bulleted_list_item" ? <ul key={`list-${block.id}`} className={`${className} list-disc`}>{list}</ul> : <ol key={`list-${block.id}`} className={`${className} list-decimal`}>{list}</ol>);
        continue;
      }
      if (galleries && block.type === "image" && entries[index + 1]?.type === "image") {
        const images: NotionContentBlock[] = [];
        while (index < entries.length && entries[index].type === "image") {
          images.push(entries[index]);
          index += 1;
        }
        nodes.push(
          <div key={`gallery-${block.id}`} role="group" aria-label={articleTitle} className="grid gap-4 sm:grid-cols-2">
            {images.map((image) => <NotionBlock key={image.id} block={image} headingIds={headingIds} renderChildren={renderBlocks} articleTitle={articleTitle} locale={locale} />)}
          </div>,
        );
        continue;
      }
      nodes.push(<NotionBlock key={block.id} block={block} headingIds={headingIds} renderChildren={renderBlocks} articleTitle={articleTitle} locale={locale} />);
      index += 1;
    }
    return nodes;
  };

  // A thin line above every H2 but the first, drawn here so posts never need --- in Notion.
  const className = "space-y-5 break-words text-base leading-8 text-foreground-secondary [overflow-wrap:anywhere] [&>h2~h2]:!mt-12 [&>h2~h2]:border-t [&>h2~h2]:border-border [&>h2~h2]:pt-10";
  return lightbox
    ? <NotionLightbox labels={notionMessages[locale]} className={className}>{renderBlocks(blocks)}</NotionLightbox>
    : <div className={className}>{renderBlocks(blocks)}</div>;
}
