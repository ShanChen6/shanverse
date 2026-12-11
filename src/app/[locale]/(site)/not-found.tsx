import * as React from "react";
import type { Metadata } from "next";

import { NotFoundContent } from "@/components/common/NotFoundContent";

export const metadata: Metadata = { title: { absolute: "Page not found | Shanverse" }, robots: { index: false, follow: false } };

// notFound() inside a site page already sits in the (site) layout, so no second header or footer here.
export default function SiteNotFound() {
  return <NotFoundContent />;
}
