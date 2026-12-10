# Developer Documentation — UI/UX Studio Labs (`ui-ux-showcase`)

> **Version:** `0.2.0` (Docs v3 — Added UI Gallery Architecture & 3 Interactive Samples)  
> **Last Updated:** `2026-12-10 22:02:00 +05:30`  
> **Maintainer Note:** Keep this file synchronized whenever components, design tokens, gallery samples, dependencies, or deployment configurations change.

<!--
  ARCHITECTURAL & DOCUMENTATION MAINTAINER GUIDE:
  - Add new top-level sections under Section 13 or promote them into the numbered index.
  - Update the Table of Contents and cross-reference related sections when modifying modules.
  - Always reference exact file paths, symbol names, CSS custom properties, and script commands.
-->

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [File Structure](#3-file-structure)
4. [Key Components & Utilities](#4-key-components--utilities)
5. [UI Gallery Architecture](#5-ui-gallery-architecture)
6. [Routing Structure](#6-routing-structure)
7. [API Endpoints](#7-api-endpoints)
8. [Styling System](#8-styling-system)
9. [Environment Variables](#9-environment-variables)
10. [Scripts & Commands](#10-scripts--commands)
11. [Dependencies](#11-dependencies)
12. [Deployment Notes](#12-deployment-notes)
13. [Testing, Limitations & Future Sections](#13-testing-limitations--future-sections)

---

## 1. PROJECT OVERVIEW

- **Project Name:** `ui-ux-showcase` (UI brand: **UI/UX Studio Labs** — Chandigarh University)
- **Description:** An interactive, client-side UI/UX design experimentation platform built with React 19, Vite 8, and Tailwind CSS v4. It brings together a searchable UI/UX directory, a live 14-style component sandbox, three UX simulators, a CSS/Tailwind code generator, and a **UI Gallery** showcasing real-world niche website and operational software interfaces.
- **Main Purpose / Goal:**
  - Catalog **14 UI aesthetics** (`UI_STYLES`) and **15 UX paradigms** (`UX_TYPES`) in an accessible Bento directory ([`Dashboard.jsx`](src/components/Dashboard.jsx)).
  - Showcase niche product interfaces (**Hospital Website**, **Restaurant POS**, **Billing Software**, plus **7 planned** entries) with isolated Light/Dark themes, Desktop/Tablet/Mobile previews, and token/source exports ([`Gallery.jsx`](src/components/gallery/Gallery.jsx)).
  - Demonstrate how **14 UI design systems** transform components across 4 mockup views ([`UIPlayground.jsx`](src/components/UIPlayground.jsx)).
  - Provide hands-on labs for Information Architecture trees, WCAG 2.1 color contrast & simulated screen-reader announcements, and simulated Conversational UX flows ([`UXSimulators.jsx`](src/components/UXSimulators.jsx)).
  - Generate real-time Tailwind CSS v4 and raw CSS snippets synchronized to a live preview card ([`CodeBuilder.jsx`](src/components/CodeBuilder.jsx)).
- **Target Audience:** UI/UX students, instructors, and frontend engineers exploring visual design systems, niche product UX patterns, accessibility contrast thresholds, and utility-first CSS tokens.

---

## 2. TECH STACK

| Layer | Technology / Details |
| :--- | :--- |
| **Frontend** | **React** (`^19.2.6`) + **React DOM** (`^19.2.6`), JSX, ES Modules (`"type": "module"`) |
| **Styling** | **Tailwind CSS v4** (`^4.3.1`) via `@tailwindcss/vite`, **PostCSS** (`^8.5.15`), **Autoprefixer** (`^10.5.0`), global tokens in `src/index.css`, scoped CSS per gallery sample, and **Lucide React** (`^1.18.0`) |
| **Motion** | **Framer Motion** (`^12.40.0`) — `<MotionConfig reducedMotion="user">` + `<AnimatePresence>` configured in `src/App.jsx` |
| **Backend** | **None** — purely client-side SPA |
| **Database** | **None** — canonical static datasets (`src/data/designSystems.js`, `src/data/gallery.js`) and local React state |
| **Authentication** | **None (Simulated UI only)** |
| **State Management** | **React Hooks (`useState`, `useMemo`, `useRef`, `useEffect`)** + browser hash routing (`hashchange` / `popstate`) |
| **Build Tools** | **Vite** (`^8.0.12`, installed `8.0.16`) with `@vitejs/plugin-react` (`^6.0.1`) and ESLint (`^10.3.0`) |
| **Package Manager** | **npm** (`package-lock.json`) |
| **Deployment** | **Static build (`dist/`)** — ready for Vercel, Netlify, GitHub Pages, or Cloudflare Pages |

---

## 3. FILE STRUCTURE

```text
uiux-design/
├── .gitignore
├── details-for-developer.md    # Living architecture & developer documentation (this file)
├── eslint.config.js            # Flat ESLint 10 config (JS recommended, react-hooks, react-refresh)
├── index.html                  # HTML entry point mounting #root via /src/main.jsx
├── package.json                # Manifest ("ui-ux-showcase"), scripts, and dependencies
├── package-lock.json           # Locked dependency tree
├── README.md                   # Project overview, features, setup, and commands
├── vite.config.js              # Vite 8 plugins (@vitejs/plugin-react, @tailwindcss/vite)
├── public/                     # Template static assets (unused)
└── src/
    ├── main.jsx                # React 19 createRoot mount with StrictMode + index.css
    ├── App.jsx                 # Root shell, MotionConfig, hash router, desktop/mobile nav, theme toggle
    ├── App.css                 # Cleared template stylesheet (unused)
    ├── index.css               # Global design tokens, @custom-variant dark, utilities, reduced-motion
    ├── favicon.svg             # App favicon
    ├── assets/                 # Template static assets (unused)
    ├── data/
    │   ├── designSystems.js    # Canonical UI_STYLES (14) and UX_TYPES (15) datasets
    │   └── gallery.js          # Metadata for 10 UI Gallery entries (3 implemented, 7 planned) + lazy loaders
    ├── utils/
    │   ├── clipboard.js        # copyTextToClipboard() with Clipboard API + execCommand fallback
    │   └── contrast.js         # WCAG 2.1 normalizeHex(), isValidHex(), calculateContrastRatio(), getWcagCompliance()
    ├── gallery/                # Lazy-loaded self-contained UI Gallery sample modules
    │   ├── hospital/
    │   │   ├── Hospital.jsx    # Sample 1: Hospital Website (Home, Find a Doctor, Book Appointment)
    │   │   └── hospital.css    # Scoped .hospital-preview CSS variables & responsive rules
    │   ├── restaurant-pos/
    │   │   ├── RestaurantPOS.jsx # Sample 2: Restaurant POS (Tables, Order, Payment)
    │   │   └── restaurant-pos.css # Scoped .pos-preview CSS variables & dense touch layout
    │   └── billing/
    │       ├── Billing.jsx     # Sample 3: Billing Software (Invoice List, Create Invoice, GST Summary)
    │       └── billing.css     # Scoped .billing-preview CSS variables & SaaS ledger layout
    └── components/
        ├── Dashboard.jsx       # Directory view: 14 UI aesthetics + 15 UX paradigms
        ├── UIPlayground.jsx    # 14-style Design Sandbox with Desktop/Tablet/Mobile viewport toggles
        ├── UXSimulators.jsx    # IA Explorer (with Node Inspector), WCAG Inspector, Simulated Chat UX
        ├── CodeBuilder.jsx     # Live CSS/Tailwind card customizer with syntax-highlighted output
        └── gallery/            # UI Gallery shell components
            ├── Gallery.jsx           # Gallery landing page (filters, search) & detail router
            ├── GalleryCard.jsx       # Card with CSS-generated miniature preview, swatches & status badge
            ├── GalleryDetail.jsx     # Detail header, screen tabs, Not Found & Coming Soon states
            ├── GalleryPreview.jsx    # Centered Desktop/Tablet/Mobile frame + Suspense + ErrorBoundary
            ├── GalleryToolbar.jsx    # Device switcher & isolated Light/Dark preview theme switcher
            ├── GalleryThemePanel.jsx # Design tokens, copyable HEX swatches, typography & usage guidance
            └── GalleryCodeExport.jsx # Copy CSS Variables, Tailwind v4 @theme, and active Screen JSX
```

---

## 4. KEY COMPONENTS & UTILITIES

### Core Application Components
1. **`App`** (`src/App.jsx`): Manages `currentView`, `gallerySampleId`, `selectedUIStyle`, `selectedUXContext`, and global `theme` (`'light' | 'dark'`). Integrates `UI Gallery` into both desktop header navigation and the 5-item mobile bottom navigation bar (`grid-cols-5`).
2. **`Dashboard`** (`src/components/Dashboard.jsx`): Bento directory for 14 `UI_STYLES` and 15 `UX_TYPES`, category counts, clearable search, and direct links into `UIPlayground` and `UXSimulators`.
3. **`UIPlayground`** (`src/components/UIPlayground.jsx`): Interactive 4-page mockup (`home`, `analytics`, `pricing`, `contact`) styled across all 14 `UI_STYLES`, with Desktop/Tablet/Mobile viewport toggles.
4. **`UXSimulators`** (`src/components/UXSimulators.jsx`): Information Architecture tree + Node Inspector, WCAG 2.1 Accessibility Inspector (`useMemo`-derived contrast ratios), and Simulated Conversational UX chat.
5. **`CodeBuilder`** (`src/components/CodeBuilder.jsx`): Synchronized CSS/Tailwind card customizer with `CodeBlock` syntax highlighting and separate copy buttons.

### Utilities (`src/utils/`)
- **`clipboard.js`**: Exports `copyTextToClipboard(text)` returning `Promise<{ ok: boolean, error?: string }>`. Uses `navigator.clipboard.writeText` and falls back to a temporary off-screen `<textarea>` with `document.execCommand('copy')` when the Clipboard API is restricted. Reused across `CodeBuilder`, `GalleryThemePanel`, and `GalleryCodeExport`.
- **`contrast.js`**: Exports `normalizeHex`, `isValidHex`, `calculateContrastRatio`, and `getWcagCompliance` implementing WCAG 2.1 relative luminance and AA/AAA thresholds (`4.5:1` normal, `3.0:1` large, `7.0:1` AAA normal). Used by `UXSimulators` and verified across all 3 UI Gallery sample color palettes.

---

## 5. UI GALLERY ARCHITECTURE

### 5.1 Metadata Schema (`src/data/gallery.js`)
`GALLERY_ITEMS` holds metadata for **10 entries** (3 `status: 'implemented'` and 7 `status: 'planned'`):
- **Implemented:** `hospital` (Websites), `restaurant-pos` (Software), `billing` (Software).
- **Planned (`status: 'planned'`):** `health-insurance`, `hotel`, `online-store`, `online-learning` (Websites) and `gym-pos`, `hotel-management`, `pharmacy-inventory` (Software).
- **Fields per entry:** `id`, `name`, `category`, `status`, `tagline`, `description`, `primaryColor`, `accentColor`, `lightBackground`, `darkBackground`, `fonts`, `typographyNotes`, `layoutNotes`, `useWhen`, `avoid`, `previewVariant`, `screens` (`{ id, label, summary }[]`), plus `component` (`React.lazy`), `rawComponentLoader`, and `rawCssLoader` for implemented entries.

### 5.2 Lazy Loading & Error Handling
- Implemented samples are dynamically imported via `React.lazy(() => import('../gallery/...'))` inside `src/data/gallery.js` so they are excluded from the main bundle and fetched only when `GalleryDetail` mounts an implemented sample.
- `GalleryPreview.jsx` wraps `<SampleComponent />` in `<Suspense>` (with a spinner fallback) and a class-based `GalleryErrorBoundary` (`getDerivedStateFromError`) for graceful load-failure handling.
- Planned entries render a clean "Coming Soon" summary + `GalleryThemePanel` without attempting to load nonexistent modules; unknown IDs render a "Gallery Sample Not Found" state.

### 5.3 Scoped Preview Theme Architecture
- Each sample defines isolated CSS custom properties scoped under a unique root class (`hospital-preview`, `pos-preview`, `billing-preview`) with `[data-theme="light"]` (default) and `[data-theme="dark"]`.
- Samples **do not** use Tailwind `dark:` classes and **never** mutate the global application theme state in `src/App.jsx`.
- Preview device width is simulated in `GalleryPreview.jsx` (`max-w-full` Desktop, `max-w-[768px]` Tablet, `max-w-[375px]` Mobile) and passed via `data-device={device}` so internal sample grids/sidebars adapt to the simulated frame width even on wide desktop monitors, with `overflow-x-hidden` and internal vertical scrolling (`max-h-[760px] overflow-y-auto`).

### 5.4 Implemented Samples & Functional Interactions
1. **Hospital Website (`src/gallery/hospital/Hospital.jsx`, `hospital.css`)** — *Arogya Care Hospital*:
   - Tokens: Primary `#0F6E8C`, Accent `#C2410C`, Light background `#F5FAFB`, Dark `#101D25`.
   - Screens: **Home** (hero, 24x7 services, 4 specialties, featured doctors, testimonials, OPD contact), **Find a Doctor** (live search, specialty pills, `₹` consultation fees, availability, Book Appointment CTA pre-selecting doctor), **Book Appointment** (validated form checking patient name, 10-digit Indian mobile `^[6-9]\d{9}$`, specialty-filtered doctor select, date, time slots, and Booking Reference confirmation).
2. **Restaurant POS (`src/gallery/restaurant-pos/RestaurantPOS.jsx`, `restaurant-pos.css`)** — *SpiceRoute Kitchen POS*:
   - Tokens: Primary `#9A3412`, Accent `#166534`, Light background `#F5F5F4`, Dark `#141210`.
   - Screens: **Tables** (KPIs + 8-table floor grid with Available/Occupied/Reserved statuses and running `₹` totals), **Order** (category sidebar, menu grid in `₹`, add/increment/decrement quantity controls, discount selector `0%–15%`, 5% GST, Send to Kitchen KOT action), **Payment** (bill breakdown, Cash/UPI/Card payment mode selection, Confirm Payment clearing cart and setting table back to `Available`).
3. **Billing Software (`src/gallery/billing/Billing.jsx`, `billing.css`)** — *KhataBooks GST*:
   - Tokens: Primary `#134E4A`, Accent `#1D4ED8`, Light background `#FFFFFF`, Dark `#0B1215`.
   - Screens: **Invoice List** (dynamic revenue/status KPIs, search by invoice/customer/GSTIN, status filter, click status pill to toggle Paid/Pending), **Create Invoice** (supplier Chandigarh `04` profile, validated customer name + 15-char GSTIN regex, place-of-supply state selector driving **intra-state CGST+SGST** vs **inter-state IGST**, add/remove/edit line items, discount, GST slab `0%–28%`, Save Invoice to local state), **GST Summary** (period filter `All` / `Dec 2026` / `Nov 2026`, taxable sales, CGST/SGST/IGST KPIs, invoice-level tax table, and demo tax disclaimer).

### 5.5 Code Export System (`GalleryCodeExport.jsx`)
- Lazily loads sample `.jsx?raw` and `.css?raw` sources via Vite `?raw` dynamic imports.
- Provides three copy buttons using `copyTextToClipboard` with temporary `Copied` feedback and error alerts:
  1. **Copy CSS Variables:** Extracts the scoped CSS custom property blocks from the sample stylesheet.
  2. **Copy Tailwind v4 `@theme`:** Generates a Tailwind v4 `@import "tailwindcss";` + `@theme { ... }` block matching the sample's primary, accent, surface, and font tokens.
  3. **Copy Screen Code:** Extracts imports, `// [HELPERS_START]..// [HELPERS_END]` helpers, and the active `// [SCREEN_START: <id>]..// [SCREEN_END: <id>]` component with documented dependency assumptions.

---

## 6. ROUTING STRUCTURE

Hash routing in `src/App.jsx` (`parseHashRoute`, `hashchange`, and `popstate`):

| Hash URL / State | View Rendered | Notes |
| :--- | :--- | :--- |
| `#/` (or empty) | `Dashboard` (or active tool view `UIPlayground` / `UXSimulators` / `CodeBuilder` pushed via `history.pushState`) | Browser Back/Forward restores previous gallery or directory states |
| `#/gallery` | `Gallery` (Landing Directory) | Category tabs (`All`, `Websites`, `Software`) + search |
| `#/gallery/hospital` | `GalleryDetail` (`Hospital`) | Lazy-loaded; preserved on page refresh |
| `#/gallery/restaurant-pos` | `GalleryDetail` (`RestaurantPOS`) | Lazy-loaded; preserved on page refresh |
| `#/gallery/billing` | `GalleryDetail` (`Billing`) | Lazy-loaded; preserved on page refresh |
| `#/gallery/<planned-id>` | `GalleryDetail` (Coming Soon state) | Displays planned screen list & theme tokens |
| `#/gallery/<unknown-id>` | `GalleryDetail` (Not Found state) | Displays recovery action back to `#/gallery` |

---

## 7. API ENDPOINTS

**Not applicable.** Zero backend or external API endpoints; all catalog data, bookings, POS orders, GST invoices, and simulator responses run in browser memory.

---

## 8. STYLING SYSTEM

- **Global App Theme (`src/index.css`):** `.light-theme` and `.dark-theme` CSS custom properties with `@custom-variant dark (&:where(.dark-theme, .dark-theme *));`, global `:focus-visible` focus rings, and `@media (prefers-reduced-motion: reduce)`.
- **Gallery Preview Isolation:** Each gallery sample uses its own scoped stylesheet (`hospital.css`, `restaurant-pos.css`, `billing.css`) keyed by `[data-theme="light" | "dark"]` and `[data-device="desktop" | "tablet" | "mobile"]` so sample theme changes never bleed into the app shell.

---

## 9. ENVIRONMENT VARIABLES

**None required.** No `.env` files or `import.meta.env` keys are used.

---

## 10. SCRIPTS & COMMANDS

```bash
npm install          # Install dependencies from package-lock.json
npm run dev          # Start Vite dev server with HMR (default http://localhost:5173)
npm run build        # Build production bundle & lazy chunks into ./dist/
npm run lint         # Run ESLint across JS/JSX files (ignores ./dist/)
npm run preview      # Serve ./dist/ locally to preview production output
```

---

## 11. DEPENDENCIES

- **Runtime (`dependencies`):** `react` (`^19.2.6`), `react-dom` (`^19.2.6`), `@tailwindcss/vite` (`^4.3.1`), `lucide-react` (`^1.18.0`), `framer-motion` (`^12.40.0`).
- **Development (`devDependencies`):** `vite` (`^8.0.12`), `@vitejs/plugin-react` (`^6.0.1`), `tailwindcss` (`^4.3.1`), `postcss` (`^8.5.15`), `autoprefixer` (`^10.5.0`), `eslint` (`^10.3.0`), `@eslint/js` (`^10.0.1`), `eslint-plugin-react-hooks` (`^7.1.1`), `eslint-plugin-react-refresh` (`^0.5.2`), `@types/react` (`^19.2.14`), `@types/react-dom` (`^19.2.3`), `globals` (`^17.6.0`).
- **Changes Made:** Zero new packages added for UI Gallery; all gallery UI, icons, routing, contrast checks, and clipboard exports reuse existing dependencies.

---

## 12. DEPLOYMENT NOTES

- Run `npm ci && npm run build` to output `dist/` including lazy-loaded JS/CSS chunks for `Hospital`, `RestaurantPOS`, and `Billing`.
- Hash routing (`#/gallery/...`) works out of the box on static hosts without server-side URL rewrite rules.

---

## 13. TESTING, LIMITATIONS & FUTURE SECTIONS

### Verification Results (`2026-12-10`)
- **`npm run lint`:** **Passed** (`0` errors, `0` warnings).
- **`npm run build`:** **Passed** (`vite build` bundled 2,171 modules in 393ms, generating separate lazy chunks for `Hospital`, `RestaurantPOS`, `Billing`, their scoped stylesheets, and raw `?raw` export chunks).
- **WCAG AA Contrast Verification (`src/utils/contrast.js`):** Checked 27 foreground/background pairs across Light and Dark preview themes for `Hospital`, `RestaurantPOS`, and `Billing` — **0 failures** (all normal text pairs range from `5.18:1` to `17.85:1`).
- **Raw Code Export Verification:** Verified all `// [HELPERS_START]` / `// [HELPERS_END]` and `// [SCREEN_START: ...]` / `// [SCREEN_END: ...]` markers exist for all 9 implemented screens.
- **Live Browser Visual QA:** **Not executed in this environment** because Chrome DevTools remote debugging was unavailable (`DevToolsActivePort` missing). Visual inspection at `375px`, `640px`, `768px`, `1024px`, and `1440px` and live browser interaction checks remain pending until tested in a browser session.

### Known Limitations
- 7 of the 10 UI Gallery entries (`health-insurance`, `hotel`, `online-store`, `online-learning`, `gym-pos`, `hotel-management`, `pharmacy-inventory`) are intentionally `planned` placeholders awaiting Phase 2 approval.
- Billing GST calculator and Hospital/POS submissions are client-side educational demonstrations, not certified accounting or clinical software.
- No automated unit or E2E test suite (`vitest` / `playwright`) is installed yet.

### [TODO] Future Expansion (Pending Review)
- Implement the remaining 7 planned UI Gallery samples upon approval.
- Add automated component and routing tests via Vitest + React Testing Library / Playwright.
