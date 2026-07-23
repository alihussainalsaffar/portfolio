"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Section, SectionHeading } from "@/components/ui/Section";
import { journey } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Game Development Journey — a level-progression path. A gradient spine
 * draws itself as you scroll; each level pops in beside an oversized
 * outlined number. The final level is locked and waiting.
 */
export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".jr-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 60%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
      gsap.utils.toArray<HTMLElement>(".jr-step").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 44 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 84%" },
          }
        );
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="journey">
      <SectionHeading
        num="08"
        tag="Campaign Map"
        title="Game Development Journey"
        description="From the first moving sprite to shipped worlds — the campaign so far, level by level."
      />

      <div ref={ref} className="relative mx-auto max-w-3xl">
        {/* Spine */}
        <div
          aria-hidden
          className="absolute bottom-8 left-[29px] top-4 w-px bg-white/[0.07]"
        >
          <div className="jr-line h-full w-full origin-top bg-gradient-to-b from-neon-blue via-neon-purple to-neon-cyan" />
        </div>

        <ol className="space-y-14">
          {journey.map((step) => (
            <li key={step.level} className="jr-step relative flex gap-7 sm:gap-10">
              {/* Level node */}
              <div className="relative z-10 shrink-0">
                <div
                  className={cn(
                    "flex h-[60px] w-[60px] items-center justify-center rounded-2xl border font-display text-lg font-bold",
                    step.unlocked
                      ? "border-gradient bg-surface-2 text-gradient shadow-[0_0_24px_-6px_rgba(160,107,255,0.4)]"
                      : "border-dashed border-white/15 bg-surface-1 text-zinc-600"
                  )}
                >
                  {step.level}
                </div>
              </div>

              <div className={cn("pb-2 pt-1", !step.unlocked && "opacity-80")}>
                <p
                  className={cn(
                    "font-mono text-[10px] uppercase tracking-[0.3em]",
                    step.unlocked ? "text-neon-cyan" : "text-zinc-600"
                  )}
                >
                  {step.unlocked ? `Level ${step.level} — cleared` : "Level locked"}
                </p>
                <h3
                  className={cn(
                    "mt-2 font-display text-2xl font-semibold",
                    step.unlocked ? "text-white" : "text-zinc-500"
                  )}
                >
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl leading-relaxed text-zinc-400">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
