"use client";

import { Star, GitFork, ArrowUpRight, Satellite } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import { languageColors, type GitHubRepo } from "@/lib/github";
import { siteConfig } from "@/lib/config";

export function RepoGridSkeleton() {
  return (
    <Section id="github">
      <SectionHeading
        num="06"
        tag="Open Source"
        title="GitHub Archive"
        description="Live from the GitHub API."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass h-44 animate-pulse rounded-2xl" />
        ))}
      </div>
    </Section>
  );
}

/**
 * Live repository grid. When no username is configured yet, renders an
 * elegant "link your GitHub" state over ghost cards instead of breaking.
 */
export default function GitHubGrid({ repos }: { repos: GitHubRepo[] | null }) {
  return (
    <Section id="github">
      <SectionHeading
        num="06"
        tag="Open Source"
        title="More on GitHub"
        description="A live selection of my public repositories — beyond the featured builds above. Pulled from the GitHub API and refreshed hourly."
      />

      {repos && repos.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, i) => (
            <Reveal key={repo.id} delay={0.05 * (i % 3)}>
              <div className="glass group relative flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${repo.name} on GitHub`}
                  className="absolute inset-0 rounded-2xl"
                />
                <div className="flex items-start justify-between gap-3">
                  <span className="flex items-center gap-2.5 font-mono text-sm font-semibold text-white">
                    <SiGithub className="text-zinc-500" />
                    {repo.name}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-zinc-600 transition-all duration-300 group-hover:rotate-45 group-hover:text-neon-cyan"
                  />
                </div>

                <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-zinc-400">
                  {repo.description ?? "No description — the code speaks for itself."}
                </p>

                {repo.topics.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {repo.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full bg-surface-3 px-2.5 py-0.5 font-mono text-[10px] text-zinc-500"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center gap-4 border-t border-white/[0.06] pt-4 font-mono text-[11px] text-zinc-500">
                  {repo.language && (
                    <span className="flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: languageColors[repo.language] ?? "#71717a",
                        }}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Star size={12} /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={12} /> {repo.forks_count}
                  </span>
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 ml-auto rounded-full border border-neon-cyan/30 px-2.5 py-0.5 text-neon-cyan transition-colors hover:bg-neon-cyan/10"
                    >
                      Live demo ↗
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="relative">
          {/* Ghost cards */}
          <div className="grid gap-5 opacity-40 blur-[1px] sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass h-44 rounded-2xl p-6">
                <div className="h-4 w-2/3 rounded bg-white/[0.07]" />
                <div className="mt-4 h-3 w-full rounded bg-white/[0.05]" />
                <div className="mt-2 h-3 w-4/5 rounded bg-white/[0.05]" />
                <div className="mt-8 h-3 w-1/3 rounded bg-white/[0.05]" />
              </div>
            ))}
          </div>

          {/* Setup overlay */}
          <Reveal className="absolute inset-0 flex items-center justify-center">
            <div className="glass-deep hud-corners max-w-md rounded-3xl p-9 text-center shadow-2xl">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 text-neon-cyan">
                <Satellite size={24} />
              </span>
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.3em] text-neon-cyan">
                Signal not linked
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                Connect the GitHub uplink
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Set your username and this section auto-populates with your
                live repositories — stars, languages and topics included.
              </p>
              <code className="mt-5 block rounded-xl border border-white/[0.08] bg-surface-1 px-4 py-3 text-left font-mono text-xs text-zinc-300">
                <span className="text-zinc-600">{"// src/lib/config.ts"}</span>
                <br />
                githubUsername: <span className="text-neon-cyan">&quot;your-username&quot;</span>
              </code>
            </div>
          </Reveal>
        </div>
      )}

      <Reveal className="mt-10 text-center">
        <a
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-neon-cyan"
        >
          View full archive on GitHub <ArrowUpRight size={14} />
        </a>
      </Reveal>
    </Section>
  );
}
