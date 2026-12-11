export const OG_KINDS = ["post", "project", "game"] as const;
export type OgKind = (typeof OG_KINDS)[number];

/** Path of the generated share card (src/app/api/og/route.tsx); make it absolute with buildAbsoluteUrl. */
export function ogImagePath({ kind, title, label, meta }: { kind: OgKind; title: string; label?: string | null; meta?: string | null }) {
  const params = new URLSearchParams({ kind, title });
  if (label) params.set("label", label);
  if (meta) params.set("meta", meta);
  return `/api/og?${params.toString()}`;
}
