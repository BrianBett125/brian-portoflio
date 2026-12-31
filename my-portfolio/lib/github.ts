import "server-only";

export type GitHubRepoSummary = {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  updatedAt: string;
};

type RawGitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
};

const GITHUB_USER = "BrianBett125";
const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=10&type=owner`;

export async function getPublicGitHubRepos(limit = 4): Promise<GitHubRepoSummary[]> {
  try {
    const response = await fetch(GITHUB_REPOS_URL, {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });

    if (!response.ok) return [];

    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) return [];

    return (payload as RawGitHubRepo[])
      .filter((repo) => !repo.private && !repo.fork && !repo.archived && Boolean(repo.html_url))
      .slice(0, limit)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        language: repo.language,
        stars: Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0,
        updatedAt: repo.updated_at,
      }));
  } catch {
    return [];
  }
}
