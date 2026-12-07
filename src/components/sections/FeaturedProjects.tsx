"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Gamepad2,
  Bomb,
  Smartphone,
  Users,
  Stethoscope,
  BrainCircuit,
  MessagesSquare,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import ProjectModal from "./ProjectModal";
import { projects, rarityStyles, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const PROJECT_ICONS: Record<string, typeof Gamepad2> = {
  flux: Smartphone,
  "deserted-echoes": Gamepad2,
  "social-network": Users,
  "clinic-management-system": Stethoscope,
  "bomberman-dom": Bomb,
  "network-threat-classification": BrainCircuit,
  "real-time-forum": MessagesSquare,
  "flutter-apps": Smartphone,
  "phishguard-arena": BrainCircuit,
};

/** Stylized cover art: gradient field + grid + oversized sigil. */
export function ProjectArt({
  project,
  className,
  iconSize = 88,
}: {
  project: Project;
  className?: string;
  iconSize?: number;
}) {
  const Icon = PROJECT_ICONS[project.id] ?? Gamepad2;
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br",
        project.gradient,
        className
      )}
    >
      {project.cover ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.cover}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-1/80 via-transparent to-transparent" />
        </>
      ) : (
        <div className="bg-grid absolute inset-0 opacity-60 [background-size:32px_32px]" />
      )}
      <div
        className="absolute -right-8 -top-10 h-64 w-64 rounded-full blur-[80px]"
        style={{ backgroundColor: `${project.accent}30` }}
      />
      {!project.cover && <Icon
        size={iconSize}
        strokeWidth={1.1}
        className="absolute bottom-4 right-5 text-white/[0.13] transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6"
        aria-hidden
      />}
      {/* Scanline sweep on hover */}
      <div className="absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="animate-scan h-1/3 w-full bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
      </div>
      <div className="noise absolute inset-0" />
    </div>
  );
}

/**
 * Inventory-grid project showcase. The flagship spans the full row;
 * every card opens an in-depth mission dossier modal.
 */
export default function FeaturedProjects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section id="projects" wide>
      <SectionHeading
        num="05"
        tag="Quest Archive"
        title="Featured Projects"
        description="Every card is a cleared quest — open one for the full mission dossier: stack, challenges, architecture and loot."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => {
          const rarity = rarityStyles[project.rarity];
          const flagship = i === 0;
          return (
            <Reveal
              key={project.id}
              delay={0.08 * i}
              className={cn(flagship && "md:col-span-2")}
            >
              <TiltCard max={flagship ? 4 : 7} className="group h-full">
                <motion.button
                  onClick={() => setSelected(project)}
                  data-cursor="pointer"
                  className={cn(
                    "glass relative flex h-full w-full flex-col overflow-hidden rounded-3xl text-left transition-all duration-500",
                    rarity.border,
                    rarity.glow
                  )}
                  whileTap={{ scale: 0.985 }}
                  aria-label={`Open ${project.title} details`}
                >
                  <ProjectArt
                    project={project}
                    className={flagship ? "h-64 md:h-80" : "h-52"}
                    iconSize={flagship ? 140 : 88}
                  />

                  {/* Rarity chip */}
                  <span
                    className={cn(
                      "absolute right-4 top-4 rounded-full border px-3 py-1 font-mono text-[9px] uppercase tracking-[0.25em] backdrop-blur-md",
                      rarity.chip
                    )}
                  >
                    {rarity.label}
                  </span>

                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-white transition-colors group-hover:text-gradient">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-zinc-400">{project.tagline}</p>
                      </div>
                      <span className="glass mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-all duration-300 group-hover:rotate-45 group-hover:border-white/25 group-hover:text-white">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.08] bg-surface-2 px-3 py-1 font-mono text-[10px] text-zinc-500"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="font-mono text-[10px] text-zinc-600">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                        Role — <span className="text-zinc-400">{project.role}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-neon-cyan opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        Open dossier →
                      </span>
                    </div>
                  </div>
                </motion.button>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
