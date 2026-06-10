import { motion } from "framer-motion";
import { GitBranch, Star, GitCommit, Github } from "lucide-react";
import { Section } from "./Section";

const GITHUB = "https://github.com/hemapriyak2025cse";

const stats = [
  { icon: GitCommit, label: "Commits this year", value: "120+" },
  { icon: GitBranch, label: "Active branches", value: "12+" },
  { icon: Star, label: "Project stars", value: "10+" },
  { icon: Github, label: "Public repos", value: "8+" },
];

const langs = [
  { name: "JavaScript", pct: 34, color: "oklch(0.85 0.18 90)" },
  { name: "HTML/CSS", pct: 30, color: "oklch(0.66 0.22 305)" },
  { name: "Python", pct: 22, color: "oklch(0.74 0.14 210)" },
  { name: "Java", pct: 10, color: "oklch(0.66 0.19 285)" },
  { name: "Other", pct: 4, color: "oklch(0.7 0.05 260)" },
];

const weeks = Array.from({ length: 26 }, (_, w) =>
  Array.from({ length: 7 }, () => {
    const r = Math.random();
    if (r < 0.45) return 0;
    if (r < 0.72) return 1;
    if (r < 0.88) return 2;
    if (r < 0.97) return 3;
    return 4;
  }),
);

const cell = ["bg-white/[0.04]", "bg-primary/30", "bg-primary/55", "bg-primary/80", "bg-accent"];

export function GitHubStats() {
  return (
    <Section
      id="github"
      eyebrow="On GitHub"
      title={
        <>
          Built in <span className="text-gradient-brand">public</span>.
        </>
      }
      description="A look at how I show up in code — contributions, languages, and the repos I keep coming back to."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl glass-strong p-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold">Contribution graph</h3>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline">
              @hemapriyak2025cse
            </a>
          </div>
          <div className="mt-5 grid grid-flow-col auto-cols-min gap-1 overflow-x-auto">
            {weeks.map((week, wi) => (
              <div key={wi} className="grid grid-rows-7 gap-1">
                {week.map((v, di) => (
                  <motion.div
                    key={di}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: (wi + di) * 0.005 }}
                    className={`h-3 w-3 rounded-[3px] ${cell[v]}`}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-end gap-2 text-[10px] text-muted-foreground">
            Less
            {cell.map((c, i) => (
              <span key={i} className={`h-3 w-3 rounded-[3px] ${c}`} />
            ))}
            More
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl glass p-3">
                <s.icon className="h-4 w-4 text-accent" />
                <p className="mt-2 font-display text-xl font-bold">{s.value}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl glass-strong p-6"
        >
          <h3 className="font-display text-lg font-semibold">Most used languages</h3>
          <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full">
            {langs.map((l) => (
              <div key={l.name} style={{ width: `${l.pct}%`, background: l.color }} />
            ))}
          </div>
          <ul className="mt-5 space-y-2.5">
            {langs.map((l) => (
              <li key={l.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.color }} />
                  {l.name}
                </span>
                <span className="font-mono text-xs text-muted-foreground">{l.pct}%</span>
              </li>
            ))}
          </ul>

          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
          >
            <Github className="h-3.5 w-3.5" />
            Visit my GitHub
          </a>
        </motion.div>
      </div>
    </Section>
  );
}
