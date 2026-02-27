export function meta() {
  return [
    { title: "SnapFlow - About" },
    { name: "description", content: "Learn more about SnapFlow" },
  ];
}

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">About SnapFlow</h1>
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-lg text-muted-foreground mb-8">
            SnapFlow is a modern web application built with the latest technologies and
            best practices in React development.
          </p>

          <div className="space-y-8">
            <section className="p-6 rounded-lg border border-border bg-card">
              <h2 className="text-2xl font-semibold mb-4">Our Technology Stack</h2>
              <p className="text-muted-foreground mb-4">
                We leverage cutting-edge tools to deliver a fast, reliable, and
                maintainable application:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Frontend Framework
                  </h3>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>React 19 with latest features</li>
                    <li>React Router 7 framework mode</li>
                    <li>TypeScript for type safety</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Styling & UI</h3>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Tailwind CSS v4</li>
                    <li>Dark mode support</li>
                    <li>Responsive design</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Build Tools</h3>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Vite for fast builds</li>
                    <li>Yarn package manager</li>
                    <li>Hot module replacement</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Code Quality</h3>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>ESLint for linting</li>
                    <li>Prettier for formatting</li>
                    <li>TypeScript strict mode</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="p-6 rounded-lg border border-border bg-card">
              <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-primary mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-foreground">Framework Mode Routing:</strong>{" "}
                    Full-featured routing with loaders, actions, and nested layouts
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-primary mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-foreground">Dark Mode:</strong> System
                    preference detection with manual toggle and local storage persistence
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-primary mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-foreground">Mobile Responsive:</strong> Fully
                    responsive design that works seamlessly on all devices
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-primary mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-foreground">Type Safety:</strong>{" "}
                    Comprehensive TypeScript coverage with strict configuration
                  </span>
                </li>
              </ul>
            </section>

            <section className="p-6 rounded-lg border border-border bg-card">
              <h2 className="text-2xl font-semibold mb-4">Development Commands</h2>
              <div className="space-y-2 font-mono text-sm">
                <div className="p-3 rounded bg-muted">
                  <span className="text-muted-foreground">$ </span>
                  <span className="text-foreground">yarn dev</span>
                  <span className="text-muted-foreground ml-4">
                    # Start development server
                  </span>
                </div>
                <div className="p-3 rounded bg-muted">
                  <span className="text-muted-foreground">$ </span>
                  <span className="text-foreground">yarn build</span>
                  <span className="text-muted-foreground ml-4">
                    # Build for production
                  </span>
                </div>
                <div className="p-3 rounded bg-muted">
                  <span className="text-muted-foreground">$ </span>
                  <span className="text-foreground">yarn lint</span>
                  <span className="text-muted-foreground ml-4"># Run ESLint</span>
                </div>
                <div className="p-3 rounded bg-muted">
                  <span className="text-muted-foreground">$ </span>
                  <span className="text-foreground">yarn format</span>
                  <span className="text-muted-foreground ml-4">
                    # Format with Prettier
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
