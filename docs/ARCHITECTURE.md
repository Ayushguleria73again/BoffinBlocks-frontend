# BoffinBlocks Architectural Deep-Dive

This document provides a detailed look at the core patterns and specialized engineering established for the BoffinBlocks platform.

---

## 🏗 Component Pattern: Server-Client Split

To achieve maximum SEO performance with Next.js 16, every primary route follows a **Server-Client Hybrid Pattern**.

### Why?
Next.js **App Router Metadata API** is strictly server-only. If a page uses `"use client"` (required for Framer Motion), it cannot export metadata.

### The Standard Pattern:
1.  **Server Wrapper (`src/app/[slug]/page.tsx`)**:
    *   Handles data fetching (Sanity/Redis).
    *   Exports `Metadata` and `generateMetadata`.
    *   Passes raw data to the Client Component.
2.  **Client Interface (`src/components/[slug]/[Slug]Client.tsx`)**:
    *   Consumes the data via props.
    *   Handles all interactivity, state, and `framer-motion` animations.

---

## 🔍 SEO Infrastructure

### JSON-LD Strategy
We use a centralized `JsonLd` component in `RootLayout` to inject **Organization** and **Website** schemas. This enables rich snippets and brand authority in search engine result pages (SERPs).

### Dynamic Sitemap & Robots
- **`sitemap.ts`**: Automatically generate a XML sitemap including all static and project-based routes.
- **`robots.ts`**: Configure precise crawler behaviors to prioritize high-value pages.

---

## ⚡ Performance Optimization

### Image Preloading
Critical hero images and the first two blog posts use `priority` and `fetchPriority="high"` to minimize Largest Contentful Paint (LCP).

### Layout Stability
The Navbar is fixed with a steady full-width header on desktop to avoid "Cumulative Layout Shift" (CLS) during high-fidelity scroll animations.

---

## 🔄 Data Lifecycle (Sanity + Redis)

### Sanity-Data Mapping
The `fetchSanityData()` utility in `src/lib/sanity-data.ts` acts as a **Structural Firewall**:
- **Type Compliance**: Maps raw Sanity JSON to strict TypeScript interfaces.
- **Graceful Degradation**: Provides logical fallbacks (empty arrays, default colors) if the fetch fails or is incomplete.

### Redis Caching (Planned)
Future production hardening will involve wrapping Sanity fetches with Redis caching to eliminate latency for repeating global requests.

---

**Architecture Version: v2026.04.02-SEO**
"Quality in every block."
