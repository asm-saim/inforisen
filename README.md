<h1>
  <img src="src/assets/fav-mark.png" alt="Inforisen" width="43" height="40" />
  Inforisen
</h1>


A single-page marketing site for **Inforisen**, a social-media marketing (SMM) panel. It presents the product suite, pricing model, payment methods, affiliate programme, testimonials, and company story, with dedicated sign-up and sign-in views.

The site is fully static: there is no backend, router library, or data-fetching layer. All copy and content live inside the React components.

## Highlights

- **Responsive layout** — desktop, tablet, and mobile breakpoints.
- **Dark / light theme** — dark by default, toggled from the navbar and persisted across visits.
- **Hash-based views** — home, sign-up, and sign-in without a routing dependency.
- **Motion with restraint** — scroll reveals, count-up statistics, orbiting payments, and marquee-style carousels, all disabled under `prefers-reduced-motion`.
- **Accessible interactions** — semantic landmarks, ARIA labels and roles, visible focus rings, and a real switch control for the theme.

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 18 |
| Build tool | Vite 5 (`@vitejs/plugin-react`) |
| Styling | Plain CSS — one global stylesheet, BEM-ish class names |
| Fonts | Google Fonts: Inter, Itim, Space Mono |
| Language | JavaScript / JSX (ES modules, no TypeScript) |

## Getting started

**Prerequisites:** Node.js 18 or newer and npm.

```bash
# install dependencies
npm install

# start the dev server at http://localhost:5173
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot module replacement. |
| `npm run build` | Create an optimised production build in `dist/`. |
| `npm run preview` | Serve the production build locally (default port 4173). |

There are no lint, test, or type-check scripts. **`npm run build` is the verification step for any change.**

## Project structure

```text
inforisen/
├─ index.html              # HTML shell, meta tags, Google Fonts
├─ vite.config.js          # React plugin only
├─ package.json
├─ public/
│  └─ fav.png              # favicon
└─ src/
   ├─ main.jsx             # React entry point
   ├─ App.jsx              # Theme state, hash views, section order
   ├─ styles.css           # Global stylesheet and theme tokens
   ├─ useCountUp.js        # Animated statistics hook
   ├─ assets/              # Images grouped by section
   │  ├─ adv/  affiliate/  avatars/  blog/
   │  ├─ features/  pay/  platforms/
   │  └─ hero-*.webp, facebook-art.webp, faq-bg.webp, fav.png, fav-mark.png
   └─ components/
      ├─ Navbar.jsx          ├─ Payments.jsx
      ├─ Hero.jsx            ├─ Features.jsx
      ├─ Stats.jsx           ├─ Story.jsx
      ├─ Services.jsx        ├─ Advantages.jsx
      ├─ HowItWorks.jsx      ├─ Benefit.jsx
      ├─ Affiliate.jsx       ├─ Testimonials.jsx
      ├─ Countries.jsx       ├─ Faq.jsx
      ├─ Blog.jsx            ├─ PaymentGateways.jsx
      ├─ Footer.jsx          ├─ Auth.jsx
      └─ ThemeToggle.jsx
```

## Sections and anchors

Page order is exactly the render order in `src/App.jsx`. Navbar labels are hardcoded in `src/components/Navbar.jsx` and slugify to `#<label>`; keep them in sync with these section `id`s.

| Anchor | Component | Section |
| --- | --- | --- |
| `#home` | `Hero.jsx` | Hero banner and primary calls to action |
| `#about` | `Stats.jsx` | Headline metrics and introduction |
| `#service` | `Services.jsx` | Platform tabs and service details |
| `#how-it-works` | `HowItWorks.jsx` | Four-step ordering flow |
| `#payments` | `Payments.jsx` | Orbiting payment logos |
| `#features` | `Features.jsx` | API, mass order, and drip-feed features |
| `#about-us` | `Story.jsx` | Company story |
| `#advantages` | `Advantages.jsx` | Why-choose-us cards |
| `#benefit` | `Benefit.jsx` | Audience accordion |
| `#affiliate` | `Affiliate.jsx` | Affiliate and child-panel programme |
| `#reviews` | `Affiliate.jsx` | Review-platform cards |
| `#testimonials` | `Testimonials.jsx` | Testimonial slider |
| `#countries` | `Countries.jsx` | Countries timeline |
| `#faq` | `Faq.jsx` | Frequently asked questions |
| `#blog` | `Blog.jsx` | Article cards |
| `#payment-method` | `PaymentGateways.jsx` | Paystation and EPS gateway tiles |
| `#contact-us` | `Footer.jsx` | Contact details and site footer |

## Views and routing

Navigation between the landing page and the auth screens is handled in `src/App.jsx`:

- `#sign-up` renders the **Sign Up** view.
- `#sign-in` renders the **Sign In** view.
- Any other hash renders the **home** landing page.

The document title is updated per view via the `TITLES` map. In-page section links use the same hash mechanism, so no server rewrite rules are required.

## Theming

The active theme is written to `document.documentElement.dataset.theme` and stored in `localStorage` under the key `theme`. Dark is the default when nothing is stored.

- Design tokens live in `:root` and are overridden in `[data-theme="light"]` at the top of `src/styles.css`.
- All light-mode section rules are additive and prefixed with `[data-theme="light"]`, appended at the **end** of the stylesheet so they win the cascade without `!important` — the dark theme is left untouched.
- Light surfaces alternate between `--surface` and `--surface-2` to preserve the visual rhythm of the dark gradients.

## Styling and asset conventions

- One global stylesheet (`src/styles.css`); there are no CSS modules, Tailwind, or scoped styles.
- Class names follow a BEM-ish pattern, e.g. `hero__grid`, `nav--scrolled`, `nav__drawer.is-open`.
- Images are imported from `src/assets/` grouped by section. Import them in the component (for example `import art from "../assets/affiliate/affiliate-art.png"`) rather than referencing paths from `public/`.
- Fonts are loaded from Google Fonts in `index.html` and referenced through the `--font-head` and `--font-body` variables.

## Accessibility and performance

- Landmarks, ARIA labels, `role="switch"` on the theme toggle, and visible `:focus-visible` outlines.
- A global `prefers-reduced-motion` guard collapses animations and transitions.
- Images below the fold use `loading="lazy"`; build output is content-hashed for long-term caching.
- The site depends on Google Fonts at runtime; self-host the fonts if you need fully offline rendering.

## Deployment

**Vercel**

```bash
npx vercel
```

Framework preset: Vite · Build command: `npm run build` · Output directory: `dist`.

**Netlify**

Build command `npm run build`, publish directory `dist`.

Hash-based routing means no SPA rewrite/redirect rules are needed.

## Contributing

1. Create a branch for your change.
2. Keep new sections consistent with the existing structure: one component per file in `src/components/`, rendered in `src/App.jsx`, with a matching `id` for in-page anchors.
3. Update `LINKS` in `src/components/Navbar.jsx` if you add or rename a navigable section.
4. Run `npm run build` before opening a pull request.
5. See `AGENTS.md` for the project's working conventions.




