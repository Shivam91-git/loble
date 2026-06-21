"use client";
import { motion } from "motion/react";
import { JOURNEY_TIMELINE } from "@/lib/portfolio-data";
import { SectionHead } from "./About";

export function Journey() {
  return (
    <section id="journey" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHead eyebrow="Journey" title="Learning, year over year" sub="Compounding skills, one focused chapter at a time." />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {JOURNEY_TIMELINE.map((j, i) => (
          <motion.div
            key={j.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="glass relative overflow-hidden rounded-2xl p-5"
          >
            <span className="font-mono text-xs text-primary">{j.year}</span>
            <h3 className="mt-2 font-display text-lg font-semibold">{j.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{j.desc}</p>
            <span aria-hidden className="absolute -right-8 -top-8 size-24 rounded-full bg-primary/15 blur-2xl" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
