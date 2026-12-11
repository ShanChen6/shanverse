import * as React from "react";

import { NotFoundContent } from "@/components/common/NotFoundContent";

// notFound() inside a site page already sits in the (site) layout, so no second header or footer here.
export default function SiteNotFound() {
  return <NotFoundContent />;
}
