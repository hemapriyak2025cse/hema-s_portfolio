import { motion } from "framer-motion";
import { Award, BadgeCheck, Trophy, Cpu } from "lucide-react";
import { Section } from "./Section";

const certs = [
  { icon: BadgeCheck, title: "NPTEL Python Programming", body: "Earned 90% in the NPTEL programming certification course.", year: "2024" },
  { icon: Cpu, title: "Mastering Data Structures using C & C++", body: "In-depth DSA program covering arrays, trees, graphs, and algorithm design.", year: "2024" },
  { icon: Award, title: "Python using AI", body: "Applied Python for AI workflows, automation, and ML fundamentals.", year: "2024" },
  { icon: Trophy, title: "C Programming for Beginners", body: "Foundational C programming course covering core language concepts.", year: "2023" },
];

export function Certifications() {
  return (
    <Section
      id="certs"
      eyebrow="Certifications"
      title={
        <>
          Always <span className="text-gradient-brand">learning</span>.
        </>
      }
      description="A snapshot of the programs and credentials that have shaped how I build."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl glass p-6 transition-all hover:shadow-glow"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-primary opacity-20 blur-3xl transition-opacity group-hover:opacity-40" />
            <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
              <c.icon className="h-5 w-5" />
            </span>
            <p className="mt-4 text-[10px] font-mono uppercase tracking-wider text-accent">{c.year}</p>
            <h3 className="mt-1 font-display text-base font-semibold">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
