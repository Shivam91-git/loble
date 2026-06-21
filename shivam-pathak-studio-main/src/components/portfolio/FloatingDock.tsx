"use client";
import { Home, User, Briefcase, Github, FileDown, Mail } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

const ITEMS = [
  { id: "home", icon: Home, label: "Home", href: "#home" },
  { id: "about", icon: User, label: "About", href: "#about" },
  { id: "projects", icon: Briefcase, label: "Projects", href: "#projects" },
  { id: "github", icon: Github, label: "GitHub", href: PROFILE.github, external: true },
  { id: "resume", icon: FileDown, label: "Resume", href: PROFILE.resumeUrl, external: true },
  { id: "contact", icon: Mail, label: "Contact", href: "#contact" },
];

export function FloatingDock() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[75] hidden justify-center md:flex">
      <nav className="pointer-events-auto flex items-end gap-1 rounded-2xl border border-border/60 bg-card/70 px-2 py-2 backdrop-blur-xl shadow-elegant">
        {ITEMS.map((it) => (
          <a
            key={it.id}
            href={it.href}
            target={it.external ? "_blank" : undefined}
            rel={it.external ? "noreferrer" : undefined}
            className="group relative flex flex-col items-center"
            data-cursor
            data-cursor-label={it.label.toLowerCase()}
          >
            <span className="grid size-11 place-items-center rounded-xl border border-transparent text-muted-foreground transition-all duration-200 ease-out hover:size-14 hover:border-primary/40 hover:bg-background/70 hover:text-foreground">
              <it.icon className="size-5 transition group-hover:size-6 group-hover:text-primary" />
            </span>
            <span className="pointer-events-none absolute -top-7 whitespace-nowrap rounded-md bg-card/90 px-2 py-0.5 text-[10px] text-foreground opacity-0 transition group-hover:opacity-100">
              {it.label}
            </span>
          </a>
        ))}
      </nav>
    </div>
  );
}
