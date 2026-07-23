"use client";

import { useRef, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Download, Gamepad2, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { siteConfig } from "@/lib/config";
import { scrollToId } from "@/lib/scroll";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useRevealGate } from "@/hooks/useRevealGate";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/ui/Magnetic";

const ROLES = ["Software Engineer", "Game Developer", "iOS Developer", "Full-Stack Developer", "Team Leader"] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** Floating HUD chips orbiting the headline. */
const CHIPS = [
  { text: "<Unity />", className: "left-[7%] top-[24%]", depth: 30, delay: "0s" },
  { text: "Swift · Go", className: "right-[9%] top-[20%]", depth: -42, delay: "1.2s" },
  { text: "{ C# }", className: "left-[11%] bottom-[26%]", depth: -26, delay: "2.1s" },
  { text: "ai.enabled = true", className: "right-[7%] bottom-[30%]", depth: 38, delay: "0.7s" },
];

export default function Hero() {
  const revealed = useRevealGate();
  const reduce = useReducedMotion();
  const typed = useTypewriter(ROLES);
  const ref = useRef<HTMLElement>(null);

  /* Mouse parallax (-0.5 … 0.5 across the section) */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 50, damping: 18 });
  const smy = useSpring(my, { stiffness: 50, damping: 18 });

  const orb1x = useTransform(smx, (v) => v * -50);
  const orb1y = useTransform(smy, (v) => v * -34);
  const orb2x = useTransform(smx, (v) => v * 60);
  const orb2y = useTransform(smy, (v) => v * 44);
  const orb3x = useTransform(smx, (v) => v * -28);
  const orb3y = useTransform(smy, (v) => v * 30);

  function onMouseMove(e: MouseEvent<HTMLElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      id="hero"
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* HUD grid */}
      <div
        aria-hidden
        className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,black_25%,transparent_78%)]"
      />

      {/* Ambient orbs */}
      <motion.div
        aria-hidden
        style={{ x: orb1x, y: orb1y }}
        className="animate-float-slow absolute left-[12%] top-[18%] h-[460px] w-[460px] rounded-full bg-neon-blue/20 blur-[130px]"
      />
      <motion.div
        aria-hidden
        style={{ x: orb2x, y: orb2y }}
        className="animate-float absolute right-[8%] top-[28%] h-[520px] w-[520px] rounded-full bg-neon-purple/[0.17] blur-[150px]"
      />
      <motion.div
        aria-hidden
        style={{ x: orb3x, y: orb3y }}
        className="animate-float-slow absolute bottom-[8%] left-1/2 h-[380px] w-[600px] -translate-x-1/2 rounded-full bg-neon-cyan/[0.13] blur-[130px]"
      />

      {/* Film grain */}
      <div aria-hidden className="noise pointer-events-none absolute inset-0" />

      {/* Floating code chips */}
      {CHIPS.map((chip) => (
        <HeroChip key={chip.text} chip={chip} smx={smx} smy={smy} />
      ))}

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate={revealed ? "show" : "hidden"}
        className="relative z-10 mx-auto max-w-5xl px-6 py-32 text-center"
      >
        <motion.div variants={item}>
          <span className="glass inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-400">
            <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Player One — Bahrain · Online
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-9 font-display font-bold leading-[0.95] tracking-tight"
        >
          <span className="block text-[clamp(2.8rem,8.5vw,6.5rem)] text-white">
            ALI HUSSAIN
          </span>
          <span className="text-gradient-animated block text-[clamp(2.8rem,8.5vw,6.5rem)]">
            ALSAFFAR
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 flex h-9 items-center justify-center font-mono text-lg text-zinc-300 md:text-2xl"
          aria-label={ROLES.join(", ")}
        >
          <span className="mr-3 text-zinc-600">&gt;_</span>
          <span>{typed}</span>
          <span className="animate-caret ml-1 text-neon-cyan">▌</span>
        </motion.p>

        <motion.p
          variants={item}
          className="mx-auto mt-7 max-w-xl leading-relaxed text-zinc-400"
        >
          I ship full-stack web, iOS and game projects — a Unity action-RPG,
          an A+ iOS marketplace, real-time multiplayer and an ML threat
          classifier — and I lead the teams that build them. Currently leveling
          up at Bahrain Polytechnic &amp; Reboot 01. Class of 2027.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-11 flex flex-wrap items-center justify-center gap-4"
        >
          <Button onClick={() => scrollToId("projects")}>
            <Gamepad2 size={17} />
            View Projects
          </Button>
          <Button variant="outline" href={siteConfig.links.cv} download="Ali_Alsaffar_CV.pdf">
            <Download size={16} />
            Download CV
          </Button>
          <div className="flex gap-3">
            <Magnetic strength={0.4}>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-zinc-300 transition-all hover:border-white/25 hover:text-white"
              >
                <SiGithub size={17} />
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-zinc-300 transition-all hover:border-white/25 hover:text-white"
              >
                <FaLinkedinIn size={17} />
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <button
                onClick={() => scrollToId("contact")}
                aria-label="Contact me"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-zinc-300 transition-all hover:border-white/25 hover:text-white"
              >
                <Mail size={17} />
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3"
        aria-hidden
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-zinc-600">
          Scroll to continue
        </span>
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute left-0 top-0 h-4 w-px bg-gradient-to-b from-transparent via-neon-cyan to-transparent"
            animate={reduce ? {} : { y: [-16, 48] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}

/** One floating chip with its own parallax depth. */
function HeroChip({
  chip,
  smx,
  smy,
}: {
  chip: (typeof CHIPS)[number];
  smx: ReturnType<typeof useSpring>;
  smy: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(smx, (v: number) => v * chip.depth);
  const y = useTransform(smy, (v: number) => v * chip.depth * 0.6);

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className={`absolute hidden lg:block ${chip.className}`}
    >
      <span
        className="glass animate-float inline-block rounded-xl px-4 py-2.5 font-mono text-xs text-zinc-400"
        style={{ animationDelay: chip.delay }}
      >
        {chip.text}
      </span>
    </motion.div>
  );
}
