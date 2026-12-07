/**
 * Single source of truth for identity, links and integrations.
 * Update values here — every section reads from this file.
 */
export const siteConfig = {
  name: "Ali Hussain Alsaffar",
  firstName: "Ali",
  initials: "AH",
  role: "Software Engineer · Web / Mobile / Game Developer",
  location: "Manama, Bahrain",
  nationality: "Bahraini",
  email: "ali.hussain.alsaffar01@gmail.com",
  phone: "+973 33731705",
  url: "https://portfolio-lemon-two-ibxxivy201.vercel.app", // live deployment (Vercel)

  /**
   * GitHub integration — the GitHub Projects section pulls live
   * repositories from this account. Optionally set GITHUB_TOKEN in
   * .env for a higher API rate limit.
   */
  githubUsername: "alihussainalsaffar",

  links: {
    github: "https://github.com/alihussainalsaffar",
    linkedin: "https://www.linkedin.com/in/ali-hussain-alsaffar/",
    cv: "/cv.pdf", // Ali_Alsaffar_CV.pdf lives in public/
  },
} as const;

export type SectionId =
  | "hero"
  | "about"
  | "timeline"
  | "education"
  | "skills"
  | "projects"
  | "github"
  | "achievements"
  | "journey"
  | "philosophy"
  | "stats"
  | "contact";

/** Sections surfaced in the nav + minimap, in page order. */
export const sections: { id: SectionId; label: string; num: string }[] = [
  { id: "hero", label: "Start", num: "00" },
  { id: "about", label: "About", num: "01" },
  { id: "timeline", label: "Timeline", num: "02" },
  { id: "education", label: "Education", num: "03" },
  { id: "skills", label: "Skills", num: "04" },
  { id: "projects", label: "Projects", num: "05" },
  { id: "github", label: "GitHub", num: "06" },
  { id: "achievements", label: "Achievements", num: "07" },
  { id: "journey", label: "Journey", num: "08" },
  { id: "philosophy", label: "Philosophy", num: "09" },
  { id: "contact", label: "Contact", num: "10" },
];

export const navItems: { id: SectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
