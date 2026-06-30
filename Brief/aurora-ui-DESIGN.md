---
version: "alpha"
name: "Aurora UI"
description: "Gradientes fluxo animado, efeito Northern Lights, cores complementares. Interface luminosa e atmosférica. Prompt para gradientes dinâmicos."
colors:
  primary: "#0066cc"
  primary-focus: "#0071e3"
  primary-on-dark: "#2997ff"
  ink: "#1d1d1f"
  body: "#1d1d1f"
  body-on-dark: "#ffffff"
  body-muted: "#cccccc"
  ink-muted-80: "#333333"
  ink-muted-48: "#7a7a7a"
  divider-soft: "#f0f0f0"
  hairline: "#e0e0e0"
  canvas: "#ffffff"
  canvas-parchment: "#f5f5f7"
  surface-pearl: "#fafafc"
  surface-tile-1: "#272729"
  surface-tile-2: "#2a2a2c"
  surface-tile-3: "#252527"
  surface-black: "#000000"
  surface-chip-translucent: "#d2d2d7"
  on-primary: "#ffffff"
  on-dark: "#ffffff"

typography:
  h1:
    fontFamily: -apple-system, sans-serif
    fontSize: 2.25rem
    fontWeight: 700
  body-md:
    fontFamily: -apple-system, sans-serif
    fontSize: 1rem
    fontWeight: 400
  label-caps:
    fontFamily: -apple-system, sans-serif
    fontSize: 0.75rem
    fontWeight: 500
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    padding: 12px
---

## Overview

Gradientes fluxo animado, efeito Northern Lights, cores complementares. Interface luminosa e atmosférica. Prompt para gradientes dinâmicos. Mesh gradients (2021+) e CSS Houdini trazem animações fluidas tipo Northern Lights. Popular em SaaS premium e creative tools.

- Density: 5/10, Balanced
- Variance: 4/10, Moderate
- Motion: 6/10, Expressive

- **Style:** Ethereal, Gradient, Premium, Animated
- **Keywords:** Vibrant gradients, smooth blend, Northern Lights effect, mesh gradient, luminous, atmospheric, abstract
- **Era:** 2020s Modern
- **Light/Dark:** ✓ Full / ✓ Full

## Colors

- **Primary:** #0066cc
- **Primary Focus:** #0071e3
- **Primary On Dark:** #2997ff
- **Ink:** #1d1d1f
- **Body:** #1d1d1f
- **Body On Dark:** #ffffff
- **Body Muted:** #cccccc
- **Ink Muted 80:** #333333
- **Ink Muted 48:** #7a7a7a
- **Divider Soft:** #f0f0f0
- **Hairline:** #e0e0e0
- **Canvas:** #ffffff
- **Canvas Parchment:** #f5f5f7
- **Surface Pearl:** #fafafc
- **Surface Tile 1:** #272729
- **Surface Tile 2:** #2a2a2c
- **Surface Tile 3:** #252527
- **Surface Black:** #000000
- **Surface Chip Translucent:** #d2d2d7
- **On Primary:** #ffffff
- **On Dark:** #ffffff

## Typography

- **Display / Hero:** System UI stack (-apple-system, sans-serif). Weight 700, tight tracking, used for headline impact.
- **Body:** System UI stack (-apple-system, sans-serif). Weight 400, 16px/1.6 line-height, max 72ch per line.
- **UI Labels / Captions:** System UI stack (-apple-system, sans-serif). 0.875rem, weight 500, slight letter-spacing.
- **Monospace:** JetBrains Mono. Used for code, metadata, and technical values.

Scale:
- Hero: clamp(2.5rem, 5vw, 4rem)
- H1: 2.25rem
- H2: 1.5rem
- Body: 1rem / 1.6
- Small: 0.875rem

## Layout

- **Grid:** CSS Grid primary. Max-width containment: 1280px centered with 1.5rem side padding.
- **Spacing rhythm:** Balanced. Base unit: 0.5rem (8px).
- **Section vertical gaps:** clamp(4rem, 8vw, 8rem).
- **Hero layout:** Split-screen (text left, visual right).
- **Feature sections:** Zig-zag alternating text+image rows. No 3-equal-columns.
- **Mobile collapse:** All multi-column layouts collapse below 768px. No horizontal overflow.
- **z-index contract:** base (0) / sticky-nav (100) / overlay (200) / modal (300) / toast (500).

## Elevation & Depth

Large flowing CSS/SVG gradients, subtle 8-12s animations, depth via color layering, smooth morph.

- **Physics:** Spring: stiffness 120, damping 20. Confident, weighted transitions.
- **Entry animations:** Fade + translate-Y (16px → 0) over 480ms ease-out. Staggered cascades for lists: 100ms between items.
- **Hover states:** Scale(1.03) + shadow lift over 200ms.
- **Page transitions:** Fade + slide (300ms).
- **Performance:** Only transform and opacity animated. No layout-triggering properties.

## Shapes

Base corner radius: 4px. See rounded tokens in front matter for the full scale.

## Components

- **Primary Button:** Moderately rounded (0.75rem) shape. Accent color fill. Hover: 8% darken + subtle lift shadow. Active: -1px translate tactile press. Font weight 600. No outer glows.
- **Secondary / Ghost Button:** Outline variant. 1.5px border in muted color. Text in primary color. Hover: subtle background fill.
- **Cards:** Moderately rounded (0.75rem) corners. Surface background. Subtle shadow (0 2px 12px rgba(0,0,0,0.06)). 1px border stroke.
- **Inputs:** Label above input. 1px border stroke. Focus ring: 2px accent color offset 2px. Error text below in semantic red. No floating labels.
- **Navigation:** Primary surface background. Active item: accent color indicator. Font weight 500 when active.
- **Skeletons:** Shimmer animation matching component dimensions. No circular spinners.
- **Empty States:** Icon-based composition with descriptive text and action button.

## Do's and Don'ts

- No emojis in UI, use icon system only (Lucide, Heroicons).
- No pure black (#000000), use off-black or charcoal variants.
- No oversaturated accent colors (saturation cap: 80%).
- No 3-column equal-width feature layouts, use zig-zag or asymmetric grid.
- No `h-screen`, use `min-h-[100dvh]`.
- No AI copywriting clichés: "Elevate", "Seamless", "Unleash", "Next-Gen".
- No broken external image links, use picsum.photos or inline SVG.
- No generic lorem ipsum in demos.

- Do Mesh/flowing gradients applied.
- Do 8-12s animation loop.
- Do Complementary colors used.
- Do Smooth color transitions.
- Do Iridescent effect subtle.
- Do Text contrast verified.

## Use Case

SaaS premium, Creative tools, Agência moderna, Brand exclusiva.