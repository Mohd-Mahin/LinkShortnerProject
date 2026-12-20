---
description: Read data only in Server Components, through helpers in /data that wrap Drizzle.
alwaysApply: true
---

# Data fetching

Reads happen in Server Components. Do not fetch in Client Components, Route Handlers, or Server Actions. Do not use `fetch` from the browser, SWR, React Query, or React `use()`.

Each read goes through a helper in `/data`. The Server Component calls that helper. The helper is the only place that runs a Drizzle query or raw SQL.

```tsx
// ❌ BAD — query in the Server Component
import db from "@/db"
import { usersTable } from "@/db/schema"

const users = await db.select().from(usersTable)

// ✅ GOOD — helper in /data, called from the Server Component
import { getUsers } from "@/data/users"

const users = await getUsers()
```

```ts
// data/users.ts
import { eq } from "drizzle-orm"
import db from "@/db"
import { usersTable } from "@/db/schema"

export async function getUserById(id: number) {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, id))
    .limit(1)

  return user ?? null
}
```

- `cacheComponents` is on. A Server Component that calls a `/data` helper during render sits inside `<Suspense>`, or the page calls `auth.protect()` and has a sibling `loading.tsx`.
- Do not import `@/db` or `drizzle-orm` from `app/` or `components/`.
- Return only the fields the caller needs.
