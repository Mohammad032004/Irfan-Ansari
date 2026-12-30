"use client";

import { useState } from "react";
import { Palette, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeId, useTheme } from "@/context/ThemeProvider";

const THEMES: { id: ThemeId; label: string; color: string }[] = [
  { id: "obsidian", label: "Obsidian Neon", color: "#38bdf8" },
  { id: "crimson", label: "Cyber Crimson", color: "#f43f5e" },
  { id: "emerald", label: "Emerald Terminal", color: "#10b981" },
  { id: "minimal", label: "Minimal Light", color: "#2563eb" },
  { id: "synthwave", label: "Sunset Synthwave", color: "#ff2e93" },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="flex flex-col gap-1.5 rounded-2xl border p-2 shadow-2xl backdrop-blur-md"
            style={{
              backgroundColor: "var(--bg-card)",
              borderColor: "var(--border)",
            }}
          >
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setOpen(false);
                }}
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-opacity hover:opacity-100"
                style={{
                  opacity: theme === t.id ? 1 : 0.7,
                  color: "var(--text)",
                }}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full ring-2 ring-white/20"
                  style={{ backgroundColor: t.color }}
                />
                {t.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle theme menu"
        className="flex h-12 w-12 items-center justify-center rounded-full border shadow-lg transition-transform hover:scale-105"
        style={{
          backgroundColor: "var(--bg-card)",
          borderColor: "var(--border)",
          color: "var(--accent)",
        }}
      >
        {open ? <X size={20} /> : <Palette size={20} />}
      </button>
    </div>
  );
}
