import * as React from "react";

import { SectionHeader } from "@/components/layout/SectionHeader";
import { getTranslator } from "@/i18n/server";
import { techLogo } from "@/lib/tech-logos";
import { focusAreas } from "../data/about.data";
import type { Toolkit } from "../toolkit";

/** The stack from the projects' Tech Stack in Notion, plus hand-written focus areas. */
export async function ToolkitSection({ toolkit }: { toolkit: Toolkit }) {
  const { t } = await getTranslator();
  const groups = [
    ...toolkit.map((group) => ({ key: group.key, label: group.key === "other" ? t("about.toolkitOther") : t(`about.skillGroups.${group.key}`), items: group.items })),
    { key: "focus", label: t("about.skillGroups.focus"), items: focusAreas },
  ];
  return (
    <section aria-labelledby="toolkit-heading" className="space-y-6">
      <SectionHeader titleId="toolkit-heading" eyebrow={t("about.skillsEyebrow")} title={t("about.skillsTitle")} description={t("about.skillsDescription")} tone="work" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.key} className="space-y-4 rounded-card border border-border bg-surface p-5">
            <h3 className="font-semibold">{group.label}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((name) => {
                const logo = group.key === "focus" ? null : techLogo(name);
                return (
                  <li key={name} className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-sm text-foreground-secondary">
                    {logo ? <img src={logo} alt="" width={16} height={16} loading="lazy" className="size-4 object-contain" /> : null}
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
