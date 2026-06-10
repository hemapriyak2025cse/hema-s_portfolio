# Hemapriya K — Personal Portfolio

A premium, modern, dark-mode personal portfolio website for **Hemapriya K**, an aspiring Software Engineer, Computer Science Engineering student, and AI enthusiast.

Built with **React 19**, **TanStack Start**, **Tailwind CSS v4**, **Framer Motion**, and **shadcn/ui**.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start v1 (React 19 + Vite 7) |
| Styling | Tailwind CSS v4 with custom design tokens |
| UI Components | shadcn/ui (Radix + Tailwind) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Notifications | Sonner |
| Charts | Recharts |
| Validation | Zod |
| Forms | React Hook Form |

---

## Project Structure

```
├── public/
│   └── Hemapriya_K_Resume.pdf       # Resume PDF
├── src/
│   ├── assets/                       # Images and static assets
│   ├── components/
│   │   ├── portfolio/                # Portfolio sections
│   │   │   ├── Hero.tsx              # Landing hero with typewriter
│   │   │   ├── About.tsx             # Bio & education
│   │   │   ├── Skills.tsx            # Skill bars & categories
│   │   │   ├── Projects.tsx          # Project showcase cards
│   │   │   ├── Certifications.tsx    # Certificates & achievements
│   │   │   ├── Experience.tsx        # Timeline & events
│   │   │   ├── GitHubStats.tsx       # Contribution grid & languages
│   │   │   ├── Contact.tsx           # Contact form
│   │   │   ├── AIAssistant.tsx       # Chatbot assistant
│   │   │   ├── Nav.tsx               # Top navigation
│   │   │   ├── Footer.tsx            # Site footer
│   │   │   ├── CursorGlow.tsx        # Mouse-following glow
│   │   │   ├── Particles.tsx         # Background particles
│   │   │   ├── LoadingScreen.tsx     # Entrance animation
│   │   │   ├── BackToTop.tsx         # Scroll-to-top button
│   │   │   └── Section.tsx           # Reusable section wrapper
│   │   └── ui/                       # shadcn/ui components
│   ├── hooks/                        # Custom React hooks
│   ├── lib/                          # Utilities & server config
│   ├── routes/                       # TanStack file-based routes
│   │   ├── __root.tsx                # Root layout (fonts, providers)
│   │   └── index.tsx                 # Home page (all sections)
│   ├── router.tsx                    # Router configuration
│   ├── server.ts                     # SSR entry wrapper
│   ├── start.ts                      # Start middleware config
│   └── styles.css                    # Global styles & design tokens
├── package.json
├── tsconfig.json
├── vite.config.ts
├── bunfig.toml
├── components.json
├── eslint.config.js
└── .prettierrc
```

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 20+

### Install Dependencies

```bash
bun install
```

Or with npm:

```bash
npm install
```

### Run Development Server

```bash
bun dev
```

The dev server starts at `http://localhost:3000`.

### Build for Production

```bash
bun run build
```

### Preview Production Build

```bash
bun run preview
```

---

## Design System

- **Dark mode by default** — deep slate backgrounds with subtle noise texture
- **Primary palette** — Indigo (#6366F1), Purple (#8B5CF6), Cyan (#06B6D4)
- **Typography** — Space Grotesk (display), Inter (body), JetBrains Mono (code)
- **Effects** — Glassmorphism cards, gradient borders, cursor glow, particle background

---

## Sections

1. **Hero** — Animated typewriter headline, floating tech chips, CTA buttons
2. **About** — Bio, CGPA, education timeline at Sri Eshwar College
3. **Skills** — Animated progress bars (HTML/CSS, JS, Python, SQL, Cloud, AI/ML)
4. **Projects** — Smart City Data Hub, Food Explorer with architecture diagrams
5. **Certifications** — Cisco AI, Microsoft Azure, Google Cloud, AWS
6. **Experience** — Selfie Hackathon, GDG TechSprint, workshops
7. **GitHub Stats** — Contribution calendar, language distribution
8. **Contact** — Form with validation + social links
9. **AI Assistant** — Recruiter-facing chatbot for Q&A

---

## Resume

The resume PDF is located at:

```
public/Hemapriya_K_Resume.pdf
```

Accessible via the "Download Resume" button in the navigation and hero sections.

---

## License

All rights reserved. Personal portfolio of Hemapriya K.
