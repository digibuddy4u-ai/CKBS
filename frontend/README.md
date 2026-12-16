# CKBS — Chapa Kazi Business Services Website

A modern, animated corporate accounting, taxation, and business advisory web application for **CKBS — Chapa Kazi Business Services**, built with React, Vite, Tailwind CSS, GSAP, Framer Motion, Lenis, and Three.js (React Three Fiber).

## Phase 1 Scope

- **Panel 01 — Header & Navigation**: Sticky transparent-to-glassmorphism header, 7-item corporate navigation, animated mega-menus, WhatsApp/Phone quick actions, accessible keyboard support, and native modal `<dialog>` mobile drawer + bottom quick bar.
- **Panel 02 — Hero Section**: Split 45/55 layout, coordinated GSAP entrance timeline, interactive dual-ring orbital service ecosystem (opposite clockwise/counter-clockwise rotations, upright pills, hover slowdown & highlight, travelling particles & comets), and lazy-loaded Three.js 3D digital particle wave background with 2D Canvas fallback.
- **Panel 03 — Company Achievements**: Rounded white statistics panel with thin vertical dividers and viewport-triggered GSAP counters backed by placeholder data in `src/data/achievements.js`.
- **Panels 04–15**: Modular architectural placeholders prepared for Phase 2.

## Tech Stack

- React 19 (JavaScript & JSX only)
- Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- GSAP + ScrollTrigger (`@gsap/react`)
- Framer Motion
- Lenis Smooth Scroll
- Three.js + React Three Fiber + Drei
- Lucide React, React Router DOM, React Helmet Async

## Getting Started

```bash
cd ckbs-website
npm install
npm run dev
```

### Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Replacing Placeholders

1. **CKBS Logo**: Place official logo files inside `public/logos/ckbs/` and update `siteConfig.branding` in `src/config/siteConfig.js`.
2. **Company Statistics**: Replace the placeholder metrics in `src/data/achievements.js` with verified CKBS figures.
3. **Contact & Domain**: Copy `.env.example` to `.env` and configure `VITE_SITE_URL`, `VITE_CONTACT_PHONE`, `VITE_WHATSAPP_NUMBER`, and `VITE_CONTACT_EMAIL`.
