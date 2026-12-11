"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { locale } = useI18n();
  const isMounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const [switched, setSwitched] = React.useState(false);

  const toggleTheme = React.useCallback(() => {
    if (!isMounted) return;
    setSwitched(true);

    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  }, [isMounted, resolvedTheme, setTheme]);

  const isDarkMode = isMounted && resolvedTheme === "dark";
  const toggleLabel = locale === "vi"
    ? isMounted ? `Chuyển sang giao diện ${isDarkMode ? "sáng" : "tối"}` : "Đổi giao diện màu"
    : isMounted ? `Switch to ${isDarkMode ? "light" : "dark"} mode` : "Toggle color theme";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={toggleLabel}
      disabled={!isMounted}
      className="relative"
    >
      {/* key remounts the icon so it turns in after each switch (not on first paint). */}
      {isDarkMode ? (
        <Sun key="sun" className={`size-5 ${switched ? "theme-icon-turn" : ""}`} aria-hidden="true" />
      ) : (
        <Moon key="moon" className={`size-5 ${switched ? "theme-icon-turn" : ""}`} aria-hidden="true" />
      )}
    </Button>
  );
}
