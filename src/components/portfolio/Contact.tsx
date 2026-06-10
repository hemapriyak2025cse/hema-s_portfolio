import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Linkedin, Github, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Section } from "./Section";

export function Contact() {
  const [sending, setSending] = useState(false);

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let's build something <span className="text-gradient-brand">together</span>.
        </>
      }
      description="Have a role, a project, or an idea? I'd love to hear about it. I reply within a day."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          {[
            { icon: Mail, label: "Email", value: "hema01nov@gmail.com", href: "mailto:hema01nov@gmail.com" },
            { icon: Phone, label: "Phone", value: "+91 99941 22758", href: "tel:+919994122758" },
            { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/hemapriya-k-cse", href: "https://www.linkedin.com/in/hemapriya-k-cse-7617b1413/" },
            { icon: Github, label: "GitHub", value: "github.com/hemapriyak2025cse", href: "https://github.com/hemapriyak2025cse" },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-4 rounded-2xl glass p-4 transition-all hover:bg-white/[0.08]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow transition-transform group-hover:scale-110">
                <c.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </p>
                <p className="text-sm font-medium">{c.value}</p>
              </div>
            </a>
          ))}

          <div className="relative h-44 overflow-hidden rounded-2xl glass-strong">
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15" />
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <p className="font-display text-lg font-semibold">Coimbatore, India</p>
                <p className="mt-1 text-xs text-muted-foreground">Open to remote opportunities worldwide</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSending(true);
            const form = e.target as HTMLFormElement;
            const data = new FormData(form);
            const subject = encodeURIComponent(String(data.get("subject") || "Hello Hemapriya"));
            const body = encodeURIComponent(
              `Hi Hemapriya,\n\n${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`,
            );
            setTimeout(() => {
              setSending(false);
              window.location.href = `mailto:hema01nov@gmail.com?subject=${subject}&body=${body}`;
              toast.success("Opening your email client…");
              form.reset();
            }, 600);
          }}
          className="rounded-3xl glass-strong p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Your name" name="name" placeholder="Jane Cooper" />
            <Field label="Email" name="email" type="email" placeholder="jane@company.com" />
          </div>
          <Field label="Subject" name="subject" placeholder="A quick hello" className="mt-4" />
          <div className="mt-4">
            <label className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Tell me about the project, role, or idea…"
              className="mt-2 w-full resize-none rounded-2xl border border-border bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-accent focus:bg-white/[0.07]"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {[
                { Icon: Github, href: "https://github.com/hemapriyak2025cse" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/hemapriya-k-cse-7617b1413/" },
                { Icon: Mail, href: "mailto:hema01nov@gmail.com" },
              ].map(({ Icon, href }, i) => (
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
            <button
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] disabled:opacity-70"
            >
              {sending ? "Sending…" : "Send message"}
              <Send className="h-4 w-4" />
            </button>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({
  label,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className={className}>
      <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        required
        {...props}
        className="mt-2 w-full rounded-2xl border border-border bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-accent focus:bg-white/[0.07]"
      />
    </div>
  );
}
