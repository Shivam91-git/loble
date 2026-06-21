"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import { SectionHead } from "./About";
import { ProjectModal } from "./ProjectModal";

const FILTERS = ["All", "AI", "API", "UI"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHead eyebrow="Featured Projects" title="Shipped work, with engineering context" sub="Each card flips to reveal the architecture — not just the screenshot." />

      <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
              filter === f
                ? "border-primary/70 bg-primary/15 text-primary shadow-glow"
                : "border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {list.map((p, i) => (
          <ProjectCard key={p.id} p={p} idx={i} onOpen={() => setActive(p)} />
        ))}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}

function ProjectCard({ p, idx, onOpen }: { p: Project; idx: number; onOpen: () => void }) {
  const [view, setView] = useState<"challenge" | "solution">("challenge");

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
    e.currentTarget.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
  };
  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="glass group relative overflow-hidden rounded-3xl p-6 transition-transform will-change-transform"
      style={{ transition: "transform 0.25s ease" }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-primary/15 blur-3xl transition group-hover:bg-primary/25"
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-mono text-xs text-primary">{p.category}</span>
          <h3 className="mt-1 font-display text-xl font-bold sm:text-2xl">{p.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
        </div>
        <button
          onClick={onOpen}
          className="shrink-0 rounded-full border border-border/60 p-2 transition hover:border-primary/60 hover:text-primary"
          aria-label={`Open ${p.name} case study`}
        >
          <ArrowRight className="size-4" />
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <span key={t} className="rounded-full border border-border/60 bg-background/60 px-2.5 py-0.5 text-[11px] text-muted-foreground">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-border/60 bg-background/60 p-4">
        <div className="mb-3 inline-flex rounded-full border border-border/60 bg-card/60 p-1 text-[11px] font-medium">
          {(["challenge", "solution"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-full px-3 py-1 capitalize transition ${
                view === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              The {v}
            </button>
          ))}
        </div>
        {view === "challenge" ? (
          <p className="text-sm text-muted-foreground">{p.challenge}</p>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">{p.solution}</p>
            <pre className="overflow-x-auto rounded-xl border border-border/60 bg-background/80 p-3 font-mono text-[11px] leading-relaxed text-primary">
              {p.schema.join("  →  ")}
            </pre>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button asChild variant="outline" size="sm" data-cursor data-cursor-label="git">
          <a href={p.github} target="_blank" rel="noreferrer">
            <Github className="mr-1 size-4" /> Code
          </a>
        </Button>
        {p.demo ? (
          <Button asChild size="sm" data-cursor data-cursor-label="demo">
            <a href={p.demo} target="_blank" rel="noreferrer">
              <ExternalLink className="mr-1 size-4" /> Live Demo
            </a>
          </Button>
        ) : (
          <Button onClick={onOpen} size="sm">
            Case Study <ArrowRight className="ml-1 size-4" />
          </Button>
        )}
      </div>
    </motion.div>
  );
}
