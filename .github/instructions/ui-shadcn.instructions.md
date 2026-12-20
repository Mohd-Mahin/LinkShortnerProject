---
description: Build UI from shadcn/ui. Add components with the CLI; do not hand-roll primitives.
globs: app/**/*.tsx,components/**/*.tsx
alwaysApply: false
---

# UI via shadcn/ui

Read `.agents/skills/shadcn/SKILL.md` before adding or composing UI. It is the source of truth for this project's CLI, component APIs, and rules. Run `npx shadcn@latest docs <component>` and use those docs before writing usage. Do not guess props.

This app is `base-nova` on Base UI, Tailwind v4, Lucide icons, RSC. Import UI from `@/components/ui` and `cn` from `@/lib/utils`. Triggers use `render`, not `asChild`.

## Add, don't invent

- Install UI with `npx shadcn@latest add <component>`. Never hand-write files in `components/ui`.
- Search first: `npx shadcn@latest search -q "<need>"`. Use an existing registry component before any custom markup.
- A custom component is allowed only when no registry item covers the need. Compose it from installed shadcn components. Do not restyle a primitive by copying it.
- Pages and features compose `Card`, `Button`, `Field`, `Table`, and the rest. They do not introduce a second button, input, or dialog.

```tsx
// ❌ BAD — custom control
<button className="rounded-md bg-black px-4 py-2 text-white">Save</button>

// ✅ GOOD — installed shadcn component
import { Button } from "@/components/ui/button"

<Button>Save</Button>
```

## Compose the way the skill specifies

- Semantic colors only: `bg-primary`, `text-muted-foreground`. No raw palette classes (`bg-blue-500`) and no manual `dark:` color overrides.
- Layout spacing is `flex` + `gap-*`. No `space-x-*` or `space-y-*`. Equal width and height use `size-*`.
- Forms use `FieldGroup` + `Field`. Callouts use `Alert`, empty states use `Empty`, loading uses `Skeleton` or `Spinner`, dividers use `Separator`.
- Icons inside `Button` get `data-icon="inline-start"` or `data-icon="inline-end"` and no size classes. Import icons from `lucide-react`.
- `Dialog`, `Sheet`, and `Drawer` include a Title (`className="sr-only"` when it should be hidden).
