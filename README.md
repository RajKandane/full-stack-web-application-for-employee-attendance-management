# Employee Attendance Portal

A full-stack web application for employee attendance management built with React.js (frontend), Node.js with Express (backend), and PostgreSQL (database).

## Features

- **User Authentication**: Secure login with session management (15-minute inactivity timeout)
- **Check In/Out**: Daily attendance tracking with automatic duplicate prevention
- **Timesheet**: View attendance history by month or date range
- **Leave Management**: Apply for leave and track request status

## Tech Stack

### Frontend
- React.js 19.0.0
- React Router for navigation
- Tailwind CSS for styling
- Shadcn/UI components
- Axios for API calls
- date-fns for date formatting

### Backend
- Node.js with Express.js
- PostgreSQL 15 database
- Sequelize ORM
- JWT for authentication
- bcryptjs for password hashing

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v15)
- Yarn package manager

## Environment Variables

### Backend (.env)
Create a `.env` file in the `/app/backend` directory:

```env
PORT=8001
NODE_ENV=development
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=attendance_portal
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=your-super-secret-jwt-key-change-in-production-12345
SESSION_TIMEOUT=900000
CORS_ORIGINS=*
```

### Frontend (.env)
Create a `.env` file in the `/app/frontend` directory:

```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

## Database Setup

### Method 1: Using the SQL Script (Recommended)

1. Create the PostgreSQL database:
```bash
sudo -u postgres psql -c "CREATE DATABASE attendance_portal;"
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"
```

2. Run the database setup script:
```bash
cd backend
sudo -u postgres psql -d attendance_portal -f database.sql
```

This will create all tables and seed demo data.

### Method 2: Using Sequelize Migrations

1. Create the database:
```bash
sudo -u postgres psql -c "CREATE DATABASE attendance_portal;"
```

2. Run migrations:
```bash
cd backend
npx sequelize-cli db:migrate
```

3. Seed demo data:
```bash
npx sequelize-cli db:seed:all
```

## Installation & Running

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
yarn install
```

3. Start the server:
```bash
yarn start
```

The backend server will run on `http://localhost:8001`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
yarn install
```

3. Start the development server:
```bash
yarn start
```

The frontend will run on `http://localhost:3000`

## Demo Credentials

Use these credentials to login:

- **Username**: `john.doe`
- **Password**: `password123`

Other demo users:
- Username: `jane.smith`, Password: `password123`
- Username: `bob.johnson`, Password: `password123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Attendance
- `POST /api/attendance/checkin` - Check in for the day
- `POST /api/attendance/checkout` - Check out for the day
- `GET /api/attendance/status` - Get today's attendance status
- `GET /api/attendance/history` - Get attendance history (query params: month, year, startDate, endDate)

### Leave Requests
- `POST /api/leave` - Submit a leave request
- `GET /api/leave` - Get all leave requests for the logged-in employee

## Session Management

- Sessions expire after **15 minutes of inactivity** (hard requirement)
- Each API request updates the last activity timestamp
- Expired sessions automatically redirect users to login
- Only one active session per user at a time

## Database Schema

### Tables

1. **employees**: User accounts
   - id, username, password, fullName, email, department

2. **attendances**: Daily attendance records
   - id, employeeId, date, checkIn, checkOut, totalHours
   - Unique constraint: one check-in per employee per day

3. **leave_requests**: Leave applications
   - id, employeeId, startDate, endDate, leaveType, reason, status

4. **sessions**: Active user sessions
   - id, employeeId, token, lastActivity, expiresAt, isActive

## Key Features Implementation

### Check-in Constraint
- Employees can only check in once per calendar day
- Database constraint enforces uniqueness on (employeeId, date)

### Session Timeout
- Implemented using JWT tokens and database session tracking
- Middleware checks last activity on every request
- Auto-expires after 15 minutes of inactivity

### Timesheet Filtering
- Filter by month/year or custom date range
- Displays check-in, check-out times, and total hours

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
└── README.md
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running: `sudo service postgresql status`
- Check credentials in `.env` match your PostgreSQL setup

### Port Conflicts
- Backend default: 8001
- Frontend default: 3000
- Change PORT in `.env` if needed

### Session Expiry
- Default timeout: 15 minutes (900000 ms)
- Modify `SESSION_TIMEOUT` in backend `.env` (value in milliseconds)

## License

MIT
