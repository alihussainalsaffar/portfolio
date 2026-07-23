"use client";

import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { stats } from "@/lib/data";

/** Player-stats band: animated counters in glass tiles. */
export default function Stats() {
  return (
    <Section id="stats" className="py-20 md:py-24">
      <Reveal className="mb-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-zinc-500">
          <span className="text-gradient font-semibold">10</span>
          <span className="mx-2 text-zinc-700">//</span>
          Player stats
        </p>
      </Reveal>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={0.07 * i}>
            <div className="glass hud-corners group h-full rounded-2xl p-7 text-center transition-colors hover:border-white/[0.15] md:p-9">
              <p className="font-display text-4xl font-bold text-gradient md:text-5xl">
                <Counter
                  to={stat.value}
                  decimals={stat.decimals ?? 0}
                  suffix={stat.suffix ?? ""}
                />
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-400">
                {stat.label}
              </p>
              <p className="mt-1.5 text-xs text-zinc-600">{stat.sub}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
