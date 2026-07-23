"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SEEN_KEY = "ae:loaded";

function reveal() {
  document.documentElement.dataset.revealed = "1";
  window.dispatchEvent(new Event("portfolio:reveal"));
}

/**
 * Game-style boot screen. Plays once per session, then wipes upward
 * to reveal the page. Returning visitors and reduced-motion users skip it.
 */
export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem(SEEN_KEY);

    if (seen || reduce) {
      setSkipped(true);
      reveal();
      return;
    }

    let value = 0;
    const interval = setInterval(() => {
      value = Math.min(100, value + 5 + Math.random() * 11);
      setProgress(value);
      if (value >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem(SEEN_KEY, "1");
          reveal();
          setDone(true);
        }, 350);
      }
    }, 110);

    return () => clearInterval(interval);
  }, []);

  if (skipped) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          {/* Logo mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="border-gradient relative mb-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-surface-2"
          >
            <span className="font-display text-2xl font-bold text-gradient">AH</span>
            <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
          </motion.div>

          {/* Progress bar */}
          <div className="h-[3px] w-64 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.35em] text-zinc-500">
            Loading assets — {Math.round(progress)}%
          </p>
          <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-zinc-700">
            TIP: EVERY PROJECT IS A BOSS FIGHT
          </p>

          {/* HUD corners */}
          <span className="absolute left-6 top-6 font-mono text-[10px] tracking-[0.3em] text-zinc-700">
            PLAYER ONE
          </span>
          <span className="absolute bottom-6 right-6 font-mono text-[10px] tracking-[0.3em] text-zinc-700">
            BAHRAIN · 2026
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
