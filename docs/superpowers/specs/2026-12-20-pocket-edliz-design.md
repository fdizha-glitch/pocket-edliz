# Pocket EDLIZ — Design Doc

**Date:** 2026-12-20
**Project Folder:** `/Users/fungaidizha/Documents/Projects/Pocket Edliz`
**Source Document:** `EDLIZ-2020-8th-Edition.pdf` (8th Edition, MoHCC Zimbabwe)

## 1. Intent & Why
Nurses and student nurses in Zimbabwe need a fast, mobile-first pocket guide to essential medicines that works reliably in Outpatients / Emergency Departments (OPD/E.D.), in class, and for general reference—even with slow or no mobile signal.

Pocket EDLIZ organizes Zimbabwe's EDLIZ essential medicines into clear, scannable, concise medication summaries instead of forcing users to dig through a 600-page condition-based PDF.

## 2. Goals, Non-Goals & Anti-Goals

### Goals (v1)
- **Fast mobile lookup:** Instant search by drug name, common name/alias, class, or condition/use (e.g., "pain", "asthma", "malaria").
- **Consistent, scannable medication card** for each drug:
  1. Medication description (class, brief mechanism/role, formulation/routes)
  2. Uses (indications)
  3. Dosing by age / weight band (clean tables showing formulas such as `mg/kg/dose` where available)
  4. Side effects (common + serious/watch-for)
  5. General & nursing considerations (monitoring, contraindications, administration tips, pregnancy/renal notes)
- **Source transparency:** Every drug/field distinguishes **EDLIZ 2020** content from clearly badged **General Clinical Reference** supplements.
- **EDLIZ Level of Care badge:** Displays prescribing/stocking level (`C`, `B`, `A`, `S`) right on cards and detail pages.
- **Offline-first PWA:** Installable on Android and iOS Home Screens; works 100% offline after the first load.
- **Bookmarks / Favorites:** Saved locally in the browser (`localStorage`) for quick shift access and exam study.
- **Clinical Calm UI with Dark Mode toggle:** Clean, accessible light theme (`#0F766E` deep teal accent) with a persistent dark mode toggle for night shifts.

### Non-Goals (v1)
- User accounts, authentication, or cloud database.
- Automated pediatric dose calculator (formulas are shown clearly in static tables to avoid calculation liability).
- Full automated extraction of every drug in the 43 MB PDF (deferred in favor of a verified, curated core set).

### Anti-Goals
- Unverified or hallucinated dosing numbers disguised as official EDLIZ text.
- Slow, heavy pages that fail on weak 3G connections or break offline.
- Cluttered desktop-first tables that are hard to tap with one hand on a phone.

## 3. Constraints
- Primary source file currently available is **EDLIZ 2020 (8th Edition)**; **EDLIZ 2025 (9th Edition)** exists but was not openly downloadable as a PDF. Data schema must make future replacement/updating to EDLIZ 2025 straightforward.
- Deployable directly to Vercel.
- Safety disclaimer displayed clearly in the app: *"Quick reference only. Verify doses and protocols against your prescriber, local guidelines, and the latest EDLIZ edition."*

## 4. Approaches Considered
1. **Vite + React + TypeScript + Tailwind CSS (Offline-first PWA) — CHOSEN**
   - *Pros:* Smallest bundle size, fastest load on mobile data, `vite-plugin-pwa` caches the entire app + JSON dataset cleanly for 100% offline use, instant zero-lag navigation between cards, clean shareable routes (`/drug/:slug`).
   - *Cons:* No built-in SSR (unnecessary for an offline-first nursing tool).
2. **Next.js (App Router) + TypeScript + Tailwind CSS**
   - *Pros:* Built-in routing/SSR and easy path if multi-user/server features are added later.
   - *Cons:* Heavier bundle and more complex PWA caching than needed for a mobile pocket guide.

## 5. Content Scope & Data Model (v1)
- **Curated Core Set:** ~50–60 high-yield OPD/E.D. & nursing-school medications across core categories:
  1. Emergency & Resuscitation
  2. Analgesics, Antipyretics & Anti-inflammatories
  3. Antibiotics & Antimicrobials
  4. Antimalarials & Antiparasitics
  5. Asthma & Respiratory
  6. GI & Antiemetics
  7. Cardiovascular & Antihypertensives
  8. Diabetes & Endocrine
  9. OB/GYN Essentials
  10. IV Fluids & Electrolytes
  11. Antipsychotics & Mental Health
- **Data storage:** Structured, typed JSON/TS dataset (`src/data/medications.ts` or `src/data/medications.json`) with per-field source tagging (`"edliz-2020" | "reference"`) and `edition: "EDLIZ 2020 (8th Ed)"` metadata so upgrading to EDLIZ 2025 only requires updating the data layer.

## 6. UI & Navigation Architecture
- **Look & Feel:** *Clinical Calm*
  - Light mode: crisp white/slate-50 surfaces, deep teal primary (`#0F766E`), subtle `slate-200` borders, high-contrast typography.
  - Dark mode: deep slate-950/900 surfaces, bright teal accents (`#2DD4BF`), crisp legible text; toggle stored in `localStorage` and respects system preference on first visit.
- **Color-coded badges:**
  - `EDLIZ 2020` (teal)
  - `Ref Supplement` (amber)
  - `Emergency` / high-alert (red/rose)
  - Level of Care (`C`, `B`, `A`, `S`) (neutral slate pill)
- **Screens / Routes:**
  - `/` — Home: Sticky search bar, quick category chips, offline/edition indicator, high-yield Emergency shortcut, browsable medication list.
  - `/drug/:slug` — Medication Detail Card: Header (generic name, aliases, class, Level of Care, Favorite toggle), then collapsible/scannable sections for Description, Uses, Dosing by Age/Weight, Side Effects, General & Nursing Considerations, and Sources/Disclaimer.
  - `/favorites` — Saved medications list for quick shift/study access.
  - `/about` — About Pocket EDLIZ, EDLIZ edition notice (2020 vs. 2025), Level of Care legend, and clinical safety disclaimer.
- **Navigation:** Simple mobile bottom navigation bar (**Home**, **Emergency**, **Favorites**, **About**) with large touch targets (`>= 44px`).

## 7. Left to the Builder
- Exact choice of icon library (`lucide-react`).
- Exact PWA manifest icons (clean generated teal medical-cross/book SVG + PNG icons).
- Exact Tailwind utility styling and subtle transitions.
- Exact selection of the ~50 core medications within the 10 categories listed above (cross-checked against EDLIZ 2020 terminology and Zimbabwean prescribing levels).
