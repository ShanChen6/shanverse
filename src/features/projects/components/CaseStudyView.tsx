import * as React from "react";

import { cn } from "@/lib/cn";
import {
  ChartLine,
  ChevronRight,
  Database,
  Download,
  FlaskConical,
  Gamepad2,
  KeyRound,
  Languages,
  LayoutDashboard,
  type LucideIcon,
  Radio,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  CircleDot,
  Cpu,
  Flame,
  Landmark,
  Repeat2,
  Zap,
  Terminal,
  Users,
  Wallet,
} from "lucide-react";

import { NotionRenderer } from "@/components/common/notion/renderer";
import { NotionRichText } from "@/components/common/notion/renderer/NotionRichText";
import { richTextValue } from "@/components/common/notion/table-of-contents";
import { NotionLightbox } from "@/components/common/notion/NotionLightbox";
import { notionMessages, type NotionLocale } from "@/components/common/notion/notion-messages";
import type { NotionContentBlock } from "@/types/notion";
import { normalizeHeading, splitFeatureGroups, splitFeatureList, type CaseStudy, type ProjectFeature } from "../case-study";

// Picks a feature icon from words in its title (Vietnamese or English, accents removed).
const FEATURE_ICONS: [RegExp, LucideIcon][] = [
  [/nguyen to|element/, Flame],
  [/\bluot\b|turn-based|turn based/, Repeat2],
  [/ky nang|skill/, Zap],
  [/lich su|su quan|history|warlord/, Landmark],
  [/dang nhap|xac thuc|auth|login|phien|session/, KeyRound],
  [/bao mat|security|phan quyen|permission|role/, ShieldCheck],
  [/bieu do|chart|thong ke|analytics|dashboard/, ChartLine],
  [/realtime|thoi gian thuc|socket|chat|tin nhan/, Radio],
  [/thanh toan|payment|vi |wallet|web3|crypto/, Wallet],
  [/da ngon ngu|i18n|ngon ngu|translation|locale/, Languages],
  [/trien khai|deploy|docker|ci|release/, Rocket],
  [/cai dat|install|pwa|native|apk/, Download],
  [/mobile|di dong|app|ung dung da nen tang/, Smartphone],
  [/du lieu|database|data|cache|luu tru|storage/, Database],
  [/\bai\b|tri tue|\bbot\b|mcts|engine/, Cpu],
  [/game|tro choi|choi/, Gamepad2],
  [/tim kiem|search/, Search],
  [/test|kiem thu|kiem tra/, FlaskConical],
  [/nguoi dung|user|hoc vien|giang vien|team|cong tac/, Users],
  [/giao dien|ui|layout|trang|component/, LayoutDashboard],
];

function featureIcon(title: string | null): LucideIcon {
  if (!title) return CircleDot;
  const name = ` ${normalizeHeading(title)} `;
  return FEATURE_ICONS.find(([pattern]) => pattern.test(name))?.[1] ?? CircleDot;
}

/**
 * A project page in the fixed case-study frame: Overview, Features (as a
 * 2-column grid of cards), Architecture (the Notion table), Results, and the
 * local setup steps in a closed toggle at the end. Unknown sections show as written.
 */
export function CaseStudyView({ study, headingIds, title, locale }: { study: CaseStudy; headingIds: Map<string, string>; title: string; locale: NotionLocale }) {
  const render = (blocks: NotionContentBlock[]) =>
    blocks.length ? <NotionRenderer blocks={blocks} headingIds={headingIds} articleTitle={title} locale={locale} galleries lightbox={false} /> : null;
  return (
    <NotionLightbox labels={notionMessages[locale]} className="space-y-10">
      {render(study.intro)}
      {study.sections.map((section, sectionIndex) => {
        // A hairline between sections, as in posts (none above the first heading).
        const divider = sectionIndex > 0 ? "border-t border-border pt-10" : undefined;
        if (section.kind !== "features") return <section key={section.heading.id} className={divider}>{render([section.heading, ...section.blocks])}</section>;
        const grouped = splitFeatureGroups(section.blocks);
        if (grouped) {
          return (
            <section key={section.heading.id} className={cn("space-y-5", divider)}>
              {render([section.heading, ...grouped.before])}
              {grouped.groups.map((group) => {
                const Icon = featureIcon(richTextValue(group.heading));
                return (
                  <div key={group.heading.id} className="rounded-card border border-border bg-surface px-5 py-4">
                    <div className="flex items-center gap-3 [&_h3]:pt-0 [&_h3]:text-lg">
                      <span aria-hidden="true" className="grid size-[34px] shrink-0 place-items-center rounded-control bg-surface-elevated text-work">
                        <Icon className="size-[18px]" />
                      </span>
                      {render([group.heading])}
                    </div>
                    <div className="mt-3 text-[0.9375rem]">{render(group.blocks)}</div>
                  </div>
                );
              })}
            </section>
          );
        }
        const { before, features, after } = splitFeatureList(section.blocks);
        return (
          <section key={section.heading.id} className={cn("space-y-5", divider)}>
            {render([section.heading, ...before])}
            {features.length ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {features.map((feature) => <FeatureCard key={feature.id} feature={feature} render={render} />)}
              </ul>
            ) : null}
            {render(after)}
          </section>
        );
      })}
      {study.setup ? (
        <details className="group/setup rounded-card border border-border bg-surface">
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-4 py-3 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
            <Terminal aria-hidden="true" className="size-4 text-work" />
            <span>{richTextValue(study.setup.heading)}</span>
            <ChevronRight aria-hidden="true" className="ml-auto size-4 text-muted transition-transform duration-200 group-open/setup:rotate-90" />
          </summary>
          <div className="border-t border-border px-4 pb-4 pt-2">{render(study.setup.blocks)}</div>
        </details>
      ) : null}
    </NotionLightbox>
  );
}

function FeatureCard({ feature, render }: { feature: ProjectFeature; render: (blocks: NotionContentBlock[]) => React.ReactNode }) {
  const Icon = featureIcon(feature.title);
  return (
    <li className="flex items-start gap-3 rounded-card border border-border bg-surface px-4 py-3.5">
      <span aria-hidden="true" className="grid size-[34px] shrink-0 place-items-center rounded-control bg-surface-elevated text-work">
        <Icon className="size-[18px]" />
      </span>
      <div className="min-w-0">
        {feature.title ? <strong className="block font-semibold leading-snug text-foreground">{feature.title}</strong> : null}
        {feature.description.length ? (
          <p className="mt-1 text-[0.90625rem] leading-6 text-foreground-secondary"><NotionRichText items={feature.description} /></p>
        ) : null}
        {feature.children.length ? <div className="text-sm">{render(feature.children)}</div> : null}
      </div>
    </li>
  );
}
