import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles } from "lucide-react";

type Msg = { role: "user" | "bot"; text: string };

const SUGGESTIONS = [
  "Tell me about Hemapriya",
  "What are her skills?",
  "Show me her projects",
  "How can I contact her?",
];

function answer(q: string): string {
  const s = q.toLowerCase();
  if (/(hi|hello|hey|hola)/.test(s))
    return "Hi! I'm Hemapriya's portfolio assistant. Ask me about her education, skills, projects, certifications, or how to get in touch.";
  if (/(who|about|yourself|background|bio)/.test(s))
    return "Hemapriya K is a Computer Science Engineering student at Sri Eshwar College of Engineering (CGPA 8.45), passionate about software development, AI, and cloud computing. She loves shipping real-world apps and exploring emerging tech.";
  if (/(education|study|college|school|cgpa|degree)/.test(s))
    return "🎓 B.E. CSE at Sri Eshwar College of Engineering (2025–2029, CGPA 8.45). Higher Secondary at Government Model School (93.5%). SSLC at Government Higher Secondary School (97%).";
  if (/(skill|tech|stack|language|tool)/.test(s))
    return "💻 Languages: C, C++, Java, Python · Web: HTML, CSS, JavaScript, Django · DB: MySQL, MongoDB, Firebase · Tools: Git, GitHub, VS Code, Figma · Concepts: DSA, OOP, REST APIs, Cloud, AI fundamentals.";
  if (/(project|build|portfolio|smart city|food)/.test(s))
    return "🚀 Flagship: Smart City Data Hub — a cloud-based civic platform with voice complaints, GPS tracking, and AI recommendations (Firebase + JS). Also: Food Explorer — a responsive frontend app for browsing dishes across cities (HTML/CSS/JS).";
  if (/(cert|certificate|course|nptel)/.test(s))
    return "🏅 NPTEL Python Programming (90%), Mastering DSA using C & C++, Python using AI, C Programming for Beginners.";
  if (/(hackathon|achievement|award)/.test(s))
    return "🏆 Selfie Hackathon (Sri Eshwar — Hackathon Hub web app), Google Developer Groups TechSprint (software dev challenge), active hackathon participant and continuous learner in AI & Cloud.";
  if (/(goal|career|ambition|future|aim)/.test(s))
    return "🎯 Her goal is to become a Software Engineer and contribute to impactful software products that improve people's lives — combining strong engineering with AI-driven innovation.";
  if (/(contact|email|phone|reach|linkedin|github)/.test(s))
    return "📬 Email: hema01nov@gmail.com · Phone: +91 99941 22758 · GitHub: github.com/hemapriyak2025cse · LinkedIn: linkedin.com/in/hemapriya-k-cse-7617b1413";
  if (/(resume|cv)/.test(s))
    return "📄 You can download Hemapriya's resume from the hero section or click the Resume button in the navbar.";
  if (/(location|where|based|live)/.test(s))
    return "📍 Based in Coimbatore, India — open to remote opportunities worldwide.";
  return "Great question! Try asking about Hemapriya's education, skills, projects, certifications, hackathons, career goals, or contact info.";
}

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "bot",
      text: "👋 Hi! I'm Hemapriya's AI portfolio assistant. Ask me anything about her background, skills, or projects.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open]);

  const send = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setTimeout(() => {
      setMsgs((m) => [...m, { role: "bot", text: answer(q) }]);
    }, 450);
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        onClick={() => setOpen((v) => !v)}
        aria-label="Open AI assistant"
        className="fixed bottom-6 left-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-transform hover:scale-110"
      >
        <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-primary/40" />
        {open ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 left-4 z-40 flex h-[520px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl glass-strong shadow-elevated"
          >
            <div className="relative flex items-center gap-3 border-b border-border p-4">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/20 to-transparent" />
              <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                <Sparkles className="h-5 w-5" />
              </span>
              <div className="relative">
                <p className="font-display text-sm font-semibold">Portfolio Assistant</p>
                <p className="text-[11px] text-muted-foreground">
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  Online · Ask me anything
                </p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-gradient-primary text-primary-foreground"
                        : "glass text-foreground/90"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {msgs.length <= 1 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-border bg-white/5 px-3 py-1 text-[11px] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects…"
                className="flex-1 rounded-full border border-border bg-white/5 px-4 py-2 text-sm outline-none transition-colors focus:border-accent"
              />
              <button
                type="submit"
                aria-label="Send"
                className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
