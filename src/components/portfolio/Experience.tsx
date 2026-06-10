import { motion } from "framer-motion";
import { Trophy, Code2, Sparkles, Rocket } from "lucide-react";
import { Section } from "./Section";

const items = [
  {
    icon: Trophy,
    period: "2025",
    title: "Selfie Hackathon",
    org: "Sri Eshwar College of Engineering",
    points: [
      "Built the Hackathon Hub Web Application",
      "Collaborated under time-pressure with a multidisciplinary team",
    ],
    tag: "Hackathon",
  },
  {
    icon: Code2,
    period: "2025",
    title: "Google Developer Groups TechSprint",
    org: "Software Development Challenge",
    points: [
      "Participated in the GDG TechSprint software challenge",
      "Designed and shipped a working solution within the sprint window",
    ],
    tag: "Hackathon",
  },
  {
    icon: Sparkles,
    period: "Ongoing",
    title: "Active Hackathon Participant",
    org: "Campus & Community",
    points: [
      "Regularly take part in coding contests and hackathons",
      "Strong problem-solving and rapid-prototyping skills",
    ],
    tag: "Achievement",
  },
  {
    icon: Rocket,
    period: "Ongoing",
    title: "Continuous Learner — AI & Cloud",
    org: "Self-driven",
    points: [
      "Exploring AI fundamentals, ML, and modern cloud platforms",
      "Passionate software development enthusiast",
    ],
    tag: "Achievement",
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Hackathons & Achievements"
      title={
        <>
          Where I've shown <span className="text-gradient-brand">up</span>.
        </>
      }
      description="The hackathons, sprints, and habits that are shaping how I build."
    >
      <div className="relative">
        <div className="pointer-events-none absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-40 md:left-1/2" />
        <ul className="space-y-10">
          {items.map((it, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={it.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative md:grid md:grid-cols-2 md:gap-8 ${left ? "" : "md:[&>*:first-child]:col-start-2"}`}
              >
                <span className="absolute left-4 top-2 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full bg-gradient-primary text-primary-foreground ring-4 ring-background md:left-1/2">
                  <it.icon className="h-3.5 w-3.5" />
                </span>
                <div className={`pl-12 md:pl-0 ${left ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <div className="inline-flex rounded-full glass px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-accent">
                    {it.tag} · {it.period}
                  </div>
                  <div className="mt-3 rounded-2xl glass-strong p-5">
                    <h3 className="font-display text-lg font-semibold">{it.title}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{it.org}</p>
                    <ul className={`mt-3 space-y-1.5 ${left ? "md:text-right" : ""}`}>
                      {it.points.map((p) => (
                        <li key={p} className="text-sm text-muted-foreground">— {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
