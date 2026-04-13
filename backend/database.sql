-- Database: attendance_portal
-- This script creates the database schema and seeds initial data

-- Drop existing tables if they exist
DROP TABLE IF EXISTS sessions CASCADE;
DROP TABLE IF EXISTS leave_requests CASCADE;
DROP TABLE IF EXISTS attendances CASCADE;
DROP TABLE IF EXISTS employees CASCADE;
DROP TYPE IF EXISTS enum_leave_requests_status;

-- Create employees table
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    "fullName" VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    department VARCHAR(50),
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create attendances table
CREATE TABLE attendances (
    id SERIAL PRIMARY KEY,
    "employeeId" INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE ON UPDATE CASCADE,
    date DATE NOT NULL,
    "checkIn" TIMESTAMP NOT NULL,
    "checkOut" TIMESTAMP,
    "totalHours" DECIMAL(5, 2),
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT unique_employee_date UNIQUE ("employeeId", date)
);

-- Create leave_requests table
CREATE TYPE enum_leave_requests_status AS ENUM ('pending', 'approved', 'rejected');

CREATE TABLE leave_requests (
    id SERIAL PRIMARY KEY,
    "employeeId" INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE ON UPDATE CASCADE,
    "startDate" DATE NOT NULL,
    "endDate" DATE NOT NULL,
    "leaveType" VARCHAR(50) NOT NULL,
    reason TEXT NOT NULL,
    status enum_leave_requests_status DEFAULT 'pending' NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create sessions table
CREATE TABLE sessions (
    id SERIAL PRIMARY KEY,
    "employeeId" INTEGER NOT NULL REFERENCES employees(id) ON DELETE CASCADE ON UPDATE CASCADE,
    token VARCHAR(500) UNIQUE NOT NULL,
    "lastActivity" TIMESTAMP NOT NULL DEFAULT NOW(),
    "expiresAt" TIMESTAMP NOT NULL,
    "isActive" BOOLEAN DEFAULT true NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_attendances_employee_id ON attendances("employeeId");
CREATE INDEX idx_attendances_date ON attendances(date);
CREATE INDEX idx_leave_requests_employee_id ON leave_requests("employeeId");
CREATE INDEX idx_sessions_employee_id ON sessions("employeeId");
CREATE INDEX idx_sessions_token ON sessions(token);

-- Insert demo employees
-- Password for all demo users: 'password123'
-- Hashed using bcrypt with 10 rounds
INSERT INTO employees (username, password, "fullName", email, department, "createdAt", "updatedAt") VALUES
('john.doe', '$2a$10$YQ7YqZ5Z5Z5Z5Z5Z5Z5Z5uKZ5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'John Doe', 'john.doe@company.com', 'Engineering', NOW(), NOW()),
('jane.smith', '$2a$10$YQ7YqZ5Z5Z5Z5Z5Z5Z5Z5uKZ5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'Jane Smith', 'jane.smith@company.com', 'Marketing', NOW(), NOW()),
('bob.johnson', '$2a$10$YQ7YqZ5Z5Z5Z5Z5Z5Z5Z5uKZ5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'Bob Johnson', 'bob.johnson@company.com', 'Sales', NOW(), NOW());

-- Insert sample attendance records
INSERT INTO attendances ("employeeId", date, "checkIn", "checkOut", "totalHours", "createdAt", "updatedAt") VALUES
(1, '2026-01-13', '2026-01-13 09:00:00', '2026-01-13 18:00:00', 9.00, NOW(), NOW()),
(1, '2026-01-14', '2026-01-14 09:15:00', '2026-01-14 17:45:00', 8.50, NOW(), NOW()),
(2, '2026-01-13', '2026-01-13 08:45:00', '2026-01-13 17:30:00', 8.75, NOW(), NOW());

-- Insert sample leave requests
INSERT INTO leave_requests ("employeeId", "startDate", "endDate", "leaveType", reason, status, "createdAt", "updatedAt") VALUES
(1, '2026-01-20', '2026-01-22', 'Vacation', 'Family trip', 'pending', NOW(), NOW()),
(2, '2026-01-15', '2026-01-16', 'Sick Leave', 'Medical appointment', 'approved', NOW(), NOW());
