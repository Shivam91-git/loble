"use client";
import { motion } from "motion/react";
import { ABOUT_TIMELINE } from "@/lib/portfolio-data";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHead eyebrow="About" title="Engineer in the making" sub="A short timeline of what shapes how I build." />
      <div className="relative mt-14">
        <div aria-hidden className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/40 via-accent/40 to-transparent sm:left-1/2" />
        <ol className="space-y-10">
          {ABOUT_TIMELINE.map((item, i) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`relative grid grid-cols-[2rem_1fr] gap-4 sm:grid-cols-2 sm:gap-12 ${
                i % 2 ? "sm:[&>article]:col-start-2" : ""
              }`}
            >
              <span className="relative z-10 mt-1 inline-flex size-8 items-center justify-center rounded-full border border-primary/60 bg-background font-mono text-xs text-primary shadow-glow sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <article className="glass rounded-2xl p-5 sm:p-6">
                <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base">{item.desc}</p>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="text-center">
      <span className="inline-block rounded-full border border-border/60 bg-card/40 px-3 py-1 font-mono text-xs text-primary backdrop-blur">
        // {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-tight text-foreground">
        {title}
      </h2>
      {sub ? <p className="mx-auto mt-3 max-w-2xl text-balance text-muted-foreground">{sub}</p> : null}
    </div>
  );
}
