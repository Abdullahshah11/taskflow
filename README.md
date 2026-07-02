# ⚡ TaskFlow — Full Stack Task Management Platform

A production-grade Task Management Platform built for the **ITSimplera Full Stack Web Development Internship — Week 1 Task**.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Axios, Recharts, React Toastify |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Dev Tools | Nodemon, Morgan |

---

## Features Implemented

### Core Requirements
- ✅ User Registration & Login
- ✅ JWT Authentication + Auto Logout on Expiry
- ✅ Password Hashing (bcryptjs)
- ✅ Protected Routes (frontend + backend)
- ✅ CRUD Operations for Tasks
- ✅ Responsive UI (mobile-first)
- ✅ Dark / Light Theme Toggle
- ✅ Toast Notifications
- ✅ Form Validation (client + server)
- ✅ Centralized Error Handling
- ✅ Proper HTTP Status Codes

### Pages
- Login, Register, Dashboard, My Tasks, Create Task, Edit Task, Profile

### Additional Features (5+)
- ✅ Search Tasks (by title/description)
- ✅ Filter by Status
- ✅ Filter by Priority
- ✅ Pagination
- ✅ User Profile Update
- ✅ Password Change
- ✅ Dashboard Statistics (total, pending, overdue, by priority/status)
- ✅ Recent Activity Panel
- ✅ Responsive Charts (Recharts — Pie + Bar)
- ✅ Auto Logout after JWT Expiration

---

## Project Structure

```
Task-Management-System/
├── client/                     # React frontend
│   ├── public/
│   └── src/
│       ├── components/         # AppLayout, TaskForm, PrivateRoute
│       ├── context/            # AuthContext, ThemeContext
│       ├── pages/              # All page components
│       ├── services/           # Axios API calls (authService, taskService)
│       └── styles/             # Global CSS design system
├── server/                     # Node/Express backend
│   ├── config/                 # MongoDB connection
│   ├── controllers/            # authController, taskController
│   ├── middleware/             # auth, error, validation, asyncHandler
│   ├── models/                 # User, Task (Mongoose schemas)
│   ├── routes/                 # authRoutes, taskRoutes
│   └── utils/                  # generateToken
├── .gitignore
├── package.json
└── README.md
```

---

## API Endpoints

### Auth  (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Register new user |
| POST | `/login` | Public | Login, get JWT |
| GET | `/profile` | Private | Get own profile |
| PUT | `/profile` | Private | Update profile |
| PUT | `/change-password` | Private | Change password |

### Tasks  (`/api/tasks`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Private | Get tasks (search, filter, paginate) |
| POST | `/` | Private | Create task |
| GET | `/:id` | Private | Get single task |
| PUT | `/:id` | Private | Update task |
| DELETE | `/:id` | Private | Delete task |
| GET | `/stats/summary` | Private | Dashboard statistics |

Query params for `GET /tasks`: `search`, `status`, `priority`, `page`, `limit`, `sortBy`

---

## Getting Started

### Prerequisites
- Node.js (LTS)
- MongoDB Community Server running locally

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd Task-Management-System
```

### 2. Setup the server
```bash
cd server
cp .env.example .env
# Edit .env — set MONGO_URI and JWT_SECRET
npm install
npm run dev
```

### 3. Setup the client
```bash
cd ../client
cp .env.example .env
# REACT_APP_API_URL=http://localhost:5000/api
npm install
npm start
```

App runs at `http://localhost:3000`, API at `http://localhost:5000`.

---

## Environment Variables

**server/.env**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/task_management
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:3000
```

**client/.env**
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Git Workflow
```bash
git init
git add .
git commit -m "feat: initial full stack implementation"
git remote add origin <your-github-url>
git push -u origin main
```

Suggested commit conventions: `feat:`, `fix:`, `refactor:`, `docs:`, `style:`

---

## Evaluation Checklist
- [x] Code Quality — modular, clean separation of concerns
- [x] Project Structure — follows required layout exactly
- [x] UI/UX Design — custom design system, Space Grotesk + Inter typography
- [x] API Design — RESTful, versioned under `/api`
- [x] Authentication Security — JWT, bcrypt, protected routes
- [x] Database Design — indexed, validated Mongoose schemas
- [x] Responsiveness — mobile-friendly, hamburger menu, fluid grid
- [x] Documentation — this README
