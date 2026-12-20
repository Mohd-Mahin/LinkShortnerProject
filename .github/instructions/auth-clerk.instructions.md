---
description: All auth uses Clerk. Read the Clerk Next.js patterns skill before generating auth code. Do not add a custom auth implementation.
alwaysApply: true
---

# Auth via Clerk

Every sign-in, session, route guard, and permission check uses Clerk. Do not add custom auth: no password hashing, session cookies, JWT libraries, NextAuth, or a homegrown user table for login.

Before writing Clerk code, read `.agents/skills/clerk-nextjs-patterns/SKILL.md` and the reference it names for the task. That skill is the source of truth. This app uses `@clerk/nextjs` 7, so follow the current patterns there and skip the Core 2 callouts.

## How this app is wired

- `proxy.ts` keeps a bare `clerkMiddleware()`. Do not add `createRouteMatcher` or route checks there.
- Protect each page, Route Handler, and Server Action with `await auth.protect()` from `@clerk/nextjs/server`.
- Server code uses `await auth()` from `@clerk/nextjs/server`. Client code uses `useAuth()` from `@clerk/nextjs`. Do not mix them.
- `cacheComponents` is on. Read `auth()` or `currentUser()`, and render server `<Show>`, inside `<Suspense>`. A page that calls `auth.protect()` stays as is and gets a sibling `loading.tsx`.
- Signed-out API access returns 401. Missing permission returns 403.

```tsx
// ❌ BAD — custom session
const token = cookieStore.get("session")?.value

// ✅ GOOD — Clerk on the server
import { auth } from "@clerk/nextjs/server"

const { isAuthenticated, userId } = await auth()
```
