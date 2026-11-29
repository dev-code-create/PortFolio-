# Ayush Kankale — Portfolio

A single-page, animated developer portfolio, built with React, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger and Lenis. Its dark theme is called "aurora on midnight".

## Setup

```bash
cd Client
npm install
cp .env.example .env      # add your EmailJS keys (the contact form needs them)
npm run dev               # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds for production into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Editing content

All text, links, projects, skills and the timeline live in **`src/data/data.js`**. Most changes need no component edits:

- **Projects:** set `image` to an imported screenshot, or `null` for a generated placeholder. Set `live` or `github` to `null` to hide that button.
- **Résumé:** replace `site.resume` with `"/Ayush_Kankale_Resume.pdf"` after placing the PDF in `public/`.
- **Icons:** names in `marquee` and `skillGroups` are keys in `src/components/TechIcon.jsx`. Add a new entry there to add an icon.

## Structure

```
src/
  components/  reusable UI: Preloader, Cursor, Navbar, ScrollProgress, Magnetic, TiltCard,
               Counter, ParticleField, Reveal (scroll reveals), TechIcon, Toast
  sections/    Hero, About, Skills, Projects, Experience, Contact, Footer
  hooks/       useLenis (smooth scroll + scrollTo), useTheme, useTypewriter
  data/        data.js, the single source of content
public/        favicon.svg, og-image.png, apple-touch-icon.png, robots.txt, sitemap.xml
```

## Motion & accessibility

- Smooth scrolling comes from Lenis, synced to GSAP's ticker so ScrollTrigger pinning stays accurate.
- The Projects gallery is pinned and scrolls horizontally on screens 768 px and wider. On mobile, or with reduced motion, it becomes a vertical stack.
- With `prefers-reduced-motion`, Lenis, the cursor, the marquees, the particle animation and transform animations are turned off. Content still fades in.
- Animations use only `transform` and `opacity`. Heavy images are lazy-loaded WebP files.

## Deploy (Vercel)

Import the repository in Vercel and set **Root Directory** to `Client`. The framework preset is Vite (build `npm run build`, output `dist`). Add the three `VITE_*` EmailJS variables under Project → Settings → Environment Variables. `vercel.json` already rewrites all routes to the SPA.

If the site moves to a new domain, update `site.url` in `data.js` and the canonical, Open Graph and sitemap URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
