import * as React from "react";
import {
  Bot,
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
  Sparkles,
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
import { normalizeHeading, splitFeatureList, type CaseStudy, type ProjectFeature } from "../case-study";

// Picks a feature icon from words in its title (Vietnamese or English, accents removed).
const FEATURE_ICONS: [RegExp, LucideIcon][] = [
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
  [/ai|tri tue|bot|mcts|engine/, Bot],
  [/game|tro choi|choi/, Gamepad2],
  [/tim kiem|search/, Search],
  [/test|kiem thu|kiem tra/, FlaskConical],
  [/nguoi dung|user|hoc vien|giang vien|team|cong tac/, Users],
  [/giao dien|ui|layout|trang|component/, LayoutDashboard],
];

function featureIcon(title: string | null): LucideIcon {
  if (!title) return Sparkles;
  const name = ` ${normalizeHeading(title)} `;
  return FEATURE_ICONS.find(([pattern]) => pattern.test(name))?.[1] ?? Sparkles;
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
      {study.sections.map((section) => {
        if (section.kind !== "features") return <React.Fragment key={section.heading.id}>{render([section.heading, ...section.blocks])}</React.Fragment>;
        const { before, features, after } = splitFeatureList(section.blocks);
        return (
          <section key={section.heading.id} className="space-y-5">
            {render([section.heading, ...before])}
            {features.length ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {features.map((feature, index) => <FeatureCard key={feature.id} feature={feature} index={index} render={render} />)}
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

function FeatureCard({ feature, index, render }: { feature: ProjectFeature; index: number; render: (blocks: NotionContentBlock[]) => React.ReactNode }) {
  const Icon = featureIcon(feature.title);
  return (
    <li className="flex gap-4 rounded-card border border-border bg-surface p-4">
      <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-control border border-work/30 bg-work/10 text-work">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 space-y-1">
        <p className="flex items-baseline gap-2">
          <span aria-hidden="true" className="font-mono text-xs tabular-nums text-muted">{String(index + 1).padStart(2, "0")}</span>
          {feature.title ? <strong className="font-semibold text-foreground">{feature.title}</strong> : null}
        </p>
        {feature.description.length ? (
          <p className="text-sm leading-6 text-foreground-secondary"><NotionRichText items={feature.description} /></p>
        ) : null}
        {feature.children.length ? <div className="text-sm">{render(feature.children)}</div> : null}
      </div>
    </li>
  );
}
