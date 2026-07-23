"use client";

import { useRef, useState, type MouseEvent } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { skills, skillCategories, type Skill, type SkillCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

type Filter = SkillCategory | "all";

const SIZE_STYLES = {
  lg: "h-20 w-20 rounded-[22px] text-[30px]",
  md: "h-16 w-16 rounded-2xl text-[24px]",
  sm: "h-[52px] w-[52px] rounded-xl text-[19px]",
} as const;

/**
 * Interactive skill constellation: floating technology modules with
 * mouse parallax by depth, category filtering, and XP tooltips on hover.
 * Collapses to a tidy chip grid on mobile.
 */
export default function Skills() {
  const [filter, setFilter] = useState<Filter>("all");
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 42, damping: 16 });
  const smy = useSpring(my, { stiffness: 42, damping: 16 });

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <Section id="skills" wide>
      <SectionHeading
        num="04"
        tag="Loadout"
        title="Interactive Skills"
        center
        description="No progress bars pretending to be science — hover a module to inspect its XP. Filter by discipline."
      />

      {/* Filters */}
      <Reveal className="mb-6 flex flex-wrap justify-center gap-2.5">
        {skillCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={cn(
              "rounded-full border px-5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300",
              filter === cat.id
                ? "border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan shadow-[0_0_20px_-6px_rgba(34,211,238,0.5)]"
                : "border-white/[0.08] text-zinc-500 hover:border-white/20 hover:text-zinc-300"
            )}
          >
            {cat.label}
          </button>
        ))}
      </Reveal>

      {/* Constellation (desktop) */}
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        className="relative mx-auto hidden h-[600px] max-w-5xl md:block"
      >
        <div
          aria-hidden
          className="bg-grid absolute inset-0 rounded-3xl [mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,black_20%,transparent_75%)]"
        />
        {skills.map((skill, i) => (
          <SkillNode
            key={skill.name}
            skill={skill}
            index={i}
            dimmed={filter !== "all" && skill.category !== filter}
            smx={smx}
            smy={smy}
          />
        ))}
        <p className="absolute inset-x-0 bottom-2 text-center font-mono text-[9px] uppercase tracking-[0.35em] text-zinc-700">
          Hover a module to inspect
        </p>
      </div>

      {/* Chip grid (mobile) */}
      <div className="flex flex-wrap justify-center gap-3 md:hidden">
        {skills
          .filter((s) => filter === "all" || s.category === filter)
          .map((skill) => (
            <span
              key={skill.name}
              className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm text-zinc-300"
            >
              <skill.icon style={{ color: skill.color }} className="text-base" />
              {skill.name}
            </span>
          ))}
      </div>
    </Section>
  );
}

function SkillNode({
  skill,
  index,
  dimmed,
  smx,
  smy,
}: {
  skill: Skill;
  index: number;
  dimmed: boolean;
  smx: ReturnType<typeof useSpring>;
  smy: ReturnType<typeof useSpring>;
}) {
  const [hovered, setHovered] = useState(false);
  const x = useTransform(smx, (v: number) => v * skill.depth * 46);
  const y = useTransform(smy, (v: number) => v * skill.depth * 34);
  const Icon = skill.icon;

  return (
    <motion.div
      className="absolute"
      style={{ left: `${skill.x}%`, top: `${skill.y}%`, x, y, zIndex: hovered ? 30 : 1 }}
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 9) * 0.05, ease: "backOut" }}
    >
      <motion.button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        animate={{ opacity: dimmed ? 0.14 : 1, scale: dimmed ? 0.85 : 1 }}
        transition={{ duration: 0.35 }}
        whileHover={{ scale: 1.14 }}
        className={cn(
          "glass animate-float flex items-center justify-center transition-shadow duration-300",
          SIZE_STYLES[skill.size],
          hovered && "shadow-[0_0_36px_-6px_rgba(34,211,238,0.35)] border-white/25"
        )}
        style={{
          animationDelay: `${(index % 7) * 0.7}s`,
          animationDuration: `${6 + (index % 5) * 1.3}s`,
        }}
        aria-label={`${skill.name} — ${skill.tier}`}
      >
        <Icon style={{ color: skill.color }} aria-hidden />
      </motion.button>

      {/* XP tooltip */}
      <AnimatePresence>
        {hovered && !dimmed && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="glass-deep pointer-events-none absolute left-1/2 top-[calc(100%+10px)] z-40 w-44 -translate-x-1/2 rounded-xl p-3.5 shadow-2xl"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold text-white">{skill.name}</span>
              <span
                className="font-mono text-[9px] uppercase tracking-[0.18em]"
                style={{ color: skill.color }}
              >
                {skill.tier}
              </span>
            </div>
            <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-cyan"
                initial={{ width: 0 }}
                animate={{ width: `${skill.xp}%` }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              />
            </div>
            <p className="mt-1.5 text-right font-mono text-[9px] text-zinc-500">
              {skill.xp} / 100 XP
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
