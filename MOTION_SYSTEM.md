# Motion System Documentation

This document describes the motion system implemented for this project, including animation utilities, SCSS mixins, and accessibility considerations.

## Overview

The motion system provides reusable animation patterns that enhance user experience while maintaining full accessibility compliance. All animations respect the `prefers-reduced-motion` media query.

## Animation Timings

The system uses three standard durations:
- **Fast**: `200ms` - For button presses and quick feedback
- **Normal**: `250ms` - Default for most interactions
- **Slow**: `300ms` - For larger element transitions

## Easing Functions

- **Standard**: `cubic-bezier(0.4, 0.0, 0.2, 1)` - General purpose easing
- **Decelerate**: `cubic-bezier(0.0, 0.0, 0.2, 1)` - For entrance animations
- **Accelerate**: `cubic-bezier(0.4, 0.0, 1, 1)` - For exit animations

## Animation Types

### 1. Fade + Y Offset Entrance

Elements fade in while translating vertically, creating a smooth entrance effect.

#### SCSS Mixins:
```scss
@include fade-in-up($duration: 250ms, $delay: 0s);
@include fade-in-down($duration: 250ms, $delay: 0s);
```

#### Utility Classes:
- `.fade-in-up` - Standard fade up animation
- `.fade-in-up-fast` - Faster fade up (200ms)
- `.fade-in-up-slow` - Slower fade up (300ms)
- `.fade-in-down` - Standard fade down animation
- `.fade-in-up-delay-1` through `.fade-in-up-delay-6` - Staggered animations with 100ms increments

#### Usage Example:
```html
<div class="fade-in-up">Content appears with fade and upward motion</div>
<div class="fade-in-up-delay-2">Content appears after 200ms delay</div>
```

### 2. Hover Micro-interactions

Subtle feedback on hover to indicate interactivity.

#### SCSS Mixins:

**Opacity Change:**
```scss
@include hover-opacity($opacity: 0.8);
```

**Inner Highlight:**
```scss
@include hover-inner-highlight($color: rgba(255, 255, 255, 0.1));
```

**Subtle Parallax Glow:**
```scss
@include hover-subtle-parallax-glow(
  $glow-color: rgba(255, 255, 255, 0.5),
  $lift: -2px
);
```

**Lift Effect:**
```scss
@include hover-lift($lift: -4px);
```

#### Utility Classes:
- `.hover-opacity` - Reduces opacity on hover
- `.hover-highlight` - Shows inner highlight overlay on hover
- `.hover-glow` - Lifts element with glow shadow
- `.hover-lift` - Simple lift effect
- `.interactive-card` - Combined hover effects for cards

#### Usage Example:
```html
<button class="hover-highlight">Hover me</button>
<div class="card interactive-card">Interactive card with glow</div>
```

### 3. Button Press Feedback

Tactile feedback when buttons or interactive elements are pressed.

#### SCSS Mixins:

**Scale Press:**
```scss
@include button-press($scale: 0.95);
```

**Lift Press:**
```scss
@include button-press-lift($press-depth: 2px);
```

#### Utility Classes:
- `.btn-press` - Scales down on press
- `.btn-press-lift` - Moves down and removes shadow
- `.interactive-btn` - Combined inner highlight and press feedback

#### Usage Example:
```html
<button class="btn-press">Press me</button>
<button class="interactive-btn">Interactive button with all effects</button>
```

## Accessibility: prefers-reduced-motion

All animations respect the user's motion preferences. When `prefers-reduced-motion: reduce` is set:

1. **Entrance Animations**: Completely disabled, elements appear instantly
2. **Hover Effects**: Transitions removed but visual changes remain
3. **Button Press**: Scale transforms removed, replaced with opacity change
4. **Parallax/Glow**: Movement disabled but subtle shadow remains

### Global Reduced Motion Rules

A global media query ensures all animations are minimized:

```scss
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## File Structure

```
styles/
├── _motion.scss       # Motion system mixins and utilities
├── main.scss          # Main stylesheet importing motion
└── main.css           # Compiled CSS output
```

## Implementation Notes

1. **Performance**: All animations use `transform` and `opacity` properties which are GPU-accelerated
2. **Browser Support**: Uses modern CSS features with graceful degradation
3. **No JavaScript Required**: Pure CSS/SCSS implementation
4. **Composable**: Mixins can be combined for complex effects
5. **Consistent**: Standard durations and easing across all animations

## Testing Reduced Motion

To test reduced motion support:

### Chrome/Edge:
1. DevTools → Rendering tab → "Emulate CSS media feature prefers-reduced-motion"
2. Select "prefers-reduced-motion: reduce"

### Firefox:
1. about:config
2. Set `ui.prefersReducedMotion` to `1`

### macOS System:
System Preferences → Accessibility → Display → Reduce motion

### Windows System:
Settings → Ease of Access → Display → Show animations

## Best Practices

1. **Always include reduced motion alternatives** when using animation mixins
2. **Keep durations between 200-300ms** for optimal feel
3. **Use staggered delays** for sequential element entrances
4. **Combine hover and press effects** for interactive elements
5. **Test with reduced motion enabled** before deployment
6. **Mirror hover styles on `:focus-visible`** to ensure keyboard users receive the same feedback

## Examples in index.html

The included `index.html` demonstrates:
- Staggered entrance animations
- Interactive buttons with hover and press feedback
- Interactive cards with parallax glow
- Hover lift effects on metrics
- Full accessibility support

Open `index.html` in a browser to see the motion system in action.
