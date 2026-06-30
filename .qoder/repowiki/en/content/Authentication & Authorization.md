# Authentication & Authorization

<cite>
**Referenced Files in This Document**
- [auth.js](file://js/auth.js)
- [storage.js](file://js/storage.js)
- [login.html](file://login.html)
- [index.html](file://index.html)
- [main.js](file://js/main.js)
- [utils.js](file://js/utils.js)
- [dashboard.js](file://js/dashboard.js)
- [admin/dashboard.html](file://admin/dashboard.html)
- [umkm/dashboard.html](file://umkm/dashboard.html)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Security Considerations](#security-considerations)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This document explains the role-based access control (RBAC) system used by the application. It covers:
- User roles: Admin and UMKM
- Login/logout flow using a simulated session stored in browser storage
- Session management with localStorage and sessionStorage
- Authentication module behavior: user validation, role detection, and automatic redirection
- Authorization mechanisms that enforce page access and feature availability
- Security considerations for the localStorage-based approach
- Practical examples of authentication flow, role checks, and permission-based UI rendering
- Common scenarios and troubleshooting steps

## Project Structure
The authentication and authorization logic spans several modules:
- Authentication service: validates credentials, stores sessions, and enforces access
- Storage manager: persists application data and logs activity
- UI orchestration: renders role-aware layouts and navigations
- Pages: enforce role-based access via the authentication module

```mermaid
graph TB
subgraph "Browser"
LS["localStorage"]
SS["sessionStorage"]
end
subgraph "Auth Layer"
AUTH["Auth (auth.js)"]
STORAGE["Storage (storage.js)"]
end
subgraph "UI Layer"
MAIN["App (main.js)"]
UTILS["Utils (utils.js)"]
end
subgraph "Pages"
LOGIN["login.html"]
ADMIN_DASH["admin/dashboard.html"]
UMKM_DASH["umkm/dashboard.html"]
end
LOGIN --> AUTH
ADMIN_DASH --> AUTH
UMKM_DASH --> AUTH
AUTH --> LS
AUTH --> SS
AUTH --> STORAGE
MAIN --> AUTH
MAIN --> UTILS
```

**Diagram sources**
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [login.html:70-104](file://login.html#L70-L104)
- [admin/dashboard.html:175-181](file://admin/dashboard.html#L175-L181)
- [umkm/dashboard.html:180-189](file://umkm/dashboard.html#L180-L189)
- [main.js:1-198](file://js/main.js#L1-L198)
- [utils.js:1-92](file://js/utils.js#L1-L92)

**Section sources**
- [auth.js:1-58](file://js/auth.js#L1-L58)
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [login.html:1-107](file://login.html#L1-L107)
- [admin/dashboard.html:1-184](file://admin/dashboard.html#L1-L184)
- [umkm/dashboard.html:1-205](file://umkm/dashboard.html#L1-L205)
- [main.js:1-198](file://js/main.js#L1-L198)
- [utils.js:1-92](file://js/utils.js#L1-L92)

## Core Components
- Auth module
  - Validates credentials against predefined accounts
  - Stores session in localStorage or sessionStorage depending on “Remember me”
  - Provides getCurrentUser and requireAuth helpers
  - Logs activity via the storage module
- Storage module
  - Initializes dummy datasets and maintains application state
  - Provides CRUD and logging utilities
- UI orchestration
  - Renders role-aware navigation and sidebar
  - Exposes a logout function bound to the Auth module
- Pages
  - Admin and UMKM dashboards enforce role-based access using requireAuth

Key responsibilities:
- Authentication: login, logout, session retrieval
- Authorization: enforcing expected role and redirecting on mismatch
- UI: role badges, navigation items, and logout actions

**Section sources**
- [auth.js:6-57](file://js/auth.js#L6-L57)
- [storage.js:44-133](file://js/storage.js#L44-L133)
- [main.js:52-58](file://js/main.js#L52-L58)
- [admin/dashboard.html:179](file://admin/dashboard.html#L179)
- [umkm/dashboard.html:187](file://umkm/dashboard.html#L187)

## Architecture Overview
The RBAC architecture centers on a lightweight Auth module that:
- Validates credentials and sets a session
- Detects the current user’s role
- Enforces access control on protected pages
- Delegates persistent storage to a Storage module

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Login as "login.html"
participant Auth as "Auth (auth.js)"
participant Storage as "Storage (storage.js)"
participant Page as "Protected Page"
Browser->>Login : Load login page
Login->>Auth : login(email, password, remember)
Auth->>Auth : validate credentials
Auth->>Storage : logActivity("people", "{ROLE} logged in")
Storage-->>Auth : activity recorded
Auth-->>Login : {success, role}
Login->>Browser : redirect to role-specific dashboard
Browser->>Page : Load protected page
Page->>Auth : requireAuth(expectedRole)
Auth-->>Page : user or redirect to login
Page->>Auth : requireAuth(user.role)
Auth-->>Page : redirect to correct dashboard if mismatch
```

**Diagram sources**
- [login.html:70-104](file://login.html#L70-L104)
- [auth.js:7-26](file://js/auth.js#L7-L26)
- [auth.js:28-36](file://js/auth.js#L28-L36)
- [auth.js:38-43](file://js/auth.js#L38-L43)
- [auth.js:45-56](file://js/auth.js#L45-L56)
- [admin/dashboard.html:179](file://admin/dashboard.html#L179)
- [umkm/dashboard.html:187](file://umkm/dashboard.html#L187)

## Detailed Component Analysis

### Authentication Module (Auth)
Responsibilities:
- login(email, password, remember): validates credentials and stores session
- logout(): clears session and redirects to login
- getCurrentUser(): retrieves current user from localStorage/sessionStorage
- requireAuth(expectedRole): enforces role-based access

Behavior highlights:
- Credentials are validated against hardcoded accounts
- Session stored under a fixed key; remember option chooses localStorage vs sessionStorage
- requireAuth redirects unauthenticated users to login and mis-matched roles to the correct dashboard

```mermaid
classDiagram
class Auth {
+login(email, password, remember) object
+logout() void
+getCurrentUser() object|null
+requireAuth(expectedRole) object|null
}
class Storage {
+initData() void
+get(key) any
+set(key, value) void
+getAll(key) any[]
+logActivity(icon, text) void
}
Auth --> Storage : "logs activity"
```

**Diagram sources**
- [auth.js:6-57](file://js/auth.js#L6-L57)
- [storage.js:44-133](file://js/storage.js#L44-L133)

**Section sources**
- [auth.js:6-57](file://js/auth.js#L6-L57)

### Session Management
- Session key: a constant string used to persist the user object
- Persistence modes:
  - localStorage: persists across browser sessions when “Remember me” is checked
  - sessionStorage: cleared when the tab/window closes
- Retrieval order: prefers localStorage, falls back to sessionStorage

```mermaid
flowchart TD
Start(["Session Retrieval"]) --> CheckLocal["Check localStorage for session"]
CheckLocal --> FoundLocal{"Found?"}
FoundLocal --> |Yes| ParseLocal["Parse and return user"]
FoundLocal --> |No| CheckSession["Check sessionStorage for session"]
CheckSession --> FoundSession{"Found?"}
FoundSession --> |Yes| ParseSession["Parse and return user"]
FoundSession --> |No| ReturnNull["Return null"]
ParseLocal --> End(["Done"])
ParseSession --> End
ReturnNull --> End
```

**Diagram sources**
- [auth.js:38-43](file://js/auth.js#L38-L43)

**Section sources**
- [auth.js:4-43](file://js/auth.js#L4-L43)

### Role-Based Access Control on Pages
- Admin dashboard enforces requireAuth('admin')
- UMKM dashboard enforces requireAuth('umkm')
- If a user tries to access a page not matching their role, they are redirected to the correct dashboard

```mermaid
sequenceDiagram
participant Page as "Protected Page"
participant Auth as "Auth"
participant Browser as "Browser"
Page->>Auth : requireAuth(expectedRole)
Auth->>Auth : getCurrentUser()
Auth-->>Page : user or null
alt No user
Page->>Browser : redirect to login.html
else Role mismatch
Auth->>Browser : redirect to role-specific dashboard
else Authorized
Page-->>Page : continue rendering
end
```

**Diagram sources**
- [admin/dashboard.html:179](file://admin/dashboard.html#L179)
- [umkm/dashboard.html:187](file://umkm/dashboard.html#L187)
- [auth.js:45-56](file://js/auth.js#L45-L56)

**Section sources**
- [admin/dashboard.html:179](file://admin/dashboard.html#L179)
- [umkm/dashboard.html:187](file://umkm/dashboard.html#L187)
- [auth.js:45-56](file://js/auth.js#L45-L56)

### UI Rendering Based on Roles
- App initializes with Auth.getCurrentUser and renders:
  - Role badge in the global navigation
  - Role-aware sidebar items
  - Logout button wired to Auth.logout
- DashboardModule detects the current role and initializes role-specific UI and data

```mermaid
classDiagram
class App {
+init() void
+renderLayout() void
-_renderGlobalNav() void
-_renderSidebar() void
}
class DashboardModule {
+init() void
-initAdmin() void
-initUmkm() void
}
App --> Auth : "reads current user"
DashboardModule --> Auth : "reads current user"
```

**Diagram sources**
- [main.js:52-58](file://js/main.js#L52-L58)
- [main.js:92-113](file://js/main.js#L92-L113)
- [dashboard.js:9-18](file://js/dashboard.js#L9-L18)

**Section sources**
- [main.js:52-58](file://js/main.js#L52-L58)
- [main.js:92-113](file://js/main.js#L92-L113)
- [dashboard.js:9-18](file://js/dashboard.js#L9-L18)

### Login Flow
- The login page:
  - Imports Auth and App
  - Checks for existing session and redirects to the appropriate dashboard
  - Submits credentials and simulates a network delay
  - On success, redirects to the role-specific dashboard
  - On failure, shows a toast with the error message

```mermaid
sequenceDiagram
participant User as "User"
participant Login as "login.html"
participant Auth as "Auth"
participant Browser as "Browser"
User->>Login : Open login page
Login->>Auth : getCurrentUser()
Auth-->>Login : user or null
alt Already logged in
Login->>Browser : redirect to role dashboard
else Not logged in
User->>Login : Submit credentials
Login->>Auth : login(email, password, remember)
Auth-->>Login : {success, role}
alt success
Login->>Browser : redirect to role dashboard
else failure
Login->>Login : show toast with error
end
end
```

**Diagram sources**
- [login.html:70-104](file://login.html#L70-L104)
- [auth.js:7-26](file://js/auth.js#L7-L26)

**Section sources**
- [login.html:70-104](file://login.html#L70-L104)
- [auth.js:7-26](file://js/auth.js#L7-L26)

### Logout Procedure
- The App exposes a logout function bound to Auth.logout
- Auth.logout:
  - Retrieves the current user
  - Logs the activity
  - Clears both localStorage and sessionStorage entries for the session key
  - Redirects to the login page

```mermaid
sequenceDiagram
participant User as "User"
participant App as "App"
participant Auth as "Auth"
participant Storage as "Storage"
participant Browser as "Browser"
User->>App : Click logout
App->>Auth : logout()
Auth->>Auth : getCurrentUser()
Auth->>Storage : logActivity("logout", "{ROLE} logged out")
Storage-->>Auth : activity recorded
Auth->>Auth : remove session from localStorage and sessionStorage
Auth->>Browser : redirect to login.html
```

**Diagram sources**
- [main.js:57](file://js/main.js#L57)
- [auth.js:28-36](file://js/auth.js#L28-L36)
- [storage.js:125-130](file://js/storage.js#L125-L130)

**Section sources**
- [main.js:57](file://js/main.js#L57)
- [auth.js:28-36](file://js/auth.js#L28-L36)
- [storage.js:125-130](file://js/storage.js#L125-L130)

## Dependency Analysis
- auth.js depends on storage.js for activity logging
- login.html depends on auth.js and main.js
- admin/dashboard.html and umkm/dashboard.html depend on auth.js
- main.js depends on auth.js and utils.js
- dashboard.js depends on auth.js and storage.js

```mermaid
graph LR
AUTH["auth.js"] --> STORAGE["storage.js"]
LOGIN["login.html"] --> AUTH
LOGIN --> MAIN["main.js"]
ADMIN_DASH["admin/dashboard.html"] --> AUTH
UMKM_DASH["umkm/dashboard.html"] --> AUTH
MAIN --> AUTH
MAIN --> UTILS["utils.js"]
DASHBOARD["dashboard.js"] --> AUTH
DASHBOARD --> STORAGE
```

**Diagram sources**
- [auth.js:2](file://js/auth.js#L2)
- [login.html:70-72](file://login.html#L70-L72)
- [admin/dashboard.html:177](file://admin/dashboard.html#L177)
- [umkm/dashboard.html:181](file://umkm/dashboard.html#L181)
- [main.js:2-3](file://js/main.js#L2-L3)
- [dashboard.js:2-4](file://js/dashboard.js#L2-L4)

**Section sources**
- [auth.js:2](file://js/auth.js#L2)
- [login.html:70-72](file://login.html#L70-L72)
- [admin/dashboard.html:177](file://admin/dashboard.html#L177)
- [umkm/dashboard.html:181](file://umkm/dashboard.html#L181)
- [main.js:2-3](file://js/main.js#L2-L3)
- [dashboard.js:2-4](file://js/dashboard.js#L2-L4)

## Performance Considerations
- Session retrieval is O(1) with two localStorage reads
- requireAuth performs a single getCurrentUser call and a conditional redirect
- UI rendering is minimal and delegated to App and DashboardModule
- Consider caching the current user in memory for frequent access if needed

[No sources needed since this section provides general guidance]

## Security Considerations
- Local storage risks:
  - XSS: any script on the page can read localStorage
  - CSRF: not applicable for localStorage but still a concern for cookies
  - Mitigations: sanitize inputs, escape outputs, avoid storing sensitive data
- Session persistence:
  - localStorage persists across tabs/windows; sessionStorage clears on close
  - Prefer sessionStorage for higher security when “Remember me” is not selected
- Logout completeness:
  - Clear both localStorage and sessionStorage keys
  - Redirect to login to prevent cached page access
- Credential handling:
  - Current implementation hardcodes credentials; in production, use secure backend authentication
- Transport security:
  - Use HTTPS to protect session data in transit
- Audit trail:
  - Activity logging helps detect suspicious behavior

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Stuck on login page despite being logged in
  - Cause: Existing session detected; ensure getCurrentUser is invoked before redirect
  - Fix: Verify the login page initialization logic
  - Section sources
    - [login.html:77-81](file://login.html#L77-L81)
- Redirect loops after login
  - Cause: requireAuth not called on protected pages
  - Fix: Call requireAuth('admin') or requireAuth('umkm') on admin/UMKM pages
  - Section sources
    - [admin/dashboard.html:179](file://admin/dashboard.html#L179)
    - [umkm/dashboard.html:187](file://umkm/dashboard.html#L187)
- Wrong dashboard after login
  - Cause: requireAuth redirects to the wrong dashboard
  - Fix: Ensure the expected role matches the login credentials
  - Section sources
    - [auth.js:51-52](file://js/auth.js#L51-L52)
- Logout does not clear session
  - Cause: Missing removal from localStorage/sessionStorage
  - Fix: Confirm both keys are removed during logout
  - Section sources
    - [auth.js:33-34](file://js/auth.js#L33-L34)
- Role badge not visible
  - Cause: App not initialized with current user
  - Fix: Ensure App.init() runs and reads Auth.getCurrentUser()
  - Section sources
    - [main.js:8-12](file://js/main.js#L8-L12)
    - [main.js:60-90](file://js/main.js#L60-L90)

## Conclusion
The application implements a straightforward RBAC system:
- Authentication is handled by a dedicated Auth module with credential validation and session persistence
- Authorization is enforced on protected pages via requireAuth
- UI adapts to roles through App and DashboardModule
- Security relies on localStorage/sessionStorage with basic mitigations; production deployments should adopt server-side authentication and secure transport

[No sources needed since this section summarizes without analyzing specific files]