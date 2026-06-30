# Getting Started

<cite>
**Referenced Files in This Document**
- [index.html](file://index.html)
- [login.html](file://login.html)
- [admin/dashboard.html](file://admin/dashboard.html)
- [umkm/dashboard.html](file://umkm/dashboard.html)
- [admin/influencer.html](file://admin/influencer.html)
- [umkm/recommendation.html](file://umkm/recommendation.html)
- [js/auth.js](file://js/auth.js)
- [js/main.js](file://js/main.js)
- [js/dashboard.js](file://js/dashboard.js)
- [js/storage.js](file://js/storage.js)
- [js/ranking.js](file://js/ranking.js)
- [js/saw.js](file://js/saw.js)
- [js/utils.js](file://js/utils.js)
- [css/global.css](file://css/global.css)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Prerequisites](#prerequisites)
3. [Local Setup](#local-setup)
4. [First-Time User Guide](#first-time-user-guide)
5. [Roles and Access Levels](#roles-and-access-levels)
6. [Basic System Usage Walkthrough](#basic-system-usage-walkthrough)
7. [Architecture Overview](#architecture-overview)
8. [Detailed Component Analysis](#detailed-component-analysis)
9. [Dependency Analysis](#dependency-analysis)
10. [Performance Considerations](#performance-considerations)
11. [Troubleshooting Guide](#troubleshooting-guide)
12. [Browser Compatibility](#browser-compatibility)
13. [Conclusion](#conclusion)

## Introduction
Welcome to the Influencer Recommendation System powered by the Simple Additive Weighting (SAW) method. This system helps UMKM partners discover the best influencers for marketing campaigns by providing transparent, reproducible rankings based on configurable criteria and weights. Administrators manage influencers, criteria, and default weights, while UMKM users configure their own priorities and generate recommendations instantly.

## Prerequisites
- Basic understanding of:
  - HTML: structure, forms, links, and attributes
  - CSS: selectors, classes, and applying styles
  - JavaScript: functions, event listeners, and module imports
- A modern web browser (Chrome, Edge, Firefox, Safari)
- No server installation required; open the HTML files directly in your browser

## Local Setup
- Download or clone the repository to your computer
- Open the project folder in your file explorer
- Launch the application by opening [index.html](file://index.html) in your browser
- Alternatively, open [login.html](file://login.html) directly to start the authentication flow

No build tools, package managers, or backend servers are required. The system runs entirely client-side using vanilla JavaScript modules and localStorage for persistence.

## First-Time User Guide
- Landing page highlights:
  - The homepage introduces the SAW algorithm and invites you to sign in
  - See a live chart example illustrating how rankings are computed
- Sign in:
  - Visit [login.html](file://login.html)
  - Use the built-in credentials:
    - Admin: admin@influencer.id / admin123
    - UMKM: umkm@influencer.id / umkm123
  - Optionally check “Remember me” to stay signed in until you log out
- After logging in:
  - Admins land on the Admin Dashboard
  - UMKM users land on the UMKM Dashboard

**Section sources**
- [index.html:107-124](file://index.html#L107-L124)
- [login.html:45-67](file://login.html#L45-L67)
- [login.html:78-81](file://login.html#L78-L81)
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [umkm/dashboard.html:180-188](file://umkm/dashboard.html#L180-L188)

## Roles and Access Levels
- Admin
  - Responsibilities: manage influencers, define criteria, set default weights, input alternative values, run calculations, and view final rankings
  - Accessible pages: Admin Dashboard, Influencer Management, Criteria, Weights, Alternative Values, Calculation, Ranking
- UMKM
  - Responsibilities: configure campaign-specific weights, generate recommendations, review rankings, and inspect step-by-step calculations
  - Accessible pages: UMKM Dashboard, Influencer database, Weights, Recommendations, Detail

Access is enforced via role checks on protected pages. Attempting to access another role’s pages redirects you appropriately.

**Section sources**
- [js/auth.js:45-56](file://js/auth.js#L45-L56)
- [js/main.js:92-113](file://js/main.js#L92-L113)
- [admin/dashboard.html:179](file://admin/dashboard.html#L179)
- [umkm/dashboard.html:187](file://umkm/dashboard.html#L187)

## Basic System Usage Walkthrough
- Admin tasks
  - Explore data
    - Go to Influencer Management to browse, search, and filter influencers
  - Configure criteria and weights
    - Define evaluation criteria and set default weights for Admin
  - Run calculations
    - Navigate to Calculation to execute SAW and view step-by-step matrices
  - Review results
    - View final rankings on the Ranking page
- UMKM tasks
  - Configure priorities
    - Adjust weights to match your campaign goals
  - Generate recommendations
    - Run a recommendation to compute rankings based on your weights
  - Inspect transparency
    - View the full ranking and detailed per-step matrices

Beginner-friendly quick actions are available on each dashboard to guide you to the most common tasks.

**Section sources**
- [admin/dashboard.html:95-145](file://admin/dashboard.html#L95-L145)
- [umkm/dashboard.html:129-162](file://umkm/dashboard.html#L129-L162)
- [admin/influencer.html:24-70](file://admin/influencer.html#L24-L70)
- [umkm/recommendation.html:26-42](file://umkm/recommendation.html#L26-L42)

## Architecture Overview
High-level flow:
- Authentication validates credentials and stores a session in localStorage/sessionStorage
- Layout rendering injects a global navigation and sidebar into each page
- Role-aware dashboards initialize statistics and lists
- Recommendation engine computes rankings and persists results to history

```mermaid
graph TB
A["index.html"] --> B["login.html"]
B --> C["Admin Dashboard"]
B --> D["UMKM Dashboard"]
C --> E["Admin Pages<br/>Influencer, Criteria, Weights, Values, Calculation, Ranking"]
D --> F["UMKM Pages<br/>Influencers, Weights, Recommendation, Detail"]
subgraph "Runtime Modules"
G["auth.js"]
H["main.js"]
I["dashboard.js"]
J["storage.js"]
K["ranking.js"]
L["saw.js"]
M["utils.js"]
end
B --> G
C --> H
D --> H
H --> I
I --> J
I --> K
K --> L
L --> J
H --> M
```

**Diagram sources**
- [login.html:70-104](file://login.html#L70-L104)
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [umkm/dashboard.html:180-188](file://umkm/dashboard.html#L180-L188)
- [js/auth.js:1-58](file://js/auth.js#L1-58)
- [js/main.js:1-198](file://js/main.js#L1-198)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-152)
- [js/storage.js:1-134](file://js/storage.js#L1-134)
- [js/ranking.js:1-159](file://js/ranking.js#L1-159)
- [js/saw.js:1-125](file://js/saw.js#L1-125)
- [js/utils.js:1-92](file://js/utils.js#L1-92)

## Detailed Component Analysis

### Authentication and Session Management
- Login simulates a network delay, then validates credentials and persists a session
- Require-auth guards redirect unauthenticated users or enforce role-specific access
- Logout clears sessions and navigates back to the login page

```mermaid
sequenceDiagram
participant U as "User"
participant L as "login.html"
participant A as "auth.js"
participant D as "Dashboard Page"
U->>L : Submit email/password
L->>L : Simulate network delay
L->>A : login(email, password, remember)
A-->>L : {success, role} or {success : false, message}
alt Success
L->>D : Redirect to role dashboard
else Failure
L-->>U : Show toast error
end
```

**Diagram sources**
- [login.html:83-103](file://login.html#L83-L103)
- [js/auth.js:7-26](file://js/auth.js#L7-L26)

**Section sources**
- [login.html:78-103](file://login.html#L78-L103)
- [js/auth.js:28-56](file://js/auth.js#L28-L56)

### Layout Rendering and Navigation
- Global navigation and sidebar are rendered consistently across pages
- Sidebar adapts to the current role and highlights the active page
- Mobile-friendly sidebar toggle with overlay

```mermaid
flowchart TD
Start(["Page Load"]) --> Init["App.init()"]
Init --> RenderNav["Render Global Nav"]
Init --> RenderSidebar["Render Sidebar Items"]
RenderSidebar --> Active{"Active Link?"}
Active --> |Yes| MarkActive["Add 'active' class"]
Active --> |No| Continue["No change"]
RenderNav --> End(["Ready"])
RenderSidebar --> End
```

**Diagram sources**
- [js/main.js:8-58](file://js/main.js#L8-L58)
- [js/main.js:115-148](file://js/main.js#L115-L148)
- [js/main.js:157-188](file://js/main.js#L157-L188)

**Section sources**
- [js/main.js:92-113](file://js/main.js#L92-L113)
- [js/main.js:115-148](file://js/main.js#L115-L148)

### Dashboard Initialization and Data Presentation
- Admin dashboard shows stats, recent activity, and top influencer
- UMKM dashboard shows top recommendation highlight and history list
- Count animations and formatted numbers improve readability

```mermaid
sequenceDiagram
participant P as "Dashboard Page"
participant DM as "dashboard.js"
participant ST as "storage.js"
participant UT as "utils.js"
P->>DM : init()
DM->>ST : getAll('influencers'|'criteria'|'history')
DM->>UT : formatNumber()
DM-->>P : Render stats, activity, history
```

**Diagram sources**
- [js/dashboard.js:9-78](file://js/dashboard.js#L9-L78)
- [js/dashboard.js:206-214](file://js/dashboard.js#L206-L214)
- [js/utils.js:32-46](file://js/utils.js#L32-L46)

**Section sources**
- [admin/dashboard.html:77-167](file://admin/dashboard.html#L77-L167)
- [umkm/dashboard.html:98-172](file://umkm/dashboard.html#L98-L172)
- [js/dashboard.js:20-78](file://js/dashboard.js#L20-L78)

### Recommendation Engine (SAW)
- Computes decision matrix, normalization, weighted matrix, preference values, and ranking
- Persists results to history with timestamps and top result metadata
- Provides step-by-step rendering for transparency

```mermaid
flowchart TD
S["Start SAW.calculate(role)"] --> D["Load influencers, criteria, weights, values"]
D --> M["Build Decision Matrix"]
M --> N["Normalize (Rij)"]
N --> W["Weighted Matrix (Wj*Rij)"]
W --> V["Preference Values (Vi)"]
V --> R["Rank Influencers"]
R --> H["Save to history"]
H --> E["Return steps and ranking"]
```

**Diagram sources**
- [js/saw.js:5-123](file://js/saw.js#L5-L123)
- [js/ranking.js:11-26](file://js/ranking.js#L11-L26)

**Section sources**
- [js/saw.js:16-123](file://js/saw.js#L16-L123)
- [js/ranking.js:71-89](file://js/ranking.js#L71-L89)

### Data Persistence and Defaults
- Initializes dummy data for influencers, criteria, weights, values, activity, and history
- Provides CRUD helpers for lists and activity logs

```mermaid
classDiagram
class Storage {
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
}
Storage <.. appStorage : "instance"
```

**Diagram sources**
- [js/storage.js:44-134](file://js/storage.js#L44-L134)

**Section sources**
- [js/storage.js:51-84](file://js/storage.js#L51-L84)
- [js/storage.js:95-130](file://js/storage.js#L95-L130)

## Dependency Analysis
Key runtime dependencies:
- Pages depend on main layout and auth modules
- Dashboards depend on storage and ranking modules
- Ranking depends on SAW and storage
- Utilities provide shared helpers for icons, formatting, and DOM helpers

```mermaid
graph LR
subgraph "Pages"
A1["admin/dashboard.html"]
A2["umkm/dashboard.html"]
A3["admin/influencer.html"]
A4["umkm/recommendation.html"]
end
subgraph "Modules"
M1["js/main.js"]
M2["js/auth.js"]
M3["js/dashboard.js"]
M4["js/storage.js"]
M5["js/ranking.js"]
M6["js/saw.js"]
M7["js/utils.js"]
end
A1 --> M1
A2 --> M1
A3 --> M1
A4 --> M1
A1 --> M2
A2 --> M2
A1 --> M3
A2 --> M3
M3 --> M4
M5 --> M6
M5 --> M4
M6 --> M4
M1 --> M7
```

**Diagram sources**
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [umkm/dashboard.html:180-188](file://umkm/dashboard.html#L180-L188)
- [admin/influencer.html:120-126](file://admin/influencer.html#L120-L126)
- [umkm/recommendation.html:69-77](file://umkm/recommendation.html#L69-L77)
- [js/main.js:1-198](file://js/main.js#L1-198)
- [js/auth.js:1-58](file://js/auth.js#L1-58)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-152)
- [js/storage.js:1-134](file://js/storage.js#L1-134)
- [js/ranking.js:1-159](file://js/ranking.js#L1-159)
- [js/saw.js:1-125](file://js/saw.js#L1-125)
- [js/utils.js:1-92](file://js/utils.js#L1-92)

**Section sources**
- [js/main.js:1-198](file://js/main.js#L1-L198)
- [js/auth.js:1-58](file://js/auth.js#L1-L58)
- [js/dashboard.js:1-152](file://js/dashboard.js#L1-L152)
- [js/storage.js:1-134](file://js/storage.js#L1-L134)
- [js/ranking.js:1-159](file://js/ranking.js#L1-L159)
- [js/saw.js:1-125](file://js/saw.js#L1-L125)
- [js/utils.js:1-92](file://js/utils.js#L1-L92)

## Performance Considerations
- Client-side computations are lightweight and suitable for small datasets
- UI updates use simple counters and DOM manipulation; avoid excessive reflows
- Recommendation rendering builds tables dynamically; keep the number of influencers reasonable for smooth scrolling
- Toast notifications and loading overlays are minimal and non-blocking

## Troubleshooting Guide
- Cannot log in
  - Ensure you are using the correct credentials:
    - Admin: admin@influencer.id / admin123
    - UMKM: umkm@influencer.id / umkm123
  - If redirected to the wrong dashboard, clear your browser session storage or disable “Remember me”
- Blank or missing data
  - Refresh the page; initialization runs once and seeds localStorage with dummy data
  - If data appears corrupted, clear browser localStorage and reload
- Page not rendering layout
  - Confirm the page includes the layout initialization script blocks
  - Verify the global CSS file loads properly
- Browser console errors
  - Check for failed resource loads (CSS/JS) and ensure all paths are correct
  - Disable ad blockers or extensions that might block local resources

**Section sources**
- [login.html:65-67](file://login.html#L65-L67)
- [js/auth.js:45-56](file://js/auth.js#L45-L56)
- [js/storage.js:51-84](file://js/storage.js#L51-L84)
- [css/global.css:1-182](file://css/global.css#L1-L182)

## Browser Compatibility
- Works on modern browsers: Chrome, Edge, Firefox, Safari
- Uses ES modules and localStorage; older browsers may not support these features
- Responsive design adapts to desktop and mobile screens

## Conclusion
You are now ready to explore the Influencer Recommendation System. Start by signing in as Admin or UMKM, navigate the dashboards, and run your first recommendation. Use the quick actions and role-specific menus to become productive quickly. For deeper insights, review the step-by-step calculation details and customize weights to fit your campaign needs.