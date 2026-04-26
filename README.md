# Frontend Next Boilerplate

Reusable, opinionated Next.js starter. Clone, rename, build.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-first config, oklch color tokens)
- **shadcn/ui** (Radix-based, copy-in components)
- **Zustand** (client state)
- **Zod** (runtime validation)
- **next-themes** (light / dark / system)
- **Prettier** + `prettier-plugin-tailwindcss`

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                | Description                  |
| ---------------------- | ---------------------------- |
| `npm run dev`          | Start dev server (Turbopack) |
| `npm run build`        | Production build             |
| `npm run start`        | Start production server      |
| `npm run lint`         | ESLint                       |
| `npm run typecheck`    | TypeScript check, no emit    |
| `npm run format`       | Format with Prettier         |
| `npm run format:check` | Verify formatting            |

## Project structure

```
app/
  layout.tsx          Root layout — fonts, metadata, viewport, Providers
  page.tsx            Home page
  providers.tsx       Client provider tree (ThemeProvider, future: QueryClient, etc.)
  globals.css         Tailwind v4 + theme tokens + cross-platform polish
components/
  ui/                 shadcn components (button, card, input, label)
  layout/
    container.tsx     Responsive max-width wrapper
    section.tsx       Vertical rhythm wrapper
hooks/
  use-media-query.ts  matchMedia hook + breakpoint presets
  use-mounted.ts      SSR-safe mount check (fixes hydration mismatches)
lib/
  utils.ts            cn() className helper
  env.ts              Zod-validated environment variables
store/
  ui-store.ts         Example Zustand store (sidebar state)
types/
  index.ts            Shared TS utility types
```

## Adding shadcn components

```bash
npx shadcn@latest add dialog dropdown-menu sheet
```

Components land in `components/ui/`. Edit them like your own code — that's the whole point of shadcn.

## Theming

- Light/dark/system handled by `next-themes`. Toggle via `useTheme()`.
- All design tokens live in [app/globals.css](app/globals.css) under `:root` and `.dark`.
- Colors use `oklch()` (perceptually uniform — modern, future-proof).
- Change brand color: edit `--primary` and `--primary-foreground`.

## Responsive defaults

- Tailwind breakpoints: `sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536`
- `<Container>` handles fluid horizontal padding + max-width — use it for any page-level content
- `<Section>` handles vertical rhythm — wrap content blocks in it
- Cross-platform polish in `globals.css`: macOS font smoothing, custom scrollbars, mobile tap-highlight reset, iOS safe-area utilities (`safe-px`, `safe-py`)

## State management

Use Zustand for client state. Example: [store/ui-store.ts](store/ui-store.ts).

```tsx
"use client";
import { useUIStore } from "@/store/ui-store";

const sidebarOpen = useUIStore((s) => s.sidebarOpen);
const toggle = useUIStore((s) => s.toggleSidebar);
```

For server state (data fetching), prefer Server Components or `fetch` with Next.js cache. Add TanStack Query only when you actually need client-side caching.

## Validation

Zod for any data crossing a trust boundary — env vars, form submissions, API responses.

```ts
import { z } from "zod";

const Schema = z.object({ email: z.string().email() });
const result = Schema.safeParse(input);
```

## Reusing this as a template

1. Click **Use this template** on GitHub (or `git clone` then `rm -rf .git && git init`).
2. Update `name` in [package.json](package.json) and the title/description in [app/layout.tsx](app/layout.tsx).
3. Edit theme tokens in [app/globals.css](app/globals.css) for your brand.
4. `npm install && npm run dev`.

## Principles

- **DRY** — reusable layout primitives (`Container`, `Section`), shared `cn()`.
- **KISS** — one Zustand store until you need more; no premature abstractions.
- **YAGNI** — no auth / i18n / testing / Storybook until a real requirement appears.
- **No overengineering** — flat structure, framework defaults where they're good.
