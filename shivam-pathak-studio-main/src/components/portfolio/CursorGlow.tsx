"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotionPref } from "@/lib/portfolio-providers";

export function CursorGlow() {
  const reduced = useReducedMotionPref();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.body.classList.add("has-custom-cursor");
    let rx = 0, ry = 0, x = 0, y = 0;
    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      const cursorHint = target?.closest<HTMLElement>("[data-cursor]");
      if (cursorHint) {
        setLabel(cursorHint.dataset.cursorLabel ?? null);
        setHovering(true);
      } else {
        setLabel(null);
        setHovering(false);
      }
    };
    let raf = 0;
    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx - 24}px, ${ry - 24}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-2 w-2 rounded-full bg-primary md:block"
        style={{ boxShadow: "0 0 16px var(--glow)" }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-12 w-12 rounded-full border border-primary/60 transition-[width,height,opacity] duration-200 md:block"
        style={{
          opacity: hovering ? 1 : 0.6,
          width: hovering ? 64 : 48,
          height: hovering ? 64 : 48,
          boxShadow: "0 0 40px color-mix(in oklab, var(--glow) 40%, transparent)",
        }}
      >
        {label ? (
          <span className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-card/90 px-2 py-1 font-mono text-[10px] text-primary backdrop-blur">
            {label}
          </span>
        ) : null}
      </div>
    </>
  );
}
