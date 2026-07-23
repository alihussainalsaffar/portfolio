"use client";

import { useState, type FormEvent } from "react";
import { Copy, Check, MapPin, Send, Sparkles, Phone } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/ui/Magnetic";
import { siteConfig } from "@/lib/config";

/**
 * Final quest: contact. The form composes a mailto — nothing is stored,
 * no backend required. Swap in an API route later if you want one.
 */
export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the address is visible anyway */
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name") ?? "";
    const from = data.get("email") ?? "";
    const message = data.get("message") ?? "";
    const subject = encodeURIComponent(`Portfolio contact — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }

  return (
    <Section id="contact" className="overflow-hidden">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-purple/[0.07] blur-[140px]"
      />

      <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-zinc-500">
              <span className="text-gradient font-semibold">10</span>
              <span className="mx-2 text-zinc-700">//</span>
              Final Quest
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
              Ready for the
              <span className="text-gradient-animated block">next quest?</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-zinc-400">
              Hiring for an engineering team, a startup or a game studio? My
              party slot is open — I&apos;m looking for a software engineering
              internship now, with graduate roles opening in 2027.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 space-y-4">
            {/* Email row */}
            <div className="glass flex items-center justify-between gap-4 rounded-2xl py-4 pl-5 pr-3">
              <span className="truncate font-mono text-sm text-zinc-300">
                {siteConfig.email}
              </span>
              <button
                onClick={copyEmail}
                className="flex h-9 shrink-0 items-center gap-2 rounded-full border border-white/10 px-4 font-mono text-[11px] uppercase tracking-wider text-zinc-400 transition-all hover:border-white/25 hover:text-white"
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} /> Copy
                  </>
                )}
              </button>
            </div>

            {/* Phone row */}
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="glass flex items-center gap-3 rounded-2xl py-4 pl-5 pr-3 font-mono text-sm text-zinc-300 transition-colors hover:text-white"
            >
              <Phone size={15} className="text-neon-cyan" />
              {siteConfig.phone}
            </a>

            <div className="flex items-center gap-3 px-1 text-sm text-zinc-500">
              <MapPin size={15} className="text-neon-cyan" />
              Manama, Bahrain — open to remote &amp; relocation
            </div>
            <div className="flex items-center gap-3 px-1 text-sm text-zinc-500">
              <Sparkles size={15} className="text-neon-purple" />
              Software · Web · iOS · Game · AI
            </div>

            <div className="flex gap-3 pt-3">
              <Magnetic strength={0.4}>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="glass flex h-12 w-12 items-center justify-center rounded-2xl text-zinc-300 transition-all hover:border-white/25 hover:text-white"
                >
                  <SiGithub size={18} />
                </a>
              </Magnetic>
              <Magnetic strength={0.4}>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="glass flex h-12 w-12 items-center justify-center rounded-2xl text-zinc-300 transition-all hover:border-white/25 hover:text-white"
                >
                  <FaLinkedinIn size={18} />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        {/* Transmission form */}
        <Reveal delay={0.2}>
          <form
            onSubmit={onSubmit}
            className="glass-deep hud-corners rounded-3xl p-7 md:p-9"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500">
              Send transmission
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Commander Shepard"
                  className="w-full rounded-xl border border-white/[0.09] bg-surface-2 px-4 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-neon-cyan/50"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500"
                >
                  Your email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-white/[0.09] bg-surface-2 px-4 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-neon-cyan/50"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="We saw your portfolio and…"
                  className="w-full resize-none rounded-xl border border-white/[0.09] bg-surface-2 px-4 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-neon-cyan/50"
                />
              </div>
            </div>

            <div className="mt-7">
              <Button type="submit" className="w-full" magnetic={false}>
                <Send size={16} />
                Send Transmission
              </Button>
              <p className="mt-3.5 text-center font-mono text-[10px] tracking-wide text-zinc-600">
                Opens your mail client — nothing is stored server-side.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
