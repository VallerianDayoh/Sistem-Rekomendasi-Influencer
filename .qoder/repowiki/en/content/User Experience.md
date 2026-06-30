# User Experience

<cite>
**Referenced Files in This Document**
- [global.css](file://css/global.css)
- [layout.css](file://css/layout.css)
- [animation.css](file://css/animation.css)
- [form.css](file://css/form.css)
- [dashboard.css](file://css/dashboard.css)
- [main.js](file://js/main.js)
- [utils.js](file://js/utils.js)
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [dashboard.js](file://js/dashboard.js)
- [login.html](file://login.html)
- [index.html](file://index.html)
- [admin/dashboard.html](file://admin/dashboard.html)
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [admin/influencer.html](file://admin/influencer.html)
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
This document explains the user experience (UX) patterns implemented across the application, focusing on responsive design, interaction states, accessibility, loading and feedback systems, animations, and cross-browser compatibility. It also outlines best practices for maintaining UX consistency and adding new user-facing features.

## Project Structure
The application follows a modular front-end architecture:
- Shared styles define tokens, typography, utilities, and reusable components (buttons, forms, toasts, loading).
- JavaScript modules orchestrate layout rendering, authentication, data persistence, and page-specific logic.
- HTML pages assemble shared UI via imports and initialize page-specific modules.

```mermaid
graph TB
subgraph "Styles"
GCSS["css/global.css"]
LCSS["css/layout.css"]
ACSS["css/animation.css"]
FCSS["css/form.css"]
DCSS["css/dashboard.css"]
end
subgraph "JS Modules"
MAIN["js/main.js"]
UTILS["js/utils.js"]
AUTH["js/auth.js"]
STORE["js/storage.js"]
DASH["js/dashboard.js"]
end
subgraph "Pages"
LOGIN["login.html"]
INDEX["index.html"]
ADM_DASH["admin/dashboard.html"]
UMK_DASH["umkm/dashboard.html"]
ADM_INF["admin/influencer.html"]
end
LOGIN --> AUTH
LOGIN --> MAIN
LOGIN --> UTILS
ADM_DASH --> MAIN
ADM_DASH --> AUTH
ADM_DASH --> DASH
UMK_DASH --> MAIN
UMK_DASH --> AUTH
UMK_DASH --> DASH
ADM_INF --> MAIN
ADM_INF --> AUTH
MAIN --> UTILS
DASH --> STORE
DASH --> UTILS
STORE --> UTILS
```

**Diagram sources**
- [login.html:70-104](file://login.html#L70-L104)
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [umkm/dashboard.html:180-202](file://umkm/dashboard.html#L180-L202)
- [admin/influencer.html:120-126](file://admin/influencer.html#L120-L126)
- [main.js:1-198](file://js/main.js#L1-L198)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)

**Section sources**
- [login.html:1-107](file://login.html#L1-L107)
- [index.html:1-167](file://index.html#L1-L167)
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [admin/influencer.html:1-129](file://admin/influencer.html#L1-L129)
- [main.js:1-198](file://js/main.js#L1-L198)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)

## Core Components
- Layout and navigation: Sticky global navigation, collapsible sidebar, overlay for mobile, and page header/body containers.
- Toast notifications: Fixed-position container with animated entries/exits and type-specific styling.
- Loading overlay: Fullscreen spinner with backdrop blur and pointer-events disabled while inactive.
- Forms and controls: Buttons, inputs, selects, checkboxes, range sliders, and modal overlays with transitions.
- Dashboard modules: Role-based dashboards with counters, activity feeds, and history lists.

**Section sources**
- [layout.css:1-326](file://css/layout.css#L1-L326)
- [global.css:134-182](file://css/global.css#L134-L182)
- [animation.css:1-117](file://css/animation.css#L1-L117)
- [form.css:1-228](file://css/form.css#L1-L228)
- [dashboard.css:1-118](file://css/dashboard.css#L1-L118)
- [main.js:15-189](file://js/main.js#L15-L189)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)

## Architecture Overview
The UX architecture centers on a shared layout renderer and role-aware navigation, with page-specific modules initializing after authentication checks.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Login as "login.html"
participant Auth as "auth.js"
participant App as "main.js"
participant Dash as "dashboard.js"
Browser->>Login : Load page
Login->>Auth : requireAuth()
alt Not authenticated
Auth-->>Login : Redirect to login.html
else Authenticated
Auth-->>Login : Allow
Login->>App : setupToasts()
Login->>App : renderLayout()
App->>App : _renderGlobalNav()
App->>App : _renderSidebar()
App->>App : _setupSidebarToggle()
Login->>Dash : DashboardModule.init()
Dash-->>Browser : Render stats/activity/history
end
```

**Diagram sources**
- [login.html:70-104](file://login.html#L70-L104)
- [auth.js:45-56](file://js/auth.js#L45-L56)
- [main.js:52-189](file://js/main.js#L52-L189)
- [dashboard.js:9-78](file://js/dashboard.js#L9-L78)

## Detailed Component Analysis

### Responsive Design and Mobile-First Approach
- Breakpoint at 833px triggers mobile sidebar behavior: overlay activation, fixed positioning, and transform-based slide-in.
- Body overflow resets on mobile; page header becomes sticky below global nav.
- Grid layouts adapt to single-column on smaller screens; dashboard hero charts and quick actions adjust spacing and alignment.
- Print media hides UI chrome and optimizes content readability.

```mermaid
flowchart TD
Start(["Viewport Width"]) --> Check{"<= 833px?"}
Check --> |Yes| Mobile["Enable overlay<br/>Fixed sidebar<br/>Sticky page header below global nav"]
Check --> |No| Desktop["Collapse sidebar<br/>Keep scrollable main content"]
Mobile --> Grids["Adaptive grids<br/>Single-column on small screens"]
Desktop --> Grids
Grids --> Print["@media print<br/>Hide chrome<br/>Optimize tables"]
```

**Diagram sources**
- [layout.css:264-325](file://css/layout.css#L264-L325)

**Section sources**
- [layout.css:264-325](file://css/layout.css#L264-L325)
- [admin/dashboard.html:12-55](file://admin/dashboard.html#L12-L55)
- [umkm/dashboard.html:12-79](file://umkm/dashboard.html#L12-L79)
- [index.html:11-91](file://index.html#L11-L91)

### Interaction States and Micro-Interactions
- Buttons: hover/active/focus-visible states with subtle transforms and focus rings.
- Sidebar links: hover highlights, active state with icon coloring; collapsed mode centers icons.
- Toggle buttons: pressed effect and hover background; menu icon toggles on click.
- Page transitions: fade-in class animates page appearance.
- Weight bar: animated width transitions with color-coded states.

```mermaid
classDiagram
class Button {
+hover
+active
+focus-visible
+disabled
}
class SidebarLink {
+hover
+active
+icon-stroke
}
class ToggleButton {
+toggle-class
+overlay-toggle
}
class FadeIn {
+fadeIn-animation
}
class WeightBar {
+fill-transition
+success/error-colors
}
Button <.. FadeIn : "used by pages"
SidebarLink <.. ToggleButton : "collapsible behavior"
```

**Diagram sources**
- [form.css:3-86](file://css/form.css#L3-L86)
- [layout.css:148-183](file://css/layout.css#L148-L183)
- [animation.css:88-117](file://css/animation.css#L88-L117)

**Section sources**
- [form.css:3-86](file://css/form.css#L3-L86)
- [layout.css:148-183](file://css/layout.css#L148-L183)
- [animation.css:88-117](file://css/animation.css#L88-L117)

### Accessibility Features
- Focus management: Buttons expose visible focus rings; inputs gain focus-visible outlines.
- Semantic roles: Buttons and links use appropriate semantics; icons are decorative via inline SVG.
- Keyboard navigation: Toggle button and links are keyboard operable; overlay closes on Escape and click outside.
- Color contrast: Tokens ensure sufficient contrast against backgrounds; dark-mode variants maintain readability.
- Screen reader support: Titles and labels are present; interactive elements announce state changes via CSS classes.

**Section sources**
- [form.css:17-26](file://css/form.css#L17-L26)
- [layout.css:164-183](file://css/layout.css#L164-L183)
- [global.css:28-53](file://css/global.css#L28-L53)

### Loading States and Animations System
- Toast notifications: Fixed container with slide-up/fade entry and exit animations; success/error variants; automatic dismissal after delay.
- Loading overlay: Fullscreen spinner with backdrop blur; appears/disappears with opacity transitions; pointer-events disabled when inactive.
- Page transitions: Fade-in animation applied to body for smooth page loads.
- Weight bar: Animated width transitions with color feedback during updates.

```mermaid
sequenceDiagram
participant User as "User"
participant App as "main.js"
participant Toast as "Toast Container"
participant Overlay as "Loading Overlay"
User->>App : Trigger action
App->>Overlay : showLoading()
Overlay-->>User : Spinner visible
App->>Toast : showToast("Operation succeeded","success")
Toast-->>User : Slide-up success toast
App->>Overlay : hideLoading()
Overlay-->>User : Disappear
```

**Diagram sources**
- [main.js:24-49](file://js/main.js#L24-L49)
- [global.css:134-182](file://css/global.css#L134-L182)
- [animation.css:37-95](file://css/animation.css#L37-L95)

**Section sources**
- [main.js:24-49](file://js/main.js#L24-L49)
- [global.css:134-182](file://css/global.css#L134-L182)
- [animation.css:37-95](file://css/animation.css#L37-L95)

### User Feedback Mechanisms
- Toasts: Automatic dismissal after a period; closing animation ensures graceful exit.
- Activity feeds: Timestamped logs for admin dashboards; concise time formatting.
- History lists: Paginated summaries with quick links to details.
- Empty states: Friendly placeholders guiding users to create content.

**Section sources**
- [main.js:24-37](file://js/main.js#L24-L37)
- [dashboard.js:97-150](file://js/dashboard.js#L97-L150)

### Authentication and Navigation
- Role-aware navigation: Admin and UMKM views render distinct sidebar items.
- Session persistence: Supports persistent or session-only login via remembered flag.
- Logout: Clears session and redirects to login.

```mermaid
sequenceDiagram
participant Page as "Page"
participant Auth as "auth.js"
participant App as "main.js"
Page->>Auth : requireAuth(role?)
alt Unauthenticated
Auth-->>Page : Redirect to login.html
else Authenticated
Auth-->>Page : Allow
Page->>App : renderLayout()
end
```

**Diagram sources**
- [auth.js:45-56](file://js/auth.js#L45-L56)
- [main.js:52-58](file://js/main.js#L52-L58)

**Section sources**
- [auth.js:6-36](file://js/auth.js#L6-L36)
- [main.js:92-148](file://js/main.js#L92-L148)

### Dashboard Modules
- Admin dashboard: Counts, top influencer highlight, recent activity feed.
- UMKM dashboard: Top recommendation hero, stats, quick actions, history list.
- Counter animation: Smoothly animates numeric stat updates.

```mermaid
flowchart TD
Init["Init DashboardModule"] --> Role{"Role"}
Role --> |Admin| Admin["Render counts<br/>Top influencer<br/>Recent activity"]
Role --> |UMKM| Umkm["Top recommendation hero<br/>Stats<br/>Quick actions<br/>History list"]
Admin --> Animate["Counter animation"]
Umkm --> Animate
```

**Diagram sources**
- [dashboard.js:9-78](file://js/dashboard.js#L9-L78)
- [admin/dashboard.html:78-167](file://admin/dashboard.html#L78-L167)
- [umkm/dashboard.html:101-172](file://umkm/dashboard.html#L101-L172)

**Section sources**
- [dashboard.js:9-150](file://js/dashboard.js#L9-L150)
- [admin/dashboard.html:78-167](file://admin/dashboard.html#L78-L167)
- [umkm/dashboard.html:101-172](file://umkm/dashboard.html#L101-L172)

### Forms and Controls
- Inputs: Focus-visible outlines, rounded variants for search; select dropdowns styled with custom arrows.
- Checkboxes and sliders: Accent colors and custom tracks/thumbs for native controls.
- Modals: Overlay fades in/out with content slide-up; close buttons and cancel/save actions.

**Section sources**
- [form.css:87-228](file://css/form.css#L87-L228)
- [admin/influencer.html:78-118](file://admin/influencer.html#L78-L118)

### Cross-Browser Compatibility
- CSS variables and modern selectors: Scoped to supported environments; fallbacks for form controls (e.g., select arrow via background image).
- Animations: Fallbacks for older browsers where keyframe animations are not critical; spinner rotation uses standard transform.
- Focus-visible: Ensures keyboard-only users see focus styles consistently.

**Section sources**
- [form.css:131-137](file://css/form.css#L131-L137)
- [animation.css:83-85](file://css/animation.css#L83-L85)

## Dependency Analysis
The UX stack relies on a small set of cohesive modules:
- main.js orchestrates layout and UI helpers.
- utils.js centralizes icons, formatting, debouncing, and DOM helpers.
- auth.js handles session and routing guards.
- storage.js provides in-memory initialization and CRUD helpers.
- dashboard.js renders role-specific content and animates stats.

```mermaid
graph LR
MAIN["main.js"] --> UTILS["utils.js"]
MAIN --> AUTH["auth.js"]
DASH["dashboard.js"] --> STORE["storage.js"]
DASH --> UTILS
LOGIN["login.html"] --> AUTH
LOGIN --> MAIN
ADM["admin/dashboard.html"] --> MAIN
UMK["umkm/dashboard.html"] --> MAIN
```

**Diagram sources**
- [main.js:1-198](file://js/main.js#L1-L198)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [login.html:70-104](file://login.html#L70-L104)
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [umkm/dashboard.html:180-202](file://umkm/dashboard.html#L180-L202)

**Section sources**
- [main.js:1-198](file://js/main.js#L1-L198)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)

## Performance Considerations
- Prefer CSS transitions/animations over heavy JS animations for smoother frame rates.
- Debounce user-triggered filters and search to reduce reflows.
- Lazy-load images and avoid layout thrashing by batching DOM updates.
- Use transform/opacity for animations; avoid animating layout-affecting properties frequently.
- Minimize repaint regions by isolating animated elements and leveraging will-change where appropriate.

## Troubleshooting Guide
- Toasts not appearing: Verify the container exists and is appended to the DOM; ensure type classes match expected variants.
- Loading overlay not hiding: Confirm active class removal and pointer-events restoration.
- Sidebar not toggling: Check event listeners and breakpoint logic; ensure overlay click handlers are attached.
- Focus ring missing: Ensure :focus-visible is enabled and not overridden by page styles.
- Print view issues: Confirm @media print rules are included and not overridden by page-specific styles.

**Section sources**
- [main.js:16-49](file://js/main.js#L16-L49)
- [layout.css:125-137](file://css/layout.css#L125-L137)
- [global.css:160-182](file://css/global.css#L160-L182)

## Conclusion
The application implements a coherent, mobile-first UX with clear interaction patterns, robust feedback mechanisms, and accessible controls. By adhering to the documented patterns and leveraging the shared modules, new features can be added consistently while preserving usability and performance.

## Appendices

### Guidelines for Maintaining UX Consistency
- Use shared tokens and utilities from global.css for spacing, typography, and colors.
- Apply form.css classes for inputs and buttons; reserve custom overrides for exceptional cases.
- Implement toasts via main.js helpers; avoid ad-hoc DOM manipulation.
- Respect breakpoints in layout.css for responsive behavior.
- Ensure focus-visible states remain visible and accessible.

### Adding New User-Facing Features
- Define styles in appropriate sheets (form.css for forms, animation.css for motion).
- Add icons in utils.js; use them via Icons[name] in templates.
- Wire events in page scripts; delegate where possible to reduce memory usage.
- Test on mobile viewport and with keyboard navigation.
- Validate print styles for any content requiring hard copies.