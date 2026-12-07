import { siteConfig } from "./config";

/**
 * GitHub integration layer.
 * The GitHub Projects section renders live repositories as soon as
 * `siteConfig.githubUsername` is set. Data is fetched server-side with
 * ISR (revalidated hourly) so it costs nothing on the client.
 */
export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  fork: boolean;
}

/**
 * Repos already showcased in the Featured Projects section — hidden from
 * the live grid so the two sections complement rather than duplicate.
 */
const FEATURED_ELSEWHERE = new Set([
  "flux",
  "deserted-echoes-game",
  "social-network",
  "clinic-management-system",
  "bomberman-dom",
  "network-threat-classification",
  "real-time-forum",
  "multiplayer-fps",
  "smart-road",
  "rt",
  "localhost",
  "0-shell",
  "twenty-forty-eight",
]);

/** Piscine / single-exercise repos — too small to represent the work. */
const EXCLUDE = new Set([
  "quad",
  "sudoku",
  "ascii-art",
  "go-reloaded",
  "push-swap",
  "lem-in",
  "piscine-js",
  "piscine-rust",
  "piscine-flutter",
  "ascii-art-fs",
  "ascii-art-output",
  "math-skills",
  "guess-it-1",
  "localhost-explained",
]);

/**
 * Hand-picked ordering for the live grid. Stars are all 0 on a student
 * account, so we curate by strength instead of by stargazers. Repos not
 * listed here still appear, ranked after these by most-recently pushed.
 */
const PRIORITY = [
  "sky-map",
  "quizz-app",
  "movie-list",
  "map-markers",
  "secure-notes",
  "atm-management-system",
  "groupie-tracker-filters",
  "real-time-forum-typing-in-progress",
  "mini-framework",
  "treasure-tower",
  "car-rental-database",
  "scais",
  "hr-management-system",
  "net-cat",
  "forum",
  "graphql-profile",
  "make-your-game",
  "ascii-art-web",
  "groupie-tracker",
  "fitness-tracker",
];

export async function getGitHubRepos(): Promise<GitHubRepo[] | null> {
  const username = siteConfig.githubUsername;
  if (!username) return null;

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`,
      { headers, next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;

    const repos = (await res.json()) as GitHubRepo[];
    const rank = (name: string) => {
      const i = PRIORITY.indexOf(name);
      return i === -1 ? PRIORITY.length : i;
    };

    return repos
      .filter((r) => !r.fork && !EXCLUDE.has(r.name) && !FEATURED_ELSEWHERE.has(r.name) && !r.name.endsWith("-download"))
      .sort((a, b) => rank(a.name) - rank(b.name))
      .slice(0, 12);
  } catch {
    return null;
  }
}

/** Language → accent color map for repo cards. */
export const languageColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#4d9fff",
  "C#": "#a06bff",
  Swift: "#f05138",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Rust: "#dea584",
  Java: "#b07219",
  Go: "#00add8",
  Python: "#3572a5",
  Shell: "#89e051",
  Dockerfile: "#384d54",
};
