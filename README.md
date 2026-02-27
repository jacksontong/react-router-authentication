# SnapFlow React

A modern, full-featured web application built with React Router 7 framework mode, TypeScript, and Tailwind CSS v4.

## ✨ Features

- 🚀 **React Router 7** - Framework mode with file-based routing, loaders, and actions
- 📘 **TypeScript** - Strict mode enabled for maximum type safety
- 🎨 **Tailwind CSS v4** - CSS-first configuration with design tokens
- 🌓 **Dark Mode** - System preference detection with manual toggle
- 📱 **Responsive Design** - Mobile-first approach, works on all devices
- ⚡ **Vite** - Lightning-fast HMR and optimized production builds
- 🧹 **ESLint & Prettier** - Consistent code quality and formatting
- 🎯 **Type-Safe Routing** - Auto-generated route types

## 🛠️ Tech Stack

- [React 19](https://react.dev/) - UI library
- [React Router 7](https://reactrouter.com/) - Framework mode
- [TypeScript 5.7+](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS
- [Vite 6](https://vitejs.dev/) - Build tool
- [Yarn](https://yarnpkg.com/) - Package manager

## 📋 Prerequisites

- Node.js 18+ (check with `node --version`)
- Yarn 1.x (check with `yarn --version`)

## 🚀 Getting Started

### Installation

Clone the repository and install dependencies:

```bash
# Clone the repository
git clone <repository-url>
cd snapflow-react

# Install dependencies
yarn install
```

### Development

Start the development server:

```bash
yarn dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. Changes will hot-reload automatically.

### Build for Production

```bash
# Build the application
yarn build

# Preview the production build locally
yarn start
```

## 📝 Available Scripts

| Command          | Description                                       |
| ---------------- | ------------------------------------------------- |
| `yarn dev`       | Start development server at http://localhost:5173 |
| `yarn build`     | Build for production                              |
| `yarn start`     | Serve production build                            |
| `yarn lint`      | Run ESLint to check code quality                  |
| `yarn format`    | Format code with Prettier                         |
| `yarn typecheck` | Check TypeScript types without emitting           |

## 📁 Project Structure

```
snapflow-react/
├── app/                      # Application source
│   ├── routes/              # Route modules
│   │   ├── home.tsx        # Homepage
│   │   └── about.tsx       # About page
│   ├── lib/                # Utility functions
│   │   └── utils.ts        # Helper utilities
│   ├── root.tsx            # Root layout with navigation
│   ├── routes.ts           # Route configuration
│   └── app.css             # Tailwind CSS config
├── public/                  # Static assets
├── .vscode/                # VS Code settings
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── vite.config.ts          # Vite config
└── react-router.config.ts  # React Router config
```

## 🎨 Styling

This project uses **Tailwind CSS v4** with a CSS-first configuration approach:

- Theme defined in `app/app.css` using `@theme` directive
- OKLCH color space for better color perception
- Semantic color tokens (background, foreground, primary, etc.)
- Dark mode with class-based variant
- Responsive utilities for mobile-first design

### Color Tokens

```css
/* Light mode */
--color-background
--color-foreground
--color-primary
--color-secondary
--color-muted
--color-accent
--color-border

/* Automatically switches in dark mode */
```

## 🌓 Dark Mode

Dark mode is automatically detected from system preferences and can be toggled manually using the button in the navigation bar. The preference is saved in localStorage.

## 🧭 Routing

Routes are configured in `app/routes.ts`:

```typescript
export default [
  index("./routes/home.tsx"),
  route("about", "./routes/about.tsx"),
] satisfies RouteConfig;
```

### Adding a New Route

1. Create a new file in `app/routes/`:

```typescript
// app/routes/new-page.tsx
export function meta() {
  return [
    { title: "New Page" },
    { name: "description", content: "Description" },
  ];
}

export default function NewPage() {
  return <div>Your content here</div>;
}
```

2. Add it to `app/routes.ts`:

```typescript
route("new-page", "./routes/new-page.tsx");
```

3. Add navigation link in `app/root.tsx` if needed.

## 🔧 Configuration

### TypeScript

Configured with strict mode in `tsconfig.json`. Path alias `@/*` maps to `./app/*`.

### ESLint

Flat config format (ESLint 9+) with React, React Hooks, and TypeScript plugins.

### Prettier

2-space indentation, single quotes, trailing commas. Runs automatically with `yarn format`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Tests
- `chore:` - Maintenance

## 📚 Learn More

- [React Router Documentation](https://reactrouter.com/docs)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Vite Guide](https://vitejs.dev/guide/)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💡 AI Agent Context

For AI agents working on this codebase, see [AGENTS.md](AGENTS.md) for detailed technical context, patterns, and conventions.

---

Built with ❤️ using React Router, TypeScript, and Tailwind CSS
