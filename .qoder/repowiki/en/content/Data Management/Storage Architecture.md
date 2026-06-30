# Storage Architecture

<cite>
**Referenced Files in This Document**
- [storage.js](file://js/storage.js)
- [main.js](file://js/main.js)
- [influencer.js](file://js/influencer.js)
- [criteria.js](file://js/criteria.js)
- [value.js](file://js/value.js)
- [weight.js](file://js/weight.js)
- [saw.js](file://js/saw.js)
- [ranking.js](file://js/ranking.js)
- [auth.js](file://js/auth.js)
- [utils.js](file://js/utils.js)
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
This document provides comprehensive documentation for the centralized storage architecture using the singleton pattern. The system implements a unified data management layer that centralizes all application data in browser storage, enabling consistent access patterns across modules while maintaining memory efficiency and global availability. The architecture leverages localStorage with JSON serialization/deserialization, provides robust activity logging, and ensures data synchronization between related entities.

## Project Structure
The storage architecture spans multiple JavaScript modules that collaborate to provide a cohesive data management solution:

```mermaid
graph TB
subgraph "Storage Layer"
Storage["Storage Class<br/>Singleton Pattern"]
Prefix["PREFIX Constant<br/>Key Naming"]
DummyData["Dummy Data Seeding"]
end
subgraph "Domain Modules"
Influencer["Influencer Module"]
Criteria["Criteria Module"]
Values["Values Module"]
Weights["Weights Module"]
SAW["SAW Calculation Engine"]
Ranking["Ranking Module"]
Auth["Authentication Module"]
end
subgraph "UI Infrastructure"
Main["Main App Orchestrator"]
Utils["Utility Functions"]
end
Storage --> Influencer
Storage --> Criteria
Storage --> Values
Storage --> Weights
Storage --> SAW
Storage --> Ranking
Storage --> Auth
Influencer --> Main
Criteria --> Main
Values --> Main
Weights --> Main
SAW --> Ranking
Auth --> Main
Utils --> Main
```

**Diagram sources**
- [storage.js:44-134](file://js/storage.js#L44-L134)
- [influencer.js:6-280](file://js/influencer.js#L6-L280)
- [criteria.js:6-113](file://js/criteria.js#L6-L113)
- [value.js:6-68](file://js/value.js#L6-L68)
- [weight.js:7-133](file://js/weight.js#L7-L133)
- [saw.js:4-125](file://js/saw.js#L4-L125)
- [ranking.js:7-159](file://js/ranking.js#L7-L159)
- [auth.js:6-58](file://js/auth.js#L6-L58)

**Section sources**
- [storage.js:1-134](file://js/storage.js#L1-L134)
- [main.js:1-198](file://js/main.js#L1-L198)

## Core Components
The storage architecture consists of several interconnected components that work together to provide centralized data management:

### Storage Class Implementation
The Storage class serves as the central hub for all data operations, implementing the singleton pattern to ensure single-instance access throughout the application.

**Key Features:**
- Centralized key-value storage using localStorage
- JSON serialization/deserialization for data persistence
- Automatic data initialization with dummy seeding
- Activity logging system for audit trails
- CRUD operations for list management
- Data synchronization between related entities

**Singleton Pattern Benefits:**
- Memory efficiency through single instance
- Global access without repeated instantiation
- Consistent state management across modules
- Reduced memory footprint compared to multiple instances

**Section sources**
- [storage.js:44-134](file://js/storage.js#L44-L134)

### PREFIX Constant for Key Naming
The system uses a standardized key naming convention to prevent conflicts and ensure organized storage:

```mermaid
flowchart TD
Start(["Storage Operation"]) --> GetKey["Generate Key<br/>PREFIX + key"]
GetKey --> CheckExists{"Key Exists?"}
CheckExists --> |No| InitData["Initialize with Dummy Data"]
CheckExists --> |Yes| LoadData["Load Existing Data"]
InitData --> Serialize["JSON Serialize"]
LoadData --> Deserialize["JSON Deserialize"]
Serialize --> Store["localStorage.setItem"]
Deserialize --> ReturnData["Return Data"]
Store --> ReturnData
```

**Diagram sources**
- [storage.js:4-49](file://js/storage.js#L4-L49)

**Section sources**
- [storage.js:4-49](file://js/storage.js#L4-L49)

### Data Initialization Process
The system automatically seeds initial data when no existing records are found:

**Initialization Sequence:**
1. Check for existing influencers data
2. Seed dummy influencer data if missing
3. Initialize criteria with predefined values
4. Set up weights for admin and umkm roles
5. Generate values matrix synchronized with influencers
6. Create activity log with system initialization entry
7. Initialize empty calculation history

**Section sources**
- [storage.js:51-84](file://js/storage.js#L51-L84)

## Architecture Overview
The storage architecture follows a layered approach with clear separation of concerns:

```mermaid
classDiagram
class Storage {
+constructor()
-_getKey(key) string
+initData() void
+get(key) any
+set(key, value) void
+getAll(key) array
+getById(key, id, idField) object
+create(key, item) void
+update(key, id, updatedItem, idField) void
+delete(key, id, idField) void
+logActivity(icon, text) void
}
class InfluencerModule {
+data array
+filteredData array
+init() void
+saveInfluencer(event) void
+delete(id) void
}
class CriteriaModule {
+data array
+init() void
+saveCriteria(event) void
}
class ValueModule {
+influencers array
+criteria array
+values object
+init() void
+saveValue(input) void
}
class WeightModule {
+criteria array
+weights object
+role string
+init() void
+saveWeights() void
}
class SAW {
+calculate(role) object
}
class RankingModule {
+result object
+role string
+init(autoCalculate, role) void
+runCalculation() void
}
Storage <|-- InfluencerModule : "used by"
Storage <|-- CriteriaModule : "used by"
Storage <|-- ValueModule : "used by"
Storage <|-- WeightModule : "used by"
Storage <|-- SAW : "used by"
Storage <|-- RankingModule : "used by"
Storage <|-- Auth : "used by"
```

**Diagram sources**
- [storage.js:44-134](file://js/storage.js#L44-L134)
- [influencer.js:6-280](file://js/influencer.js#L6-L280)
- [criteria.js:6-113](file://js/criteria.js#L6-L113)
- [value.js:6-68](file://js/value.js#L6-L68)
- [weight.js:7-133](file://js/weight.js#L7-L133)
- [saw.js:4-125](file://js/saw.js#L4-L125)
- [ranking.js:7-159](file://js/ranking.js#L7-L159)
- [auth.js:6-58](file://js/auth.js#L6-L58)

## Detailed Component Analysis

### Storage Class Implementation
The Storage class provides a comprehensive data management interface:

**Core Methods:**
- **get(key)**: Retrieves and parses stored data
- **set(key, value)**: Serializes and stores data
- **getAll(key)**: Returns complete list or empty array
- **getById(key, id)**: Finds specific record by identifier
- **create(key, item)**: Adds new item to list
- **update(key, id, updatedItem)**: Modifies existing item
- **delete(key, id)**: Removes item from list
- **logActivity(icon, text)**: Records user actions

**Data Synchronization Mechanisms:**
The system maintains consistency across related entities through automatic synchronization:

```mermaid
sequenceDiagram
participant UI as "UI Module"
participant Storage as "Storage Class"
participant Local as "localStorage"
UI->>Storage : create('influencers', newInfluencer)
Storage->>Local : getItem(PREFIX + 'influencers')
Local-->>Storage : null (no data)
Storage->>Storage : set('influencers', [newInfluencer])
Storage->>Local : setItem(PREFIX + 'influencers', JSON)
Note over Storage : Auto-sync values matrix
Storage->>Storage : get('values')
Storage->>Storage : update values[inf.id] with criteria
Storage->>Local : setItem(PREFIX + 'values', JSON)
Storage-->>UI : success
```

**Diagram sources**
- [storage.js:103-122](file://js/storage.js#L103-L122)
- [influencer.js:217-234](file://js/influencer.js#L217-L234)

**Section sources**
- [storage.js:86-131](file://js/storage.js#L86-L131)

### Data Initialization and Dummy Seeding
The system implements intelligent data seeding to ensure immediate usability:

**Dummy Data Categories:**
- **Influencers**: 20 sample profiles with realistic metrics
- **Criteria**: 6 predefined evaluation criteria
- **Weights**: Role-based weight configurations
- **Values**: Synchronized matrix data
- **Activity Logs**: Audit trail entries
- **History**: Calculation result storage

**Initialization Logic:**
The system checks for existing data before seeding, ensuring backward compatibility and preventing data loss during updates.

**Section sources**
- [storage.js:6-84](file://js/storage.js#L6-L84)

### Activity Logging System
The activity logging system provides comprehensive audit trails:

**Log Structure:**
- Timestamp in ISO format
- Icon identifier for visual representation
- Text description of the action
- Automatic truncation to last 20 entries

**Logging Triggers:**
- System initialization
- User authentication events
- Data modifications (create, update, delete)
- Calculation operations

**Section sources**
- [storage.js:124-130](file://js/storage.js#L124-L130)
- [auth.js:22-32](file://js/auth.js#L22-L32)

### Data Synchronization Between Entities
The system maintains data consistency across related modules:

**Influencer-Values Synchronization:**
- New influencers automatically receive default values
- Updates to follower counts propagate to values matrix
- Deletion removes corresponding values entries

**Criteria-Weights Synchronization:**
- New criteria automatically receive default weights
- Weight updates persist across sessions
- Role-based weight isolation

**Section sources**
- [influencer.js:220-246](file://js/influencer.js#L220-L246)
- [criteria.js:93-97](file://js/criteria.js#L93-L97)
- [weight.js:20-25](file://js/weight.js#L20-L25)

## Dependency Analysis
The storage architecture demonstrates clear dependency relationships:

```mermaid
graph TD
Storage["Storage Class"] --> Influencer["Influencer Module"]
Storage --> Criteria["Criteria Module"]
Storage --> Values["Values Module"]
Storage --> Weights["Weights Module"]
Storage --> SAW["SAW Calculation"]
Storage --> Ranking["Ranking Module"]
Storage --> Auth["Authentication"]
SAW --> Ranking
Values --> SAW
Weights --> SAW
Influencer --> SAW
Main["Main App"] --> Storage
Utils["Utilities"] --> Storage
Utils --> Main
```

**Diagram sources**
- [storage.js:2](file://js/storage.js#L2)
- [influencer.js:2](file://js/influencer.js#L2)
- [criteria.js:2](file://js/criteria.js#L2)
- [value.js:2](file://js/value.js#L2)
- [weight.js:2](file://js/weight.js#L2)
- [saw.js:2](file://js/saw.js#L2)
- [ranking.js:5](file://js/ranking.js#L5)
- [auth.js:2](file://js/auth.js#L2)

**Section sources**
- [storage.js:2-2](file://js/storage.js#L2-L2)
- [influencer.js:2-2](file://js/influencer.js#L2-L2)
- [criteria.js:2-2](file://js/criteria.js#L2-L2)
- [value.js:2-2](file://js/value.js#L2-L2)
- [weight.js:2-2](file://js/weight.js#L2-L2)
- [saw.js:2-2](file://js/saw.js#L2-L2)
- [ranking.js:5-5](file://js/ranking.js#L5-L5)
- [auth.js:2-2](file://js/auth.js#L2-L2)

## Performance Considerations
The storage architecture incorporates several performance optimizations:

**Memory Efficiency:**
- Singleton pattern prevents multiple storage instances
- Lazy loading of data only when needed
- Efficient JSON serialization minimizes storage overhead

**Data Access Patterns:**
- Batch operations reduce localStorage read/write cycles
- Caching strategies minimize repeated data fetching
- Optimized filtering and sorting algorithms

**Scalability Factors:**
- Modular design allows incremental feature addition
- Clear separation of concerns enables independent optimization
- Standardized interfaces support future enhancements

## Troubleshooting Guide
Common issues and their resolutions:

**Data Not Persisting:**
- Verify localStorage availability in browser
- Check for quota exceeded errors
- Ensure proper JSON serialization

**Synchronization Issues:**
- Confirm all related modules use the same storage instance
- Verify key naming consistency with PREFIX constant
- Check for concurrent modification conflicts

**Performance Problems:**
- Monitor localStorage size limits
- Optimize batch operations
- Implement proper caching strategies

**Section sources**
- [storage.js:86-93](file://js/storage.js#L86-L93)
- [storage.js:124-130](file://js/storage.js#L124-L130)

## Conclusion
The centralized storage architecture using the singleton pattern provides an efficient, scalable foundation for the influencer recommendation system. The implementation demonstrates excellent separation of concerns, maintains data consistency across modules, and provides comprehensive audit capabilities. The modular design enables easy maintenance and future enhancements while the singleton pattern ensures optimal resource utilization and global accessibility.

The system successfully balances simplicity with functionality, providing a robust data management solution that supports the complete recommendation workflow from data entry through calculation and ranking presentation.