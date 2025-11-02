# Site for Work

This project now includes a motion system demo showcasing reusable animation utilities, SCSS mixins, and accessible interaction patterns.

## Getting Started

1. Install the Sass compiler (if you want to regenerate the CSS):
   ```bash
   npx sass styles/main.scss styles/main.css
   ```
2. Open `index.html` in a browser to see the motion system in action.
3. Open `examples.html` for a component-by-component breakdown of each utility.

## Motion System Overview

- Fade + Y offset entrance animations with stagger options
- Hover micro-interactions (opacity, inner highlight, subtle parallax glow)
- Button press feedback with tactile scaling and lift effects
- Full `prefers-reduced-motion` support for accessible experiences

See [`MOTION_SYSTEM.md`](./MOTION_SYSTEM.md) for full documentation.
