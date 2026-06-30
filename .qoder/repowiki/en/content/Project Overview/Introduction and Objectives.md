# Introduction and Objectives

<cite>
**Referenced Files in This Document**
- [index.html](file://index.html)
- [login.html](file://login.html)
- [admin/dashboard.html](file://admin/dashboard.html)
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [js/saw.js](file://js/saw.js)
- [js/storage.js](file://js/storage.js)
- [js/auth.js](file://js/auth.js)
- [js/dashboard.js](file://js/dashboard.js)
- [js/criteria.js](file://js/criteria.js)
- [js/weight.js](file://js/weight.js)
- [js/influencer.js](file://js/influencer.js)
- [js/main.js](file://js/main.js)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [admin/ranking.html](file://admin/ranking.html)
- [Brief/Project Overview.md](file://Brief/Project Overview.md)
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
The Influencer Recommendation System (SPK) is a Decision Support System designed to help Micro, Small, and Medium Enterprises (UMKM) select optimal marketing influencers using the Simple Additive Weighting (SAW) method. The system provides transparent, step-by-step computation of rankings, enabling UMKM to make informed, data-driven decisions about influencer partnerships.

Key goals:
- Provide a scientific and transparent process for influencer selection
- Enable UMKM to adjust priorities (weights) aligned with campaign objectives
- Deliver actionable insights with full visibility into each stage of the SAW algorithm
- Offer role-based dashboards for administrators and UMKM users

Target audience:
- Administrators who manage influencer profiles, criteria, default weights, and values
- UMKM users who define their own weights, generate recommendations, and review detailed calculations

## Project Structure
The system is organized into two primary user roles with dedicated pages and shared modules:
- Admin role pages: dashboard, influencer management, criteria, weights, values, calculation, and ranking
- UMKM role pages: dashboard, database exploration, weights, recommendation, and detailed calculation
- Shared modules: authentication, storage, UI orchestration, SAW computation, and utilities

```mermaid
graph TB
subgraph "Public"
IDX["index.html"]
LGIN["login.html"]
end
subgraph "Admin"
AD_DASH["admin/dashboard.html"]
AD_INF["admin/influencer.html"]
AD_CRI["admin/criteria.html"]
AD_WGT["admin/weights.html"]
AD_VAL["admin/values.html"]
AD_CALC["admin/calculation.html"]
AD_RANK["admin/ranking.html"]
end
subgraph "UMKM"
UM_DASH["umkm/dashboard.html"]
UM_INF["umkm/influencers.html"]
UM_WGT["umkm/weights.html"]
UM_REC["umkm/recommendation.html"]
UM_DET["umkm/detail.html"]
end
subgraph "Shared JS"
AUTH["js/auth.js"]
STORE["js/storage.js"]
MAIN["js/main.js"]
SAW["js/saw.js"]
DASHADM["js/dashboard.js"]
CRIT["js/criteria.js"]
WGT["js/weight.js"]
INF["js/influencer.js"]
end
IDX --> LGIN
LGIN --> AD_DASH
LGIN --> UM_DASH
AD_DASH --> AD_INF
AD_DASH --> AD_CRI
AD_DASH --> AD_WGT
AD_DASH --> AD_VAL
AD_DASH --> AD_CALC
AD_DASH --> AD_RANK
UM_DASH --> UM_INF
UM_DASH --> UM_WGT
UM_DASH --> UM_REC
UM_DASH --> UM_DET
AD_DASH --> DASHADM
UM_DASH --> DASHADM
AD_INF --> INF
UM_INF --> INF
AD_CRI --> CRIT
AD_WGT --> WGT
UM_WGT --> WGT
AD_CALC --> SAW
UM_REC --> SAW
AD_RANK --> SAW
```

**Diagram sources**
- [index.html:1-167](file://index.html#L1-L167)
- [login.html:1-107](file://login.html#L1-L107)
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/main.js:1-198](file://js/main.js#L1-L198)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/criteria.js:1-113](file://js/criteria.js#L1-L113)
- [js/weight.js:1-133](file://js/weight.js#L1-L133)
- [js/influencer.js:1-280](file://js/influencer.js#L1-L280)
- [umkm/recommendation.html:1-95](file://umkm/recommendation.html#L1-L95)
- [admin/ranking.html:1-64](file://admin/ranking.html#L1-L64)

**Section sources**
- [Brief/Project Overview.md:15-94](file://Brief/Project Overview.md#L15-L94)
- [index.html:105-144](file://index.html#L105-L144)
- [login.html:70-104](file://login.html#L70-L104)
- [admin/dashboard.html:66-171](file://admin/dashboard.html#L66-L171)
- [umkm/dashboard.html:90-176](file://umkm/dashboard.html#L90-L176)

## Core Components
- Authentication and session management for admin and UMKM roles
- Data persistence using localStorage with initialization of dummy datasets
- Role-aware UI orchestration and navigation
- Influencer CRUD with search, filter, pagination, sorting
- Criteria management with benefit/cost typing
- Weight configuration with real-time total validation
- SAW computation pipeline with step-by-step transparency
- Dashboard statistics and recommendation highlights
- Ranking presentation with status classification

**Section sources**
- [js/auth.js:6-57](file://js/auth.js#L6-L57)
- [js/storage.js:44-134](file://js/storage.js#L44-L134)
- [js/main.js:52-188](file://js/main.js#L52-L188)
- [js/influencer.js:6-280](file://js/influencer.js#L6-L280)
- [js/criteria.js:6-113](file://js/criteria.js#L6-L113)
- [js/weight.js:7-133](file://js/weight.js#L7-L133)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)
- [js/dashboard.js:6-152](file://js/dashboard.js#L6-L152)
- [admin/ranking.html:33-48](file://admin/ranking.html#L33-L48)
- [umkm/recommendation.html:35-61](file://umkm/recommendation.html#L35-L61)

## Architecture Overview
The system follows a modular, role-based architecture:
- UI pages are rendered with shared layout and navigation
- Modules encapsulate domain logic (authentication, storage, SAW, UI orchestration)
- Data flows through localStorage with explicit initialization and logging
- SAW computation is exposed as a pure function returning structured steps

```mermaid
graph TB
UI["UI Pages<br/>login.html, admin/*.html, umkm/*.html"] --> ORCH["App Orchestrator<br/>js/main.js"]
ORCH --> NAV["Navigation & Sidebar<br/>js/main.js"]
ORCH --> AUTH["Auth<br/>js/auth.js"]
subgraph "Data Layer"
STORE["LocalStorage<br/>js/storage.js"]
end
subgraph "Domain Modules"
INF["Influencer CRUD<br/>js/influencer.js"]
CRIT["Criteria CRUD<br/>js/criteria.js"]
WGT["Weights Config<br/>js/weight.js"]
SAW["SAW Engine<br/>js/saw.js"]
DASH["Dashboards<br/>js/dashboard.js"]
end
UI --> STORE
UI --> INF
UI --> CRIT
UI --> WGT
UI --> SAW
UI --> DASH
INF --> STORE
CRIT --> STORE
WGT --> STORE
SAW --> STORE
DASH --> STORE
```

**Diagram sources**
- [js/main.js:52-188](file://js/main.js#L52-L188)
- [js/auth.js:6-57](file://js/auth.js#L6-L57)
- [js/storage.js:44-134](file://js/storage.js#L44-L134)
- [js/influencer.js:6-280](file://js/influencer.js#L6-L280)
- [js/criteria.js:6-113](file://js/criteria.js#L6-L113)
- [js/weight.js:7-133](file://js/weight.js#L7-L133)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)
- [js/dashboard.js:6-152](file://js/dashboard.js#L6-L152)

## Detailed Component Analysis

### Problem Statement and Objectives
- Challenge: UMKM struggle to choose suitable influencers due to lack of structured evaluation frameworks, opaque selection criteria, and absence of scientific ranking methodologies.
- Objective: Provide a Decision Support System that:
  - Implements SAW to compute preference scores
  - Allows UMKM to customize weights reflecting business priorities
  - Presents transparent, step-by-step computations
  - Delivers ranked recommendations with status classification

**Section sources**
- [Brief/Project Overview.md:1-14](file://Brief/Project Overview.md#L1-L14)
- [index.html:108-114](file://index.html#L108-L114)
- [index.html:129-142](file://index.html#L129-L142)

### SAW Methodology Overview
Simple Additive Weighting (SAW) is a Multi-Criteria Decision Making (MCDM) technique that:
- Builds a decision matrix from alternative ratings
- Normalizes values per criterion (Benefit-type)
- Computes weighted normalized scores
- Aggregates scores to derive preference values
- Ranks alternatives by descending preference

```mermaid
flowchart TD
Start(["Start SAW"]) --> Load["Load Data<br/>Influencers + Criteria + Weights + Values"]
Load --> DM["Build Decision Matrix (X_ij)"]
DM --> Norm["Normalize (R_ij)<br/>Benefit: X_ij / Max(X_j)"]
Norm --> Weight["Weighted Matrix (W_j × R_ij)"]
Weight --> Pref["Preference Value (V_i)<br/>Σ(W_j × R_ij)"]
Pref --> Rank["Rank Alternatives<br/>Descending by V_i"]
Rank --> Status["Assign Status<br/>Recommended/Good/Average"]
Status --> Save["Save to History"]
Save --> End(["End"])
```

**Diagram sources**
- [js/saw.js:25-123](file://js/saw.js#L25-L123)

**Section sources**
- [js/saw.js:4-125](file://js/saw.js#L4-L125)
- [index.html:134-141](file://index.html#L134-L141)

### Role-Based Workflows

#### Admin Workflow
Administrators manage system data and oversee computations:
- Manage influencers (CRUD, search, filter, sort, paginate)
- Define criteria and types
- Set default weights per role
- Enter alternative values per influencer
- Run SAW and view rankings
- Monitor activity logs and statistics

```mermaid
sequenceDiagram
participant Admin as "Admin"
participant UI as "Admin Pages"
participant Store as "LocalStorage"
participant SAW as "SAW Engine"
Admin->>UI : Open Dashboard
UI->>Store : Load stats, history, influencers
Admin->>UI : Manage Influencers/Criteria/Weights/Values
Admin->>UI : Trigger SAW Calculation
UI->>SAW : calculate(role="admin")
SAW->>Store : Read influencers, criteria, weights, values
SAW-->>UI : Steps + Ranking
UI->>Store : Save history
Admin->>UI : View Rankings
```

**Diagram sources**
- [admin/dashboard.html:66-171](file://admin/dashboard.html#L66-L171)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)
- [js/storage.js:44-134](file://js/storage.js#L44-L134)

**Section sources**
- [admin/dashboard.html:94-145](file://admin/dashboard.html#L94-L145)
- [js/influencer.js:6-280](file://js/influencer.js#L6-L280)
- [js/criteria.js:6-113](file://js/criteria.js#L6-L113)
- [js/weight.js:7-133](file://js/weight.js#L7-L133)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)

#### UMKM Workflow
UMKM users tailor weights to campaign needs and generate recommendations:
- Explore influencer database
- Adjust weights per criterion (must sum to 100%)
- Generate recommendation instantly
- Review top recommendation and full ranking
- Inspect detailed calculation steps

```mermaid
sequenceDiagram
participant UMKM as "UMKM User"
participant UI as "UMKM Pages"
participant Store as "LocalStorage"
participant SAW as "SAW Engine"
UMKM->>UI : Open Dashboard
UI->>Store : Load stats, history
UMKM->>UI : Adjust Weights (sum=100%)
UMKM->>UI : Generate Recommendation
UI->>SAW : calculate(role="umkm")
SAW->>Store : Read influencers, criteria, weights, values
SAW-->>UI : Steps + Ranking
UI->>Store : Save history
UMKM->>UI : View Recommendation + Details
```

**Diagram sources**
- [umkm/dashboard.html:90-176](file://umkm/dashboard.html#L90-L176)
- [umkm/recommendation.html:69-92](file://umkm/recommendation.html#L69-L92)
- [js/weight.js:7-133](file://js/weight.js#L7-L133)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)
- [js/storage.js:44-134](file://js/storage.js#L44-L134)

**Section sources**
- [umkm/dashboard.html:127-163](file://umkm/dashboard.html#L127-L163)
- [umkm/recommendation.html:24-61](file://umkm/recommendation.html#L24-L61)
- [js/weight.js:7-133](file://js/weight.js#L7-L133)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)

### Practical Example: Recommendation Workflow
Step-by-step demonstration of a UMKM recommendation:
1. Login as UMKM
2. Navigate to Atur Prioritas (weights)
3. Adjust sliders until total equals 100%
4. Click “Buat Rekomendasi”
5. System computes SAW and saves to history
6. View top recommendation and full ranking
7. Inspect detailed calculation steps

```mermaid
sequenceDiagram
participant User as "UMKM User"
participant Login as "login.html"
participant Dash as "umkm/dashboard.html"
participant Wgt as "umkm/weights.html"
participant Rec as "umkm/recommendation.html"
participant SAW as "js/saw.js"
User->>Login : Enter credentials
Login-->>Dash : Redirect to dashboard
User->>Wgt : Set weights (sum=100%)
User->>Rec : Generate recommendation
Rec->>SAW : calculate(role="umkm")
SAW-->>Rec : Ranking + Steps
Rec-->>User : Top result + full ranking
```

**Diagram sources**
- [login.html:70-104](file://login.html#L70-L104)
- [umkm/dashboard.html:90-176](file://umkm/dashboard.html#L90-L176)
- [umkm/recommendation.html:69-92](file://umkm/recommendation.html#L69-L92)
- [js/weight.js:7-133](file://js/weight.js#L7-L133)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)

**Section sources**
- [login.html:70-104](file://login.html#L70-L104)
- [umkm/dashboard.html:90-176](file://umkm/dashboard.html#L90-L176)
- [umkm/recommendation.html:69-92](file://umkm/recommendation.html#L69-L92)
- [js/weight.js:7-133](file://js/weight.js#L7-L133)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)

## Dependency Analysis
The system exhibits low coupling and high cohesion among modules:
- UI pages depend on shared modules for layout, navigation, and authentication
- Domain modules depend on storage for data access
- SAW depends on storage and returns computed steps
- Dashboard modules depend on storage and SAW results

```mermaid
graph LR
UI["UI Pages"] --> MAIN["js/main.js"]
UI --> AUTH["js/auth.js"]
UI --> DASH["js/dashboard.js"]
DASH --> STORE["js/storage.js"]
INF["js/influencer.js"] --> STORE
CRIT["js/criteria.js"] --> STORE
WGT["js/weight.js"] --> STORE
SAW["js/saw.js"] --> STORE
UI --> SAW
UI --> INF
UI --> CRIT
UI --> WGT
UI --> DASH
```

**Diagram sources**
- [js/main.js:52-188](file://js/main.js#L52-L188)
- [js/auth.js:6-57](file://js/auth.js#L6-L57)
- [js/dashboard.js:6-152](file://js/dashboard.js#L6-L152)
- [js/storage.js:44-134](file://js/storage.js#L44-L134)
- [js/influencer.js:6-280](file://js/influencer.js#L6-L280)
- [js/criteria.js:6-113](file://js/criteria.js#L6-L113)
- [js/weight.js:7-133](file://js/weight.js#L7-L133)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)

**Section sources**
- [js/main.js:52-188](file://js/main.js#L52-L188)
- [js/auth.js:6-57](file://js/auth.js#L6-L57)
- [js/dashboard.js:6-152](file://js/dashboard.js#L6-L152)
- [js/storage.js:44-134](file://js/storage.js#L44-L134)
- [js/influencer.js:6-280](file://js/influencer.js#L6-L280)
- [js/criteria.js:6-113](file://js/criteria.js#L6-L113)
- [js/weight.js:7-133](file://js/weight.js#L7-L133)
- [js/saw.js:4-125](file://js/saw.js#L4-L125)

## Performance Considerations
- SAW computation complexity is O(n·m) where n is the number of influencers and m is the number of criteria; acceptable for small-to-medium datasets
- Real-time weight updates and totals improve UX without impacting backend performance
- LocalStorage operations are synchronous; keep dataset sizes moderate for responsive UI
- Pagination and filtering reduce rendering overhead in large tables

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Login failures: Verify credentials and session persistence
- Weight validation errors: Ensure total equals 100% before saving or generating recommendations
- Empty recommendation: Confirm influencers, criteria, weights, and values are populated
- Navigation problems: Use role-aware redirects and requireAuth guards

**Section sources**
- [js/auth.js:28-56](file://js/auth.js#L28-L56)
- [js/weight.js:119-131](file://js/weight.js#L119-L131)
- [js/saw.js:12-14](file://js/saw.js#L12-L14)
- [js/dashboard.js:47-78](file://js/dashboard.js#L47-L78)

## Conclusion
The Influencer Recommendation System delivers a transparent, role-based solution for UMKM to select marketing influencers using SAW. By combining intuitive UIs, scientific computation, and editable weights, the system empowers UMKM to make confident, evidence-based decisions while maintaining full visibility into the recommendation process.

[No sources needed since this section summarizes without analyzing specific files]