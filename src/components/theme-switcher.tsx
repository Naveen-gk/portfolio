"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Leaf, Moon, Palette, Sparkles, Sun, Zap, type LucideIcon } from "lucide-react";
import { DEFAULT_THEME, THEME_STORAGE_KEY, themes, type ThemeId } from "@/lib/themes";
import { cn } from "@/lib/utils";

const icons: Record<ThemeId, LucideIcon> = {
  dark: Moon,
  light: Sun,
  cyber: Zap,
  vapor: Sparkles,
  matcha: Leaf,
};

// The <html data-theme> attribute is the single source of truth (the head script sets it
// before React loads), so we subscribe to it instead of copying it into React state.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = () => (document.documentElement.dataset.theme ?? DEFAULT_THEME) as ThemeId;
const getServerTheme = () => null; // unknown on the server → neutral icon until hydrated

function applyTheme(id: ThemeId) {
  document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, id);
  } catch {
    // private mode / storage disabled: theme still applies for this visit
  }
}

export function ThemeSwitcher() {
  const current = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const Icon = current ? icons[current] : Palette;

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme"
        aria-haspopup="true"
        aria-expanded={open}
        className={cn(
          "grid size-9 place-items-center rounded-full text-ink/80 transition hover:bg-ink/[0.08] hover:text-ink",
          open && "bg-ink/[0.08] text-ink",
        )}
      >
        <Icon className="size-[18px]" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-line bg-surface p-1.5 shadow-2xl shadow-black/20">
          <p className="px-2.5 pb-1.5 pt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">Theme</p>
          <ul>
            {themes.map((t) => {
              const ThemeIcon = icons[t.id];
              const active = current === t.id;
              return (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => {
                      applyTheme(t.id);
                      setOpen(false);
                    }}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition hover:bg-ink/[0.06]",
                      active && "bg-ink/[0.06]",
                    )}
                  >
                    <span
                      aria-hidden
                      className="relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-lg border border-line"
                      style={{ background: t.swatch[0] }}
                    >
                      <span
                        className="absolute inset-x-0 bottom-0 h-2"
                        style={{ background: `linear-gradient(90deg, ${t.swatch[1]}, ${t.swatch[2]})` }}
                      />
                      <ThemeIcon className="relative size-3.5" style={{ color: t.swatch[1] }} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-ink">{t.label}</span>
                      <span className="block text-xs text-muted">{t.hint}</span>
                    </span>
                    {active && <Check className="size-4 text-accent" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
