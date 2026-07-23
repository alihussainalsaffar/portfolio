# Ali Hussain Alsaffar — Portfolio

A game-HUD-inspired developer portfolio — dark, glassy and animated. Built to
present my work as a software engineer across web, iOS, game and AI projects.

**Live site:** _add your deployment URL here_

## About

I'm a final-year B.ICT (Programming) student at Bahrain Polytechnic and a
developer at Reboot 01 (01 Edu), and a team leader across several full-stack,
iOS and game projects. This site showcases my featured projects, a live feed of
my public GitHub repositories, my skills and my journey.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS v4** — design tokens in `src/app/globals.css`
- **Framer Motion** — micro-interactions, modals, counters, toasts
- **GSAP + ScrollTrigger** — scroll-scrubbed timeline & journey
- **Lenis** — smooth scrolling (synced with ScrollTrigger)
- **Lucide + React Icons** — iconography

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Where everything lives

| What | Where |
|---|---|
| Identity, links, section registry | `src/lib/config.ts` |
| All content (projects, skills, timeline, achievements…) | `src/lib/data.ts` |
| Live GitHub feed (curated) | `src/lib/github.ts` |
| Design tokens, keyframes, glass/grid utilities | `src/app/globals.css` |
| Page sections | `src/components/sections/` |
| Site chrome (navbar, loader, cursor, minimap, toasts) | `src/components/chrome/` |
| Reusable primitives (Button, TiltCard, Reveal, Counter…) | `src/components/ui/` |
| CV (PDF) | `public/cv.pdf` |

## GitHub feed

The **More on GitHub** section pulls live repositories from the account in
`siteConfig.githubUsername`, curated in `src/lib/github.ts` (featured projects
and one-off exercises are filtered out). Data is fetched server-side with ISR
(revalidated hourly). Optionally set `GITHUB_TOKEN` in `.env` for a higher API
rate limit.

## Deployment

Optimized for **Vercel** (zero-config for Next.js). It also builds as a static
site for Netlify, Cloudflare Pages or GitHub Pages. After deploying, set
`siteConfig.url` in `src/lib/config.ts` to the live URL so SEO metadata, the
sitemap and Open Graph tags resolve correctly.

## Adding project screenshots

Drop images in `public/projects/<project-id>/` and register them in the
project's `media` array in `src/lib/data.ts`. The modal gallery renders them
automatically (videos supported too); with no media, the gallery is hidden.

## Accessibility & performance

- Below-fold sections are code-split via `next/dynamic`
- GitHub data fetched server-side with ISR — no client API calls
- `prefers-reduced-motion` disables every decorative animation
- Semantic landmarks, labelled controls, keyboard-closable modal
