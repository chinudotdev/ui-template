# ui-template

Vite + React + TypeScript template with shadcn/ui, Tailwind CSS v4, and TanStack Router (file-based routing).

## Stack

- **Vite** — app tooling and bundling
- **React 19** + **TypeScript**
- **Tailwind CSS v4** — styling
- **shadcn/ui** — UI components (`src/components/ui`)
- **TanStack Router** — type-safe file-based routing (`src/routes`)

## Getting started

```bash
bun install
bun run dev
```

Other scripts:

```bash
bun run build      # typecheck + production build
bun run typecheck  # TypeScript only
bun run lint
bun run format
bun run preview    # preview production build
```

## Routing

Routes live in `src/routes`. The Vite plugin generates `src/routeTree.gen.ts` automatically.

| File | Path |
| --- | --- |
| `src/routes/__root.tsx` | Root layout (theme provider, outlet, router DevTools) |
| `src/routes/index.tsx` | `/` |
| `src/routes/about.tsx` | `/about` (sample route) |

Add a new page by creating a file under `src/routes`, for example `src/routes/settings.tsx` for `/settings`:

```tsx
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
})

function SettingsPage() {
  return <div>Settings</div>
}
```

Navigate with type-safe links:

```tsx
import { Link } from "@tanstack/react-router"

<Link to="/about">About</Link>
```

## Adding components

```bash
bunx shadcn@latest add button
```

Components are placed in `src/components/ui`.

```tsx
import { Button } from "@/components/ui/button"
```

## Project structure

```
src/
  components/
    theme-provider.tsx
    ui/
  lib/
    utils.ts
  routes/
    __root.tsx
    index.tsx
    about.tsx
  main.tsx
  routeTree.gen.ts   # generated — do not edit
  index.css
```
