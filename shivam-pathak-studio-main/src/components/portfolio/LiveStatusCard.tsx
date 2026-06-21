"use client";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

export function LiveStatusCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass fixed right-4 top-20 z-[60] hidden items-center gap-3 rounded-2xl px-3 py-2 text-xs shadow-elegant lg:flex"
      role="status"
      aria-label="Availability"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </span>
      <div className="leading-tight">
        <div className="font-medium text-foreground">🟢 {PROFILE.status}</div>
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <MapPin className="size-3" /> {PROFILE.location} · {PROFILE.responseTime}
        </div>
      </div>
    </motion.div>
  );
}
