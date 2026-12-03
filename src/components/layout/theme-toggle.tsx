"use client";

import { THEME_KEY } from "@/lib/theme";

function currentTheme(): "light" | "dark" {
  const forced = document.documentElement.dataset.theme;
  if (forced === "light" || forced === "dark") return forced;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Açık/koyu tema düğmesi. Simge CSS ile seçilir, böylece sunucu ve tarayıcı çıktısı aynı kalır. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Gizli pencere vb.: seçim bu sayfada geçerli, kaydedilemiyor
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Açık ya da koyu temaya geç"
      title="Tema"
      className={`flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-border-strong bg-surface text-base shadow-sticker-sm hover:bg-surface-2 ${className}`}
    >
      <span aria-hidden className="dark:hidden">
        ☾
      </span>
      <span aria-hidden className="hidden dark:inline">
        ☀
      </span>
    </button>
  );
}
