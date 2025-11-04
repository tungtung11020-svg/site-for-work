# site-for-work

This project defines a foundational design system that includes SCSS design tokens, global styles, and responsive grid utilities. A demo page is provided to showcase the tokens in action.

## Getting started

Install dependencies and build the CSS bundle:

```bash
npm install
npm run build:css
```

## Available scripts

- `npm run build:css` &mdash; compile `src/styles/main.scss` to `src/styles/main.css`
- `npm run watch:css` &mdash; watch and rebuild the CSS during development

## Directory structure

```
src/
├── index.html         # Sample page verifying tokens and utilities
└── styles/
    ├── _tokens.scss   # Design tokens
    ├── _base.scss     # Global base styles and CSS variables
    ├── _grid.scss     # Grid utilities and responsive helpers
    ├── _demo.scss     # Styles used only on the sample page
    └── main.scss      # Entry point importing all modules
```

See [DESIGN_TOKENS.md](./DESIGN_TOKENS.md) for full documentation of the token system.
