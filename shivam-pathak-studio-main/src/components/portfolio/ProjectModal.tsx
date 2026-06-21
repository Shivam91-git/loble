"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/lib/portfolio-data";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto border-border/60 bg-card/95 backdrop-blur-xl">
        {project ? (
          <>
            <DialogHeader>
              <span className="font-mono text-xs text-primary">{project.category} · Case Study</span>
              <DialogTitle className="font-display text-3xl font-bold">{project.name}</DialogTitle>
              <DialogDescription className="text-base text-muted-foreground">{project.tagline}</DialogDescription>
            </DialogHeader>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full border border-border/60 bg-background/60 px-2.5 py-0.5 text-xs">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <CSCard label="Problem" body={project.caseStudy.problem} />
              <CSCard label="Research" body={project.caseStudy.research} />
              <CSCard label="Architecture" body={project.caseStudy.architecture} />
              <CSCard label="Challenges" body={project.caseStudy.challenges} />
              <CSCard label="Results" body={project.caseStudy.results} />
              <CSCard label="Future" body={project.caseStudy.future} />
            </div>

            <div className="mt-6 rounded-2xl border border-border/60 bg-background/60 p-4">
              <div className="font-mono text-xs uppercase tracking-wider text-primary">Data Flow</div>
              <pre className="mt-2 overflow-x-auto font-mono text-xs text-foreground">
                {project.schema.join("  →  ")}
              </pre>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild variant="outline">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <Github className="mr-1 size-4" /> GitHub
                </a>
              </Button>
              {project.demo ? (
                <Button asChild>
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <ExternalLink className="mr-1 size-4" /> Live Demo
                  </a>
                </Button>
              ) : null}
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function CSCard({ label, body }: { label: string; body: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-background/60 p-4">
      <div className="font-mono text-xs uppercase tracking-wider text-primary">{label}</div>
      <p className="mt-2 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
