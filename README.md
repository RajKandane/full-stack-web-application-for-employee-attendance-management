# Employee Attendance Portal

A full-stack web application for employee attendance management built with **React.js (frontend)**, **Node.js with Express (backend)**, and **PostgreSQL (database)**.

---

## Employee Attendance Portal

<div align="center">
  <p>Check out the Employee Attendance Portal in action on YouTube:</p>
  <a href="https://youtu.be/MYwzNzXvgZo">
    <img src="https://img.youtube.com/vi/MYwzNzXvgZo/0.jpg" alt="Employee Attendance Portal Demo">
  </a>
</div>

## 🚀 Features

### 🔐 User Authentication

* Secure login using JWT
* Session expires after **15 minutes of inactivity**

### 🕒 Check In / Check Out

* Only one check-in per day
* Prevents duplicate entries
* Automatically calculates working hours

### 📊 Timesheet

* View attendance history
* Filter by month or date range
* Displays hours in **hours, minutes, seconds**

### 📝 Leave Management

* Apply for leave
* View leave history
* Track status (pending)

---

## 🛠 Tech Stack

### Frontend

* React.js
* React Router
* Tailwind CSS
* Shadcn/UI
* Axios
* date-fns

### Backend

* Node.js
* Express.js
* PostgreSQL
* Sequelize ORM
* JWT Authentication
* bcryptjs

---

## 📦 Prerequisites

* Node.js (v14+)
* PostgreSQL
* npm

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

```env
PORT=8001
NODE_ENV=development
DB_USER=postgres
DB_PASSWORD=root
DB_NAME=attendance_portal
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=your-super-secret-jwt-key-change-in-production-12345
SESSION_TIMEOUT=900000
CORS_ORIGINS=*
```

### Frontend (`frontend/.env`)

```env
REACT_APP_BACKEND_URL=http://localhost:8001
WDS_SOCKET_PORT=443
ENABLE_HEALTH_CHECK=false
```

---

## 🗄️ Database Setup

### Step 1: Create Database

```bash
psql -U postgres
```

```sql
CREATE DATABASE attendance_portal;
```

---

### Step 2: Run SQL Script

```bash
cd backend
psql -U postgres -d attendance_portal -f database.sql
```

✔ This will:

* Create tables
* Add relationships
* Insert demo data

---

## ▶️ Run the Application

### Backend

```bash
cd backend
npm install
npm start
```

Backend runs on:
http://localhost:8001

---

### Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on:
http://localhost:3000

---

## 🔐 Demo Credentials

```text
Username: john.doe
Password: password123
```

Other users:

* jane.smith / password123
* max.plane / password123

---

## 🔌 API Endpoints

### Auth

* POST `/api/auth/login`
* POST `/api/auth/logout`

### Attendance

* POST `/api/attendance/checkin`
* POST `/api/attendance/checkout`
* GET `/api/attendance/status`
* GET `/api/attendance/history`

### Leave

* POST `/api/leave`
* GET `/api/leave`

---

## ⏳ Session Management

* 15-minute inactivity timeout
* Stored in `sessions` table
* Middleware validates session on every request

---

## 🧱 Database Tables

* **employees**
* **attendances**
* **leave_requests**
* **sessions**

---

## ⚠️ Important Constraints

* ❗ Only **1 check-in per day**
* ❗ Session expires after **15 minutes**
* ❗ All APIs require authentication

---

## 🐞 Troubleshooting

### Database Issues

* Ensure PostgreSQL is running
* Check `.env` credentials

### Port Issues

* Change `PORT` if already in use

### Session Issues

* Check `SESSION_TIMEOUT`

---

## 🏁 Conclusion

This project fulfills all assignment requirements:

* ✔ Full-stack implementation
* ✔ Authentication with session timeout
* ✔ Attendance tracking
* ✔ Leave management
* ✔ PostgreSQL + Sequelize
* ✔ Clean UI with React

---

## 📄 License

MIT


## Project Structure

```
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── migrations/
│   ├── models/
│   │   ├── index.js
│   │   ├── employee.js
│   │   ├── attendance.js
│   │   ├── leaveRequest.js
│   │   └── session.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── attendance.js
│   │   └── leave.js
│   ├── middleware/
│   │   └── auth.js
│   ├── seeders/
│   ├── .sequelizerc
│   ├── database.sql
│   ├── package.json
│   ├── server.js
│   └── .env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── ui/
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── DashboardLayout.js
│   │   │   ├── CheckInOutPage.js
│   │   │   ├── TimesheetPage.js
│   │   │   └── LeavePage.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── package.json
│   └── .env
└── database.sql
└── README.md
```

