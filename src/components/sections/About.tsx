"use client";

import { motion } from "framer-motion";
import { Gamepad2, Cpu, Brain, Globe, Smartphone } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { siteConfig } from "@/lib/config";

const SHEET_ROWS = [
  { key: "CLASS", value: "Software Engineer" },
  { key: "SUBCLASS", value: "Game / Web / iOS Dev" },
  { key: "BASE", value: "Manama, Bahrain 🇧🇭" },
  { key: "GUILD", value: "Bahrain Polytechnic × Reboot 01" },
  { key: "LANGUAGES", value: "Arabic (Native) · English" },
  { key: "STATUS", value: "Open to internships", accent: true },
];

const FOCUS = [
  { icon: Cpu, label: "Software Engineering" },
  { icon: Globe, label: "Web Development" },
  { icon: Smartphone, label: "iOS Development" },
  { icon: Gamepad2, label: "Game Development" },
  { icon: Brain, label: "Artificial Intelligence" },
];

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-start gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          <SectionHeading num="01" tag="Character Profile" title="About Me" />
          <Reveal delay={0.1}>
            <div className="space-y-5 leading-relaxed text-zinc-400">
              <p>
                I&apos;m Ali — a programmer from Bahrain who got hooked the
                moment a sprite moved because I told it to. That one frame
                turned into an obsession with how games, software and
                intelligence get built.
              </p>
              <p>
                I run a dual build: a{" "}
                <span className="text-white">B.ICT in Programming</span> at
                Bahrain Polytechnic sharpens the theory, while{" "}
                <span className="text-white">Reboot 01</span> — a project-based
                software gauntlet — sharpens the shipping muscle. Between the
                two, I&apos;ve led three project teams, shipped a Unity
                action-RPG, written a JavaScript framework from scratch and
                delivered an A+ iOS marketplace app.
              </p>
              <p>
                The goal is simple:{" "}
                <span className="text-gradient font-medium">
                  build software teams rely on, games players remember, and AI
                  that makes both smarter.
                </span>
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2} className="mt-9">
            <div className="flex flex-wrap gap-3">
              {FOCUS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="glass flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  <Icon size={15} className="text-neon-cyan" />
                  {label}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Character sheet */}
        <Reveal delay={0.15}>
          <TiltCard max={5} className="group">
            <div className="glass-deep hud-corners rounded-3xl p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-500">
                Character Sheet
              </p>

              <div className="mt-6 flex items-center gap-4">
                <div className="border-gradient relative flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-3">
                  <span className="font-display text-xl font-bold text-gradient">
                    {siteConfig.initials}
                  </span>
                  <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-surface-1 bg-emerald-400" />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {siteConfig.name}
                  </p>
                  <p className="font-mono text-[11px] tracking-wide text-zinc-500">
                    LVL 21 · CLASS OF 2027
                  </p>
                </div>
              </div>

              <dl className="mt-7 space-y-3.5 border-t border-white/[0.06] pt-6">
                {SHEET_ROWS.map((row) => (
                  <div key={row.key} className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                      {row.key}
                    </dt>
                    <dd
                      className={
                        row.accent
                          ? "text-right text-sm font-medium text-emerald-400"
                          : "text-right text-sm text-zinc-300"
                      }
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* XP to graduation */}
              <div className="mt-7 border-t border-white/[0.06] pt-6">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                    XP → Graduation
                  </span>
                  <span className="font-mono text-[11px] text-neon-cyan">75%</span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan"
                    initial={{ width: 0 }}
                    whileInView={{ width: "75%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </Section>
  );
}
