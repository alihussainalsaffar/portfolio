"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Section, SectionHeading } from "@/components/ui/Section";
import { timeline } from "@/lib/data";
import { cn } from "@/lib/utils";

function statusColor(status: string) {
  if (status.includes("ACTIVE")) return "text-emerald-400 border-emerald-400/25 bg-emerald-400/10";
  if (status.includes("S TIER")) return "text-neon-purple border-purple-400/25 bg-purple-400/10";
  return "text-neon-cyan border-cyan-400/25 bg-cyan-400/10";
}

/**
 * Quest-log timeline. GSAP scrubs a gradient line down the spine while
 * entries slide in from alternating sides.
 */
export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tl-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 65%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".tl-entry").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: i % 2 === 0 ? -44 : 44, y: 16 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 84%" },
          }
        );
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="timeline">
      <SectionHeading
        num="02"
        tag="Quest Log"
        title="Experience Timeline"
        description="Main quests, side quests and boss fights — the path so far."
      />

      <div ref={ref} className="relative">
        {/* Spine */}
        <div
          aria-hidden
          className="absolute bottom-4 left-[7px] top-2 w-px bg-white/[0.07] md:left-1/2"
        >
          <div className="tl-line h-full w-full origin-top bg-gradient-to-b from-neon-blue via-neon-purple to-neon-cyan" />
        </div>

        <ol className="space-y-10 md:space-y-16">
          {timeline.map((entry, i) => (
            <li
              key={entry.title}
              className={cn(
                "relative pl-10 md:w-[calc(50%-2.5rem)] md:pl-0",
                i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
              )}
            >
              {/* Node */}
              <span
                aria-hidden
                className={cn(
                  "absolute top-2 flex h-[15px] w-[15px] items-center justify-center",
                  "left-0 md:left-auto",
                  i % 2 === 0 ? "md:-right-[47.5px]" : "md:-left-[47.5px]"
                )}
              >
                <span className="absolute h-full w-full animate-ping rounded-full bg-neon-cyan/25 [animation-duration:3s]" />
                <span className="relative h-2 w-2 rounded-full bg-gradient-to-br from-neon-blue to-neon-cyan shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
              </span>

              <div className="tl-entry glass hud-corners group rounded-2xl p-6 transition-colors duration-300 hover:border-white/[0.15] md:p-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em]",
                      statusColor(entry.status)
                    )}
                  >
                    {entry.status}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-600">
                    {entry.period}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {entry.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-neon-cyan/90">{entry.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {entry.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-surface-2 px-3 py-1 font-mono text-[10px] text-zinc-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
