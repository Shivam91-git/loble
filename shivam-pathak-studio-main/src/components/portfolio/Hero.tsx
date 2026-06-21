"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROFILE, ROTATING_TITLES, ROTATING_VALUE_PROPS } from "@/lib/portfolio-data";
import { DeveloperDashboard } from "./DeveloperDashboard";
import { useReducedMotionPref } from "@/lib/portfolio-providers";
import { Terminal } from "./Terminal";

export function Hero() {
  const reduced = useReducedMotionPref();
  const [titleIdx, setTitleIdx] = useState(0);
  const [propIdx, setPropIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t1 = setInterval(() => setTitleIdx((i) => (i + 1) % ROTATING_TITLES.length), 2400);
    const t2 = setInterval(() => setPropIdx((i) => (i + 1) % ROTATING_VALUE_PROPS.length), 4000);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, [reduced]);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {PROFILE.status} · {PROFILE.location}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-foreground"
          >
            {PROFILE.name.split(" ")[0]}
            <br />
            <span className="gradient-text">{PROFILE.name.split(" ")[1]}.</span>
          </motion.h1>

          <div className="mt-5 flex h-7 items-center gap-3 text-base text-muted-foreground sm:text-lg">
            <span className="font-mono text-primary">{">"}</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={titleIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="font-mono text-foreground"
              >
                {ROTATING_TITLES[titleIdx]}
              </motion.span>
            </AnimatePresence>
            <span className="ml-1 h-4 w-[2px] animate-pulse bg-primary" aria-hidden />
          </div>

          <div className="mt-6 h-14 sm:h-10">
            <AnimatePresence mode="wait">
              <motion.p
                key={propIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-balance text-lg font-medium text-foreground/90 sm:text-xl"
              >
                {ROTATING_VALUE_PROPS[propIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-3 max-w-xl text-pretty text-sm text-muted-foreground sm:text-base">
            {PROFILE.shortBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              asChild
              data-cursor
              data-cursor-label="scroll →"
              className="shadow-glow"
            >
              <a href="#projects">
                View Projects <ArrowDown className="ml-1 size-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild data-cursor data-cursor-label="resume.pdf">
              <a href={PROFILE.resumeUrl} download>
                <Download className="mr-1 size-4" /> Resume
              </a>
            </Button>
            <Button size="icon" variant="ghost" asChild aria-label="GitHub" data-cursor data-cursor-label="git">
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                <Github className="size-5" />
              </a>
            </Button>
            <Button size="icon" variant="ghost" asChild aria-label="LinkedIn" data-cursor data-cursor-label="linkedin">
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="size-5" />
              </a>
            </Button>
          </div>
        </div>

        <div className="relative z-10 grid gap-4">
          <DeveloperDashboard />
          <Terminal />
        </div>
      </div>
    </section>
  );
}
