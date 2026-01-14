# Component Documentation

This document provides comprehensive documentation for all reusable components in the AI IDE marketing site.

## UI Components

### Button

A versatile button component with multiple variants and sizes.

**Location:** `components/ui/button.tsx`

**Props:**
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}
```

**Usage:**
```tsx
import { Button } from "@/components/ui/button";

// Primary button (default)
<Button onClick={handleClick}>Click me</Button>

// Secondary variant
<Button variant="secondary">Secondary</Button>

// Outline variant
<Button variant="outline">Outline</Button>

// Ghost variant
<Button variant="ghost">Ghost</Button>

// Different sizes
<Button size="sm">Small</Button>
<Button size="md">Medium (default)</Button>
<Button size="lg">Large</Button>

// As Link (using asChild)
<Button asChild>
  <Link href="/page">Go to page</Link>
</Button>
```

**Variants:**
- `primary` - Indigo background with white text (default)
- `secondary` - Gray background with dark text
- `outline` - Transparent with indigo border
- `ghost` - Transparent with subtle hover

**Sizes:**
- `sm` - Small padding (px-3 py-1.5)
- `md` - Medium padding (px-5 py-2.5, default)
- `lg` - Large padding (px-8 py-3.5)

---

### Input

A form input component with error state support.

**Location:** `components/ui/input.tsx`

**Props:**
```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}
```

**Usage:**
```tsx
import { Input } from "@/components/ui/input";

// Basic input
<Input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

// With error
<Input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error="Please enter a valid email"
/>

// Disabled state
<Input
  type="text"
  disabled
  placeholder="Disabled input"
/>
```

**Features:**
- Built-in error state styling
- Automatic error message display
- Focus ring with indigo color
- Full TypeScript support

---

## Layout Components

### Header

The site-wide navigation header with mobile menu support.

**Location:** `components/layout/header.tsx`

**Features:**
- Responsive navigation
- Mobile hamburger menu
- Sticky positioning
- Analytics tracking on navigation clicks
- CTA buttons (Log in, Start Free Trial)

**Usage:**
```tsx
import { Header } from "@/components/layout/header";

<Header />
```

**Analytics Events:**
- `nav_click` - When navigation items are clicked
- `cta_click` - When CTA buttons are clicked

**Customization:**
To add new navigation items, modify the `navigation` array in the component:
```tsx
const navigation = [
  { name: "Product", href: "/product" },
  { name: "Pricing", href: "/pricing" },
  { name: "New Page", href: "/new-page" }, // Add here
];
```

---

### Footer

The site-wide footer with links, social icons, and newsletter signup.

**Location:** `components/layout/footer.tsx`

**Features:**
- Multi-column link layout
- Social media icons (Twitter, GitHub, LinkedIn)
- Newsletter subscription form
- Copyright notice
- Responsive grid layout

**Usage:**
```tsx
import { Footer } from "@/components/layout/footer";

<Footer />
```

**Analytics Events:**
- `newsletter_subscribe` - When newsletter form is submitted

**Customization:**
Update the `navigation` object to modify footer links:
```tsx
const navigation = {
  product: [
    { name: "Features", href: "/product" },
    // Add more
  ],
  company: [...],
  legal: [...],
};
```

---

## Section Components

### Hero

The main hero section for landing pages.

**Location:** `components/sections/hero.tsx`

**Features:**
- Large headline with gradient background
- Two CTAs (primary and secondary)
- Placeholder for IDE preview
- Responsive text sizing

**Usage:**
```tsx
import { Hero } from "@/components/sections/hero";

<Hero />
```

**Analytics Events:**
- `cta_click` with location: "hero"

---

### Features

A grid layout showcasing product features.

**Location:** `components/sections/features.tsx`

**Features:**
- 6 feature cards in responsive grid
- Icon + title + description format
- Centered layout

**Usage:**
```tsx
import { Features } from "@/components/sections/features";

<Features />
```

**Customization:**
Modify the `features` array to add/update features:
```tsx
const features = [
  {
    name: "Feature Name",
    description: "Feature description",
    icon: <svg>...</svg>,
  },
  // Add more
];
```

---

### Testimonials

Customer testimonials in a card grid.

**Location:** `components/sections/testimonials.tsx`

**Features:**
- 3-column responsive grid
- 5-star ratings
- Author info with avatar

**Usage:**
```tsx
import { Testimonials } from "@/components/sections/testimonials";

<Testimonials />
```

**Customization:**
Update the `testimonials` array:
```tsx
const testimonials = [
  {
    content: "Testimonial text",
    author: "Author Name",
    role: "Job Title",
    avatar: "Initials",
  },
  // Add more
];
```

---

### FAQ

Accordion-style frequently asked questions.

**Location:** `components/sections/faq.tsx`

**Features:**
- Click to expand/collapse
- Smooth animations
- Keyboard accessible

**Usage:**
```tsx
import { FAQ } from "@/components/sections/faq";

<FAQ />
```

**Customization:**
Update the `faqs` array:
```tsx
const faqs = [
  {
    question: "Your question?",
    answer: "Your answer",
  },
  // Add more
];
```

---

### CTA (Call to Action)

Bottom page CTA section.

**Location:** `components/sections/cta.tsx`

**Features:**
- Colored background (indigo)
- Two action buttons
- Centered content

**Usage:**
```tsx
import { CTA } from "@/components/sections/cta";

<CTA />
```

**Analytics Events:**
- `cta_click` with location: "bottom_cta"

---

### Social Proof

Company logos section.

**Location:** `components/sections/social-proof.tsx`

**Features:**
- Responsive logo grid
- Centered layout

**Usage:**
```tsx
import { SocialProof } from "@/components/sections/social-proof";

<SocialProof />
```

---

## Utility Functions

### cn (className utility)

Combines Tailwind classes with proper precedence.

**Location:** `lib/utils.ts`

**Usage:**
```tsx
import { cn } from "@/lib/utils";

<div
  className={cn(
    "base-classes",
    isActive && "active-classes",
    "override-classes"
  )}
/>
```

---

## Analytics

### Analytics Provider

Wraps the app to enable PostHog analytics.

**Location:** `components/analytics-provider.tsx`

**Features:**
- Initializes PostHog on mount
- Tracks page views on route change
- Wrapped in Suspense for proper SSR

**Usage:**
```tsx
import { AnalyticsProvider } from "@/components/analytics-provider";

<AnalyticsProvider>
  <App />
</AnalyticsProvider>
```

### Analytics Functions

**Location:** `lib/analytics.ts`

**Functions:**

#### initPostHog()
Initializes PostHog with configuration.

```tsx
import { initPostHog } from "@/lib/analytics";

useEffect(() => {
  initPostHog();
}, []);
```

#### trackEvent(eventName, properties)
Tracks a custom event.

```tsx
import { trackEvent } from "@/lib/analytics";

trackEvent("button_click", {
  location: "hero",
  buttonText: "Sign Up",
});
```

#### trackPageView()
Tracks a page view (automatically called by AnalyticsProvider).

```tsx
import { trackPageView } from "@/lib/analytics";

trackPageView();
```

---

## Best Practices

### Creating New Components

1. **File naming:** Use kebab-case for files (e.g., `feature-card.tsx`)
2. **Component naming:** Use PascalCase for components (e.g., `FeatureCard`)
3. **Props interface:** Always define TypeScript interfaces for props
4. **Export:** Use named exports, not default exports
5. **Documentation:** Add JSDoc comments for complex components

Example:
```tsx
/**
 * FeatureCard displays a single feature with icon, title, and description.
 *
 * @param icon - React node for the feature icon
 * @param title - Feature title
 * @param description - Feature description
 */
export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="feature-card">
      {icon}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
```

### Styling Components

1. Use Tailwind utility classes
2. Use `cn()` for conditional classes
3. Follow mobile-first approach
4. Group related utilities together
5. Extract repeated patterns into components

### Accessibility

1. Use semantic HTML elements
2. Include ARIA labels where needed
3. Ensure keyboard navigation works
4. Maintain proper heading hierarchy
5. Provide alt text for images

### Performance

1. Use `next/image` for images
2. Lazy load below-fold components
3. Memoize expensive computations
4. Avoid inline function definitions in JSX
5. Use React.memo() for pure components

---

## Component Checklist

When creating a new component, ensure:

- [ ] TypeScript props interface defined
- [ ] Responsive on all screen sizes
- [ ] Accessible (keyboard nav, ARIA labels)
- [ ] Analytics tracking (if interactive)
- [ ] Error states handled (if applicable)
- [ ] Loading states implemented (if async)
- [ ] Documented in this file
- [ ] Examples provided
- [ ] Reusable and composable

---

## Getting Help

If you need help with components:

1. Check this documentation
2. Review existing component implementations
3. Check the README.md
4. Reach out to the development team
