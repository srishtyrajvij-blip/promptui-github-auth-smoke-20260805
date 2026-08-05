# CLAUDE.md - Project Context for Claude Code

## Project Overview
- Name: promptui-github-auth-smoke-20260805
- Built with: PromptUI (https://promptui.co) - AI-powered React app builder
- Original prompt: "[E2E TEST] Refine the existing MK AIR ID Cup app without changing its identity or factual content. Preserve every imported image and sponsor asset. Improve the mobile fixture hierarchy, spacing, navigation clarity, and responsive presentati"
- Category: web-app
- Framework: React 18 + Tailwind CSS
- Session: 442f3f78-3a66-45d4-85f9-649a40ada133
- Entry point: /.env.example
- Stats: 39 files, ~8,550 lines of code

## Architecture Rules
- Flat component structure: do not add a /src/ prefix to import paths unless the project already uses it.
- Routing constraint: use react-router-dom with MemoryRouter-compatible routing. Do not introduce BrowserRouter.
- Tailwind setup: keep the Tailwind CDN link in index.html unless you also add a full build pipeline.
- Export safety: preserve the current file structure and prefer minimal edits over broad rewrites.

## Domain-Specific Rules
- Dark theme (navy/charcoal) with bright saffron/gold accents for energy
- Live scores large and bold (text-4xl font-bold) with pulsing "LIVE" badge
- Team cards use team primary color for accent borders
- Points table sortable by points, NRR/GD
- Avoid: NEVER use colored CSS circles for player photos — always unsplash() portrait IDs
- Avoid: NEVER use emoji (🏏) as a logo substitute when unsplash() photos are available

## File Structure

  `0`0`
  /.env.example (8 lines)
/.gitignore (46 lines)
/README.md (55 lines)
/app/admin/page.tsx (135 lines)
/app/api/admin/login/route.ts (23 lines)
/app/api/admin/logout/route.ts (8 lines)
/app/fixtures/fixtures-refinement.module.css (294 lines)
/app/fixtures/page.tsx (100 lines)
/app/globals.css (19 lines)
/app/layout.tsx (44 lines)
/app/page.tsx (268 lines)
/app/rules/page.tsx (55 lines)
/app/teams/page.tsx (36 lines)
/app/venues/page.tsx (40 lines)
/components/countdown.tsx (30 lines)
/components/cropped-logo.tsx (14 lines)
/components/fixture-card.tsx (31 lines)
/components/magic/AnimatedGradientText.js (12 lines)
/components/magic/BentoGrid.js (23 lines)
/components/match-day-weather.tsx (123 lines)
/components/page-hero.tsx (14 lines)
/components/site-footer.tsx (36 lines)
/components/site-header.tsx (34 lines)
/components/sponsor-logo.tsx (11 lines)
/components/team-badge.tsx (13 lines)
/docs/PROMPTUI_HANDOVER.md (59 lines)
/eslint.config.mjs (19 lines)
/global.d.ts (2 lines)
/lib/admin-auth.ts (23 lines)
/lib/tournament.ts (92 lines)
/lib/utils.js (5 lines)
/next.config.ts (8 lines)
/package-lock.json (6663 lines)
/package.json (34 lines)
/postcss.config.mjs (8 lines)
/public/favicon.svg (7 lines)
/tests/content.test.mjs (74 lines)
/theme.css (49 lines)
/tsconfig.json (35 lines)
  `0`0`

## Commands
- npm install
- npm start
- npm run build

## Dependencies
- react: ^18.2.0
- react-dom: ^18.2.0
- eslint: latest
- eslint-config-next: latest
- lucide-react: latest
- next: latest
- node:assert: latest
- node:fs: latest
- node:test: latest

## Environment Variables
The following environment variables are referenced by the project:
- ADMIN_ACCESS_CODE
- ADMIN_SESSION_SECRET

## Design System
- Palette: Cloud White + Signal Cyan
- Design aesthetic: Not specified
 - Theme overrides: None detected

## Constraints
- Do NOT add a /src/ prefix to import paths unless the project already uses it.
- Do NOT use BrowserRouter.
- Do NOT remove the Tailwind CDN link from index.html without replacing it with a working Tailwind build.
- Keep the app self-contained and preserve the existing entry point: /.env.example.
- Prefer minimal diffs when editing this project.

## Re-import to PromptUI
Visit https://promptui.co and use session ID 442f3f78-3a66-45d4-85f9-649a40ada133 to reconnect the project context.

---

Exported on 2026-08-05 by PromptUI.