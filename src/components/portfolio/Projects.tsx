import { motion } from "framer-motion";
import { ArrowUpRight, Github, Sparkles, Mic, MapPin, BarChart3, Brain, Bell } from "lucide-react";
import { Section } from "./Section";

const GITHUB = "https://github.com/hemapriyak2025cse";

const features = [
  { icon: Bell, label: "Citizen complaint registration" },
  { icon: Mic, label: "Voice recognition submission" },
  { icon: MapPin, label: "Auto location & GPS tracking" },
  { icon: BarChart3, label: "Area-wise analytics dashboard" },
  { icon: Brain, label: "AI-powered recommendations" },
  { icon: Sparkles, label: "Real-time admin dashboard" },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Work"
      title={
        <>
          Projects I'm <span className="text-gradient-brand">proud</span> of.
        </>
      }
      description="Real things I've designed and built — from a flagship civic-tech platform to a focused frontend explorer."
    >
      {/* Flagship case study */}
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7 }}
        className="group relative overflow-hidden rounded-3xl glass-strong"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
          {/* Visual */}
          <div className="relative h-72 overflow-hidden lg:h-auto">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/40" />
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-accent/30 blur-3xl animate-blob" />
            <div className="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-primary/30 blur-3xl animate-blob" style={{ animationDelay: "-4s" }} />

            {/* Architecture mock */}
            <div className="absolute inset-0 grid place-items-center p-8">
              <div className="w-full max-w-sm space-y-3">
                {[
                  { l: "Citizen App", c: "from-accent to-primary" },
                  { l: "Cloud Functions (Firebase)", c: "from-primary to-secondary" },
                  { l: "AI Recommendation Engine", c: "from-secondary to-accent" },
                  { l: "Admin Dashboard", c: "from-accent to-secondary" },
                ].map((b, i) => (
                  <motion.div
                    key={b.l}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className={`rounded-2xl bg-gradient-to-r ${b.c} p-[1px]`}
                  >
                    <div className="rounded-2xl bg-background/70 px-4 py-3 backdrop-blur">
                      <p className="text-xs font-mono text-foreground/90">{b.l}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-wider text-foreground/80">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Flagship · In Development
            </div>
          </div>

          {/* Content */}
          <div className="p-8 lg:p-10">
            <p className="text-xs font-mono uppercase tracking-wider text-accent">AI · Civic Tech · Cloud</p>
            <h3 className="mt-2 font-display text-3xl font-bold leading-tight md:text-4xl">
              Smart City Data Hub
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              A cloud-based smart city management platform that improves citizen engagement
              and city issue resolution through real-time data handling and AI-assisted
              decision support.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {features.map((f) => (
                <div key={f.label} className="flex items-center gap-2.5 rounded-xl glass p-3">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
                    <f.icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs text-foreground/85">{f.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {["Firebase", "Cloud Computing", "HTML", "CSS", "JavaScript"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] font-mono text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                View on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                Currently under development
              </span>
            </div>
          </div>
        </div>
      </motion.article>

      {/* Project 2 */}
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        whileHover={{ y: -6 }}
        className="group relative mt-8 grid grid-cols-1 overflow-hidden rounded-3xl glass-strong transition-all hover:shadow-elevated md:grid-cols-[1fr_1.4fr]"
      >
        <div className="relative h-52 overflow-hidden md:h-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/40 via-primary/30 to-secondary/40" />
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-display text-7xl font-bold tracking-tighter text-white/20">02</span>
          </div>
          <div className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-wider text-foreground/80">
            Frontend · Responsive
          </div>
        </div>
        <div className="p-8">
          <h3 className="font-display text-2xl font-semibold">Food Explorer</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            A responsive frontend web application that lets users browse food categories
            and discover dishes across different cities through an intuitive, visually
            appealing interface.
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {[
              "Category-based browsing",
              "City-based filtering",
              "Responsive design",
              "Interactive modern UI",
            ].map((b) => (
              <li key={b} className="flex items-start gap-2 text-xs text-muted-foreground">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {["HTML", "CSS", "JavaScript"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-border bg-white/5 px-2.5 py-0.5 text-[10px] font-mono text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-6">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              <Github className="h-3.5 w-3.5" />
              View Code
            </a>
          </div>
        </div>
      </motion.article>
    </Section>
  );
}
