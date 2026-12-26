"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";
import { playCue } from "app/lib/sound";
import { IconToggle, IconTogglePlaceholder } from "./IconToggle";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <IconTogglePlaceholder />;

  const isDark = resolvedTheme !== "light";

  return (
    <IconToggle
      label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      on={isDark}
      onIcon={FiSun}
      offIcon={FiMoon}
      onClick={() => {
        setTheme(isDark ? "light" : "dark");
        playCue("toggle", isDark ? "forward" : "back");
      }}
    />
  );
}
