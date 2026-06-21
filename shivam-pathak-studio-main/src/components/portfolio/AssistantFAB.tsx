"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageSquare, X, Send } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

type Msg = { role: "user" | "ai"; text: string };

const seed = `Hi — I'm Shivam's portfolio assistant. Ask me about FastAPI, InsightX, my skills, or how to get in touch.`;

function answer(prompt: string, mem: { last?: string }): { reply: string; topic?: string } {
  const p = prompt.toLowerCase();
  if (/fastapi|api/.test(p)) {
    return {
      topic: "fastapi",
      reply:
        "FastAPI is Shivam's go-to for production APIs. He's shipped two: the Insurance Premium Prediction API (FastAPI + Pydantic + Sklearn) and the Patient Management REST API (FastAPI + MySQL with CRUD, filtering and sorting). Pattern he uses: Client → Pydantic Guard → FastAPI Router → Service → ML/DB → JSON.",
    };
  }
  if (/insightx|retail|analytics/.test(p)) {
    return {
      topic: "insightx",
      reply:
        "InsightX (AI-Powered Retail Analytics) is an end-to-end pipeline: Pandas ETL → Scikit-Learn forecasting + clustering → Streamlit BI dashboard. It reduced manual reporting work by ~70% and surfaced 3 new customer cohorts.",
    };
  }
  if (/skill|stack|tech/.test(p)) {
    return {
      topic: "skills",
      reply:
        "Core stack: Python, SQL, FastAPI, MySQL, Pandas, NumPy, Scikit-Learn, Matplotlib, Streamlit, Git/GitHub, VS Code & Colab. Web fundamentals: HTML/CSS.",
    };
  }
  if (/(tech|stack|tools).*(it|that|previous|project)/.test(p) && mem.last === "insightx") {
    return { reply: "InsightX uses Python, Pandas, Scikit-Learn and Streamlit." };
  }
  if (/contact|email|reach|hire/.test(p)) {
    return {
      reply: `Email ${PROFILE.email} or use the form at the bottom of the page. He replies within 24 hrs.`,
    };
  }
  if (/project|work|portfolio/.test(p)) {
    return {
      reply:
        "Four featured projects: AI-Powered Retail Analytics, Insurance Premium Prediction API, Patient Management REST API, and a Netflix UI Clone. Scroll to 'Featured Projects' for case studies.",
    };
  }
  if (/who|about|you/.test(p)) {
    return {
      reply: `${PROFILE.name} — Computer Engineering student (CGPA ${PROFILE.cgpa}) from ${PROFILE.location}, focused on AI-powered apps and clean APIs.`,
    };
  }
  return {
    reply:
      "Try asking about FastAPI, InsightX, my skills, projects, or contact details. (I remember the last topic so you can ask follow-ups.)",
  };
}

export function AssistantFAB() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "ai", text: seed }]);
  const [input, setInput] = useState("");
  const memRef = useRef<{ last?: string }>({});
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setTimeout(() => {
      const { reply, topic } = answer(text, memRef.current);
      if (topic) memRef.current.last = topic;
      setMsgs((m) => [...m, { role: "ai", text: reply }]);
    }, 350);
    setInput("");
  };

  return (
    <>
      <button
        aria-label="Open AI assistant"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-[80] inline-flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-glow transition hover:scale-105"
        data-cursor
        data-cursor-label="ai"
      >
        {open ? <X className="size-5" /> : <MessageSquare className="size-5" />}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Portfolio assistant"
            className="glass-strong fixed bottom-24 right-4 z-[80] flex h-[min(70vh,520px)] w-[min(92vw,380px)] flex-col rounded-3xl p-3 shadow-elegant"
          >
            <div className="flex items-center gap-2 px-2 pb-2">
              <div className="size-8 rounded-full bg-gradient-to-br from-primary to-accent" />
              <div>
                <div className="text-sm font-semibold">Portfolio AI</div>
                <div className="text-[11px] text-muted-foreground">Ask about projects, stack, contact…</div>
              </div>
            </div>
            <div ref={scrollerRef} className="flex-1 space-y-2 overflow-y-auto rounded-2xl border border-border/60 bg-background/60 p-3 text-sm">
              {msgs.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[85%] rounded-2xl bg-primary px-3 py-2 text-primary-foreground"
                        : "max-w-[90%] text-foreground/90"
                    }
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="mt-2 flex items-center gap-2 rounded-2xl border border-border/60 bg-background/60 px-3 py-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything…"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
                aria-label="Message"
              />
              <button type="submit" className="rounded-full bg-primary p-2 text-primary-foreground" aria-label="Send">
                <Send className="size-4" />
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
