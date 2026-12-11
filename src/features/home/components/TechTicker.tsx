import * as React from "react";

import { techLogo } from "@/lib/tech-logos";

import { HOME_TECH_STACK } from "../home.data";

function TickerItems({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate ? "true" : undefined}
      className={duplicate ? "tech-ticker-group tech-ticker-copy" : "tech-ticker-group"}
    >
      {/* Each half lists the stack twice, so one half is always wider than the screen and the loop never shows a gap. */}
      {[...HOME_TECH_STACK, ...HOME_TECH_STACK].map((technology, index) => {
        const logo = techLogo(technology);
        const repeat = index >= HOME_TECH_STACK.length;
        return (
        <li
          key={`${technology}-${index}`}
          aria-hidden={repeat ? "true" : undefined}
          className={`${repeat ? "tech-ticker-repeat " : ""}flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-foreground-secondary`}
        >
          {logo ? (
            <img src={logo} alt="" width={20} height={20} loading="lazy" className="size-5 object-contain" />
          ) : (
            <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
          )}
          {technology}
        </li>
        );
      })}
    </ul>
  );
}

export function TechTicker({ label }: { label: string }) {
  return (
    <section
      aria-label={label}
      className="border-y border-border bg-surface/60 py-4"
    >
      <div className="tech-ticker-mask overflow-hidden">
        <div className="tech-ticker-track flex w-max">
          <TickerItems />
          <TickerItems duplicate />
        </div>
      </div>
    </section>
  );
}
