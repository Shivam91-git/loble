"use client";
import { motion } from "motion/react";
import { Activity, GitBranch, Sparkles, Cpu } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchGithubStats } from "@/lib/github";
import { PROFILE } from "@/lib/portfolio-data";

const codeLines = [
  { c: "from", w: "import", v: "ai" },
  { c: "model", w: "=", v: "load('shivam.pkl')" },
  { c: "result", w: "=", v: "model.predict(x)" },
  { c: "return", w: "JSONResponse(", v: "result)" },
];

export function DeveloperDashboard() {
  const [stats, setStats] = useState<{ repos: number; stars: number; followers: number }>({
    repos: 0,
    stars: 0,
    followers: 0,
  });

  useEffect(() => {
    fetchGithubStats(PROFILE.githubUser)
      .then((s) =>
        setStats({
          repos: s.user?.public_repos ?? 0,
          stars: s.totalStars,
          followers: s.user?.followers ?? 0,
        }),
      )
      .catch(() => {});
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="glass relative rounded-3xl p-4 shadow-elegant sm:p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-destructive/80" />
          <span className="size-3 rounded-full bg-amber-400/80" />
          <span className="size-3 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">~/shivam/portfolio</span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <DashStat icon={<GitBranch className="size-4" />} label="Repos" value={stats.repos || "—"} />
        <DashStat icon={<Sparkles className="size-4" />} label="Stars" value={stats.stars || "—"} />
        <DashStat icon={<Activity className="size-4" />} label="Followers" value={stats.followers || "—"} />
      </div>

      <div className="mt-5 rounded-2xl border border-border/60 bg-background/60 p-4 font-mono text-[11px] sm:text-xs">
        {codeLines.map((l, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.15 }}
            className="flex gap-2"
          >
            <span className="select-none text-muted-foreground/60">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-accent">{l.c}</span>
            <span className="text-muted-foreground">{l.w}</span>
            <span className="text-primary">{l.v}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-2xl border border-border/60 bg-background/60 p-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Cpu className="size-4 text-primary" />
          <span>AI Pipeline · live</span>
        </div>
        <Sparkline />
      </div>
    </motion.div>
  );
}

function DashStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-background/60 p-3">
      <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-1 font-display text-lg font-bold text-foreground">{value}</div>
    </div>
  );
}

function Sparkline() {
  const pts = [6, 10, 8, 14, 11, 18, 16, 22, 19, 26, 24, 30];
  const max = Math.max(...pts);
  const d = pts
    .map((p, i) => `${(i / (pts.length - 1)) * 100},${30 - (p / max) * 24}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 30" className="h-7 w-24">
      <polyline
        fill="none"
        stroke="url(#g)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={d}
      />
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
