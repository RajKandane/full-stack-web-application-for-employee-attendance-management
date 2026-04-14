const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Employee, Session } = require('../models');

const SESSION_TIMEOUT = parseInt(process.env.SESSION_TIMEOUT) || 900000; //15 minutes

//const SESSION_TIMEOUT = 60000; // 1 minute

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const employee = await Employee.findOne({ where: { username } });

    if (!employee) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(password, employee.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    await Session.update(
      { isActive: false },
      { where: { employeeId: employee.id, isActive: true } }
    );

    const token = jwt.sign(
      { employeeId: employee.id, username: employee.username },
      process.env.JWT_SECRET,
     { expiresIn: '15m' }
      //{ expiresIn: '1m' }
    );

    const expiresAt = new Date(Date.now() + SESSION_TIMEOUT);

    await Session.create({
      employeeId: employee.id,
      token,
      lastActivity: new Date(),
      expiresAt,
      isActive: true
    });

    res.json({
      token,
      employee: {
        id: employee.id,
        username: employee.username,
        fullName: employee.fullName,
        email: employee.email,
        department: employee.department
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/logout', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (token) {
      await Session.update(
        { isActive: false },
        { where: { token } }
      );
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
