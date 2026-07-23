"use client";

import { skills } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";

/**
 * Daily-drivers marquee: two counter-scrolling rows of the stack.
 * Pauses on hover; edges fade into the void.
 */
export default function TechStack() {
  const rowA = skills.filter((s) => s.category === "languages" || s.category === "engines");
  const rowB = skills.filter((s) => s.category === "tools" || s.category === "ai");

  return (
    <section id="tech" className="relative overflow-hidden py-20">
      <Reveal className="mb-12 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-zinc-500">
          <span className="text-gradient font-semibold">Toolbelt</span>
          <span className="mx-2 text-zinc-700">//</span>
          Daily drivers
        </p>
      </Reveal>

      <div className="space-y-5">
        <MarqueeRow items={rowA} reverse={false} />
        <MarqueeRow items={rowB} reverse />
      </div>
    </section>
  );
}

function MarqueeRow({
  items,
  reverse,
}: {
  items: typeof skills;
  reverse: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="mask-fade-x group overflow-hidden">
      <div
        className={`flex w-max gap-4 group-hover:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {doubled.map((skill, i) => (
          <span
            key={`${skill.name}-${i}`}
            className="glass flex shrink-0 items-center gap-2.5 rounded-full px-6 py-3 text-sm text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
            aria-hidden={i >= items.length}
          >
            <skill.icon style={{ color: skill.color }} className="text-lg" />
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}
