-- =========================
-- DATABASE: attendance_portal
-- =========================

-- Drop tables if exist (for clean setup)
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS leave_requests;
DROP TABLE IF EXISTS attendances;
DROP TABLE IF EXISTS employees;

-- =========================
-- EMPLOYEES TABLE
-- =========================
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    "fullName" VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    department VARCHAR(50),
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- ATTENDANCES TABLE
-- =========================
CREATE TABLE attendances (
    id SERIAL PRIMARY KEY,
    "employeeId" INTEGER NOT NULL,
    date DATE NOT NULL,
    "checkIn" TIMESTAMP NOT NULL,
    "checkOut" TIMESTAMP,
    "totalHours" DECIMAL(5,2),

    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_attendance_employee
        FOREIGN KEY ("employeeId")
        REFERENCES employees(id)
        ON DELETE CASCADE,

    CONSTRAINT unique_employee_date
        UNIQUE ("employeeId", date)
);

-- =========================
-- LEAVE REQUESTS TABLE
-- =========================
CREATE TABLE leave_requests (
    id SERIAL PRIMARY KEY,
    "employeeId" INTEGER NOT NULL,
    "startDate" DATE NOT NULL,
    "endDate" DATE NOT NULL,
    "leaveType" VARCHAR(50) NOT NULL,
    reason TEXT,
    status VARCHAR(20) DEFAULT 'pending',

    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_leave_employee
        FOREIGN KEY ("employeeId")
        REFERENCES employees(id)
        ON DELETE CASCADE
);

-- =========================
-- SESSIONS TABLE
-- =========================
CREATE TABLE sessions (
    id SERIAL PRIMARY KEY,
    "employeeId" INTEGER NOT NULL,
    token VARCHAR(500) NOT NULL,
    "lastActivity" TIMESTAMP NOT NULL,
    "expiresAt" TIMESTAMP NOT NULL,
    "isActive" BOOLEAN DEFAULT true,

    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_session_employee
        FOREIGN KEY ("employeeId")
        REFERENCES employees(id)
        ON DELETE CASCADE
);

-- =========================
-- SAMPLE DATA (OPTIONAL)
-- =========================

INSERT INTO employees (username, password, "fullName", email, department)
VALUES 
('john.doe', '$2a$10$o1FpvggzAIlWcbW8ZGKKAOQxp42//5WllAxN4/ZLysE4BMzBnz.Lq', 'John Doe', 'john@example.com', 'IT'),
('jane.smith', '$2a$10$o1FpvggzAIlWcbW8ZGKKAOQxp42//5WllAxN4/ZLysE4BMzBnz.Lq', 'Jane Smith', 'jane@example.com', 'HR'),
('max.plane', '$2a$10$o1FpvggzAIlWcbW8ZGKKAOQxp42//5WllAxN4/ZLysE4BMzBnz.Lq', 'Max Plane', 'max@example.com', 'IT');
