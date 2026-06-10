import { motion } from "framer-motion";
import { GraduationCap, School, BookOpen } from "lucide-react";
import { Section } from "./Section";

const timeline = [
  {
    icon: GraduationCap,
    year: "2025 — 2029",
    title: "B.E. Computer Science & Engineering",
    org: "Sri Eshwar College of Engineering",
    body: "Pursuing CSE with a focus on software development, AI, and cloud computing.",
    score: "CGPA: 8.45",
  },
  {
    icon: School,
    year: "2024 — 2025",
    title: "Higher Secondary (HSC)",
    org: "Government Model School",
    body: "Completed higher secondary with a strong foundation in mathematics and science.",
    score: "Score: 93.5%",
  },
  {
    icon: BookOpen,
    year: "2022 — 2023",
    title: "SSLC",
    org: "Government Higher Secondary School",
    body: "Built early academic strength with consistent top performance across subjects.",
    score: "Score: 97%",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          A developer who cares about <span className="text-gradient-brand">details</span>.
        </>
      }
      description="I'm Hemapriya K, a Computer Science Engineering student passionate about software development, AI, cloud computing, and problem solving. I love building real-world applications that solve practical challenges while continuously learning emerging technologies."
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.4fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div className="rounded-3xl glass-strong p-6">
            <p className="text-sm uppercase tracking-wider text-muted-foreground">Career objective</p>
            <p className="mt-3 leading-relaxed text-foreground/90">
              To become a Software Engineer and contribute to impactful software products
              that improve people's lives — blending solid engineering, clean design, and
              useful intelligence.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { k: "Focus", v: "SDE + AI" },
              { k: "Location", v: "Coimbatore, India" },
              { k: "CGPA", v: "8.45 / 10" },
              { k: "Open to", v: "SDE Internships" },
            ].map((d) => (
              <div key={d.k} className="rounded-2xl glass p-4">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{d.k}</p>
                <p className="mt-1 text-sm font-medium">{d.v}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-40" />
          <ul className="space-y-6">
            {timeline.map((t, i) => (
              <motion.li
                key={t.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative pl-14"
              >
                <span className="absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                  <t.icon className="h-5 w-5" />
                </span>
                <div className="rounded-2xl glass p-5 transition-colors hover:bg-white/[0.07]">
                  <p className="text-xs font-mono text-accent">{t.year}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold">{t.title}</h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">{t.org}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
                  <p className="mt-2 inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-mono text-accent">
                    {t.score}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
