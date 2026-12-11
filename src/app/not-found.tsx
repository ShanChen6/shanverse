import * as React from "react";

import { NotFoundContent } from "@/components/common/NotFoundContent";
import { LandingLayout } from "@/components/layout/LandingLayout";

// Unmatched URLs only get the root layout, so this one brings its own header and footer.
export default function NotFound() {
  return (
    <LandingLayout>
      <NotFoundContent />
    </LandingLayout>
  );
}
