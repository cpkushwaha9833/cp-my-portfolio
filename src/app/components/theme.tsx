"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Palette } from "lucide-react";

export type Theme = {
  id: string;
  name: string;
  bg: string;
  bg2: string;
  c1: string;
  c2: string;
  c3: string;
};

export const themes: Theme[] = [
  { id: "aurora", name: "Aurora", bg: "#07080f", bg2: "#0b0d1a", c1: "#22d3ee", c2: "#8b5cf6", c3: "#f472b6" },
  { id: "sunset", name: "Sunset", bg: "#0d0709", bg2: "#160d11", c1: "#fbbf24", c2: "#f97316", c3: "#f43f5e" },
  { id: "matrix", name: "Matrix", bg: "#040b07", bg2: "#08130d", c1: "#4ade80", c2: "#22c55e", c3: "#a3e635" },
  { id: "ocean", name: "Ocean", bg: "#050b16", bg2: "#0a1424", c1: "#38bdf8", c2: "#6366f1", c3: "#2dd4bf" },
  { id: "candy", name: "Candy", bg: "#0e0713", bg2: "#170c1e", c1: "#f0abfc", c2: "#c084fc", c3: "#fb7185" },
];

const STORAGE_KEY = "cp-theme";

const hexToRgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

const cssVars = (t: Theme) =>
  `--bg:${t.bg};--bg-rgb:${hexToRgb(t.bg)};--bg2:${t.bg2};--bg2-rgb:${hexToRgb(t.bg2)};` +
  `--c1:${t.c1};--c1-rgb:${hexToRgb(t.c1)};--c2:${t.c2};--c2-rgb:${hexToRgb(t.c2)};` +
  `--c3:${t.c3};--c3-rgb:${hexToRgb(t.c3)};`;

export function applyTheme(t: Theme) {
  const root = document.documentElement.style;
  const pairs: [string, string][] = [
    ["--bg", t.bg], ["--bg-rgb", hexToRgb(t.bg)],
    ["--bg2", t.bg2], ["--bg2-rgb", hexToRgb(t.bg2)],
    ["--c1", t.c1], ["--c1-rgb", hexToRgb(t.c1)],
    ["--c2", t.c2], ["--c2-rgb", hexToRgb(t.c2)],
    ["--c3", t.c3], ["--c3-rgb", hexToRgb(t.c3)],
  ];
  pairs.forEach(([k, v]) => root.setProperty(k, v));
  window.dispatchEvent(new CustomEvent("themechange"));
}

/** Default (Aurora) variables so the first paint is already themed. */
export function ThemeStyles() {
  return (
    <style>{`:root{${cssVars(themes[0])}}html{background-color:var(--bg);scroll-behavior:smooth}`}</style>
  );
}

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(themes[0].id);
  const wrapRef = useRef<HTMLDivElement>(null);

  const select = (id: string) => {
    const t = themes.find((x) => x.id === id) ?? themes[0];
    setCurrent(t.id);
    applyTheme(t);
    try {
      localStorage.setItem(STORAGE_KEY, t.id);
    } catch {
      /* storage unavailable */
    }
  };

  // Restore saved theme
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && saved !== themes[0].id) select(saved);
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // "cycle-theme" event (fired by the mascot menu)
  useEffect(() => {
    const cycle = () => {
      const i = themes.findIndex((t) => t.id === current);
      select(themes[(i + 1) % themes.length].id);
    };
    window.addEventListener("cycle-theme", cycle);
    return () => window.removeEventListener("cycle-theme", cycle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <div ref={wrapRef} className="relative" data-no-mascot>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full left-0 mb-3 w-56 rounded-2xl border border-white/10 bg-[rgb(var(--bg2-rgb)/0.92)] p-2 shadow-2xl backdrop-blur-2xl"
          >
            <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
              Choose a theme
            </p>
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => select(t.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                  current === t.id ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"
                }`}
              >
                <span className="flex -space-x-1.5">
                  {[t.c1, t.c2, t.c3].map((c) => (
                    <span
                      key={c}
                      className="h-5 w-5 rounded-full ring-2 ring-[#0b0d1a]"
                      style={{ background: c }}
                    />
                  ))}
                </span>
                <span className="flex-1">{t.name}</span>
                {current === t.id && <Check className="h-4 w-4" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen(!open)}
        aria-label="Change theme"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[rgb(var(--bg2-rgb)/0.8)] text-white shadow-[0_0_24px_rgb(var(--c2-rgb)/0.4)] backdrop-blur-xl"
      >
        <Palette className="h-5 w-5" />
      </motion.button>
    </div>
  );
}
