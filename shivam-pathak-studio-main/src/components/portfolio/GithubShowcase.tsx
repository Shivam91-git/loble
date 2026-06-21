"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Github, Star, GitFork, Users, Code2 } from "lucide-react";
import { fetchGithubStats, type GhStats } from "@/lib/github";
import { PROFILE } from "@/lib/portfolio-data";
import { SectionHead } from "./About";

export function GithubShowcase() {
  const [stats, setStats] = useState<GhStats | null>(null);
  const [err, setErr] = useState(false);

  useEffect(() => {
    fetchGithubStats(PROFILE.githubUser).then(setStats).catch(() => setErr(true));
  }, []);

  return (
    <section id="github" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHead eyebrow="GitHub" title="Live from @shivampathak91" sub="Real stats, real repos — pulled from the GitHub API." />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={<Code2 className="size-4" />} label="Public repos" value={stats?.user?.public_repos ?? (err ? "—" : "…")} />
        <Stat icon={<Star className="size-4" />} label="Total stars" value={stats?.totalStars ?? (err ? "—" : "…")} />
        <Stat icon={<GitFork className="size-4" />} label="Total forks" value={stats?.totalForks ?? (err ? "—" : "…")} />
        <Stat icon={<Users className="size-4" />} label="Followers" value={stats?.user?.followers ?? (err ? "—" : "…")} />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass rounded-3xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold">Contribution graph</h3>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
            >
              <Github className="size-4" /> open profile
            </a>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-background/60 p-3">
            <img
              src={`https://ghchart.rshah.org/8b5cf6/${PROFILE.githubUser}`}
              alt={`${PROFILE.name}'s GitHub contribution chart`}
              loading="lazy"
              className="min-w-[640px]"
            />
          </div>
        </div>

        <div className="glass rounded-3xl p-5">
          <h3 className="font-display text-lg font-semibold">Top languages</h3>
          <div className="mt-4 space-y-3">
            {(stats?.topLanguages ?? []).slice(0, 6).map((l) => {
              const total = stats?.topLanguages.reduce((a, b) => a + b.count, 0) || 1;
              const pct = Math.round((l.count / total) * 100);
              return (
                <div key={l.name}>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-mono text-foreground">{l.name}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-background/60">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    />
                  </div>
                </div>
              );
            })}
            {!stats && !err ? <p className="text-sm text-muted-foreground">Loading…</p> : null}
            {err ? <p className="text-sm text-muted-foreground">Couldn't reach the GitHub API.</p> : null}
          </div>
        </div>
      </div>

      {stats?.repos.length ? (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.repos.slice(0, 6).map((r) => (
            <a
              key={r.name}
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              className="glass group rounded-2xl p-4 transition hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-foreground group-hover:text-primary">
                  {r.name}
                </span>
                <span className="text-[11px] text-muted-foreground">{r.language ?? "—"}</span>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.description || "No description."}</p>
              <div className="mt-3 flex items-center gap-4 text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Star className="size-3" /> {r.stargazers_count}</span>
                <span className="inline-flex items-center gap-1"><GitFork className="size-3" /> {r.forks_count}</span>
              </div>
            </a>
          ))}
        </div>
      ) : null}
    </section>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number | string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-1 font-display text-2xl font-bold">{value}</div>
    </div>
  );
}
