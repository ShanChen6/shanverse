import * as React from "react";

import { cn } from "@/lib/cn";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-control bg-surface-selected motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}
