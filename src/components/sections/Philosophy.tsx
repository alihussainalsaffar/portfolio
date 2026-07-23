"use client";

import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { philosophy } from "@/lib/data";

/** Four principles, oversized numerals, quiet confidence. */
export default function Philosophy() {
  return (
    <Section id="philosophy">
      <SectionHeading
        num="09"
        tag="Core Directives"
        title="Development Philosophy"
        description="The rules I don't break — in games, software or AI."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {philosophy.map((principle, i) => (
          <Reveal key={principle.num} delay={0.08 * i}>
            <div className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/[0.16] md:p-10">
              <span
                aria-hidden
                className="absolute -right-3 -top-7 select-none font-display text-[7.5rem] font-bold leading-none text-white/[0.035] transition-colors duration-500 group-hover:text-white/[0.07]"
              >
                {principle.num}
              </span>
              <span className="font-mono text-[11px] tracking-[0.3em] text-gradient font-semibold">
                {principle.num}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                {principle.title}
              </h3>
              <p className="mt-4 max-w-md leading-relaxed text-zinc-400">
                {principle.description}
              </p>
              <span
                aria-hidden
                className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan opacity-0 transition-opacity duration-500 group-hover:opacity-60"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
