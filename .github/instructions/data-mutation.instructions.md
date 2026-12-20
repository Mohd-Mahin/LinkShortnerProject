---
description: Perform all data mutations through typed, Zod-validated Server Actions and Drizzle helpers in /data.
alwaysApply: true
---

# Data mutation

All data mutations go through Server Actions. Call Server Actions from Client Components; do not mutate data from Client Components, Server Components, Route Handlers, or directly from UI event handlers.

Each Server Action must:

- Have explicit, strict TypeScript argument types. Do not accept `FormData`.
- Validate every value received from the client with a Zod schema before using it.
- Use `zod` as a direct dependency; do not rely on a transitive dependency.
- Delegate database work to a helper in `/data`.
- Never import or call Drizzle, access `@/db`, or execute raw SQL.
- Protect each action and perform authorization checks there, following `auth-clerk.mdc`; client-side visibility is not an access-control boundary.

Helpers in `/data` are the only place for mutation-related Drizzle queries. Keep database operations there, with typed inputs, and return only the data the caller needs.

```ts
// app/users/actions.ts
"use server";

import { z } from "zod";
import { auth } from "@clerk/nextjs/server";
import { createUser } from "@/data/users";

const createUserSchema = z.object({
  name: z.string().trim().min(1),
  age: z.number().int().nonnegative(),
  email: z.string().email(),
}).strict();

type CreateUserInput = z.infer<typeof createUserSchema>;

export async function createUserAction(input: CreateUserInput) {
  await auth.protect();
  const data = createUserSchema.parse(input);
  return createUser(data);
}
```

```tsx
// components/create-user-button.tsx
"use client";

import { createUserAction } from "@/app/users/actions";

async function handleCreateUser() {
  await createUserAction({ name: "Ada", age: 36, email: "ada@example.com" });
}
```

```ts
// data/users.ts
import db from "@/db";
import { usersTable } from "@/db/schema";

export async function createUser(input: {
  name: string;
  age: number;
  email: string;
}) {
  const [user] = await db.insert(usersTable).values(input).returning();
  return user;
}
```
