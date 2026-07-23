"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Gamepad2, ScrollText, Crown, Sparkles } from "lucide-react";

interface Toast {
  id: string;
  title: string;
  description: string;
  xp: number;
  icon: "gamepad" | "scroll" | "crown" | "sparkles";
}

const TOASTS: Record<string, Toast> = {
  "new-game": {
    id: "new-game",
    title: "New Game",
    description: "Welcome, Player One. Scroll to begin.",
    xp: 10,
    icon: "gamepad",
  },
  "quest-log": {
    id: "quest-log",
    title: "Quest Log Opened",
    description: "You discovered the project archive.",
    xp: 50,
    icon: "scroll",
  },
  completionist: {
    id: "completionist",
    title: "Completionist",
    description: "You explored the entire world map.",
    xp: 100,
    icon: "crown",
  },
  "god-mode": {
    id: "god-mode",
    title: "God Mode",
    description: "Konami code accepted. You clearly belong here.",
    xp: 9999,
    icon: "sparkles",
  },
};

const ICONS = {
  gamepad: Gamepad2,
  scroll: ScrollText,
  crown: Crown,
  sparkles: Sparkles,
};

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

/**
 * Session-scoped achievement system: subtle game-style toasts fire on
 * meaningful milestones (first visit, reaching projects, finishing the
 * page, and the Konami code easter egg). Each fires once per session.
 */
export default function AchievementToasts() {
  const [queue, setQueue] = useState<Toast[]>([]);

  const fire = useCallback((id: string, delay = 0) => {
    const key = `ach:${id}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    setTimeout(() => {
      setQueue((q) => [...q, TOASTS[id]]);
      setTimeout(() => {
        setQueue((q) => q.filter((t) => t.id !== id));
      }, 4600);
    }, delay);
  }, []);

  /* Welcome toast after the loader lifts */
  useEffect(() => {
    const onReveal = () => fire("new-game", 1400);
    if (document.documentElement.dataset.revealed === "1") onReveal();
    else window.addEventListener("portfolio:reveal", onReveal, { once: true });
    return () => window.removeEventListener("portfolio:reveal", onReveal);
  }, [fire]);

  /* Scroll milestones */
  useEffect(() => {
    const targets: [string, string][] = [
      ["projects", "quest-log"],
      ["contact", "completionist"],
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const match = targets.find(([id]) => id === entry.target.id);
          if (match) fire(match[1]);
        }
      },
      { threshold: 0.2 }
    );
    // Sections mount lazily; retry attachment briefly.
    const attach = () => {
      for (const [id] of targets) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    };
    attach();
    const retry = setInterval(attach, 2000);
    setTimeout(() => clearInterval(retry), 10000);
    return () => {
      observer.disconnect();
      clearInterval(retry);
    };
  }, [fire]);

  /* Konami code */
  useEffect(() => {
    let cursor = 0;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      cursor = key === KONAMI[cursor] ? cursor + 1 : key === KONAMI[0] ? 1 : 0;
      if (cursor === KONAMI.length) {
        cursor = 0;
        sessionStorage.removeItem("ach:god-mode");
        fire("god-mode");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fire]);

  return (
    <div
      className="pointer-events-none fixed bottom-6 right-6 z-[85] flex flex-col gap-3"
      aria-live="polite"
    >
      <AnimatePresence>
        {queue.map((toast) => {
          const Icon = ICONS[toast.icon];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 120, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 120, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="glass-deep flex w-[320px] items-center gap-3.5 rounded-2xl p-4 shadow-2xl"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-cyan text-white shadow-[0_0_20px_-4px_rgba(160,107,255,0.6)]">
                <Icon size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[9px] uppercase tracking-[0.28em] text-neon-cyan">
                  Achievement unlocked
                </span>
                <span className="block truncate font-display text-sm font-semibold text-white">
                  {toast.title}
                </span>
                <span className="block truncate text-xs text-zinc-400">
                  {toast.description}
                </span>
              </span>
              <span className="shrink-0 font-mono text-[10px] font-semibold text-neon-purple">
                +{toast.xp} XP
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
