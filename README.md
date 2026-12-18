# Behzad Dev — Portfolio

A responsive portfolio built with Next.js 16 App Router, TypeScript, Tailwind CSS 4, and Framer Motion. The homepage is divided into small section and layout components, with editable portfolio content in one data module.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Homepage sections

The single-page portfolio includes a hero, selected work with category filters, services, about/principles, FAQ, and contact CTA.

## Personalize it

- Replace the example profile, services, projects, principles, and FAQs in `src/data/portfolio.ts`.
- Update shared TypeScript contracts in `src/types/portfolio.ts` if you add fields.
- Change the palette, responsive breakpoints, and layout in `src/app/portfolio.css`.
- Adjust reveal duration, travel distance, and easing in `src/components/motion/motionConfig.ts`.
- Replace the locally hosted hero artwork at `public/portfolio-orbit.svg`.

The existing `/about`, `/work`, and `/contact` routes remain available as starter pages.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
- `npm run typecheck` — check TypeScript types
