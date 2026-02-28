# Route Guards - Usage Examples

This file demonstrates various patterns for using route guards in React Router 7.

## Important: SSR Compatibility

⚠️ **Always use `useLoaderData()` instead of client-side hooks like `authClient.useSession()`** when SSR is enabled. Return the session data from your loader to avoid "Cannot read properties of undefined" errors on page refresh.

✅ **Correct:**

```typescript
export async function loader({ request }: Route.LoaderArgs) {
  const session = await requireAuth(request);
  return { session }; // Return session from loader
}

export default function MyPage() {
  const { session } = useLoaderData<typeof loader>(); // Use loader data
  return <div>{session.user.email}</div>;
}
```

❌ **Incorrect (breaks on SSR/refresh):**

```typescript
export default function MyPage() {
  const { data: session } = authClient.useSession(); // ❌ Fails during SSR
  return <div>{session.user.email}</div>;
}
```

## Basic Protection

### Require Authentication

```typescript
import type { Route } from "./+types/dashboard";
import { requireAuth } from "@/lib/route-guards.server";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await requireAuth(request);
  return { session }; // Always return session for SSR
}
```

### Require Guest (redirect authenticated users)

```typescript
import type { Route } from "./+types/login";
import { requireGuest } from "@/lib/route-guards.server";

export async function loader({ request }: Route.LoaderArgs) {
  await requireGuest(request);
  return null;
}
```

## Advanced Patterns

### Protected Route with Data

```typescript
import type { Route } from "./+types/dashboard";
import { requireAuth } from "@/lib/route-guards.server";
import { getUserData } from "@/lib/data";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await requireAuth(request);

  // Now you have the session and can fetch user-specific data
  const userData = await getUserData(session.user.id);

  return { user: session.user, userData };
}
```

### Optional Authentication

```typescript
import type { Route } from "./+types/home";
import { getOptionalAuth } from "@/lib/route-guards.server";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await getOptionalAuth(request);

  // Page works for both authenticated and unauthenticated users
  return { user: session?.user ?? null };
}
```

### Role-Based Protection

```typescript
import type { Route } from "./+types/admin";
import { requireAuth } from "@/lib/route-guards.server";
import { redirect } from "react-router";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await requireAuth(request);

  // Custom role check
  if (session.user.role !== "admin") {
    throw redirect("/"); // Redirect non-admins
  }

  return { user: session.user };
}
```

### Custom Redirect After Login

```typescript
import type { Route } from "./+types/settings";
import { requireAuth } from "@/lib/route-guards.server";

export async function loader({ request }: Route.LoaderArgs) {
  // User will be redirected to /login?redirectTo=/settings
  // After login, they'll come back to this page
  await requireAuth(request);
  return null;
}
```

### Nested Layout with Protection

```typescript
// app/routes/dashboard._index.tsx
import type { Route } from "./+types/dashboard._index";
import { requireAuth } from "@/lib/route-guards.server";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await requireAuth(request);
  return { user: session.user };
}

export default function DashboardLayout() {
  return (
    <div>
      <nav>{/* Protected navigation */}</nav>
      <Outlet />
    </div>
  );
}
```

## Extending Route Guards

You can create custom guards for specific use cases:

```typescript
// app/lib/custom-guards.server.ts
import { requireAuth } from "./route-guards.server";
import { redirect } from "react-router";
import { db } from "./db";

/**
 * Require admin role
 */
export async function requireAdmin(request: Request) {
  const session = await requireAuth(request);

  if (session.user.role !== "admin") {
    throw redirect("/unauthorized");
  }

  return session;
}

/**
 * Require email verification
 */
export async function requireVerifiedEmail(request: Request) {
  const session = await requireAuth(request);

  if (!session.user.emailVerified) {
    throw redirect("/verify-email");
  }

  return session;
}

/**
 * Require subscription
 */
export async function requireSubscription(request: Request) {
  const session = await requireAuth(request);

  const subscription = await db.query.subscriptions.findFirst({
    where: (subscriptions, { eq }) => eq(subscriptions.userId, session.user.id),
  });

  if (!subscription || subscription.status !== "active") {
    throw redirect("/pricing");
  }

  return { session, subscription };
}
```

## Benefits

✅ **Reusable** - Write once, use everywhere
✅ **Type-safe** - Full TypeScript support
✅ **Composable** - Combine multiple guards
✅ **Automatic redirects** - Includes redirect URL for seamless UX
✅ **Server-side** - No client-side flash of content
✅ **Testable** - Easy to unit test guard logic
