export type GhUser = {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
};

export type GhRepo = {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
};

export type GhStats = {
  user: GhUser | null;
  repos: GhRepo[];
  totalStars: number;
  totalForks: number;
  topLanguages: { name: string; count: number }[];
};

const CACHE_KEY = "sp.gh.cache.v1";
const TTL_MS = 10 * 60 * 1000;

export async function fetchGithubStats(user: string): Promise<GhStats> {
  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { ts: number; data: GhStats };
        if (Date.now() - parsed.ts < TTL_MS) return parsed.data;
      }
    } catch {}
  }

  const [uRes, rRes] = await Promise.all([
    fetch(`https://api.github.com/users/${user}`),
    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`),
  ]);

  const u: GhUser | null = uRes.ok ? await uRes.json() : null;
  const repos: GhRepo[] = rRes.ok ? await rRes.json() : [];

  const totalStars = repos.reduce((a, r) => a + (r.stargazers_count || 0), 0);
  const totalForks = repos.reduce((a, r) => a + (r.forks_count || 0), 0);

  const langCount = new Map<string, number>();
  for (const r of repos) {
    if (!r.language) continue;
    langCount.set(r.language, (langCount.get(r.language) || 0) + 1);
  }
  const topLanguages = Array.from(langCount.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const data: GhStats = { user: u, repos, totalStars, totalForks, topLanguages };

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
    } catch {}
  }
  return data;
}
