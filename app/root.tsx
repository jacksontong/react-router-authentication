import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  NavLink,
  useLoaderData,
  useNavigate,
} from "react-router";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth.client";
import { auth } from "@/lib/auth.server";
import type { Route } from "./+types/root";
import "./app.css";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await auth.api.getSession({ headers: request.headers });
  return { session };
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { session } = useLoaderData<typeof loader>();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);

  // Check if user is actually authenticated
  const isAuthenticated = !!session?.user;

  useEffect(() => {
    // Check system preference on mount
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const stored = localStorage.getItem("theme");
    const shouldBeDark = stored === "dark" || (!stored && prefersDark);

    setIsDark(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDark = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", !isDark ? "dark" : "light");
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    navigate("/", { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-border bg-card border-b">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <h1 className="text-foreground text-xl font-semibold">SnapFlow</h1>
              <div className="hidden gap-6 md:flex">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `hover:text-primary text-sm font-medium transition-colors ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `hover:text-primary text-sm font-medium transition-colors ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`
                  }
                >
                  About
                </NavLink>
                {isAuthenticated ? (
                  <>
                    <NavLink
                      to="/profile"
                      className={({ isActive }) =>
                        `hover:text-primary text-sm font-medium transition-colors ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`
                      }
                    >
                      Profile
                    </NavLink>
                    <button
                      onClick={handleSignOut}
                      className="hover:text-primary text-muted-foreground cursor-pointer text-sm font-medium transition-colors"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/login"
                      className={({ isActive }) =>
                        `hover:text-primary text-sm font-medium transition-colors ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`
                      }
                    >
                      Login
                    </NavLink>
                    <NavLink
                      to="/signup"
                      className={({ isActive }) =>
                        `hover:text-primary text-sm font-medium transition-colors ${
                          isActive ? "text-foreground" : "text-muted-foreground"
                        }`
                      }
                    >
                      Sign Up
                    </NavLink>
                  </>
                )}
              </div>
            </div>
            <button
              onClick={toggleDark}
              className="hover:bg-accent rounded-md p-2 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDark ? (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>
          </div>
          <div className="mt-4 flex gap-4 md:hidden">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-primary text-sm font-medium transition-colors ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `hover:text-primary text-sm font-medium transition-colors ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`
              }
            >
              About
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-border bg-card mt-auto border-t">
        <div className="container mx-auto px-4 py-6">
          <p className="text-muted-foreground text-center text-sm">
            © 2026 SnapFlow. Built with React Router & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
