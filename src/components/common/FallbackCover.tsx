import * as React from "react";
import Image from "next/image";
import { AppWindow, CodeXml, Gamepad2 } from "lucide-react";

import { cn } from "@/lib/cn";

export type CoverKind = "write" | "work" | "play";

const KINDS: Record<CoverKind, { background: string; Glyph: typeof CodeXml }> = {
  write: { background: "linear-gradient(135deg,#132348 0%,#1D3A7D 58%,#3A5FBF 100%)", Glyph: CodeXml },
  work: { background: "linear-gradient(135deg,#14244F 0%,#1D3A7D 42%,#8E5A3E 80%,#C9974E 100%)", Glyph: AppWindow },
  play: { background: "linear-gradient(135deg,#1A1F3D 0%,#5A3A52 55%,#B96532 100%)", Glyph: Gamepad2 },
};

type Props = {
  kind: CoverKind;
  title: string;
  /** Short label in the pill at the top left, e.g. the category. */
  label?: string;
  /** Small monospace line under the title, e.g. the date. */
  meta?: string;
  className?: string;
  /** Small slots (e.g. a side card): glyph and pill only, the card itself shows the title. */
  compact?: boolean;
  /** Smaller title (two lines) and no meta, for short covers such as Featured side cards. */
  small?: boolean;
};

/**
 * Designed cover for items without a thumbnail: one gradient per content type, a large faint
 * glyph, the type pill, the title (up to 3 lines) and the Shanverse icon. Never a fake screenshot.
 */
export function FallbackCover({ kind, title, label, meta, className, compact = false, small = false }: Props) {
  const { background, Glyph } = KINDS[kind];
  return (
    <div
      aria-hidden="true"
      data-card-media
      className={cn("relative isolate flex aspect-[16/10] flex-col justify-between gap-3 overflow-hidden p-5", className)}
      style={{ background }}
    >
      <Glyph strokeWidth={1.3} className="absolute -bottom-[14%] -right-[4%] -z-10 h-auto w-[58%] max-w-72 text-white opacity-[0.12]" />
      <Image src="/logo/logo_shanverse.png" alt="" width={22} height={22} className="absolute right-4 top-4 size-[22px] object-contain opacity-90" />
      {label ? (
        <span className="max-w-[calc(100%-2.5rem)] self-start truncate rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-xs font-semibold text-white">
          {label}
        </span>
      ) : <span />}
      {compact ? null : <span className={cn("font-semibold leading-tight tracking-tight text-white [text-shadow:0_1px_12px_rgb(0_0_0/0.25)] [text-wrap:balance]", small ? "line-clamp-2 text-lg" : "line-clamp-3 text-xl sm:text-2xl")}>{title}</span>}
      {meta && !compact && !small ? <span className="font-mono text-xs text-white/75">{meta}</span> : null}
    </div>
  );
}
