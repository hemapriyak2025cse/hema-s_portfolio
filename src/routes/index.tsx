import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { Experience } from "@/components/portfolio/Experience";
import { GitHubStats } from "@/components/portfolio/GitHubStats";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { CursorGlow } from "@/components/portfolio/CursorGlow";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { LoadingScreen } from "@/components/portfolio/LoadingScreen";
import { AIAssistant } from "@/components/portfolio/AIAssistant";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hemapriya K — Aspiring Software Engineer & AI Enthusiast" },
      {
        name: "description",
        content:
          "Portfolio of Hemapriya K, a Computer Science Engineering student and AI enthusiast building intelligent software with cloud, AI, and modern web tech.",
      },
      { property: "og:title", content: "Hemapriya K — Aspiring Software Engineer & AI Enthusiast" },
      {
        property: "og:description",
        content:
          "Portfolio of Hemapriya K — CSE student, AI enthusiast, and creator of the Smart City Data Hub.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen">
      <LoadingScreen />
      <CursorGlow />
      <Toaster theme="dark" position="bottom-right" />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Experience />
      <GitHubStats />
      <Contact />
      <Footer />
      <BackToTop />
      <AIAssistant />
    </main>
  );
}
