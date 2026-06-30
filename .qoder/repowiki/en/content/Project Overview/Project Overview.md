# Project Overview

<cite>
**Referenced Files in This Document**
- [index.html](file://index.html)
- [login.html](file://login.html)
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [saw.js](file://js/saw.js)
- [ranking.js](file://js/ranking.js)
- [dashboard.js](file://js/dashboard.js)
- [utils.js](file://js/utils.js)
- [admin/dashboard.html](file://admin/dashboard.html)
- [admin/calculation.html](file://admin/calculation.html)
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [Project Overview.md](file://Brief/Project Overview.md)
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

## Introduction
The Influencer Recommendation System (SPK) is a Decision Support System designed to help Micro, Small, and Medium Enterprises (UMKM) select optimal marketing influencers using the Simple Additive Weighting (SAW) method. SAW is a Multi-Criteria Decision Making (MCDM) technique that computes a composite preference score for each alternative (in this case, influencers) by normalizing criterion values, multiplying by weights, and summing across criteria. The system provides transparent, step-by-step computation views for administrators and concise, actionable recommendations for UMKM users.

Key goals:
- Enable UMKM to tailor influencer selection via adjustable weights per campaign.
- Provide administrators with full control over influencers, criteria, weights, and raw SAW computations.
- Deliver a clean, modular, vanilla JavaScript ES6 application without external frameworks.

## Project Structure
The application follows a clear separation of concerns:
- Pages: Landing, Login, Admin, and UMKM dashboards and feature pages.
- Modules: Authentication, storage, UI orchestration, SAW computation, ranking, and utilities.
- Styles: Shared global styles and page-specific layouts.

```mermaid
graph TB
subgraph "Pages"
L["index.html"]
LG["login.html"]
AD["admin/dashboard.html"]
AC["admin/calculation.html"]
UD["umkm/dashboard.html"]
UR["umkm/recommendation.html"]
end
subgraph "Modules"
MA["js/main.js"]
AU["js/auth.js"]
ST["js/storage.js"]
SA["js/saw.js"]
RK["js/ranking.js"]
DU["js/dashboard.js"]
UT["js/utils.js"]
end
L --> LG
LG --> MA
LG --> AU
AD --> MA
AD --> DU
AC --> MA
AC --> RK
AC --> SA
UD --> MA
UD --> DU
UR --> MA
UR --> RK
RK --> SA
SA --> ST
DU --> ST
MA --> UT
AU --> ST
```

**Diagram sources**
- [index.html:1-167](file://index.html#L1-L167)
- [login.html:1-107](file://login.html#L1-L107)
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [admin/calculation.html:1-92](file://admin/calculation.html#L1-L92)
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [umkm/recommendation.html:1-95](file://umkm/recommendation.html#L1-L95)
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [saw.js:1-125](file://js/saw.js#L1-L125)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [utils.js:1-92](file://js/utils.js#L1-L92)

**Section sources**
- [Project Overview.md:15-67](file://Brief/Project Overview.md#L15-L67)
- [index.html:1-167](file://index.html#L1-L167)
- [login.html:1-107](file://login.html#L1-L107)

## Core Components
- Role-based access control: Admin and UMKM roles with distinct dashboards and permissions.
- Data lifecycle: Initialization of dummy data, CRUD for influencers and criteria, and dynamic value updates.
- SAW engine: Complete step-by-step computation pipeline with normalization, weighting, preference aggregation, and ranking.
- UI orchestration: Centralized layout rendering, sidebar generation, and toast/loading overlays.
- Transparency: Admin view shows each SAW step; UMKM view shows top recommendation and full ranking.

Practical outcomes:
- Administrators can manage influencers, define criteria, configure weights, input alternative values, run SAW, and inspect the full computation chain.
- UMKM users can adjust their own priorities, generate recommendations instantly, and review detailed calculations.

**Section sources**
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [saw.js:1-125](file://js/saw.js#L1-L125)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [main.js:1-198](file://js/main.js#L1-L198)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)

## Architecture Overview
The system architecture centers around a modular ES6 design:
- Entry pages route to role-specific modules.
- Authentication ensures authorized access.
- Storage encapsulates LocalStorage operations and initializes baseline datasets.
- Computation modules implement SAW and ranking logic.
- UI modules render dashboards, tables, and step-by-step views.

```mermaid
graph TB
subgraph "Presentation Layer"
LG["login.html"]
AD["admin/dashboard.html"]
AC["admin/calculation.html"]
UD["umkm/dashboard.html"]
UR["umkm/recommendation.html"]
end
subgraph "Application Layer"
MA["main.js"]
AU["auth.js"]
DU["dashboard.js"]
RK["ranking.js"]
end
subgraph "Domain Layer"
SA["saw.js"]
ST["storage.js"]
end
LG --> AU
LG --> MA
AD --> MA
AD --> DU
AC --> MA
AC --> RK
AC --> SA
UD --> MA
UD --> DU
UR --> MA
UR --> RK
RK --> SA
SA --> ST
DU --> ST
MA --> ST
AU --> ST
```

**Diagram sources**
- [login.html:1-107](file://login.html#L1-L107)
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [admin/calculation.html:1-92](file://admin/calculation.html#L1-L92)
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [umkm/recommendation.html:1-95](file://umkm/recommendation.html#L1-L95)
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)
- [storage.js:1-134](file://js/storage.js#L1-L134)

## Detailed Component Analysis

### SAW Algorithm Implementation
The SAW module performs the full MCDM pipeline:
- Loads influencers, criteria, weights (per role), and alternative values.
- Builds decision matrix from stored values.
- Normalizes per criterion (Benefit-type).
- Applies weights to normalized scores.
- Aggregates preference scores and ranks influencers.
- Persists computation history for transparency.

```mermaid
flowchart TD
Start(["Start SAW"]) --> Load["Load influencers, criteria, weights, values"]
Load --> DM["Build Decision Matrix"]
DM --> Norm["Normalize per Criterion (Benefit)"]
Norm --> Weight["Multiply by Weights"]
Weight --> Pref["Aggregate Preference Scores"]
Pref --> Rank["Sort Descending and Assign Status"]
Rank --> Save["Save to History"]
Save --> End(["Return Steps"])
```

**Diagram sources**
- [saw.js:1-125](file://js/saw.js#L1-L125)

**Section sources**
- [saw.js:1-125](file://js/saw.js#L1-L125)

### Role-Based Access Control
Authentication supports two roles:
- Admin: full CRUD and SAW execution.
- UMKM: read-only data exploration and personalized recommendations.

```mermaid
sequenceDiagram
participant U as "User"
participant LG as "login.html"
participant AU as "auth.js"
participant MA as "main.js"
U->>LG : Submit credentials
LG->>AU : login(email, password, remember)
AU-->>LG : {success, role} or {success : false,message}
LG->>MA : Redirect to role dashboard
MA->>MA : Render layout and sidebar
```

**Diagram sources**
- [login.html:1-107](file://login.html#L1-L107)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [main.js:1-198](file://js/main.js#L1-L198)

**Section sources**
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [login.html:1-107](file://login.html#L1-L107)
- [main.js:1-198](file://js/main.js#L1-L198)

### Ranking and Recommendation Views
- Admin “Perhitungan SAW” displays each step and final ranking.
- UMKM “Rekomendasi” shows top pick and full ranking, with a link to detailed computation.

```mermaid
sequenceDiagram
participant AD as "Admin Dashboard"
participant AC as "Admin Calculation"
participant RK as "RankingModule"
participant SA as "SAW"
participant ST as "Storage"
AD->>AC : Open calculation page
AC->>RK : init(false, 'admin')
RK->>ST : Load history
alt Found history
RK-->>AC : Render ranking
else No history
RK-->>AC : Show empty state
end
AC->>RK : runCalculation()
RK->>SA : calculate('admin')
SA->>ST : Read influencers/criteria/values/weights
SA-->>RK : Steps (DM, R, Y, Vi, ranking)
RK-->>AC : Render matrices and ranking
```

**Diagram sources**
- [admin/calculation.html:1-92](file://admin/calculation.html#L1-L92)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)
- [storage.js:1-134](file://js/storage.js#L1-L134)

**Section sources**
- [admin/calculation.html:1-92](file://admin/calculation.html#L1-L92)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)

### Dashboard Modules
- Admin dashboard aggregates stats, top influencer, and recent activity.
- UMKM dashboard highlights latest recommendation and history list.

```mermaid
graph LR
subgraph "Admin Dashboard"
AD["admin/dashboard.html"]
DU_A["dashboard.js (role=admin)"]
end
subgraph "UMKM Dashboard"
UD["umkm/dashboard.html"]
DU_U["dashboard.js (role=umkm)"]
end
ST["storage.js"]
AD --> DU_A
UD --> DU_U
DU_A --> ST
DU_U --> ST
```

**Diagram sources**
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [storage.js:1-134](file://js/storage.js#L1-L134)

**Section sources**
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)

### Practical Examples

#### Example: Administrator runs SAW and reviews steps
- Navigate to Admin Dashboard → Perhitungan SAW.
- Click “Jalankan Perhitungan.”
- Observe Decision Matrix, Normalization, Weighted Matrix, Preference Values, and Ranking.
- Save insights and share transparent results.

**Section sources**
- [admin/calculation.html:1-92](file://admin/calculation.html#L1-L92)
- [ranking.js:71-121](file://js/ranking.js#L71-L121)

#### Example: UMKM creates a personalized recommendation
- Navigate to UMKM Dashboard → Atur Prioritas (weights).
- Adjust weights so total equals 100%.
- Click “Buat Rekomendasi Baru.”
- Review top influencer and full ranking in “Hasil Rekomendasi.”
- Inspect detailed computation steps in “Detail Perhitungan.”

**Section sources**
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [umkm/recommendation.html:1-95](file://umkm/recommendation.html#L1-L95)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)

## Dependency Analysis
The modules exhibit low coupling and high cohesion:
- SAW depends on Storage for data retrieval and persistence.
- RankingModule orchestrates SAW and UI rendering.
- Auth and Main handle cross-cutting concerns (security and layout).
- Utils provides shared helpers.

```mermaid
graph TB
AU["auth.js"] --> ST["storage.js"]
MA["main.js"] --> UT["utils.js"]
DU["dashboard.js"] --> ST
RK["ranking.js"] --> SA["saw.js"]
RK --> ST
SA --> ST
```

**Diagram sources**
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [main.js:1-198](file://js/main.js#L1-L198)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)

**Section sources**
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [main.js:1-198](file://js/main.js#L1-L198)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)

## Performance Considerations
- Data size: With ~20 influencers and fixed criteria count, computations are lightweight and synchronous.
- Rendering: Tables and counters use efficient DOM updates; consider virtualization only if dataset grows substantially.
- Storage: LocalStorage reads/writes occur during initialization and after actions; batch UI updates to minimize reflows.
- Network simulation: Current implementation uses timeouts for UX; production would integrate asynchronous fetch/update flows.

## Troubleshooting Guide
Common issues and resolutions:
- Login fails: Verify credentials match predefined admin/UMKM accounts. Check console for errors and toast messages.
- Empty recommendation: Ensure weights total 100% for UMKM; confirm values exist for all influencers and criteria.
- No history shown: Run SAW from Admin “Perhitungan SAW” to populate history; UMKM view requires at least one saved run.
- Sidebar not rendering: Confirm module initialization order and that DOMContentLoaded fires before layout rendering.

Operational checks:
- Authentication: Use requireAuth to enforce role access.
- Storage: Confirm initialization of dummy data and keys.
- SAW: Validate presence of influencers, criteria, weights, and values.

**Section sources**
- [auth.js:45-57](file://js/auth.js#L45-L57)
- [storage.js:51-84](file://js/storage.js#L51-L84)
- [ranking.js:28-33](file://js/ranking.js#L28-L33)

## Conclusion
The Influencer Recommendation System delivers a transparent, modular, and role-aware solution for selecting marketing influencers using SAW. Administrators gain full control over data and computation visibility, while UMKM users benefit from personalized, real-time recommendations backed by step-by-step transparency. Built with vanilla ES6, the system emphasizes maintainability, clarity, and accessibility for both beginners learning MCDM and experienced developers seeking a clean implementation reference.