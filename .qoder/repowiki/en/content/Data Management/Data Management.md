# Data Management

<cite>
**Referenced Files in This Document**
- [storage.js](file://js/storage.js)
- [influencer.js](file://js/influencer.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [saw.js](file://js/saw.js)
- [utils.js](file://js/utils.js)
- [main.js](file://js/main.js)
- [influencer.html](file://admin/influencer.html)
- [criteria.html](file://admin/criteria.html)
- [values.html](file://admin/values.html)
- [weights.html](file://admin/weights.html)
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
This document describes the centralized LocalStorage-based data management system used by the application. It focuses on the singleton Storage class, the data models for influencers, criteria, weights, and values, and the CRUD operations implemented across these entities. It also documents data initialization, synchronization patterns, validation helpers, and the SAW multi-criteria decision-making pipeline that consumes these datasets.

## Project Structure
The data management layer is organized around a central module that persists data in LocalStorage and exposes a unified CRUD interface. Domain-specific modules manage UI and business logic for each dataset while delegating persistence to the Storage singleton.

```mermaid
graph TB
subgraph "Persistence Layer"
Storage["Storage (singleton)<br/>LocalStorage-backed"]
end
subgraph "Domain Modules"
InfluencerMod["InfluencerModule<br/>CRUD + UI"]
CriteriaMod["CriteriaModule<br/>CRUD + UI"]
ValuesMod["ValueModule<br/>Editable Matrix + Auto-save"]
WeightsMod["WeightModule<br/>Sliders + Validation"]
SAW["SAW Calculator<br/>Normalization + Aggregation"]
end
Utils["Utilities<br/>Formatting, Icons, DOM helpers"]
InfluencerMod --> Storage
CriteriaMod --> Storage
ValuesMod --> Storage
WeightsMod --> Storage
SAW --> Storage
Utils --> InfluencerMod
Utils --> CriteriaMod
Utils --> ValuesMod
Utils --> WeightsMod
```

**Diagram sources**
- [storage.js:44-134](file://js/storage.js#L44-L134)
- [influencer.js:6-280](file://js/influencer.js#L6-L280)
- [criteria.js:6-113](file://js/criteria.js#L6-L113)
- [value.js:6-68](file://js/value.js#L6-L68)
- [weight.js:7-133](file://js/weight.js#L7-L133)
- [saw.js:4-125](file://js/saw.js#L4-L125)
- [utils.js:1-92](file://js/utils.js#L1-L92)

**Section sources**
- [storage.js:44-134](file://js/storage.js#L44-L134)
- [influencer.js:6-280](file://js/influencer.js#L6-L280)
- [criteria.js:6-113](file://js/criteria.js#L6-L113)
- [value.js:6-68](file://js/value.js#L6-L68)
- [weight.js:7-133](file://js/weight.js#L7-L133)
- [saw.js:4-125](file://js/saw.js#L4-L125)
- [utils.js:1-92](file://js/utils.js#L1-L92)

## Core Components
- Centralized Storage (Singleton):
  - Provides prefixed keys, initialization with dummy data, and CRUD operations for lists and key-value pairs.
  - Maintains auxiliary collections: activity logs, calculation history, and synchronized values matrices.
- Domain Modules:
  - InfluencerModule: manages influencers, filtering, sorting, pagination, and maintains a synchronized values matrix.
  - CriteriaModule: defines evaluation criteria with benefit/cost types and ensures default weights exist.
  - ValueModule: renders an editable matrix of alternative values per influencer and persists on blur.
  - WeightModule: manages per-role weights with slider controls, total validation, and persistence.
- SAW Calculator: performs normalization, weighting, aggregation, and ranking, saving results to history.

**Section sources**
- [storage.js:44-134](file://js/storage.js#L44-L134)
- [influencer.js:6-280](file://js/influencer.js#L6-L280)
- [criteria.js:6-113](file://js/criteria.js#L6-L113)
- [value.js:6-68](file://js/value.js#L6-L68)
- [weight.js:7-133](file://js/weight.js#L7-L133)
- [saw.js:4-125](file://js/saw.js#L4-L125)

## Architecture Overview
The system follows a layered architecture:
- UI pages define forms and tables for each domain.
- Domain modules orchestrate rendering and user interactions.
- Utility functions provide shared formatting, icons, and DOM helpers.
- The Storage singleton encapsulates persistence and initialization logic.
- The SAW module reads from Storage to compute rankings.

```mermaid
sequenceDiagram
participant UI as "Admin Page"
participant Module as "Domain Module"
participant Store as "Storage (singleton)"
participant LS as "LocalStorage"
UI->>Module : "User action (add/edit/delete/filter)"
Module->>Store : "CRUD operation"
Store->>LS : "set/get/update/delete"
LS-->>Store : "persisted data"
Store-->>Module : "updated data"
Module-->>UI : "rendered updates"
```

**Diagram sources**
- [storage.js:86-131](file://js/storage.js#L86-L131)
- [influencer.js:197-276](file://js/influencer.js#L197-L276)
- [criteria.js:78-110](file://js/criteria.js#L78-L110)
- [value.js:56-66](file://js/value.js#L56-L66)
- [weight.js:119-131](file://js/weight.js#L119-L131)

## Detailed Component Analysis

### Storage Singleton (Centralized Persistence)
- Responsibilities:
  - Prefixes keys to avoid collisions.
  - Initializes default datasets if missing.
  - CRUD operations for list-based entities.
  - Key-value setters/getters for non-list data.
  - Activity logging and calculation history management.
- Initialization logic seeds:
  - Influencers: a curated list with platform, follower counts, engagement, and metadata.
  - Criteria: benefit/cost definitions with codes and descriptions.
  - Weights: per-role default weights.
  - Values: matrix derived from influencers to keep alternative values synchronized.
  - Activity and history: audit trail and SAW computation records.
- CRUD patterns:
  - getAll returns empty arrays if missing.
  - getById supports flexible id fields.
  - create/update/delete operate on arrays stored under keys.
  - Activity keeps last N entries.

```mermaid
classDiagram
class Storage {
-string PREFIX
-initData() void
-_getKey(key) string
+get(key) any
+set(key, value) void
+getAll(key) any[]
+getById(key, id, idField) any
+create(key, item) void
+update(key, id, updatedItem, idField) void
+delete(key, id, idField) void
+logActivity(icon, text) void
}
```

**Diagram sources**
- [storage.js:44-134](file://js/storage.js#L44-L134)

**Section sources**
- [storage.js:6-84](file://js/storage.js#L6-L84)
- [storage.js:86-131](file://js/storage.js#L86-L131)

### Influencer Data Model and CRUD
- Data model attributes:
  - id, name, username, platform, followers, category, engagement, targetAudience, postingFreq, history, picture.
- CRUD operations:
  - Create: adds new influencer and initializes corresponding values matrix entries.
  - Update: modifies influencer and synchronizes followers into values matrix.
  - Delete: removes influencer and prunes values matrix rows.
- UI integration:
  - Filtering by name/username, platform, and category.
  - Sorting by column with toggle direction.
  - Pagination with previous/next controls.
  - Modal-based add/edit form with auto-generated IDs.

```mermaid
sequenceDiagram
participant UI as "Influencer Page"
participant IM as "InfluencerModule"
participant Store as "Storage"
participant VM as "Values Matrix"
UI->>IM : "Submit form"
IM->>Store : "create('influencers', item)"
IM->>VM : "initialize values for new influencer"
IM->>Store : "set('values', VM)"
Store-->>IM : "ack"
IM-->>UI : "refresh table"
```

**Diagram sources**
- [influencer.js:197-254](file://js/influencer.js#L197-L254)
- [storage.js:103-122](file://js/storage.js#L103-L122)

**Section sources**
- [influencer.js:6-280](file://js/influencer.js#L6-L280)
- [influencer.html:1-129](file://admin/influencer.html#L1-L129)

### Criteria Data Model and CRUD
- Data model attributes:
  - code (unique), name, description, type (Benefit/Cost).
- CRUD operations:
  - Create: adds criteria and initializes default weights for both roles.
  - Update: edits existing criteria by code.
- UI integration:
  - Read-only code during editing to preserve uniqueness.
  - Automatic default weight assignment on creation.

```mermaid
sequenceDiagram
participant UI as "Criteria Page"
participant CM as "CriteriaModule"
participant Store as "Storage"
UI->>CM : "Submit form"
CM->>Store : "create('criteria', item)"
CM->>Store : "set('weights', updated)"
Store-->>CM : "ack"
CM-->>UI : "refresh table"
```

**Diagram sources**
- [criteria.js:78-107](file://js/criteria.js#L78-L107)
- [storage.js:103-122](file://js/storage.js#L103-L122)

**Section sources**
- [criteria.js:6-113](file://js/criteria.js#L6-L113)
- [criteria.html:1-96](file://admin/criteria.html#L1-L96)

### Values Matrix (Alternative Values)
- Data model:
  - Nested object: { influencerId: { criterionCode: value } }.
- Operations:
  - Render editable matrix with per-cell inputs.
  - Auto-save on blur with minimal validation.
- Synchronization:
  - Influencer creation/deletion updates the matrix accordingly.

```mermaid
flowchart TD
Start(["Open Values Page"]) --> Load["Load influencers, criteria, values"]
Load --> Render["Render table headers and rows"]
Render --> Edit["User edits cell"]
Edit --> Save["On blur: parse number, update values"]
Save --> Persist["Persist to Storage"]
Persist --> Toast["Show success toast"]
Toast --> End(["Done"])
```

**Diagram sources**
- [value.js:11-66](file://js/value.js#L11-L66)
- [storage.js:86-93](file://js/storage.js#L86-L93)

**Section sources**
- [value.js:6-68](file://js/value.js#L6-L68)
- [values.html:1-52](file://admin/values.html#L1-L52)

### Weights (Per-Role Criterion Weights)
- Data model:
  - weights: { role: { criterionCode: percentage } }.
- Operations:
  - Sliders and numeric inputs keep values in sync.
  - Total computed and enforced to equal 100%.
  - Save validates total and persists to Storage.
- Role-awareness:
  - Loads weights for current user role and ensures all criteria have entries.

```mermaid
sequenceDiagram
participant UI as "Weights Page"
participant WM as "WeightModule"
participant Store as "Storage"
UI->>WM : "Adjust slider/number"
WM->>WM : "updateWeight(code, value)"
WM->>WM : "updateTotal()"
UI->>WM : "Click Save"
WM->>Store : "set('weights', updated)"
Store-->>WM : "ack"
WM-->>UI : "Toast success"
```

**Diagram sources**
- [weight.js:74-131](file://js/weight.js#L74-L131)
- [storage.js:119-131](file://js/storage.js#L119-L131)

**Section sources**
- [weight.js:7-133](file://js/weight.js#L7-L133)
- [weights.html:1-61](file://admin/weights.html#L1-L61)

### SAW Multi-Criteria Ranking Pipeline
- Inputs:
  - influencers, criteria, weights (per role), values matrix.
- Steps:
  - Build decision matrix from values.
  - Normalize per criterion (benefit vs cost).
  - Apply weights (convert percent to proportion).
  - Sum weighted normalized scores.
  - Rank descending and assign status tiers.
  - Save computation to history.
- Outputs:
  - Ranking list with rank, score, status, and influencer metadata.

```mermaid
flowchart TD
A["Inputs: influencers, criteria, weights, values"] --> B["Build Decision Matrix"]
B --> C["Compute Extrema per Criterion"]
C --> D["Normalize (Benefit/Cost)"]
D --> E["Multiply by Weights"]
E --> F["Sum Scores (Vi)"]
F --> G["Sort Descending"]
G --> H["Assign Ranks & Status"]
H --> I["Save to History"]
I --> J["Return Results"]
```

**Diagram sources**
- [saw.js:16-123](file://js/saw.js#L16-L123)

**Section sources**
- [saw.js:4-125](file://js/saw.js#L4-L125)

### Utility Functions and Shared Helpers
- Formatting:
  - formatNumber: scales numbers to K/M with one decimal.
  - formatPercent: appends % to numeric values.
  - formatDate: localized date/time formatting.
- UI:
  - Icons: inline SVGs for consistent UI.
  - el: lightweight DOM element creation.
- Debounce: throttles expensive operations.

**Section sources**
- [utils.js:31-92](file://js/utils.js#L31-L92)

## Dependency Analysis
- Coupling:
  - Domain modules depend on Storage for persistence.
  - SAW depends on Storage for inputs and history.
  - Utilities are consumed by UI modules for formatting and DOM helpers.
- Cohesion:
  - Storage encapsulates persistence concerns; modules focus on UI and business logic.
- External dependencies:
  - LocalStorage is the only external persistence mechanism.
- Circular dependencies:
  - None observed among modules; Storage is a leaf dependency.

```mermaid
graph LR
Storage["Storage"] --> Influencer["InfluencerModule"]
Storage --> Criteria["CriteriaModule"]
Storage --> Values["ValueModule"]
Storage --> Weights["WeightModule"]
Storage --> SAW["SAW"]
Utils["Utils"] --> Influencer
Utils --> Criteria
Utils --> Values
Utils --> Weights
```

**Diagram sources**
- [storage.js:44-134](file://js/storage.js#L44-L134)
- [influencer.js:6-280](file://js/influencer.js#L6-L280)
- [criteria.js:6-113](file://js/criteria.js#L6-L113)
- [value.js:6-68](file://js/value.js#L6-L68)
- [weight.js:7-133](file://js/weight.js#L7-L133)
- [saw.js:4-125](file://js/saw.js#L4-L125)
- [utils.js:1-92](file://js/utils.js#L1-L92)

**Section sources**
- [storage.js:44-134](file://js/storage.js#L44-L134)
- [influencer.js:6-280](file://js/influencer.js#L6-L280)
- [criteria.js:6-113](file://js/criteria.js#L6-L113)
- [value.js:6-68](file://js/value.js#L6-L68)
- [weight.js:7-133](file://js/weight.js#L7-L133)
- [saw.js:4-125](file://js/saw.js#L4-L125)
- [utils.js:1-92](file://js/utils.js#L1-L92)

## Performance Considerations
- LocalStorage overhead:
  - All reads/writes serialize/deserialize JSON; batch operations where possible.
  - Values matrix updates on blur minimize unnecessary writes.
- Computation complexity:
  - SAW normalization and aggregation scale with O(N × M) for N influencers and M criteria.
- UI responsiveness:
  - Debouncing filters and pagination reduce re-render churn.
- Recommendations:
  - Consider lazy loading for large datasets.
  - Debounce heavy computations (e.g., SAW) and show loading overlays.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Data not persisting:
  - Verify Storage keys and prefixes; ensure LocalStorage is enabled.
- Missing initial data:
  - Confirm initialization runs on first access; check prefix correctness.
- Weights not saving:
  - Ensure total equals 100%; the save button is disabled otherwise.
- Values not updating:
  - Confirm blur events trigger; check that inputs have correct data attributes.
- SAW returning null:
  - Ensure all datasets (influencers, criteria, weights, values) are present and populated.

**Section sources**
- [storage.js:51-84](file://js/storage.js#L51-L84)
- [weight.js:119-131](file://js/weight.js#L119-L131)
- [value.js:56-66](file://js/value.js#L56-L66)
- [saw.js:12-14](file://js/saw.js#L12-L14)

## Conclusion
The application employs a clean, centralized LocalStorage-based persistence layer with a singleton Storage class. Domain modules encapsulate UI and business logic while delegating persistence to Storage. The system includes robust initialization, synchronization between influencers and values, validation for weights, and a complete SAW ranking pipeline. Future enhancements could include structured validation, export/import, and migration strategies for evolving schemas.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Data Schema Definitions
- Influencers
  - Fields: id, name, username, platform, followers, category, engagement, targetAudience, postingFreq, history, picture.
  - CRUD: create, read (list and by id), update, delete.
- Criteria
  - Fields: code (unique), name, description, type (Benefit/Cost).
  - CRUD: create, read (list and by code), update.
- Weights
  - Structure: { role: { code: percentage } }.
  - Constraints: total equals 100% per role.
- Values
  - Structure: { influencerId: { code: value } }.
  - CRUD: read/write per cell; maintained automatically on influencer changes.
- Activity and History
  - Activity: recent actions with timestamps.
  - History: SAW computation records with steps and top result.

**Section sources**
- [storage.js:6-84](file://js/storage.js#L6-L84)
- [influencer.js:202-254](file://js/influencer.js#L202-L254)
- [criteria.js:83-107](file://js/criteria.js#L83-L107)
- [value.js:39-66](file://js/value.js#L39-L66)
- [weight.js:119-131](file://js/weight.js#L119-L131)
- [saw.js:16-123](file://js/saw.js#L16-L123)

### Data Initialization and Seeding
- On first access, Storage seeds:
  - Influencers: curated list with realistic metrics.
  - Criteria: benefit/cost definitions.
  - Weights: default per-role distribution.
  - Values: matrix derived from influencers.
  - Activity and History: placeholders.

**Section sources**
- [storage.js:51-84](file://js/storage.js#L51-L84)

### Data Validation and Constraint Enforcement
- Weights:
  - Enforced total equals 100%.
  - Save disabled until constraint satisfied.
- Values:
  - Numeric parsing with fallback to 0 on invalid input.
- Influencers:
  - Followers parsed as integers.
  - Defaults for engagement/targetAudience/postingFreq/history on creation.

**Section sources**
- [weight.js:119-131](file://js/weight.js#L119-L131)
- [value.js:56-66](file://js/value.js#L56-L66)
- [influencer.js:207-215](file://js/influencer.js#L207-L215)

### Data Integrity, Backup, and Migration
- Integrity:
  - Unique codes for criteria enforced by read-only editing.
  - Synchronized values ensure alternative values align with influencers.
- Backup:
  - LocalStorage snapshot can be exported manually via browser dev tools.
- Migration:
  - Future schema changes should be additive; introduce versioning in Storage and provide migration functions to transform older data.

[No sources needed since this section provides general guidance]