# Setup Guide - Manufacturing Excellence Portal

## System Requirements

- **Node.js**: 14.0+ (Recommended: 16.x or 18.x)
- **npm**: 6.0+ or yarn 1.22+
- **MongoDB**: 4.4+ (Local or MongoDB Atlas cloud)
- **Operating System**: Windows, macOS, or Linux

## Installation Steps

### 1. Clone or Extract the Project

```bash
cd srikar-task
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Configure Environment Variables
```bash
# Create .env file from example
cp .env.example .env

# Edit .env with your configuration
# Key variables to set:
# - MONGODB_URI: Your MongoDB connection string
# - JWT_SECRET: A strong secret key for JWT
# - EMAIL configuration (optional for production)
```

#### Verify MongoDB Connection
Make sure MongoDB is running:
```bash
# If running locally
mongod
```

#### Start Backend Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The backend API will be available at `http://localhost:5000`

Test the connection:
```bash
curl http://localhost:5000/api/health
```

### 3. Frontend Setup

In a new terminal:

```bash
cd frontend
npm install
```

#### Start Frontend Application
```bash
npm start
```

The application will automatically open at `http://localhost:3000`

### 4. Initial Login

1. **Register a new account**: Click "Register here" on the login page
2. **Fill in details**:
   - First Name & Last Name
   - Email address
   - Company (optional)
   - Password (minimum 6 characters)
3. **Login** with your credentials
4. **Access the dashboard** - You should see the Manufacturing Portal

## Project Directory Structure

```
srikar-task/
├── backend/
│   ├── config/
│   │   ├── logger.js          # Winston logger configuration
│   │   └── database.js        # MongoDB connection
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/
│   │   ├── User.js
│   │   ├── Program.js
│   │   ├── Production.js
│   │   ├── Quality.js
│   │   ├── SupplyChain.js
│   │   ├── AfterSales.js
│   │   ├── Collaboration.js
│   │   └── Document.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── program.routes.js
│   │   ├── production.routes.js
│   │   ├── quality.routes.js
│   │   ├── supplychain.routes.js
│   │   ├── aftersales.routes.js
│   │   ├── collaboration.routes.js
│   │   ├── analytics.routes.js
│   │   └── user.routes.js
│   ├── server.js              # Application entry point
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.js       # Main navigation layout
│   │   │   └── ProtectedRoute.js # Route protection
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── DashboardPage.js
│   │   │   ├── ProgramsPage.js
│   │   │   ├── ProductionPage.js
│   │   │   ├── QualityPage.js
│   │   │   ├── SupplyChainPage.js
│   │   │   ├── AfterSalesPage.js
│   │   │   └── CollaborationPage.js
│   │   ├── services/
│   │   │   └── api.js         # API client with axios
│   │   ├── stores/
│   │   │   └── index.js       # Zustand state management
│   │   ├── App.js              # Main React component
│   │   ├── index.js            # Entry point
│   │   └── index.css           # Tailwind CSS styles
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── README.md
├── README.md                    # Main project documentation
└── SETUP.md                     # This file
```

## API Endpoints Overview

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token

### Core Modules

**Programs**: `/api/programs`
- Get all programs, create, update, manage milestones and teams

**Production**: `/api/production`
- Manage work orders, track production metrics, view dashboards

**Quality**: `/api/quality`
- NCR/CAPA management, defect tracking, corrective actions

**Supply Chain**: `/api/supply-chain`
- PO management, inventory tracking, supplier information

**After-Sales**: `/api/after-sales`
- RMA tickets, repair tracking, warranty management

**Collaboration**: `/api/collaboration`
- Team communication, document sharing, search

**Analytics**: `/api/analytics`
- Executive dashboards, program analytics, quality trends

## Database Schema

The application creates these MongoDB collections automatically:

- **users** - User accounts and profiles
- **programs** - Program/project records
- **productions** - Production work orders
- **qualities** - Quality issues and NCR/CAPA
- **supplychains** - Purchase orders and inventory
- **aftersales** - Service tickets and RMA
- **collaborations** - Communication and documents
- **documents** - Document versioning and reviews

## Features by Module

### Dashboard
- Executive KPI overview
- Program health indicators
- On-time delivery metrics
- Quality trends
- Capacity utilization
- Service KPIs

### Programs
- Create and manage programs
- Track phases (R&D, NPI, Production)
- Manage team members
- Set milestones
- Track completion dates

### Production
- View work orders
- Track production metrics (planned, completed, WIP)
- Monitor shift performance
- Calculate yield percentages
- Identify bottlenecks

### Quality
- Create quality issues
- NCR and CAPA workflows
- Define corrective actions
- Track severity levels
- Monitor defect trends

### Supply Chain
- Create and manage POs
- Track supplier information
- Monitor inventory levels
- Check delivery status
- Manage obsolescence

### After-Sales
- Create service tickets (RMA, Repair, Warranty, Spare Parts)
- Track ticket status
- Manage customer information
- Track diagnostics and repairs

### Collaboration
- Create discussion threads
- Search across all content
- Upload and manage documents
- Add comments and attachments
- Version control documents

## Troubleshooting

### Backend Won't Start

1. **Check MongoDB Connection**
   ```bash
   # Test MongoDB
   mongo --eval "db.adminCommand('ping')"
   ```

2. **Check Port 5000**
   ```bash
   # Windows
   netstat -ano | findstr :5000
   
   # Mac/Linux
   lsof -i :5000
   ```

3. **Clear npm cache**
   ```bash
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

### Frontend Won't Start

1. **Check Port 3000**
   ```bash
   # Windows
   netstat -ano | findstr :3000
   
   # Mac/Linux
   lsof -i :3000
   ```

2. **Clear React cache**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm start
   ```

### Can't Connect Backend and Frontend

1. **Check CORS Configuration** - Verify `CORS_ORIGIN` in backend `.env`
2. **Check API Proxy** - Ensure `proxy` in frontend `package.json` is set to `http://localhost:5000`
3. **Verify Both Services Running**:
   ```bash
   # Test backend
   curl http://localhost:5000/api/health
   
   # Frontend should be on http://localhost:3000
   ```

### MongoDB Connection Issues

1. **Local MongoDB**
   ```bash
   # Start MongoDB service
   # Windows: mongod
   # Mac: brew services start mongodb-community
   # Linux: sudo systemctl start mongod
   ```

2. **MongoDB Atlas (Cloud)**
   - Update `MONGODB_URI` in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nexgile_manufacturing
   ```

## Production Deployment

### Backend Deployment (Heroku Example)

```bash
# Create Heroku app
heroku create manufacturing-portal-api

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_production_mongodb_uri
heroku config:set JWT_SECRET=your_strong_secret_key

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel Example)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

After deployment, update frontend `.env` to point to production API:
```
REACT_APP_API_URL=https://your-api-domain.com/api
```

## Performance Optimization

### Backend
- Use database indexes for frequently queried fields
- Implement caching for analytics
- Use pagination for large result sets
- Monitor MongoDB connection pool

### Frontend
- Enable code splitting for lazy loading
- Optimize images
- Use React.memo for expensive components
- Implement virtual scrolling for large lists

## Security Considerations

1. **JWT Secret**: Use a strong, random secret in production
2. **HTTPS**: Enable HTTPS in production
3. **CORS**: Configure appropriate CORS origins
4. **Input Validation**: All inputs are validated on backend
5. **Password Security**: Passwords are hashed with bcrypt
6. **Rate Limiting**: Consider adding rate limiting middleware
7. **Environment Variables**: Never commit `.env` files

## Monitoring and Logging

### Backend Logs
- Located in `backend/logs/`
- `error.log` - Error messages
- `combined.log` - All log levels

### Frontend Console
- Check browser console for client-side errors
- Network tab for API communication issues

## Next Steps

1. **Customize** - Modify colors, logos, and branding
2. **Add Data** - Create test programs and production records
3. **Integrate** - Connect to your internal systems
4. **Train Users** - Onboard your team
5. **Monitor** - Set up alerts and notifications

## Support & Documentation

- Backend docs: See `backend/README.md`
- Frontend docs: See `frontend/README.md`
- Full documentation: See main `README.md`

## Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Now you're ready to run the Manufacturing Excellence Portal!** 

Start with the Backend and Frontend setup steps above, then access the application at `http://localhost:3000`.
