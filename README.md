# Nexgile Manufacturing Excellence Portal

## Overview

A comprehensive enterprise manufacturing portal built with **React**, **Express.js**, and **MongoDB**. This application provides end-to-end visibility and collaboration across R&D, NPI, Production, Quality, Supply Chain, and After-Sales operations.

## Quick Start

### Prerequisites

- Node.js 14+
- MongoDB 4.4+
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update .env with your configuration
npm run dev
```

Server runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Application runs on `http://localhost:3000`

## Project Structure

```
nexgile-manufacturing-portal/
├── backend/                    # Express API server
│   ├── config/                 # Configuration
│   ├── middleware/             # Authentication & validation
│   ├── models/                 # MongoDB schemas
│   ├── routes/                 # API endpoints
│   ├── server.js               # Application entry point
│   └── package.json
├── frontend/                   # React web application
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/              # Page components
│   │   ├── services/           # API integration
│   │   ├── stores/             # State management
│   │   ├── App.js              # Main application
│   │   └── index.js            # Entry point
│   └── package.json
└── README.md
```

## Core Modules

### 1. Program/Project Tracking
- Portfolio view with health indicators (Green/Yellow/Red)
- Milestone tracking and dependencies
- Phase gates (R&D → NPI → Production)
- Team member management
- Critical path analysis

### 2. Production Visibility
- Real-time dashboards with line assignment
- Work-in-progress (WIP) tracking
- Output vs. planned metrics
- Quality-in-line inspection results
- Rework and scrap tracking
- Capacity and constraint management

### 3. Quality Management
- NCR (Non-Conformance Report) workflow
- CAPA (Corrective and Preventive Action) management
- SPC (Statistical Process Control)
- Test and inspection results
- Defect tracking and root cause analysis
- Control charts and Cp/Cpk analysis

### 4. Supply Chain & Materials
- Purchase Order (PO) management
- Supplier tracking and scorecards
- Inventory management (global stock, allocated vs. available)
- Lead-time analysis
- Shipment tracking and logistics
- Obsolescence management (Active/NRND/EOL)

### 5. After-Sales Service
- RMA (Return Merchandise Authorization)
- Repair management with diagnostics
- Warranty processing and claims
- Spare parts catalog and ordering
- EOL support and long-term service

### 6. Collaboration & Documents
- Project-scoped communication threads
- Document versioning and approval workflows
- Design reviews and mark-ups
- Engineering artifacts (BOM, drawings, ECN logs)
- Knowledge base and FAQ management

### 7. Analytics & Reporting
- Executive dashboards with KPIs
- Program-level dashboards
- Quality trend analysis
- Delivery and capacity utilization metrics
- Predictive insights (delivery risk, quality alerts)
- Customizable reports (PDF, Excel, CSV)

## Key Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (Admin, Customer, Internal)
- User and team management
- Program-level permissions

### Real-time Capabilities
- Socket.io integration for live updates
- Real-time notifications
- Instant message delivery
- Live dashboard updates

### Data Integration
- ERP (orders, POs, invoices)
- MES/Shop-floor data (work order progress, yields)
- PLM/Engineering (BOMs, drawings, revisions)
- QMS/Lab systems (NCR, CAPA, certifications)
- WMS/Logistics (inventory, shipments)

### Advanced Features
- Full-text search across projects and documents
- Saved views and custom filters
- Audit trails and history
- Bulk download capabilities
- Multi-site visibility

## Technology Stack

### Backend
- **Framework**: Express.js 4.18
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Real-time**: Socket.io 4.5
- **File Upload**: Multer
- **Logging**: Winston
- **Email**: Nodemailer

### Frontend
- **Framework**: React 18.2
- **Routing**: React Router 6
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: React Icons
- **Real-time**: Socket.io Client

## API Documentation

### Authentication Endpoints
```
POST /api/auth/register          # User registration
POST /api/auth/login              # User login
GET  /api/auth/verify             # Verify token
```

### Program Endpoints
```
GET    /api/programs              # List programs
GET    /api/programs/:id          # Get program
POST   /api/programs              # Create program
PUT    /api/programs/:id          # Update program
POST   /api/programs/:id/milestones    # Add milestone
POST   /api/programs/:id/team          # Add team member
```

### Production Endpoints
```
GET    /api/production            # List production records
GET    /api/production/:id        # Get production
POST   /api/production            # Create production
PUT    /api/production/:id        # Update production
GET    /api/production/dashboard/summary  # Dashboard
```

### Quality Endpoints
```
GET    /api/quality               # List issues
POST   /api/quality               # Create issue
PUT    /api/quality/:id           # Update issue
POST   /api/quality/:id/corrective-actions  # Add action
```

### Supply Chain Endpoints
```
GET    /api/supply-chain          # List POs
POST   /api/supply-chain          # Create PO
PUT    /api/supply-chain/:id      # Update PO
GET    /api/supply-chain/inventory/summary
```

### After-Sales Endpoints
```
GET    /api/after-sales           # List tickets
POST   /api/after-sales           # Create ticket
PUT    /api/after-sales/:id       # Update ticket
GET    /api/after-sales/rma/summary
```

### Collaboration Endpoints
```
GET    /api/collaboration         # List items
POST   /api/collaboration/search  # Search
POST   /api/collaboration         # Create item
POST   /api/collaboration/:id/messages  # Add message
```

### Analytics Endpoints
```
GET    /api/analytics/executive-dashboard
GET    /api/analytics/program/:id
GET    /api/analytics/quality/analytics
```

## Default Login

After initial setup, you can register a new user or use test credentials.

## Configuration

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nexgile_manufacturing
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
MAX_FILE_SIZE=50mb
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

### Frontend (package.json)
```json
{
  "proxy": "http://localhost:5000"
}
```

## Development

### Running Tests
```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

### Building for Production
```bash
# Backend: Already optimized
cd backend
npm start

# Frontend
cd frontend
npm run build
```

## Deployment

### Backend
1. Deploy to server (Heroku, AWS, Azure, etc.)
2. Configure environment variables
3. Ensure MongoDB is accessible
4. Run `npm start`

### Frontend
1. Run `npm run build`
2. Deploy `build/` directory to static hosting
3. Configure API proxy settings

## Contributing

1. Create feature branch: `git checkout -b feature/AmazingFeature`
2. Commit changes: `git commit -m 'Add AmazingFeature'`
3. Push to branch: `git push origin feature/AmazingFeature`
4. Open Pull Request

## Support

For issues and questions:
- Check documentation in `/backend/README.md` and `/frontend/README.md`
- Review API endpoints for integration
- Check logs for error details

## License

MIT License - Copyright (c) 2024 Nexgile

## Roadmap

- [ ] Advanced reporting engine
- [ ] Predictive analytics with ML
- [ ] Mobile app (React Native)
- [ ] Third-party integrations
- [ ] Enhanced security features
- [ ] Performance optimization
- [ ] Multi-language support
- [ ] Advanced visualization tools
