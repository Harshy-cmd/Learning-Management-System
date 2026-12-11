# LearnSphere Learning Management System

LearnSphere is a full-stack learning and course commerce platform built with React, Vite, Express, and Node.js. It includes role-based dashboards, course enrollment and lesson progress, a product store, cart and checkout flows, order tracking, profile management, and an admin portal.

## Features

- Student, instructor, and administrator roles
- JWT authentication and protected routes
- Public course catalog and course details
- Course enrollment and lesson completion tracking
- Student, instructor, and admin dashboards
- Instructor course creation and editing
- Product catalog, shopping cart, and checkout
- Order history and order status updates
- Profile editing and avatar uploads
- Admin management of users and orders
- Demo seed data for immediate local use

## Tech Stack

**Frontend**

- React 18
- Vite
- React Router
- Axios

**Backend**

- Node.js
- Express
- JSON Web Tokens
- bcryptjs
- MongoDB/Mongoose support
- Base64 image upload utilities

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB only if you want to enable the optional database connection

## Installation

Install dependencies for the root project and both applications:

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

## Environment Configuration

Start with the provided environment examples:

**Windows**

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

**macOS/Linux**

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Backend variables:

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `5000` | Express API port |
| `JWT_SECRET` | Demo secret | Secret used to sign authentication tokens |
| `MONGODB_URI` | Not set | Optional MongoDB connection URI |
| `CLIENT_URL` | `http://localhost:5173` | Allowed frontend origin for CORS |

Frontend variable:

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_URL` | `/api` | API base URL |

When `MONGODB_URI` is missing or a MongoDB connection fails, the application starts in demo in-memory mode. Demo data and changes are reset when the backend restarts.

## Running the Application

Run both the frontend and backend from the repository root:

```bash
npm run dev
```

Open:

- Frontend: `http://localhost:5173`
- Backend health check: `http://localhost:5000/api/health`

You can also run the applications separately:

```bash
npm --prefix backend run dev
npm --prefix frontend run dev
```

## Demo Accounts

The demo store is initialized with these accounts:

| Role | Email | Password |
| --- | --- | --- |
| Student | `student@learnsphere.com` | `Password123` |
| Instructor | `instructor@learnsphere.com` | `Password123` |
| Administrator | `admin@learnsphere.com` | `Password123` |

Use the regular login page for all accounts or the dedicated administrator login at `/admin/login`.

## Available Scripts

Run these from the repository root:

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the frontend and backend concurrently |
| `npm run build` | Creates a production frontend build |
| `npm run start` | Starts the backend server |

## Project Structure

```text
.
├── backend/
│   ├── src/
│   │   ├── config/       # Database configuration
│   │   ├── data/         # Demo seed data and in-memory store
│   │   ├── middleware/   # Authentication and authorization
│   │   ├── routes/       # Express route modules
│   │   ├── utils/        # Upload and server utilities
│   │   └── validators/   # Request validation
│   └── uploads/          # Uploaded avatar files
├── frontend/
│   └── src/
│       ├── components/   # Shared UI components
│       ├── context/      # Authentication and cart state
│       ├── pages/        # Route-level screens
│       ├── services/     # API client
│       └── utils/        # Frontend helpers
└── package.json          # Root development scripts
```

## API Overview

| Area | Main routes |
| --- | --- |
| Authentication | `/api/auth/register`, `/api/auth/login`, `/api/auth/admin/login`, `/api/auth/me` |
| Profile | `/api/profile` |
| Courses | `/api/public/courses`, `/api/categories`, `/api/courses` |
| Products | `/api/products` |
| Cart | `/api/cart` |
| Orders | `/api/orders` |
| Admin | `/api/admin/dashboard`, `/api/admin/users`, `/api/admin/orders` |

Protected API routes require a bearer token:

```text
Authorization: Bearer <token>
```

## Production Build

Build the frontend:

```bash
npm run build
```

The generated files are placed in `frontend/dist`. Configure `VITE_API_URL` to point to the deployed API before building.