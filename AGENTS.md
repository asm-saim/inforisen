# AGENTS.md

## Project
- Single-page marketing site for Inforisen (SMM panel landing page).
- Stack: Vite 5 + React 18 (JS/ESM, no TypeScript). Package manager: npm (`package-lock.json`).

## Commands
- `npm install`
- `npm run dev` — local dev server (Vite, default http://localhost:5173)
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build locally

No lint, test, or typecheck scripts are configured. Use `npm run build` as the verification step for code changes.

## Structure & conventions
- Entry: `index.html` -> `src/main.jsx` -> `src/App.jsx`.
- `src/App.jsx` composes the page as an ordered list of section components; page order is the render order here.
- One section component per file in `src/components/` (e.g. `Hero.jsx`, `Services.jsx`). Add a new section by creating the component, rendering it in `App.jsx`, and giving it a matching `id` for in-page anchors.
- `src/components/Navbar.jsx` contains a hardcoded `LINKS` array; nav links slugify to `#<name>` anchors. Keep nav labels/targets in sync with section `id`s.
- Styling is a single global stylesheet: `src/styles.css` (BEM-ish class names like `hero__grid`, `nav--scrolled`). There are no CSS modules/Tailwind/component-scoped styles.
- Theme: dark/light via `document.documentElement.dataset.theme` (`dark` default), persisted to `localStorage` key `theme` in `App.jsx`. Theme tokens live in `:root` / `[data-theme="light"]` in `styles.css`.
- Static assets are imported from `src/assets/` (grouped by section, e.g. `assets/adv/`, `assets/pay/`). `public/` is empty.
- Fonts (Inter, Itim, Space Mono) are loaded from Google Fonts in `index.html` and referenced via CSS variables (`--font-head`, `--font-body`).

## Notes
- No router, backend, or data fetching layer; content is mostly static and defined inside components.
- Keep copy/assets consistent with the existing SMM-panel marketing tone when editing section content.
- `README.md` is minimal (run/deploy only); prefer this file + source as the working reference.
