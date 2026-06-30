# Design System

<cite>
**Referenced Files in This Document**
- [global.css](file://css/global.css)
- [layout.css](file://css/layout.css)
- [animation.css](file://css/animation.css)
- [form.css](file://css/form.css)
- [dashboard.css](file://css/dashboard.css)
- [table.css](file://css/table.css)
- [apple-DESIGN.md](file://Brief/apple-DESIGN.md)
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [dashboard.html (Admin)](file://admin/dashboard.html)
- [dashboard.html (UMKM)](file://umkm/dashboard.html)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
This document defines the design system for the SPK Influencer Recommendation application. It follows Apple-inspired design principles with a restrained, product-focused aesthetic: a single interactive accent color, a minimal color palette, a tight typographic hierarchy, a consistent spacing system, and subtle animations. The system emphasizes clarity, legibility, and usability across roles (Admin and UMKM), with a cohesive layout shell and reusable component styles.

## Project Structure
The design system is implemented through modular CSS and shared JavaScript orchestration:
- Shared design tokens and base styles live in global CSS.
- Layout scaffolding (navigation, sidebar, page header/body) is defined in layout CSS.
- Component styles are organized by domain: forms/buttons, dashboards, and tables.
- Animations and transitions are centralized in animation CSS.
- The JavaScript module renders the app shell and manages UI behaviors.

```mermaid
graph TB
subgraph "CSS Modules"
G["global.css"]
L["layout.css"]
F["form.css"]
D["dashboard.css"]
T["table.css"]
A["animation.css"]
end
subgraph "JS Orchestration"
M["main.js"]
AU["auth.js"]
end
subgraph "Pages"
ADM["admin/dashboard.html"]
UMKM["umkm/dashboard.html"]
end
G --> L
G --> F
G --> D
G --> T
G --> A
M --> L
M --> G
AU --> M
ADM --> M
UMKM --> M
```

**Diagram sources**
- [global.css:1-182](file://css/global.css#L1-L182)
- [layout.css:1-326](file://css/layout.css#L1-L326)
- [form.css:1-228](file://css/form.css#L1-L228)
- [dashboard.css:1-118](file://css/dashboard.css#L1-L118)
- [table.css:1-163](file://css/table.css#L1-L163)
- [animation.css:1-117](file://css/animation.css#L1-L117)
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [dashboard.html (Admin):1-184](file://admin/dashboard.html#L1-L184)
- [dashboard.html (UMKM):1-205](file://umkm/dashboard.html#L1-L205)

**Section sources**
- [global.css:1-182](file://css/global.css#L1-L182)
- [layout.css:1-326](file://css/layout.css#L1-L326)
- [form.css:1-228](file://css/form.css#L1-L228)
- [dashboard.css:1-118](file://css/dashboard.css#L1-L118)
- [table.css:1-163](file://css/table.css#L1-L163)
- [animation.css:1-117](file://css/animation.css#L1-L117)
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [dashboard.html (Admin):1-184](file://admin/dashboard.html#L1-L184)
- [dashboard.html (UMKM):1-205](file://umkm/dashboard.html#L1-L205)

## Core Components
- Design tokens: Colors, typography, spacing, radius, and elevation are defined as CSS custom properties in the global stylesheet.
- Layout shell: Sticky global navigation, collapsible sidebar, page header, and main content container.
- Components: Buttons, inputs, chips, badges, stat cards, activity items, and data tables.
- Animations: Toast notifications, loading overlay, page fade-in, and weight bar transitions.

**Section sources**
- [global.css:4-53](file://css/global.css#L4-L53)
- [layout.css:8-248](file://css/layout.css#L8-L248)
- [form.css:3-86](file://css/form.css#L3-L86)
- [table.css:3-163](file://css/table.css#L3-L163)
- [animation.css:3-117](file://css/animation.css#L3-L117)

## Architecture Overview
The design system is built around a shared token layer and modular CSS. The JavaScript orchestrator renders the layout and injects icons and navigation based on user role. Pages consume the layout and component CSS to present Admin and UMKM experiences consistently.

```mermaid
graph TB
Tokens["Design Tokens<br/>Colors, Typography, Spacing, Radius, Shadow"]
Base["Base Styles<br/>Reset, Body, Headings, Utilities"]
Layout["Layout Shell<br/>Global Nav, Sidebar, Page Header/Body"]
Components["Components<br/>Buttons, Forms, Tables, Dashboards"]
Anim["Animations & Transitions<br/>Toasts, Loading, Page Fade, Weight Bars"]
Tokens --> Base
Base --> Layout
Base --> Components
Base --> Anim
Layout --> Pages["Pages<br/>Admin & UMKM Dashboards"]
Components --> Pages
Anim --> Pages
```

**Diagram sources**
- [global.css:4-182](file://css/global.css#L4-L182)
- [layout.css:8-248](file://css/layout.css#L8-L248)
- [form.css:3-228](file://css/form.css#L3-L228)
- [table.css:3-163](file://css/table.css#L3-L163)
- [animation.css:3-117](file://css/animation.css#L3-L117)
- [main.js:52-188](file://js/main.js#L52-L188)
- [dashboard.html (Admin):57-173](file://admin/dashboard.html#L57-L173)
- [dashboard.html (UMKM):81-177](file://umkm/dashboard.html#L81-L177)

## Detailed Component Analysis

### Color Palette and Theming
- Brand accent: Action Blue (#0066cc) for primary interactive elements and focus states.
- Surface palette: Pure white, parchment off-white, near-black tiles, translucent chips, and on-dark variants.
- Text palette: Ink (#1d1d1f) for light surfaces, body muted tones for secondary/dark contexts.
- Hairlines and dividers: Soft and hairline grays for subtle borders.
- Theming: All colors are exposed as CSS custom properties for consistent usage across components and themes.

```mermaid
flowchart TD
Start(["Theme Resolution"]) --> Mode{"Light or Dark?"}
Mode --> |Light| LightSet["Resolve light tokens:<br/>Canvas, Parchment, Ink, Primary"]
Mode --> |Dark| DarkSet["Resolve dark tokens:<br/>Surface Tiles, On-Dark, Primary-On-Dark"]
LightSet --> Apply["Apply via var(--color-*)"]
DarkSet --> Apply
Apply --> End(["Consistent UI"])
```

**Section sources**
- [global.css:5-27](file://css/global.css#L5-L27)
- [apple-DESIGN.md:294-326](file://Brief/apple-DESIGN.md#L294-L326)

### Typography Hierarchy
- Display family: SF Pro Display for headlines; Text family for body and UI.
- Negative letter-spacing at display sizes for tight tracking.
- Body text at 17px; line heights vary by context.
- Utility classes provide semantic sizing and rhythm.

```mermaid
classDiagram
class Typography {
+Display families
+Headline tokens
+Body tokens
+Utility classes
+Letter-spacing rules
}
class Tokens {
+font-family-display
+font-family-text
+t-* utility classes
}
Typography --> Tokens : "uses"
```

**Diagram sources**
- [global.css:28-90](file://css/global.css#L28-L90)
- [apple-DESIGN.md:328-372](file://Brief/apple-DESIGN.md#L328-L372)

**Section sources**
- [global.css:28-90](file://css/global.css#L28-L90)
- [apple-DESIGN.md:328-372](file://Brief/apple-DESIGN.md#L328-L372)

### Spacing and Layout Guidelines
- Base unit: 8px; derived scales for xs/sm/md/lg/xl/xxl/section.
- Layout containers: Max widths per page type; content-centered with gutters.
- Section rhythm: 80px vertical padding inside tiles/sections.
- Grids: Auto-fit/minmax for responsive cards; dashboard grid 2:1 ratio.

```mermaid
flowchart TD
Tokens["Spacing Tokens"] --> Body["Body uses var(--spacing-md)"]
Tokens --> Section["Section padding var(--spacing-section)"]
Tokens --> Grid["Stats/Quick Actions Grid"]
Grid --> Responsive["Auto-fit/minmax grid"]
```

**Diagram sources**
- [global.css:32-40](file://css/global.css#L32-L40)
- [dashboard.css:3-8](file://css/dashboard.css#L3-L8)
- [dashboard.css:37-46](file://css/dashboard.css#L37-L46)

**Section sources**
- [global.css:32-40](file://css/global.css#L32-L40)
- [dashboard.css:3-46](file://css/dashboard.css#L3-L46)

### Component-Based Design
- Buttons: Primary, secondary, utility, icon, and pill-shaped chips with consistent active/focus states.
- Forms: Inputs, selects, checkboxes, sliders; focus-visible outlines aligned to primary focus color.
- Tables: Sortable headers, hover states, editable cells, pagination, and badges.
- Dashboards: Stat cards, activity feeds, and highlight cards.

```mermaid
classDiagram
class Button {
+primary
+secondary
+utility
+icon
+chip
+active/focus states
}
class Form {
+inputs/selects
+checkboxes
+sliders
+focus-visible
}
class Table {
+sortable headers
+hover rows
+editable cells
+pagination
+badges
}
class Dashboard {
+stats grid
+activity list
+highlight cards
}
Button --> Tokens : "uses"
Form --> Tokens : "uses"
Table --> Tokens : "uses"
Dashboard --> Tokens : "uses"
```

**Diagram sources**
- [form.css:3-86](file://css/form.css#L3-L86)
- [form.css:122-137](file://css/form.css#L122-L137)
- [table.css:3-163](file://css/table.css#L3-L163)
- [dashboard.css:3-118](file://css/dashboard.css#L3-L118)

**Section sources**
- [form.css:3-86](file://css/form.css#L3-L86)
- [form.css:122-137](file://css/form.css#L122-L137)
- [table.css:3-163](file://css/table.css#L3-L163)
- [dashboard.css:3-118](file://css/dashboard.css#L3-L118)

### Animation System
- Toast notifications: Slide-up entrance and fade-out exit with directional indicators.
- Loading overlay: Backdrop blur with spinner animation.
- Page transitions: Fade-in on route changes.
- Weight bar: Animated width transitions with color feedback.

```mermaid
sequenceDiagram
participant User as "User"
participant JS as "App.showToast()"
participant DOM as "Toast Container"
participant Anim as "Animation CSS"
User->>JS : Trigger notification
JS->>DOM : Create toast element
DOM->>Anim : Apply slideUpFade
Anim-->>DOM : Visible toast
JS->>DOM : Add closing class after delay
Anim-->>DOM : Fade out and remove
```

**Diagram sources**
- [main.js:24-37](file://js/main.js#L24-L37)
- [animation.css:13-35](file://css/animation.css#L13-L35)

**Section sources**
- [main.js:15-37](file://js/main.js#L15-L37)
- [animation.css:3-117](file://css/animation.css#L3-L117)

### Icon System
- Inline SVG via icon helper class with consistent 20×20 size.
- Menu, logout, and navigation icons injected programmatically by the layout module.
- Icon glyphs are embedded as inline SVG strings for portability.

```mermaid
flowchart TD
Render["Render Layout"] --> Inject["Inject Icons via Icons.*"]
Inject --> Apply["Apply to .sidebar-icon/.nav-*"]
Apply --> Style[".icon helper class"]
```

**Diagram sources**
- [main.js:67-89](file://js/main.js#L67-L89)
- [main.js:124-129](file://js/main.js#L124-L129)
- [global.css:127-132](file://css/global.css#L127-L132)

**Section sources**
- [main.js:67-89](file://js/main.js#L67-L89)
- [main.js:124-129](file://js/main.js#L124-L129)
- [global.css:127-132](file://css/global.css#L127-L132)

### Application Shell and Navigation
- Global navigation: Sticky, black background, role badge, user email, logout.
- Sidebar: Collapsible desktop, overlay modal on mobile; active state highlights.
- Page header: Stacked title and actions; page body container with padding.
- Role-aware navigation items rendered by the layout module.

```mermaid
sequenceDiagram
participant Page as "Page Load"
participant App as "App.renderLayout()"
participant Nav as "Global Nav"
participant Side as "Sidebar"
participant Overlay as "Overlay"
Page->>App : init()
App->>Nav : _renderGlobalNav()
App->>Side : _renderSidebar()
App->>Overlay : _setupSidebarToggle()
Overlay-->>Side : Toggle open/collapse
```

**Diagram sources**
- [main.js:52-188](file://js/main.js#L52-L188)
- [layout.css:16-248](file://css/layout.css#L16-L248)

**Section sources**
- [main.js:52-188](file://js/main.js#L52-L188)
- [layout.css:16-248](file://css/layout.css#L16-L248)

### Accessibility Considerations
- Focus management: Primary focus ring uses the brand focus color; visible focus for inputs and buttons.
- Contrast: Ink on light surfaces, on-dark on black/tiles; muted text for secondary content.
- Motion: Reduced motion considerations via transform scaling and short-duration transitions.
- Keyboard navigation: Buttons and links are keyboard accessible; overlays manage pointer-events.

**Section sources**
- [form.css:17-26](file://css/form.css#L17-L26)
- [form.css:113-120](file://css/form.css#L113-L120)
- [animation.css:67-85](file://css/animation.css#L67-L85)

## Dependency Analysis
The design system exhibits low coupling and high cohesion:
- CSS modules depend on global tokens; components inherit from base styles.
- JavaScript orchestrates layout rendering and behavior, consuming icons and auth utilities.
- Pages import the layout and component CSS, ensuring consistent visuals.

```mermaid
graph LR
Tokens["global.css tokens"] --> Base["Base selectors"]
Base --> Layout["layout.css"]
Base --> Components["form.css, table.css, dashboard.css"]
Base --> Anim["animation.css"]
JS["main.js"] --> Layout
JS --> Components
Auth["auth.js"] --> JS
Pages["admin/umkm dashboards"] --> Layout
Pages --> Components
Pages --> Anim
```

**Diagram sources**
- [global.css:4-182](file://css/global.css#L4-L182)
- [layout.css:1-326](file://css/layout.css#L1-L326)
- [form.css:1-228](file://css/form.css#L1-L228)
- [table.css:1-163](file://css/table.css#L1-L163)
- [dashboard.css:1-118](file://css/dashboard.css#L1-L118)
- [animation.css:1-117](file://css/animation.css#L1-L117)
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [dashboard.html (Admin):7-11](file://admin/dashboard.html#L7-L11)
- [dashboard.html (UMKM):7-11](file://umkm/dashboard.html#L7-L11)

**Section sources**
- [global.css:4-182](file://css/global.css#L4-L182)
- [layout.css:1-326](file://css/layout.css#L1-L326)
- [form.css:1-228](file://css/form.css#L1-L228)
- [table.css:1-163](file://css/table.css#L1-L163)
- [dashboard.css:1-118](file://css/dashboard.css#L1-L118)
- [animation.css:1-117](file://css/animation.css#L1-L117)
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [dashboard.html (Admin):7-11](file://admin/dashboard.html#L7-L11)
- [dashboard.html (UMKM):7-11](file://umkm/dashboard.html#L7-L11)

## Performance Considerations
- CSS custom properties enable efficient theme switching without duplicating styles.
- Minimal animations reduce layout thrash; transitions use transform and opacity.
- SVG icons avoid external requests; embedded inline reduces render blocking.
- Responsive grids adapt to viewport without heavy JavaScript.

## Troubleshooting Guide
- Toasts not appearing: Verify the toast container exists and animation classes are applied.
- Loading overlay not hiding: Ensure the overlay’s active class is toggled and pointer-events are reset.
- Sidebar not collapsing: Confirm event listeners are attached and overlay state is synchronized.
- Focus rings missing: Check focus-visible styles and ensure inputs/controls support keyboard navigation.

**Section sources**
- [main.js:16-50](file://js/main.js#L16-L50)
- [animation.css:3-117](file://css/animation.css#L3-L117)
- [layout.css:157-188](file://css/layout.css#L157-L188)

## Conclusion
The design system establishes a consistent, scalable foundation for the SPK application. By centralizing design tokens, enforcing a strict component grammar, and applying subtle animations, it delivers a clean, accessible, and performant interface tailored to Admin and UMKM workflows.

## Appendices

### Design Tokens Reference
- Colors: Primary, on-primary, on-dark, ink/body, body-muted, divider-soft, hairline, canvas, parchment, pearl, tile variants, translucent chip.
- Typography: Display and text families; headline, lead, tagline, body, dense-link, caption, caption-strong, button sizes.
- Spacing: xxs, xs, sm, md, lg, xl, xxl, section.
- Radius: none, xs, sm, md, lg, pill, full.
- Elevation: Product shadow token.

**Section sources**
- [global.css:5-53](file://css/global.css#L5-L53)
- [apple-DESIGN.md:6-274](file://Brief/apple-DESIGN.md#L6-L274)

### Component Specifications
- Buttons: Primary, secondary, utility, icon, chip; active/focus states; pill and sm radius.
- Forms: Inputs, selects, checkboxes, sliders; focus-visible; search input with icon.
- Tables: Sortable headers, hover, editable cells, pagination, badges.
- Dashboards: Stats grid, activity list, highlight cards.

**Section sources**
- [form.css:3-86](file://css/form.css#L3-L86)
- [form.css:122-137](file://css/form.css#L122-L137)
- [table.css:3-163](file://css/table.css#L3-L163)
- [dashboard.css:3-118](file://css/dashboard.css#L3-L118)

### Implementation Guidelines
- Extend via tokens: Add new tokens in global CSS and reference via var(--token).
- Compose components: Build higher-order components by combining base utilities and tokens.
- Maintain consistency: Prefer brand focus color for focus states; avoid introducing new accents.
- Accessibility: Preserve focus-visible outlines; ensure contrast ratios meet WCAG.

**Section sources**
- [global.css:17-20](file://css/global.css#L17-L20)
- [form.css:17-26](file://css/form.css#L17-L26)
- [form.css:113-120](file://css/form.css#L113-L120)