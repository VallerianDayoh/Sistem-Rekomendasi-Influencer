# Technology Stack

<cite>
**Referenced Files in This Document**
- [index.html](file://index.html)
- [login.html](file://login.html)
- [admin/dashboard.html](file://admin/dashboard.html)
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [css/global.css](file://css/global.css)
- [css/layout.css](file://css/layout.css)
- [css/dashboard.css](file://css/dashboard.css)
- [css/animation.css](file://css/animation.css)
- [js/main.js](file://js/main.js)
- [js/auth.js](file://js/auth.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)
- [js/dashboard.js](file://js/dashboard.js)
- [js/saw.js](file://js/saw.js)
- [js/criteria.js](file://js/criteria.js)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Browser Compatibility](#browser-compatibility)
9. [Design System and Theming](#design-system-and-theming)
10. [Responsive Design Patterns](#responsive-design-patterns)
11. [Animation System](#animation-system)
12. [Vanilla JavaScript Rationale](#vanilla-javascript-rationale)
13. [Troubleshooting Guide](#troubleshooting-guide)
14. [Conclusion](#conclusion)

## Introduction
This document describes the technology stack powering the vanilla JavaScript SPK (Simple Additive Weighting) system. The implementation uses HTML5, CSS3, and pure ES6 JavaScript without external frameworks. It emphasizes a modular ES6 architecture with clear separation of concerns, an Apple-inspired design system, and reliance on browser-native APIs. The system avoids third-party libraries, using only vanilla JavaScript, Google Fonts, and browser-native LocalStorage for persistence.

## Project Structure
The project follows a feature-based organization with clear separation between presentation (HTML/CSS), behavior (JS modules), and shared utilities.

```mermaid
graph TB
subgraph "Presentation Layer"
A_index["index.html"]
A_login["login.html"]
A_admin_dash["admin/dashboard.html"]
A_umkm_dash["umkm/dashboard.html"]
end
subgraph "Styles"
S_global["css/global.css"]
S_layout["css/layout.css"]
S_dashboard["css/dashboard.css"]
S_animation["css/animation.css"]
end
subgraph "Behavior Layer (ES Modules)"
M_main["js/main.js"]
M_auth["js/auth.js"]
M_storage["js/storage.js"]
M_utils["js/utils.js"]
M_dashboard["js/dashboard.js"]
M_saw["js/saw.js"]
M_criteria["js/criteria.js"]
end
A_index --> S_global
A_index --> S_layout
A_index --> S_animation
A_login --> S_global
A_login --> S_animation
A_admin_dash --> S_global
A_admin_dash --> S_layout
A_admin_dash --> S_dashboard
A_admin_dash --> S_animation
A_umkm_dash --> S_global
A_umkm_dash --> S_layout
A_umkm_dash --> S_dashboard
A_umkm_dash --> S_animation
A_login --> M_main
A_login --> M_auth
A_admin_dash --> M_main
A_admin_dash --> M_auth
A_admin_dash --> M_dashboard
A_umkm_dash --> M_main
A_umkm_dash --> M_auth
A_umkm_dash --> M_dashboard
A_umkm_dash --> M_storage
A_umkm_dash --> M_utils
M_main --> M_auth
M_main --> M_utils
M_dashboard --> M_auth
M_dashboard --> M_storage
M_dashboard --> M_utils
M_saw --> M_storage
M_criteria --> M_storage
M_criteria --> M_main
M_criteria --> M_utils
```

**Diagram sources**
- [index.html:1-167](file://index.html#L1-L167)
- [login.html:1-107](file://login.html#L1-L107)
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [css/global.css:1-182](file://css/global.css#L1-L182)
- [css/layout.css:1-326](file://css/layout.css#L1-L326)
- [css/dashboard.css:1-118](file://css/dashboard.css#L1-L118)
- [css/animation.css:1-117](file://css/animation.css#L1-L117)
- [js/main.js:1-198](file://js/main.js#L1-L198)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [js/criteria.js:1-113](file://js/criteria.js#L1-L113)

**Section sources**
- [index.html:1-167](file://index.html#L1-L167)
- [login.html:1-107](file://login.html#L1-L107)
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [css/global.css:1-182](file://css/global.css#L1-L182)
- [css/layout.css:1-326](file://css/layout.css#L1-L326)
- [css/dashboard.css:1-118](file://css/dashboard.css#L1-L118)
- [css/animation.css:1-117](file://css/animation.css#L1-L117)
- [js/main.js:1-198](file://js/main.js#L1-L198)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [js/criteria.js:1-113](file://js/criteria.js#L1-L113)

## Core Components
- Layout and UI orchestration: [App:5-189](file://js/main.js#L5-L189) manages global navigation, sidebar, page header, and loading/toast UX.
- Authentication: [Auth:6-57](file://js/auth.js#L6-L57) handles login/logout, session persistence via LocalStorage/SessionStorage, and route guards.
- Data persistence: [appStorage:44-134](file://js/storage.js#L44-L134) wraps LocalStorage with typed keys, CRUD helpers, initialization of dummy datasets, and activity logging.
- Utilities: [Icons:4-29](file://js/utils.js#L4-L29) inline SVGs, [formatNumber:32-41](file://js/utils.js#L32-L41), [formatPercent:43-46](file://js/utils.js#L43-L46), [formatDate:48-55](file://js/utils.js#L48-L55), [debounce:58-68](file://js/utils.js#L58-L68), [generateAvatarSvg:71-83](file://js/utils.js#L71-L83), and [el:86-91](file://js/utils.js#L86-L91).
- Dashboard module: [DashboardModule:6-151](file://js/dashboard.js#L6-L151) renders stats, activity feed, and history for admin/UMKM roles.
- SAW engine: [SAW.calculate:4-124](file://js/saw.js#L4-L124) computes normalized decision matrix, weighted scores, and ranking, storing results to history.
- Criteria manager: [CriteriaModule:6-113](file://js/criteria.js#L6-L113) provides CRUD for criteria and updates default weights.

**Section sources**
- [js/main.js:1-198](file://js/main.js#L1-L198)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [js/criteria.js:1-113](file://js/criteria.js#L1-L113)

## Architecture Overview
The system uses a layered ES6 architecture:
- Presentation: HTML pages with scoped stylesheets and inline animations.
- Behavior: Independent ES modules imported via ES module scripts.
- Persistence: Browser-native LocalStorage keyed under a consistent namespace.
- Theming: CSS custom properties define tokens for colors, typography, spacing, radius, and shadows.

```mermaid
graph TB
UI_Login["Login Page<br/>login.html"] --> Auth["Auth Module<br/>js/auth.js"]
UI_Admin["Admin Dashboard<br/>admin/dashboard.html"] --> Layout["Layout Orchestrator<br/>js/main.js"]
UI_UMKM["UMKM Dashboard<br/>umkm/dashboard.html"] --> Layout
Layout --> Utils["Utilities<br/>js/utils.js"]
Layout --> Auth
Layout --> Storage["Storage<br/>js/storage.js"]
UI_Admin --> Dash["Dashboard Module<br/>js/dashboard.js"]
UI_UMKM --> Dash
Dash --> Storage
Dash --> Utils
UI_Admin --> Criteria["Criteria Module<br/>js/criteria.js"]
Criteria --> Storage
Criteria --> Layout
Criteria --> Utils
UI_Admin --> SAW["SAW Engine<br/>js/saw.js"]
SAW --> Storage
```

**Diagram sources**
- [login.html:70-104](file://login.html#L70-L104)
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [umkm/dashboard.html:180-202](file://umkm/dashboard.html#L180-L202)
- [js/main.js:1-198](file://js/main.js#L1-L198)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [js/criteria.js:1-113](file://js/criteria.js#L1-L113)

## Detailed Component Analysis

### Authentication Flow
The login flow demonstrates ES module imports, DOM manipulation, and session management.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "login.html"
participant M as "main.js"
participant A as "auth.js"
U->>L : Submit credentials
L->>L : Prevent default submit
L->>A : login(email, password, remember)
A-->>L : {success, role} or {success : false,message}
alt Success
L->>M : setupToasts()
L->>L : Redirect to role dashboard
else Failure
L->>M : showToast(message, "error")
L->>L : Restore button state
end
```

**Diagram sources**
- [login.html:83-103](file://login.html#L83-L103)
- [js/auth.js:7-26](file://js/auth.js#L7-L26)
- [js/main.js:24-37](file://js/main.js#L24-L37)

**Section sources**
- [login.html:70-104](file://login.html#L70-L104)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/main.js:1-198](file://js/main.js#L1-L198)

### SAW Calculation Pipeline
The SAW engine computes preference values and ranking, persisting results to history.

```mermaid
flowchart TD
Start(["SAW.calculate(role)"]) --> Load["Load influencers, criteria, weights, values"]
Load --> Validate{"Data present?"}
Validate --> |No| ReturnNull["Return null"]
Validate --> |Yes| InitSteps["Initialize steps object"]
InitSteps --> BuildDM["Build decision matrix (Xij)"]
BuildDM --> Extrema["Compute extrema per criterion"]
Extrema --> Normalize["Normalize (Rij)"]
Normalize --> Weight["Weighted matrix (wij * Rij)"]
Weight --> Pref["Sum weighted cols → Vi"]
Pref --> Rank["Sort descending → Ranking"]
Rank --> Status["Assign status tiers"]
Status --> Persist["Push to history and save"]
Persist --> Done(["Return steps"])
ReturnNull --> Done
```

**Diagram sources**
- [js/saw.js:4-124](file://js/saw.js#L4-L124)
- [js/storage.js:112-121](file://js/storage.js#L112-L121)

**Section sources**
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)

### Dashboard Rendering
The dashboard module renders role-specific stats and feeds.

```mermaid
sequenceDiagram
participant P as "Page Script"
participant DM as "dashboard.js"
participant AS as "storage.js"
participant AU as "auth.js"
participant UT as "utils.js"
P->>AU : getCurrentUser()
P->>DM : init()
DM->>AU : getCurrentUser() (role)
DM->>AS : getAll('influencers'|'criteria'|'history')
DM->>UT : formatNumber()
DM->>P : Render stats, activity, history list
```

**Diagram sources**
- [umkm/dashboard.html:180-202](file://umkm/dashboard.html#L180-L202)
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [js/dashboard.js:9-78](file://js/dashboard.js#L9-L78)
- [js/storage.js:96-131](file://js/storage.js#L96-L131)
- [js/utils.js:32-46](file://js/utils.js#L32-L46)
- [js/auth.js:38-43](file://js/auth.js#L38-L43)

**Section sources**
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)

### Criteria Management
The criteria module supports adding/editing criteria and updating default weights.

```mermaid
sequenceDiagram
participant P as "Page"
participant CM as "criteria.js"
participant AS as "storage.js"
participant M as "main.js"
participant UT as "utils.js"
P->>CM : openModal(code?)
CM->>P : Render form (new/edit)
P->>CM : submit(form)
CM->>AS : create/update('criteria', item)
CM->>AS : update('weights') defaults
CM->>M : showToast()
CM->>CM : init() re-render table
```

**Diagram sources**
- [js/criteria.js:49-110](file://js/criteria.js#L49-L110)
- [js/storage.js:103-122](file://js/storage.js#L103-L122)
- [js/main.js:24-37](file://js/main.js#L24-L37)

**Section sources**
- [js/criteria.js:1-113](file://js/criteria.js#L1-L113)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/main.js:1-198](file://js/main.js#L1-L198)

## Dependency Analysis
- Loose coupling: Modules import only what they need. For example, [main.js:2-3](file://js/main.js#L2-L3) depends on [auth.js](file://js/auth.js#L2) and [utils.js](file://js/utils.js#L3), while [dashboard.js:2-4](file://js/dashboard.js#L2-L4) depends on [storage.js](file://js/storage.js#L2), [auth.js](file://js/auth.js#L2), and [utils.js:2-4](file://js/utils.js#L2-L4).
- Cohesion: Each module encapsulates a single responsibility (UI orchestration, auth, storage, utilities, domain logic).
- No circular dependencies observed in the analyzed files.

```mermaid
graph LR
MAIN["main.js"] --> AUTH["auth.js"]
MAIN --> UTILS["utils.js"]
DASH["dashboard.js"] --> STORAGE["storage.js"]
DASH --> AUTH
DASH --> UTILS
CRIT["criteria.js"] --> STORAGE
CRIT --> MAIN
CRIT --> UTILS
SAW["saw.js"] --> STORAGE
```

**Diagram sources**
- [js/main.js:1-198](file://js/main.js#L1-L198)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/criteria.js:1-113](file://js/criteria.js#L1-L113)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)

**Section sources**
- [js/main.js:1-198](file://js/main.js#L1-L198)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/criteria.js:1-113](file://js/criteria.js#L1-L113)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)

## Performance Considerations
- DOM rendering: Minimal DOM writes; batched updates via innerHTML and utility element creation ([el:86-91](file://js/utils.js#L86-L91)).
- Animations: CSS-driven transitions and transforms; lightweight JS-driven counters ([setCount:80-95](file://js/dashboard.js#L80-L95)) using requestAnimationFrame.
- Storage: LocalStorage reads/writes are synchronous; initial dataset generation occurs once per key ([initData:51-84](file://js/storage.js#L51-L84)).
- Debouncing: [debounce:58-68](file://js/utils.js#L58-L68) reduces event handler overhead for filters/search.
- Memory: Avoids closures capturing large scopes; modules expose small public APIs.

[No sources needed since this section provides general guidance]

## Browser Compatibility
- ES6 modules: Supported in modern browsers; ensure the server serves files with appropriate MIME types.
- CSS custom properties: Widely supported; fallbacks are implicit via CSS variables usage.
- LocalStorage: Standard API; errors are not explicitly caught in the code.
- Internationalization: [formatDate:48-55](file://js/utils.js#L48-L55) uses Intl.DateTimeFormat.
- Media queries: Responsive breakpoints defined in [layout.css:264-299](file://css/layout.css#L264-L299).

**Section sources**
- [js/utils.js:48-55](file://js/utils.js#L48-L55)
- [css/layout.css:264-299](file://css/layout.css#L264-L299)

## Design System and Theming
- Tokens: Centralized in [global.css:4-53](file://css/global.css#L4-L53) using CSS custom properties for colors, typography, spacing, radius, and elevation.
- Typography: Semantic classes (e.g., .t-hero-display, .t-body-strong) mapped to font families and sizes.
- Utilities: Flexbox and spacing utilities (.flex, .flex-col, .gap-md, .mb-lg) promote consistent layouts.
- Theming: Variables switch between light/dark surfaces and on-colors; dark tiles use on-dark variants.

**Section sources**
- [css/global.css:1-182](file://css/global.css#L1-L182)

## Responsive Design Patterns
- Breakpoint: 833px triggers mobile sidebar overlay and adjusted paddings ([layout.css:264-299](file://css/layout.css#L264-L299)).
- Grids: Stats and dashboard grids adapt via CSS Grid with minmax and auto-fit.
- Sticky headers: Global nav and page header use sticky positioning with backdrop blur.
- Print media: Excludes UI chrome and adjusts layout for print ([layout.css:302-325](file://css/layout.css#L302-L325)).

**Section sources**
- [css/layout.css:264-299](file://css/layout.css#L264-L299)
- [css/dashboard.css:3-46](file://css/dashboard.css#L3-L46)

## Animation System
- Toast notifications: Slide-up entrance and fade-out exit via keyframes ([animation.css:67-81](file://css/animation.css#L67-L81)).
- Loading overlay: Fade-in/fade-out with spinner rotation ([animation.css:37-65](file://css/animation.css#L37-L65)).
- Page transitions: Fade-in applied to body elements ([animation.css:88-95](file://css/animation.css#L88-L95)).
- Interactive feedback: Hover/active states and transitions in layout and buttons.

**Section sources**
- [css/animation.css:1-117](file://css/animation.css#L1-L117)
- [js/main.js:16-49](file://js/main.js#L16-L49)

## Vanilla JavaScript Rationale
- Zero dependencies: Reliance on native APIs (LocalStorage, Intl, fetch if extended) ensures minimal bundle size and fewer maintenance vectors.
- Predictable performance: ES modules enable tree-shaking and static analysis; LocalStorage avoids network latency for UI state.
- Developer control: Full control over rendering, routing guards, and persistence logic without framework abstractions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Login failures: Verify credentials and session persistence; check [login.html:83-103](file://login.html#L83-L103) and [auth.js:7-26](file://js/auth.js#L7-L26).
- Missing data: Confirm initialization of dummy datasets via [storage.js:51-84](file://js/storage.js#L51-L84).
- Navigation/sidebar issues: Inspect [main.js:157-188](file://js/main.js#L157-L188) and [layout.css:264-299](file://css/layout.css#L264-L299).
- Toasts not appearing: Ensure container exists and [setupToasts:16-22](file://js/main.js#L16-L22) ran.
- SAW calculation errors: Validate presence of influencers, criteria, weights, and values in [saw.js:12-14](file://js/saw.js#L12-L14).

**Section sources**
- [login.html:83-103](file://login.html#L83-L103)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/storage.js:51-84](file://js/storage.js#L51-L84)
- [js/main.js:16-49](file://js/main.js#L16-L49)
- [css/layout.css:264-299](file://css/layout.css#L264-L299)
- [js/saw.js:12-14](file://js/saw.js#L12-L14)

## Conclusion
The system achieves a clean, dependency-free architecture using HTML5, CSS3, and ES6 JavaScript. The modular design, Apple-inspired design tokens, and browser-native APIs deliver a maintainable, performant, and accessible solution tailored for SPK calculations and dashboards.