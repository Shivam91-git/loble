"use client";
import { motion } from "motion/react";
import { ORBIT_TECH, SKILL_GROUPS } from "@/lib/portfolio-data";
import { SectionHead } from "./About";
import { useReducedMotionPref } from "@/lib/portfolio-providers";

export function Skills() {
  const reduced = useReducedMotionPref();
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <SectionHead eyebrow="Skills" title="Tools of the trade" sub="A focused, growing toolkit — chosen for shipping." />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        {/* Tech orbit */}
        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle,oklch(0.68_0.18_255/0.15),transparent_60%)]" />
          {[0.55, 0.78, 1].map((r, ringIdx) => (
            <div
              key={ringIdx}
              aria-hidden
              className="absolute left-1/2 top-1/2 rounded-full border border-border/40"
              style={{
                width: `${r * 100}%`,
                height: `${r * 100}%`,
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}

          <div className="absolute left-1/2 top-1/2 flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-display text-2xl font-bold text-primary-foreground shadow-glow">
            SP
          </div>

          {ORBIT_TECH.map((tech, i) => {
            const angle = (i / ORBIT_TECH.length) * Math.PI * 2;
            const ring = i % 2 === 0 ? 38 : 46;
            const x = 50 + Math.cos(angle) * ring;
            const y = 50 + Math.sin(angle) * ring;
            return (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
                animate={reduced ? {} : { y: [0, -6, 0] }}
                style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                {...(!reduced && {
                  transition: {
                    delay: 0.05 * i,
                    duration: 4 + (i % 3),
                    repeat: Infinity,
                    repeatType: "mirror" as const,
                  },
                })}
                className="absolute rounded-full border border-border/60 bg-card/80 px-3 py-1.5 font-mono text-xs text-foreground backdrop-blur"
                data-cursor
                data-cursor-label={tech.toLowerCase()}
              >
                {tech}
              </motion.div>
            );
          })}
        </div>

        {/* Skill groups */}
        <div className="grid gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="glass rounded-2xl p-5"
            >
              <div className="font-mono text-xs uppercase tracking-wider text-primary">{g.title}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-full border border-border/70 bg-background/60 px-3 py-1 text-xs text-foreground transition hover:border-primary/60 hover:text-primary"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
