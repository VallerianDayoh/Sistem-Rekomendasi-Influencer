# Algorithm Implementation

<cite>
**Referenced Files in This Document**
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)
- [ranking.js](file://js/ranking.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [calculation.html](file://admin/calculation.html)
- [ranking.html](file://admin/ranking.html)
- [weights.html](file://admin/weights.html)
- [utils.js](file://js/utils.js)
- [main.js](file://js/main.js)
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
This document provides a comprehensive, code-backed explanation of the Simple Additive Weighting (SAW) algorithm implementation in the project. It covers the mathematical formulation, step-by-step computation, data transformations, storage integration, real-time visualization, performance considerations, error handling, validation, and practical usage patterns. It also outlines limitations, assumptions, and potential extensions to other Multi-Criteria Decision-Making (MCDM) methods.

## Project Structure
The SAW implementation is organized around modular JavaScript modules that handle data storage, algorithm computation, and UI rendering. The system uses browser local storage for persistence and provides interactive dashboards for administrators and UMKM users.

```mermaid
graph TB
subgraph "UI Pages"
calc["admin/calculation.html"]
rank["admin/ranking.html"]
weights["admin/weights.html"]
end
subgraph "Modules"
saw["js/saw.js"]
storage["js/storage.js"]
ranking["js/ranking.js"]
criteria["js/criteria.js"]
value["js/value.js"]
weight["js/weight.js"]
utils["js/utils.js"]
main["js/main.js"]
end
calc --> ranking
calc --> saw
rank --> ranking
weights --> weight
criteria --> storage
value --> storage
ranking --> storage
saw --> storage
ranking --> utils
weight --> storage
main --> utils
```

**Diagram sources**
- [calculation.html](file://admin/calculation.html)
- [ranking.html](file://admin/ranking.html)
- [weights.html](file://admin/weights.html)
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)
- [ranking.js](file://js/ranking.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [utils.js](file://js/utils.js)
- [main.js](file://js/main.js)

**Section sources**
- [calculation.html](file://admin/calculation.html)
- [ranking.html](file://admin/ranking.html)
- [weights.html](file://admin/weights.html)
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)
- [ranking.js](file://js/ranking.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [utils.js](file://js/utils.js)
- [main.js](file://js/main.js)

## Core Components
- SAW algorithm module: Implements the SAW pipeline and stores intermediate steps and final ranking.
- Storage module: Provides CRUD operations and initialization of dummy datasets for influencers, criteria, weights, values, activity logs, and calculation history.
- Ranking module: Renders final ranking and intermediate matrices, integrates with SAW, and supports printing and detail views.
- Criteria module: Manages criteria definitions and types (Benefit/Cost).
- Values module: Edits alternative criterion values per influencer and persists to storage.
- Weights module: Manages per-role weights and enforces 100% total constraint.
- UI utilities: Formatting helpers, toast notifications, loading overlays, and DOM helpers.

**Section sources**
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)
- [ranking.js](file://js/ranking.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [utils.js](file://js/utils.js)
- [main.js](file://js/main.js)

## Architecture Overview
The SAW pipeline is invoked from the calculation page, computes normalized and weighted matrices, aggregates preference scores, ranks influencers, and persists results to history. The ranking page displays the latest results, while the weights and values pages allow configuration and editing.

```mermaid
sequenceDiagram
participant Admin as "Admin User"
participant Calc as "calculation.html"
participant Rank as "ranking.js"
participant SAW as "saw.js"
participant Store as "storage.js"
participant Utils as "utils.js"
Admin->>Calc : Click "Run Calculation"
Calc->>Rank : runCalculation()
Rank->>SAW : calculate(role)
SAW->>Store : getAll("influencers"), getAll("criteria"), get("weights"), get("values")
SAW->>SAW : Build Decision Matrix
SAW->>SAW : Normalize (Benefit/Min)
SAW->>SAW : Weighted Matrix
SAW->>SAW : Preference Values (Vi)
SAW->>SAW : Ranking (descending Vi)
SAW->>Store : push history
SAW-->>Rank : steps
Rank->>Rank : renderStepMatrix(...)
Rank->>Rank : renderTable()
Rank->>Utils : formatNumber(...)
Rank-->>Admin : Visualized steps and ranking
```

**Diagram sources**
- [calculation.html](file://admin/calculation.html)
- [ranking.js](file://js/ranking.js)
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)
- [utils.js](file://js/utils.js)

## Detailed Component Analysis

### SAW Algorithm Module
Implements the complete SAW pipeline:
- Input data retrieval from storage (influencers, criteria, weights, values).
- Step-by-step computation:
  - Decision matrix construction from raw values.
  - Normalization using benefit criteria and cost handling.
  - Weighted matrix computation.
  - Preference value aggregation.
  - Ranking generation with status classification.
- Persistence of intermediate steps and final ranking to history.

Key implementation highlights:
- Normalization logic:
  - Benefit criteria: Rij = Xij / max(Xj).
  - Cost criteria: Rij = min(Xj) / Xij (with zero protection).
- Weight conversion: Percent weights converted to decimals for multiplication.
- Ranking: Descending order by Vi; status thresholds based on percentile-like groups.
- History: Stores timestamp, role, top result, and full steps for reproducibility.

```mermaid
flowchart TD
Start(["SAW.calculate(role)"]) --> Load["Load influencers, criteria, weights, values"]
Load --> Valid{"All inputs present?"}
Valid --> |No| ReturnNull["Return null"]
Valid --> |Yes| DM["Build Decision Matrix (Xij)"]
DM --> Extrema["Compute extrema per criterion"]
Extrema --> Norm["Normalize (Benefit/Min)"]
Norm --> Weighted["Weighted Matrix (Yij = Wj × Rij)"]
Weighted --> Pref["Preference Values (Vi = Σ Yij)"]
Pref --> Rank["Sort descending by Vi<br/>Assign rank and status"]
Rank --> Save["Save to history"]
Save --> Done(["Return steps"])
ReturnNull --> Done
```

**Diagram sources**
- [saw.js](file://js/saw.js)

**Section sources**
- [saw.js](file://js/saw.js)

### Storage Module
Provides:
- Initialization of dummy datasets if missing.
- CRUD operations for lists and keyed values.
- Activity logging and history management.
- Prefix-based keys to namespace data.

Important behaviors:
- Initializes influencers, criteria, weights, values, activity, and history if absent.
- Generates default values from influencers when values are missing.
- Persists all changes to localStorage.

```mermaid
classDiagram
class Storage {
+constructor()
+initData()
+get(key)
+set(key, value)
+getAll(key)
+getById(key, id, idField)
+create(key, item)
+update(key, id, updatedItem, idField)
+delete(key, id, idField)
+logActivity(icon, text)
}
class appStorage {
+Storage
}
Storage <.. appStorage : "instance"
```

**Diagram sources**
- [storage.js](file://js/storage.js)

**Section sources**
- [storage.js](file://js/storage.js)

### Ranking Module
Responsibilities:
- Initialize and render ranking tables.
- Render intermediate matrices during calculation.
- Load historical results for UMKM detail view.
- Print final results.

Integration points:
- Calls SAW.calculate(role) for live computation.
- Uses utils.formatNumber for display.
- Reads influencers for avatar and metadata.

```mermaid
sequenceDiagram
participant Page as "ranking.html"
participant Rank as "ranking.js"
participant SAW as "saw.js"
participant Store as "storage.js"
participant Utils as "utils.js"
Page->>Rank : init(autoCalculate=false, role)
alt Auto-calculate
Rank->>SAW : calculate(role)
SAW-->>Rank : steps
else Load history
Rank->>Store : getAll("history")
Store-->>Rank : steps
end
Rank->>Rank : renderTable()
Rank->>Utils : formatNumber(...)
```

**Diagram sources**
- [ranking.html](file://admin/ranking.html)
- [ranking.js](file://js/ranking.js)
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)
- [utils.js](file://js/utils.js)

**Section sources**
- [ranking.js](file://js/ranking.js)
- [ranking.html](file://admin/ranking.html)

### Criteria Module
Manages criteria definitions and types:
- Adds/edit criteria with code, name, description, and type (Benefit/Cost).
- Automatically initializes weights for new criteria with default 0% per role.
- Renders criteria table with badges indicating type.

```mermaid
flowchart TD
Init["Init criteria list"] --> Render["Render criteria table"]
Render --> Edit["Open modal to add/edit"]
Edit --> Save{"New or existing?"}
Save --> |New| Add["Create criteria + default weights"]
Save --> |Existing| Update["Update criteria"]
Add --> Reload["Re-init and render"]
Update --> Reload
```

**Diagram sources**
- [criteria.js](file://js/criteria.js)
- [storage.js](file://js/storage.js)

**Section sources**
- [criteria.js](file://js/criteria.js)
- [storage.js](file://js/storage.js)

### Values Module
Allows manual editing of alternative values per influencer:
- Renders editable inputs per criterion.
- Saves values immediately on blur to storage.
- Ensures presence of nested object structure for values.

```mermaid
sequenceDiagram
participant Page as "values.html"
participant Value as "value.js"
participant Store as "storage.js"
Page->>Value : init()
Value->>Store : getAll("influencers"), getAll("criteria"), get("values")
Value->>Page : renderTable()
Page->>Value : saveValue(input)
Value->>Store : set("values", values)
Store-->>Value : ok
```

**Diagram sources**
- [value.js](file://js/value.js)
- [storage.js](file://js/storage.js)

**Section sources**
- [value.js](file://js/value.js)
- [storage.js](file://js/storage.js)

### Weights Module
Manages per-role weights:
- Loads criteria and current weights for the logged-in role.
- Ensures all criteria have a weight entry.
- Provides slider and numeric input controls.
- Enforces total weight equals 100% before saving.
- Persists weights and logs activity.

```mermaid
flowchart TD
Start(["Init weights"]) --> Load["Load criteria + weights"]
Load --> Ensure["Ensure entries for all criteria"]
Ensure --> Render["Render sliders + totals"]
Render --> Change["User adjusts weights"]
Change --> Update["updateWeight(code, value)"]
Update --> Total["updateTotal()"]
Total --> Save{"Total == 100%?"}
Save --> |No| Disable["Disable save buttons"]
Save --> |Yes| Persist["Persist weights to storage"]
```

**Diagram sources**
- [weight.js](file://js/weight.js)
- [storage.js](file://js/storage.js)
- [weights.html](file://admin/weights.html)

**Section sources**
- [weight.js](file://js/weight.js)
- [storage.js](file://js/storage.js)
- [weights.html](file://admin/weights.html)

### UI Utilities and Main Orchestrator
- Formatting helpers for numbers and dates.
- Toast notifications and loading overlays.
- Global layout rendering and sidebar navigation.

**Section sources**
- [utils.js](file://js/utils.js)
- [main.js](file://js/main.js)

## Dependency Analysis
- SAW depends on storage for inputs and history persistence.
- Ranking depends on SAW for computed steps and on storage for influencers.
- Criteria and Values depend on storage for dataset initialization and updates.
- Weights depend on storage for weights and criteria lists.
- UI pages orchestrate module initialization and event handling.

```mermaid
graph LR
SAW["saw.js"] --> Store["storage.js"]
Rank["ranking.js"] --> SAW
Rank --> Store
Rank --> Utils["utils.js"]
Criteria["criteria.js"] --> Store
Value["value.js"] --> Store
Weight["weight.js"] --> Store
Calc["admin/calculation.html"] --> Rank
RankPage["admin/ranking.html"] --> Rank
WeightsPage["admin/weights.html"] --> Weight
```

**Diagram sources**
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)
- [ranking.js](file://js/ranking.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [calculation.html](file://admin/calculation.html)
- [ranking.html](file://admin/ranking.html)
- [weights.html](file://admin/weights.html)
- [utils.js](file://js/utils.js)

**Section sources**
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)
- [ranking.js](file://js/ranking.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [calculation.html](file://admin/calculation.html)
- [ranking.html](file://admin/ranking.html)
- [weights.html](file://admin/weights.html)
- [utils.js](file://js/utils.js)

## Performance Considerations
- Complexity:
  - Decision matrix construction: O(I×C), where I is influencers and C is criteria.
  - Normalization: O(I×C) for extrema plus O(I×C) for per-cell normalization.
  - Weighted matrix: O(I×C).
  - Preference aggregation: O(I×C).
  - Sorting: O(I log I).
  - Overall: O(I×C + I log I).
- Optimization strategies:
  - Precompute extrema once per run.
  - Avoid repeated DOM queries by caching selectors.
  - Debounce heavy UI updates if extending to larger datasets.
  - Consider batch rendering for large tables.
  - Use typed arrays or numeric libraries for large-scale computations if needed.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing or empty inputs:
  - Symptom: SAW returns null.
  - Cause: influencers, criteria, weights, or values not initialized.
  - Resolution: Initialize datasets via storage initialization or ensure data exists.
- Zero maximum in normalization:
  - Symptom: Division by zero risk.
  - Resolution: The implementation sets max to 1 when zero to prevent errors.
- Weights not summing to 100%:
  - Symptom: Save button disabled.
  - Resolution: Adjust sliders until total equals 100%.
- No ranking displayed:
  - Symptom: Empty state shown.
  - Resolution: Run calculation or load from history.

Validation procedures:
- Verify that all criteria have a type (Benefit/Cost) and weights are numeric.
- Confirm that values are numeric and non-negative.
- Ensure history contains recent runs for detail views.

**Section sources**
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)
- [weight.js](file://js/weight.js)
- [ranking.js](file://js/ranking.js)

## Conclusion
The SAW implementation is modular, persistent, and interactive. It follows the canonical SAW steps, integrates tightly with the storage layer, and provides real-time visualization of intermediate matrices and final ranking. The system enforces data integrity (e.g., 100% weights) and offers clear pathways for validation and troubleshooting. Extensions to other MCDM methods can leverage the same storage and UI patterns.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Mathematical Foundations and Step-by-Step Formulas
- Decision Matrix (Xij):
  - Constructed from stored values for each influencer and criterion.
- Normalization (Rij):
  - Benefit criteria: Rij = Xij / max(Xj).
  - Cost criteria: Rij = min(Xj) / Xij (with zero protection).
- Weighted Matrix (Yij):
  - Yij = Wj × Rij, where Wj is the normalized weight (percent to decimal).
- Preference Value (Vi):
  - Vi = Σ Yij for each influencer i.
- Ranking:
  - Sort descending by Vi.
  - Assign status based on rank percentiles (e.g., top 30% Recommended, top 70% Good, others Average).

**Section sources**
- [saw.js](file://js/saw.js)

### Algorithm Limitations and Assumptions
- Assumptions:
  - Criterion types are known (Benefit/Cost) and correctly labeled.
  - Weights sum to 100%.
  - Inputs are numeric and finite.
- Limitations:
  - Sensitive to scale differences; consider normalization or scaling for heterogeneous units.
  - Assumes linear importance; does not capture interactions or nonlinear preferences.
  - May favor high-volume metrics (e.g., followers) over quality metrics (e.g., engagement) if weights are skewed.
  - Not robust to outliers without preprocessing.

**Section sources**
- [saw.js](file://js/saw.js)
- [weight.js](file://js/weight.js)

### Integration with Storage and Real-Time Calculation
- Data sources:
  - Influencers: list of candidate alternatives.
  - Criteria: list with types and descriptions.
  - Weights: per-role weights dictionary.
  - Values: nested dictionary of alternative-criterion values.
  - History: array of previous calculations with timestamps and steps.
- Real-time calculation:
  - Calculation page triggers SAW.compute, renders intermediate matrices, and final ranking.
  - Ranking page loads latest history or allows manual recalculation.

**Section sources**
- [storage.js](file://js/storage.js)
- [ranking.js](file://js/ranking.js)
- [calculation.html](file://admin/calculation.html)
- [ranking.html](file://admin/ranking.html)

### Visualization of Intermediate Steps
- Decision Matrix:
  - Displayed as a table with rows for influencers and columns for criteria.
- Normalization Matrix:
  - Shows normalized values per criterion.
- Weighted Matrix:
  - Shows products of weights and normalized values.
- Preference Values:
  - Final Vi values rendered in the ranking table.

**Section sources**
- [ranking.js](file://js/ranking.js)
- [calculation.html](file://admin/calculation.html)

### Example Execution Paths
- Live calculation:
  - Triggered from the calculation page; SAW.compute returns steps; RankingModule renders matrices and ranking.
- Historical view:
  - RankingModule loads the latest history entry and renders matrices and ranking.
- Weights and values editing:
  - WeightsModule ensures 100% total; ValueModule persists edits on blur.

**Section sources**
- [ranking.js](file://js/ranking.js)
- [calculation.html](file://admin/calculation.html)
- [weight.js](file://js/weight.js)
- [value.js](file://js/value.js)

### Extensions to Other MCDM Methods
- Normalization variants:
  - Vector normalization, sum normalization, or z-score normalization.
- Aggregation methods:
  - Weighted Product (WP), TOPSIS, ELECTRE, PROMETHEE.
- Advanced ranking:
  - Incorporate uncertainty (e.g., fuzzy sets) or pairwise comparisons.
- Scalability:
  - Use Web Workers for large datasets; consider server-side computation for heavy workloads.

[No sources needed since this section provides general guidance]