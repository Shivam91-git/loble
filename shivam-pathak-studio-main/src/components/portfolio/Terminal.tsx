"use client";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { PROFILE, PROJECTS, SKILL_GROUPS } from "@/lib/portfolio-data";

type Line = { type: "in" | "out" | "ascii"; text: string };

const HELP = [
  "Available commands:",
  "  help          — show this list",
  "  about         — who I am",
  "  skills        — tech I work with",
  "  projects      — list featured projects",
  "  resume        — open resume",
  "  github        — open my GitHub",
  "  linkedin      — open my LinkedIn",
  "  contact       — get in touch",
  "  whoami        — quick intro",
  "  education     — academic background",
  "  experience    — what I've shipped",
  "  theme         — cycle accent theme",
  "  matrix        — :)",
  "  coffee        — ☕",
  "  fortune       — wisdom",
  "  sudo hire     — try it",
  "  clear         — clear terminal",
  "",
  "Project aliases: insightx · premium · patient · netflix",
];

const FORTUNES = [
  "Premature optimization is the root of all evil.",
  "Make it work, make it right, make it fast.",
  "The best error message is the one that never shows up.",
  "Talk is cheap. Show me the code. — Linus",
];

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: "out", text: `Welcome to shivam@portfolio:~$  ·  type 'help' to begin` },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number | null>(null);
  const execCountRef = useRef(0);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const print = (out: string | string[]) => {
    const arr = Array.isArray(out) ? out : [out];
    setLines((l) => [...l, ...arr.map<Line>((t) => ({ type: "out", text: t }))]);
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    setLines((l) => [...l, { type: "in", text: raw }]);
    if (!cmd) return;
    setHistory((h) => [...h, raw]);
    setHistIdx(null);
    execCountRef.current += 1;

    if (execCountRef.current === 7) {
      toast.success("🏆 Achievement unlocked: Curious Explorer", {
        description: "You've run 7 commands in the terminal.",
      });
    }

    switch (cmd) {
      case "help":
        return print(HELP);
      case "about":
        return print([
          `Name      : ${PROFILE.name}`,
          `Role      : Software Developer · AI Enthusiast`,
          `Location  : ${PROFILE.location}`,
          `CGPA      : ${PROFILE.cgpa}`,
          `Mission   : ${PROFILE.tagline}`,
        ]);
      case "skills":
        return print(SKILL_GROUPS.map((g) => `${g.title.padEnd(10)}: ${g.items.join(", ")}`));
      case "projects":
        return print(PROJECTS.map((p) => `• ${p.name}  [alias: ${p.alias}]`));
      case "resume":
        window.open(PROFILE.resumeUrl, "_blank");
        return print("Opening resume.pdf …");
      case "github":
        window.open(PROFILE.github, "_blank");
        return print("Launching GitHub …");
      case "linkedin":
        window.open(PROFILE.linkedin, "_blank");
        return print("Launching LinkedIn …");
      case "contact":
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        return print(`Scroll to contact · or email ${PROFILE.email}`);
      case "whoami":
        return print(`${PROFILE.name} — building AI-powered web experiences.`);
      case "education":
        return print(["B.E. Computer Engineering", `CGPA: ${PROFILE.cgpa}`, `Location: ${PROFILE.location}`]);
      case "experience":
        return print([
          "• AI-Powered Retail Analytics",
          "• Insurance Premium Prediction API (FastAPI)",
          "• Patient Management REST API (FastAPI + MySQL)",
          "• Netflix UI Clone",
        ]);
      case "theme": {
        const themes = ["midnight", "cyber", "royal", "neon"] as const;
        const cur = (document.documentElement.dataset.theme || "midnight") as (typeof themes)[number];
        const next = themes[(themes.indexOf(cur) + 1) % themes.length];
        document.documentElement.dataset.theme = next === "midnight" ? "" : next;
        window.localStorage.setItem("sp.theme", next);
        return print(`Theme → ${next}`);
      }
      case "matrix":
        return print(["Wake up, Neo…", "The Matrix has you…", "Follow the white rabbit. 🐇"]);
      case "coffee":
        return print(["brewing ☕", "  ( ( (", "   ) ) )", "  .____.", "  |    |]", "  \\____/"]);
      case "fortune":
        return print(`🥠  ${FORTUNES[Math.floor(Math.random() * FORTUNES.length)]}`);
      case "sudo hire":
        toast.success("Permission granted. Welcome aboard 🚀");
        return print(["[sudo] password for recruiter: ********", "Permission granted.", "Welcome aboard 🚀"]);
      case "clear":
        return setLines([]);
      default: {
        const p = PROJECTS.find((x) => x.alias === cmd || x.id === cmd);
        if (p) {
          return print([
            `▶ ${p.name}`,
            `  ${p.tagline}`,
            `  Stack: ${p.tech.join(", ")}`,
            `  Repo : ${p.github}`,
          ]);
        }
        return print(`command not found: ${cmd}  ·  try 'help'`);
      }
    }
  };

  return (
    <div className="glass relative rounded-3xl p-3 shadow-elegant sm:p-4" data-cursor data-cursor-label="terminal">
      <div className="flex items-center justify-between px-2 pb-2">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-destructive/80" />
          <span className="size-3 rounded-full bg-amber-400/80" />
          <span className="size-3 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">bash · interactive</span>
      </div>
      <div
        ref={scrollerRef}
        className="h-44 overflow-y-auto rounded-2xl border border-border/60 bg-background/70 p-3 font-mono text-[12px] leading-relaxed sm:text-[13px]"
      >
        {lines.map((l, i) => (
          <div key={i} className={l.type === "in" ? "text-foreground" : "whitespace-pre-wrap text-muted-foreground"}>
            {l.type === "in" ? (
              <>
                <span className="text-primary">shivam@portfolio</span>
                <span className="text-muted-foreground">:~$ </span>
                {l.text}
              </>
            ) : (
              l.text
            )}
          </div>
        ))}
      </div>
      <form
        className="mt-2 flex items-center gap-2 rounded-2xl border border-border/60 bg-background/70 px-3 py-2 font-mono text-[12px] sm:text-[13px]"
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
          setInput("");
        }}
      >
        <span className="text-primary">shivam@portfolio</span>
        <span className="text-muted-foreground">:~$</span>
        <input
          aria-label="Terminal input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" && history.length) {
              e.preventDefault();
              const next = histIdx === null ? history.length - 1 : Math.max(0, histIdx - 1);
              setHistIdx(next);
              setInput(history[next]);
            } else if (e.key === "ArrowDown" && histIdx !== null) {
              e.preventDefault();
              const next = histIdx + 1;
              if (next >= history.length) {
                setHistIdx(null);
                setInput("");
              } else {
                setHistIdx(next);
                setInput(history[next]);
              }
            }
          }}
          className="flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/60"
          placeholder="type a command…"
          spellCheck={false}
          autoComplete="off"
        />
      </form>
    </div>
  );
}
