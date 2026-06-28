# Implementation Plan: AGROBIZ NIGERIA Foundation

Project setup for AGROBIZ NIGERIA, an offline-first PWA for agricultural business management. This phase focus is on identity, configuration, and structural foundation without building screens.

## Scope Summary
- Configure PWA manifest and service worker.
- Set up Tailwind CSS v4 with custom agro-themed colors and global styles.
- Create core project structure and base files (types, constants, services).
- Initialize IndexedDB (AGROBIZ_DB v3) architecture.
- Create SVG icon and favicon.
- Install required dependencies (jspdf, recharts, lucide-react).

## Non-Goals
- No UI screens or feature modules.
- No remote backend or Supabase integration (offline-first focus).

## Affected Areas
- `public/`: Manifest, icons, service worker.
- `src/`: Core configuration, styles, and base logic.
- `package.json`: Dependency updates.
- `index.css`: Tailwind v4 theme and animations.

## Ordered Phases

### Phase 1: Dependency Management
- Install: `jspdf`, `recharts`, `lucide-react`.
- Verify React 19 and Vite 6 environment.

### Phase 2: Visual Identity & Global Styles
- **Files**: `src/index.css`, `public/icon.svg`.
- Create `icon.svg` with dark-green-to-bright-green gradient and branding.
- Update `index.css` with Tailwind v4 `@theme` block including:
    - Custom colors (agro-50 to agro-950).
    - Custom animations (`fade-in`, `scale-up`).
    - Global radius overrides (`rounded-[40px]` for cards, `rounded-2xl` for buttons).
    - Typography rules (uppercase/black headings).

### Phase 3: PWA & Metadata
- **Files**: `public/manifest.json`, `index.html`, `public/service-worker.js`.
- Configure `manifest.json` as requested.
- Update `index.html` with meta tags, theme color, and description.
- Stub basic `service-worker.js` for offline support.

### Phase 4: Core Infrastructure
- **Files**: `src/types.ts`, `src/constants.ts`, `src/services/db.ts`.
- `constants.ts`: App identity, currency (₦), and theme constants.
- `types.ts`: Define base interfaces for the business logic (Stock, Sales, Farmers, etc.).
- `services/db.ts`: Initialize IndexedDB using `idb` or native API (DB: AGROBIZ_DB, v3).

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Setup dependencies, styles, PWA assets, and core logic files.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** Complete project foundation setup.
- **Files:**
    - `package.json` (install jspdf, recharts, lucide-react)
    - `src/index.css` (Tailwind v4 theme, custom colors, animations, radius/typography overrides)
    - `public/manifest.json` (as per user spec)
    - `public/icon.svg` (SVG generation)
    - `public/service-worker.js` (basic cache-first or network-falling-back-to-cache stub)
    - `index.html` (metadata updates)
    - `src/types.ts` & `src/constants.ts` (Nigerian currency, agro colors)
    - `src/services/db.ts` (IndexedDB v3 setup)
- **Depends on:** none
- **Acceptance criteria:**
    - `npm run dev` starts without errors.
    - `icon.svg` is present and matches description.
    - `manifest.json` is valid and linked in `index.html`.
    - Tailwind classes for `agro-` colors and custom animations are functional.
    - Global heading styles (uppercase, black, tracking-widest) are applied via CSS.
