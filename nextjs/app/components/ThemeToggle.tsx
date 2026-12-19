"use client";

import { useEffect, useState } from "react";

const THEMES = ["sky", "note"] as const;
type Theme = (typeof THEMES)[number];

// 選択中の見た目は <html data-theme> を見る CSS が付けるので、読み込み直後もちらつかない
export function ThemeToggle({ labels }: { labels: { group: string } & Record<Theme, string> }) {
  const [theme, setTheme] = useState<string>();
  useEffect(() => setTheme(document.documentElement.dataset.theme), []);

  function pick(t: Theme) {
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem("theme", t);
    } catch {}
    setTheme(t);
  }

  return (
    <div role="group" aria-label={labels.group} className="seg">
      {THEMES.map((t) => (
        <button key={t} type="button" data-value={t} aria-pressed={theme === t} onClick={() => pick(t)}>
          {labels[t]}
        </button>
      ))}
    </div>
  );
}
