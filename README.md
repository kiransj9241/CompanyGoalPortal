# 🎯 JANMITRA — Enterprise Goal Setting & Tracking Portal

A production-ready, full-stack **In-House Goal Setting & Tracking Platform** built for modern enterprises. Replace manual spreadsheets and email chains with a centralized, role-driven digital system for setting, tracking, approving, and auditing organizational goals.

---

## 🌟 Project Overview

JANMITRA is a comprehensive enterprise goal management system enabling organizations to define, assign, approve, and monitor goals across every level — from individual employees to departments and the entire company. It features a sophisticated, modern UI built with glassmorphism design, dynamic animations, and a fully responsive layout.

---

## ✨ Key Features

### 👤 Role-Based Access Control (3 Login Types)
| Role | Access |
|------|--------|
| **Employee** | Set personal goals, track progress, submit updates |
| **Manager** | Review & approve team goals, view team analytics |
| **Admin** | Manage all users, departments, goals; view audit logs |

### 📊 Dashboards
- **Employee Dashboard**: Personal goal progress overview, quarterly performance charts, KPI tracking
- **Manager Dashboard**: Team goals, pending approvals, team performance breakdown
- **Admin Dashboard**: Organization-wide analytics, system metrics, full user control

### 🎯 Goal Management
- Create goals with KPI categories, deadlines, weighted percentages
- Goal approval workflow: Employee → Manager Approval → Locked
- Quarterly progress tracking with percentage completion
- Goals must total 100% weightage before submission enforcement
- Status tracking: `Not Started` → `Pending Approval` → `Approved` → `On Track` → `Completed`

### 🏢 Admin Features
- **User Management**: Create, activate/deactivate, assign roles and departments
- **Department Management**: Create and manage departments with manager assignments
- **Audit Logs**: Track all significant actions across the system for governance

### 🎨 Premium UI/UX
- **Glassmorphism Design**: Frosted-glass panels throughout the interface
- **Animated Background**: Dynamic mesh blob gradient that shifts across pages
- **Dark Mode**: Full dark/light mode toggle persisted in localStorage
- **Framer Motion**: Smooth page and card entry animations
- **Responsive Layout**: Works cleanly across desktop screens

---

## 🛠️ Technology Stack

### Frontend (`/client`)
| Tool | Purpose |
|------|---------|
| React 19 | UI Component Library |
| Vite 8 | Fast Build Tool & Dev Server |
| Tailwind CSS v3 | Utility-first Styling |
| Framer Motion | Animations |
| Recharts | Data Charts & Graphs |
| Lucide React | Icon Library |
| React Router v7 | Client-Side Routing |
| Axios | API Calls |

### Backend (`/server`)
| Tool | Purpose |
|------|---------|
| Node.js + Express | REST API Server |
| MongoDB + Mongoose | Database & ODM |
| JSON Web Token (JWT) | Authentication |
| Bcrypt.js | Password Hashing |
| Morgan | HTTP Request Logging |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A MongoDB Atlas account (or local MongoDB)

### 1. Clone the repository
```bash
git clone https://github.com/kiransj9241/CompanyGoalPortal.git
cd CompanyGoalPortal
```

### 2. Configure the Backend
```bash
cd server
npm install
```

Create a `.env` file in `/server`:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### 3. Seed the Database
```bash
node seed.js
```

This creates 3 default logins with departments and sample goals.

### 4. Start the Backend
```bash
npm start
```

### 5. Configure and Start the Frontend
```bash
cd ../client
npm install
npm run dev
```

Visit `http://localhost:5173`

---

## 🔑 Default Login Credentials

> After running `node seed.js` in the server directory:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@company.com` | `password123` |
| **Manager** | `manager@company.com` | `password123` |
| **Employee** | `employee@company.com` | `password123` |

---

## 📁 Project Structure

```
hack/
├── client/                   # React Frontend
│   ├── src/
│   │   ├── components/       # Reusable UI components (Layout, Sidebar, GoalModal...)
│   │   ├── pages/            # Route-level pages (Dashboard, MyGoals, Admin...)
│   │   ├── context/          # Global Auth state (AuthContext)
│   │   └── utils/            # Axios API instance
│   ├── tailwind.config.js    # Custom Tailwind theme (glassmorphism, animations)
│   └── index.css             # Global styles and glass utility classes
│
├── server/                   # Node.js Backend
│   ├── controllers/          # Business logic (auth, goals, admin, AI)
│   ├── models/               # Mongoose schemas (User, Goal, Department, Audit...)
│   ├── routes/               # Express routes per resource
│   ├── middleware/            # Auth middleware
│   ├── seed.js               # Database seeder script
│   └── index.js              # Server entry point
│
└── README.md
```

---

## 🔒 Security Features
- **JWT Authentication** with 30-day token expiry
- **Password Hashing** via bcryptjs (10 salt rounds)
- **Protected Routes** on both frontend (React) and backend (Express middleware)
- **Role-Based Route Guards** — pages strictly enforce access by role
- **MongoDB Atlas** with IP whitelist and encrypted connections

---

## 📜 License
This project is for internal enterprise use by JANMITRA.
