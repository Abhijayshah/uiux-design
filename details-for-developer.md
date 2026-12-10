# Developer Documentation — UI/UX Studio Labs (`ui-ux-showcase`)

> **Version:** `0.5.0` (Docs v6 — Brand Identity, Dynamic Toolkit Discovery & Display Ad System)  
> **Last Updated:** `2026-12-10 23:28:00 +05:30`  
> **Maintainer Note:** Keep this file synchronized whenever components, branding assets, advertising settings, design tokens, or gallery samples change.

<!--
  ARCHITECTURAL & DOCUMENTATION MAINTAINER GUIDE:
  - Add new top-level sections under Section 15 or promote them into the numbered index.
  - Update the Table of Contents and cross-reference related sections when modifying modules.
  - Always reference exact file paths, symbol names, CSS custom properties, and script commands.
-->

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [File Structure](#3-file-structure)
4. [Brand Identity & Logo Assets](#4-brand-identity--logo-assets)
5. [Key Components & Utilities](#5-key-components--utilities)
6. [UI Gallery Architecture](#6-ui-gallery-architecture)
7. [Display Advertising & AdSense Architecture](#7-display-advertising--adsense-architecture)
8. [Routing Structure](#8-routing-structure)
9. [API Endpoints](#9-api-endpoints)
10. [Styling System](#10-styling-system)
11. [Environment Variables](#11-environment-variables)
12. [Scripts & Commands](#12-scripts--commands)
13. [Dependencies](#13-dependencies)
14. [Deployment Notes](#14-deployment-notes)
15. [Testing, Limitations & Future Sections](#15-testing-limitations--future-sections)

---

## 1. PROJECT OVERVIEW

- **Project Name:** `ui-ux-showcase` (Brand Name: **UI/UX Studio Labs** — VIT Bhopal University)
- **Brand Positioning:** *"Explore. Experiment. Design. Build."* — an online toolkit for exploring UI design systems, testing UX principles, experimenting with live niche interfaces, and generating reusable frontend code.
- **Target Audience:** Developers, UI/UX designers, students, startups, and business owners evaluating interface patterns, accessibility contrast compliance, and Tailwind/CSS implementations.

---

## 2. TECH STACK

| Layer | Technology / Details |
| :--- | :--- |
| **Frontend** | **React** (`^19.2.6`) + **React DOM** (`^19.2.6`), JSX, ES Modules (`"type": "module"`) |
| **Styling** | **Tailwind CSS v4** (`^4.3.1`) via `@tailwindcss/vite`, **PostCSS** (`^8.5.15`), **Autoprefixer** (`^10.5.0`), global tokens in `src/index.css`, scoped CSS per gallery sample, and **Lucide React** (`^1.18.0`) |
| **Motion** | **Framer Motion** (`^12.40.0`) — `<MotionConfig reducedMotion="user">`, `<AnimatePresence>`, `layoutId` active nav pill, and card hover/tap micro-interactions |
| **Monetization / Ads** | Client-side configurable **Google AdSense** integration layer (`src/config/ads.js`, `src/components/ads/DisplayAd.jsx`), disabled by default (`enabled: false`) |
| **Backend / Database** | **None** — purely client-side SPA using static datasets (`src/data/designSystems.js`, `src/data/gallery.js`) and local state |
| **Build Tools** | **Vite** (`^8.0.12`, installed `8.0.16`) with `@vitejs/plugin-react` (`^6.0.1`) and ESLint (`^10.3.0`) |
| **Package Manager** | **npm** (`package-lock.json`) |
| **Deployment** | **Static build (`dist/`)** with route-level and gallery-sample `React.lazy()` code splitting |

---

## 3. FILE STRUCTURE

```text
uiux-design/
├── .gitignore
├── details-for-developer.md    # Living architecture & developer documentation (this file)
├── eslint.config.js            # Flat ESLint 10 config (JS recommended, react-hooks, react-refresh)
├── index.html                  # HTML entry point linking src/assets/branding/favicon.svg and mounting #root
├── package.json                # Manifest ("ui-ux-showcase"), scripts, and dependencies
├── package-lock.json           # Locked dependency tree
├── README.md                   # Project overview, features, branding, ads config, and commands
├── vite.config.js              # Vite 8 plugins (@vitejs/plugin-react, @tailwindcss/vite)
├── public/                     # Unused template assets
└── src/
    ├── main.jsx                # React 19 createRoot mount with StrictMode + index.css
    ├── App.jsx                 # Root shell, BrandLogo, animated layoutId nav, lazy module splitting, pre-footer ad
    ├── App.css                 # Cleared template stylesheet (unused)
    ├── index.css                 # Studio design tokens, button classes, @custom-variant dark, reduced-motion
    ├── favicon.svg             # Synced favicon SVG
    ├── assets/
    │   ├── branding/           # Original scalable SVG branding suite
    │   │   ├── logo.svg        # Primary horizontal brand lockup
    │   │   ├── logo-light.svg  # Light-background horizontal lockup
    │   │   ├── logo-dark.svg   # Dark-background horizontal lockup
    │   │   ├── logo-icon.svg   # Compact geometric icon mark
    │   │   └── favicon.svg     # Browser favicon
    │   └── ...                 # Legacy template media (unused)
    ├── config/
    │   └── ads.js              # Display ad configuration (disabled by default) & AdSense loader guardrails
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
        ├── Dashboard.jsx       # Hero ("Explore. Experiment. Design. Build."), tool discovery, Bento directory & ads
        ├── UIPlayground.jsx    # 14-style Design Sandbox + tools DisplayAd
        ├── UXSimulators.jsx    # IA Explorer, WCAG Inspector, Simulated Chat UX + tools DisplayAd
        ├── CodeBuilder.jsx     # Live CSS/Tailwind card customizer + tools DisplayAd
        ├── ads/
        │   └── DisplayAd.jsx   # Responsive ad banner / placeholder / disabled container
        ├── branding/
        │   └── BrandLogo.jsx   # Reusable SVG logo mark & horizontal lockup component
        └── gallery/            # UI Gallery shell components + gallery DisplayAd placements
```

---

## 4. BRAND IDENTITY & LOGO ASSETS

- **Concept:** Geometric UI grid + circular viewport/node forms + luminous code/experimentation accent tile rendered in the studio's Electric Indigo (`#4F46E5`) → Vibrant Violet (`#7C3AED`) → Fuchsia (`#EC4899`) gradient with a Cyan/Mint (`#38BDF8` → `#34D399`) experimentation node.
- **Static SVG Files (`src/assets/branding/`):**
  - `logo.svg`: Primary horizontal SVG lockup.
  - `logo-light.svg`: High-contrast slate typography (`#0F172A`) for light surfaces.
  - `logo-dark.svg`: High-contrast light typography (`#F8FAFC`) for dark surfaces.
  - `logo-icon.svg`: Standalone compact geometric mark.
  - `favicon.svg` (linked in `index.html`, mirrored in `src/favicon.svg`): Browser tab icon optimized for 16px–64px legibility.
- **Reusable React Component (`src/components/branding/BrandLogo.jsx`):**
  - Props: `variant` (`'horizontal' | 'icon'`), `size` (`'sm' | 'md' | 'lg'`), `subtitle`, `showSubtitle`, `className`.
  - Uses `useId()` to generate unique SVG `<linearGradient>` IDs when multiple logos render concurrently (header, footer, empty states).
  - Rendered across the desktop header, footer, `Dashboard` empty state, `Gallery` empty state, and `GalleryDetail` Not Found state.

---

## 5. KEY COMPONENTS & UTILITIES

1. **`App`** (`src/App.jsx`): Manages `currentView`, `gallerySampleId`, `selectedUIStyle`, `selectedUXContext`, and global `theme`. Uses `React.lazy()` + `<Suspense>` to code-split `Gallery`, `UIPlayground`, `UXSimulators`, and `CodeBuilder` (keeping the initial bundle at `366.35 kB` / `115.36 kB` gzipped), animated desktop nav pill (`layoutId="desktop-nav-active-pill"`), `<BrandLogo />`, and pre-footer `<DisplayAd slotKey="footer" />`.
2. **`Dashboard`** (`src/components/Dashboard.jsx`): Features the *"Explore. Experiment. Design. Build."* hero with 4 action buttons, **Featured Studio Tools**, **Popular Tools & Presets**, **Recently Added to Platform**, `homepage` and `dashboard` `<DisplayAd />` placements, and the searchable 29-card directory.
3. **`UIPlayground`**, **`UXSimulators`**, **`CodeBuilder`**: Interactive labs each terminating with a non-intrusive `<DisplayAd slotKey="tools" />` below the workspace.
4. **Utilities (`src/utils/`):** `clipboard.js` (`copyTextToClipboard`) and `contrast.js` (`normalizeHex`, `isValidHex`, `calculateContrastRatio`, `getWcagCompliance`).

---

## 6. UI GALLERY ARCHITECTURE

- **Metadata (`src/data/gallery.js`):** 10 implemented samples across **Websites** (`hospital`, `health-insurance`, `hotel`, `online-store`, `online-learning`) and **Software** (`restaurant-pos`, `gym-pos`, `billing`, `hotel-management`, `pharmacy-inventory`), totaling 30 interactive screens with INR `₹` data.
- **Lazy Loading & Isolation:** Samples load on demand via `React.lazy()` and scope CSS custom properties under unique root classes with `[data-theme="light" | "dark"]` and `[data-device="desktop" | "tablet" | "mobile"]`.
- **Code Export (`GalleryCodeExport.jsx`):** Uses Vite `?raw` dynamic imports to copy scoped CSS variables, Tailwind v4 `@theme` blocks, and active screen JSX + helpers.
- **Ad Isolation:** `<DisplayAd slotKey="gallery" />` is placed strictly between gallery sections (`Gallery.jsx` and below `GalleryCodeExport` in `GalleryDetail.jsx`), never inside `GalleryPreview` or inside sample interfaces.

---

## 7. DISPLAY ADVERTISING & ADSENSE ARCHITECTURE

### 7.1 Configuration (`src/config/ads.js`)
```js
export const adsConfig = {
  enabled: false,
  mode: 'placeholder', // 'disabled' | 'placeholder' | 'live'
  provider: 'adsense',
  clientId: '', // e.g. 'ca-pub-xxxxxxxxxxxxxxxx'
  requireConsent: true,
  hasUserConsent: false,
  slots: {
    homepage: '',
    dashboard: '',
    gallery: '',
    tools: '',
    footer: ''
  }
};
```
- **Default Behavior:** `enabled` is `false` and no publisher/slot IDs are hardcoded. External advertising scripts are **never loaded** unless `canActivateLiveAds(adsConfig, slotKey)` passes.
- **Guardrails (`canActivateLiveAds`):** Requires `enabled === true`, `mode === 'live'`, `provider === 'adsense'`, a valid `ca-pub-\d{10,}` `clientId`, a non-empty `slots[slotKey]`, and `(!requireConsent || hasUserConsent)`.
- **Privacy & Consent:** `requireConsent: true` blocks personalized AdSense script injection (`loadAdSenseScriptOnce`) until a CMP / cookie consent integration sets `hasUserConsent: true`.

### 7.2 Reusable Container (`src/components/ads/DisplayAd.jsx`)
- **Props:** `slotKey` (`'homepage' | 'dashboard' | 'gallery' | 'tools' | 'footer'`), `className`.
- **Modes:**
  - **Disabled (`mode: 'disabled'`):** Renders `null`.
  - **Placeholder (default):** Renders a clearly labeled, non-deceptive dashed container showing slot name, responsive size spec (`320×50 Mobile · 728×90 Desktop`), and configuration status with reserved `min-h-[84px] sm:min-h-[96px]` height to prevent CLS.
  - **Live:** Shows a loading pulse skeleton while `loadAdSenseScriptOnce(clientId)` injects the official `adsbygoogle.js` script, handles blocked/offline errors gracefully, and renders `<ins className="adsbygoogle" />`.

### 7.3 Active Placement Map
1. `homepage` — Below the hero section in `Dashboard.jsx`
2. `dashboard` — Between Tool Discovery (`Featured`/`Popular`/`Recent`) and the Bento Directory in `Dashboard.jsx`
3. `gallery` — Between Filters and Card Grid in `Gallery.jsx`, and below `GalleryCodeExport` in `GalleryDetail.jsx`
4. `tools` — Below the interactive workspace in `UIPlayground.jsx`, `UXSimulators.jsx`, and `CodeBuilder.jsx`
5. `footer` — Pre-footer container in `App.jsx`

---

## 8. ROUTING STRUCTURE

Hash routing in `src/App.jsx` (`parseHashRoute`, `hashchange`, `popstate`):
- `#/` — `Dashboard` (or tool views pushed via `history.pushState`)
- `#/gallery` — `Gallery` directory
- `#/gallery/<sample-id>` — `GalleryDetail` for any of the 10 implemented samples (unknown IDs show Not Found with `<BrandLogo />`)

---

## 9. API ENDPOINTS

**Not applicable.** Client-only SPA; optional future external script injection is strictly limited to `adsbygoogle.js` when explicitly enabled with valid AdSense IDs and user consent.

---

## 10. STYLING SYSTEM

- **Global App Theme (`src/index.css`):** Tokenized `.light-theme` (`#f5f7ff` studio mesh backdrop, crisp white cards) and `.dark-theme` (`#090d16` deep midnight slate, `#111827`/`#151e30` surfaces) with `@custom-variant dark (&:where(.dark-theme, .dark-theme *));`, `:focus-visible` rings, and `@media (prefers-reduced-motion: reduce)`.
- **Studio Button & Gradient Classes:** `.btn-studio-primary` (Indigo `#4f46e5` → Violet `#7c3aed`), `.btn-studio-secondary`, and `.studio-gradient-text`.

---

## 11. ENVIRONMENT VARIABLES

**None required.** AdSense credentials can be wired via `VITE_` env variables inside `src/config/ads.js` if desired at deploy time.

---

## 12. SCRIPTS & COMMANDS

```bash
npm install          # Install dependencies from package-lock.json
npm run dev          # Start Vite dev server with HMR (default http://localhost:5173)
npm run build        # Build production bundle & lazy chunks into ./dist/
npm run lint         # Run ESLint across JS/JSX files (ignores ./dist/)
npm run preview      # Serve ./dist/ locally to preview production output
```

---

## 13. DEPENDENCIES

- **Runtime:** `react` (`^19.2.6`), `react-dom` (`^19.2.6`), `@tailwindcss/vite` (`^4.3.1`), `lucide-react` (`^1.18.0`), `framer-motion` (`^12.40.0`).
- **DevDependencies:** `vite` (`^8.0.12`), `@vitejs/plugin-react` (`^6.0.1`), `tailwindcss` (`^4.3.1`), `postcss` (`^8.5.15`), `autoprefixer` (`^10.5.0`), `eslint` (`^10.3.0`), `@eslint/js` (`^10.0.1`), `eslint-plugin-react-hooks` (`^7.1.1`), `eslint-plugin-react-refresh` (`^0.5.2`), `@types/react` (`^19.2.14`), `@types/react-dom` (`^19.2.3`), `globals` (`^17.6.0`).
- **Changes Made:** Zero dependencies added or removed.

---

## 14. DEPLOYMENT NOTES

- Run `npm ci && npm run build` to produce `dist/` with split route chunks (`Dashboard` entry `366.35 kB`, lazy chunks for `Gallery`, `UIPlayground`, `UXSimulators`, `CodeBuilder`, and all 10 UI Gallery samples).
- Before enabling live ads in production:
  1. Integrate a user privacy/consent banner setting `adsConfig.hasUserConsent`.
  2. Supply a verified `ca-pub-...` `clientId` and slot IDs in `src/config/ads.js`.
  3. Set `enabled: true` and `mode: 'live'`.

---

## 15. TESTING, LIMITATIONS & FUTURE SECTIONS

### Verification Results (`2026-12-10`)
- **`npm run lint`:** **Passed** (`0` errors, `0` warnings).
- **`npm run build`:** **Passed** (`vite build` transformed 2,202 modules in 427ms; zero >500 kB chunk warnings after lazy-splitting route modules).
- **Branding & AdSense Guardrail Verification:** Verified all 6 SVG branding assets (`logo.svg`, `logo-light.svg`, `logo-dark.svg`, `logo-icon.svg`, `assets/branding/favicon.svg`, `src/favicon.svg`) and tested `canActivateLiveAds` across disabled, missing-consent, and valid live scenarios.
- **WCAG AA Contrast & Raw Markers (from prior verification):** 69 Light/Dark color pairs across all 10 gallery samples passed AA Normal (`0` failures) and all 30 screens passed raw export marker validation.
- **Live Browser Visual QA:** **Not executed in this environment** because Chrome DevTools remote debugging (`DevToolsActivePort`) was unavailable; visual checks across `375px`–`1440px` remain pending browser inspection.

### Known Limitations
- All interactive forms, POS transactions, GST invoices, and chat responses run locally in browser memory.
- Display ad slots render development placeholders until real AdSense publisher/slot IDs and user consent are provided.
- No automated Vitest / Playwright test suite is installed yet.

### [TODO] Future Enhancements
- Integrate a Consent Management Platform (CMP) hook into `src/config/ads.js` before switching `mode` to `'live'`.
- Add Vitest + Playwright tests covering route navigation, contrast checks, and ad configuration states.
