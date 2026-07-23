"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Lock } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { achievements, type Achievement } from "@/lib/data";
import { cn } from "@/lib/utils";

const RARITY_CARD: Record<Achievement["rarity"], { border: string; icon: string; label: string; text: string }> = {
  legendary: {
    border: "border-purple-400/30 shadow-[0_0_40px_-12px_rgba(160,107,255,0.35)]",
    icon: "from-purple-500/30 to-fuchsia-500/20 text-purple-300",
    label: "LEGENDARY",
    text: "text-purple-300",
  },
  epic: {
    border: "border-blue-400/30 shadow-[0_0_40px_-12px_rgba(77,159,255,0.3)]",
    icon: "from-blue-500/30 to-indigo-500/20 text-blue-300",
    label: "EPIC",
    text: "text-blue-300",
  },
  rare: {
    border: "border-cyan-400/25 shadow-[0_0_40px_-14px_rgba(34,211,238,0.3)]",
    icon: "from-cyan-500/25 to-teal-500/20 text-cyan-300",
    label: "RARE",
    text: "text-cyan-300",
  },
  common: {
    border: "border-white/15",
    icon: "from-zinc-500/25 to-zinc-600/20 text-zinc-300",
    label: "COMMON",
    text: "text-zinc-400",
  },
};

/** Trophy card that flips from locked → unlocked as it scrolls into view. */
function AchievementCard({ achievement, index }: { achievement: Achievement; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  const unlocked = inView;
  const style = RARITY_CARD[achievement.rarity];

  return (
    <div ref={ref} className="h-full" style={{ transitionDelay: `${index * 60}ms` }}>
      <motion.div
        animate={
          unlocked
            ? { opacity: 1, scale: 1, filter: "grayscale(0)" }
            : { opacity: 0.45, scale: 0.96, filter: "grayscale(1)" }
        }
        transition={{ duration: 0.55, delay: unlocked ? index * 0.07 : 0, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "glass relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-colors duration-500",
          unlocked ? style.border : "border-dashed border-white/10"
        )}
      >
        {/* Shine sweep on unlock */}
        {unlocked && (
          <motion.div
            aria-hidden
            initial={{ x: "-130%" }}
            animate={{ x: "130%" }}
            transition={{ duration: 0.9, delay: index * 0.07 + 0.25, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
          />
        )}

        <div className="flex items-start justify-between">
          <motion.span
            animate={unlocked ? { rotate: 0, scale: 1 } : { rotate: -8, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 14, delay: index * 0.07 + 0.15 }}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br",
              style.icon
            )}
          >
            {unlocked ? <Trophy size={20} /> : <Lock size={18} />}
          </motion.span>
          <span className={cn("font-mono text-[9px] tracking-[0.28em]", unlocked ? style.text : "text-zinc-600")}>
            {unlocked ? style.label : "LOCKED"}
          </span>
        </div>

        <h3 className="mt-5 font-display text-lg font-semibold text-white">
          {achievement.title}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-zinc-400">
          {achievement.description}
        </p>
        <p className="mt-4 font-mono text-[11px] font-semibold text-neon-purple">
          +{achievement.xp} XP
        </p>
      </motion.div>
    </div>
  );
}

export default function Achievements() {
  const totalXp = achievements.reduce((sum, a) => sum + a.xp, 0);

  return (
    <Section id="achievements" wide>
      <SectionHeading
        num="07"
        tag="Trophy Room"
        title="Achievements"
        center
        description={`${achievements.length} unlocked · ${totalXp.toLocaleString()} XP banked — scroll to reveal the collection.`}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((achievement, i) => (
          <AchievementCard key={achievement.id} achievement={achievement} index={i} />
        ))}
      </div>
    </Section>
  );
}
