# Contributing to AI IDE Marketing Site

Thank you for your interest in contributing to the AI IDE marketing site! This document provides guidelines and workflows for contributing to the project.

## Development Workflow

### 1. Setup Development Environment

```bash
# Clone the repository
git clone <repository-url>
cd project

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Edit .env.local with your credentials
# Start development server
npm run dev
```

### 2. Branch Naming Convention

- `feature/` - New features (e.g., `feature/add-blog-section`)
- `fix/` - Bug fixes (e.g., `fix/mobile-navigation`)
- `docs/` - Documentation updates (e.g., `docs/update-readme`)
- `refactor/` - Code refactoring (e.g., `refactor/simplify-pricing`)
- `style/` - Style/design updates (e.g., `style/update-color-scheme`)

### 3. Making Changes

1. Create a new branch:
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes following the code style guidelines below

3. Test your changes:
```bash
npm run build
npm run lint
npm run format
```

4. Commit your changes with a descriptive message:
```bash
git add .
git commit -m "feat: add new feature description"
```

## Code Style Guidelines

### TypeScript

- Use TypeScript for all new files
- Define proper types for props and functions
- Avoid `any` type - use proper typing
- Use interfaces for object shapes

Example:
```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
}

const Button: React.FC<ButtonProps> = ({ variant = "primary", ...props }) => {
  // implementation
};
```

### React Components

- Use functional components with hooks
- Extract reusable logic into custom hooks
- Keep components small and focused
- Use descriptive prop names

Example:
```tsx
// ✅ Good
export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div>
      {icon}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

// ❌ Avoid
export default function FC({ t, d, i }) {
  // implementation
}
```

### Styling with Tailwind

- Use Tailwind utility classes
- Use the `cn()` utility for conditional classes
- Follow mobile-first approach
- Group related utilities

Example:
```tsx
<button
  className={cn(
    "inline-flex items-center justify-center rounded-lg",
    "px-4 py-2 text-sm font-semibold",
    "transition-colors duration-200",
    "focus-visible:outline-none focus-visible:ring-2",
    variant === "primary" && "bg-indigo-600 text-white hover:bg-indigo-700",
    variant === "secondary" && "bg-gray-100 text-gray-900 hover:bg-gray-200"
  )}
>
  Click me
</button>
```

### File Organization

```
app/
├── [route]/
│   └── page.tsx          # Route page component
├── layout.tsx            # Layout with metadata
└── globals.css           # Global styles

components/
├── ui/                   # Base UI components
├── layout/               # Layout components
├── sections/             # Page sections
└── [feature]/           # Feature-specific components

lib/
├── utils.ts             # Utility functions
└── [feature].ts         # Feature-specific utilities
```

### Commit Message Format

Follow conventional commits format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes

Examples:
```
feat(pricing): add enterprise tier comparison table
fix(header): resolve mobile menu overflow issue
docs(readme): update installation instructions
style(button): improve hover states
refactor(analytics): simplify event tracking
```

## Accessibility Guidelines

All components must meet WCAG 2.1 AA standards:

### 1. Semantic HTML
```tsx
// ✅ Good
<nav>
  <ul>
    <li><a href="/">Home</a></li>
  </ul>
</nav>

// ❌ Avoid
<div className="nav">
  <div className="link">Home</div>
</div>
```

### 2. ARIA Labels
```tsx
<button aria-label="Close menu" onClick={closeMenu}>
  <XIcon />
</button>
```

### 3. Keyboard Navigation
- All interactive elements must be keyboard accessible
- Maintain logical tab order
- Provide visible focus states

### 4. Color Contrast
- Ensure text has sufficient contrast (4.5:1 for normal text)
- Don't rely solely on color to convey information

### 5. Alt Text
```tsx
<img src="/feature.png" alt="AI code completion in action" />
```

## Performance Guidelines

### 1. Image Optimization
Always use Next.js Image component:
```tsx
import Image from "next/image";

<Image
  src="/hero.png"
  alt="Description"
  width={1200}
  height={600}
  priority={isAboveFold}
/>
```

### 2. Code Splitting
Use dynamic imports for heavy components:
```tsx
const HeavyComponent = dynamic(() => import("./HeavyComponent"), {
  loading: () => <Spinner />,
});
```

### 3. Font Loading
Use next/font for optimized font loading (already configured).

## Testing Checklist

Before submitting a PR, ensure:

- [ ] Code builds successfully (`npm run build`)
- [ ] No linting errors (`npm run lint`)
- [ ] Code is formatted (`npm run format`)
- [ ] Changes work on mobile, tablet, and desktop
- [ ] All interactive elements are keyboard accessible
- [ ] Color contrast meets WCAG AA standards
- [ ] Images have proper alt text
- [ ] Loading states are implemented
- [ ] Error states are handled
- [ ] Analytics events are tracked (if applicable)

## Pull Request Process

1. Update documentation if needed
2. Ensure all tests pass
3. Request review from maintainers
4. Address review feedback
5. Wait for approval and merge

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Refactoring

## Screenshots (if applicable)
Include before/after screenshots for UI changes

## Checklist
- [ ] Code builds successfully
- [ ] Linting passes
- [ ] Tested on multiple devices
- [ ] Accessibility verified
- [ ] Documentation updated
```

## Questions or Issues?

- Check existing issues on GitHub
- Join our community discussions
- Reach out to maintainers

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.
