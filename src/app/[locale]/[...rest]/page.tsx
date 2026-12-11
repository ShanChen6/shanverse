import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: { absolute: "Page not found | Shanverse" }, robots: { index: false, follow: false } };

// Any URL no page matches lands here, so it gets the site's own 404 inside the root layout.
export default function CatchAll() {
  notFound();
}
