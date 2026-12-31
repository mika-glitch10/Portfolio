# Bhumika Chakraborty — Portfolio

A responsive, Bento-grid developer portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion, featuring liquid-glass cards and single-file content management.

**Live Demo:** `[TODO: Add live Vercel deployment URL]`

---

## Screenshots

> `[TODO: Capture and add screenshots to docs/screenshots/]`

| Dark Mode | Light Mode | Mobile |
| --- | --- | --- |
| `docs/screenshots/dark-mode.png` | `docs/screenshots/light-mode.png` | `docs/screenshots/mobile.png` |

---

## Features

- **Liquid-glass Bento layout** with frosted glass surfaces (`GlassCard`) and subtle ambient grid background
- **Persisted Dark / Light mode** via `localStorage` (`bhumika-portfolio-theme`), system preference fallback, and a pre-hydration script in `index.html` to prevent theme flash
- **Accessible motion** using Framer Motion (`<MotionConfig reducedMotion="user">`) and CSS `prefers-reduced-motion` support
- **Interactive project cards** with pointer-based 3D tilt and cursor-tracking radial glow (`useTiltGlow`), automatically disabled for touch inputs and reduced-motion users
- **Filterable Technical Skills** (`All`, `Languages`, `Frameworks`, `Tools`, `AI`)
- **Interactive Experience & Education timeline** with track filtering (`All`, `Experience`, `Education`) and expandable milestone details
- **Working Contact form** with client-side validation, spam honeypot, one-click email copy, optional `formEndpoint` JSON POST support, and automatic `mailto:` fallback
- **Single data file** (`src/data/portfolioData.ts`) for editing all copy, links, and entries in one place
- **Accessibility & SEO** via skip-to-content link, keyboard focus outlines, semantic landmarks, Open Graph/Twitter meta tags, and SVG favicon

---

## Sections

1. **Hero (`#hero`)** — Intro, animated cycling roles, primary/secondary CTAs, social links, and a current snapshot card
2. **About (`#about`)** — Engineering summary, background paragraphs, quick-glance metadata, and three focus pillars
3. **Technical Skills (`#skills`)** — Filterable stack cards across Languages, Frameworks & Libraries, Databases & Tools, and AI & Others
4. **Projects (`#projects`)** — Bento showcase featuring *FreelanceShield*, *MediSync AI*, and *BriefReady* with live demo and source links
5. **Journey (`#timeline`)** — Interactive timeline covering internships, campus leadership, hackathons, and education
6. **Certifications (`#certifications`)** — Verified certifications and hackathon participation cards
7. **Contact (`#contact`) & Footer** — Availability status, direct channels, copyable email, and validated contact form

---

## Tech Stack

From [`package.json`](./package.json):

- **UI:** React `^19.0.0`, React DOM `^19.0.0`
- **Build & Tooling:** Vite `^6.1.0`, `@vitejs/plugin-react` `^4.3.4`, TypeScript `^5.7.2`
- **Styling:** Tailwind CSS `^3.4.17`, PostCSS `^8.4.49`, Autoprefixer `^10.4.20`
- **Animation & Icons:** Framer Motion `^12.4.7`, Lucide React `^0.475.0`

---

## Getting Started

### Prerequisites

- Node.js (`[TODO: Confirm minimum Node.js version, e.g., 18+]`) and npm

### Local Setup

```bash
# Clone the repository
git clone https://github.com/mika-glitch10/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Other Scripts

```bash
# Type-check without emitting files
npm run lint

# Type-check (tsc -b) and build production bundle to dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Structure

```text
Portfolio/
├── public/
│   └── favicon.svg                 # SVG monogram favicon
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx          # Footer with copyright and social links
│   │   │   └── Navbar.tsx          # Sticky glass navbar, theme toggle, mobile menu
│   │   ├── sections/
│   │   │   ├── About.tsx           # Bio, snapshot details, and interest pillars
│   │   │   ├── Achievements.tsx    # Certifications section (exports Certifications)
│   │   │   ├── Contact.tsx         # Direct channels and validated contact form
│   │   │   ├── Hero.tsx            # Hero card, animated roles, and snapshot tile
│   │   │   ├── Projects.tsx        # Bento project cards with 3D tilt and glow
│   │   │   ├── Skills.tsx          # Filterable technical skills grid
│   │   │   └── Timeline.tsx        # Filterable, expandable experience/education timeline
│   │   └── ui/
│   │       ├── GlassCard.tsx       # Reusable liquid-glass card with scroll reveal
│   │       ├── SectionHeader.tsx   # Section eyebrow, heading, and subtitle
│   │       └── TechBadge.tsx       # Skill and tech stack badge
│   ├── data/
│   │   └── portfolioData.ts        # Single source of truth for all site content
│   ├── hooks/
│   │   ├── useTheme.ts             # Dark/light theme state and localStorage sync
│   │   └── useTiltGlow.ts          # Pointer-based 3D tilt and radial glow coordinates
│   ├── types/
│   │   └── portfolio.ts            # TypeScript interfaces for portfolioData
│   ├── App.tsx                     # Page layout and section composition
│   ├── index.css                   # Theme CSS variables, glass styles, reduced-motion rules
│   ├── main.tsx                    # React root and Framer Motion MotionConfig
│   └── vite-env.d.ts               # Vite client type declarations
├── index.html                      # SEO meta tags, Google Fonts, and theme init script
├── package.json                    # Dependencies and npm scripts
├── tailwind.config.ts              # Custom fonts, colors, and shadows
├── tsconfig.json                   # TypeScript project references
├── vercel.json                     # Vercel SPA rewrites and asset cache headers
└── vite.config.ts                  # Vite build configuration
```

---

## Customization

- **Personal details, projects, skills, timeline, certifications, and form endpoint:** Edit [`src/data/portfolioData.ts`](src/data/portfolioData.ts) (typed in [`src/types/portfolio.ts`](src/types/portfolio.ts)).
  - To enable direct form submissions instead of the `mailto:` fallback, set `contact.formEndpoint` to a Formspree or Web3Forms endpoint URL.
- **Theme colors and glass styling:** Edit the RGB CSS variables (`--canvas-rgb`, `--surface-rgb`, `--ink-rgb`, `--accent-rgb`, `--glass-bg`, `--glass-border`) in [`src/index.css`](src/index.css) and token mappings in [`tailwind.config.ts`](src/tailwind.config.ts).
- **SEO metadata and favicon:** Edit [`index.html`](index.html) and [`public/favicon.svg`](public/favicon.svg).

---

## Environment Variables

None. This project does not read any environment variables (`import.meta.env` / `process.env` are not used).

---

## Deployment on Vercel

The repository includes [`vercel.json`](vercel.json) with SPA rewrites (`/(.*) -> /index.html`) and immutable caching for `/assets/*`.

1. Push the repository to GitHub.
2. Import the repository in the Vercel dashboard (or run `vercel --prod` with the Vercel CLI).
3. Use the default Vite build settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy and update the Live Demo link at the top of this README.

---

## Contact

- **GitHub:** [https://github.com/mika-glitch10](https://github.com/mika-glitch10)
- **LinkedIn:** [https://www.linkedin.com/in/bhumika-chakraborty](https://www.linkedin.com/in/bhumika-chakraborty)
- **Email:** [bhumikac107@gmail.com](mailto:bhumikac107@gmail.com)
