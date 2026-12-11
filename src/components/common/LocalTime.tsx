"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

/** Hà Nội time, ticking every 30 seconds. Empty on the server so it never mismatches. */
export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = React.useState<string | null>(null);
  React.useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return <b className={cn("font-mono font-semibold tabular-nums text-foreground", className)}>{time ?? "--:--"}</b>;
}
