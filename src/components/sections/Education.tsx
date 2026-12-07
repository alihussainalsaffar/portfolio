"use client";

import { motion } from "framer-motion";
import { GraduationCap, Terminal, Award } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading
        num="03"
        tag="Skill Trees"
        title="Education"
        description="Two programs running in parallel — theory and practice, leveled simultaneously."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {/* Bahrain Polytechnic */}
        <Reveal>
          <div className="glass hud-corners group flex h-full flex-col rounded-3xl p-8 transition-colors hover:border-white/[0.15]">
            <div className="flex items-start justify-between gap-6">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neon-blue/10 text-neon-blue">
                  <GraduationCap size={22} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                  Bahrain Polytechnic
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Bachelor of ICT — Programming
                </p>
              </div>

              {/* GPA ring */}
              <div className="relative h-24 w-24 shrink-0">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                  <defs>
                    <linearGradient id="gpa-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#4d9fff" />
                      <stop offset="50%" stopColor="#a06bff" />
                      <stop offset="100%" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="50" cy="50" r="42"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx="50" cy="50" r="42"
                    fill="none"
                    stroke="url(#gpa-grad)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 3.63 / 4 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-lg font-bold text-white">
                    <Counter to={3.63} decimals={2} />
                  </span>
                  <span className="font-mono text-[8px] tracking-[0.2em] text-zinc-500">
                    GPA / 4.00
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-auto space-y-3 pt-7">
              <div className="flex justify-between border-t border-white/[0.06] pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Expected Graduation
                </span>
                <span className="text-sm text-zinc-300">June 2027</span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Focus
                </span>
                <span className="text-sm text-zinc-300">Software Engineering</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Reboot 01 */}
        <Reveal delay={0.12}>
          <div className="glass hud-corners group flex h-full flex-col rounded-3xl p-8 transition-colors hover:border-white/[0.15]">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neon-purple/10 text-neon-purple">
              <Terminal size={22} />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold text-white">
              Reboot 01
            </h3>
            <p className="mt-1 text-sm text-zinc-400">Software Development Program</p>

            <p className="mt-5 text-sm leading-relaxed text-zinc-400">
              No lectures, no multiple choice — just real projects, peer code
              review and deadlines. The training ground where Bomberman DOM and
              its custom framework were forged.
            </p>

            <div className="mt-auto space-y-3 pt-7">
              <div className="flex justify-between border-t border-white/[0.06] pt-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Expected Graduation
                </span>
                <span className="text-sm text-zinc-300">April 2027</span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Method
                </span>
                <span className="text-sm text-zinc-300">Project-based · Peer-driven</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Prior education — high school */}
      <Reveal delay={0.2} className="mt-6">
        <div className="glass hud-corners flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-neon-cyan/10 text-neon-cyan">
              <Award size={22} />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                High School — Scientific Track
              </h3>
              <p className="mt-1 text-sm text-zinc-400">Graduated 2023</p>
            </div>
          </div>
          <div className="flex items-center gap-3 self-start rounded-full border border-white/10 bg-surface-2 px-4 py-2 sm:self-auto">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
              Final GPA
            </span>
            <span className="font-display text-lg font-bold text-gradient">97.4%</span>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
