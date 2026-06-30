# UMKM Features

<cite>
**Referenced Files in This Document**
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [umkm/influencers.html](file://umkm/influencers.html)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [umkm/weights.html](file://umkm/weights.html)
- [umkm/detail.html](file://umkm/detail.html)
- [js/dashboard.js](file://js/dashboard.js)
- [js/influencer.js](file://js/influencer.js)
- [js/ranking.js](file://js/ranking.js)
- [js/weight.js](file://js/weight.js)
- [js/saw.js](file://js/saw.js)
- [js/storage.js](file://js/storage.js)
- [js/utils.js](file://js/utils.js)
- [css/dashboard.css](file://css/dashboard.css)
- [css/form.css](file://css/form.css)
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
This document explains the UMKM module features focused on customer-facing functionality. It covers:
- Dashboard overview with recommendation highlights and recent activity
- Influencer browsing with search and filtering
- Weight customization with real-time validation
- Recommendation engine workflow, custom calculation process, and detailed result visualization
- UMKM-specific interface design, interactive weight adjustment, and recommendation generation
- Practical UMKM workflows, recommendation interpretation, and historical analysis
- Personalized priority setting, comparison tools, and calculation history viewing
- Guidance on optimizing recommendations for different marketing campaigns and understanding recommendation results

## Project Structure
The UMKM module consists of five pages under the umkm directory and several JavaScript modules that implement the UI logic, data persistence, and recommendation engine. The styling is shared via CSS files.

```mermaid
graph TB
subgraph "UMKM Pages"
D["dashboard.html"]
I["influencers.html"]
W["weights.html"]
R["recommendation.html"]
DT["detail.html"]
end
subgraph "JS Modules"
DS["dashboard.js"]
IF["influencer.js"]
RW["ranking.js"]
WT["weight.js"]
SA["saw.js"]
ST["storage.js"]
UT["utils.js"]
end
D --> DS
I --> IF
W --> WT
R --> RW
DT --> RW
DS --> ST
IF --> ST
RW --> ST
WT --> ST
RW --> SA
SA --> ST
DS --> UT
IF --> UT
RW --> UT
WT --> UT
```

**Diagram sources**
- [umkm/dashboard.html:180-202](file://umkm/dashboard.html#L180-L202)
- [umkm/influencers.html:77-106](file://umkm/influencers.html#L77-L106)
- [umkm/weights.html:51-57](file://umkm/weights.html#L51-L57)
- [umkm/recommendation.html:69-92](file://umkm/recommendation.html#L69-L92)
- [umkm/detail.html:63-71](file://umkm/detail.html#L63-L71)
- [js/dashboard.js:6-18](file://js/dashboard.js#L6-L18)
- [js/influencer.js:6-18](file://js/influencer.js#L6-L18)
- [js/ranking.js:7-26](file://js/ranking.js#L7-L26)
- [js/weight.js:7-38](file://js/weight.js#L7-L38)
- [js/saw.js:4-23](file://js/saw.js#L4-L23)
- [js/storage.js:44-84](file://js/storage.js#L44-L84)
- [js/utils.js:1-29](file://js/utils.js#L1-L29)

**Section sources**
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [umkm/influencers.html:1-109](file://umkm/influencers.html#L1-L109)
- [umkm/recommendation.html:1-95](file://umkm/recommendation.html#L1-L95)
- [umkm/weights.html:1-60](file://umkm/weights.html#L1-L60)
- [umkm/detail.html:1-74](file://umkm/detail.html#L1-L74)

## Core Components
- Dashboard overview: displays top recommendation highlight, stats, quick actions, and recent calculation history tailored for UMKM.
- Influencer browsing: searchable and filterable table with pagination and sorting.
- Weight customization: interactive sliders with real-time total validation and generation button enabling.
- Recommendation engine: SAW-based calculation pipeline with step-by-step visualization.
- Detailed calculation view: transparent step-by-step matrices and preference values.
- Data persistence: local storage-backed storage for influencers, criteria, weights, values, history, and activity logs.

**Section sources**
- [js/dashboard.js:51-78](file://js/dashboard.js#L51-L78)
- [js/influencer.js:13-18](file://js/influencer.js#L13-L18)
- [js/weight.js:12-38](file://js/weight.js#L12-L38)
- [js/ranking.js:11-26](file://js/ranking.js#L11-L26)
- [js/saw.js:5-23](file://js/saw.js#L5-L23)
- [js/storage.js:44-84](file://js/storage.js#L44-L84)

## Architecture Overview
The UMKM pages initialize modules that read from persistent storage, compute results, and render views. The recommendation engine uses the SAW algorithm and stores intermediate steps and final ranking in history.

```mermaid
sequenceDiagram
participant U as "UMKM User"
participant D as "dashboard.html"
participant DI as "DashboardModule"
participant I as "influencers.html"
participant IF as "InfluencerModule"
participant W as "weights.html"
participant WT as "WeightModule"
participant R as "recommendation.html"
participant RK as "RankingModule"
participant DT as "detail.html"
participant SA as "SAW"
participant ST as "Storage"
U->>D : Open Dashboard
D->>DI : init()
DI->>ST : getAll('history'), getAll('influencers')
DI-->>D : Render top recommendation and history
U->>I : Browse Influencers
I->>IF : init()
IF->>ST : getAll('influencers')
IF-->>I : Render table, filters, pagination
U->>W : Adjust Weights
W->>WT : init()
WT->>ST : get('criteria'), get('weights')
WT-->>W : Render sliders, update totals
U->>R : View Recommendations
R->>RK : init(autoCalculate=true, role='umkm')
RK->>SA : calculate('umkm')
SA->>ST : getAll('influencers','criteria','values','weights')
SA-->>RK : steps + ranking
RK-->>R : Render ranking and highlight
U->>DT : View Detail
DT->>RK : loadDetailView(idx)
RK->>ST : getAll('history')
RK-->>DT : Render step matrices and preference values
```

**Diagram sources**
- [umkm/dashboard.html:180-202](file://umkm/dashboard.html#L180-L202)
- [js/dashboard.js:9-18](file://js/dashboard.js#L9-L18)
- [umkm/influencers.html:77-106](file://umkm/influencers.html#L77-L106)
- [js/influencer.js:13-18](file://js/influencer.js#L13-L18)
- [umkm/weights.html:51-57](file://umkm/weights.html#L51-L57)
- [js/weight.js:12-38](file://js/weight.js#L12-L38)
- [umkm/recommendation.html:69-92](file://umkm/recommendation.html#L69-L92)
- [js/ranking.js:11-26](file://js/ranking.js#L11-L26)
- [umkm/detail.html:63-71](file://umkm/detail.html#L63-L71)
- [js/saw.js:5-23](file://js/saw.js#L5-L23)
- [js/storage.js:86-130](file://js/storage.js#L86-L130)

## Detailed Component Analysis

### Dashboard Overview (UMKM)
- Purpose: Provide a quick snapshot of top recommendation, database stats, quick actions, and recent calculation history.
- Highlights:
  - Top recommendation hero card populated from the latest UMKM history entry.
  - Stats cards for database size and calculation count.
  - Quick action cards linking to influencers, weights, recommendations, and calculation detail.
  - Recent history list with links to detail views.
- UMKM-specific logic:
  - Filters history by role 'umkm'.
  - Uses avatar and metadata from influencers to enrich the top recommendation display.

```mermaid
flowchart TD
Start(["Load dashboard.html"]) --> Init["Init DashboardModule"]
Init --> LoadData["Load history (role=umkm) and influencers"]
LoadData --> HasHistory{"Any history?"}
HasHistory --> |Yes| PopulateHero["Populate top recommendation card"]
HasHistory --> |No| EmptyHero["Show empty state"]
PopulateHero --> RenderStats["Render stats cards"]
EmptyHero --> RenderStats
RenderStats --> RenderQuickActions["Render quick actions"]
RenderQuickActions --> RenderHistory["Render recent history list"]
RenderHistory --> End(["Ready"])
```

**Diagram sources**
- [umkm/dashboard.html:180-202](file://umkm/dashboard.html#L180-L202)
- [js/dashboard.js:51-78](file://js/dashboard.js#L51-L78)

**Section sources**
- [umkm/dashboard.html:98-175](file://umkm/dashboard.html#L98-L175)
- [js/dashboard.js:51-78](file://js/dashboard.js#L51-L78)

### Influencer Browsing (UMKM)
- Purpose: Allow UMKM users to search, filter, and browse influencers with pagination and sorting.
- Features:
  - Search by name or username.
  - Filter by platform and category.
  - Sort by ID, name, platform, followers, category.
  - Pagination controls.
  - Action buttons (placeholder for profile view).
- UMKM-specific behavior:
  - Categories are dynamically populated from stored influencers.
  - Action buttons are overridden to show a placeholder alert.

```mermaid
sequenceDiagram
participant U as "UMKM User"
participant P as "influencers.html"
participant M as "InfluencerModule"
participant ST as "Storage"
U->>P : Open Influencers
P->>M : init()
M->>ST : getAll('influencers')
M-->>P : Render table with sort icons
U->>P : Type in search
P->>M : handleSearch(term)
M->>M : applyFilters(term, platform, category)
M-->>P : Re-render table
U->>P : Change filters/select category
P->>M : handleFilter()
M->>M : applyFilters(...)
M-->>P : Re-render table
U->>P : Click sort header
P->>M : handleSort(field)
M->>M : sortData()
M-->>P : Re-render table
U->>P : Navigate pages
P->>M : renderPagination()
M-->>P : Update prev/next and info
```

**Diagram sources**
- [umkm/influencers.html:77-106](file://umkm/influencers.html#L77-L106)
- [js/influencer.js:13-18](file://js/influencer.js#L13-L18)
- [js/influencer.js:51-75](file://js/influencer.js#L51-L75)
- [js/influencer.js:91-99](file://js/influencer.js#L91-L99)
- [js/influencer.js:152-166](file://js/influencer.js#L152-L166)

**Section sources**
- [umkm/influencers.html:30-70](file://umkm/influencers.html#L30-L70)
- [js/influencer.js:13-18](file://js/influencer.js#L13-L18)
- [js/influencer.js:51-75](file://js/influencer.js#L51-L75)
- [js/influencer.js:91-99](file://js/influencer.js#L91-L99)
- [js/influencer.js:152-166](file://js/influencer.js#L152-L166)

### Weight Customization (UMKM)
- Purpose: Enable UMKM users to adjust criteria weights interactively with real-time validation and generation.
- Features:
  - Sliders with numeric inputs synchronized.
  - Real-time total percentage display and progress bar with success/error states.
  - Save and Generate buttons disabled until total equals 100%.
  - Persists weights per role ('umkm').
- UMKM-specific behavior:
  - Initializes weights from storage for role 'umkm'.
  - Generates recommendation page on successful generation.

```mermaid
flowchart TD
Start(["Open weights.html"]) --> Init["Init WeightModule"]
Init --> LoadCriteria["Load criteria and weights (role='umkm')"]
LoadCriteria --> RenderSliders["Render sliders and values"]
RenderSliders --> UserAdjust["User adjusts sliders/numbers"]
UserAdjust --> SyncInputs["Sync slider and number inputs"]
SyncInputs --> UpdateTotal["Update total and bar state"]
UpdateTotal --> Validate{"Total == 100%?"}
Validate --> |No| DisableButtons["Disable Save/Generate"]
Validate --> |Yes| EnableButtons["Enable Save/Generate"]
DisableButtons --> Wait["Wait for correction"]
EnableButtons --> Save["Save weights on click"]
Save --> Generate["Generate recommendation on click"]
Generate --> End(["Redirect to recommendation.html"])
```

**Diagram sources**
- [umkm/weights.html:51-57](file://umkm/weights.html#L51-L57)
- [js/weight.js:12-38](file://js/weight.js#L12-L38)
- [js/weight.js:74-84](file://js/weight.js#L74-L84)
- [js/weight.js:100-117](file://js/weight.js#L100-L117)
- [js/weight.js:119-131](file://js/weight.js#L119-L131)

**Section sources**
- [umkm/weights.html:29-45](file://umkm/weights.html#L29-L45)
- [js/weight.js:40-92](file://js/weight.js#L40-L92)
- [js/weight.js:94-117](file://js/weight.js#L94-L117)
- [js/weight.js:119-131](file://js/weight.js#L119-L131)

### Recommendation Engine Workflow (UMKM)
- Purpose: Compute influencer rankings using the SAW method with UMKM-specific weights and present results.
- Steps:
  1. Load influencers, criteria, values, and weights for role 'umkm'.
  2. Build decision matrix from raw values.
  3. Normalize values per criterion (benefit vs cost).
  4. Multiply normalized values by weights to get weighted matrix.
  5. Sum weighted columns to compute preference values (Vi).
  6. Rank influencers by Vi and assign status tiers.
  7. Save steps and ranking to history.
- UMKM-specific behavior:
  - Role-aware weight selection.
  - Status assignment based on percentile thresholds.
  - History saved with top result and full steps.

```mermaid
flowchart TD
Start(["SAW.calculate('umkm')"]) --> LoadData["Load influencers, criteria, values, weights"]
LoadData --> Decision["Build Decision Matrix"]
Decision --> Extrema["Compute extrema per criterion"]
Extrema --> Normalize["Normalize (Benefit: X/max; Cost: min/X)"]
Normalize --> Weighted["Multiply by weights (converted to decimals)"]
Weighted --> Preference["Sum weighted columns to Vi"]
Preference --> Rank["Sort by Vi and assign status"]
Rank --> SaveHistory["Save to history (topResult + steps)"]
SaveHistory --> End(["Return steps + ranking"])
```

**Diagram sources**
- [js/saw.js:5-23](file://js/saw.js#L5-L23)
- [js/saw.js:25-34](file://js/saw.js#L25-L34)
- [js/saw.js:36-61](file://js/saw.js#L36-L61)
- [js/saw.js:63-72](file://js/saw.js#L63-L72)
- [js/saw.js:74-85](file://js/saw.js#L74-L85)
- [js/saw.js:87-110](file://js/saw.js#L87-L110)
- [js/saw.js:112-122](file://js/saw.js#L112-L122)

**Section sources**
- [js/saw.js:5-23](file://js/saw.js#L5-L23)
- [js/saw.js:25-34](file://js/saw.js#L25-L34)
- [js/saw.js:36-61](file://js/saw.js#L36-L61)
- [js/saw.js:63-72](file://js/saw.js#L63-L72)
- [js/saw.js:74-85](file://js/saw.js#L74-L85)
- [js/saw.js:87-110](file://js/saw.js#L87-L110)
- [js/saw.js:112-122](file://js/saw.js#L112-L122)

### Detailed Calculation Visualization (UMKM)
- Purpose: Provide transparency by showing each step of the SAW computation.
- Content:
  - Decision matrix (raw values).
  - Normalization matrix (Rij).
  - Weighted matrix (Yij).
  - Preference values (Vi) sorted.
- UMKM-specific behavior:
  - Loads steps from history at a selected index.
  - Renders matrices and preference values in dedicated containers.

```mermaid
sequenceDiagram
participant U as "UMKM User"
participant DT as "detail.html"
participant RK as "RankingModule"
participant ST as "Storage"
U->>DT : Open Detail (with idx)
DT->>RK : loadDetailView(idx)
RK->>ST : getAll('history')
RK-->>DT : steps (decision, normalization, weighted, preference)
DT->>RK : renderStepMatrix for each step
RK-->>DT : Rendered matrices and preference table
```

**Diagram sources**
- [umkm/detail.html:63-71](file://umkm/detail.html#L63-L71)
- [js/ranking.js:122-151](file://js/ranking.js#L122-L151)

**Section sources**
- [umkm/detail.html:33-55](file://umkm/detail.html#L33-L55)
- [js/ranking.js:91-120](file://js/ranking.js#L91-L120)
- [js/ranking.js:122-151](file://js/ranking.js#L122-L151)

### UMKM-Specific Interface Design
- Dashboard:
  - Hero card for top recommendation with avatar, name, platform, followers, category, and score.
  - Stats grid for database and calculation counts.
  - Quick actions grid with icons and labels.
  - History list with timestamps and detail links.
- Influencers:
  - Toolbar with search input, platform filter, and dynamic category filter.
  - Sortable table with pagination.
  - Placeholder action buttons for future profile view.
- Weights:
  - Card-based criteria groups with label, description, value display, slider, and numeric input.
  - Total weight bar with success/error states.
  - Disabled buttons until total reaches 100%.
- Recommendation:
  - Hero highlight for top influencer with avatar, name, description, and score.
  - Full ranking table with rank, influencer, platform, followers, category, Vi, and status badges.
- Detail:
  - Four-step visualization panels with explanatory captions and rendered matrices.

**Section sources**
- [umkm/dashboard.html:101-113](file://umkm/dashboard.html#L101-L113)
- [umkm/dashboard.html:115-125](file://umkm/dashboard.html#L115-L125)
- [umkm/dashboard.html:127-163](file://umkm/dashboard.html#L127-L163)
- [umkm/dashboard.html:165-172](file://umkm/dashboard.html#L165-L172)
- [umkm/influencers.html:30-45](file://umkm/influencers.html#L30-L45)
- [umkm/influencers.html:47-69](file://umkm/influencers.html#L47-L69)
- [umkm/weights.html:33-42](file://umkm/weights.html#L33-L42)
- [umkm/weights.html:44-44](file://umkm/weights.html#L44-L44)
- [umkm/recommendation.html:35-42](file://umkm/recommendation.html#L35-L42)
- [umkm/recommendation.html:44-61](file://umkm/recommendation.html#L44-L61)
- [umkm/detail.html:33-55](file://umkm/detail.html#L33-L55)

### Practical UMKM Workflows
- Create a campaign:
  - Go to Atur Prioritas (Weights) and adjust sliders until total equals 100%.
  - Click “Generate Recommendation” to compute and view results.
- Explore influencers:
  - Use search and filters to narrow down candidates by platform and category.
  - Review top recommendation on the dashboard and full ranking on the recommendation page.
- Interpret recommendations:
  - Understand Vi scores and status tiers (Recommended, Good, Average).
  - Use Detail view to inspect normalization and weighting steps.
- Historical analysis:
  - Review recent calculation history on the dashboard.
  - Compare previous runs using the Detail view with different indices.

**Section sources**
- [umkm/weights.html:29-45](file://umkm/weights.html#L29-L45)
- [umkm/recommendation.html:26-29](file://umkm/recommendation.html#L26-L29)
- [umkm/dashboard.html:165-172](file://umkm/dashboard.html#L165-L172)
- [umkm/detail.html:63-71](file://umkm/detail.html#L63-L71)

### Recommendation Interpretation and Optimization
- Vi score:
  - Higher Vi indicates stronger suitability for the campaign based on weighted criteria.
- Status tiers:
  - Recommended: top 30% by rank.
  - Good: next 40%.
  - Average: remaining.
- Optimization tips:
  - Align weights with campaign goals (e.g., higher engagement for reach campaigns).
  - Use Detail view to validate normalization and weighting logic.
  - Iterate weights and compare histories to refine targeting.

**Section sources**
- [js/saw.js:87-110](file://js/saw.js#L87-L110)
- [js/ranking.js:42-68](file://js/ranking.js#L42-L68)

### Comparison Tools and Calculation History
- Comparison:
  - Use Detail view to compare multiple calculation runs by navigating different history indices.
- History:
  - Dashboard shows recent calculation highlights and links to detail.
  - Ranking page shows full history when loaded from admin context; UMKM view focuses on role-specific entries.

**Section sources**
- [umkm/dashboard.html:165-172](file://umkm/dashboard.html#L165-L172)
- [js/ranking.js:122-151](file://js/ranking.js#L122-L151)

## Dependency Analysis
The UMKM module relies on shared utilities and storage for data persistence. The recommendation engine depends on criteria, values, and weights stored in local storage.

```mermaid
graph TB
D["dashboard.html"] --> DS["dashboard.js"]
I["influencers.html"] --> IF["influencer.js"]
W["weights.html"] --> WT["weight.js"]
R["recommendation.html"] --> RK["ranking.js"]
DT["detail.html"] --> RK
DS --> ST["storage.js"]
IF --> ST
WT --> ST
RK --> ST
RK --> SA["saw.js"]
SA --> ST
DS --> UT["utils.js"]
IF --> UT
WT --> UT
RK --> UT
```

**Diagram sources**
- [js/dashboard.js:1-6](file://js/dashboard.js#L1-L6)
- [js/influencer.js:1-4](file://js/influencer.js#L1-L4)
- [js/weight.js:1-5](file://js/weight.js#L1-L5)
- [js/ranking.js:1-5](file://js/ranking.js#L1-L5)
- [js/saw.js:1-2](file://js/saw.js#L1-L2)
- [js/storage.js:1-4](file://js/storage.js#L1-L4)
- [js/utils.js:1-3](file://js/utils.js#L1-L3)

**Section sources**
- [js/dashboard.js:1-6](file://js/dashboard.js#L1-L6)
- [js/influencer.js:1-4](file://js/influencer.js#L1-L4)
- [js/weight.js:1-5](file://js/weight.js#L1-L5)
- [js/ranking.js:1-5](file://js/ranking.js#L1-L5)
- [js/saw.js:1-2](file://js/saw.js#L1-L2)
- [js/storage.js:1-4](file://js/storage.js#L1-L4)
- [js/utils.js:1-3](file://js/utils.js#L1-L3)

## Performance Considerations
- Filtering and sorting are client-side; performance scales with dataset size. Consider server-side pagination or virtualization for very large datasets.
- Real-time updates during slider adjustments are lightweight; ensure throttling if extending to heavy computations.
- Rendering matrices in Detail view can be expensive for large datasets; consider lazy rendering or pagination for matrices.

## Troubleshooting Guide
- Weights not saving:
  - Ensure total equals 100%. Buttons are disabled otherwise.
  - Verify storage initialization and permissions.
- No recommendations displayed:
  - Confirm influencers and criteria exist in storage.
  - Check that weights for role 'umkm' are set.
- Detail view empty:
  - Ensure a calculation exists for the selected index.
  - Verify history contains steps for the chosen role.

**Section sources**
- [js/weight.js:119-131](file://js/weight.js#L119-L131)
- [js/saw.js:12-14](file://js/saw.js#L12-L14)
- [js/ranking.js:122-133](file://js/ranking.js#L122-L133)
- [js/storage.js:51-84](file://js/storage.js#L51-L84)

## Conclusion
The UMKM module delivers a streamlined, transparent recommendation experience with interactive weight adjustment, robust browsing, and detailed visualization. By leveraging role-specific weights and step-by-step insights, UMKM users can optimize campaigns, interpret results confidently, and maintain a clear audit trail of calculations.

## Appendices

### Styling Notes
- Dashboard styles define stat cards, activity feed, and highlight layouts.
- Form styles define buttons, inputs, sliders, and modals used across UMKM pages.

**Section sources**
- [css/dashboard.css:1-118](file://css/dashboard.css#L1-L118)
- [css/form.css:1-228](file://css/form.css#L1-L228)