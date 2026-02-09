# Shopping List App - Design System

## Overview

A warm, approachable design system featuring peachy orange as the primary color. Built for a shopping list app where users can connect and share lists.

**Last Updated:** 2026-02-09  
**Version:** 1.1.0

---

## Color Scales

### Cardinal (Rose/Red Scale)

| Shade | Hex | Usage |
|-------|-----|-------|
| `--color-cardinal-50` | `#fcf7f7` | Lightest backgrounds |
| `--color-cardinal-100` | `#f7e5e5` | Light accents |
| `--color-cardinal-200` | `#f5d0d0` | Muted backgrounds |
| `--color-cardinal-300` | `#f4b6b8` | Soft accents |
| `--color-cardinal-400` | `#f6989d` | Light secondary |
| `--color-cardinal-500` | `#fa6d7a` | Secondary actions |
| `--color-cardinal-600` | `#f93359` | Secondary hover |
| `--color-cardinal-700` | `#be123c` | Destructive, dark secondary |
| `--color-cardinal-800` | `#a50f33` | Secondary (light mode) |
| `--color-cardinal-900` | `#740721` | Deep accent |
| `--color-cardinal-950` | `#3c020d` | Darkest cardinal |

### Carrot (Orange Scale)

| Shade | Hex | Usage |
|-------|-----|-------|
| `--color-carrot-50` | `#fcf7f5` | Lightest backgrounds |
| `--color-carrot-100` | `#f7e7dc` | Sidebar, borders |
| `--color-carrot-200` | `#f5d2bb` | Input borders, accents |
| `--color-carrot-300` | `#f7ba90` | Hover states |
| `--color-carrot-400` | `#fb923c` | **Primary brand color** |
| `--color-carrot-500` | `#e68636` | Primary hover |
| `--color-carrot-600` | `#ca742e` | Darker accents |
| `--color-carrot-700` | `#a75f24` | Deep orange |
| `--color-carrot-800` | `#81491a` | Dark accents |
| `--color-carrot-900` | `#5a310f` | Primary foreground |
| `--color-carrot-950` | `#2e1604` | Darkest carrot |

### Tapa (Warm Gray Scale)

| Shade | Hex | Usage |
|-------|-----|-------|
| `--color-tapa-50` | `#f9f8f7` | Light mode background |
| `--color-tapa-100` | `#D3CFCD` | Light borders |
| `--color-tapa-200` | `#B6AEA8` | Light accents |
| `--color-tapa-300` | `#9C948E` | Medium gray |
| `--color-tapa-400` | `#78716C` | Secondary text |
| `--color-tapa-500` | `#6A6460` | Medium dark |
| `--color-tapa-600` | `#544F4C` | Dark gray |
| `--color-tapa-700` | `#423E3B` | Input borders (dark) |
| `--color-tapa-800` | `#312D2B` | Borders (dark) |
| `--color-tapa-900` | `#201E1C` | Card backgrounds (dark) |
| `--color-tapa-950` | `#131110` | **Dark mode background** |

---

## Semantic Color Tokens

### Primary Colors

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--primary` | `carrot-400` (`#fb923c`) | `carrot-400` (`#fb923c`) | Main brand color, key actions |
| `--primary-hover` | `#f97316` | `#fdba74` | Hover states |
| `--primary-foreground` | `carrot-900` (`#5a310f`) | `carrot-950` (`#2e1604`) | Text on primary backgrounds |

### Secondary Colors

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--secondary` | `cardinal-800` (`#a50f33`) | `cardinal-700` (`#be123c`) | Secondary actions, accents |
| `--secondary-hover` | `#f43f5e` | `#e11d48` | Secondary hover states |
| `--secondary-foreground` | `cardinal-100` (`#f7e5e5`) | `cardinal-50` (`#fcf7f7`) | Text on secondary backgrounds |

### Background Colors

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--background` | `tapa-50` (`#f9f8f7`) | `tapa-950` (`#131110`) | Page background |
| `--foreground` | `tapa-900` (`#201E1C`) | `tapa-50` (`#f9f8f7`) | Primary text |
| `--card` | `white` | `tapa-900` (`#201E1C`) | Card backgrounds |
| `--card-foreground` | `tapa-900` (`#201E1C`) | `tapa-50` (`#f9f8f7`) | Text on cards |
| `--popover` | `white` | `tapa-900` (`#201E1C`) | Dropdowns, popovers |
| `--popover-foreground` | `tapa-900` (`#201E1C`) | `tapa-50` (`#f9f8f7`) | Text in popovers |

### Accent & Muted Colors

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--accent` | `carrot-200` (`#f5d2bb`) | `carrot-200` (`#f5d2bb`) | Highlighted elements |
| `--accent-foreground` | `carrot-900` (`#5a310f`) | `carrot-900` (`#5a310f`) | Text on accent backgrounds |
| `--muted` | `cardinal-200` (`#f5d0d0`) | `tapa-700` (`#423E3B`) | Muted backgrounds |
| `--muted-foreground` | `cardinal-800` (`#a50f33`) | `cardinal-400` (`#f6989d`) | Secondary text, placeholders |

### Utility Colors

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--destructive` | `cardinal-700` (`#be123c`) | `cardinal-600` (`#f93359`) | Errors, delete actions |
| `--destructive-foreground` | `white` | `white` | Text on destructive backgrounds |
| `--border` | `carrot-100` (`#f7e7dc`) | `tapa-800` (`#312D2B`) | Borders, dividers |
| `--input` | `carrot-200` (`#f5d2bb`) | `tapa-700` (`#423E3B`) | Form input borders |
| `--ring` | `carrot-400` (`#fb923c`) | `carrot-400` (`#fb923c`) | Focus rings |

### Sidebar Colors

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--sidebar` | `carrot-50` (`#fcf7f5`) | `tapa-900` (`#201E1C`) | Sidebar background |
| `--sidebar-foreground` | `carrot-900` (`#5a310f`) | `tapa-50` (`#f9f8f7`) | Sidebar text |
| `--sidebar-primary` | `carrot-400` (`#fb923c`) | `carrot-400` (`#fb923c`) | Active sidebar item |
| `--sidebar-primary-foreground` | `white` | `carrot-950` (`#2e1604`) | Text on active item |
| `--sidebar-accent` | `carrot-200` (`#f5d2bb`) | `carrot-200` (`#f5d2bb`) | Sidebar hover accent |
| `--sidebar-accent-foreground` | `carrot-900` (`#5a310f`) | `carrot-800` (`#81491a`) | Text on sidebar accent |
| `--sidebar-border` | `carrot-100` (`#f7e7dc`) | `tapa-800` (`#312D2B`) | Sidebar dividers |
| `--sidebar-ring` | `carrot-400` (`#fb923c`) | `carrot-400` (`#fb923c`) | Sidebar focus rings |

### Chart Colors

| Token | Light & Dark Mode | Usage |
|-------|-------------------|-------|
| `--chart-1` | `#fb923c` | Primary chart color |
| `--chart-2` | `#fda4af` | Secondary data |
| `--chart-3` | `#fdba74` | Tertiary data |
| `--chart-4` | `#f97316` | Accent data |
| `--chart-5` | `#f43f5e` | Alert/contrast data |

---

## Typography

### Font Family

**Primary:** Plus Jakarta Sans
- **Weights:** 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- **Usage:** All text - headings, body, labels
- **Google Fonts:** `https://fonts.google.com/share?selection.family=Plus+Jakarta+Sans:wght@400;500;600;700`

### Type Scale

| Style | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| **H1** | 2.25rem (36px) | 700 | 1.2 | Page titles |
| **H2** | 1.875rem (30px) | 600 | 1.3 | Section headers |
| **H3** | 1.5rem (24px) | 600 | 1.4 | Card titles |
| **H4** | 1.25rem (20px) | 600 | 1.4 | Subsection titles |
| **Body Large** | 1.125rem (18px) | 400 | 1.6 | Important body text |
| **Body** | 1rem (16px) | 400 | 1.6 | Default body text |
| **Body Small** | 0.875rem (14px) | 400 | 1.5 | Secondary text |
| **Caption** | 0.75rem (12px) | 500 | 1.4 | Labels, timestamps |
| **Button** | 0.875rem (14px) | 600 | 1 | Button text |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 4px | Small elements, tags |
| `--radius-md` | 8px | Buttons, inputs, badges |
| `--radius-lg` | 12px | Cards, modals |
| `--radius-xl` | 16px | Large cards, containers |
| `--radius-full` | 9999px | Pills, avatars, circular buttons |

---

## Shadows

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--shadow-sm` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | `0 1px 2px 0 rgb(0 0 0 / 0.3)` | Subtle depth |
| `--shadow-md` | `0 4px 6px -1px rgb(0 0 0 / 0.1)` | `0 4px 6px -1px rgb(0 0 0 / 0.4)` | Cards, dropdowns |
| `--shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1)` | `0 10px 15px -3px rgb(0 0 0 / 0.5)` | Modals, popovers |

---

## Component Patterns

### Buttons

**Primary Button**
- Background: `--primary`
- Text: `--primary-foreground`
- Border radius: `--radius-md` (8px)
- Padding: 0.75rem 1.5rem
- Hover: `--primary-hover` with `shadow-md`
- Active: Scale 0.98

**Secondary Button**
- Background: `--secondary`
- Text: `--secondary-foreground`
- Border radius: `--radius-md` (8px)
- Hover: `--secondary-hover`

**Ghost Button**
- Background: transparent
- Text: `--foreground`
- Hover: `--accent` background

### Cards

- Background: `--card`
- Border radius: `--radius-lg` (12px) or `--radius-xl` (16px)
- Shadow: `--shadow-sm`
- Hover: `--shadow-md`
- Padding: 1.5rem

### Inputs

- Background: `--background`
- Border: 1px solid `--input`
- Border radius: `--radius-md` (8px)
- Focus: Ring with `--ring` color
- Placeholder: `--muted-foreground`

### Lists (Shopping Items)

- Background: `--card`
- Border radius: `--radius-md` (8px)
- Divider: 1px solid `--border`
- Checked state: Opacity 0.6, strikethrough text

---

## Accessibility

### Color Contrast

- All text meets WCAG AA (4.5:1) minimum
- Large text (18px+) meets WCAG AAA (7:1)
- Interactive elements have visible focus states

### Motion

- Respect `prefers-reduced-motion`
- Default transitions: 150-200ms ease
- No auto-playing animations

### Touch Targets

- Minimum 44x44px for interactive elements
- Adequate spacing between buttons

---

## Usage Examples

### Tailwind Classes

```html
<!-- Primary Button -->
<button class="bg-primary text-primary-foreground hover:bg-primary-hover rounded-md px-6 py-3 font-semibold shadow-sm hover:shadow-md transition-all active:scale-[0.98]">
  Add Item
</button>

<!-- Secondary Button -->
<button class="bg-secondary text-secondary-foreground hover:bg-secondary-hover rounded-md px-6 py-3 font-semibold shadow-sm hover:shadow-md transition-all active:scale-[0.98]">
  Share List
</button>

<!-- Card -->
<div class="bg-card rounded-xl shadow-sm p-6">
  <h3 class="text-h3 font-semibold text-card-foreground">Shopping List</h3>
  <p class="text-muted-foreground">12 items remaining</p>
</div>

<!-- Input -->
<input 
  type="text" 
  class="bg-background border border-input rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
  placeholder="Add new item..."
/>

<!-- Using Custom Color Scales Directly -->
<div class="bg-carrot-100 text-carrot-900 border border-carrot-200 rounded-lg p-4">
  <p class="text-cardinal-800">Custom color scale example</p>
</div>

<!-- Dark Mode Card -->
<div class="dark bg-tapa-950 text-tapa-50">
  <div class="bg-tapa-900 border-tapa-800 rounded-xl p-6">
    <p class="text-tapa-50">Dark mode with warm grays</p>
  </div>
</div>
```

---

## Dark Mode Considerations

When implementing dark mode:

1. **Warmth preserved**: Dark backgrounds use `tapa-950` and `tapa-900` (warm charcoal) instead of pure black
2. **Peachy accents**: Primary carrot colors remain consistent across both modes for brand recognition
3. **Readable contrast**: Foreground uses `tapa-50` (warm white) for comfortable reading
4. **Card separation**: Cards use `tapa-900` to create subtle depth against `tapa-950` background
5. **Subtle borders**: Borders use `tapa-800` for visibility without harsh contrast
6. **Secondary warmth**: Cardinal palette provides warm red/coral accents in dark mode

---

## Do's and Don'ts

### Do
- Use Plus Jakarta Sans exclusively
- Maintain warm, approachable tone with Carrot (orange) and Cardinal (rose) palettes
- Use rounded corners for friendliness
- Ensure adequate spacing (minimum 16px gaps)
- Test both light and dark modes
- Use `tapa` scale for neutral grays (warm undertones)
- Reference custom color scales: `carrot-*`, `cardinal-*`, `tapa-*`

### Don't
- Use pure black (#000000) in dark mode (use `tapa-950`)
- Use sharp corners (keep radius consistent)
- Mix multiple font families
- Use carrot/orange for error states (use cardinal/red)
- Forget focus states on interactive elements
- Mix Tailwind's default gray with custom tapa grays
