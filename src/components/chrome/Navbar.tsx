"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems, siteConfig } from "@/lib/config";
import { scrollToId, lockScroll } from "@/lib/scroll";
import Button from "@/components/ui/Button";

/**
 * Fixed HUD navbar: glass on scroll, quest-style links, a live level
 * badge and an XP bar that fills as the visitor progresses down the page.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [level, setLevel] = useState(1);
  const [open, setOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const xp = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setLevel(Math.min(10, 1 + Math.floor(v * 9.5)))
  );

  function go(id: string) {
    setOpen(false);
    lockScroll(false);
    scrollToId(id);
  }

  function toggleMenu() {
    const next = !open;
    setOpen(next);
    lockScroll(next);
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.06] bg-void/75 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          {/* Logo */}
          <button
            onClick={() => go("hero")}
            className="group flex items-center gap-3"
            aria-label="Back to top"
          >
            <span className="border-gradient flex h-9 w-9 items-center justify-center rounded-xl bg-surface-2 font-display text-sm font-bold text-gradient">
              AH
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-[0.18em] text-zinc-300 transition-colors group-hover:text-white sm:block">
              ALSAFFAR
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map((item, i) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="group rounded-full px-4 py-2 font-mono text-[12px] tracking-wide text-zinc-400 transition-colors hover:text-white"
              >
                <span className="mr-1.5 text-[10px] text-zinc-600 transition-colors group-hover:text-neon-cyan">
                  0{i + 1}
                </span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Level badge */}
            <div
              className="hidden items-center gap-2 rounded-full border border-white/10 bg-surface-2/60 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-zinc-400 md:flex"
              title="Scroll to level up"
            >
              <span className="text-neon-cyan">LVL {level}</span>
              <span className="h-1 w-12 overflow-hidden rounded-full bg-white/10">
                <motion.span
                  className="block h-full origin-left rounded-full bg-gradient-to-r from-neon-blue to-neon-cyan"
                  style={{ scaleX: xp }}
                />
              </span>
            </div>

            <div className="hidden lg:block">
              <Button size="sm" onClick={() => go("contact")}>
                Hire Me
              </Button>
            </div>

            {/* Mobile burger */}
            <button
              onClick={toggleMenu}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-300 transition-colors hover:text-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* XP progress bar */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan"
          style={{ scaleX: xp }}
          aria-hidden
        />
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[65] flex flex-col justify-center bg-void/95 px-8 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className="flex items-baseline gap-4 py-3 text-left"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.4 }}
                >
                  <span className="font-mono text-xs text-neon-cyan">0{i + 1}</span>
                  <span className="font-display text-3xl font-bold text-white">
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <motion.p
              className="mt-10 font-mono text-[10px] tracking-[0.3em] text-zinc-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {siteConfig.email.toUpperCase()}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
