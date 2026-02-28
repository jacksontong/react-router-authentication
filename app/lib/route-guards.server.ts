import { redirect } from "react-router";
import { auth } from "./auth.server";

/**
 * Route guard that requires authentication.
 * Redirects to login if user is not authenticated.
 *
 * @param request - The request object from the loader
 * @param redirectTo - Optional URL to redirect to after login (default: current URL)
 * @returns The authenticated session
 *
 * @example
 * export async function loader({ request }: Route.LoaderArgs) {
 *   const session = await requireAuth(request);
 *   // User is authenticated, proceed with loader logic
 *   return { user: session.user };
 * }
 */
export async function requireAuth(request: Request, redirectTo?: string) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    const url = new URL(request.url);
    const loginUrl = redirectTo
      ? `/login?redirectTo=${encodeURIComponent(redirectTo)}`
      : `/login?redirectTo=${encodeURIComponent(url.pathname + url.search)}`;

    throw redirect(loginUrl);
  }

  return session;
}

/**
 * Route guard that requires a guest (unauthenticated user).
 * Redirects authenticated users away from auth pages (login, signup).
 *
 * @param request - The request object from the loader
 * @param redirectTo - URL to redirect authenticated users to (default: "/")
 *
 * @example
 * export async function loader({ request }: Route.LoaderArgs) {
 *   await requireGuest(request);
 *   // User is not authenticated, show login/signup page
 *   return null;
 * }
 */
export async function requireGuest(request: Request, redirectTo: string = "/") {
  const session = await auth.api.getSession({ headers: request.headers });

  if (session) {
    throw redirect(redirectTo);
  }

  return null;
}

/**
 * Get the current session without redirecting.
 * Useful when authentication is optional.
 *
 * @param request - The request object from the loader
 * @returns The session if authenticated, null otherwise
 *
 * @example
 * export async function loader({ request }: Route.LoaderArgs) {
 *   const session = await getOptionalAuth(request);
 *   return { user: session?.user ?? null };
 * }
 */
export async function getOptionalAuth(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers });
  return session;
}
