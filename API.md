# API Documentation - Manufacturing Excellence Portal

## Base URL
```
http://localhost:5000/api
```

## Authentication

All endpoints except `/auth/register` and `/auth/login` require JWT authentication.

Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Response Format

### Success Response (200, 201)
```json
{
  "data": {...},
  "message": "Success message"
}
```

### Error Response (400, 401, 403, 404, 500)
```json
{
  "error": {
    "message": "Error description",
    "status": 400
  }
}
```

---

## Authentication Endpoints

### Register User
```
POST /auth/register
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "company": "Acme Inc",
  "role": "customer"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "customer",
    "company": "Acme Inc"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Login
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": {...},
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Verify Token
```
GET /auth/verify
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "valid": true,
  "user": {
    "id": "uuid",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

---

## Program Endpoints

### List All Programs
```
GET /programs
```

**Query Parameters:**
- `status` (string): "Green", "Yellow", or "Red"
- `customer` (string): Customer ID to filter

**Response (200):**
```json
[
  {
    "_id": "uuid",
    "name": "Product X Development",
    "code": "PROD-001",
    "description": "New product development program",
    "status": "Green",
    "customer": {...},
    "owner": {...},
    "sites": ["Site-A", "Site-B"],
    "phases": {
      "rd": {"status": "Completed", "startDate": "...", "targetDate": "..."},
      "npi": {"status": "In Progress", ...},
      "production": {"status": "Planned", ...}
    },
    "milestones": [...],
    "teamMembers": [...],
    "budget": 500000,
    "cost": 350000,
    "priority": "High",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-16T14:00:00Z"
  }
]
```

### Get Program by ID
```
GET /programs/:id
```

**Response (200):**
```json
{
  "_id": "uuid",
  "name": "Product X Development",
  "code": "PROD-001",
  ...all program fields...,
  "documents": [...],
  "teamMembers": [
    {
      "_id": "userid",
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "jane@example.com"
    }
  ]
}
```

### Create Program
```
POST /programs
```

**Request Body:**
```json
{
  "name": "New Product Program",
  "code": "PROD-002",
  "description": "Development of new product line",
  "customer": "customer_id",
  "sites": ["Site-A", "Site-C"],
  "priority": "High"
}
```

**Response (201):** Program object

### Update Program
```
PUT /programs/:id
```

**Request Body:**
```json
{
  "status": "Yellow",
  "name": "Updated Name",
  "phases": {
    "npi": {
      "status": "In Progress",
      "completionDate": "2024-02-15"
    }
  }
}
```

**Response (200):** Updated program object

### Add Milestone
```
POST /programs/:id/milestones
```

**Request Body:**
```json
{
  "name": "Design Review Complete",
  "date": "2024-02-01",
  "owner": "user_id"
}
```

**Response (200):**
```json
{
  "_id": "uuid",
  "name": "Design Review Complete",
  "date": "2024-02-01T00:00:00Z",
  "status": "Planned",
  "owner": "user_id",
  "completionDate": null
}
```

### Add Team Member
```
POST /programs/:id/team
```

**Request Body:**
```json
{
  "memberId": "user_id"
}
```

**Response (200):** Updated program with team members

---

## Production Endpoints

### List Production Records
```
GET /production
```

**Query Parameters:**
- `site` (string): Filter by site
- `status` (string): "Not Started", "In Progress", "Hold", "Completed"

**Response (200):**
```json
[
  {
    "_id": "uuid",
    "workOrderId": "WO-12345",
    "program": {_id, name, code},
    "site": "Site-A",
    "line": "Line-1",
    "shift": "Shift-1",
    "plannedQty": 1000,
    "completedQty": 750,
    "wipQty": 150,
    "reworkQty": 50,
    "scrapQty": 50,
    "yield": 75.5,
    "cycleTime": 120,
    "throughput": 8,
    "status": "In Progress",
    "buildStages": [...],
    "startDate": "2024-01-15T08:00:00Z",
    "targetDate": "2024-01-16T18:00:00Z",
    "completionDate": null
  }
]
```

### Get Production Record
```
GET /production/:workOrderId
```

**Response (200):** Production record object

### Create Production
```
POST /production
```

**Request Body:**
```json
{
  "workOrderId": "WO-12345",
  "program": "program_id",
  "site": "Site-A",
  "line": "Line-1",
  "shift": "Shift-1",
  "plannedQty": 1000
}
```

**Response (201):** Production record

### Update Production
```
PUT /production/:id
```

**Request Body:**
```json
{
  "completedQty": 850,
  "wipQty": 50,
  "status": "In Progress",
  "yield": 85.0
}
```

**Response (200):** Updated production record

### Production Dashboard
```
GET /production/dashboard/summary
```

**Response (200):**
```json
{
  "totalPlanned": 50000,
  "totalCompleted": 35000,
  "statusBreakdown": [
    { "_id": "Completed", "count": 10 },
    { "_id": "In Progress", "count": 15 },
    { "_id": "Not Started", "count": 5 }
  ]
}
```

---

## Quality Endpoints

### List Quality Issues
```
GET /quality
```

**Query Parameters:**
- `type` (string): "NCR", "CAPA", "AOI", "Inspection", "Test"
- `status` (string): "Open", "In Progress", "Resolved", "Closed"
- `severity` (string): "Critical", "Major", "Minor"

**Response (200):**
```json
[
  {
    "_id": "uuid",
    "referenceId": "NCR-2024-001",
    "program": {_id, name, code},
    "type": "NCR",
    "severity": "Critical",
    "status": "In Progress",
    "defectDescription": "Dimensional tolerance out of spec",
    "rootCauseAnalysis": {
      "method": "5-Why",
      "findings": "Calibration drift in measurement equipment",
      "completionDate": null
    },
    "containment": {
      "action": "Halt production and rework existing units",
      "implementationDate": "2024-01-15T09:00:00Z",
      "verification": "100% inspection of units"
    },
    "correctiveActions": [
      {
        "action": "Recalibrate measurement equipment",
        "owner": "user_id",
        "targetDate": "2024-01-16T17:00:00Z",
        "completionDate": null,
        "status": "Open"
      }
    ],
    "createdBy": "user_id",
    "createdAt": "2024-01-15T08:30:00Z"
  }
]
```

### Get Quality Issue
```
GET /quality/:id
```

**Response (200):** Quality issue object

### Create Quality Issue
```
POST /quality
```

**Request Body:**
```json
{
  "referenceId": "NCR-2024-001",
  "type": "NCR",
  "severity": "Critical",
  "defectDescription": "Dimensional tolerance out of spec",
  "program": "program_id"
}
```

**Response (201):** Quality issue

### Update Quality Issue
```
PUT /quality/:id
```

**Request Body:**
```json
{
  "status": "Resolved",
  "rootCauseAnalysis": {
    "method": "5-Why",
    "findings": "Root cause identified",
    "completionDate": "2024-01-16T14:00:00Z"
  }
}
```

**Response (200):** Updated quality issue

### Add Corrective Action
```
POST /quality/:id/corrective-actions
```

**Request Body:**
```json
{
  "action": "Recalibrate measurement equipment",
  "owner": "user_id",
  "targetDate": "2024-01-17T17:00:00Z"
}
```

**Response (200):** Updated quality issue with new corrective action

---

## Supply Chain Endpoints

### List POs
```
GET /supply-chain
```

**Query Parameters:**
- `status` (string): "Draft", "Approved", "Released", "Completed"
- `supplier` (string): Supplier name

**Response (200):**
```json
[
  {
    "_id": "uuid",
    "poNumber": "PO-2024-001",
    "program": {_id, name, code},
    "supplier": {
      "name": "Supplier A",
      "code": "SUP-001",
      "contact": "john@supplier.com",
      "scorecard": {
        "quality": 95,
        "delivery": 92,
        "responsiveness": 90,
        "overall": 92.3
      }
    },
    "material": {
      "name": "Component X",
      "partNumber": "COMP-001",
      "description": "Electronic component",
      "quantity": 5000,
      "unit": "pcs",
      "unitPrice": 10.50
    },
    "status": "Released",
    "orderDate": "2024-01-10T00:00:00Z",
    "leadTime": 30,
    "expectedDelivery": "2024-02-09T00:00:00Z",
    "inventory": {
      "globalStock": 2500,
      "allocated": 1000,
      "available": 1500,
      "location": "Warehouse-A",
      "bin": "A-01-15"
    },
    "shipment": {
      "trackingNumber": "TRACK-123456",
      "carrier": "DHL",
      "currentStatus": "In Transit",
      "estimatedDelivery": "2024-02-08T00:00:00Z"
    }
  }
]
```

### Get PO
```
GET /supply-chain/:poNumber
```

**Response (200):** Supply chain record

### Create PO
```
POST /supply-chain
```

**Request Body:**
```json
{
  "poNumber": "PO-2024-001",
  "program": "program_id",
  "supplier": {
    "name": "Supplier A",
    "code": "SUP-001",
    "contact": "john@supplier.com"
  },
  "material": {
    "name": "Component X",
    "partNumber": "COMP-001",
    "quantity": 5000,
    "unitPrice": 10.50
  }
}
```

**Response (201):** Supply chain record

### Inventory Summary
```
GET /supply-chain/inventory/summary
```

**Response (200):**
```json
{
  "totalStock": 150000,
  "totalAllocated": 50000,
  "totalAvailable": 100000
}
```

---

## After-Sales Endpoints

### List Tickets
```
GET /after-sales
```

**Query Parameters:**
- `type` (string): "RMA", "Repair", "Warranty", "Spare Parts"
- `status` (string): "Open", "In Progress", "Resolved", "Closed"

**Response (200):**
```json
[
  {
    "_id": "uuid",
    "ticketNumber": "SVC-2024-001",
    "program": {_id, name, code},
    "type": "RMA",
    "status": "In Progress",
    "customer": {
      "name": "Customer ABC",
      "contact": "contact@customer.com",
      "email": "support@customer.com"
    },
    "product": {
      "serialNumber": "SN-123456",
      "partNumber": "PROD-001",
      "description": "Product X"
    },
    "rma": {
      "reasonCode": "DEFECTIVE",
      "shippingLabel": "label.pdf",
      "trackingNumber": "TRACK-RMA-001",
      "triageStatus": "Received",
      "routingDecision": "Repair"
    },
    "repair": {
      "diagnostics": "Capacitor failure",
      "quotedCost": 150,
      "approvalStatus": "Approved",
      "repairActions": "Replaced capacitor C1",
      "finalTestResults": "PASS"
    },
    "createdAt": "2024-01-15T10:00:00Z",
    "resolvedAt": null
  }
]
```

### Get Ticket
```
GET /after-sales/:id
```

**Response (200):** Service ticket object

### Create Ticket
```
POST /after-sales
```

**Request Body:**
```json
{
  "ticketNumber": "SVC-2024-001",
  "type": "RMA",
  "program": "program_id",
  "customer": {
    "name": "Customer ABC",
    "contact": "john@customer.com",
    "email": "support@customer.com"
  },
  "product": {
    "serialNumber": "SN-123456",
    "partNumber": "PROD-001"
  }
}
```

**Response (201):** Service ticket

### Update Ticket
```
PUT /after-sales/:id
```

**Request Body:**
```json
{
  "status": "Resolved",
  "rma": {
    "triageStatus": "Repaired"
  },
  "repair": {
    "finalTestResults": "PASS",
    "approvalStatus": "Approved"
  }
}
```

**Response (200):** Updated service ticket

---

## Collaboration Endpoints

### List Items
```
GET /collaboration
```

**Query Parameters:**
- `programId` (string): Filter by program
- `type` (string): "Thread", "Document", "Announcement"

**Response (200):**
```json
[
  {
    "_id": "uuid",
    "program": "program_id",
    "type": "Thread",
    "title": "Design Review Discussion",
    "content": "Let's discuss the design changes...",
    "author": {
      "_id": "user_id",
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "jane@example.com"
    },
    "messages": [
      {
        "author": "user_id",
        "content": "I agree with the proposal",
        "createdAt": "2024-01-16T09:00:00Z"
      }
    ],
    "createdAt": "2024-01-16T08:00:00Z",
    "updatedAt": "2024-01-16T09:00:00Z"
  }
]
```

### Search Items
```
POST /collaboration/search
```

**Request Body:**
```json
{
  "query": "design review"
}
```

**Response (200):** Array of matching collaboration items

### Create Item
```
POST /collaboration
```

**Request Body:**
```json
{
  "program": "program_id",
  "type": "Thread",
  "title": "Design Review Discussion",
  "content": "Discussion about design changes..."
}
```

**Response (201):** Collaboration item

### Add Message
```
POST /collaboration/:id/messages
```

**Request Body:**
```json
{
  "content": "I agree with the proposal",
  "attachments": ["file_url1", "file_url2"]
}
```

**Response (200):** Updated collaboration item with new message

---

## Analytics Endpoints

### Executive Dashboard
```
GET /analytics/executive-dashboard
```

**Response (200):**
```json
{
  "programHealth": [
    { "_id": "Green", "count": 25 },
    { "_id": "Yellow", "count": 8 },
    { "_id": "Red", "count": 2 }
  ],
  "onTimeDelivery": {
    "onTimeCount": 20,
    "totalCount": 35
  },
  "qualityTrends": [
    { "_id": "Critical", "count": 2 },
    { "_id": "Major", "count": 12 },
    { "_id": "Minor", "count": 45 }
  ],
  "capacityUtilization": {
    "utilizationRate": 0.857
  },
  "serviceKPIs": [
    { "_id": "RMA", "count": 15, "avgResolutionTime": 86400000 }
  ]
}
```

### Program Dashboard
```
GET /analytics/program/:programId
```

**Response (200):**
```json
{
  "program": {...},
  "production": {
    "completedQty": 8500,
    "plannedQty": 10000,
    "yield": 85.0,
    "totalRecords": 12
  },
  "quality": {
    "openIssues": 3,
    "resolvedIssues": 15,
    "criticalIssues": 1
  },
  "supplyChain": {
    "poCount": 8,
    "inTransit": 3,
    "completed": 5
  }
}
```

### Quality Analytics
```
GET /analytics/quality/analytics
```

**Response (200):**
```json
{
  "defectModes": [
    { "_id": "Dimensional out of spec", "count": 45 },
    { "_id": "Surface defect", "count": 32 }
  ],
  "severityTrends": [
    { "_id": "Critical", "count": 5 },
    { "_id": "Major", "count": 25 },
    { "_id": "Minor", "count": 72 }
  ],
  "yieldTrends": [
    { "_id": "2024-01-15", "avgYield": 0.82 },
    { "_id": "2024-01-16", "avgYield": 0.85 }
  ]
}
```

---

## User Endpoints

### List Users
```
GET /users
```

**Response (200):**
```json
[
  {
    "_id": "uuid",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "customer",
    "department": "Engineering",
    "company": "Acme Inc",
    "isActive": true,
    "lastLogin": "2024-01-16T10:00:00Z"
  }
]
```

### Get User Profile
```
GET /users/profile
```

**Response (200):** Current user object

### Get User by ID
```
GET /users/:id
```

**Response (200):** User object

### Update User
```
PUT /users/:id
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "department": "Operations",
  "phone": "+1-555-0100"
}
```

**Response (200):** Updated user object

---

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | User does not have permission |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists (duplicate key) |
| 500 | Internal Server Error | Server error |

---

## Rate Limiting

Consider implementing rate limiting for production:
- 100 requests per minute per API key
- 1000 requests per hour per IP address

---

## Webhooks (Future Feature)

Planned webhook events for real-time notifications:
- `program.created`
- `production.completed`
- `quality.issue.created`
- `shipment.delivered`
- `service.ticket.resolved`

---

## Version

Current API Version: **1.0.0**

Last Updated: January 2024
