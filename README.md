# Site for Work

This repository contains a performant landing page optimized for Lighthouse performance and accessibility scores.

## Features

- Responsive images with AVIF/WebP sources and PNG fallbacks
- Lazy-loaded, responsive feature cards with compressed image assets
- Inline minified SVG badges and optimized background graphics
- Progressive Web App manifest for installability
- Reduced GPU-intensive effects on mobile devices via media queries
- Unobtrusive Telegram contact button handled with JavaScript `window.open`

## Development

1. Serve the `index.html` file locally using your preferred static server.
2. Update the Telegram username in `assets/js/main.js` if needed.
3. Run Lighthouse audits to verify performance and accessibility targets (≥ 90 points).
