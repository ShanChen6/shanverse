import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { OG_KINDS, type OgKind } from "@/config/og";

// Share card (1200x630) for posts, projects and games: Deep Ink background, the type's accent,
// the title in Geist and the Shanverse mark. Query: kind, title, label (category), meta (one line).
const ACCENTS: Record<OgKind, { color: string; name: string }> = {
  post: { color: "#8FB0F5", name: "Article" },
  project: { color: "#D9AF62", name: "Project" },
  game: { color: "#F0A46B", name: "Game" },
};

const assets = Promise.all([
  readFile(join(process.cwd(), "src/assets/fonts/Geist-Bold.ttf")),
  readFile(join(process.cwd(), "src/assets/fonts/Geist-Medium.ttf")),
  readFile(join(process.cwd(), "src/assets/og-logo.png")),
]);

const clip = (value: string | null, max: number) => {
  const text = (value ?? "").replace(/\s+/gu, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
};

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const kindParam = params.get("kind");
  const kind: OgKind = OG_KINDS.includes(kindParam as OgKind) ? (kindParam as OgKind) : "post";
  const title = clip(params.get("title"), 110) || "Shanverse";
  const label = clip(params.get("label"), 40);
  const meta = clip(params.get("meta"), 90);
  const accent = ACCENTS[kind];
  const [bold, medium, logo] = await assets;
  const titleSize = title.length > 70 ? 56 : title.length > 40 ? 64 : 76;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "radial-gradient(circle at 85% 15%, #1F2A42 0%, #0B1020 55%)", color: "#F1EEE6", fontFamily: "Geist" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, display: "flex", background: "linear-gradient(90deg, #1D3A7D 0%, #2D4C9F 38%, #9C5A43 72%, #D9AF62 100%)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", padding: "8px 20px", borderRadius: 999, border: `2px solid ${accent.color}`, color: accent.color, fontSize: 26, fontWeight: 700 }}>{accent.name}</div>
          {label ? <div style={{ display: "flex", fontSize: 26, color: "#C9D0DD", fontWeight: 500 }}>{label}</div> : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", fontSize: titleSize, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
          {meta ? <div style={{ display: "flex", fontSize: 28, color: "#98A3B8", fontWeight: 500 }}>{meta}</div> : null}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={52} height={56} alt="" />
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
            Shan<span style={{ color: "#E3BE76" }}>verse</span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Geist", data: bold, weight: 700, style: "normal" },
        { name: "Geist", data: medium, weight: 500, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    },
  );
}
