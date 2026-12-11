"use client";

import * as React from "react";
import { LayoutGrid, List } from "lucide-react";

import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

type View = "grid" | "list";
const STORAGE_KEY = "shanverse:posts-view";

/** Grid / list switch for Latest articles. Sets data-view on the target list and remembers the choice. */
export function PostsViewToggle({ targetId }: { targetId: string }) {
  const { t } = useI18n();
  const [view, setView] = React.useState<View>("grid");

  const apply = React.useCallback((next: View) => {
    setView(next);
    document.getElementById(targetId)?.setAttribute("data-view", next);
  }, [targetId]);

  React.useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "list") apply("list");
    } catch {
      // Storage can be blocked; the grid stays.
    }
  }, [apply]);

  const choose = (next: View) => {
    apply(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore: the choice just isn't remembered.
    }
  };

  const options: { value: View; label: string; Icon: typeof List }[] = [
    { value: "grid", label: t("blog.gridView"), Icon: LayoutGrid },
    { value: "list", label: t("blog.listView"), Icon: List },
  ];

  return (
    <div role="group" aria-label={t("blog.layout")} className="flex shrink-0 rounded-control border border-border bg-surface p-0.5">
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={view === value}
          aria-label={label}
          title={label}
          onClick={() => choose(value)}
          className={cn(
            "grid size-9 place-items-center rounded-[5px] text-foreground-secondary transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            view === value && "bg-surface-selected text-foreground",
          )}
        >
          <Icon aria-hidden="true" className="size-4" />
        </button>
      ))}
    </div>
  );
}
