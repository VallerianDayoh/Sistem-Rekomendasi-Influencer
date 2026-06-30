# Module System

<cite>
**Referenced Files in This Document**
- [main.js](file://js/main.js)
- [storage.js](file://js/storage.js)
- [utils.js](file://js/utils.js)
- [auth.js](file://js/auth.js)
- [dashboard.js](file://js/dashboard.js)
- [saw.js](file://js/saw.js)
- [ranking.js](file://js/ranking.js)
- [criteria.js](file://js/criteria.js)
- [influencer.js](file://js/influencer.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [calculation.html](file://admin/calculation.html)
- [login.html](file://login.html)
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
This document explains the ES6 module system used in the application. It covers import/export patterns, module organization, the orchestrator pattern in main.js, the singleton pattern in storage.js, and the utility module structure. It also documents module dependencies, circular dependency handling, initialization order, error handling across module boundaries, and best practices for module organization and naming.

## Project Structure
The application is a client-side single-page application using ES6 modules. Modules live under js/, while pages live under admin/ and the root. Pages import modules via script type="module" and initialize functionality per page.

```mermaid
graph TB
subgraph "Pages"
L["login.html"]
C["admin/calculation.html"]
end
subgraph "Modules (js/)"
M["main.js"]
A["auth.js"]
S["storage.js"]
U["utils.js"]
D["dashboard.js"]
CR["criteria.js"]
I["influencer.js"]
V["value.js"]
W["weight.js"]
R["ranking.js"]
SA["saw.js"]
end
L --> |"type=module"| A
L --> |"type=module"| M
C --> |"type=module"| M
C --> |"type=module"| A
C --> |"type=module"| R
A --> S
M --> A
M --> U
D --> A
D --> S
D --> U
CR --> S
CR --> M
CR --> U
I --> S
I --> M
I --> U
V --> S
V --> M
V --> U
W --> S
W --> A
W --> M
W --> U
R --> S
R --> M
R --> U
R --> SA
SA --> S
```

**Diagram sources**
- [login.html:70-104](file://login.html#L70-L104)
- [calculation.html:83-89](file://admin/calculation.html#L83-L89)
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [criteria.js:1-113](file://js/criteria.js#L1-L113)
- [influencer.js:1-280](file://js/influencer.js#L1-L280)
- [value.js:1-68](file://js/value.js#L1-L68)
- [weight.js:1-133](file://js/weight.js#L1-L133)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)

**Section sources**
- [login.html:1-107](file://login.html#L1-L107)
- [calculation.html:1-92](file://admin/calculation.html#L1-L92)
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [criteria.js:1-113](file://js/criteria.js#L1-L113)
- [influencer.js:1-280](file://js/influencer.js#L1-L280)
- [value.js:1-68](file://js/value.js#L1-L68)
- [weight.js:1-133](file://js/weight.js#L1-L133)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)

## Core Components
- Orchestrator (main.js): Initializes UI layout, toasts, loading overlay, and navigation. It checks DOM readiness and initializes on load.
- Singleton (storage.js): Provides a localStorage-backed data layer with CRUD helpers and activity logging. Exports a singleton instance.
- Utilities (utils.js): Provides icons, formatting, debouncing, avatar generation, and DOM helpers.
- Authentication (auth.js): Handles login/logout, session persistence, and route guards.
- Feature modules: dashboard.js, criteria.js, influencer.js, value.js, weight.js, ranking.js, saw.js encapsulate page logic and domain operations.

Key import/export patterns:
- Named exports for constants/functions/classes (e.g., Icons, formatNumber, debounce, el).
- Default-style export of a singleton instance (appStorage).
- Namespace-like exports for orchestrators (App) and functional objects (Auth, SAW, DashboardModule, etc.).

**Section sources**
- [main.js:1-198](file://js/main.js#L1-L198)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [criteria.js:1-113](file://js/criteria.js#L1-L113)
- [influencer.js:1-280](file://js/influencer.js#L1-L280)
- [value.js:1-68](file://js/value.js#L1-L68)
- [weight.js:1-133](file://js/weight.js#L1-L133)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)

## Architecture Overview
The runtime architecture follows a page-per-module model:
- Pages import modules via ES modules.
- main.js orchestrates UI and navigation.
- auth.js manages sessions and redirects.
- storage.js centralizes data access and persistence.
- Feature modules depend on storage.js and utilities.
- ranking.js depends on saw.js for computations.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Page as "Page Script (type=module)"
participant Main as "main.js"
participant Auth as "auth.js"
participant Store as "storage.js"
participant Utils as "utils.js"
Browser->>Page : Load HTML
Page->>Main : import App
Page->>Auth : import Auth
Page->>Auth : Auth.requireAuth(...)
Auth->>Store : read session
Store-->>Auth : user or null
Auth-->>Page : redirect or continue
Page->>Main : App.init()
Main->>Utils : Icons, el
Main->>Auth : getCurrentUser()
Main->>Main : renderLayout()
```

**Diagram sources**
- [login.html:70-104](file://login.html#L70-L104)
- [calculation.html:83-89](file://admin/calculation.html#L83-L89)
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [utils.js:1-92](file://js/utils.js#L1-L92)

## Detailed Component Analysis

### Orchestrator Pattern in main.js
- Purpose: Central UI orchestrator that sets up toasts, loading overlay, and navigational UI.
- Initialization: Checks document.readyState and initializes immediately or on DOMContentLoaded.
- Navigation: Renders global nav and sidebar based on user role and current page.
- Inter-module communication: Uses App.showToast and App.showLoading/HideLoading; relies on Auth for user state.

```mermaid
flowchart TD
Start(["DOMContentLoaded or Ready"]) --> Init["App.init()"]
Init --> GetUser["Auth.getCurrentUser()"]
Init --> SetupToast["Setup toast container"]
Init --> SetupLoading["Setup loading overlay"]
Init --> RenderLayout["Render global nav, sidebar, header"]
RenderLayout --> Toggle["Setup sidebar toggle behavior"]
GetUser --> Done(["Ready"])
SetupToast --> Done
SetupLoading --> Done
Toggle --> Done
```

**Diagram sources**
- [main.js:8-58](file://js/main.js#L8-L58)

**Section sources**
- [main.js:1-198](file://js/main.js#L1-L198)

### Singleton Pattern in storage.js
- Purpose: Provide a single Storage instance with prefixed keys and CRUD helpers.
- Data initialization: Ensures initial datasets for influencers, criteria, weights, values, activity, and history.
- Logging: Maintains an activity log with icon and text entries.
- Export: Exports appStorage as a singleton.

```mermaid
classDiagram
class Storage {
+constructor()
+initData() void
+get(key) any
+set(key, value) void
+getAll(key) any[]
+getById(key, id, idField) any
+create(key, item) void
+update(key, id, updatedItem, idField) void
+delete(key, id, idField) void
+logActivity(icon, text) void
-_getKey(key) string
}
class AppStorage {
<<singleton>>
+instance Storage
}
AppStorage --> Storage : "instantiates"
```

**Diagram sources**
- [storage.js:44-131](file://js/storage.js#L44-L131)

**Section sources**
- [storage.js:1-134](file://js/storage.js#L1-L134)

### Utility Module Structure (utils.js)
- Icons: Inline SVG strings for UI icons.
- Formatters: Number, percent, and date formatting helpers.
- Utilities: Debounce and avatar SVG generation.
- DOM helpers: Element creation helper.

```mermaid
graph LR
U["utils.js"] --> Icons["Icons (named export)"]
U --> Format["Formatting (named exports)"]
U --> Util["Utilities (named exports)"]
U --> El["DOM helpers (named exports)"]
```

**Diagram sources**
- [utils.js:1-92](file://js/utils.js#L1-L92)

**Section sources**
- [utils.js:1-92](file://js/utils.js#L1-L92)

### Authentication Module (auth.js)
- Login/logout with localStorage/sessionStorage support.
- getCurrentUser and requireAuth for route protection.
- Integrates with storage.js to log activity on login/logout.

```mermaid
sequenceDiagram
participant Page as "Page Script"
participant Auth as "auth.js"
participant Store as "storage.js"
Page->>Auth : login(email, password, remember)
Auth->>Store : write session
Auth->>Store : logActivity("people", text)
Auth-->>Page : {success, role}
Page->>Auth : logout()
Auth->>Store : remove session
Auth->>Store : logActivity("logout", text)
Auth-->>Page : redirect
```

**Diagram sources**
- [auth.js:6-57](file://js/auth.js#L6-L57)
- [storage.js:125-130](file://js/storage.js#L125-L130)

**Section sources**
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)

### Feature Modules and Orchestration
- dashboard.js: Role-aware statistics and activity rendering.
- criteria.js: CRUD for criteria; updates weights and triggers UI via App.showToast.
- influencer.js: Search, filter, sort, pagination, and SAW values initialization.
- value.js: Editable values matrix persisted to storage.
- weight.js: Role-aware weight sliders with total validation.
- ranking.js: SAW computation orchestration and step-by-step rendering.
- saw.js: Core SAW algorithm returning steps and saving to history.

```mermaid
graph TB
D["dashboard.js"] --> S["storage.js"]
D --> A["auth.js"]
D --> U["utils.js"]
CR["criteria.js"] --> S
CR --> M["main.js"]
CR --> U
I["influencer.js"] --> S
I --> M
I --> U
V["value.js"] --> S
V --> M
V --> U
W["weight.js"] --> S
W --> A
W --> M
W --> U
R["ranking.js"] --> S
R --> M
R --> U
R --> SA["saw.js"]
SA --> S
```

**Diagram sources**
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [criteria.js:1-113](file://js/criteria.js#L1-L113)
- [influencer.js:1-280](file://js/influencer.js#L1-L280)
- [value.js:1-68](file://js/value.js#L1-L68)
- [weight.js:1-133](file://js/weight.js#L1-L133)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [main.js:1-198](file://js/main.js#L1-L198)
- [utils.js:1-92](file://js/utils.js#L1-L92)

**Section sources**
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [criteria.js:1-113](file://js/criteria.js#L1-L113)
- [influencer.js:1-280](file://js/influencer.js#L1-L280)
- [value.js:1-68](file://js/value.js#L1-L68)
- [weight.js:1-133](file://js/weight.js#L1-L133)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)

## Dependency Analysis
- Direct dependencies:
  - main.js depends on auth.js and utils.js.
  - auth.js depends on storage.js.
  - ranking.js depends on saw.js, storage.js, main.js, utils.js.
  - saw.js depends on storage.js.
  - dashboard.js, criteria.js, influencer.js, value.js, weight.js depend on storage.js and/or main.js and/or utils.js.
- Circular dependency handling:
  - No circular imports detected among the analyzed modules. Each module imports from others but none re-import back transitively in a cycle.
- Initialization order:
  - Pages import main.js and auth.js early to initialize UI and auth guards.
  - Feature modules initialize after auth checks and optional SAW calculations.

```mermaid
graph LR
M["main.js"] --> A["auth.js"]
M --> U["utils.js"]
A --> S["storage.js"]
R["ranking.js"] --> SA["saw.js"]
R --> S
R --> M
R --> U
SA --> S
D["dashboard.js"] --> S
D --> A
D --> U
CR["criteria.js"] --> S
CR --> M
CR --> U
I["influencer.js"] --> S
I --> M
I --> U
V["value.js"] --> S
V --> M
V --> U
W["weight.js"] --> S
W --> A
W --> M
W --> U
```

**Diagram sources**
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [criteria.js:1-113](file://js/criteria.js#L1-L113)
- [influencer.js:1-280](file://js/influencer.js#L1-L280)
- [value.js:1-68](file://js/value.js#L1-L68)
- [weight.js:1-133](file://js/weight.js#L1-L133)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)

**Section sources**
- [main.js:1-198](file://js/main.js#L1-L198)
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [utils.js:1-92](file://js/utils.js#L1-L92)
- [dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [criteria.js:1-113](file://js/criteria.js#L1-L113)
- [influencer.js:1-280](file://js/influencer.js#L1-L280)
- [value.js:1-68](file://js/value.js#L1-L68)
- [weight.js:1-133](file://js/weight.js#L1-L133)
- [ranking.js:1-159](file://js/ranking.js#L1-L159)
- [saw.js:1-125](file://js/saw.js#L1-L125)

## Performance Considerations
- Debounce: Use utils.debounce for search/filter inputs to reduce re-render churn.
- RequestAnimationFrame counters: dashboard.js animates stat counters efficiently.
- LocalStorage I/O: Batch writes where possible; storage.js already batches per key.
- Lazy initialization: Feature modules initialize only when needed (e.g., ranking.js can load from history).

## Troubleshooting Guide
Common issues and remedies:
- Module not found errors:
  - Ensure import paths are correct relative to the importing module.
  - Verify file extensions (.js) are included in import specifiers.
- Circular dependency warnings:
  - Avoid importing modules that import back. Restructure dependencies so that shared modules (like storage.js) are leaf dependencies.
- Initialization timing:
  - main.js checks document.readyState; ensure scripts are placed appropriately in pages to avoid race conditions.
- Session and routing:
  - auth.requireAuth redirects unauthenticated users; confirm SESSION_KEY consistency and that storage is initialized.
- Toasts and overlays:
  - Ensure containers exist in the DOM before calling App.showToast/App.showLoading/App.hideLoading.

**Section sources**
- [main.js:191-198](file://js/main.js#L191-L198)
- [auth.js:45-56](file://js/auth.js#L45-L56)
- [storage.js:1-134](file://js/storage.js#L1-L134)

## Conclusion
The application employs a clean ES6 module architecture:
- main.js orchestrates UI and navigation.
- storage.js acts as a singleton data service.
- utils.js centralizes shared utilities.
- auth.js handles session and routing.
- Feature modules encapsulate page logic and depend on shared services.
Dependencies are acyclic and well-scoped. Following the documented patterns ensures maintainable, testable, and debuggable code.