# Architecture and Design Guide

## System Overview

The Manufacturing Excellence Portal is a full-stack enterprise application built with modern MERN (MongoDB, Express, React, Node.js) stack, designed to provide end-to-end visibility across manufacturing operations.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  React Frontend (Port 3000)                        │
│  │  - Pages (Dashboard, Programs, Production, etc.)        │
│  │  - Components (Layout, ProtectedRoute, etc.)            │
│  │  - Services (API client with Axios)                     │
│  │  - Stores (Zustand state management)                    │
│  │  - Styling (Tailwind CSS)                               │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────┬──────────────────────────────────────────┘
                      │ HTTP/HTTPS
                      │ REST API Calls
                      │ WebSocket (Socket.io)
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                        SERVER LAYER                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Express API Server (Port 5000)                          │   │
│  │                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │   │
│  │  │   Routes     │  │  Middleware  │  │ Controllers  │   │   │
│  │  │              │  │              │  │              │   │   │
│  │  │ - Auth       │  │ - JWT Auth   │  │ - Logic      │   │   │
│  │  │ - Programs   │  │ - CORS       │  │ - Validation │   │   │
│  │  │ - Production │  │ - Error      │  │ - DB Ops     │   │   │
│  │  │ - Quality    │  │   Handling   │  │              │   │   │
│  │  │ - Supply     │  │ - Logging    │  │              │   │   │
│  │  │ - Analytics  │  │              │  │              │   │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘   │   │
│  │                                                          │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │         MongoDB Models (Mongoose)               │   │   │
│  │  │ - User  - Program  - Production  - Quality      │   │   │
│  │  │ - SupplyChain  - AfterSales  - Collaboration    │   │   │
│  │  │ - Document                                      │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │                                                          │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │     Utilities & Services                        │   │   │
│  │  │ - Logger (Winston)  - Email  - Socket.io        │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────┬──────────────────────────────────────────┘
                      │ TCP/IP
                      │ Network Driver
                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  MongoDB (Port 27017)                                    │   │
│  │  - Collections (Users, Programs, Productions, etc.)      │   │
│  │  - Indexes for performance                              │   │
│  │  - Full-text search support                             │   │
│  │  - Transactions support                                 │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Architecture

### Request/Response Flow

```
User Interaction
    ↓
React Component
    ↓
API Service (Axios)
    ↓
Express Route Handler
    ↓
Middleware (Auth, Validation)
    ↓
Controller Logic
    ↓
MongoDB Model
    ↓
Database Query
    ↓
Response Data
    ↓
Zustand Store
    ↓
Component Re-render
    ↓
User Sees Update
```

### Real-time Data Flow (Socket.io)

```
Server Event Triggered
    ↓
Socket.io Emit
    ↓
WebSocket Connection
    ↓
Browser Receives Data
    ↓
Component Updates
    ↓
User Sees Real-time Update
```

## Module Architecture

### 1. Program Management Module
```
User Management
├── Create Program
├── Update Status (Green/Yellow/Red)
├── Manage Phases (R&D, NPI, Production)
├── Track Milestones
└── Team Management

Data Flow:
Program Input → Validation → Database → Notification → Updates
```

### 2. Production Visibility Module
```
Work Order Management
├── Create Work Orders
├── Track WIP Status
├── Calculate Metrics (Yield, Throughput)
├── Monitor Bottlenecks
└── Real-time Dashboards

Data Flow:
Shop Floor Data → Production Update → Analytics → Dashboard
```

### 3. Quality Management Module
```
Quality Workflow
├── Create NCR/CAPA
├── Root Cause Analysis
├── Corrective Actions
├── Track Effectiveness
└── Trend Analysis

Data Flow:
Quality Event → Issue Creation → Workflow → Resolution → Metrics
```

### 4. Supply Chain Module
```
PO Management
├── Create/Manage POs
├── Track Deliveries
├── Inventory Management
├── Supplier Scorecards
└── Obsolescence Tracking

Data Flow:
PO ← → Inventory → Shipment → Receiving → Analytics
```

### 5. After-Sales Module
```
Service Management
├── RMA Intake
├── Repair Tracking
├── Warranty Processing
├── Spare Parts Management
└── EOL Support

Data Flow:
Service Request → Intake → Processing → Resolution → Follow-up
```

### 6. Collaboration Module
```
Team Communication
├── Discussion Threads
├── Document Management
├── Version Control
├── Approvals
└── Search

Data Flow:
User Input → Storage → Notifications → Search Index
```

## Database Schema Design

### Core Collections

**Users Collection**
```
{
  _id: ObjectId,
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin|customer|internal),
  department: String,
  company: String,
  programs: [ObjectId],
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Programs Collection**
```
{
  _id: ObjectId,
  name: String,
  code: String (unique),
  description: String,
  status: String (Green|Yellow|Red),
  customer: ObjectId (ref: User),
  owner: ObjectId (ref: User),
  sites: [String],
  phases: {
    rd: {status, dates},
    npi: {status, dates},
    production: {status, dates}
  },
  milestones: [{name, date, status, owner, completionDate}],
  teamMembers: [ObjectId],
  documents: [ObjectId],
  budget: Number,
  cost: Number,
  priority: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Production Collection**
```
{
  _id: ObjectId,
  workOrderId: String (unique),
  program: ObjectId (ref: Program),
  site: String,
  line: String,
  shift: String,
  plannedQty: Number,
  completedQty: Number,
  wipQty: Number,
  reworkQty: Number,
  scrapQty: Number,
  yield: Number,
  cycleTime: Number,
  throughput: Number,
  status: String,
  buildStages: [{stage, status, progress, bottleneck, date}],
  qualityIssues: [ObjectId],
  startDate: Date,
  targetDate: Date,
  completionDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Quality Collection**
```
{
  _id: ObjectId,
  referenceId: String (unique),
  program: ObjectId (ref: Program),
  type: String (NCR|CAPA|AOI|Inspection|Test),
  severity: String (Critical|Major|Minor),
  status: String (Open|In Progress|Resolved|Closed),
  defectDescription: String,
  rootCauseAnalysis: {method, findings, completionDate},
  containment: {action, implementationDate, verification},
  correctiveActions: [{action, owner, targetDate, completionDate, status}],
  parentNCR: ObjectId,
  evidence: [String],
  createdBy: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

**SupplyChain Collection**
```
{
  _id: ObjectId,
  poNumber: String (unique),
  program: ObjectId (ref: Program),
  supplier: {
    name: String,
    code: String,
    contact: String,
    scorecard: {quality, delivery, responsiveness, overall}
  },
  material: {
    name: String,
    partNumber: String,
    quantity: Number,
    unitPrice: Number
  },
  status: String,
  orderDate: Date,
  leadTime: Number,
  expectedDelivery: Date,
  inventory: {
    globalStock: Number,
    allocated: Number,
    available: Number,
    location: String,
    bin: String
  },
  shipment: {
    trackingNumber: String,
    carrier: String,
    currentStatus: String,
    estimatedDelivery: Date
  },
  obsolescence: {
    status: String,
    eolDate: Date,
    alternates: [String],
    ltbPlanned: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

## API Architecture Pattern (REST)

### URL Structure
```
/api/{resource}/{action}
/api/{resource}/{id}/{sub-resource}
```

### HTTP Methods
- **GET** - Retrieve data
- **POST** - Create new resource
- **PUT** - Update existing resource
- **DELETE** - Remove resource

### Response Structure
```json
{
  "data": {...},
  "message": "Success",
  "status": 200
}
```

### Error Response
```json
{
  "error": {
    "message": "Error description",
    "status": 400,
    "code": "ERROR_CODE"
  }
}
```

## Authentication & Authorization

### JWT Flow
```
1. User Credentials → Login Endpoint
2. Validate Credentials
3. Generate JWT Token
4. Store Token (Client)
5. Send Token in Headers
6. Verify Token
7. Check Permissions
8. Execute Request
9. Return Data
```

### Role-Based Access Control (RBAC)
```
Admin
├── Full Access
├── User Management
├── System Configuration
└── All Reports

Customer
├── Own Programs
├── Production Data (relevant)
├── Quality Issues (relevant)
└── Collaboration

Internal
├── All Programs (viewing)
├── Production Operations
├── Quality Management
├── Supply Chain Operations
└── Service Management
```

## State Management Architecture

### Zustand Stores
```
authStore
├── user (User object)
├── token (JWT Token)
├── isAuthenticated (Boolean)
├── login (action)
├── logout (action)
└── setLoading (action)

programStore
├── programs (Array)
├── selectedProgram (Object)
├── isLoading (Boolean)
├── setPrograms (action)
├── addProgram (action)
├── updateProgram (action)
└── setLoading (action)

productionStore
├── productions (Array)
├── selectedProduction (Object)
├── updateProduction (action)
└── setLoading (action)

qualityStore
├── issues (Array)
├── selectedIssue (Object)
├── addIssue (action)
├── updateIssue (action)
└── setLoading (action)
```

## Component Architecture

### Page Components
```
Pages/
├── LoginPage        → Authentication
├── RegisterPage     → User Registration
├── DashboardPage    → Executive Overview
├── ProgramsPage     → Program Management
├── ProductionPage   → Production Tracking
├── QualityPage      → Quality Management
├── SupplyChainPage  → Supply Chain
├── AfterSalesPage   → Service Management
└── CollaborationPage → Team Communication
```

### Reusable Components
```
Components/
├── Layout           → Navigation & Layout
├── ProtectedRoute   → Route Protection
├── Dashboard        → Dashboard Widget
├── DataTable        → Reusable Table
├── Modal            → Dialog Component
├── Notification     → Toast Messages
└── StatusBadge      → Status Display
```

## Data Flow Best Practices

### Frontend State Management
1. **Global State** - Auth info, user data (Zustand)
2. **Local State** - Form inputs, UI states (useState)
3. **Cache** - Recently viewed data (localStorage)
4. **Real-time** - Live updates (Socket.io)

### Backend Request Processing
1. **Validation** - Input validation & sanitization
2. **Authorization** - Permission check
3. **Business Logic** - Process request
4. **Database Operations** - CRUD operations
5. **Response** - Format and send response
6. **Logging** - Log actions

## Performance Optimization

### Frontend
- Code splitting for lazy loading
- Component memoization (React.memo)
- Virtual scrolling for large lists
- Image optimization
- CSS modules/Tailwind for styling
- Debouncing for search/filters

### Backend
- Database indexing on frequently queried fields
- Connection pooling
- Caching strategies
- Pagination for large datasets
- Aggregation pipelines for analytics
- Request/response compression

### Database
- Index strategies:
  - Unique indexes (email, poNumber)
  - Single field indexes (program, status)
  - Compound indexes (complex queries)
  - Text indexes (full-text search)
- Query optimization
- Regular index maintenance

## Security Architecture

### Frontend Security
- XSS Prevention - HTML escaping
- CSRF Protection - Token validation
- Secure storage - JWT in localStorage
- Input validation - Client-side checks
- HTTPS enforcement

### Backend Security
- JWT signed with strong secret
- Password hashing with bcrypt
- Input validation & sanitization
- SQL injection prevention (MongoDB native)
- Rate limiting
- CORS configured
- Error message sanitization

### Database Security
- Authentication enabled
- Network access restricted
- Data encryption at rest
- Regular backups
- Audit logging

## Scalability Architecture

### Horizontal Scaling
- Stateless API design
- Session storage in MongoDB
- Load balancing ready
- Distributed caching (Redis)
- Message queuing (future)

### Vertical Scaling
- Database optimization
- Query efficiency
- Index management
- Connection pooling
- Memory optimization

## Monitoring & Observability

### Logging Strategy
```
Log Levels:
- ERROR    → Errors, exceptions
- WARN     → Warnings, deprecated usage
- INFO     → Important events, API calls
- DEBUG    → Detailed information
- TRACE    → Very detailed information
```

### Metrics to Track
- API response times
- Database query performance
- Error rates
- User engagement
- Feature usage
- System resource utilization

## Deployment Architecture

### Development
```
Local Machine
├── Backend (localhost:5000)
├── Frontend (localhost:3000)
└── MongoDB (localhost:27017)
```

### Production
```
Cloud Provider (AWS/Azure/GCP)
├── Frontend CDN
├── API Server (Load Balanced)
├── Database (Managed Service)
├── Cache (Redis)
└── Message Queue (RabbitMQ/Kafka)
```

## Technology Stack Rationale

| Technology | Why Used | Alternative |
|-----------|----------|-------------|
| Express.js | Lightweight, flexible routing | Fastify, Koa |
| MongoDB | Flexible schema, JSON-like | PostgreSQL, MySQL |
| React | Component-based, performant | Vue, Angular |
| Zustand | Simple state management | Redux, Context |
| Tailwind CSS | Utility-first, fast development | Bootstrap, Material UI |
| Socket.io | Real-time communication | WebSockets, Firebase |
| JWT | Stateless authentication | Sessions, OAuth |
| Mongoose | Schema validation, models | native MongoDB driver |

## Integration Points (Future)

### ERP Integration
- Periodic sync of orders/POs
- Invoice data import
- Customer master data

### MES Integration
- Real-time shop floor data
- Machine/test results
- Yield tracking

### PLM Integration
- BOM synchronization
- ECN/ECR updates
- Drawing management

### QMS Integration
- Auto-create quality issues
- Audit trail sync
- Certification tracking

## Disaster Recovery

### Backup Strategy
- Daily MongoDB backups
- Geo-redundant storage
- Point-in-time recovery
- Backup testing

### Recovery Procedures
- RTO (Recovery Time Objective): < 1 hour
- RPO (Recovery Point Objective): < 4 hours
- Documented runbooks
- Regular disaster drills

---

This architecture is designed to scale from a startup to enterprise-level manufacturing operations while maintaining performance, security, and maintainability.
