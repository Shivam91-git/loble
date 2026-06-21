import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { AchievementCounters } from "@/components/portfolio/AchievementCounters";
import { Journey } from "@/components/portfolio/Journey";
import { Certificates, BlogPlaceholder } from "@/components/portfolio/Certificates";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Navbar } from "@/components/portfolio/Navbar";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { CursorGlow } from "@/components/portfolio/CursorGlow";
import { ParticleField, GradientBlobs } from "@/components/portfolio/ParticleField";
import { LiveStatusCard } from "@/components/portfolio/LiveStatusCard";
import { FloatingDock } from "@/components/portfolio/FloatingDock";
import { RecruiterQuickView } from "@/components/portfolio/RecruiterQuickView";
import { LoadingScreen } from "@/components/portfolio/LoadingScreen";
import { usePortfolio } from "@/lib/portfolio-providers";

const CommandPalette = lazy(() =>
  import("@/components/portfolio/CommandPalette").then((m) => ({ default: m.CommandPalette })),
);
const GithubShowcase = lazy(() =>
  import("@/components/portfolio/GithubShowcase").then((m) => ({ default: m.GithubShowcase })),
);
const AssistantFAB = lazy(() =>
  import("@/components/portfolio/AssistantFAB").then((m) => ({ default: m.AssistantFAB })),
);

const TITLE = "Shivam Pathak — Software Developer & AI Enthusiast";
const DESC =
  "Computer Engineering student building AI-powered applications, FastAPI services, and modern web experiences.";
const OG_IMAGE = "/og-image.jpg";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shivam Pathak",
  jobTitle: "Software Developer",
  description: DESC,
  url: "/",
  sameAs: ["https://github.com/shivampathak91", "https://www.linkedin.com/in/shivam-pathak91"],
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "Shivam Pathak, software developer, AI, FastAPI, Python, portfolio, Mumbai" },
      { name: "author", content: "Shivam Pathak" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(JSON_LD),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { mode } = usePortfolio();

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-background text-foreground">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <GradientBlobs />
        <ParticleField density={50} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.18_0.05_265),transparent_60%)]" />
      </div>

      <LoadingScreen />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
      <LiveStatusCard />
      <RecruiterQuickView visible={mode === "recruiter"} />

      <main id="main">
        <Hero />

        {mode === "recruiter" ? (
          <>
            <AchievementCounters />
            <About />
            <Projects />
            <Suspense fallback={null}><GithubShowcase /></Suspense>
            <Skills />
            <Certificates />
            <Journey />
            <BlogPlaceholder />
            <Contact />
          </>
        ) : (
          <>
            <About />
            <Skills />
            <Projects />
            <Suspense fallback={null}><GithubShowcase /></Suspense>
            <AchievementCounters />
            <Journey />
            <Certificates />
            <BlogPlaceholder />
            <Contact />
          </>
        )}
      </main>

      <Footer />
      <FloatingDock />
      <Suspense fallback={null}>
        <AssistantFAB />
        <CommandPalette />
      </Suspense>
    </div>
  );
}
