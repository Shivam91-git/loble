"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionPref } from "@/lib/portfolio-providers";

const STEPS = ["Initializing…", "Loading components…", "Connecting GitHub…", "Launching Portfolio…"];

export function LoadingScreen() {
  const reduced = useReducedMotionPref();
  const [done, setDone] = useState(false);
  const [step, setStep] = useState(0);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      return;
    }
    const stepTimer = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 500);
    let raf = 0;
    const start = performance.now();
    const dur = 2100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      clearInterval(stepTimer);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
          aria-hidden
        >
          <div className="w-full max-w-sm px-6">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent font-display text-lg font-bold text-primary-foreground">
                SP
              </div>
              <div>
                <div className="font-display text-base font-semibold">Shivam Pathak</div>
                <div className="font-mono text-[11px] text-muted-foreground">{STEPS[step]}</div>
              </div>
            </div>
            <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-card">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-2 text-right font-mono text-[11px] text-muted-foreground">{pct}%</div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
