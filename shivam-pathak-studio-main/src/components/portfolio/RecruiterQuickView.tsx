"use client";
import { Github, Linkedin, Mail, FileDown } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

export function RecruiterQuickView({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <aside className="glass-strong pointer-events-auto fixed bottom-24 left-4 z-[65] hidden w-56 rounded-2xl p-4 shadow-elegant md:block">
      <div className="text-xs font-semibold text-primary">Recruiter quick view</div>
      <div className="mt-3 space-y-2 text-sm">
        <a href={PROFILE.resumeUrl} className="flex items-center gap-2 rounded-lg p-2 transition hover:bg-background/60">
          <FileDown className="size-4 text-primary" /> Download CV
        </a>
        <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-2 rounded-lg p-2 transition hover:bg-background/60">
          <Mail className="size-4 text-primary" /> Email
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg p-2 transition hover:bg-background/60">
          <Linkedin className="size-4 text-primary" /> LinkedIn
        </a>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg p-2 transition hover:bg-background/60">
          <Github className="size-4 text-primary" /> GitHub
        </a>
      </div>
      <div className="mt-3 rounded-lg bg-background/60 p-2 text-[11px] text-muted-foreground">
        🟢 {PROFILE.status} · {PROFILE.responseTime}
      </div>
    </aside>
  );
}
