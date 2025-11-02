# site-for-work

My site for work — a multi-page portfolio application built with Vite, TypeScript, and SCSS.

## Project Structure

```
site-for-work/
├── src/
│   ├── shared/         # Shared modules (layout components, utilities)
│   ├── styles/         # Global SCSS styles
│   ├── main.ts         # Home page entry
│   ├── services.ts     # Services page entry
│   └── works.ts        # Works page entry
├── index.html          # Home page
├── services.html       # Services page
├── works.html          # Works page
└── vite.config.ts      # Vite configuration with MPA setup
```

## Setup

Install dependencies:

```bash
npm install
```

## Available Scripts

- `npm run dev` — Start development server with hot module replacement
- `npm run build` — Type-check and build for production
- `npm run preview` — Preview production build locally
- `npm run lint` — Lint TypeScript and SCSS files
- `npm run lint:ts` — Lint TypeScript files only
- `npm run lint:style` — Lint SCSS files only
- `npm run format` — Format code with Prettier
- `npm run format:check` — Check code formatting without making changes

## Features

- **Multi-page Application**: Three entry points (Home, Services, Works)
- **TypeScript**: Strict type checking with modern ESNext features
- **SCSS**: Global styles with scoped component styling support
- **Path Aliases**: Configured `@/`, `@styles/`, `@shared/` for cleaner imports
- **Linting & Formatting**: ESLint, Stylelint, and Prettier for code quality
- **Hot Module Replacement**: Fast development experience with Vite

## Configuration

- **TypeScript**: `tsconfig.json` with strict mode and path aliases
- **Vite**: `vite.config.ts` with multi-page input configuration
- **ESLint**: `.eslintrc.cjs` for TypeScript linting
- **Stylelint**: `.stylelintrc.json` for SCSS linting
- **Prettier**: `prettier.config.cjs` for consistent formatting
- **EditorConfig**: `.editorconfig` for cross-editor consistency

## Building for Production

The build process creates optimized static pages in the `dist/` directory:

```bash
npm run build
```

Each HTML page is processed with its associated TypeScript entry, preserving semantic URLs:

- `dist/index.html` → Home page
- `dist/services.html` → Services page
- `dist/works.html` → Works page
