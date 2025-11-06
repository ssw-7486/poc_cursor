# Aurora Design System - Color Palette

This document provides a complete reference for the Aurora application color palette. All colors are available as CSS custom properties (variables) in `src/App.css`.

## Color Categories

### Primary - Dark Colors

Dark blue-purple and gray tones used for primary UI elements.

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-primary-dark-darkest` | `#110728` | Darkest shade - headers, deep accents |
| `--color-primary-dark-dark` | `#3B3451` | Dark shade - primary buttons, important elements |
| `--color-primary-dark-medium` | `#716A7F` | Medium shade - secondary elements |
| `--color-primary-dark-light` | `#A19DA9` | Light shade - borders, subtle elements |
| `--color-primary-dark-lightest` | `#CECCD4` | Lightest shade - disabled states, backgrounds |

**Usage Example:**
```css
.button-primary {
  background-color: var(--color-primary-dark-dark);
  color: var(--color-white-pure);
}
```

### Secondary - Dark Colors (Pink/Rose)

Soft pink and rose tones used for secondary UI elements and accents.

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-secondary-dark-darkest` | `#EB808F` | Darkest shade - secondary buttons |
| `--color-secondary-dark-dark` | `#EF98A4` | Dark shade - hover states |
| `--color-secondary-dark-medium` | `#F2B2BD` | Medium shade - accents |
| `--color-secondary-dark-light` | `#F7CCD3` | Light shade - backgrounds |
| `--color-secondary-dark-lightest` | `#FAE6E8` | Lightest shade - subtle backgrounds |

**Usage Example:**
```css
.button-secondary {
  background-color: var(--color-secondary-dark-dark);
  color: var(--color-white-pure);
}
```

### Neutral Colors

Off-white to light gray tones used for backgrounds and subtle UI elements.

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-neutral-darkest` | `#F4F1ED` | Darkest - card backgrounds |
| `--color-neutral-darker` | `#F6F5F1` | Darker - section backgrounds |
| `--color-neutral-medium` | `#F8F7F4` | Medium - subtle backgrounds |
| `--color-neutral-light` | `#FBF9F8` | Light - form backgrounds |
| `--color-neutral-lightest` | `#FDFCFB` | Lightest - page backgrounds |

**Usage Example:**
```css
.card {
  background-color: var(--color-neutral-darkest);
  border: 1px solid var(--color-neutral-medium);
}
```

### Black Colors

Pure black and gray shades used for text and dark elements.

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-black-pure` | `#000000` | Pure black - primary text |
| `--color-black-dark` | `#1F1F1F` | Dark gray - headings |
| `--color-black-medium` | `#979797` | Medium gray - secondary text |
| `--color-black-light` | `#DFDCDC` | Light gray - borders, disabled text |

**Usage Example:**
```css
.text-primary {
  color: var(--color-black-pure);
}

.text-secondary {
  color: var(--color-black-medium);
}
```

### White Colors

White shades used for backgrounds and light text on dark backgrounds.

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-white-yellowish` | `#FFFFF0` | Slightly yellowish white |
| `--color-white-grayish` | `#F5F5F5` | Light grayish white |
| `--color-white-pure` | `#FFFFFF` | Pure white - primary backgrounds, text on dark |

**Usage Example:**
```css
.container {
  background-color: var(--color-white-pure);
}

.text-on-dark {
  color: var(--color-white-pure);
}
```

### Error Colors

Red shades used for error messages, validation errors, and destructive actions.

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-error-bright` | `#DC143C` | Bright red - primary error color |
| `--color-error-medium` | `#E34363` | Medium red - hover states |
| `--color-error-light` | `#EA728A` | Light red - backgrounds, subtle errors |

**Usage Example:**
```css
.error-message {
  color: var(--color-error-bright);
  background-color: var(--color-error-light);
}
```

### Success Colors

Teal-green shades used for success messages and positive indicators.

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-success-dark` | `#00916E` | Dark teal - primary success color |
| `--color-success-medium` | `#33A78B` | Medium teal - hover states |
| `--color-success-light` | `#66BDA8` | Light teal - backgrounds, subtle success |

**Usage Example:**
```css
.success-message {
  color: var(--color-success-dark);
  background-color: var(--color-success-light);
}
```

### Additional Colors

Special purpose colors for specific use cases.

| Variable | Hex Code | Usage |
|----------|----------|-------|
| `--color-additional-dark-blue-purple` | `#21123D` | Dark blue-purple - special accents |
| `--color-additional-light-pink` | `#F3A2AA` | Light pink - special highlights |
| `--color-additional-medium-blue` | `#005FB8` | Medium blue - links, special elements |

## Semantic Color Aliases

For convenience, semantic aliases are provided for common use cases:

### Text Colors
- `--color-text-primary`: Primary text color (black)
- `--color-text-secondary`: Secondary text color (medium gray)
- `--color-text-light`: Light text color (light gray)
- `--color-text-on-dark`: Text color for dark backgrounds (white)

### Background Colors
- `--color-background-primary`: Primary background (white)
- `--color-background-secondary`: Secondary background (neutral lightest)
- `--color-background-tertiary`: Tertiary background (neutral medium)

### Border Colors
- `--color-border-default`: Default border color (light gray)
- `--color-border-focus`: Focus border color (primary dark)

### Status Colors
- `--color-error`: Error color (bright red)
- `--color-success`: Success color (dark teal)

### Button Colors
- `--color-button-primary`: Primary button color (primary dark)
- `--color-button-primary-hover`: Primary button hover (primary darkest)
- `--color-button-secondary`: Secondary button color (secondary dark)
- `--color-button-secondary-hover`: Secondary button hover (secondary darkest)

## Usage Guidelines

### Best Practices

1. **Always use CSS variables**: Never hardcode color values. Use the CSS custom properties instead.
   ```css
   /* ✅ Good */
   .element {
     color: var(--color-text-primary);
   }
   
   /* ❌ Bad */
   .element {
     color: #000000;
   }
   ```

2. **Use semantic aliases when available**: For common use cases, prefer semantic aliases.
   ```css
   /* ✅ Good */
   .text {
     color: var(--color-text-primary);
   }
   
   /* Less preferred */
   .text {
     color: var(--color-black-pure);
   }
   ```

3. **Maintain contrast ratios**: Ensure text meets WCAG 2.2 Level AA contrast requirements (4.5:1 for normal text, 3:1 for large text).

4. **Consistent color usage**: Use colors consistently across the application:
   - Primary colors for main actions and branding
   - Secondary colors for secondary actions and accents
   - Error colors only for errors and destructive actions
   - Success colors only for success states and positive feedback

### Color Combinations

#### Accessible Text Combinations
- `--color-text-primary` on `--color-background-primary` ✅
- `--color-text-primary` on `--color-neutral-lightest` ✅
- `--color-text-on-dark` on `--color-primary-dark-darkest` ✅
- `--color-text-on-dark` on `--color-secondary-dark-darkest` ✅

#### Button Combinations
- Primary button: `--color-button-primary` background with `--color-white-pure` text ✅
- Secondary button: `--color-button-secondary` background with `--color-white-pure` text ✅

## Migration Notes

If you're updating existing components to use the new color palette:

1. Replace hardcoded colors with CSS variables
2. Update component-specific colors to use the design system palette
3. Test contrast ratios to ensure accessibility
4. Verify colors work in both light and dark modes (if applicable)

## Color Palette Reference

For a visual reference, see the color palette image or design files. The CSS variables in `src/App.css` match the design system color palette exactly.

