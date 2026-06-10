import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, FileText, Mail, Sparkles, Github } from "lucide-react";
const avatar = "/hema-photo.jpeg";
import { Particles } from "./Particles";

const ROLES = [
  "Aspiring Software Engineer",
  "CSE Student",
  "AI Enthusiast",
  "Problem Solver",
];

function useTypewriter(words: string[], speed = 80, pause = 1400) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const t = setTimeout(
      () => {
        if (!deleting) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length) setTimeout(() => setDeleting(true), pause);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDeleting(false);
            setIndex((i) => (i + 1) % words.length);
          }
        }
      },
      deleting ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section id="top" className="relative isolate overflow-hidden pb-24 pt-36 md:pt-44">
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="absolute inset-0 -z-10 grid-bg" />
      <div className="absolute inset-0 -z-10 opacity-50">
        <Particles count={50} />
      </div>

      <div className="pointer-events-none absolute -left-32 top-40 -z-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-32 top-20 -z-10 h-80 w-80 rounded-full bg-accent/20 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to internships & opportunities
            <Sparkles className="h-3 w-3 text-accent" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            <span className="text-gradient">Hi, I'm Hemapriya.</span>
            <br />
            <span className="text-gradient-brand animate-gradient">
              I build intelligent
            </span>
            <br />
            <span className="text-foreground/90">software.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 flex items-center gap-2 font-mono text-base text-muted-foreground sm:text-lg"
          >
            <span className="text-accent">{">"}</span>
            <span className="text-foreground/80">{typed}</span>
            <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-accent" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Building intelligent software solutions with creativity, cloud technologies,
            and AI-driven innovation. Computer Science Engineering student at Sri Eshwar
            College of Engineering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
            >
              View Projects
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="/Hemapriya_K_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 rounded-full glass-strong px-6 py-3 text-sm font-medium text-foreground transition-all hover:bg-white/10 hover:scale-[1.03]"
            >
              <FileText className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
            <a
              href="https://github.com/hemapriyak2025cse"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-6"
          >
            {[
              { k: "8.45", v: "CGPA" },
              { k: "2", v: "Projects" },
              { k: "4+", v: "Certifications" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-2xl font-bold text-gradient-brand">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {s.v}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-primary opacity-40 blur-3xl" />
          <div className="relative aspect-square overflow-hidden rounded-[2rem] glass-strong p-2 shadow-elevated">
            <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
              <img
                src={avatar}
                alt="Portrait of Hemapriya K, software engineer and AI enthusiast"
                width={768}
                height={768}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-accent/20" />
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -left-6 top-10 rounded-2xl glass-strong px-3 py-2 text-xs font-mono shadow-soft"
          >
            <span className="text-accent">{"<"}</span>
            <span className="text-foreground">AI</span>
            <span className="text-accent">{"/>"}</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
            className="absolute -right-4 bottom-16 rounded-2xl glass-strong px-3 py-2 text-xs font-mono shadow-soft"
          >
            <span className="text-secondary">def</span>{" "}
            <span className="text-foreground">solve()</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}
            className="absolute -bottom-4 left-10 rounded-2xl glass-strong px-3 py-2 text-xs shadow-soft"
          >
            ☁️ Cloud + AI
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
