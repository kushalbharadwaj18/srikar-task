# Manufacturing Excellence Portal - Frontend

Modern React application for Nexgile Manufacturing Excellence Portal.

## Features

- **Program Management**: Track R&D, NPI, and Production phases
- **Production Visibility**: Real-time monitoring of work orders and production metrics
- **Quality Management**: NCR, CAPA, and inspection tracking
- **Supply Chain**: PO management and inventory visibility
- **After-Sales Service**: RMA, Repair, and Warranty management
- **Collaboration**: Document sharing and team communication
- **Analytics**: Executive and program dashboards with key metrics

## Tech Stack

- React 18.2
- React Router 6
- Axios for API calls
- Zustand for state management
- Recharts for data visualization
- Tailwind CSS for styling
- Socket.io Client for real-time updates

## Setup

### Prerequisites

- Node.js 14+
- npm or yarn
- Backend API running on http://localhost:5000

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. The application will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/          # Reusable components
├── pages/              # Page components
├── services/           # API service layer
├── stores/             # Zustand state management
├── App.js              # Main application component
└── index.js            # Entry point
```

## Available Pages

- **Dashboard** - Executive overview and KPIs
- **Programs** - Program and project tracking
- **Production** - Production visibility and WIP tracking
- **Quality** - Quality issues and CAPA management
- **Supply Chain** - PO and inventory management
- **After-Sales** - RMA and service ticket management
- **Collaboration** - Documentation and team communication

## Environment Variables

The frontend is configured to proxy requests to `http://localhost:5000` by default.

To change, set `proxy` in `package.json`

## Build

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.
