"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { sections } from "@/lib/config";
import { scrollToId } from "@/lib/scroll";

/**
 * Mini-map navigation: a fixed rail of waypoints on the right edge.
 * The active section expands into a glowing bar with its label.
 */
export default function Minimap() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed right-5 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      aria-label="Section minimap"
    >
      {sections.map((s) => {
        const isActive = active === s.id;
        return (
          <button
            key={s.id}
            onClick={() => scrollToId(s.id)}
            className="group flex items-center gap-2.5 py-0.5"
            aria-label={`Go to ${s.label}`}
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className={cn(
                "font-mono text-[9px] uppercase tracking-[0.25em] transition-all duration-300",
                isActive
                  ? "translate-x-0 text-neon-cyan opacity-100"
                  : "translate-x-2 text-zinc-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              )}
            >
              {s.num} {s.label}
            </span>
            <span
              className={cn(
                "rounded-full transition-all duration-300",
                isActive
                  ? "h-1.5 w-6 bg-gradient-to-r from-neon-blue to-neon-cyan shadow-[0_0_10px_rgba(34,211,238,0.6)]"
                  : "h-1.5 w-1.5 bg-zinc-700 group-hover:bg-zinc-500"
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}
