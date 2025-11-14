# BOPS - Project Brief

**Created:** 2025-11-14
**Scaffolded by:** Atlas (Prototype Architect)

## Project Overview

UK back office planning system for case officers to assess pre-planning applications

## Tech Stack

- Framework: Next.js 16 (App Router, Server Components, Turbopack)
- Language: TypeScript 5.1+ (strict mode)
- Styling: Tailwind CSS v4.1 (PostCSS)
- UI Components: Catalyst UI (Tailwind's official UI kit with Headless UI + Motion)
- Mock Data: Type-safe infrastructure in lib/mock-data/
- Bundler: Turbopack (2-5× faster builds)

## Project Structure

```
bops/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles with Tailwind v4.1
├── components/
│   ├── catalyst/          # Catalyst UI components
│   └── shared/            # Shared custom components
├── lib/
│   ├── mock-data/         # Mock data infrastructure
│   │   ├── index.ts       # Central export
│   │   ├── schemas/       # Type definitions
│   │   └── users.ts       # Example mock data
├── docs/
│   └── rapid-prototype/   # Living documentation
├── public/                # Static assets
├── package.json
├── tsconfig.json          # TypeScript strict mode config
├── postcss.config.mjs     # PostCSS config for Tailwind v4.1
└── next.config.js
```

## Initial Setup Decisions

- Next.js 16 with Turbopack for faster builds and development
- App Router for routing
- Server Components by default
- Async params/searchParams pattern (Next.js 16 standard)
- Strict TypeScript 5.1+ configuration with noUncheckedIndexedAccess
- Tailwind v4.1 with PostCSS plugin architecture
- Catalyst UI for component library (Headless UI + Motion)
- Centralized mock data system with type-safe schemas

## Domain Context

BOPS is a UK back office planning system. The initial prototype focuses on the pre-planning application assessment workflow where case officers review and evaluate planning applications before they enter the full planning process.

## Next Steps

1. Use Forge (Builder) to add features and components
2. Use Sentinel (QA Refactor) to review and optimize
3. Reference this brief for project context
