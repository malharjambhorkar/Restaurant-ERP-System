# Restaurant ERP

A production-oriented restaurant ERP with separate frontend and backend applications.

## Project layout

```
.
|-- frontend/                # React + Vite client application
|   |-- public/              # Static assets
|   `-- src/
|       |-- components/      # Reusable UI
|       |-- context/         # Shared React state
|       |-- hooks/           # Reusable client logic
|       |-- pages/           # Route-level screens
|       |-- services/        # API and socket clients
|       `-- utils/           # Pure helper functions
|-- backend/                 # Express API application
|   `-- src/
|       |-- config/          # Runtime and database configuration
|       |-- constants/       # Shared catalogue data
|       |-- controllers/     # Request handlers
|       |-- middleware/      # Authentication and error handling
|       |-- routes/          # HTTP endpoint definitions
|       `-- services/        # Database and domain services
|-- package.json             # Root workspace commands
`-- README.md
```
- Auth: JWT + bcryptjs
- State: React Context API
- APIs: REST with role-based access

## Features

- Login and signup with role support: `admin`, `receptionist`, `staff`
- Reservation CRUD for front-desk workflows
- Order management with GST calculation
- Table management and occupancy tracking
- Billing preview from live order data
- Dashboard metrics for revenue, active orders, and table availability
- Socket.io event hooks for live refresh patterns

## Demo Users

Seeded automatically on first backend start:

- `admin@rooftop.local` / `Password@123`
- `reception@rooftop.local` / `Password@123`
- `staff@rooftop.local` / `Password@123`

## Setup

1. Copy `backend/.env.example` to `backend/.env`. To override the frontend API URL, copy `frontend/.env.example` to `frontend/.env`.
2. Make sure MySQL is running locally and the configured user can create/use the `restaurant` database
3. Install dependencies:

```bash
npm install
```

4. Start the frontend and backend together:

```bash
npm run dev
```

## API Overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/dashboard`
- `GET/POST/PUT/DELETE /api/orders`
- `GET/POST/PUT/DELETE /api/reservations`
- `GET/POST/PUT /api/tables`
- `GET /api/meta/menu`

## Notes

- Frontend dev server: `http://localhost:5173`
- Backend API server: `http://localhost:4000`
- Socket.io is initialized in the backend and used by the dashboard for live refresh events.
- The backend auto-creates the MySQL schema on startup.
- Backend configuration is read from `backend/.env` first.
