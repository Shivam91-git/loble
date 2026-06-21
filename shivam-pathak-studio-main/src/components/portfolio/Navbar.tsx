"use client";
import { useEffect, useState } from "react";
import { Command, Github, Linkedin, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePortfolio, type AccentTheme } from "@/lib/portfolio-providers";
import { PROFILE } from "@/lib/portfolio-data";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#github", label: "GitHub" },
  { href: "#contact", label: "Contact" },
];

const THEMES: { id: AccentTheme; label: string; swatch: string }[] = [
  { id: "midnight", label: "Midnight", swatch: "linear-gradient(135deg, #5b8cff, #a87bff)" },
  { id: "cyber", label: "Cyber Blue", swatch: "linear-gradient(135deg, #2dd4ff, #6a8dff)" },
  { id: "royal", label: "Royal Purple", swatch: "linear-gradient(135deg, #8b5cf6, #ec4899)" },
  { id: "neon", label: "Neon Green", swatch: "linear-gradient(135deg, #22ee88, #22e2ee)" },
];

export function Navbar() {
  const { mode, setMode, theme, setTheme, setCommandOpen } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[70] transition-all ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 rounded-2xl border border-border/60 px-3 py-2 transition-all ${
            scrolled ? "bg-card/70 backdrop-blur-xl shadow-elegant" : "bg-transparent"
          }`}
        >
          <a href="#home" className="flex items-center gap-2 px-2 font-display text-sm font-bold">
            <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground">
              SP
            </span>
            <span className="hidden sm:inline">{PROFILE.name}</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-card/60 hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCommandOpen(true)}
              className="hidden items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1.5 text-xs text-muted-foreground transition hover:border-primary/40 hover:text-foreground sm:flex"
              aria-label="Open command palette"
            >
              <Command className="size-3.5" />
              <span>Search</span>
              <kbd className="rounded bg-card px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
            </button>

            {/* Mode toggle */}
            <div className="hidden items-center rounded-full border border-border/60 bg-background/60 p-0.5 text-[11px] font-medium md:flex">
              {(["recruiter", "developer"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`rounded-full px-3 py-1 capitalize transition ${
                    mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-pressed={mode === m}
                >
                  {m}
                </button>
              ))}
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" aria-label="Change theme" className="size-9">
                  <span className="size-4 rounded-full" style={{ background: "var(--gradient-primary)" }} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                {THEMES.map((t) => (
                  <DropdownMenuItem key={t.id} onClick={() => setTheme(t.id)} className="flex items-center gap-2">
                    <span className="size-4 rounded-full" style={{ background: t.swatch }} />
                    <span>{t.label}</span>
                    {theme === t.id ? <span className="ml-auto text-xs text-primary">●</span> : null}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" asChild aria-label="GitHub" className="hidden sm:inline-flex">
              <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github className="size-4" /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild aria-label="LinkedIn" className="hidden sm:inline-flex">
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin className="size-4" /></a>
            </Button>

            <Button variant="outline" size="icon" className="md:hidden" aria-label="Menu" onClick={() => setMobileOpen((v) => !v)}>
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </Button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="mt-2 rounded-2xl border border-border/60 bg-card/90 p-3 backdrop-blur-xl md:hidden">
            <nav className="grid gap-1">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-foreground hover:bg-background/60"
                >
                  {n.label}
                </a>
              ))}
              <div className="mt-2 flex items-center justify-between rounded-lg bg-background/60 p-2 text-xs">
                <span className="text-muted-foreground">Mode</span>
                <div className="flex rounded-full border border-border/60 p-0.5">
                  {(["recruiter", "developer"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className={`rounded-full px-3 py-1 capitalize ${
                        mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
