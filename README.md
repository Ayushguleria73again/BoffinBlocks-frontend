# BoffinBlocks: Architectural Excellence in Code

BoffinBlocks is a premium, high-performance web platform designed to showcase and deliver digital architectural solutions. Built with a focus on "Glass-Clay" aesthetics and "SEO-First" engineering, it represents a structural approach to software development.

---

## 🎨 Design System: The Glass-Clay Aesthetic

BoffinBlocks follows a custom design language that combines tactile 3D elements (Claymorphism) with high-fidelity glass transparency (Glassmorphism).

- **Primary Theme**: `#075466` (Architectural Teal).
- **Secondary Accent**: Zero-Trust Violet (`secondary`).
- **Core Tokens**:
  - `shadow-clay-premium`: Large, soft shadows for 3D depth.
  - `shadow-clay-inset`: Inner highlights for a tactile "pressed" feel.
  - `backdrop-blur-xl`: High-fidelity glass transparency.
  - `primary-glow`: Atmospheric mesh gradients synced with the teal theme.

---

## 🏗 Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4 (Theme-first architecture)
- **Animation**: Framer Motion (Micro-animations and layout transitions)
- **Data Layer**: 
    - **CMS**: Sanity (Headless content management)
    - **Caching**: Redis (High-performance data synchronization)
- **SEO**: Comprehensive JSON-LD, Metadata API, and Dynamic Sitemap generation.

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 20+
- npm 10+

### 2. Installation
```bash
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=dw55ytxm
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=YOUR_TOKEN
REDIS_URL=YOUR_REDIS_URL
```

### 4. Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the live environment.

---

## 🛡 Architectural Standards

### SEO-First Engineering (Server-Client Split)
To ensure optimal indexing by search engine crawlers, we use a strict Server-Client split for all primary pages:
1. **Server Component (`page.tsx`)**: Responsible for fetching data and exporting the `Metadata` object.
2. **Client Component (`...Client.tsx`)**: Responsible for rendering interactive elements like `framer-motion` animations.

### JSON-LD Integration
Every page is injected with structured organization schema via the `JsonLd` component in the root layout.

### Sanity Data Mapping
All dynamic content is mapped through `src/lib/sanity-data.ts`. This layer ensures that even if Sanity is unavailable, the UI gracefully degrades using hardcoded fallbacks or empty states.

---

## 🧪 Maintenance & Deployment

### Build Verification
Always run a local build before pushing to production to ensure all Server Components are correctly resolving:
```bash
npm run build
```

### SEO Audit
- Check `/sitemap.xml` for crawler path accuracy.
- Check `/robots.txt` for indexing rules.

---

**BoffinBlocks | v2026.04.02-SEO**
"Think outside the Blocks."
