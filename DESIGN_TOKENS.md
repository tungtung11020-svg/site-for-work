# Design Tokens Documentation

This document provides comprehensive documentation for the design tokens, global styles, and grid utilities defined in this project.

## Table of Contents

- [Overview](#overview)
- [Design Tokens](#design-tokens)
  - [Color Palette](#color-palette)
  - [Opacity Levels](#opacity-levels)
  - [Blur Radii](#blur-radii)
  - [Shadow Presets](#shadow-presets)
  - [Border Radii](#border-radii)
  - [Spacing Scale](#spacing-scale)
  - [Typography Scale](#typography-scale)
  - [Responsive Breakpoints](#responsive-breakpoints)
  - [Z-Index Scale](#z-index-scale)
  - [Transitions](#transitions)
- [Global Base Styles](#global-base-styles)
- [Grid System](#grid-system)
- [Usage](#usage)

---

## Overview

The design token system is built using SCSS and provides a comprehensive set of variables and utilities for consistent styling across the application. The system includes:

- **Design Tokens**: Variables for colors, spacing, typography, shadows, and more
- **Global Base Styles**: CSS resets, typography defaults, form element styles, and accessibility features
- **Grid System**: Responsive 12-column (desktop) and 4-column (mobile) grid utilities
- **CSS Custom Properties**: CSS variables for dynamic runtime usage

---

## Design Tokens

All design tokens are defined in `src/styles/_tokens.scss`.

### Color Palette

#### Base Colors
```scss
$color-black: #000000;
$color-white: #ffffff;
```

#### Gray Scale
```scss
$color-gray-900: #0a0a0a;
$color-gray-800: #1a1a1a;
$color-gray-700: #2a2a2a;
$color-gray-600: #3a3a3a;
$color-gray-500: #5a5a5a;
$color-gray-400: #7a7a7a;
$color-gray-300: #9a9a9a;
$color-gray-200: #c0c0c0;
$color-gray-100: #e0e0e0;
```

#### Accent Colors
```scss
$color-primary: #00ff88;
$color-primary-dark: #00cc6a;
$color-primary-light: #66ffbb;

$color-secondary: #8800ff;
$color-secondary-dark: #6600cc;
$color-secondary-light: #aa66ff;

$color-accent: #ff0088;
$color-accent-dark: #cc006a;
$color-accent-light: #ff66bb;
```

#### Semantic Colors
```scss
$color-success: #00ff88;
$color-warning: #ffaa00;
$color-error: #ff0044;
$color-info: #00aaff;
```

#### Usage Colors (Background, Text, Border)
```scss
// Backgrounds
$color-bg-primary: $color-black;
$color-bg-secondary: $color-gray-900;
$color-bg-tertiary: $color-gray-800;

// Text
$color-text-primary: $color-white;
$color-text-secondary: $color-gray-200;
$color-text-tertiary: $color-gray-400;
$color-text-disabled: $color-gray-500;

// Borders
$color-border-primary: $color-gray-700;
$color-border-secondary: $color-gray-600;
$color-border-focus: $color-primary;
```

### Opacity Levels

Standardized opacity values for various UI states:

```scss
$opacity-0: 0;
$opacity-10: 0.1;
$opacity-20: 0.2;
$opacity-30: 0.3;
$opacity-40: 0.4;
$opacity-50: 0.5;
$opacity-60: 0.6;
$opacity-70: 0.7;
$opacity-80: 0.8;
$opacity-90: 0.9;
$opacity-100: 1;

// Semantic
$opacity-disabled: $opacity-40;
$opacity-hover: $opacity-80;
$opacity-overlay: $opacity-60;
```

### Blur Radii

Blur values for glassmorphism and backdrop effects:

```scss
$blur-none: 0;
$blur-xs: 4px;
$blur-sm: 8px;
$blur-md: 12px;
$blur-lg: 16px;
$blur-xl: 24px;
$blur-2xl: 32px;
$blur-3xl: 48px;
```

### Shadow Presets

#### Neumorphic Shadows (Double Light/Dark)

**Inset Shadows** (pressed/recessed effect):
```scss
$shadow-neumorphic-inset-sm: 
  inset 2px 2px 4px rgba(0, 0, 0, 0.4),
  inset -2px -2px 4px rgba(255, 255, 255, 0.05);

$shadow-neumorphic-inset-md: 
  inset 4px 4px 8px rgba(0, 0, 0, 0.4),
  inset -4px -4px 8px rgba(255, 255, 255, 0.05);

$shadow-neumorphic-inset-lg: 
  inset 6px 6px 12px rgba(0, 0, 0, 0.4),
  inset -6px -6px 12px rgba(255, 255, 255, 0.05);
```

**Outset Shadows** (raised/embossed effect):
```scss
$shadow-neumorphic-outset-sm: 
  2px 2px 4px rgba(0, 0, 0, 0.5),
  -2px -2px 4px rgba(255, 255, 255, 0.03);

$shadow-neumorphic-outset-md: 
  4px 4px 8px rgba(0, 0, 0, 0.5),
  -4px -4px 8px rgba(255, 255, 255, 0.03);

$shadow-neumorphic-outset-lg: 
  6px 6px 12px rgba(0, 0, 0, 0.5),
  -6px -6px 12px rgba(255, 255, 255, 0.03);

$shadow-neumorphic-outset-xl: 
  8px 8px 16px rgba(0, 0, 0, 0.5),
  -8px -8px 16px rgba(255, 255, 255, 0.03);
```

#### Standard Drop Shadows
```scss
$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.5);
$shadow-md: 0 4px 6px rgba(0, 0, 0, 0.5);
$shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);
$shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.5);
$shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.6);

$shadow-focus: 0 0 0 3px rgba($color-primary, 0.3);
```

### Border Radii

Standardized border radius values for consistent rounded corners:

```scss
$radius-none: 0;
$radius-xs: 2px;
$radius-sm: 4px;
$radius-md: 6px;
$radius-lg: 8px;
$radius-xl: 12px;
$radius-2xl: 16px;
$radius-3xl: 24px;
$radius-full: 9999px;
$radius-circle: 50%;
```

### Spacing Scale

Consistent spacing values based on an 8px base unit:

```scss
$spacing-0: 0;
$spacing-1: 4px;    // 0.25rem
$spacing-2: 8px;    // 0.5rem
$spacing-3: 12px;   // 0.75rem
$spacing-4: 16px;   // 1rem
$spacing-5: 20px;   // 1.25rem
$spacing-6: 24px;   // 1.5rem
$spacing-7: 28px;   // 1.75rem
$spacing-8: 32px;   // 2rem
$spacing-10: 40px;  // 2.5rem
$spacing-12: 48px;  // 3rem
$spacing-16: 64px;  // 4rem
$spacing-20: 80px;  // 5rem
$spacing-24: 96px;  // 6rem
$spacing-32: 128px; // 8rem
$spacing-40: 160px; // 10rem
$spacing-48: 192px; // 12rem
$spacing-56: 224px; // 14rem
$spacing-64: 256px; // 16rem
```

### Typography Scale

#### Font Families
```scss
$font-family-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
                   'Helvetica Neue', Arial, sans-serif;
$font-family-serif: Georgia, Cambria, 'Times New Roman', Times, serif;
$font-family-mono: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', 
                   Consolas, 'Courier New', monospace;
```

#### Font Sizes
```scss
$font-size-xs: 12px;    // 0.75rem
$font-size-sm: 14px;    // 0.875rem
$font-size-base: 16px;  // 1rem
$font-size-lg: 18px;    // 1.125rem
$font-size-xl: 20px;    // 1.25rem
$font-size-2xl: 24px;   // 1.5rem
$font-size-3xl: 30px;   // 1.875rem
$font-size-4xl: 36px;   // 2.25rem
$font-size-5xl: 48px;   // 3rem
$font-size-6xl: 60px;   // 3.75rem
$font-size-7xl: 72px;   // 4.5rem
$font-size-8xl: 96px;   // 6rem
$font-size-9xl: 128px;  // 8rem
```

#### Font Weights
```scss
$font-weight-thin: 100;
$font-weight-extra-light: 200;
$font-weight-light: 300;
$font-weight-regular: 400;
$font-weight-medium: 500;
$font-weight-semi-bold: 600;
$font-weight-bold: 700;
$font-weight-extra-bold: 800;
$font-weight-black: 900;
```

#### Line Heights
```scss
$line-height-none: 1;
$line-height-tight: 1.25;
$line-height-snug: 1.375;
$line-height-normal: 1.5;
$line-height-relaxed: 1.625;
$line-height-loose: 2;
```

#### Letter Spacing
```scss
$letter-spacing-tighter: -0.05em;
$letter-spacing-tight: -0.025em;
$letter-spacing-normal: 0;
$letter-spacing-wide: 0.025em;
$letter-spacing-wider: 0.05em;
$letter-spacing-widest: 0.1em;
```

### Responsive Breakpoints

Breakpoints for responsive design:

```scss
$breakpoint-xs: 320px;
$breakpoint-sm: 640px;
$breakpoint-md: 768px;
$breakpoint-lg: 1024px;
$breakpoint-xl: 1280px;
$breakpoint-2xl: 1536px;
```

### Z-Index Scale

Layering control for consistent stacking contexts:

```scss
$z-index-base: 0;
$z-index-dropdown: 1000;
$z-index-sticky: 1020;
$z-index-fixed: 1030;
$z-index-modal-backdrop: 1040;
$z-index-modal: 1050;
$z-index-popover: 1060;
$z-index-tooltip: 1070;
```

### Transitions

Animation duration and easing functions:

```scss
// Durations
$transition-duration-fast: 150ms;
$transition-duration-base: 250ms;
$transition-duration-slow: 350ms;
$transition-duration-slower: 500ms;

// Easing functions
$transition-easing-linear: linear;
$transition-easing-ease: ease;
$transition-easing-ease-in: ease-in;
$transition-easing-ease-out: ease-out;
$transition-easing-ease-in-out: ease-in-out;
$transition-easing-cubic: cubic-bezier(0.4, 0, 0.2, 1);

// Common transitions
$transition-all: all $transition-duration-base $transition-easing-ease-in-out;
$transition-colors: color $transition-duration-base $transition-easing-ease-in-out,
                    background-color $transition-duration-base $transition-easing-ease-in-out,
                    border-color $transition-duration-base $transition-easing-ease-in-out;
$transition-opacity: opacity $transition-duration-base $transition-easing-ease-in-out;
$transition-transform: transform $transition-duration-base $transition-easing-cubic;
```

---

## Global Base Styles

Global base styles are defined in `src/styles/_base.scss` and include:

### CSS Reset

- Modern CSS reset for consistent cross-browser styling
- Box-sizing set to border-box for all elements
- Margin and padding reset
- Enhanced text rendering
- Responsive images

### Body Styles

- Background: `#000` (black)
- Default font family: System font stack (sans-serif)
- Font size: 16px base
- Line height: 1.5
- Color: white text on dark background

### CSS Custom Properties

All design tokens are also available as CSS variables (custom properties) under the `:root` selector for dynamic runtime usage:

```css
:root {
  --color-primary: #00ff88;
  --color-secondary: #8800ff;
  --spacing-4: 16px;
  --radius-md: 6px;
  /* ... and many more */
}
```

### Typography Defaults

- Responsive heading sizes (h1-h6)
- Bold font weight for headings
- Proper margin and spacing
- Support for `<code>` and `<pre>` elements with monospace font

### Link Styles

- Default color: primary color
- Hover: lighter primary color
- Active: darker primary color
- Focus-visible outline for accessibility

### Button Styles

- Primary button style with neumorphic hover effects
- Disabled state with reduced opacity
- Keyboard focus indicators
- Smooth transitions

### Form Element Styles

- Consistent styling for inputs, textareas, and selects
- Dark theme with proper contrast
- Focus states with border color and shadow
- Placeholder text styling

### Accessibility Features

- **Reduced Motion**: Respects `prefers-reduced-motion` media query
- **Focus Visible**: Enhanced focus indicators for keyboard navigation
- **Selection Styles**: Custom text selection colors
- **Scrollbar Styles**: Custom scrollbar for webkit browsers

---

## Grid System

The grid system is defined in `src/styles/_grid.scss` and provides a responsive layout system.

### Grid Configuration

```scss
$grid-columns-desktop: 12;
$grid-columns-mobile: 4;
$grid-gap-desktop: 24px;
$grid-gap-mobile: 16px;
$grid-container-max-width: 1440px;
$grid-container-padding: 16px;
```

### Grid Container

Apply the `.grid` class to create a grid container:

```html
<div class="grid">
  <!-- Grid items here -->
</div>
```

- **Mobile** (< 768px): 4-column grid
- **Desktop** (≥ 768px): 12-column grid

### Grid Gap Utilities

```scss
.grid-gap-xs  // 2px mobile, 3px desktop
.grid-gap-sm  // 3px mobile, 4px desktop
.grid-gap-md  // 4px mobile, 5px desktop
.grid-gap-lg  // 6px mobile, 6px desktop
.grid-gap-xl  // 8px mobile, 8px desktop
.grid-gap-2xl // 12px mobile, 16px desktop
```

### Grid Column Span (Mobile)

```scss
.grid-col-1  // Span 1 column
.grid-col-2  // Span 2 columns
.grid-col-3  // Span 3 columns
.grid-col-4  // Span 4 columns
```

### Grid Column Span (Desktop)

```scss
.grid-col-md-1   // Span 1 column on desktop
.grid-col-md-2   // Span 2 columns on desktop
.grid-col-md-3   // Span 3 columns on desktop
// ... up to
.grid-col-md-12  // Span 12 columns on desktop
```

### Example Usage

```html
<div class="grid grid-gap-md">
  <div class="grid-col-4 grid-col-md-6">
    Spans 4 columns on mobile, 6 on desktop
  </div>
  <div class="grid-col-4 grid-col-md-6">
    Spans 4 columns on mobile, 6 on desktop
  </div>
  <div class="grid-col-2 grid-col-md-3">
    Spans 2 columns on mobile, 3 on desktop
  </div>
</div>
```

### Grid Alignment Utilities

```scss
.grid-align-start    // Align items to start
.grid-align-center   // Align items to center
.grid-align-end      // Align items to end

.grid-justify-start  // Justify items to start
.grid-justify-center // Justify items to center
.grid-justify-end    // Justify items to end
```

### Responsive Helpers

```scss
@media (min-width: 1024px) {
  .grid-lg-cols-2   // 2 columns on large screens
  .grid-lg-cols-3   // 3 columns on large screens
  .grid-lg-cols-4   // 4 columns on large screens
  .grid-lg-cols-6   // 6 columns on large screens
  .grid-lg-cols-12  // 12 columns on large screens
}

@media (max-width: 640px) {
  .grid-sm-cols-1   // 1 column on small screens
  .grid-sm-cols-2   // 2 columns on small screens
  .grid-sm-cols-3   // 3 columns on small screens
}
```

---

## Usage

### Building the Styles

To compile the SCSS to CSS:

```bash
npm run build:css
```

To watch for changes and recompile automatically:

```bash
npm run watch:css
```

### Importing in HTML

```html
<link rel="stylesheet" href="styles/main.css" />
```

### Importing in SCSS

To use tokens in your own SCSS files:

```scss
@use './path/to/tokens' as *;

.my-component {
  color: $color-primary;
  padding: $spacing-4;
  border-radius: $radius-md;
}
```

### Using CSS Variables

In CSS or inline styles:

```css
.my-element {
  color: var(--color-primary);
  padding: var(--spacing-4);
  border-radius: var(--radius-md);
}
```

---

## File Structure

```
src/
├── styles/
│   ├── _tokens.scss   # Design token definitions
│   ├── _base.scss     # Global base styles and resets
│   ├── _grid.scss     # Grid system utilities
│   ├── _demo.scss     # Demo page specific styles
│   ├── main.scss      # Main entry point (imports all modules)
│   └── main.css       # Compiled output (generated)
└── index.html         # Sample/demo page
```

---

## Notes

- All SCSS files use the modern `@use` syntax instead of deprecated `@import`
- The system uses a mobile-first responsive approach
- All tokens are available as both SCSS variables and CSS custom properties
- The design follows a dark theme with accessibility considerations
- Neumorphic shadows provide a unique visual style with dual light/dark effects
