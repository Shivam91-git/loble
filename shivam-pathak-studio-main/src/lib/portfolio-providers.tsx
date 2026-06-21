import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type AccentTheme = "midnight" | "cyber" | "royal" | "neon";
export type Mode = "recruiter" | "developer";

type Ctx = {
  theme: AccentTheme;
  setTheme: (t: AccentTheme) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  commandOpen: boolean;
  setCommandOpen: (b: boolean) => void;
};

const PortfolioCtx = createContext<Ctx | null>(null);

export function PortfolioProviders({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<AccentTheme>("midnight");
  const [mode, setModeState] = useState<Mode>("recruiter");
  const [commandOpen, setCommandOpen] = useState(false);

  // Hydrate from localStorage (client only)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const t = (window.localStorage.getItem("sp.theme") as AccentTheme | null) ?? "midnight";
    const m = (window.localStorage.getItem("sp.mode") as Mode | null) ?? "recruiter";
    setThemeState(t);
    setModeState(m);
    document.documentElement.dataset.theme = t === "midnight" ? "" : t;
  }, []);

  const setTheme = (t: AccentTheme) => {
    setThemeState(t);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("sp.theme", t);
      document.documentElement.dataset.theme = t === "midnight" ? "" : t;
    }
  };

  const setMode = (m: Mode) => {
    setModeState(m);
    if (typeof window !== "undefined") window.localStorage.setItem("sp.mode", m);
  };

  // Cmd/Ctrl + K toggles palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <PortfolioCtx.Provider value={{ theme, setTheme, mode, setMode, commandOpen, setCommandOpen }}>
      {children}
    </PortfolioCtx.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioCtx);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProviders");
  return ctx;
}

export function useReducedMotionPref() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}
