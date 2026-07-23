"use client";

import { ArrowUp } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { siteConfig, navItems } from "@/lib/config";
import { scrollToId } from "@/lib/scroll";
import Magnetic from "@/components/ui/Magnetic";

const stack = ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "GSAP", "Lenis"];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] px-6 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          {/* Identity */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="border-gradient flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2 font-display text-sm font-bold text-gradient">
                AH
              </span>
              <span className="font-display font-semibold tracking-[0.15em] text-white">
                ALI ALSAFFAR
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-500">
              Software engineer building web, iOS and game projects — from
              Manama, Bahrain.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="glass flex h-10 w-10 items-center justify-center rounded-xl text-zinc-400 transition-all hover:text-white hover:border-white/25"
              >
                <SiGithub size={16} />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="glass flex h-10 w-10 items-center justify-center rounded-xl text-zinc-400 transition-all hover:text-white hover:border-white/25"
              >
                <FaLinkedinIn size={16} />
              </a>
            </div>
          </div>

          {/* Waypoints */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
              Waypoints
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToId(item.id)}
                    className="text-sm text-zinc-500 transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Built with */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">
              Built with
            </p>
            <div className="mt-4 flex max-w-[240px] flex-wrap gap-2">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/[0.08] bg-surface-2 px-3 py-1 font-mono text-[10px] text-zinc-500"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Back to top */}
          <Magnetic strength={0.4}>
            <button
              onClick={() => scrollToId("hero")}
              aria-label="Back to top"
              className="border-gradient flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 text-zinc-300 transition-colors hover:text-white"
            >
              <ArrowUp size={18} />
            </button>
          </Magnetic>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.05] pt-8 md:flex-row">
          <p className="font-mono text-[10px] tracking-[0.25em] text-zinc-600">
            © 2026 ALI HUSSAIN ALSAFFAR — ALL RIGHTS RESERVED
          </p>
          <p
            className="font-mono text-[10px] tracking-[0.3em] text-zinc-700 transition-colors hover:text-neon-cyan"
            title="Try it on your keyboard"
          >
            ↑ ↑ ↓ ↓ ← → ← → B A
          </p>
        </div>
      </div>
    </footer>
  );
}
