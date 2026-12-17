# Giggle Ding — Personal Website

My personal website, built with **Astro** and deployed on **GitHub Pages**.

- Live at: https://giggleding.loc.cc
- GitHub Pages URL: https://giggleding.github.io
- Repository: https://github.com/GiggleDing/GiggleDing.github.io

## Tech Stack

- [Astro](https://astro.build/) — static site framework with component-based pages
- Vanilla CSS with design tokens, responsive layout, and subtle motion
- Fonts loaded from the Fontsource CSS on jsDelivr (`Manrope` + `Instrument Serif`)
- Avatar served from GitHub (`https://github.com/GiggleDing.png?size=460`)
- GitHub Pages (branch-based deployment from the repository root)
- Custom domain via `CNAME`

## Project Structure

```text
.
├── public/                 # Static assets copied as-is (favicon, CNAME, .nojekyll)
├── scripts/publish.mjs     # Copies dist/ build output to the repository root
├── src/
│   ├── components/         # Header, Hero, About, Values, Projects, Timeline, Contact, Footer
│   ├── data/site.ts        # Site metadata, navigation, values
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro   # Home page
│   ├── pages/404.astro     # Custom 404 page
│   └── styles/global.css   # Design tokens and shared styles
├── astro.config.mjs
└── package.json
```

## Local Development

```bash
npm install
npm run dev       # Start local dev server
npm run build     # Build with Astro and publish the output to the repository root
npm run preview   # Preview the built site
```

> The site is served by GitHub Pages from the repository root, so `npm run build`
> copies the generated `dist/` files (`index.html`, `_astro/`, etc.) to the root.
> Commit both the source changes and the regenerated root files.

## Editing Content

- Personal info, domain, GitHub link, avatar: `src/data/site.ts`
- Hero section copy: `src/components/Hero.astro`
- About section: `src/components/About.astro`
- Values cards: `src/data/site.ts` + `src/components/Values.astro`
- Projects: `src/components/Projects.astro`
- Timeline: `src/components/Timeline.astro`
- Contact section: `src/components/Contact.astro`

## Custom Domain

`giggleding.loc.cc` is configured in `CNAME` and resolves to GitHub Pages.
Enable **Enforce HTTPS** in repository Settings → Pages.
