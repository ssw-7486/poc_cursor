# Aurora Component Library

A comprehensive React component library for the Aurora application, built with accessibility, security, and maintainability in mind.

## Overview

This component library provides reusable UI components that follow WCAG 2.2 Level AA accessibility standards and align with the Aurora application architecture as specified in the project specifications.

## Architecture

The component library is organized into the following categories:

### Base Components
Fundamental building blocks that can be used throughout the application:
- **Button** - Accessible button with multiple variants and states
- **Input** - Text input field with validation support
- **Label** - Form label with required field indicator
- **Link** - Accessible link component

### Form Components
Higher-level components for building forms:
- **FormField** - Combines Label and Input with proper accessibility
- **LoginForm** - Complete login form with validation

### Layout Components
Components for page structure:
- **SplitLayout** - Two-column layout for split-screen designs
- **LoginPage** - Complete login page implementation

## Component Catalog

### Button

Accessible, customizable button with multiple variants.

**Props:**
- `variant`: 'primary' | 'secondary' | 'tertiary' (default: 'primary')
- `size`: 'small' | 'medium' | 'large' (default: 'medium')
- `isLoading`: boolean (default: false)
- `fullWidth`: boolean (default: false)
- `children`: React.ReactNode

**Example:**
```tsx
import { Button } from '@/components';

<Button variant="primary" size="medium" fullWidth>
  Sign In
</Button>
```

### Input

Text input field with validation and error handling.

**Props:**
- `variant`: 'default' | 'error' (default: 'default')
- `size`: 'small' | 'medium' | 'large' (default: 'medium')
- `error`: string (error message)
- `touched`: boolean (whether field has been interacted with)
- `label`: string (for accessibility)

**Example:**
```tsx
import { Input } from '@/components';

<Input
  type="text"
  placeholder="Enter your email"
  error={errors.email}
  touched={touched.email}
/>
```

### Label

Form label with required field indicator.

**Props:**
- `required`: boolean (default: false)
- `children`: React.ReactNode

**Example:**
```tsx
import { Label } from '@/components';

<Label htmlFor="email" required>
  Email Address
</Label>
```

### Link

Accessible link component.

**Props:**
- `variant`: 'default' | 'button' (default: 'default')
- `external`: boolean (default: false)
- `children`: React.ReactNode

**Example:**
```tsx
import { Link } from '@/components';

<Link href="/forgot-password">
  Forget your password?
</Link>
```

### FormField

Combines Label and Input with proper accessibility.

**Props:**
- `label`: string (required)
- `required`: boolean (default: false)
- `inputProps`: InputProps
- `error`: string
- `touched`: boolean

**Example:**
```tsx
import { FormField } from '@/components';

<FormField
  label="Email / User ID"
  required
  inputProps={{
    type: 'text',
    value: email,
    onChange: handleEmailChange,
  }}
  error={errors.email}
  touched={touched.email}
/>
```

### LoginForm

Complete login form with validation.

**Props:**
- `onSubmit`: (credentials: { userId: string; password: string }) => Promise<void> | void
- `isLoading`: boolean (default: false)
- `error`: string (external error message)
- `onForgotPassword`: () => void (optional)

**Example:**
```tsx
import { LoginForm } from '@/components';

<LoginForm
  onSubmit={handleLogin}
  isLoading={isLoading}
  error={loginError}
  onForgotPassword={handleForgotPassword}
/>
```

### SplitLayout

Two-column layout for split-screen designs.

**Props:**
- `leftContent`: React.ReactNode (optional)
- `rightContent`: React.ReactNode (required)
- `leftWidth`: number (default: 40)
- `rightWidth`: number (default: 60)

**Example:**
```tsx
import { SplitLayout } from '@/components';

<SplitLayout
  leftContent={<div>Left section</div>}
  rightContent={<div>Right section</div>}
  leftWidth={40}
  rightWidth={60}
/>
```

### LoginPage

Complete login page implementation.

**Props:**
- Extends `LoginFormProps`
- All props from `LoginForm` are supported

**Example:**
```tsx
import { LoginPage } from '@/components';

<LoginPage
  onSubmit={handleLogin}
  isLoading={isLoading}
  error={loginError}
/>
```

## Validation

The component library includes validation utilities in `src/utils/validation.ts`:

- `validateUserId(userId: string)`: Validates User ID/Email input
- `validatePassword(password: string)`: Validates password input
- `sanitizeInput(input: string)`: Sanitizes input to prevent XSS
- `validatePattern(input, pattern, errorMessage)`: Generic pattern validation

## Accessibility Features

All components are designed to be WCAG 2.2 Level AA compliant:

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Focus Indicators**: Clear, visible focus indicators
- **ARIA Attributes**: Proper ARIA labels, roles, and properties
- **Screen Reader Support**: Semantic HTML and ARIA descriptions
- **Color Contrast**: Meets minimum contrast ratios (4.5:1 for normal text)
- **Reduced Motion**: Respects `prefers-reduced-motion` media query
- **High Contrast**: Supports high contrast mode

## Styling

Components use CSS modules with the `aurora-` prefix for all class names. Styles are scoped to prevent conflicts and include:

- Responsive design breakpoints
- High contrast mode support
- Reduced motion support
- Touch target sizes (minimum 44x44px for interactive elements)

## Usage Guidelines

1. **Import components** from the main index:
   ```tsx
   import { Button, Input, LoginForm } from '@/components';
   ```

2. **Always provide labels** for form fields using the `FormField` component or proper `Label` associations.

3. **Handle validation** on both client and server side. Client-side validation provides immediate feedback, but server-side validation is essential for security.

4. **Use semantic HTML** - Components output semantic HTML, but ensure proper page structure (header, main, etc.).

5. **Test with assistive technologies** - While components are accessible, always test with screen readers and keyboard navigation.

## Authentication Integration

The `LoginForm` component validates User ID and Password on the client side. The actual authentication against Microsoft Active Directory or LDAP should be handled by the middleware layer as specified in the architecture:

- Middleware receives validated credentials
- Middleware authenticates against AD/LDAP based on customer configuration
- Middleware returns authentication result to frontend

## Future Enhancements

- Additional form components (Select, Checkbox, Radio, etc.)
- Modal/Dialog components
- Navigation components
- Data table components
- Dashboard-specific components

## Component Library Index Page

The Component Library Index page provides a visual reference and interactive documentation for all components in the library.

### Location

- **React Component**: `src/pages/ComponentLibraryIndex.tsx`
- **Styles**: `src/pages/ComponentLibraryIndex.css`
- **Standalone HTML**: `component-library-index.html` (root directory)

### Features

The Component Library Index page includes:

1. **Interactive Examples**: Live examples of all components with different variants, sizes, and states
2. **Code Snippets**: Copy-paste ready code examples for each component
3. **Organized Sections**: Components grouped by category:
   - Base Components (Button, Input, Label, Link)
   - Form Components (FormField, LoginForm)
   - Layout Components (SplitLayout, LoginPage)
4. **Quick Navigation**: Anchor links to jump between sections
5. **Responsive Design**: Works on desktop (max-width: 1280px), tablet, and mobile devices

### Usage

#### In React Application

```tsx
import { ComponentLibraryIndex } from '@/pages/ComponentLibraryIndex';

function App() {
  return <ComponentLibraryIndex />;
}
```

Or use the main App component:

```tsx
import App from '@/App';
```

#### Standalone HTML Version

The standalone HTML file (`component-library-index.html`) can be opened directly in any browser without a React setup:

1. **Open in browser**: Double-click the file or open it from your file explorer
2. **View online**: Serve it from a web server
3. **Share with team**: The file is self-contained with all CSS and HTML

This standalone version is useful for:
- Design reviews
- Stakeholder presentations
- Quick reference without running the full application
- Documentation purposes

### Page Structure

The index page displays:

- **Header**: Purple gradient background with title and subtitle
- **Base Components Section**: All fundamental components with examples
- **Form Components Section**: Form-related components with validation examples
- **Layout Components Section**: Layout components with visual demos
- **Navigation Menu**: Quick links to each section

### Component Examples Displayed

Each component section includes:
- Component title and description
- Multiple interactive examples showing different states/variants
- Code example with proper syntax

### Design Specifications

- **Max Width**: 1280px (matches project specs)
- **Responsive Breakpoints**: 768px (mobile/tablet)
- **Accessibility**: WCAG 2.2 Level AA compliant
- **Color Scheme**: Matches Aurora brand colors (purple gradient header, light gray backgrounds)

### Future Enhancements

- Add search functionality to filter components
- Include component props table documentation
- Add interactive prop editor
- Include accessibility testing results
- Add component usage statistics

## Contributing

When adding new components:

1. Follow the existing component structure (ComponentName/ComponentName.tsx, ComponentName.css, index.ts)
2. Ensure WCAG 2.2 Level AA compliance
3. Include TypeScript types
4. Add JSDoc comments
5. Include accessibility features (keyboard nav, ARIA, focus management)
6. Support reduced motion and high contrast modes
7. Update this README with component documentation
8. **Add component to ComponentLibraryIndex page** with examples and code snippets

