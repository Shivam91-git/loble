"use client";
import { motion } from "motion/react";
import { CERTIFICATES } from "@/lib/portfolio-data";
import { SectionHead } from "./About";
import { Award } from "lucide-react";

export function Certificates() {
  return (
    <section id="certificates" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHead eyebrow="Certificates" title="Continuous learning" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATES.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="glass group relative overflow-hidden rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 text-primary">
              <Award className="size-4" />
              <span className="font-mono text-[11px] uppercase tracking-wider">{c.issuer}</span>
            </div>
            <h3 className="mt-2 font-display text-base font-semibold text-foreground">{c.name}</h3>
            <span aria-hidden className="absolute -bottom-6 -right-6 size-24 rounded-full bg-accent/20 blur-2xl transition group-hover:bg-accent/30" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function BlogPlaceholder() {
  return (
    <section id="blog" className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHead eyebrow="Insights" title="Coming soon" sub="A small writing space about AI, APIs and the craft of shipping." />
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {["On building APIs that age well", "What I learned shipping my first ML model", "Notes on premium frontend craft"].map((t, i) => (
          <div key={t} className="glass rounded-2xl p-5">
            <span className="font-mono text-xs text-primary">draft · 2026</span>
            <h3 className="mt-2 font-display text-base font-semibold">{t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">Coming soon.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
