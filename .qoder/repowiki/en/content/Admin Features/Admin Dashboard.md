# Admin Dashboard

<cite>
**Referenced Files in This Document**
- [admin/dashboard.html](file://admin/dashboard.html)
- [js/dashboard.js](file://js/dashboard.js)
- [css/dashboard.css](file://css/dashboard.css)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [js/main.js](file://js/main.js)
- [js/auth.js](file://js/auth.js)
- [css/layout.css](file://css/layout.css)
- [admin/calculation.html](file://admin/calculation.html)
- [admin/ranking.html](file://admin/ranking.html)
- [admin/influencer.html](file://admin/influencer.html)
- [admin/criteria.html](file://admin/criteria.html)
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
This document describes the Admin Dashboard module of the Influencer SPK system. It covers the analytics interface, quick action widgets, system summaries, user statistics, influencer metrics, recommendation trends, real-time-like data rendering, and system health monitoring. It also explains the dashboard layout, widget organization, responsive design patterns, navigation, metric interpretation, customization options, data refresh mechanisms, performance optimization for large datasets, maintenance guidance, and integration with other admin modules.

## Project Structure
The Admin Dashboard is implemented as a single-page application built with modular JavaScript and CSS. The dashboard page loads shared layout and authentication modules, initializes the dashboard module, and renders statistics, quick actions, activity feed, and top influencer highlight.

```mermaid
graph TB
subgraph "Admin Pages"
D["admin/dashboard.html"]
C["admin/calculation.html"]
R["admin/ranking.html"]
I["admin/influencer.html"]
K["admin/criteria.html"]
end
subgraph "JS Modules"
M["js/main.js"]
A["js/auth.js"]
DB["js/dashboard.js"]
ST["js/storage.js"]
UT["js/utils.js"]
RK["js/ranking.js"]
SA["js/saw.js"]
end
subgraph "CSS"
L["css/layout.css"]
DC["css/dashboard.css"]
end
D --> M
D --> A
D --> DB
DB --> ST
DB --> UT
C --> M
C --> A
C --> RK
R --> M
R --> A
R --> RK
I --> M
I --> A
K --> M
K --> A
D --- L
D --- DC
```

**Diagram sources**
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/main.js:1-198](file://js/main.js#L1-L198)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)
- [js/ranking.js:1-159](file://js/ranking.js#L1-L159)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [css/layout.css:1-326](file://css/layout.css#L1-L326)
- [css/dashboard.css:1-118](file://css/dashboard.css#L1-L118)

**Section sources**
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [css/dashboard.css:1-118](file://css/dashboard.css#L1-L118)
- [css/layout.css:1-326](file://css/layout.css#L1-L326)

## Core Components
- Dashboard page and module: Renders stats, quick actions, activity feed, and top influencer highlight.
- Storage module: Provides in-memory persistence via localStorage with initialization of dummy data.
- Utility helpers: Icons, number formatting, DOM helpers, debouncing.
- Ranking module: Drives SAW calculations, renders intermediate matrices, and final ranking.
- SAW algorithm: Computes normalization, weighted matrix, preference values, and ranking.
- Layout orchestration: Shared navigation, sidebar, and responsive behavior.
- Authentication: Role-based access enforcement and session management.

Key responsibilities:
- DashboardModule: Initializes admin/UMKM views, aggregates counts, selects top influencer, renders activity feed.
- RankingModule: Renders ranking table and calculation steps; integrates with SAW.
- SAW: Performs multi-criteria evaluation and saves results to history.
- Storage: Centralized CRUD and activity logging.
- Utils: Consistent UI icons and formatting.

**Section sources**
- [js/dashboard.js:6-152](file://js/dashboard.js#L6-L152)
- [js/ranking.js:7-159](file://js/ranking.js#L7-L159)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)
- [js/storage.js:44-134](file://js/storage.js#L44-L134)
- [js/utils.js:3-92](file://js/utils.js#L3-L92)
- [js/main.js:5-198](file://js/main.js#L5-L198)
- [js/auth.js:6-58](file://js/auth.js#L6-L58)

## Architecture Overview
The Admin Dashboard follows a modular architecture:
- HTML pages define structure and include shared layout and authentication.
- JS modules encapsulate business logic and UI rendering.
- CSS defines responsive layouts and dashboard-specific styles.
- Local storage persists data and maintains activity logs/history.

```mermaid
sequenceDiagram
participant U as "User"
participant D as "DashboardModule"
participant S as "Storage"
participant A as "Auth"
participant L as "Layout"
U->>D : Open admin/dashboard.html
D->>A : requireAuth("admin")
A-->>D : Authorized user
D->>L : Initialize layout (nav/sidebar)
D->>S : Load influencers/criteria/history
D->>D : setCount() for stats
D->>D : Select top influencer from latest history
D->>D : renderActivity()
D-->>U : Rendered dashboard
```

**Diagram sources**
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [js/dashboard.js:9-49](file://js/dashboard.js#L9-L49)
- [js/storage.js:86-130](file://js/storage.js#L86-L130)
- [js/auth.js:45-56](file://js/auth.js#L45-L56)
- [js/main.js:52-198](file://js/main.js#L52-L198)

## Detailed Component Analysis

### Dashboard Page and Widgets
The dashboard page organizes content into:
- Stats grid: Total influencers, criteria, and calculations.
- Quick actions: Six action cards linking to admin modules.
- Dashboard grid: Two-column layout for activity feed and top influencer highlight.
- Responsive grid: Adapts to single column on smaller screens.

```mermaid
flowchart TD
Start(["Load dashboard.html"]) --> Init["Import main.js, auth.js, dashboard.js"]
Init --> RequireAuth["Auth.requireAuth('admin')"]
RequireAuth --> ModuleInit["DashboardModule.init()"]
ModuleInit --> AdminView{"Role == admin?"}
AdminView --> |Yes| AdminStats["Load influencers/criteria/history<br/>setCount() stats"]
AdminView --> |No| UmkmView["UMKM view (not covered here)"]
AdminStats --> TopInfluencer["Select top from latest history<br/>Render avatar/name/followers"]
AdminStats --> ActivityFeed["Render recent activity (last 5)"]
ActivityFeed --> End(["Dashboard rendered"])
TopInfluencer --> End
```

**Diagram sources**
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [js/dashboard.js:9-49](file://js/dashboard.js#L9-L49)
- [js/storage.js:86-130](file://js/storage.js#L86-L130)

**Section sources**
- [admin/dashboard.html:74-170](file://admin/dashboard.html#L74-L170)
- [css/dashboard.css:3-118](file://css/dashboard.css#L3-L118)
- [js/dashboard.js:9-49](file://js/dashboard.js#L9-L49)

### Statistics Rendering and Animation
- Counts are fetched from storage and animated from 0 to final value using requestAnimationFrame.
- Number formatting uses localized abbreviations (K/M) for readability.

```mermaid
flowchart TD
A["setCount(id, value)"] --> B["Get element by id"]
B --> |Found| C["requestAnimationFrame loop"]
C --> D["Compute progress fraction"]
D --> E["Set text to floor(progress * value)"]
E --> F{"progress < 1?"}
F --> |Yes| C
F --> |No| G["Set text to final value"]
B --> |Not Found| H["Exit silently"]
```

**Diagram sources**
- [js/dashboard.js:80-95](file://js/dashboard.js#L80-L95)
- [js/utils.js:32-46](file://js/utils.js#L32-L46)

**Section sources**
- [js/dashboard.js:80-95](file://js/dashboard.js#L80-L95)
- [js/utils.js:32-46](file://js/utils.js#L32-L46)

### Activity Feed
- Loads up to five recent activities from storage.
- Renders icon, text, and localized time.
- Uses a shared icon library for consistent visuals.

```mermaid
sequenceDiagram
participant DB as "DashboardModule"
participant ST as "Storage"
DB->>ST : getAll('activity')
ST-->>DB : Array of activities
DB->>DB : Slice to top 5
loop For each activity
DB->>DB : Format time and select icon
DB->>DB : Append activity item to list
end
```

**Diagram sources**
- [js/dashboard.js:97-123](file://js/dashboard.js#L97-L123)
- [js/storage.js:124-130](file://js/storage.js#L124-L130)
- [js/utils.js:4-29](file://js/utils.js#L4-L29)

**Section sources**
- [js/dashboard.js:97-123](file://js/dashboard.js#L97-L123)
- [js/storage.js:124-130](file://js/storage.js#L124-L130)

### Top Influencer Highlight
- Selects the top result from the latest history.
- Resolves avatar and follower count from influencers.
- Provides a link to the ranking page.

```mermaid
sequenceDiagram
participant DB as "DashboardModule"
participant ST as "Storage"
DB->>ST : getAll('history')
ST-->>DB : History array
DB->>DB : Get topResult from latest history
DB->>ST : getAll('influencers')
ST-->>DB : Influencers array
DB->>DB : Find influencer by id
DB->>DB : Update DOM with name/avatar/followers
```

**Diagram sources**
- [js/dashboard.js:30-48](file://js/dashboard.js#L30-L48)
- [js/storage.js:86-101](file://js/storage.js#L86-L101)

**Section sources**
- [js/dashboard.js:30-48](file://js/dashboard.js#L30-L48)
- [js/storage.js:86-101](file://js/storage.js#L86-L101)

### Quick Action Grid
- A responsive grid of six cards, each linking to an admin module.
- Uses CSS custom properties for spacing and rounded corners.
- Hover and active states provide interactive feedback.

**Section sources**
- [admin/dashboard.html:94-145](file://admin/dashboard.html#L94-L145)
- [css/dashboard.css:12-55](file://css/dashboard.css#L12-L55)

### Calculation and Ranking Integration
- Calculation page triggers SAW computation and renders step-by-step matrices.
- Ranking page displays the final ranking table and supports printing.

```mermaid
sequenceDiagram
participant Calc as "calculation.html"
participant RM as "RankingModule"
participant SA as "SAW"
participant ST as "Storage"
Calc->>RM : runCalculation()
RM->>RM : showLoading()
RM->>SA : calculate('admin')
SA->>ST : getAll('influencers/criteria/values/weights')
SA-->>RM : steps (decision/normalization/weighted/ranking)
RM->>ST : Save to history
RM->>RM : renderStepMatrix() for each step
RM->>RM : renderTable()
RM->>RM : hideLoading()
```

**Diagram sources**
- [admin/calculation.html:83-89](file://admin/calculation.html#L83-L89)
- [js/ranking.js:71-89](file://js/ranking.js#L71-L89)
- [js/saw.js:5-125](file://js/saw.js#L5-L125)
- [js/storage.js:86-130](file://js/storage.js#L86-L130)

**Section sources**
- [admin/calculation.html:39-76](file://admin/calculation.html#L39-L76)
- [js/ranking.js:71-89](file://js/ranking.js#L71-L89)
- [js/saw.js:5-125](file://js/saw.js#L5-L125)

### Ranking Module Details
- Renders final ranking table with avatar, name, platform, followers, score, and status badges.
- Supports loading previous steps for detailed review.
- Provides print functionality.

**Section sources**
- [js/ranking.js:35-69](file://js/ranking.js#L35-L69)
- [admin/ranking.html:33-48](file://admin/ranking.html#L33-L48)

### SAW Algorithm
- Builds decision matrix from stored values.
- Normalizes using max/min per criterion.
- Applies weights and computes Vi scores.
- Ranks and assigns status categories.

**Section sources**
- [js/saw.js:25-123](file://js/saw.js#L25-L123)

### Layout and Navigation
- Shared layout includes global nav, sidebar, and responsive behavior.
- Sidebar collapses on desktop and slides on mobile.
- Active page highlighting and logout integration.

**Section sources**
- [css/layout.css:88-326](file://css/layout.css#L88-L326)
- [js/main.js:52-198](file://js/main.js#L52-L198)

## Dependency Analysis
The dashboard module depends on:
- Storage for data access and activity logging.
- Auth for role checks and redirection.
- Utils for icons and formatting.
- Ranking/Saw for calculation and rendering.

```mermaid
graph LR
DB["DashboardModule"] --> ST["Storage"]
DB --> UT["Utils"]
DB --> A["Auth"]
DB --> M["Main (layout)"]
RK["RankingModule"] --> ST
RK --> UT
RK --> SA["SAW"]
SA --> ST
C["calculation.html"] --> RK
R["ranking.html"] --> RK
```

**Diagram sources**
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)
- [js/ranking.js:1-159](file://js/ranking.js#L1-L159)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [admin/calculation.html:83-89](file://admin/calculation.html#L83-L89)
- [admin/ranking.html:55-61](file://admin/ranking.html#L55-L61)

**Section sources**
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/ranking.js:1-159](file://js/ranking.js#L1-L159)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)

## Performance Considerations
- Counter animation: requestAnimationFrame ensures smooth updates without blocking the UI thread.
- Activity feed: Limits to top N entries to reduce DOM size.
- Ranking table: Renders only visible rows; consider virtualization for very large datasets.
- Storage reads: Batched reads for influencers, criteria, and history minimize repeated parsing.
- Icons: Inline SVGs avoid extra network requests and improve perceived performance.
- Responsive grids: CSS Grid with minmax and auto-fit reduces layout thrashing.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- No data shown: Verify localStorage initialization and that dummy data was populated.
  - Check initialization and keys in storage module.
- Empty activity feed: Ensure activity log exists and is populated during login.
- Missing top influencer: Confirm history exists and contains a topResult.
- Navigation links broken: Ensure relative paths match project structure.
- Sorting/filtering not working: Confirm event handlers are attached in related pages.

**Section sources**
- [js/storage.js:51-84](file://js/storage.js#L51-L84)
- [js/storage.js:124-130](file://js/storage.js#L124-L130)
- [js/dashboard.js:30-48](file://js/dashboard.js#L30-L48)
- [admin/dashboard.html:97-143](file://admin/dashboard.html#L97-L143)

## Conclusion
The Admin Dashboard provides a clean, responsive analytics interface with actionable quick actions, live-like counters, activity monitoring, and top influencer highlights. It integrates tightly with the SAW calculation pipeline and shares a cohesive layout and utility layer. The modular design enables straightforward customization, maintenance, and extension for future enhancements.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples
- Dashboard navigation:
  - From the dashboard, click “Run SAW Calculation” to compute rankings and view step-by-step matrices.
  - Use “View Ranking” to inspect the final order and scores.
- Metric interpretation:
  - Stats grid shows totals for influencers, criteria, and calculations.
  - Activity feed reflects recent system events.
  - Top influencer highlight displays the latest winner with avatar and follower count.
- System overview presentation:
  - The two-column dashboard layout groups activity and top performer for quick scanning.

[No sources needed since this section provides general guidance]

### Customization Options
- Stats grid: Adjust grid-template-columns and card paddings in dashboard.css.
- Quick actions: Modify the grid template and add/remove cards in dashboard.html.
- Activity feed: Change item styling and limit in dashboard.js.
- Icons: Replace inline SVGs in dashboard.html or update the Icons map in utils.js.
- Colors and spacing: Tune CSS custom properties in global.css and layout.css.

[No sources needed since this section provides general guidance]

### Data Refresh Mechanisms
- Manual refresh: Users trigger SAW calculation from the calculation page.
- Automatic refresh: Not implemented; consider adding periodic reloads or push updates if needed.
- History synchronization: RankingModule reads from storage history to populate tables.

**Section sources**
- [admin/calculation.html:25-27](file://admin/calculation.html#L25-L27)
- [js/ranking.js:11-26](file://js/ranking.js#L11-L26)

### Performance Optimization for Large Datasets
- Virtualize ranking table rows when the dataset grows large.
- Debounce search/filter operations using the provided debounce utility.
- Lazy-load images (avatars) and defer heavy computations to idle callbacks.
- Cache frequently accessed data (influencers, criteria) in memory.

**Section sources**
- [js/utils.js:58-68](file://js/utils.js#L58-L68)

### Maintenance and Integration
- Maintain dummy data in storage for development and testing.
- Keep icons consistent by updating the Icons map centrally.
- Ensure all admin pages import main.js and auth.js for consistent layout and permissions.
- Extend quick actions to link to new modules as features grow.

**Section sources**
- [js/storage.js:7-84](file://js/storage.js#L7-L84)
- [js/utils.js:4-29](file://js/utils.js#L4-L29)
- [js/main.js:120-148](file://js/main.js#L120-L148)
- [admin/dashboard.html:97-143](file://admin/dashboard.html#L97-L143)