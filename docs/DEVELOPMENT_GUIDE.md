# BoffinBlocks Development Guide

This guide provides practical, step-by-step instructions for common development tasks within the BoffinBlocks ecosystem.

---

## 📄 Adding a New Page

To ensure maximum SEO performance and high-fidelity animations, follow the **Server-Client Split Pattern**.

### Step 1: Create the Server Component (The Metadata Layer)
Create `src/app/new-page/page.tsx`:
```tsx
import { Metadata } from "next";
import { NewPageClient } from "@/components/new-page/NewPageClient";

export const metadata: Metadata = {
  title: "New Page | BoffinBlocks",
  description: "Description of the structural vision for this page.",
};

export default function NewPage() {
  return <NewPageClient />;
}
```

### Step 2: Create the Client Component (The Interactive Layer)
Create `src/components/new-page/NewPageClient.tsx`:
```tsx
"use client";
import { motion } from "framer-motion";

export function NewPageClient() {
  return (
    <main className="min-h-screen bg-white relative overflow-hidden">
      {/* Background Mesh Glow */}
      <div className="absolute top-0 w-72 h-72 bg-primary/10 rounded-full blur-[100px] -z-10" />
      
      <div className="container mx-auto pt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-bold text-slate-950 italic"
        >
          New Architecture
        </motion.h1>
      </div>
    </main>
  );
}
```

---

## 🧱 Adding a New Component

Components should be categorized by their role in the architecture.

### Type A: UI Primaries (`src/components/ui`)
Atomic, reusable elements like buttons, inputs, or cards.
- **Rule**: Must use `@theme` variables for colors.
- **Rule**: Implement `shadow-clay-premium` for elevation.

### Type B: Section Fragments (`src/components/sections`)
Page-level layout blocks (Hero, Features, FAQ).
- **Rule**: Always include `whileInView` framer-motion props for scroll reveals.
- **Rule**: Use `cn()` from `@/lib/utils` for conditional classes.

---

## 🔗 Connecting to Sanity CMS

To pull dynamic content into your pages:

1.  **Define the Schema**: Add your new document type in the Sanity Studio.
2.  **Update Types**: Add the interface to `src/types/index.ts`.
3.  **Fetch Data**: 
    - Update `src/lib/sanity-data.ts` to include your new fetch query.
    - Map the response to your TypeScript interface.
4.  **Inject into Page**: Pass the data from the Server Component (`page.tsx`) down to the Client Component.

---

## 🎨 Styling with Claymorphic Tokens

Always use these tokens to maintain the "Glass-Clay" aesthetic:

- **Elevation**: `shadow-clay-premium`
- **Inner Depth**: `shadow-clay-inset`
- **Glass Blur**: `backdrop-blur-xl`
- **Interactive States**: Use `hover:shadow-clay-hover` for a "lifting" effect.

---

**BoffinBlocks Development Guide | v2026.04.02**
"Think structural."
