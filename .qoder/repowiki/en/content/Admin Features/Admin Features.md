# Admin Features

<cite>
**Referenced Files in This Document**
- [admin/dashboard.html](file://admin/dashboard.html)
- [admin/influencer.html](file://admin/influencer.html)
- [admin/criteria.html](file://admin/criteria.html)
- [admin/weights.html](file://admin/weights.html)
- [admin/values.html](file://admin/values.html)
- [admin/calculation.html](file://admin/calculation.html)
- [admin/ranking.html](file://admin/ranking.html)
- [js/dashboard.js](file://js/dashboard.js)
- [js/influencer.js](file://js/influencer.js)
- [js/criteria.js](file://js/criteria.js)
- [js/weight.js](file://js/weight.js)
- [js/value.js](file://js/value.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [js/storage.js](file://js/storage.js)
- [js/auth.js](file://js/auth.js)
- [js/utils.js](file://js/utils.js)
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
This document describes the Admin module features for the Influencer SPK system. It covers the administrative workflow from dashboard analytics to recommendation generation, including influencer management (full CRUD), criteria configuration with benefit/cost types, weight management with real-time validation, the value assignment matrix, the SAW calculation engine with step-by-step visualization, and ranking generation with status categorization. It also documents the administrative interface design, form validation, and data processing workflows, along with practical examples, troubleshooting guidance, and optimization tips for large datasets.

## Project Structure
The Admin module consists of static HTML pages under the admin/ directory and modular JavaScript modules under js/. Each page initializes a dedicated module that handles UI rendering, user interactions, and data persistence via a shared storage layer. Authentication ensures only authorized users access admin pages.

```mermaid
graph TB
subgraph "Admin Pages"
D["admin/dashboard.html"]
I["admin/influencer.html"]
C["admin/criteria.html"]
W["admin/weights.html"]
V["admin/values.html"]
CAL["admin/calculation.html"]
R["admin/ranking.html"]
end
subgraph "Modules"
MD["js/dashboard.js"]
MI["js/influencer.js"]
MC["js/criteria.js"]
MW["js/weight.js"]
MV["js/value.js"]
MR["js/ranking.js"]
MS["js/saw.js"]
end
subgraph "Shared"
ST["js/storage.js"]
AU["js/auth.js"]
UT["js/utils.js"]
end
D --> MD
I --> MI
C --> MC
W --> MW
V --> MV
CAL --> MR
R --> MR
MR --> MS
MD --> ST
MI --> ST
MC --> ST
MW --> ST
MV --> ST
MR --> ST
MS --> ST
D --> AU
I --> AU
C --> AU
W --> AU
V --> AU
CAL --> AU
R --> AU
MD --> UT
MI --> UT
MC --> UT
MW --> UT
MV --> UT
MR --> UT
```

**Diagram sources**
- [admin/dashboard.html](file://admin/dashboard.html)
- [admin/influencer.html](file://admin/influencer.html)
- [admin/criteria.html](file://admin/criteria.html)
- [admin/weights.html](file://admin/weights.html)
- [admin/values.html](file://admin/values.html)
- [admin/calculation.html](file://admin/calculation.html)
- [admin/ranking.html](file://admin/ranking.html)
- [js/dashboard.js](file://js/dashboard.js)
- [js/influencer.js](file://js/influencer.js)
- [js/criteria.js](file://js/criteria.js)
- [js/weight.js](file://js/weight.js)
- [js/value.js](file://js/value.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [js/storage.js](file://js/storage.js)
- [js/auth.js](file://js/auth.js)
- [js/utils.js](file://js/utils.js)

**Section sources**
- [admin/dashboard.html](file://admin/dashboard.html)
- [admin/influencer.html](file://admin/influencer.html)
- [admin/criteria.html](file://admin/criteria.html)
- [admin/weights.html](file://admin/weights.html)
- [admin/values.html](file://admin/values.html)
- [admin/calculation.html](file://admin/calculation.html)
- [admin/ranking.html](file://admin/ranking.html)

## Core Components
- Dashboard Analytics: Renders summary stats, recent activity feed, and top influencer highlight.
- Influencer Management: Full CRUD with search, filters, sorting, pagination, and modal forms.
- Criteria Configuration: Manage criteria with benefit/cost types and default weight initialization.
- Weight Management: Real-time slider/number input with total validation and save guardrails.
- Value Assignment Matrix: Editable matrix with auto-save on blur and synchronized defaults.
- SAW Calculation Engine: Step-by-step computation pipeline with history logging.
- Ranking Generation: Final ranking with status categorization and printing support.

**Section sources**
- [js/dashboard.js](file://js/dashboard.js)
- [js/influencer.js](file://js/influencer.js)
- [js/criteria.js](file://js/criteria.js)
- [js/weight.js](file://js/weight.js)
- [js/value.js](file://js/value.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)

## Architecture Overview
The Admin module follows a modular architecture:
- Page-level HTML initializes a specific module.
- Modules depend on a shared storage layer for data persistence.
- The SAW engine computes results and writes to history.
- Authentication enforces role-based access.

```mermaid
sequenceDiagram
participant Admin as "Admin User"
participant Page as "Admin Page (HTML)"
participant Module as "Admin Module (JS)"
participant Storage as "Storage Layer"
participant SAW as "SAW Engine"
Admin->>Page : Open admin page
Page->>Module : Initialize module
Module->>Storage : Load data (influencers/criteria/weights/values)
Module->>Module : Render UI and bind events
Admin->>Module : Perform actions (CRUD, configure, run calc)
Module->>Storage : Persist updates (create/update/delete)
Module->>SAW : Compute ranking (optional)
SAW->>Storage : Write history
Module->>Page : Update UI with results
```

**Diagram sources**
- [admin/dashboard.html](file://admin/dashboard.html)
- [admin/influencer.html](file://admin/influencer.html)
- [admin/criteria.html](file://admin/criteria.html)
- [admin/weights.html](file://admin/weights.html)
- [admin/values.html](file://admin/values.html)
- [admin/calculation.html](file://admin/calculation.html)
- [admin/ranking.html](file://admin/ranking.html)
- [js/dashboard.js](file://js/dashboard.js)
- [js/influencer.js](file://js/influencer.js)
- [js/criteria.js](file://js/criteria.js)
- [js/weight.js](file://js/weight.js)
- [js/value.js](file://js/value.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [js/storage.js](file://js/storage.js)

## Detailed Component Analysis

### Dashboard Analytics
The dashboard aggregates system summaries, recent activity, and highlights the top influencer from the latest ranking.

Key behaviors:
- Loads influencers, criteria, and history counts.
- Displays top influencer avatar/name/followers based on latest history.
- Renders an activity feed with timestamps and icons.
- Uses counters with animated transitions.

```mermaid
flowchart TD
Start(["Init Dashboard"]) --> LoadData["Load influencers/criteria/history"]
LoadData --> Stats["Render stat cards"]
Stats --> TopInf["Resolve top influencer from history"]
TopInf --> Activity["Render activity feed (last 5)"]
Activity --> Done(["Dashboard Ready"])
```

**Diagram sources**
- [js/dashboard.js](file://js/dashboard.js)

**Section sources**
- [admin/dashboard.html](file://admin/dashboard.html)
- [js/dashboard.js](file://js/dashboard.js)

### Influencer Management (CRUD)
Full CRUD operations with search, filters, sorting, and pagination.

Key behaviors:
- Search by name/username and filter by platform and category.
- Sort by any sortable column with persistent direction.
- Paginate results with previous/next controls.
- Modal form validates required fields and persists via storage.
- On creation, initializes default values matrix aligned with criteria.
- On deletion, removes associated values entries.

```mermaid
sequenceDiagram
participant Admin as "Admin"
participant Page as "Influencer Page"
participant Module as "InfluencerModule"
participant Storage as "Storage"
Admin->>Page : Open page
Page->>Module : Init
Module->>Storage : Load influencers
Module->>Module : Render table + pagination + sort
Admin->>Module : Search/Filter/Sort
Module->>Module : Apply filters and re-render
Admin->>Module : Add/Edit/Delete
Module->>Storage : Create/Update/Delete
Module->>Storage : Sync values matrix on add
Module->>Page : Re-init to refresh
```

**Diagram sources**
- [admin/influencer.html](file://admin/influencer.html)
- [js/influencer.js](file://js/influencer.js)
- [js/storage.js](file://js/storage.js)

**Section sources**
- [admin/influencer.html](file://admin/influencer.html)
- [js/influencer.js](file://js/influencer.js)
- [js/storage.js](file://js/storage.js)

### Criteria Configuration (Benefit/Cost Types)
Manage criteria with benefit/cost types and initialize default weights.

Key behaviors:
- Modal form for adding/editing criteria with required fields.
- On add, creates default weights for admin and umkm roles.
- Renders criteria with type badges indicating benefit or cost.

```mermaid
flowchart TD
Start(["Open Criteria Page"]) --> Load["Load criteria list"]
Load --> Render["Render criteria table"]
Render --> Action{"Add/Edit"}
Action --> |Add| New["Generate new code<br/>Initialize default weights"]
Action --> |Edit| Edit["Populate form fields<br/>(code read-only)"]
New --> Save["Persist to storage"]
Edit --> Save
Save --> Reload["Re-init list"]
```

**Diagram sources**
- [admin/criteria.html](file://admin/criteria.html)
- [js/criteria.js](file://js/criteria.js)
- [js/storage.js](file://js/storage.js)

**Section sources**
- [admin/criteria.html](file://admin/criteria.html)
- [js/criteria.js](file://js/criteria.js)
- [js/storage.js](file://js/storage.js)

### Weight Management (Real-time Validation)
Configure default weights per role with real-time total validation.

Key behaviors:
- Range slider and numeric input bound together.
- Total computed and validated against 100%.
- Save button enabled only when total equals 100%.
- Persists weights per role and logs activity.

```mermaid
flowchart TD
Start(["Open Weights Page"]) --> Load["Load criteria + weights"]
Load --> Render["Render sliders + totals"]
Render --> Change["User adjusts slider/number"]
Change --> Update["Update weight value"]
Update --> Recalc["Compute total"]
Recalc --> Guard{"Total == 100%?"}
Guard --> |Yes| Enable["Enable Save"]
Guard --> |No| Disable["Disable Save"]
Enable --> Save["Persist weights"]
Disable --> Wait["Await correction"]
```

**Diagram sources**
- [admin/weights.html](file://admin/weights.html)
- [js/weight.js](file://js/weight.js)
- [js/storage.js](file://js/storage.js)

**Section sources**
- [admin/weights.html](file://admin/weights.html)
- [js/weight.js](file://js/weight.js)
- [js/storage.js](file://js/storage.js)

### Value Assignment Matrix (Auto-save)
Editable matrix for assigning alternative values per influencer and criterion with auto-save on blur.

Key behaviors:
- Renders a table with influencers as rows and criteria as columns.
- Each cell is an editable number input with dataset identifiers.
- On blur, value is persisted immediately to storage.
- Defaults are derived from influencers and criteria.

```mermaid
sequenceDiagram
participant Admin as "Admin"
participant Page as "Values Page"
participant Module as "ValueModule"
participant Storage as "Storage"
Admin->>Page : Open page
Page->>Module : Init
Module->>Storage : Load influencers/criteria/values
Module->>Page : Render editable matrix
Admin->>Page : Edit cell value
Page->>Module : Blur event
Module->>Storage : Persist updated values
Module->>Page : Show toast confirmation
```

**Diagram sources**
- [admin/values.html](file://admin/values.html)
- [js/value.js](file://js/value.js)
- [js/storage.js](file://js/storage.js)

**Section sources**
- [admin/values.html](file://admin/values.html)
- [js/value.js](file://js/value.js)
- [js/storage.js](file://js/storage.js)

### SAW Calculation Engine (Step-by-step)
End-to-end SAW computation with step-by-step visualization and history logging.

Key behaviors:
- Computes decision matrix from stored values.
- Normalizes using max/min per criterion; prevents division by zero.
- Applies weights (converted from percentages).
- Aggregates preference values and ranks influencers.
- Categorizes status based on percentile thresholds.
- Saves steps and top result to history.

```mermaid
flowchart TD
Start(["Run SAW"]) --> Load["Load influencers/criteria/weights/values"]
Load --> DM["Decision Matrix (X)"]
DM --> Norm["Normalization (R)"]
Norm --> Weighted["Weighted Matrix (Y)"]
Weighted --> Pref["Preference Values (Vi)"]
Pref --> Rank["Ranking + Status Categorization"]
Rank --> Save["Write to history"]
Save --> Done(["Results Available"])
```

**Diagram sources**
- [js/saw.js](file://js/saw.js)
- [js/ranking.js](file://js/ranking.js)
- [js/storage.js](file://js/storage.js)

**Section sources**
- [admin/calculation.html](file://admin/calculation.html)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [js/storage.js](file://js/storage.js)

### Ranking Generation (Status Categorization)
Displays final ranking with status badges and supports printing.

Key behaviors:
- Loads latest history or renders empty state.
- Renders ranking table with avatar/name/platform/followers/score/status.
- Status determined by rank percentiles (Recommended, Good, Average).
- Provides print functionality.

```mermaid
sequenceDiagram
participant Admin as "Admin"
participant Page as "Ranking Page"
participant Module as "RankingModule"
participant Storage as "Storage"
Admin->>Page : Open page
Page->>Module : Init
Module->>Storage : Load history
alt Has history
Module->>Module : Render ranking table
else No history
Module->>Page : Show empty state
end
Admin->>Module : Print result
Module-->>Admin : Browser print dialog
```

**Diagram sources**
- [admin/ranking.html](file://admin/ranking.html)
- [js/ranking.js](file://js/ranking.js)
- [js/storage.js](file://js/storage.js)

**Section sources**
- [admin/ranking.html](file://admin/ranking.html)
- [js/ranking.js](file://js/ranking.js)
- [js/storage.js](file://js/storage.js)

### Administrative Interface Design and Workflows
- Navigation and sidebar are injected via shared shell elements.
- Forms use consistent validation attributes and modal overlays.
- Tables include toolbar filters, sorting indicators, pagination controls, and responsive containers.
- Calculation page visualizes each SAW step with dedicated sections.

Practical examples:
- Adding a new influencer automatically seeds the values matrix aligned with criteria.
- Editing an influencer’s followers updates the corresponding matrix cell.
- Running SAW displays Decision Matrix, Normalization, Weighted Matrix, and final ranking with Vi values.

**Section sources**
- [admin/dashboard.html](file://admin/dashboard.html)
- [admin/influencer.html](file://admin/influencer.html)
- [admin/criteria.html](file://admin/criteria.html)
- [admin/weights.html](file://admin/weights.html)
- [admin/values.html](file://admin/values.html)
- [admin/calculation.html](file://admin/calculation.html)
- [admin/ranking.html](file://admin/ranking.html)

## Dependency Analysis
The modules depend on a shared storage abstraction and utilities. Authentication guards page access. The SAW module depends on storage for inputs and writes history.

```mermaid
graph LR
Auth["auth.js"] --> Dash["dashboard.js"]
Auth --> Infl["influencer.js"]
Auth --> Crit["criteria.js"]
Auth --> Wgt["weight.js"]
Auth --> Val["value.js"]
Auth --> Rnk["ranking.js"]
Store["storage.js"] --> Dash
Store --> Infl
Store --> Crit
Store --> Wgt
Store --> Val
Store --> Rnk
Store --> SAW["saw.js"]
Utils["utils.js"] --> Dash
Utils --> Infl
Utils --> Crit
Utils --> Wgt
Utils --> Val
Utils --> Rnk
SAW --> Rnk
```

**Diagram sources**
- [js/auth.js](file://js/auth.js)
- [js/dashboard.js](file://js/dashboard.js)
- [js/influencer.js](file://js/influencer.js)
- [js/criteria.js](file://js/criteria.js)
- [js/weight.js](file://js/weight.js)
- [js/value.js](file://js/value.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)

**Section sources**
- [js/auth.js](file://js/auth.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)
- [js/dashboard.js](file://js/dashboard.js)
- [js/influencer.js](file://js/influencer.js)
- [js/criteria.js](file://js/criteria.js)
- [js/weight.js](file://js/weight.js)
- [js/value.js](file://js/value.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)

## Performance Considerations
- Filtering and sorting are client-side; for large datasets:
  - Consider virtualized tables for the influencer list.
  - Debounce search input to reduce re-render frequency.
  - Limit pagination items per page to keep DOM manageable.
- SAW computation:
  - Normalize and aggregation are O(n*m) where n is influencers and m is criteria; acceptable for small to medium datasets.
  - Avoid frequent recalculations by caching intermediate matrices when values are unchanged.
- Storage:
  - Local storage is synchronous; batch updates where possible.
  - Consider deferring heavy operations behind loading indicators.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Cannot save weights: Ensure total equals 100%; the save button is disabled otherwise.
- No ranking results: Run SAW calculation from the calculation page; the ranking page requires history.
- Influencer not appearing after add: Confirm the modal saved successfully and re-init refreshed the list.
- Values not updating: Verify the cell lost focus to trigger auto-save; check browser console for errors.
- Access denied: Ensure login credentials are correct and the expected role matches the page route.

**Section sources**
- [js/weight.js](file://js/weight.js)
- [js/ranking.js](file://js/ranking.js)
- [js/influencer.js](file://js/influencer.js)
- [js/value.js](file://js/value.js)
- [js/auth.js](file://js/auth.js)

## Conclusion
The Admin module provides a comprehensive, role-aware interface for managing influencers, configuring criteria and weights, assigning alternative values, computing SAW rankings with step-by-step visibility, and viewing categorized results. Its modular design, shared storage, and real-time validations streamline administrative tasks while maintaining clarity and reliability.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Practical Admin Tasks and Examples
- Configure default weights:
  - Adjust sliders until total reaches 100%.
  - Save weights; the system logs the change.
- Manage influencers:
  - Add new influencers; the system initializes default values.
  - Edit follower counts; the values matrix updates automatically.
  - Delete influencers; associated values are removed.
- Set criteria:
  - Add criteria with benefit or cost types.
  - Defaults are applied for both admin and umkm roles.
- Assign values:
  - Edit cells in the values matrix; changes persist on blur.
- Run SAW:
  - Click “Run Calculation” to compute and visualize each step.
  - Review Decision Matrix, Normalization, Weighted Matrix, and final ranking.
- View ranking:
  - See top-ranked influencers with status badges.
  - Print results for reporting.

**Section sources**
- [admin/weights.html](file://admin/weights.html)
- [js/weight.js](file://js/weight.js)
- [admin/influencer.html](file://admin/influencer.html)
- [js/influencer.js](file://js/influencer.js)
- [admin/criteria.html](file://admin/criteria.html)
- [js/criteria.js](file://js/criteria.js)
- [admin/values.html](file://admin/values.html)
- [js/value.js](file://js/value.js)
- [admin/calculation.html](file://admin/calculation.html)
- [js/ranking.js](file://js/ranking.js)