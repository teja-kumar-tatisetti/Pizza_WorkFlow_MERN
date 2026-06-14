# 🍕 PizzaHub — Smart Pizza Delivery & Inventory Management System

A production-quality, full-stack MERN pizza delivery platform inspired by Domino's, Pizza Hut, Swiggy, and Zomato.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + Bcrypt |
| Payments | Razorpay (Test Mode) |
| Email | Nodemailer (Gmail SMTP) |
| Real-time | Socket.io (polling fallback) |
| Charts | Recharts |
| Cron Jobs | node-cron |

---

## 📁 Project Structure

```
Pizza_Flow/
├── client/              # React Frontend (Vite)
│   └── src/
│       ├── components/  # Reusable UI Components
│       ├── contexts/    # Auth & Cart Context
│       ├── hooks/       # Custom React Hooks
│       ├── pages/       # Page Components
│       ├── services/    # Axios API Services
│       └── utils/       # Constants & Helpers
└── server/              # Express Backend
    ├── config/          # DB, Razorpay, Email config
    ├── controllers/     # Route Controllers
    ├── middleware/       # Auth, Admin, Error middleware
    ├── models/          # Mongoose Models
    ├── routes/          # Express Routes
    ├── services/        # Business Logic
    ├── jobs/            # Cron Jobs
    └── utils/           # Helpers
```

---

## ⚡ Quick Start

### 1. Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Razorpay account (test keys)
- Gmail account (for emails)

### 2. Install Dependencies

```bash
# Install root + all dependencies at once
npm run install:all
```

### 3. Configure Environment

Edit `server/.env` with your credentials:
- MongoDB URI
- JWT Secret
- Gmail App Password (Settings → Security → App Passwords)
- Razorpay Test Keys from [razorpay.com/dashboard](https://dashboard.razorpay.com)

### 4. Seed Demo Data (Optional)

```bash
cd server
node seed.js
```

### 5. Run Development Servers

```bash
# From root — starts both frontend (5173) and backend (5000)
npm run dev
```

Open: **http://localhost:5173**

---

## 🔑 Demo Credentials

After seeding, use:

| Role | Email | Password |
|---|---|---|
| Admin | admin@pizzahub.com | admin123 |
| User | user@test.com | user1234 |

---

## 🌟 Features

### Customer
- 🍕 Browse full pizza menu with categories & search
- 🎨 Pizza Customizer — choose base, sauce, cheese & 9+ toppings
- 👁️ Live pizza preview with visual topping overlay
- 💰 Real-time price calculator
- 🛒 Cart with coupon codes, tax & delivery calculation
- 💳 Razorpay payment (UPI, Cards, Netbanking)
- 📍 Live order tracking with animated timeline
- 📧 Email verification & password reset
- 👤 User dashboard — profile, orders, addresses

### Admin
- 📊 Dashboard with revenue charts & KPIs
- 📦 Order management with status updates
- 🍕 Pizza CRUD (add/edit/remove menu items)
- 📋 Inventory management with low-stock alerts
- 🔔 Automated daily low-stock email alerts (8 AM)

---

## 🔒 Security
- JWT-based authentication
- Bcrypt password hashing (12 rounds)
- Razorpay HMAC signature verification
- Role-based access control (user/admin)
- Protected API routes with middleware

---

## 📱 Mobile-First UI
- Fully responsive on all screen sizes
- Framer Motion animations throughout
- Glassmorphism effects
- Dark theme with orange accent
- Smooth transitions & micro-interactions

---

## 🛠️ API Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/verify-email/:token
POST   /api/auth/forgot-password
PUT    /api/auth/reset-password/:token

GET    /api/pizzas              # All pizzas
GET    /api/pizzas/featured     # Featured pizzas
GET    /api/pizzas/:id

POST   /api/payments/create-order
POST   /api/payments/verify

POST   /api/orders              # Create order
GET    /api/orders/my-orders    # User orders
GET    /api/orders/:id

GET    /api/inventory           # Admin only
POST   /api/inventory
PUT    /api/inventory/:id

GET    /api/admin/dashboard     # Admin stats
GET    /api/admin/users
```

---

Made with ❤️ and 🍕 — PizzaHub 2024
"# Pizza_WorkFlow_MERN" 
"# Pizza_WorkFlow_MERN" 
