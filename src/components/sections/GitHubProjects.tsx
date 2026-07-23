import { getGitHubRepos } from "@/lib/github";
import GitHubGrid from "./GitHubGrid";

/**
 * Server component: repositories are fetched at build/revalidation time
 * (ISR, 1h) — zero client-side API calls, zero rate-limit surprises.
 * Renders the setup state until `siteConfig.githubUsername` is filled in.
 */
export default async function GitHubProjects() {
  const repos = await getGitHubRepos();
  return <GitHubGrid repos={repos} />;
}
