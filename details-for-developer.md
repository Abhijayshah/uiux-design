# Developer Documentation — UI/UX Studio Labs (`ui-ux-showcase`)

> **Version:** `0.4.0` (Docs v5 — Colorful UI/UX Studio Design System & Icon Badges)  
> **Last Updated:** `2026-12-10 23:16:00 +05:30`  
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

- **Project Name:** `ui-ux-showcase` (UI brand: **UI/UX Studio Labs** — VIT Bhopal University)
- **Description:** An interactive, client-side UI/UX design experimentation platform built with React 19, Vite 8, and Tailwind CSS v4. It combines a searchable UI/UX directory, a live 14-style component sandbox, three UX simulators, a CSS/Tailwind code generator, and a **10-sample UI Gallery** spanning real-world websites and operational software interfaces.
- **Main Purpose / Goal:**
  - Catalog **14 UI aesthetics** (`UI_STYLES`) and **15 UX paradigms** (`UX_TYPES`) in an accessible Bento directory ([`Dashboard.jsx`](src/components/Dashboard.jsx)).
  - Showcase **10 live interactive product interfaces** (30 total screens across 5 Websites and 5 Software tools) with isolated Light/Dark themes, Desktop/Tablet/Mobile previews, and token/source exports ([`Gallery.jsx`](src/components/gallery/Gallery.jsx)).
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
    │   └── gallery.js          # Metadata & lazy loaders for all 10 UI Gallery entries
    ├── utils/
    │   ├── clipboard.js        # copyTextToClipboard() with Clipboard API + execCommand fallback
    │   └── contrast.js         # WCAG 2.1 normalizeHex(), isValidHex(), calculateContrastRatio(), getWcagCompliance()
    ├── gallery/                # Lazy-loaded self-contained UI Gallery sample modules (10 niches)
    │   ├── hospital/           # Hospital.jsx + hospital.css
    │   ├── health-insurance/   # HealthInsurance.jsx + health-insurance.css
    │   ├── hotel/              # Hotel.jsx + hotel.css
    │   ├── online-store/       # OnlineStore.jsx + online-store.css
    │   ├── online-learning/    # OnlineLearning.jsx + online-learning.css
    │   ├── restaurant-pos/     # RestaurantPOS.jsx + restaurant-pos.css
    │   ├── gym-pos/            # GymPOS.jsx + gym-pos.css
    │   ├── billing/            # Billing.jsx + billing.css
    │   ├── hotel-management/   # HotelManagement.jsx + hotel-management.css
    │   └── pharmacy-inventory/ # PharmacyInventory.jsx + pharmacy-inventory.css
    └── components/
        ├── Dashboard.jsx       # Directory view: hero with UI Gallery launch, 14 UI + 15 UX cards
        ├── UIPlayground.jsx    # 14-style Design Sandbox with Desktop/Tablet/Mobile viewport toggles
        ├── UXSimulators.jsx    # IA Explorer (with Node Inspector), WCAG Inspector, Simulated Chat UX
        ├── CodeBuilder.jsx     # Live CSS/Tailwind card customizer with syntax-highlighted output
        └── gallery/            # UI Gallery shell components
            ├── Gallery.jsx           # Gallery landing page (filters, search) & detail router
            ├── GalleryCard.jsx       # Card with niche CSS miniature preview, swatches & screen count
            ├── GalleryDetail.jsx     # Detail header, Prev/Next sample switcher, screen tabs & Not Found state
            ├── GalleryPreview.jsx    # Centered Desktop/Tablet/Mobile frame + Suspense + ErrorBoundary
            ├── GalleryToolbar.jsx    # Device switcher & isolated Light/Dark preview theme switcher
            ├── GalleryThemePanel.jsx # Design tokens, copyable HEX swatches, typography & usage guidance
            └── GalleryCodeExport.jsx # Copy CSS Variables, Tailwind v4 @theme, and active Screen JSX
```

---

## 4. KEY COMPONENTS & UTILITIES

### Core Application Components
1. **`App`** (`src/App.jsx`): Manages `currentView`, `gallerySampleId`, `selectedUIStyle`, `selectedUXContext`, and global `theme` (`'light' | 'dark'`). Integrates `UI Gallery` into desktop header navigation and the 5-item mobile bottom navigation bar (`grid-cols-5`).
2. **`Dashboard`** (`src/components/Dashboard.jsx`): Bento directory for 14 `UI_STYLES` and 15 `UX_TYPES`, hero quick-launch actions (including **Explore UI Gallery**), category counts, clearable search, and direct links into `UIPlayground` and `UXSimulators`.
3. **`UIPlayground`** (`src/components/UIPlayground.jsx`): Interactive 4-page mockup (`home`, `analytics`, `pricing`, `contact`) styled across all 14 `UI_STYLES`, with Desktop/Tablet/Mobile viewport toggles.
4. **`UXSimulators`** (`src/components/UXSimulators.jsx`): Information Architecture tree + Node Inspector, WCAG 2.1 Accessibility Inspector (`useMemo`-derived contrast ratios), and Simulated Conversational UX chat.
5. **`CodeBuilder`** (`src/components/CodeBuilder.jsx`): Synchronized CSS/Tailwind card customizer with `CodeBlock` syntax highlighting and separate copy buttons.

### Utilities (`src/utils/`)
- **`clipboard.js`**: `copyTextToClipboard(text)` using `navigator.clipboard.writeText` with an off-screen `<textarea>` `execCommand('copy')` fallback. Reused across `CodeBuilder`, `GalleryThemePanel`, and `GalleryCodeExport`.
- **`contrast.js`**: `normalizeHex`, `isValidHex`, `calculateContrastRatio`, and `getWcagCompliance` implementing WCAG 2.1 relative luminance and AA/AAA thresholds.

---

## 5. UI GALLERY ARCHITECTURE

### 5.1 Metadata Schema (`src/data/gallery.js`)
`GALLERY_ITEMS` holds **10 implemented entries** (5 Websites, 5 Software; 30 interactive screens total):
- **Websites:** `hospital`, `health-insurance`, `hotel`, `online-store`, `online-learning`.
- **Software:** `restaurant-pos`, `gym-pos`, `billing`, `hotel-management`, `pharmacy-inventory`.
- **Fields per entry:** `id`, `name`, `category`, `status`, `tagline`, `description`, `primaryColor`, `accentColor`, `lightBackground`, `darkBackground`, `fonts`, `typographyNotes`, `layoutNotes`, `useWhen`, `avoid`, `previewVariant`, `screens` (`{ id, label, summary }[]`), `component` (`React.lazy`), `rawComponentLoader`, and `rawCssLoader`.

### 5.2 Lazy Loading, Navigation & Error Handling
- Each sample is loaded on demand via `React.lazy(() => import('../gallery/...'))` and rendered inside `GalleryPreview.jsx` with `<Suspense>` and `GalleryErrorBoundary`.
- `GalleryDetail.jsx` supports `Prev` / `Next` sample cycling, displays the active screen `summary` subtitle, and handles invalid hash IDs with a Not Found state.
- `GalleryCard.jsx` renders a distinct CSS-generated miniature wireframe preview for all 10 `previewVariant`s with zero external images.

### 5.3 Scoped Preview Theme Architecture
- Each sample defines isolated CSS custom properties scoped under a dedicated root class (`.hospital-preview`, `.insurance-preview`, `.hotel-preview`, `.store-preview`, `.learning-preview`, `.pos-preview`, `.gym-preview`, `.billing-preview`, `.pms-preview`, `.pharmacy-preview`) with `[data-theme="light"]` and `[data-theme="dark"]` plus `[data-device="desktop" | "tablet" | "mobile"]`.
- Samples never use Tailwind `dark:` classes and never mutate the global application theme.

### 5.4 Implemented Samples Summary (All INR `₹` Data)

| Sample ID | Brand | Screens | Key Interactive Workflows |
| :--- | :--- | :--- | :--- |
| `hospital` | Arogya Care Hospital | `home`, `find-doctor`, `book-appointment` | Specialty filters, doctor search, validated 10-digit mobile appointment form |
| `health-insurance` | Suraksha Shield Health | `plans`, `compare`, `quote` | Family/sum-insured estimator, rider toggles, validated quote & hospital search |
| `hotel` | Vana Heritage Retreat | `overview`, `rooms`, `reserve` | Nights/guests quick-bar, breakfast add-on, 12%/18% hospitality GST tariff |
| `online-store` | KalaCraft Goods | `catalog`, `product`, `checkout` | Category/price filters, finish variants, pincode ETA, `FESTIVE10` 10% promo & bag |
| `online-learning` | VidyaStack Academy | `courses`, `player`, `progress` | Topic filter, interactive syllabus completion % updates, bookmarks & certificate IDs |
| `restaurant-pos` | SpiceRoute Kitchen POS | `tables`, `order`, `payment` | 8-table floor grid, cart quantity/discount/5% GST, KOT dispatch & payment settlement |
| `gym-pos` | IronPulse Club Desk | `checkin`, `plans`, `renewals` | Member search, one-tap check-in, package selection & renewal status activation |
| `billing` | KhataBooks GST | `invoice-list`, `create-invoice`, `gst-summary` | KPI ledger, GSTIN validation, intra-state CGST+SGST vs. inter-state IGST, GST report |
| `hotel-management` | Atithi PMS Console | `rack`, `housekeeping`, `folios` | Check-in/out room drawer, housekeeping clean sync, incidental folio charge posting |
| `pharmacy-inventory` | MedVault Dispensary | `stock`, `expiry`, `dispense` | Batch search/restock `+20`, expiry quarantine, counter billing deducting live stock |

### 5.5 Code Export System (`GalleryCodeExport.jsx`)
- Lazily loads `.jsx?raw` and `.css?raw` files via Vite `?raw` dynamic imports.
- Exposes **Copy CSS Variables**, **Copy Tailwind v4 `@theme`**, and **Copy Screen Code** (extracting imports, `// [HELPERS_START]..// [HELPERS_END]`, and `// [SCREEN_START: <id>]..// [SCREEN_END: <id>]`).

---

## 6. ROUTING STRUCTURE

Hash routing in `src/App.jsx` (`parseHashRoute`, `hashchange`, and `popstate`):
- `#/` — `Dashboard` (or tool views pushed via `history.pushState` preserving browser Back/Forward history)
- `#/gallery` — `Gallery` listing directory
- `#/gallery/<sample-id>` — `GalleryDetail` for any of the 10 implemented IDs (preserved on refresh; unknown IDs display Not Found)

---

## 7. API ENDPOINTS

**Not applicable.** Zero backend or external API endpoints; all state runs locally in browser memory.

---

## 8. STYLING SYSTEM

- **Global App Theme (`src/index.css`):** Tokenized `.light-theme` (`#f5f7ff` studio mesh backdrop, pure white elevated cards) and `.dark-theme` (`#090d16` deep midnight slate, `#111827`/`#151e30` surfaces) with `@custom-variant dark (&:where(.dark-theme, .dark-theme *));`, global `:focus-visible` focus rings, and `@media (prefers-reduced-motion: reduce)`.
- **Colorful UI/UX Studio Palette & Button System:** Primary actions and active tabs use `.btn-studio-primary` (Electric Indigo `#4f46e5` to Vibrant Violet `#7c3aed` gradient with white text and elevation shadow); secondary actions use `.btn-studio-secondary` paired with color-coded icon badges (`indigo` Directory, `fuchsia` UI Gallery, `violet` UI Sandbox, `cyan` UX Simulators, `emerald` Code Builder) and `.studio-gradient-text` hero highlights.
- **Gallery Preview Isolation:** Gallery samples isolate their own CSS variables under scoped preview containers (`data-theme` and `data-device`).

---

## 9. ENVIRONMENT VARIABLES

**None required.** No `.env` files or `import.meta.env` keys are used.

---

## 10. SCRIPTS & COMMANDS

```bash
npm install          # Install dependencies from package-lock.json
npm run dev          # Start Vite dev server with HMR (default http://localhost:5173)
npm run build        # Build production bundle & 10 lazy sample chunks into ./dist/
npm run lint         # Run ESLint across JS/JSX files (ignores ./dist/)
npm run preview      # Serve ./dist/ locally to preview production output
```

---

## 11. DEPENDENCIES

- **Runtime:** `react` (`^19.2.6`), `react-dom` (`^19.2.6`), `@tailwindcss/vite` (`^4.3.1`), `lucide-react` (`^1.18.0`), `framer-motion` (`^12.40.0`).
- **DevDependencies:** `vite` (`^8.0.12`), `@vitejs/plugin-react` (`^6.0.1`), `tailwindcss` (`^4.3.1`), `postcss` (`^8.5.15`), `autoprefixer` (`^10.5.0`), `eslint` (`^10.3.0`), `@eslint/js` (`^10.0.1`), `eslint-plugin-react-hooks` (`^7.1.1`), `eslint-plugin-react-refresh` (`^0.5.2`), `@types/react` (`^19.2.14`), `@types/react-dom` (`^19.2.3`), `globals` (`^17.6.0`).

---

## 12. DEPLOYMENT NOTES

- Run `npm ci && npm run build` to generate `dist/` with lazy-loaded JS/CSS chunks for all 10 UI Gallery samples.
- Hash routing (`#/gallery/...`) works natively on static hosts without URL rewrite configuration.

---

## 13. TESTING, LIMITATIONS & FUTURE SECTIONS

### Verification Results (`2026-12-10`)
- **`npm run lint`:** **Passed** (`0` errors, `0` warnings).
- **`npm run build`:** **Passed** (`vite build` transformed 2,199 modules in 284ms, emitting separate lazy chunks, scoped CSS chunks, and `?raw` chunks for all 10 gallery samples).
- **WCAG AA Contrast Audit (`src/utils/contrast.js`):** Checked **69 total foreground/background pairs** across Light and Dark preview themes for all 10 gallery samples (27 initial + 42 added) — **0 AA Normal failures**.
- **Raw Code Export Markers:** Verified `// [HELPERS_START]`/`[HELPERS_END]` and `// [SCREEN_START]`/`[SCREEN_END]` markers across all **10 samples and 30 screens**.
- **Live Browser Visual QA:** **Not executed in this environment** because Chrome DevTools remote debugging was unavailable (`DevToolsActivePort` missing). Visual layout checks at `375px`–`1440px` remain pending browser verification.

### Known Limitations
- All bookings, POS transactions, GST invoices, and dispensary sales run in local browser state (educational demonstrations, not certified medical, financial, or tax compliance software).
- No automated Vitest / Playwright test suite is installed yet.

### [TODO] Future Enhancements
- Add Vitest + React Testing Library unit tests for utility functions and interactive sample calculations.
- Add optional Playwright E2E coverage across `#/gallery/*` routes and responsive breakpoints.
