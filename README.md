# UI/UX Studio Labs (`ui-ux-showcase`)

An interactive UI/UX experimentation platform, design-system workbench, and **10-sample UI Gallery** built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features

- **Directory (`Dashboard`)**: Searchable, filterable Bento Grid cataloging **14 UI aesthetics** and **15 UX paradigms** with category counts, visual swatches, and quick-launch links into every studio module.
- **UI Gallery (`#/gallery`)**:
  - **10 Live Lazy-Loaded Interactive Samples** (30 screens total) with search, `All` / `Websites` / `Software` filters, CSS-generated card miniature previews, isolated Light/Dark preview themes, Desktop/Tablet/Mobile device frames, and WCAG AA verified palettes:
    - **Websites:** Hospital Website (`#/gallery/hospital`), Health Insurance (`#/gallery/health-insurance`), Hotel Website (`#/gallery/hotel`), Online Store (`#/gallery/online-store`), Online Learning (`#/gallery/online-learning`).
    - **Software:** Restaurant POS (`#/gallery/restaurant-pos`), Gym POS (`#/gallery/gym-pos`), Billing Software (`#/gallery/billing`), Hotel Management (`#/gallery/hotel-management`), Pharmacy Inventory (`#/gallery/pharmacy-inventory`).
  - **Code Export**: Copy scoped CSS variables, Tailwind CSS v4 `@theme` tokens, and active screen JSX source.
- **UI Sandbox (`UIPlayground`)**: Live interactive 4-page SaaS mockup rendered across all **14 UI design systems** with Desktop, Tablet, and Mobile preview widths.
- **UX Simulators (`UXSimulators`)**: Information Architecture tree + Node Inspector, WCAG 2.1 Accessibility Inspector, and simulated Conversational UX pattern lab.
- **Code Builder (`CodeBuilder`)**: Real-time controls for border radius, backdrop blur, shadow blur, glow intensity, and accent colors with synchronized Tailwind CSS v4 and raw CSS export.

## Setup & Development Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:5173)
npm run dev

# 3. Run ESLint checks
npm run lint

# 4. Build production bundle into ./dist/
npm run build

# 5. Preview production build locally
npm run preview
```

## Documentation

For complete architecture notes, UI Gallery schema, scoped theme architecture, hash routing, and verification results, see [details-for-developer.md](./details-for-developer.md).
