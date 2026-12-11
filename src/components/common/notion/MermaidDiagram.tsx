"use client";

import * as React from "react";
import { AlertTriangle } from "lucide-react";
import { useTheme } from "next-themes";
import { CodeBlock } from "@/components/common/markdown/code-block";
import { CopyCodeButton } from "@/components/common/markdown/copy-code-button";
import { notionMessages, type NotionLocale } from "./notion-messages";

/** Site colours for diagrams: Deep Ink surfaces in dark mode, neutral paper in light mode. */
function mermaidTheme(dark: boolean) {
  return {
    theme: "base" as const,
    themeVariables: dark
      ? { background: "#0B1020", primaryColor: "#172034", primaryBorderColor: "#3A4C72", primaryTextColor: "#F1EEE6", secondaryColor: "#1F2A42", tertiaryColor: "#111829", lineColor: "#98A3B8", textColor: "#C9D0DD", clusterBkg: "#111829", clusterBorder: "#2C3A56", edgeLabelBackground: "#111829", fontFamily: "inherit", fontSize: "14px" }
      : { background: "#FFFFFF", primaryColor: "#F4F1EA", primaryBorderColor: "#C9C0AE", primaryTextColor: "#1A1F2E", secondaryColor: "#ECE6DA", tertiaryColor: "#FAF8F3", lineColor: "#6B7385", textColor: "#3A4152", fontFamily: "inherit", fontSize: "14px" },
  };
}

export function MermaidDiagram({ code, caption, locale = "en" }: { code: string; caption?: string; locale?: NotionLocale }) {
  const { resolvedTheme } = useTheme();
  const reactId = React.useId();
  const diagramId = React.useMemo(() => `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`, [reactId]);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [view, setView] = React.useState<"diagram" | "source">("diagram");
  const [loading, setLoading] = React.useState(true);
  const [failed, setFailed] = React.useState(false);
  const labels = notionMessages[locale];
  // Mermaid is about 1.4 MB of JS, so it is only fetched once the diagram is close to the viewport.
  const [near, setNear] = React.useState(false);
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container || near) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) setNear(true);
    }, { rootMargin: "600px 0px" });
    observer.observe(container);
    return () => observer.disconnect();
  }, [near]);

  React.useEffect(() => {
    let active = true;
    const container = containerRef.current;
    if (!container || !near) return;
    setLoading(true); setFailed(false); container.removeAttribute("data-processed"); container.textContent = code;
    void import("mermaid").then(async ({ default: mermaid }) => {
      // Re-initialised on every theme change: updateSiteConfig alone did not switch the colours.
      mermaid.initialize({ startOnLoad: false, securityLevel: "strict", htmlLabels: false, suppressErrorRendering: true, ...mermaidTheme(resolvedTheme === "dark") });
      const valid = await mermaid.parse(code, { suppressErrors: true });
      if (!valid) throw new Error("Invalid Mermaid syntax");
      await mermaid.run({ nodes: [container], suppressErrors: false });
      if (active) setLoading(false);
    }).catch(() => { if (active) { setFailed(true); setLoading(false); } });
    return () => { active = false; };
  }, [code, resolvedTheme, near]);

  if (failed) return <div className="space-y-3"><div role="alert" className="flex items-center gap-2 rounded-control border border-warning bg-warning/10 px-4 py-3 text-sm text-foreground"><AlertTriangle aria-hidden="true" className="size-4 text-warning" />{labels.diagramError}</div><CodeBlock code={code} language="mermaid" fileName={caption} copyLabel={labels.copyCode} copiedLabel={labels.copied} /></div>;

  return <figure className="min-w-0 overflow-hidden rounded-card border border-border bg-surface-elevated"><figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2.5"><span className="text-xs font-semibold text-foreground">{caption || "Mermaid"}</span><div className="flex items-center gap-2"><div className="flex rounded-control border border-border p-0.5"><button type="button" onClick={() => setView("diagram")} aria-pressed={view === "diagram"} className="rounded-control px-2.5 py-1 text-xs aria-pressed:bg-surface-selected aria-pressed:text-foreground">{labels.diagram}</button><button type="button" onClick={() => setView("source")} aria-pressed={view === "source"} className="rounded-control px-2.5 py-1 text-xs aria-pressed:bg-surface-selected aria-pressed:text-foreground">{labels.source}</button></div><CopyCodeButton code={code} copyLabel={labels.copyCode} copiedLabel={labels.copied} /></div></figcaption>{view === "source" ? <pre className="max-w-full overflow-x-auto bg-background p-4 font-mono text-sm leading-6 text-foreground"><code>{code}</code></pre> : null}<div hidden={view === "source"} className="relative max-w-full overflow-x-auto bg-background p-4">{loading ? <div role="status" className="absolute inset-0 flex min-h-40 items-center justify-center bg-inherit text-sm text-muted">{labels.loadingDiagram}</div> : null}<div id={diagramId} ref={containerRef} className="mermaid flex min-h-40 min-w-fit justify-center [&_svg]:h-auto [&_svg]:max-w-none" aria-label={caption || labels.mermaidDiagram} /></div></figure>;
}
