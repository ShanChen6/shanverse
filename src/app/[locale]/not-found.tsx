import * as React from "react";
import type { Metadata } from "next";

import { NotFoundContent } from "@/components/common/NotFoundContent";
import { LandingLayout } from "@/components/layout/LandingLayout";

export const metadata: Metadata = { title: { absolute: "Page not found | Shanverse" }, robots: { index: false, follow: false } };

// Unmatched URLs only get the root layout, so this one brings its own header and footer.
export default function NotFound() {
  return (
    <LandingLayout>
      <NotFoundContent />
    </LandingLayout>
  );
}
