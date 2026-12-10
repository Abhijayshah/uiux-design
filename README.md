# UI/UX Studio Labs (`ui-ux-showcase`)

An interactive UI/UX experimentation platform, design-system workbench, and niche product **UI Gallery** built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Features

- **Directory (`Dashboard`)**: Searchable, filterable Bento Grid cataloging **14 UI aesthetics** and **15 UX paradigms** with category counts, visual swatches, and direct deep-linking into the sandbox and simulators.
- **UI Gallery (`#/gallery`)**:
  - Browse **10 real-world interface blueprints** across **Websites** and **Software** with search, category filters, and CSS-generated miniature card previews.
  - **3 Live Lazy-Loaded Interactive Samples** (INR `₹` data, independent Light/Dark preview themes, Desktop/Tablet/Mobile device frames, WCAG AA verified palettes):
    - **Hospital Website (`#/gallery/hospital`)**: Home, Find a Doctor (search & specialty filters), and Book Appointment (validated scheduling form).
    - **Restaurant POS (`#/gallery/restaurant-pos`)**: Dining floor table grid, category menu + cart + discount + 5% GST + KOT dispatch, and Cash/UPI/Card payment settlement.
    - **Billing Software (`#/gallery/billing`)**: Revenue KPIs & invoice ledger, GST line-item invoice creator (intra-state CGST+SGST vs. inter-state IGST), and GST Summary report.
  - **7 Planned Samples** marked `Coming Soon` with documented color/typography guidance.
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

For complete architecture notes, UI Gallery metadata schema, scoped theme rules, hash routing, and verification results, see [details-for-developer.md](./details-for-developer.md).
