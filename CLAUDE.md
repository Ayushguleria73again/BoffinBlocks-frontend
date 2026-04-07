# BoffinBlocks Developer Guide

This guide contains essential technical commands and coding standards for navigating the BoffinBlocks codebase.

## 🚀 Technical Commands

### Build & Development
- **Run Development**: `npm run dev`
- **Full Build**: `npm run build`
- **Lint Check**: `npm run lint`

### Sanity CMS Integration
- **Sanity Fetching**: All fetching logic resides in `src/lib/sanity-data.ts`.
- **Sanity URL Builder**: Use the helper in `src/lib/sanity.ts`.
- **Note**: Ensure `NEXT_PUBLIC_SANITY_PROJECT_ID` is set in `.env.local`.

### SEO Infrastructure
- **Sitemap**: Generated dynamically via `src/app/sitemap.ts`.
- **Robots**: Configured in `src/app/robots.ts`.
- **JSON-LD**: Always verify Organization schema via the `JsonLd` component.

## 🛡 Architectural Standards

### Page-Level Component Split (SEO)
- **Problem**: Next.js 16 Metadata API does NOT support `"use client"` pages.
- **Solution**: Split every primary page into:
  1. `src/app/[route]/page.tsx`: **Server Component** (Metadata exports).
  2. `src/components/[route]/[Route]Client.tsx`: **Client Component** (Motion, Interactivity).

### Styling Guidelines (Tailwind 4)
- **Theme Colors**: Always use `@theme` variables (e.g., `primary`, `secondary`).
- **Tactile Shadows**: Use `shadow-clay-premium` for elevation and `shadow-clay-inset` for depth.
- **Atmospheric Glows**: Maintain mesh glows with `bg-primary/10-20` and `blur-[100px-120px]`.

### TypeScript Patterns
- **Interfaces**: Define all Sanity response shapes in `src/types/index.ts`.
- **Zod (Planned)**: Future iterations should include Zod validation for Sanity data sync.

---

**BoffinBlocks Maintenance Mode**
"Build structures, not just software."
