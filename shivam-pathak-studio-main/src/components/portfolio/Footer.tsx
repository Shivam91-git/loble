"use client";
import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#github", label: "GitHub" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-border/60 bg-background/60 py-10 backdrop-blur">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-display text-base font-bold">
            <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground">SP</span>
            {PROFILE.name}
          </div>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">{PROFILE.tagline}</p>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-muted-foreground transition hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-start gap-3 lg:justify-end">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-border/60 p-2 transition hover:border-primary/40 hover:text-primary">
            <Github className="size-4" />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-border/60 p-2 transition hover:border-primary/40 hover:text-primary">
            <Linkedin className="size-4" />
          </a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="rounded-full border border-border/60 p-2 transition hover:border-primary/40 hover:text-primary">
            <Mail className="size-4" />
          </a>
        </div>
      </div>
      <div className="mt-8 border-t border-border/60 pt-4 text-center text-xs text-muted-foreground">
        © 2026 {PROFILE.name}. Crafted with intent.
      </div>
    </footer>
  );
}
