# Kamran Hassan — Portfolio

A fully animated Next.js portfolio for a MERN stack developer, featuring a
3D hero built with React Three Fiber, scroll-triggered reveals with Framer
Motion, and a project showcase pulling in 7 live projects.

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for scroll reveals, hover tilt, and page-load animation
- **React Three Fiber + drei** for the 3D "MERN stack blocks" hero visual
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for production

```bash
npm run build
npm start
```

> Note: `next/font` fetches Space Grotesk, Inter, and JetBrains Mono from
> Google Fonts at build time, so an internet connection is required when
> running `npm install` / `npm run build` the first time.

## Editing content

- **Projects** — `lib/data.ts` → `projects` array (title, description, stack,
  github, live links).
- **Skills** — `lib/data.ts` → `skills` array.
- **Contact info** — `lib/data.ts` → `socials` object.
- **Colors / fonts** — `tailwind.config.ts` and `app/layout.tsx`.
- **3D hero** — `components/StackBlocks.tsx`.

## Deploying

Push to a GitHub repo and import it on [Vercel](https://vercel.com/new) —
zero config needed, it's a standard Next.js app.
