# UMKM Dashboard

<cite>
**Referenced Files in This Document**
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [js/dashboard.js](file://js/dashboard.js)
- [css/dashboard.css](file://css/dashboard.css)
- [js/main.js](file://js/main.js)
- [js/auth.js](file://js/auth.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [umkm/influencers.html](file://umkm/influencers.html)
- [umkm/detail.html](file://umkm/detail.html)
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
This document provides comprehensive documentation for the UMKM dashboard module. It explains the dashboard interface design, recommendation highlights display, recent activity monitoring, and quick action shortcuts. It also covers analytics components, performance metrics visualization, system status indicators, role-specific rendering, data presentation patterns, and user interaction elements. Practical examples demonstrate navigation, recommendation summaries, and activity tracking, along with guidance on responsiveness, loading states, and real-time-like updates using local storage.

## Project Structure
The UMKM dashboard resides under the umkm directory and integrates with shared modules for authentication, storage, utilities, and ranking calculations. The dashboard page composes:
- A top recommendation hero card showcasing the latest best recommendation for UMKM
- Statistics cards for database size and calculation count
- Quick action cards for common tasks
- A recent activity/history list

```mermaid
graph TB
subgraph "UMKM Pages"
D["umkm/dashboard.html"]
R["umkm/recommendation.html"]
I["umkm/influencers.html"]
DT["umkm/detail.html"]
end
subgraph "Shared JS Modules"
M["js/main.js"]
A["js/auth.js"]
S["js/storage.js"]
U["js/utils.js"]
DB["js/dashboard.js"]
RK["js/ranking.js"]
SA["js/saw.js"]
end
D --> DB
D --> A
D --> S
D --> U
D --> M
R --> RK
R --> S
R --> U
DT --> RK
DT --> A
I --> S
I --> U
DB --> S
DB --> A
DB --> U
RK --> SA
RK --> S
RK --> U
SA --> S
```

**Diagram sources**
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [js/dashboard.js](file://js/dashboard.js)
- [js/main.js](file://js/main.js)
- [js/auth.js](file://js/auth.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [umkm/influencers.html](file://umkm/influencers.html)
- [umkm/detail.html](file://umkm/detail.html)

**Section sources**
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [js/dashboard.js](file://js/dashboard.js)
- [js/main.js](file://js/main.js)
- [js/auth.js](file://js/auth.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [umkm/influencers.html](file://umkm/influencers.html)
- [umkm/detail.html](file://umkm/detail.html)

## Core Components
- Role-aware initialization: The dashboard initializes differently depending on whether the current user role is admin or umkm.
- UMKM-specific highlights: Displays the latest recommendation result in a prominent hero card with avatar, platform, follower count, category, and score.
- Statistics: Shows counts for influencers and recommendation calculations for UMKM.
- Quick actions: Provides shortcut links to influencers database, weights/criteria setup, recommendations, and calculation details.
- Recent activity/history: Lists the five most recent calculation entries with top influencer and date.

Key responsibilities:
- Data retrieval from local storage
- Conditional rendering based on role
- Formatting numbers and dates
- Populating UI elements and linking to related pages

**Section sources**
- [js/dashboard.js](file://js/dashboard.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)
- [umkm/dashboard.html](file://umkm/dashboard.html)

## Architecture Overview
The UMKM dashboard follows a modular architecture:
- UI composition in HTML
- Behavior orchestrated by a dedicated module
- Shared utilities for icons, formatting, and DOM helpers
- Authentication guard ensures role-based access
- Data persistence via a centralized storage facade
- Calculation pipeline encapsulated in a separate module

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Page as "umkm/dashboard.html"
participant Main as "js/main.js"
participant Auth as "js/auth.js"
participant Dash as "js/dashboard.js"
participant Store as "js/storage.js"
participant Utils as "js/utils.js"
Browser->>Page : Load page
Page->>Main : Initialize layout
Page->>Auth : requireAuth("umkm")
Auth-->>Page : Redirect or continue
Page->>Dash : init()
Dash->>Auth : getCurrentUser()
Dash->>Store : getAll("influencers")
Dash->>Store : getAll("history").filter(role==="umkm")
Dash->>Utils : formatNumber(...)
Dash->>Page : Update stats, hero, history list
```

**Diagram sources**
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [js/main.js](file://js/main.js)
- [js/auth.js](file://js/auth.js)
- [js/dashboard.js](file://js/dashboard.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)

## Detailed Component Analysis

### Dashboard Module (UMKM)
Responsibilities:
- Detect current user role
- Initialize UMKM-specific UI
- Render statistics cards
- Populate top recommendation hero
- Render recent calculation history list

Highlights:
- Uses a counter animation for stat values
- Renders history items with icons and formatted timestamps
- Links to recommendation and detail pages

```mermaid
flowchart TD
Start(["initUmkm"]) --> FetchData["Fetch influencers and filtered history"]
FetchData --> Stats["Set counts for stats grid"]
Stats --> Hero["Populate top recommendation hero"]
Hero --> History["Render recent history list (top 5)"]
History --> End(["Ready"])
```

**Diagram sources**
- [js/dashboard.js](file://js/dashboard.js)

**Section sources**
- [js/dashboard.js](file://js/dashboard.js)
- [js/utils.js](file://js/utils.js)
- [js/storage.js](file://js/storage.js)

### Dashboard UI (HTML)
Structure:
- Global navigation and sidebar are rendered by the shared layout
- Page header with title and primary action button
- Top recommendation hero card with avatar, name, metadata, and action buttons
- Stats grid with two cards
- Quick actions grid with four shortcut cards
- History list card with recent calculation entries

Responsive design:
- Grid layouts adapt to screen size
- Hero card stacks vertically on small screens

**Section sources**
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [css/dashboard.css](file://css/dashboard.css)

### Recommendation Page (UMKM)
Purpose:
- Display the best recommendation result
- Show the full ranking table with sorting and pagination placeholders
- Provide quick access to detail view and recalculation

Hero highlight:
- Displays top influencer’s avatar, name, platform/followers/category, and score

Table:
- Headers include rank, influencer, platform, followers, category, score, and status badges
- Pagination controls present for future expansion

**Section sources**
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [js/ranking.js](file://js/ranking.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)

### Influencers Database (UMKM)
Purpose:
- Browse influencers with search, platform filter, and category filter
- Paginated table with sortable columns
- Placeholder action buttons for profile preview

Notes:
- Read-only mode overrides action buttons to guide users to future features
- Categories populated dynamically from stored data

**Section sources**
- [umkm/influencers.html](file://umkm/influencers.html)
- [js/influencer.js](file://js/influencer.js)

### Calculation Detail (UMKM)
Purpose:
- Transparent step-by-step visualization of the SAW process
- Sections for decision matrix, normalization, weighted matrix, and preference values

Navigation:
- Back to recommendations
- Loads a specific history entry by index from URL query parameter

**Section sources**
- [umkm/detail.html](file://umkm/detail.html)
- [js/ranking.js](file://js/ranking.js)

### Authentication and Navigation
- Authentication guard enforces role-based access and redirects unauthorized users
- Sidebar navigation adapts to UMKM roles with relevant links
- Logout triggers activity logging and navigates to login page

**Section sources**
- [js/auth.js](file://js/auth.js)
- [js/main.js](file://js/main.js)

### Data and Calculation Pipeline
- Local storage provides dummy datasets for influencers, criteria, weights, values, activity, and history
- SAW module computes decision matrix, normalization, weighted matrix, preference values, and ranking
- Results are saved to history with top result and step details

**Section sources**
- [js/storage.js](file://js/storage.js)
- [js/saw.js](file://js/saw.js)
- [js/ranking.js](file://js/ranking.js)

## Dependency Analysis
High-level dependencies:
- umkm/dashboard.html depends on js/dashboard.js for behavior and js/storage.js for data
- js/dashboard.js depends on js/auth.js for user role, js/storage.js for data, and js/utils.js for formatting and DOM helpers
- Recommendation and detail pages depend on js/ranking.js and js/saw.js for computation and presentation
- Shared layout and navigation are handled by js/main.js and js/auth.js

```mermaid
graph LR
D["umkm/dashboard.html"] --> DB["js/dashboard.js"]
DB --> A["js/auth.js"]
DB --> S["js/storage.js"]
DB --> U["js/utils.js"]
R["umkm/recommendation.html"] --> RK["js/ranking.js"]
DT["umkm/detail.html"] --> RK
RK --> SA["js/saw.js"]
RK --> S
M["js/main.js"] --> A
M --> U
```

**Diagram sources**
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [js/dashboard.js](file://js/dashboard.js)
- [js/auth.js](file://js/auth.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [umkm/detail.html](file://umkm/detail.html)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [js/main.js](file://js/main.js)

**Section sources**
- [js/dashboard.js](file://js/dashboard.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [js/storage.js](file://js/storage.js)
- [js/auth.js](file://js/auth.js)
- [js/main.js](file://js/main.js)
- [js/utils.js](file://js/utils.js)
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [umkm/detail.html](file://umkm/detail.html)

## Performance Considerations
- Counter animation: Stat values animate from 0 to final value using requestAnimationFrame for smoothness.
- Minimal DOM manipulation: History and table rendering append nodes efficiently.
- Local storage usage: Data is fetched once per initialization; consider caching where appropriate.
- Rendering thresholds: Activity and history lists limit items to small samples (top 5) to reduce DOM size.
- Utility functions: Number formatting avoids heavy computations and uses simple transformations.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- No recommendation data: Ensure a calculation has been performed; the hero card displays a prompt to create a new recommendation.
- Empty history list: The dashboard limits to the latest five entries; verify that history exists and belongs to the UMKM role.
- Incorrect counts: Verify that influencers and history arrays are populated in local storage.
- Navigation errors: Confirm the current user role matches UMKM; otherwise, authentication guard redirects to the correct dashboard.
- Detail view missing: Passing an invalid index or missing history entry results in an empty state; ensure a valid index is used.

**Section sources**
- [js/dashboard.js](file://js/dashboard.js)
- [js/auth.js](file://js/auth.js)
- [js/storage.js](file://js/storage.js)
- [umkm/dashboard.html](file://umkm/dashboard.html)

## Conclusion
The UMKM dashboard provides a focused, role-aware interface for campaign managers to quickly access their latest recommendation, track calculation history, and navigate to related views. Its modular design separates UI, behavior, data, and utilities, enabling maintainability and scalability. The responsive layout and concise data presentation support efficient decision-making workflows.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Examples
- Dashboard navigation:
  - From the dashboard, use quick action cards to navigate to influencers, weights, recommendations, and calculation details.
- Recommendation summaries:
  - The top recommendation hero displays the best influencer’s avatar, name, platform, follower count, category, and score.
- Activity tracking:
  - The recent activity/history list shows the five most recent calculations with top influencer and date.

**Section sources**
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [js/dashboard.js](file://js/dashboard.js)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [umkm/detail.html](file://umkm/detail.html)

### Interpreting Metrics and Trends
- Recommendation score: Higher scores indicate stronger alignment with campaign priorities; the ranking assigns Recommended, Good, or Average status based on percentile ranks.
- Follower count: Large follower bases often correlate with reach potential; use platform and category filters to refine relevance.
- Calculation history: Compare scores across runs to observe trend changes; revisit detail view to review normalization and weighting decisions.

**Section sources**
- [js/saw.js](file://js/saw.js)
- [js/ranking.js](file://js/ranking.js)
- [umkm/recommendation.html](file://umkm/recommendation.html)

### Responsive Design Notes
- Grid-based layouts adjust to available width.
- On smaller screens, the hero card stacks vertically for readability.
- Sidebar behavior toggles between collapsed and open modes depending on viewport width.

**Section sources**
- [css/dashboard.css](file://css/dashboard.css)
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [js/main.js](file://js/main.js)