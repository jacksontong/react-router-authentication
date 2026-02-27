export function meta() {
  return [
    { title: "SnapFlow - Home" },
    { name: "description", content: "Welcome to SnapFlow" },
  ];
}

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Welcome to SnapFlow
          </h1>
          <p className="text-xl text-muted-foreground">
            A modern React Router framework website with TypeScript, Tailwind CSS, and
            dark mode support
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Fast & Modern</h3>
            <p className="text-sm text-muted-foreground">
              Built with React Router 7 framework mode and Vite for lightning-fast
              development and production builds.
            </p>
          </div>

          <div className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Beautiful Design</h3>
            <p className="text-sm text-muted-foreground">
              Styled with Tailwind CSS v4, featuring dark mode support and fully
              responsive design for all devices.
            </p>
          </div>

          <div className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Type-Safe</h3>
            <p className="text-sm text-muted-foreground">
              Full TypeScript support with strict mode enabled, ESLint, and Prettier for
              consistent code quality.
            </p>
          </div>
        </div>

        <div className="mt-16 p-8 rounded-lg border border-border bg-card">
          <h2 className="text-2xl font-semibold mb-4">Getting Started</h2>
          <div className="space-y-3 text-muted-foreground">
            <p>This website is built using the latest web development technologies:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>React Router 7 (Framework Mode)</li>
              <li>TypeScript with strict mode</li>
              <li>Tailwind CSS v4 with CSS-first configuration</li>
              <li>ESLint & Prettier for code quality</li>
              <li>Vite for blazing fast builds</li>
              <li>Yarn as package manager</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
