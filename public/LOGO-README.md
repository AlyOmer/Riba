# Mundo Del Iris Logo Files

This directory contains the official logo files for Mundo Del Iris.

## Logo Files

### 1. `logo.svg` (Full Logo - Light Mode)
- **Dimensions:** 200x60px
- **Usage:** Main logo for light backgrounds
- **Contains:** M icon + "MUNDO DEL IRIS" text
- **Colors:** 
  - Icon background: #FF5722 (Primary Orange)
  - "MUNDO DEL": #1a1a1a (Dark)
  - "IRIS": #FF5722 (Primary Orange)

### 2. `logo-dark.svg` (Full Logo - Dark Mode)
- **Dimensions:** 200x60px
- **Usage:** Main logo for dark backgrounds
- **Contains:** M icon + "MUNDO DEL IRIS" text
- **Colors:**
  - Icon background: #FF5722 (Primary Orange)
  - "MUNDO DEL": #ffffff (White)
  - "IRIS": #FF5722 (Primary Orange)

### 3. `logo-icon.svg` (Icon Only)
- **Dimensions:** 40x40px
- **Usage:** Favicon, app icons, small spaces
- **Contains:** M icon only
- **Colors:**
  - Background: #FF5722 (Primary Orange)
  - Letter M: #ffffff (White)

## Usage Examples

### In HTML
```html
<!-- Favicon -->
<link rel="icon" type="image/svg+xml" href="/logo-icon.svg" />

<!-- Logo in content -->
<img src="/logo.svg" alt="Mundo Del Iris" />
<img src="/logo-dark.svg" alt="Mundo Del Iris" /> <!-- For dark backgrounds -->
```

### In React/TSX
```tsx
import logo from '/logo.svg';
import logoDark from '/logo-dark.svg';
import logoIcon from '/logo-icon.svg';

// Light mode
<img src={logo} alt="Mundo Del Iris" />

// Dark mode
<img src={logoDark} alt="Mundo Del Iris" />

// Icon only
<img src={logoIcon} alt="Mundo Del Iris Icon" />
```

## Benefits of SVG Format

✅ **Scalable** - Looks perfect at any size
✅ **Small file size** - Faster loading times
✅ **Crisp on all displays** - Including retina/high-DPI screens
✅ **Easy to modify** - Colors and sizes can be changed in code
✅ **No quality loss** - Vector format maintains quality when scaled

## Old Files

The original JPEG logo file (`Whats-App-Image-2025-12-01-at-3-02-52-PM.jpg`) has been replaced with these professional SVG versions.
