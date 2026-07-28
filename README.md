# snikfi v2

Reimplementation of [snikfi.com](https://snikfi.com) using **Astro 4**, a new design system, and microinteractions.

## Stack

- [Astro](https://astro.build) — MPA framework, ships minimal JS by default
- View Transitions API — native fade transitions between pages
- TypeScript — component props + TextScramble class
- CSS custom properties — complete design token system (colours, spacing, type, easing)

## Getting started

```bash
# 1. Install dependencies (requires Node.js ≥ 18)
cd v2
npm install

# 2. Start dev server
npm run dev
# → http://localhost:4321

# 3. Build for production
npm run build
# Output in v2/dist/ — deploy contents to web root
```

## Local assets

During development, the server expects static assets at `/assets/`, `/arti/assets/`, etc.
Copy (or symlink) the existing asset folders into `v2/public/`:

```
v2/public/assets/   → ../assets/
v2/public/arti/     → ../arti/
```

Or point your dev server's static middleware at the parent directory.

## Pages

| Route       | File                              |
|-------------|-----------------------------------|
| `/`         | `src/pages/index.astro`           |
| `/about`    | `src/pages/about/index.astro`     |
| `/contact`  | `src/pages/contact/index.astro`   |
| `/cv`       | `src/pages/cv/index.astro`        |

## Design system

All tokens live in `src/styles/global.css` as CSS custom properties:

- **Colours** — `--color-bg`, `--color-accent` (`#e3ff0f`), `--color-text`, etc.
- **Type scale** — `--text-xs` → `--text-5xl` (rem-based)
- **Spacing** — 8pt scale (`--space-1` → `--space-32`)
- **Radii** — `--radius-sm` → `--radius-full`
- **Easings** — `--ease-fast`, `--ease-base`, `--ease-slow`

## Components

| Component           | Location                          | Notes                                   |
|---------------------|-----------------------------------|-----------------------------------------|
| `BaseLayout`        | `src/layouts/BaseLayout.astro`    | Shell: `<head>`, nav, footer, scroll reveal observer |
| `Nav`               | `src/components/Nav.astro`        | Fixed header, underline microinteraction, mobile overlay |
| `Footer`            | `src/components/Footer.astro`     | Social links, copyright, logomark       |
| `ProjectCard`       | `src/components/ProjectCard.astro`| Hover lift + overlay reveal animation   |
| `TextScramble`      | `src/scripts/text-scramble.ts`    | Reusable class, imported per page       |

## Microinteractions

- **Page transitions** — View Transitions API fade (`::view-transition-old/new`)
- **Nav links** — CSS `::after` underline scales from left on hover/active
- **Project cards** — `translateY(-6px)` lift, image scale, overlay fade, title/tags slide up
- **Scroll reveal** — `IntersectionObserver` adds `.visible` class; CSS transitions `opacity + translateY`
- **Buttons** — hover lift + accent border glow, active scale-down
- **TextScramble** — page header titles cycle through glyphs on load (preserved from v1)
