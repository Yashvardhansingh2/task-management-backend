# 🚀 Task Management Backend API

A secure and robust backend built using **Node.js, Express, and PostgreSQL (Prisma ORM)**.

This project implements a Task Management System with OTP-based authentication, JWT token management, rate limiting, activity logging, and secure CRUD operations.

---

## 📌 Features

### 🔐 Authentication & Security
- Email-based OTP login
- OTP expiry & single-use enforcement
- Hashed OTP storage (bcrypt)
- JWT Access Token (15 minutes)
- Refresh Token (7 days)
- Refresh token stored in database
- Token revocation (logout support)
- Rate limiting (auth & general API)

### 📋 Task Management
- Create Task
- View Own Tasks
- Update Own Task
- Delete Own Task
- Strict ownership validation

### 🛡 Security Enhancements
- JWT Authentication Middleware
- Rate Limiting (express-rate-limit)
- Activity Logging (DB stored logs)
- Global Error Handling

### 📄 API Documentation
- Swagger UI Documentation available at `/api-docs`

---

## 🛠 Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT
- bcrypt
- Swagger
- Render (Deployment)

---

## ⚙️ Installation (Local Setup)

### 1️⃣ Clone Repository

```bash
git clone <your-repo-link>
cd task-management-backend

2️⃣ Install Dependencies
npm install

3️⃣ Configure Environment Variables
PORT=8000
DATABASE_URL="your_postgres_connection_string"
JWT_SECRET="your_jwt_secret"
REFRESH_SECRET="your_refresh_secret"

4️⃣ Run Prisma Migration
npx prisma migrate dev

5️⃣ Start Server
npm run dev


⸻

🌍 API Endpoints

Auth Routes
	•	POST /auth/request-otp
	•	POST /auth/verify-otp
	•	POST /auth/refresh
	•	POST /auth/logout

Task Routes
	•	POST /tasks
	•	GET /tasks
	•	PUT /tasks/:id
	•	DELETE /tasks/:id

⸻

📄 API Documentation

Swagger UI: http://localhost:8000/api-docs