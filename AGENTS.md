# SnapFlow React - Agent Context

## Project Overview

SnapFlow is a modern web application built with React Router 7 framework mode, TypeScript, and Tailwind CSS v4. This document provides context for AI agents working on this codebase.

## Technology Stack

### Core Framework

- **React 19** - Latest React with modern features (no forwardRef needed)
- **React Router 7** - Framework mode with file-based routing, loaders, actions
- **TypeScript 5.7+** - Strict mode enabled for maximum type safety
- **Vite 6** - Lightning-fast build tool and dev server

### Styling

- **Tailwind CSS v4** - CSS-first configuration with `@theme` directive
- **Design System** - OKLCH color space for better color perception
- **Dark Mode** - Class-based dark mode with system preference detection
- **Responsive** - Mobile-first responsive design

### Code Quality

- **ESLint 9** - Flat config format with TypeScript, React, React Hooks plugins
- **Prettier 3** - Consistent code formatting (2-space indent, LF line endings)
- **TypeScript strict** - No implicit any, strict null checks, etc.

### Package Manager

- **Yarn 1.x** - Classic Yarn for dependency management

## Project Structure

```
snapflow-react/
├── app/                          # Application source (React Router convention)
│   ├── routes/                   # Route modules
│   │   ├── home.tsx             # Homepage (index route)
│   │   └── about.tsx            # About page
│   ├── lib/                     # Utility functions
│   │   └── utils.ts             # cn() helper for classnames
│   ├── root.tsx                 # Root layout (required by React Router)
│   ├── routes.ts                # Route configuration (required)
│   └── app.css                  # Tailwind v4 CSS-first config
├── .agents/skills/              # Agent skill documentation
│   ├── react-router-framework-mode/
│   ├── tailwind-design-system/
│   ├── architecture-patterns/
│   └── test-driven-development/
├── .vscode/                     # VS Code configuration
│   └── mcp.json                # Chrome DevTools MCP server
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── vite.config.ts               # Vite build configuration
├── react-router.config.ts       # React Router config (SPA mode)
├── eslint.config.js             # ESLint flat config
├── prettier.config.js           # Prettier configuration
├── .editorconfig                # Editor settings (2-space indent)
└── .gitignore                   # Git ignore rules
```

## Key Patterns & Conventions

### React Router Framework Mode

This project uses React Router 7's framework mode, which provides:

- **File-based routing** configured in `app/routes.ts`
- **Root layout** in `app/root.tsx` (only required file)
- **Route modules** export `loader`, `action`, `meta`, `default` component
- **SPA mode** currently (`ssr: false` in react-router.config.ts)

#### Critical Patterns

1. **Forms** - Use `<Form method="get">` for search forms, NOT `onSubmit`
2. **Inline mutations** - Use `useFetcher`, NOT `<Form>` (which navigates)
3. **Global UI** - Navigation, footer, providers go in `root.tsx`, not separate layouts
4. **Nested routes** - Prefer nested routes over flat structures for shared layouts

See `.agents/skills/react-router-framework-mode/` for detailed guidance.

### Tailwind CSS v4 (CSS-First)

**Important:** This project uses Tailwind v4, which differs significantly from v3:

- **No `tailwind.config.ts`** - Configuration is in CSS using `@theme` directive
- **CSS-first** - All theme customization in `app/app.css`
- **Dark mode** - Custom variant: `@custom-variant dark (&:where(.dark, .dark *))`
- **OKLCH colors** - Better color perception than RGB/HSL
- **Design tokens** - Semantic naming (background, foreground, primary, etc.)

#### Layout Shift Prevention

The project includes `scrollbar-gutter: stable` on the `html` element to prevent navigation bar width changes when scrollbars appear/disappear.

See `.agents/skills/tailwind-design-system/` for component patterns.

### TypeScript Configuration

- **Module resolution**: `bundler` (for Vite compatibility)
- **Path alias**: `@/*` maps to `./app/*`
- **Strict mode**: Enabled for maximum type safety
- **JSX**: `react-jsx` (no need to import React)
- **No emit**: TypeScript is type-checking only (Vite handles transpilation)

### Code Style

From `.editorconfig`:

- 2-space indentation
- LF line endings (Unix-style)
- UTF-8 encoding
- Trim trailing whitespace
- Final newline in files

## Development Commands

```bash
yarn dev        # Start development server (http://localhost:5173)
yarn build      # Build for production
yarn start      # Serve production build
yarn lint       # Run ESLint (fix code quality issues)
yarn format     # Format code with Prettier (fix formatting)
yarn typecheck  # Check TypeScript types
```

**Note for Agents**: Always run `yarn lint` and `yarn format` after modifying code files.

## Important Context for Agents

### When Adding New Routes

1. Create route module in `app/routes/`
2. Add route to `app/routes.ts` using `route()` or `index()` helpers
3. Export `meta()` function for page title/description
4. Export default component
5. Optional: Export `loader` (data fetching) or `action` (mutations)

### When Styling Components

1. Use semantic color tokens (`bg-background`, `text-foreground`, etc.)
2. Support dark mode (use `dark:` variant)
3. Mobile-first responsive design (use `md:`, `lg:` breakpoints)
4. Use `cn()` utility from `@/lib/utils` for conditional classes

### When Adding Dependencies

1. Use `yarn add` (not npm)
2. Prefer React Router patterns over external routing libraries
3. Check Tailwind v4 compatibility for UI libraries

### Code Quality Workflow

**IMPORTANT**: After modifying any code, always run these commands to ensure code quality:

```bash
yarn lint      # Fix linting issues
yarn format    # Format code with Prettier
```

These commands should be run:

- After creating or modifying any TypeScript/JavaScript files
- After creating or modifying React components
- Before committing code changes
- After resolving merge conflicts

Running these ensures the codebase maintains consistent style and catches potential issues early.

### File Naming Conventions

- **Route modules**: `kebab-case.tsx` (e.g., `user-profile.tsx`)
- **Components**: `PascalCase.tsx` (e.g., `Button.tsx`)
- **Utilities**: `camelCase.ts` (e.g., `formatDate.ts`)
- **Config files**: Standard names (e.g., `vite.config.ts`)

### React 19 Notes

- No `forwardRef` needed - `ref` is a regular prop
- Use `ref` prop directly: `{ ref, ...props }: Props & { ref?: Ref<T> }`

## Architecture Guidance

The project follows modern React patterns with a focus on:

- **Type safety** - Comprehensive TypeScript coverage
- **Performance** - Vite for fast dev/build, React Router for optimized routing
- **Developer experience** - Hot module replacement, linting, formatting
- **Accessibility** - Semantic HTML, ARIA labels where needed
- **Maintainability** - Clear structure, consistent patterns

For detailed architecture patterns, see `.agents/skills/architecture-patterns/`.

## Common Tasks

### Adding a New Page

```bash
# 1. Create route module
touch app/routes/new-page.tsx

# 2. Add to app/routes.ts
# route("new-page", "./routes/new-page.tsx")

# 3. Add navigation link in app/root.tsx if needed
```

### Creating a Component

```bash
# Create in app/components/ (you may need to create this directory)
mkdir -p app/components/ui
touch app/components/ui/button.tsx
```

### Debugging

- Use Chrome DevTools MCP (configured in `.vscode/mcp.json`)
- React DevTools available in browser
- TypeScript errors: `yarn typecheck`
- Lint errors: `yarn lint`

## Version Information

- Project created: February 27, 2026
- React Router: v7.1.0+
- React: v19.0.0+
- Tailwind CSS: v4.0.0+
- TypeScript: v5.7.0+
- Node.js: Check `.nvmrc` or `package.json` engines field

## Git Workflow

The project uses conventional commits:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

## Additional Resources

- [React Router Docs](https://reactrouter.com/docs)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Vite Guide](https://vitejs.dev/guide/)

---

**Last Updated:** February 27, 2026
