"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";

// Light is the default for everyone. This switch sets data-theme="dark" on
// <html> and remembers the choice; the inline script in the layout applies it
// before first paint.
// Watch <html data-theme> so the icon follows the actual theme.
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const isDark = () => document.documentElement.dataset.theme === "dark";

export default function ThemeToggle({ label, className = "" }: { label: string; className?: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  const toggle = () => {
    const next = !dark;
    if (next) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try {
      if (next) localStorage.setItem("theme", "dark");
      else localStorage.removeItem("theme");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={dark}
      title={label}
      className={`size-11 place-items-center rounded-full text-ink-soft hover:bg-sunken hover:text-ink ${className || "grid"}`}
    >
      {dark ? <SunIcon weight="bold" className="size-5" /> : <MoonIcon weight="bold" className="size-5" />}
    </button>
  );
}
