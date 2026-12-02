# Wassim Werhani — Developer Portfolio

My personal portfolio: a bento-grid site built with **[Astro](https://astro.build)**, featuring a 3D memoji avatar, my experience, education, tech stack and projects.

![Preview of the portfolio](public/og-image.png)

## Features

- **Bento-grid layout** that fits a single screen on desktop and stacks on tablet and mobile
- **3D memoji avatar** that floats, tilts toward the cursor and says hi when clicked
- **Projects** with case-study pages, written in Markdown (`src/data/works/`)
- **Switchable themes** (5 colors) and UI styles (glass, sharp, neon)
- Live **time zone** card, subtle UI **sound effects**, smooth page transitions
- Optional **blog** with RSS (`src/data/blog/`)
- SEO-ready: Open Graph image, JSON-LD, sitemap and robots.txt

## Tech stack

| Area      | Tools                                         |
| --------- | --------------------------------------------- |
| Framework | [Astro](https://astro.build) (static output)  |
| Styling   | [UnoCSS](https://unocss.dev/)                 |
| Animation | CSS, Web Animations API, [GSAP](https://gsap.com/) |
| Content   | Astro content collections (Markdown)          |

## Getting started

Requires **Node.js 26** (see [`.nvmrc`](.nvmrc)) and **pnpm**.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static site in dist/
pnpm preview
```

## Customizing

- **Personal details and links:** `src/site-config.ts`
- **Home tiles:** `src/components/` (`IntroCard`, `AboutMe`, `ExperienceCard`, `EducationCard`, `ContactsCard`)
- **Projects:** one Markdown file per project in `src/data/works/`, with covers in `src/assets/works/`
- **Avatar:** `src/assets/avatar/memoji.webp` (transparent WebP) and `src/components/Memoji.astro`
- **CV:** `public/WASSIM_WERHANI_CV.pdf`

## Deploy

The site builds to plain static files, so it deploys anywhere. On [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/), import the repository and keep the defaults (build command `pnpm build`, output directory `dist`). Set `SITE_URL` to your final domain so canonical URLs, the sitemap and social previews point to it.

## Credits

Based on the open-source [astro-bento-portfolio](https://github.com/Ladvace/astro-bento-portfolio) template by Gianmarco Cavallo, released under the MIT License.
