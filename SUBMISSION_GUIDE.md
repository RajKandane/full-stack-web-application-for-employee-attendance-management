# Submission Guide - Employee Attendance Portal

## Submitted By
**Candidate Name**: [Your Name]  
**Assignment**: Technical Assessment - Next Stage of Selection Process  
**Company**: KIPL Global  
**Submission Date**: April 13, 2026

---

## 📦 Submission Files

This submission includes the following files:

1. **frontend.zip** - Complete React.js frontend source code
2. **backend.zip** - Complete Node.js backend source code with Sequelize migrations
3. **database.sql** - PostgreSQL database schema and seed data script
4. **README.md** - Comprehensive setup and running instructions

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v14+)
- PostgreSQL (v15)
- Yarn package manager

### Step 1: Database Setup
```bash
# Create database
sudo -u postgres psql -c "CREATE DATABASE attendance_portal;"
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"

# Run the database.sql script
cd backend
sudo -u postgres psql -d attendance_portal -f database.sql
```

### Step 2: Backend Setup
```bash
# Extract backend.zip
unzip backend.zip

# Navigate to backend
cd backend

# Install dependencies
yarn install

# Start server
yarn start
```
Backend will run on: `http://localhost:8001`

### Step 3: Frontend Setup
```bash
# Extract frontend.zip
unzip frontend.zip

# Navigate to frontend
cd frontend

# Install dependencies
yarn install

# Start development server
yarn start
```
Frontend will run on: `http://localhost:3000`

---

## 🔑 Demo Credentials

Login with any of these accounts:

| Username | Password | Department |
|----------|----------|------------|
| john.doe | password123 | Engineering |
| jane.smith | password123 | Marketing |
| bob.johnson | password123 | Sales |

---

## ✅ Key Requirements Implemented

### 1. **Tech Stack** (As Required)
- ✅ Frontend: React.js 19.0.0
- ✅ Backend: Node.js with Express.js
- ✅ Database: PostgreSQL 15
- ✅ ORM: Sequelize with migrations

### 2. **Authentication & Session Management**
- ✅ Username/password login
- ✅ JWT-based session tokens
- ✅ **15-minute inactivity timeout** (HARD REQUIREMENT)
- ✅ Auto-redirect on session expiry
- ✅ Token validation on every request

### 3. **Application Pages**
- ✅ **Login Page** - Secure authentication
- ✅ **Check In/Out Page** - Daily attendance with live status
- ✅ **Timesheet Page** - History with month/date range filtering
- ✅ **Apply Leave Page** - Submit and view leave requests

### 4. **Business Constraints**
- ✅ One check-in per employee per day (database constraint)
- ✅ Session expires after 15 minutes of inactivity
- ✅ Employee-only views (no admin/manager)

---

## 🏗️ Architecture Highlights

### Database Schema
- **employees** - User accounts with bcrypt password hashing
- **attendances** - Daily check-in/out with unique constraint on (employeeId, date)
- **leave_requests** - Leave applications with status tracking
- **sessions** - Active sessions with lastActivity tracking

### Session Management Implementation
- Middleware checks `lastActivity` timestamp on every request
- Automatically expires sessions after 15 minutes (900,000ms)
- Updates `lastActivity` on successful requests
- Frontend intercepts 401 responses and redirects to login

### API Endpoints
All endpoints follow RESTful conventions:
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/attendance/checkin` - Daily check-in
- `POST /api/attendance/checkout` - Daily check-out
- `GET /api/attendance/status` - Current day status
- `GET /api/attendance/history` - Timesheet data
- `POST /api/leave` - Submit leave request
- `GET /api/leave` - View leave requests

---

## 🎨 UI/UX Features

- Modern, professional design with Tailwind CSS
- Responsive layout (mobile-friendly)
- Real-time clock on check-in page
- Visual status indicators (colors, icons)
- Toast notifications for user feedback
- Loading states for better UX

---

## 📊 Testing

### Manual Testing Performed
1. ✅ Login with valid/invalid credentials
2. ✅ Check-in once per day (duplicate prevention)
3. ✅ Check-out with automatic hours calculation
4. ✅ Timesheet filtering by month
5. ✅ Leave request submission and viewing
6. ✅ Session timeout after 15 minutes
7. ✅ Auto-redirect on expired session

### Sample Test Flow
```bash
# Test login
curl -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john.doe","password":"password123"}'

# Response: { "token": "...", "employee": {...} }
```

---

## 📁 Project Structure

```
├── backend/
│   ├── config/database.js
│   ├── migrations/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── seeders/
│   ├── database.sql
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/ui/
│   │   ├── context/AuthContext.js
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
└── README.md
```

---

## 🔒 Security Features

- Passwords hashed using bcrypt (10 salt rounds)
- JWT tokens for stateless authentication
- Session tracking in database for additional security
- CORS configuration for controlled access
- SQL injection prevention via Sequelize ORM
- Input validation on all forms

---

## 💡 Additional Notes

### Why This Tech Stack?
- **React.js**: Industry-standard for SPA development
- **Node.js + Express**: Fast, scalable, JavaScript full-stack
- **PostgreSQL**: Robust relational database with ACID compliance
- **Sequelize**: Professional ORM with migration support

### Production Considerations
For deployment, consider:
1. Change `JWT_SECRET` to a strong random value
2. Set `NODE_ENV=production`
3. Enable HTTPS
4. Configure proper CORS origins
5. Add rate limiting
6. Set up database backups

---

## 📞 Support

For any questions or issues during setup, please contact:
**Email**: hr@kiplglobal.com

---

## ✨ Conclusion

This Employee Attendance Portal demonstrates:
- Full-stack development proficiency
- Clean, maintainable code architecture
- Professional UI/UX design
- Strong understanding of authentication and session management
- Database design best practices
- Attention to requirements and constraints

Thank you for reviewing this submission!
