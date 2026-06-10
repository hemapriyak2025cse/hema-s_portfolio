import { Github, Linkedin, Mail, Phone } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certs", label: "Certifications" },
  { href: "#experience", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  { Icon: Github, href: "https://github.com/hemapriyak2025cse" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/hemapriya-k-cse-7617b1413/" },
  { Icon: Mail, href: "mailto:hema01nov@gmail.com" },
  { Icon: Phone, href: "tel:+919994122758" },
];

export function Footer() {
  return (
    <footer className="relative mt-16 border-t border-border px-6 py-12">
      <div className="pointer-events-none absolute inset-x-0 -top-px mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-sm font-bold text-primary-foreground shadow-glow">
              H
            </span>
            <span className="font-display text-base font-semibold text-gradient">Hemapriya K</span>
          </div>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
            Aspiring Software Engineer & AI Enthusiast — building intelligent software
            with creativity and cloud technologies.
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-wider text-accent">Quick links</p>
          <ul className="mt-3 grid grid-cols-2 gap-1.5">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-wider text-accent">Connect</p>
          <div className="mt-3 flex items-center gap-2">
            {socials.map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <a
            href="/Hemapriya_K_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-foreground transition-colors hover:bg-white/10"
          >
            View Resume →
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © 2026 Hemapriya K. All Rights Reserved.
      </div>
    </footer>
  );
}
