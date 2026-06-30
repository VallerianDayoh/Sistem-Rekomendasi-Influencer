# JavaScript Architecture

<cite>
**Referenced Files in This Document**
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [utils.js](file://js/utils.js)
- [dashboard.js](file://js/dashboard.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [saw.js](file://js/saw.js)
- [ranking.js](file://js/ranking.js)
- [login.html](file://login.html)
- [admin/dashboard.html](file://admin/dashboard.html)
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
10. [Appendices](#appendices)

## Introduction
This document describes the ES6 module-based architecture of the Influencer Recommendation System. The application follows a clean separation of concerns: a main orchestrator manages UI layout and user interactions, modules encapsulate domain logic (authentication, storage, SAW computation, UI rendering), and shared utilities provide cross-cutting helpers. The system uses localStorage for persistence, supports two roles (admin and UMKM), and exposes modular pages via ES6 imports in HTML.

## Project Structure
The project is organized by feature and role:
- Root pages: index, login
- Admin role pages: dashboard, influencer, criteria, weights, values, calculation, ranking
- UMKM role pages: dashboard, influencers, weights, recommendation, detail
- Shared JS modules under js/: main, auth, storage, utils, and feature modules
- Styles under css/, assets under assets/

```mermaid
graph TB
subgraph "Root Pages"
Login["login.html"]
Index["index.html"]
end
subgraph "Admin Pages"
AdDash["admin/dashboard.html"]
AdInf["admin/influencer.html"]
AdCri["admin/criteria.html"]
AdW["admin/weights.html"]
AdVal["admin/values.html"]
AdCalc["admin/calculation.html"]
AdRank["admin/ranking.html"]
end
subgraph "UMKM Pages"
UmDash["umkm/dashboard.html"]
UmInf["umkm/influencers.html"]
UmW["umkm/weights.html"]
UmRec["umkm/recommendation.html"]
UmDet["umkm/detail.html"]
end
subgraph "JS Modules"
Main["js/main.js"]
Auth["js/auth.js"]
Storage["js/storage.js"]
Utils["js/utils.js"]
DashMod["js/dashboard.js"]
CriMod["js/criteria.js"]
ValMod["js/value.js"]
WMod["js/weight.js"]
Saw["js/saw.js"]
RankMod["js/ranking.js"]
end
Login --> Auth
Login --> Main
AdDash --> Main
AdDash --> DashMod
UmRec --> Main
UmRec --> RankMod
Main --> Utils
Auth --> Storage
DashMod --> Storage
CriMod --> Storage
ValMod --> Storage
WMod --> Storage
RankMod --> Storage
RankMod --> Saw
Saw --> Storage
```

**Diagram sources**
- [login.html](file://login.html)
- [admin/dashboard.html](file://admin/dashboard.html)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [utils.js](file://js/utils.js)
- [dashboard.js](file://js/dashboard.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [saw.js](file://js/saw.js)
- [ranking.js](file://js/ranking.js)

**Section sources**
- [Project Overview.md](file://Brief/Project Overview.md)
- [login.html](file://login.html)
- [admin/dashboard.html](file://admin/dashboard.html)
- [umkm/recommendation.html](file://umkm/recommendation.html)

## Core Components
- Main orchestrator (UI shell, toast, loading, layout rendering)
- Authentication service (session management, role enforcement)
- Storage module (singleton wrapper around localStorage with CRUD and logging)
- Utility library (icons, formatting, DOM helpers, debouncing, avatar generation)
- Feature modules (dashboard, criteria, values, weights, SAW, ranking)
- Role-specific pages wired via ES6 module imports

Key patterns:
- Singleton pattern in storage module via exported instance
- Factory-style module exports (each module is a namespace object)
- Event-driven UI updates via DOM manipulation and module init routines
- Modular imports per page to initialize only required features

**Section sources**
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [utils.js](file://js/utils.js)
- [dashboard.js](file://js/dashboard.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [saw.js](file://js/saw.js)
- [ranking.js](file://js/ranking.js)

## Architecture Overview
The runtime architecture centers on ES6 modules loaded per page. The main orchestrator initializes the shell and navigation. Feature modules manage their own views and data via the storage module. The SAW module computes rankings and persists history. Authentication enforces role access and logs activity.

```mermaid
graph TB
Browser["Browser Runtime"]
Page["HTML Page (type=module)"]
ImportMain["import '../js/main.js'"]
ImportAuth["import { Auth } from '../js/auth.js'"]
ImportFeature["import { FeatureModule } from '../js/feature.js'"]
Browser --> Page
Page --> ImportMain
Page --> ImportAuth
Page --> ImportFeature
subgraph "Runtime Modules"
Main["App (main.js)"]
Auth["Auth (auth.js)"]
Storage["Storage (storage.js)"]
Utils["Utils (utils.js)"]
Feature["Feature Module (e.g., dashboard.js)"]
end
ImportMain --> Main
ImportAuth --> Auth
ImportFeature --> Feature
Feature --> Storage
Auth --> Storage
Main --> Utils
```

**Diagram sources**
- [login.html](file://login.html)
- [admin/dashboard.html](file://admin/dashboard.html)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [utils.js](file://js/utils.js)
- [dashboard.js](file://js/dashboard.js)

## Detailed Component Analysis

### Main Orchestrator (UI Shell)
Responsibilities:
- Initialize user session, toasts, loading overlay
- Render global nav, sidebar, page header
- Toggle sidebar behavior (mobile vs collapsed)
- Expose show/hide loading and toast helpers

Patterns:
- Module export of a single App namespace
- Deferred initialization based on DOM ready state
- Inline SVG icons injected via a shared icon registry

```mermaid
sequenceDiagram
participant Doc as "Document"
participant App as "App (main.js)"
participant Auth as "Auth (auth.js)"
participant Utils as "Utils (utils.js)"
Doc->>App : init()
App->>Auth : getCurrentUser()
App->>App : setupToasts()
App->>App : setupLoading()
App->>App : renderLayout()
App->>App : _renderGlobalNav()
App->>App : _renderSidebar()
App->>Utils : el(tag, className, text)
App->>Utils : Icons[...]
App->>Doc : attach listeners (sidebar toggle)
```

**Diagram sources**
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [utils.js](file://js/utils.js)

**Section sources**
- [main.js](file://js/main.js)

### Authentication Service
Responsibilities:
- Validate credentials and persist session in localStorage/sessionStorage
- Enforce role-based access and redirect unauthenticated users
- Log login/logout actions into activity feed

Patterns:
- Pure function-like module export
- Session key management with dual storage support
- Integration with storage module for audit trail

```mermaid
flowchart TD
Start(["login(email, password, remember)"]) --> Check["Validate credentials"]
Check --> |Valid| CreateUser["Create user object {email, role}"]
CreateUser --> Persist{"remember ?"}
Persist --> |Yes| LS["localStorage.setItem(SESSION_KEY)"]
Persist --> |No| SS["sessionStorage.setItem(SESSION_KEY)"]
LS --> LogAct["appStorage.logActivity('people', ...)"]
SS --> LogAct
LogAct --> ReturnOK["return {success: true, role}"]
Check --> |Invalid| ReturnErr["return {success: false, message}"]
```

**Diagram sources**
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)

**Section sources**
- [auth.js](file://js/auth.js)

### Storage Module (Singleton Pattern)
Responsibilities:
- Provide typed keys with a common prefix
- Initialize dummy data sets for influencers, criteria, weights, values, activity, history
- CRUD operations for lists and key-value pairs
- Activity logging with capped length

Singleton pattern:
- Exported instance ensures single storage manager across the app

```mermaid
classDiagram
class Storage {
-string PREFIX
-DUMMY_INFLUENCERS
-DUMMY_CRITERIA
-DUMMY_WEIGHTS
+constructor()
+initData() void
+get(key) any
+set(key, value) void
+getAll(key) array
+getById(key, id, idField) any
+create(key, item) void
+update(key, id, updatedItem, idField) void
+delete(key, id, idField) void
+logActivity(icon, text) void
}
class AppStorage {
<<instance>>
}
Storage <.. AppStorage : "new Storage()"
```

**Diagram sources**
- [storage.js](file://js/storage.js)

**Section sources**
- [storage.js](file://js/storage.js)

### Utility Library
Responsibilities:
- Inline SVG icon registry
- Formatting helpers (numbers, percentages, dates)
- DOM helpers (element creation)
- Debounce utility
- Avatar SVG generator

Usage:
- Modules import only what they need (named exports)
- Icons are reused across UI components

**Section sources**
- [utils.js](file://js/utils.js)

### Dashboard Module
Responsibilities:
- Role-aware rendering (admin vs UMKM)
- Stats counters with animation
- Activity feed and history list rendering
- Integration with storage and utils

Patterns:
- Feature module export with init() method
- Conditional rendering based on current user role

**Section sources**
- [dashboard.js](file://js/dashboard.js)

### Criteria Management Module
Responsibilities:
- CRUD for criteria with modal forms
- Automatic weight initialization for new criteria
- Real-time feedback via toasts

Patterns:
- Event delegation via DOM listeners
- Window-bound module reference for inline handlers

**Section sources**
- [criteria.js](file://js/criteria.js)

### Values Editor Module
Responsibilities:
- Editable matrix of influencer values per criterion
- Auto-save on blur
- Integration with storage for persistence

Patterns:
- Dynamic table rendering with editable cells
- Real-time persistence on user interaction

**Section sources**
- [value.js](file://js/value.js)

### Weights Configuration Module
Responsibilities:
- Slider and numeric input synchronization
- Real-time total computation and validation
- Save weights per role and log activity

Patterns:
- Dual-input controls bound to a single state
- Validation gate before saving

**Section sources**
- [weight.js](file://js/weight.js)

### SAW Computation Engine
Responsibilities:
- Complete SAW pipeline: decision matrix → normalization → weighted → preference → ranking
- Persists history with timestamps and top result
- Supports both admin and UMKM roles

Algorithm flow:

```mermaid
flowchart TD
Start(["calculate(role)"]) --> Load["Load influencers, criteria, weights, values"]
Load --> Steps["Initialize steps object"]
Steps --> Orig["Build originalData and decisionMatrix"]
Orig --> Norm["Compute extrema per criterion<br/>Normalize matrix"]
Norm --> Weighted["Multiply by normalized weights"]
Weighted --> Pref["Sum weighted scores per influencer"]
Pref --> Rank["Sort descending and assign status"]
Rank --> Save["Push to history and save"]
Save --> Done(["Return steps"])
```

**Diagram sources**
- [saw.js](file://js/saw.js)
- [storage.js](file://js/storage.js)

**Section sources**
- [saw.js](file://js/saw.js)

### Ranking Module
Responsibilities:
- Render final ranking table
- Admin calculation page: step-by-step matrices
- UMKM detail view: historical step visualization
- Print and loading overlays integration

Patterns:
- Module-level state for current result
- Window binding for inline handlers in static pages

**Section sources**
- [ranking.js](file://js/ranking.js)

## Dependency Analysis
High-level module dependencies:

```mermaid
graph LR
Utils["utils.js"] --> Main["main.js"]
Utils --> Dashboard["dashboard.js"]
Utils --> Criteria["criteria.js"]
Utils --> Value["value.js"]
Utils --> Weight["weight.js"]
Utils --> Ranking["ranking.js"]
Storage["storage.js"] --> Auth["auth.js"]
Storage --> Dashboard
Storage --> Criteria
Storage --> Value
Storage --> Weight
Storage --> Ranking
Storage --> Saw["saw.js"]
Auth --> Main
Main --> Dashboard
Ranking --> Saw
```

**Diagram sources**
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [utils.js](file://js/utils.js)
- [dashboard.js](file://js/dashboard.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [ranking.js](file://js/ranking.js)
- [saw.js](file://js/saw.js)

**Section sources**
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [utils.js](file://js/utils.js)
- [dashboard.js](file://js/dashboard.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [ranking.js](file://js/ranking.js)
- [saw.js](file://js/saw.js)

## Performance Considerations
- Debounce user interactions where appropriate (e.g., filters/search) to reduce re-renders.
- Batch DOM updates (e.g., building innerHTML fragments before inserting).
- Avoid unnecessary localStorage reads/writes; cache frequently accessed data per page lifecycle.
- Use requestAnimationFrame for smooth animations (already present in dashboard stats).
- Lazy-load heavy computations behind loading overlays to maintain responsiveness.

## Troubleshooting Guide
Common issues and remedies:
- Toasts not appearing: ensure the toast container is initialized before invoking the toast function.
- Sidebar toggle not working: verify DOM elements exist and listeners are attached after DOM ready.
- Empty ranking table: check that history exists or trigger a calculation; confirm storage keys are present.
- Weights not saving: ensure total equals 100%; validation disables save button until satisfied.
- Login failures: confirm credentials match expected values and session keys are persisted.

Debugging tips:
- Inspect localStorage keys prefixed with the storage prefix to verify data integrity.
- Temporarily enable console logging in modules to trace initialization order.
- Use browser devtools to verify ES6 module imports resolve correctly.

**Section sources**
- [main.js](file://js/main.js)
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [ranking.js](file://js/ranking.js)
- [weight.js](file://js/weight.js)

## Conclusion
The system employs a clean ES6 module architecture with strong separation of concerns. The main orchestrator coordinates UI, while feature modules encapsulate domain logic and persistence. The singleton storage module centralizes data access, and utilities provide reusable helpers. Role-based pages leverage modular imports to initialize only necessary components. This design supports maintainability, testability, and extensibility.

## Appendices

### Page-to-Module Mapping
- Login page: initializes App toast and handles login flow
- Admin Dashboard: initializes App shell and DashboardModule
- UMKM Recommendation: initializes App shell and RankingModule

**Section sources**
- [login.html](file://login.html)
- [admin/dashboard.html](file://admin/dashboard.html)
- [umkm/recommendation.html](file://umkm/recommendation.html)