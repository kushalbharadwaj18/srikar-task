# Manufacturing Excellence Portal - Backend

Express.js API server for Nexgile Manufacturing Excellence Portal with MongoDB database.

## Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **Program Management**: Complete program lifecycle from R&D to production
- **Production Tracking**: Work order and production metrics management
- **Quality Management**: NCR, CAPA, and quality issue tracking
- **Supply Chain**: PO, inventory, and logistics management
- **After-Sales Service**: RMA, repair, warranty, and spare parts management
- **Collaboration**: Team communication and document management
- **Analytics**: Executive dashboards and quality analytics
- **Real-time Updates**: Socket.io integration for live notifications

## Tech Stack

- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- Socket.io for real-time communication
- Winston for logging
- Multer for file uploads
- Nodemailer for email notifications

## Prerequisites

- Node.js 14+
- npm or yarn
- MongoDB 4.4+ (local or cloud instance)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nexgile_manufacturing
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

3. Start MongoDB (if running locally)

4. Run the server:
```bash
npm run dev  # Development with nodemon
npm start    # Production
```

Server will start on `http://localhost:5000`

## Project Structure

```
backend/
├── config/             # Configuration files (logger, database)
├── middleware/         # Authentication and authorization middleware
├── models/             # MongoDB schemas (User, Program, Production, etc.)
├── routes/             # API endpoint definitions
├── uploads/            # Uploaded files directory
├── logs/               # Application logs
├── server.js           # Main application file
└── package.json        # Dependencies
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify token

### Programs
- `GET /api/programs` - List all programs
- `POST /api/programs` - Create program
- `GET /api/programs/:id` - Get program details
- `PUT /api/programs/:id` - Update program
- `POST /api/programs/:id/milestones` - Add milestone
- `POST /api/programs/:id/team` - Add team member

### Production
- `GET /api/production` - List all production records
- `POST /api/production` - Create production record
- `GET /api/production/dashboard/summary` - Production dashboard

### Quality
- `GET /api/quality` - List quality issues
- `POST /api/quality` - Create quality issue
- `POST /api/quality/:id/corrective-actions` - Add corrective action

### Supply Chain
- `GET /api/supply-chain` - List POs
- `POST /api/supply-chain` - Create PO
- `GET /api/supply-chain/inventory/summary` - Inventory summary

### After-Sales
- `GET /api/after-sales` - List service tickets
- `POST /api/after-sales` - Create service ticket
- `GET /api/after-sales/rma/summary` - RMA summary

### Collaboration
- `GET /api/collaboration` - List collaboration items
- `POST /api/collaboration/search` - Search items
- `POST /api/collaboration/:id/messages` - Add message

### Analytics
- `GET /api/analytics/executive-dashboard` - Executive dashboard
- `GET /api/analytics/program/:id` - Program dashboard
- `GET /api/analytics/quality/analytics` - Quality analytics

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## Database Models

### User
- User registration and profile management
- Role-based access control (admin, customer, internal)

### Program
- Program/project tracking with phases (R&D, NPI, Production)
- Milestones and team members

### Production
- Work order tracking
- Production metrics and yield calculations

### Quality
- NCR and CAPA management
- Quality issue tracking with corrective actions

### SupplyChain
- Purchase order management
- Inventory tracking
- Supplier scorecards
- Obsolescence management

### AfterSales
- RMA intake and tracking
- Repair and warranty management
- Spare parts catalog

### Collaboration
- Communication threads
- Document management
- Version control and approvals

### Document
- Document versioning
- Review and approval workflows
- Revision history

## Logging

Application logs are stored in the `logs/` directory:
- `error.log` - Error messages
- `combined.log` - All log levels

## Socket.io Events

Real-time updates are available through Socket.io:

```javascript
socket.on('join-project', (projectId))
socket.on('leave-project', (projectId))
socket.on('new-message', (data))
```

## Email Configuration

Configure email notifications in `.env`:
```
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

## Development

Run tests:
```bash
npm test
```

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Ensure MongoDB URI points to production database
3. Update `JWT_SECRET` with a strong secret key
4. Configure proper email credentials
5. Run `npm start`

## Error Handling

All endpoints return consistent error responses:
```json
{
  "error": {
    "message": "Error description",
    "status": 400
  }
}
```

## License

MIT
