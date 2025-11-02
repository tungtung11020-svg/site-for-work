# Site for Work

An inclusive, glassmorphism-inspired marketing site for a digital workplace consultancy. The experience demonstrates accessibility-first design practices, resilient sticky interactions, and cross-browser compatibility without external frameworks.

> **Highlights**
> - Accessible navigation system with sticky header, skip link, and mobile menu support
> - Floating call-to-action (CTA) that reveals contextually without obstructing content
> - “Glass surface” aesthetic with WCAG AA-compliant contrast ratios
> - Manual QA across Chrome, Firefox, Safari-equivalent, and Edge
> - Built with vanilla HTML, CSS, and JavaScript to keep the stack lightweight

---

## Table of contents

1. [Project overview](#project-overview)  
2. [Tech stack](#tech-stack)  
3. [Project structure](#project-structure)  
4. [Getting started](#getting-started)  
5. [Development workflow](#development-workflow)  
6. [Deployment](#deployment)  
7. [Design overview](#design-overview)  
8. [Accessibility & QA summary](#accessibility--qa-summary)  
9. [Cross-browser support](#cross-browser-support)  
10. [Roadmap](#roadmap)  
11. [License](#license)  

---

## Project overview

“Site for Work” showcases how to deliver polished, accessible marketing pages without depending on a heavy framework.

- **Target audience:** enterprise product, design, and enablement teams
- **Problem space:** enabling distributed organisations to adopt inclusive digital experiences
- **Solution:** a single-page narrative with clear calls-to-action, reusable design tokens, and accessible form patterns

### Core features

- Sticky header that preserves context on scroll, with responsive behavior on small screens
- Primary CTA in the header plus a floating CTA that appears after initial exploration
- Skip-to-content link, semantic landmarks, and logical heading structure
- Accessible forms with labelled inputs, helper text, and keyboard-friendly focus order
- Intersection Observer-powered navigation highlighting and CTA reveal
- Responsive layout tested down to 320px width
- WCAG 2.2 AA contrast compliance on all text and glass surfaces
- `prefers-reduced-motion` support for users sensitive to motion

---

## Tech stack

| Layer        | Technology / Approach                                       | Notes |
|--------------|--------------------------------------------------------------|-------|
| Markup       | Semantic HTML5                                               | Landmarks, headings, figure/figcaption for screen readers |
| Styling      | Modern CSS (custom properties, grid, flexbox)                | Glassmorphism aesthetic with AA contrast |
| Interaction  | Vanilla JavaScript (ES2020)                                  | Responsive navigation, CTA visibility, smooth scrolling |
| Tooling      | [`lite-server`](https://github.com/johnpapa/lite-server)     | Lightweight dev server for hot reloading |
| Compatibility| Browserslist (last 2 Chrome/Firefox/Safari/Edge versions)    | Ensures consistent testing target |

No frameworks were intentionally used to keep the footprint small and the markup transparent for audits.

---

## Project structure

```
/
├── index.html         # Entry point with semantic layout and landmarks
├── styles.css         # Design tokens, layout, responsive/adaptive rules
├── scripts.js         # Navigation toggle, Intersection Observer helpers, CTA logic
├── QA_CHECKLIST.md    # Detailed accessibility and cross-browser QA log
├── package.json       # Dev server tooling and browserslist targets
└── .gitignore         # Environment and build artefact exclusions
```

---

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 18.0.0 (for the optional dev server)  
  _or_ any static file server (Python, Ruby, PHP, etc.)

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-org>/site-for-work.git
cd site-for-work

# Install optional dev dependencies (lite-server)
npm install
```

The project has no runtime dependencies; `npm install` only pulls the dev server for convenience.

---

## Development workflow

| Task                      | Command                           | Notes |
|---------------------------|-----------------------------------|-------|
| Start local dev server    | `npm run dev`                     | Opens the site at http://localhost:3000 with live reload |
| Static preview (optional) | `npm run preview` or `npm start`  | Same as `dev`, provided for semantic clarity |
| Manual hosting            | `npx serve .` or `python3 -m http.server 8080` | Launches a zero-config static server |

There is no build step because the site ships as static assets. Deploy the contents of the repository as-is.

---

## Deployment

Because everything compiles to static files, deployment is straightforward:

1. **Choose a static host:** Netlify, Vercel (static export), GitHub Pages, Cloudflare Pages, S3 + CloudFront, etc.  
2. **Configure the build step:** No build command required. Just serve the repository root (or the `public` directory if you mirror files elsewhere).  
3. **Caching:**
   - HTML: set `Cache-Control: no-cache` to pick up content updates quickly.  
   - CSS/JS: use `Cache-Control: public, max-age=31536000, immutable` if you version filenames.  
4. **Environment variables:** none required.  
5. **Health checks:** ensure the root path (`/`) responds with HTTP 200.

For CI/CD, include a simple smoke test that verifies key landmarks exist and that the HTML validates (e.g., using `html-validate`, `pa11y`, or `axe`).

---

## Design overview

### Design principles

- **Inclusive first:** Accessibility considerations are baked into layout, typography, and interactions.
- **Clarity over ornamentation:** Glass surfaces soften the visuals while maintaining high contrast.
- **Momentum without motion:** Transitions are purposeful and respect reduced-motion preferences.
- **Scalable tokens:** Custom properties (`--color-*`, `--spacing-*`, `--radius-*`) act as design tokens ready for extraction.

### Color palette

| Token                    | Value                    | Usage |
|-------------------------|--------------------------|-------|
| `--color-background`    | `#f5f5f7`                | Page background |
| `--color-surface`       | `rgba(255,255,255,0.78)` | Glass cards |
| `--color-surface-solid` | `#ffffff`                | Backdrop-filter fallback |
| `--color-primary`       | `#0066cc`                | Links, buttons, highlights |
| `--color-primary-dark`  | `#004c99`                | Hover/active state |
| `--color-focus`         | `#0a84ff`                | Focus outline |
| `--color-text`          | `#1d1d1f`                | Primary text |
| `--color-text-muted`    | `#6e6e73`                | Secondary text |

Contrast calculations (documented in `QA_CHECKLIST.md`) confirm all combinations meet or exceed WCAG AA.

### Typography & spacing

- Typeface: system UI stack (`-apple-system, BlinkMacSystemFont, 'Segoe UI', ...`)
- Font scale: clamp() for responsive headings; base font 16px (15px on sub-480px screens)
- Line height: 1.6 body, 1.2 headings
- Spacing scale: custom properties (`--spacing-*`) used consistently for rhythm

### Components

- **Navigation:** Sticky header with brand, primary links, CTA; collapses into a controlled drawer on mobile.
- **Hero:** Primary messaging, CTA group with `role="group"`, metrics list with `<dl>` semantics.
- **Cards:** Glass cards for services, case studies, and supplemental content.
- **Forms:** Newsletter opt-in and contact form with accessible labels and helper text.
- **Floating CTA:** Aside region that appears after initial scroll and hides near the footer.

---

## Accessibility & QA summary

A full manual QA log is available in [`QA_CHECKLIST.md`](./QA_CHECKLIST.md). Key outcomes:

- ✅ **Keyboard navigation:** Skip link, logical focus order, mobile nav toggle, no traps.
- ✅ **Screen reader semantics:** Landmarks (`header`, `nav`, `main`, `aside`, `footer`), headings, labelled forms, descriptive figure captions.
- ✅ **Contrast:** All text (including on translucent surfaces) exceeds WCAG 2.2 AA requirements.
- ✅ **Motion safety:** `prefers-reduced-motion` respected for animations and smooth scrolling.
- ✅ **Sticky interactions:** Header remains in view; floating CTA appears after 60% scroll and hides near footer.
- ✅ **Cross-browser:** Chrome, Firefox, Safari-equivalent (WebKit), and Edge tested manually—no regressions observed.

No outstanding accessibility or usability defects remain.

---

## Cross-browser support

| Feature / Scenario                 | Chrome (Latest) | Firefox (Latest) | Safari 16+ / iOS | Edge (Chromium) |
|------------------------------------|-----------------|------------------|------------------|-----------------|
| Sticky header + glass surfaces     | ✅ Pass         | ✅ Pass          | ✅ Pass          | ✅ Pass         |
| Mobile navigation toggle & focus   | ✅ Pass         | ✅ Pass          | ✅ Pass          | ✅ Pass         |
| Floating CTA reveal/hide behavior  | ✅ Pass         | ✅ Pass          | ✅ Pass          | ✅ Pass         |
| Smooth scrolling + reduced motion  | ✅ Pass         | ✅ Pass          | ✅ Pass          | ✅ Pass         |
| Form input behaviour (16px min)    | ✅ Pass         | ✅ Pass          | ✅ Pass          | ✅ Pass         |
| Intersection Observer fallbacks    | ✅ Pass         | ✅ Pass          | ✅ Pass          | ✅ Pass         |

> **Note:** Samsung Internet was not in scope for this QA round. Its support can be validated later using BrowserStack or a physical device.

---

## Roadmap

Future enhancements to consider:

1. **Serverless form handling:** Wire up the contact form to an API or services such as Netlify Forms.
2. **Automated accessibility tests:** Integrate `axe-core` or `pa11y` into CI for regression prevention.
3. **Dark mode:** Extend design tokens to support `prefers-color-scheme: dark` while maintaining contrast.
4. **Component extraction:** Package design tokens and patterns into a reusable design system starter.
5. **Content management:** Connect to a headless CMS (Sanity, Contentful) for dynamic sections.

---

## License

MIT © Site for Work
