"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ACHIEVEMENTS } from "@/lib/portfolio-data";
import { SectionHead } from "./About";

function CountUp({ to, suffix = "", duration = 1200 }: { to: number; suffix?: string; duration?: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return (
    <span ref={ref} className="font-display text-4xl font-bold text-foreground sm:text-5xl">
      {n}
      {suffix}
    </span>
  );
}

export function AchievementCounters() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHead eyebrow="By the numbers" title="A growing track record" />
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {ACHIEVEMENTS.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass rounded-2xl p-5 text-center"
          >
            <CountUp to={a.value} suffix={a.suffix} />
            <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{a.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
