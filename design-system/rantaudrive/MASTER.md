# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** RantauDrive
**Generated:** 2026-07-03 15:23:11
**Category:** Luxury/Premium Brand

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#1E293B` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#334155` | `--color-secondary` |
| Accent/CTA | `#DC2626` | `--color-accent` |
| Background | `#F8FAFC` | `--color-background` |
| Foreground | `#0F172A` | `--color-foreground` |
| Muted | `#E9EDF1` | `--color-muted` |
| Border | `#E2E8F0` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| Ring | `#1E293B` | `--color-ring` |

**Color Notes:** Premium dark + action red

---

## ⚑ BUILD OVERRIDES (RantauDrive landing — recorded 2026-07-03)

The generator defaulted to **style: Liquid Glass** + **pattern: Minimal Single Column** with a
**red accent (`#DC2626`)**. These were overridden for this build. Reasons + final choices below.

### Accent override — teal, not red
- Default accent `#DC2626` is the SAME hex the skill assigns to `--destructive`. On a trust-focused
  booking flow, a red primary CTA collides semantically with error/destructive states and reads as
  "alert" rather than "confident premium mobility."
- Re-ran `search.py --domain color "modern mobility rental brand clean trustworthy premium deep ink accent"`
  → top hit was a Luxury/Premium palette (stone ink `#1C1917` + gold `#A16207`). Gold/stone was rejected
  because it overlaps the existing **hotel** palettes (Bunda warm-cream, villa concepts) — this brand needs
  its own lane.
- **Final accent: deep teal `#0F766E`** (WCAG 5.47:1 on white; dark-band variant `#2DD4BF` = 9.59:1 on ink).
  Teal reads modern-mobility / high-trust, is distinct from red AND from every hotel palette. Red `#DC2626`
  is retained **strictly** as `--destructive`.

### Final palette (light)
| Role | Hex |
|------|-----|
| Ink / foreground | `#0F172A` |
| Primary (slate) | `#1E293B` |
| Accent / CTA | `#0F766E` |
| Accent hover | `#0E6B63` |
| Dark-band accent | `#2DD4BF` |
| Background | `#F8FAFC` |
| Surface / card | `#FFFFFF` |
| Muted | `#EEF2F6` |
| Muted foreground | `#475569` (7.58:1) / `#64748B` (4.76:1, large only) |
| Border | `#E2E8F0` |
| Destructive | `#DC2626` |

### Typography override — Outfit + Work Sans
- MASTER lists Satoshi / General Sans, but those are **Fontshare-only** → unavailable via `next/font/google`.
- Used the skill's `--domain typography` "Geometric Modern" pairing instead:
  **Outfit** (headings, geometric confident) + **Work Sans** (body, clean neutral). Both on Google Fonts.
- Explicitly avoids the hotel pairings (no Playfair+Inter, no Calistoga+Karla).

### Style / pattern override
- Rejected **Liquid Glass** (skill flags Performance ⚠ Moderate-Poor + Accessibility ⚠ text-contrast) and
  **Minimal Single Column** (single-CTA, 5-section — too thin for a fleet/booking landing).
- Built as a **clean systematic product/SaaS rhythm**: hero + booking widget → trust strip → fleet grid →
  how-it-works → add-ons → coverage → pricing → testimonials → FAQ → CTA → footer. Asymmetric feature bands,
  restrained surfaces, soft (150–300ms) micro-interactions honoring prefers-reduced-motion. No glass/blur-heavy effects.

### Typography

- **Heading Font:** Satoshi
- **Body Font:** General Sans
- **Mood:** premium, modern, clean, sophisticated, versatile, balanced
- **Google Fonts:** [Satoshi + General Sans](https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #DC2626;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #1E293B;
  border: 2px solid #1E293B;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #F8FAFC;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #1E293B;
  outline: none;
  box-shadow: 0 0 0 3px #1E293B20;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Liquid Glass

**Keywords:** Flowing glass, morphing, smooth transitions, fluid effects, translucent, animated blur, iridescent, chromatic aberration

**Best For:** Premium SaaS, high-end e-commerce, creative platforms, branding experiences, luxury portfolios

**Key Effects:** Morphing elements (SVG/CSS), fluid animations (400-600ms curves), dynamic blur (backdrop-filter), color transitions

### Page Pattern

**Pattern Name:** Minimal Single Column

- **Conversion Strategy:** Single CTA focus. Large typography. Lots of whitespace. No nav clutter. Mobile-first.
- **CTA Placement:** Center, large CTA button
- **Section Order:** 1. Hero headline, 2. Short description, 3. Benefit bullets (3 max), 4. CTA, 5. Footer

---

## Anti-Patterns (Do NOT Use)

- ❌ Cheap visuals
- ❌ Fast animations

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
