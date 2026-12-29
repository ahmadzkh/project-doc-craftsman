---
version: alpha
name: "[Project Name] Design System"
description: "Design rules, design tokens, and UI guidelines for humans and AI coding agents."

colors:
  primary: "#2563EB"
  primary-hover: "#1D4ED8"
  primary-focus: "#3B82F6"
  on-primary: "#FFFFFF"
  secondary: "#1E293B"
  canvas: "#FFFFFF"
  surface-1: "#F8FAFC"
  surface-2: "#F1F5F9"
  ink: "#0F172A"
  ink-muted: "#64748B"
  hairline: "#E2E8F0"
  success: "#10B981"
  warning: "#F59E0B"
  error: "#EF4444"

typography:
  font-family-display: "Inter, sans-serif"
  font-family-body: "Inter, sans-serif"
  h1:
    fontFamily: "{typography.font-family-display}"
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "{typography.font-family-display}"
    fontSize: 2.0rem
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  h3:
    fontFamily: "{typography.font-family-display}"
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "{typography.font-family-body}"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "{typography.font-family-body}"
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "{typography.font-family-body}"
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  pill: 9999px
  full: 9999px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    fontWeight: 500
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    borderColor: "{colors.hairline}"
  card:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
    borderColor: "{colors.hairline}"
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.hairline}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  status-badge:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
---

# Design System Guidelines - [Project Name]

> **Standard:** Google DESIGN.md Specification (`google-labs-code` / `VoltAgent/awesome-design-md`).
> **Goal:** Maintain visual consistency across all screens so AI coding agents never invent arbitrary layouts, colors, or border radii.

---

## 1. Overview
[Describe visual personality, brand tone, and target interface atmosphere.]

- **Primary Accent:** Modern blue `{colors.primary}` for interactive elements and focus states.
- **Background:** Clean canvas `{colors.canvas}` paired with `{colors.surface-1}` for content cards.
- **Token Discipline:** Reference YAML tokens across components so theme changes occur in a single place.

---

## 2. Colors
- **Primary (`{colors.primary}`):** Primary CTAs, active navigation, and focus rings.
- **Secondary (`{colors.secondary}`):** Secondary headings and secondary action controls.
- **Surface Ladder:** `canvas`, `surface-1`, `surface-2`.
- **Hairline (`{colors.hairline}`):** Subtle 1px structural dividers between containers.

---

## 3. Typography
- **Display & Headings:** `{typography.font-family-display}` weight 600-700.
- **Body & UI:** `{typography.font-family-body}` weight 400.

---

## 4. Layout & Grid
- **Grid System:** 12-column responsive desktop grid with `{spacing.lg}` (24px) gutter.
- **Container Padding:** `{spacing.lg}` (24px) on desktop/tablet, `{spacing.md}` (16px) on mobile.
- **Breakpoints:** Mobile `< 640px`, Tablet `640px - 1024px`, Desktop `> 1024px`.

---

## 5. Elevation & Depth
- **Surface Elevation:** Prefer 1px hairline borders `{colors.hairline}` or subtle surface stepping (`surface-1`).
- **Soft Shadows:** Reserve shadows strictly for transient overlays (dropdowns, modals, popovers).

---

## 6. Shapes & Geometry
| Token | Value | Usage |
| :--- | :--- | :--- |
| `{rounded.xs}` | 4px | Small tags, status chips, tooltips |
| `{rounded.md}` | 8px | Buttons, text inputs, form controls |
| `{rounded.lg}` | 12px | Content cards, modular containers, dialogs |
| `{rounded.pill}` | 9999px | Status badges, filter pills |
| `{rounded.full}` | 9999px | Circular user avatars |

---

## 7. Components
- **`button-primary`**: Primary action button (at most 1 per viewport/section).
- **`button-secondary`**: Supporting action button.
- **`card`**: Base grouping container using `{colors.surface-1}`, `{rounded.lg}`, and 1px `{colors.hairline}` border.
- **`text-input`**: `{colors.canvas}` background with 2px `{colors.primary-focus}` focus ring.

---

## 8. Do's and Don'ts
### DO
- Reference design tokens (`{colors.primary}`, `{rounded.md}`) consistently.
- Maintain at least 4.5:1 contrast ratio (WCAG AA) and 44x44px touch targets.

### DON'T
- Do not introduce ad-hoc colors outside the YAML palette without updating the token header above.
- Do not rely on arbitrary inline styles or heavy black drop shadows.
