"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Swords,
  Boxes,
  Gem,
  Zap,
  ImageIcon,
  Github,
  ExternalLink,
  Download,
  BookOpen,
} from "lucide-react";
import { rarityStyles, type Project } from "@/lib/data";
import { lockScroll } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { ProjectArt } from "./FeaturedProjects";

function DossierLabel({
  icon: Icon,
  children,
}: {
  icon: typeof Swords;
  children: string;
}) {
  return (
    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-neon-cyan">
      <Icon size={13} />
      {children}
    </p>
  );
}

/** Full-screen mission dossier for a project. */
export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    lockScroll(!!project);
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={onClose}
            aria-hidden
          />

          {/* Panel */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="glass-deep relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl sm:rounded-3xl"
          >
            {/* Banner */}
            <div className="group relative">
              <ProjectArt project={project} className="h-52 sm:h-64" iconSize={120} />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-1 to-transparent" />
              <button
                onClick={onClose}
                aria-label="Close"
                className="glass-deep absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-zinc-300 transition-colors hover:text-white"
              >
                <X size={18} />
              </button>
              <span
                className={cn(
                  "absolute left-5 top-4 rounded-full border px-3 py-1 font-mono text-[9px] uppercase tracking-[0.25em] backdrop-blur-md",
                  rarityStyles[project.rarity].chip
                )}
              >
                {rarityStyles[project.rarity].label} Quest
              </span>
            </div>

            <div className="relative -mt-10 space-y-9 p-6 sm:p-9">
              {/* Header */}
              <div>
                <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-zinc-400">{project.tagline}</p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {project.stats.map((stat) => (
                    <span
                      key={stat.label}
                      className="glass rounded-xl px-4 py-2 text-center"
                    >
                      <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                        {stat.label}
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-white">
                        {stat.value}
                      </span>
                    </span>
                  ))}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass flex items-center gap-2 rounded-xl px-4 text-sm text-zinc-300 transition-colors hover:text-white"
                    >
                      <Github size={15} /> Source
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass flex items-center gap-2 rounded-xl px-4 text-sm text-zinc-300 transition-colors hover:text-white"
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                  {project.links.download && (
                    <a
                      href={project.links.download}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass flex items-center gap-2 rounded-xl px-4 text-sm text-zinc-300 transition-colors hover:text-white"
                    >
                      <Download size={15} /> Download
                    </a>
                  )}
                  {project.links.docs && (
                    <a
                      href={project.links.docs}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass flex items-center gap-2 rounded-xl px-4 text-sm text-zinc-300 transition-colors hover:text-white"
                    >
                      <BookOpen size={15} /> Docs
                    </a>
                  )}
                </div>
              </div>

              {project.demos && project.demos.length > 0 && (
                <div>
                  <DossierLabel icon={ExternalLink}>Live Demos — try them now</DossierLabel>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.demos.map((demo) => (
                      <a
                        key={demo.url}
                        href={demo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs text-zinc-300 transition-colors hover:text-white"
                      >
                        <ExternalLink size={13} /> {demo.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {[project.links.live, ...(project.demos ?? []).map((d) => d.url)].some((u) => u?.includes("onrender.com")) && (
                <p className="-mt-5 font-mono text-[11px] text-zinc-500">
                  Hosted on a free server — the first load can take up to a minute while it wakes up.
                </p>
              )}

              {/* Brief */}
              <div>
                <DossierLabel icon={Swords}>Mission Brief</DossierLabel>
                <p className="mt-3 leading-relaxed text-zinc-300">
                  {project.description}
                </p>
              </div>

              {/* Abilities */}
              <div>
                <DossierLabel icon={Zap}>Abilities Unlocked</DossierLabel>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-xl border border-white/[0.07] bg-surface-2/80 px-3.5 py-2.5 text-xs text-zinc-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech */}
              <div>
                <DossierLabel icon={Boxes}>Tech Stack</DossierLabel>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.1] px-4 py-1.5 font-mono text-xs text-zinc-300"
                      style={{ borderColor: `${project.accent}40` }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Challenges */}
              <div>
                <DossierLabel icon={Swords}>Boss Fights — Challenges</DossierLabel>
                <ul className="mt-3 space-y-3">
                  {project.challenges.map((challenge) => (
                    <li key={challenge} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-neon-purple" />
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture */}
              <div>
                <DossierLabel icon={Boxes}>Architecture</DossierLabel>
                <ul className="mt-3 space-y-2.5">
                  {project.architecture.map((note) => (
                    <li
                      key={note}
                      className="rounded-xl border border-white/[0.06] bg-surface-2/60 px-4 py-3 font-mono text-xs leading-relaxed text-zinc-400"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lessons */}
              <div>
                <DossierLabel icon={Gem}>Loot Collected — Lessons</DossierLabel>
                <ul className="mt-3 space-y-3">
                  {project.lessons.map((lesson) => (
                    <li key={lesson} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan" />
                      {lesson}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Gallery — only rendered when real screenshots exist */}
              {project.media.length > 0 && (
                <div>
                  <DossierLabel icon={ImageIcon}>Gallery</DossierLabel>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {project.media.map((media) =>
                      media.type === "video" ? (
                        <video
                          key={media.src}
                          src={media.src}
                          controls
                          className="w-full rounded-xl border border-white/10"
                        />
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          key={media.src}
                          src={media.src}
                          alt={media.alt}
                          loading="lazy"
                          className="w-full rounded-xl border border-white/10 object-cover"
                        />
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
