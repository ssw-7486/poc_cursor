# Pages

This directory contains the application pages and views.

## ComponentLibraryIndex

The `ComponentLibraryIndex` page displays all components in the Aurora component library with interactive examples and code snippets.

### Usage

```tsx
import { ComponentLibraryIndex } from './pages/ComponentLibraryIndex';

function App() {
  return <ComponentLibraryIndex />;
}
```

### Features

- **Interactive Examples**: See all components in action with live examples
- **Code Snippets**: Copy-paste ready code examples for each component
- **Organized Sections**: Components are grouped by category (Base, Form, Layout)
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: Follows WCAG 2.2 Level AA standards

### Sections

1. **Base Components**
   - Button (variants, sizes, states)
   - Input (with validation examples)
   - Label (optional and required)
   - Link (default and external)

2. **Form Components**
   - FormField (with validation)
   - LoginForm (complete working example)

3. **Layout Components**
   - SplitLayout (interactive example)
   - LoginPage (full page example)

### Navigation

The page includes a quick navigation menu at the bottom for easy access to each section.

