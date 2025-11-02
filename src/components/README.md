# Shared UI Components

A collection of reusable React components built with TypeScript and SCSS featuring glassmorphism and neumorphism design patterns.

## Components

### StickyHeader

A sticky header component with glassmorphism effect, centered navigation, and responsive mobile menu.

**Features:**
- Glass effect with blur/backdrop
- Logo slot support
- Centered navigation with active link states
- Telegram CTA button that opens in a new window (@sleepswaag)
- Responsive mobile menu with hamburger toggle
- Accessible focus states and ARIA labels

**Props:**
- `logo?: React.ReactNode` - Custom logo component
- `navLinks?: NavLink[]` - Array of navigation links
- `activeLink?: string` - Current active link href
- `className?: string` - Additional CSS classes
- `showTelegramCTA?: boolean` - Show/hide Telegram button (default: true)

### Container

Responsive container with configurable max-width.

**Props:**
- `children: React.ReactNode` - Content to wrap
- `className?: string` - Additional CSS classes
- `maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full'` - Maximum width (default: 'lg')
- `as?: keyof JSX.IntrinsicElements` - HTML element type (default: 'div')

### GlassCard

A card wrapper with glassmorphism effect.

**Features:**
- Glass surface with blur and backdrop filter
- Configurable padding
- Smooth hover transitions

**Props:**
- `children: React.ReactNode` - Card content
- `className?: string` - Additional CSS classes
- `padding?: 'none' | 'sm' | 'md' | 'lg'` - Internal padding (default: 'md')
- `as?: keyof JSX.IntrinsicElements` - HTML element type (default: 'div')

### NeoButton

Button component with neumorphic design.

**Features:**
- Neumorphic shadow effects
- Multiple variants (primary, secondary, ghost)
- Configurable sizes
- Can render as button or anchor
- Focus states and hover micro-interactions
- Full width option

**Props:**
- `children: React.ReactNode` - Button content
- `variant?: 'primary' | 'secondary' | 'ghost'` - Button style (default: 'primary')
- `size?: 'sm' | 'md' | 'lg'` - Button size (default: 'md')
- `fullWidth?: boolean` - Expand to full width (default: false)
- `as?: 'button' | 'a'` - Render as button or anchor (default: 'button')
- `href?: string` - URL for anchor variant
- `target?: string` - Target for anchor
- `rel?: string` - Rel attribute for anchor
- All standard button HTML attributes

### Badge

Small label component for status indicators.

**Props:**
- `children: React.ReactNode` - Badge content
- `variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger'` - Badge color (default: 'neutral')
- `className?: string` - Additional CSS classes
- `as?: keyof JSX.IntrinsicElements` - HTML element type (default: 'span')

### Section

Layout wrapper component for page sections.

**Props:**
- `children: React.ReactNode` - Section content
- `className?: string` - Additional CSS classes
- `padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'` - Vertical padding (default: 'md')
- `background?: 'default' | 'surface' | 'transparent'` - Background color (default: 'default')
- `as?: keyof JSX.IntrinsicElements` - HTML element type (default: 'section')

### Footer

Minimal footer component with copyright text and optional links.

**Props:**
- `text?: string` - Footer text (default: auto-generated copyright)
- `links?: FooterLink[]` - Array of footer links
- `className?: string` - Additional CSS classes

**FooterLink:**
- `label: string` - Link text
- `href: string` - Link URL

## Usage Example

```tsx
import {
  StickyHeader,
  Container,
  GlassCard,
  NeoButton,
  Badge,
  Section,
  Footer,
} from './components';

function App() {
  return (
    <>
      <StickyHeader
        logo={<img src="/logo.svg" alt="Logo" />}
        navLinks={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ]}
        activeLink="/"
      />

      <Section padding="lg">
        <Container>
          <GlassCard>
            <h1>Welcome</h1>
            <Badge variant="primary">New</Badge>
            <NeoButton variant="primary">Get Started</NeoButton>
          </GlassCard>
        </Container>
      </Section>

      <Footer
        links={[
          { label: 'Privacy', href: '/privacy' },
          { label: 'Terms', href: '/terms' },
        ]}
      />
    </>
  );
}
```

## Accessibility

All components include:
- Proper focus outlines for keyboard navigation
- ARIA labels and attributes where appropriate
- Semantic HTML elements
- Color contrast compliance
- Keyboard-accessible interactive elements

## Responsive Design

Components are fully responsive with mobile-first design:
- StickyHeader collapses to hamburger menu on mobile
- Container adapts to screen size
- Touch-friendly interactive elements on mobile devices
