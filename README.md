# UI/UX Studio Labs (`ui-ux-showcase`)

> **Explore. Experiment. Design. Build.**  
> A practical online toolkit for exploring UI design systems, testing UX principles, previewing real-world product interfaces, and generating reusable frontend code — built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features

- **Brand Identity (`src/assets/branding/`, `BrandLogo.jsx`)**: Custom scalable SVG logo suite (`logo.svg`, `logo-light.svg`, `logo-dark.svg`, `logo-icon.svg`, `favicon.svg`) used consistently across desktop header, footer, favicon, and empty states.
- **Toolkit Discovery & Directory (`Dashboard`)**: Hero launchpad with **Featured Tools**, **Popular Tools & Presets**, **Recently Added** shortcuts, and a searchable 29-card directory covering **14 UI aesthetics** and **15 UX paradigms**.
- **UI Gallery (`#/gallery`)**: **10 live lazy-loaded interactive product samples** (30 screens across Websites and Software) featuring Desktop/Tablet/Mobile preview frames, isolated Light/Dark preview themes, copyable HEX tokens, and CSS/Tailwind v4 `@theme`/JSX exports.
- **UI Sandbox (`UIPlayground`)**: Interactive 4-page mockup rendered live across all **14 UI design systems**.
- **UX Simulators (`UXSimulators`)**: Information Architecture route explorer + Node Inspector, WCAG 2.1 Accessibility Inspector, and simulated Conversational UX pattern lab.
- **Code Builder (`CodeBuilder`)**: Real-time radius, blur, shadow, and glow controls exporting synchronized Tailwind CSS v4 and raw CSS snippets.
- **Display Advertising Readiness (`src/config/ads.js`, `DisplayAd.jsx`)**: Configurable, CLS-safe responsive ad placements (`homepage`, `dashboard`, `gallery`, `tools`, `footer`) that run in non-intrusive placeholder mode and remain disabled until valid Google AdSense credentials and user consent are supplied.

## Setup & Development Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:5173)
npm run dev

# 3. Run ESLint checks
npm run lint

# 4. Build production bundle & lazy chunks into ./dist/
npm run build

# 5. Preview production build locally
npm run preview
```

## Documentation

For complete architecture notes, branding asset guidelines, display ad & AdSense configuration, UI Gallery schema, and verification results, see [details-for-developer.md](./details-for-developer.md).
