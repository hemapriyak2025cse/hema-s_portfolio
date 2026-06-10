import { motion } from "framer-motion";
import { Section } from "./Section";

const skills = [
  { name: "HTML", level: 90, group: "Web", icon: "</>" },
  { name: "CSS", level: 90, group: "Web", icon: "✦" },
  { name: "JavaScript", level: 75, group: "Web", icon: "𝙅𝙎" },
  { name: "MySQL", level: 75, group: "Database", icon: "⛁" },
  { name: "Git & GitHub", level: 75, group: "Tooling", icon: "⎇" },
  { name: "Python", level: 65, group: "Languages", icon: "🐍" },
  { name: "Java", level: 60, group: "Languages", icon: "☕" },
  { name: "Django", level: 60, group: "Frameworks", icon: "◆" },
  { name: "MongoDB", level: 60, group: "Database", icon: "🍃" },
];

const stacks = [
  { title: "Programming Languages", items: ["C", "C++", "Java", "Python"] },
  { title: "Web Development", items: ["HTML", "CSS", "JavaScript", "Django"] },
  { title: "Databases", items: ["MySQL", "MongoDB", "Firebase"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Canva", "Figma"] },
  { title: "Core Concepts", items: ["DSA", "OOP", "REST APIs", "Cloud Computing", "AI Fundamentals"] },
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          The <span className="text-gradient-brand">tools</span> I build with.
        </>
      }
      description="A growing full-stack toolkit, with strong foundations in software engineering, databases, and AI."
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
        {skills.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.04 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl glass p-5 transition-all hover:shadow-glow"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-card text-lg">
                {s.icon}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                {s.group}
              </span>
            </div>
            <h3 className="mt-4 font-display text-base font-semibold">{s.name}</h3>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${s.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.1 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, oklch(0.66 0.19 285), oklch(0.66 0.22 305), oklch(0.74 0.14 210))",
                }}
              />
            </div>
            <p className="mt-2 text-right text-xs font-mono text-muted-foreground">{s.level}%</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stacks.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="rounded-2xl glass-strong p-5"
          >
            <p className="text-[10px] uppercase tracking-wider text-accent">{s.title}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {s.items.map((it) => (
                <span
                  key={it}
                  className="rounded-full border border-border bg-white/5 px-2.5 py-1 text-[11px] font-mono text-foreground/80"
                >
                  {it}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
