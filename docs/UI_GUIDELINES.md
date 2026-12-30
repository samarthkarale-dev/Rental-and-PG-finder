# UI Guidelines

The interface is designed to look clean, practical, and trustworthy — like a real utility app rather than a marketing template.

## 1. Visual Rules

- **No** purple or blue gradients, glassmorphism, glowing shadows, or decorative blobs.
- **No** emojis as icons. Use `lucide-react` exclusively for all icons.
- **No** oversized hero section or vague marketing text. The home page leads directly with the search bar and approved listings.
- **No** invented statistics, testimonials, or "Trusted by thousands" claims.
- Use realistic Indian sample data and `₹` (Indian Rupee) formatting with `en-IN` grouping (e.g., `₹12,500`).

## 2. Colour Palette

| Role | Token | Value |
| ---- | ----- | ----- |
| Page background | `--color-bg` | `#F8F9FA` |
| Card / surface | `--color-surface` | `#FFFFFF` |
| Primary text | `--color-text` | `#1F2937` |
| Secondary text | `--color-text-muted` | `#6B7280` |
| Border | `--color-border` | `#E5E7EB` |
| Accent (primary actions, active links) | `--color-accent` | `#0F766E` |
| Accent hover | `--color-accent-hover` | `#115E59` |
| Accent soft tint | `--color-accent-soft` | `#F0FDFA` |
| Danger (reject, delete, error) | `--color-danger` | `#B91C1C` |
| Warning (pending status) | `--color-warning` | `#B45309` |
| Success (approved, available) | `--color-success` | `#15803D` |

## 3. Typography

- **Single font family**: `'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`
- Page title: `24px` (600 weight)
- Section heading: `18px` (600 weight)
- Body text: `15px` (400 weight, line-height `1.5`)
- Meta / labels: `13px` (500 weight)
- Price display: `18px` (700 weight, tabular-nums)

## 4. Spacing Scale & Borders

- **Spacing tokens**: `4px`, `8px`, `12px`, `16px`, `24px`, `32px`
- **Border radius**: `4px` (badges, inputs), `6px` (buttons), `8px` (cards, modals)
- **Elevation**: Prefer crisp `1px solid var(--color-border)` borders over drop shadows. Use only a subtle hover border change on cards.

## 5. Key Components

- **Listing Card**: Displays photo (16:10 aspect ratio with neutral placeholder if none uploaded), monthly rent (`₹.../mo`), deposit (`₹... deposit`), title, locality + city, property/sharing type badge, and availability badge.
- **Forms**: Every input has a visible `<label htmlFor=...>`, clear focus outline, inline validation message, and disabled button state while submitting.
- **State Views**: Every async view implements:
  - Loading state (simple text or subtle neutral skeleton blocks)
  - Empty state (clear message + reset filters or CTA button)
  - Error state (readable message + retry button)

## 6. Accessibility & Responsiveness

- Mobile-first breakpoints: `640px` (tablet) and `1024px` (desktop).
- Filter sidebar collapses into a toggleable panel/drawer on mobile.
- All interactive controls must be reachable and operable via keyboard (`Tab`, `Enter`, `Space`, `Escape`).
- Maintain at least WCAG AA contrast (4.5:1 for normal text).
