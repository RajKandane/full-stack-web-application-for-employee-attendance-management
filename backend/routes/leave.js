const express = require('express');
const router = express.Router();
const { LeaveRequest } = require('../models');
const authMiddleware = require('../middleware/auth');
const { Op } = require('sequelize');

router.use(authMiddleware);

router.post('/', async (req, res) => {
  try {
    const { startDate, endDate, leaveType, reason } = req.body;
    const employeeId = req.employeeId;

    if (!startDate || !endDate || !leaveType || !reason) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({ error: 'Start date must be before end date' });
    }

    const leaveRequest = await LeaveRequest.create({
      employeeId,
      startDate,
      endDate,
      leaveType,
      reason,
      status: 'pending'
    });

    res.status(201).json({
      message: 'Leave request submitted successfully',
      leaveRequest
    });
  } catch (error) {
    console.error('Leave request error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/', async (req, res) => {
  try {
    const employeeId = req.employeeId;

    const leaveRequests = await LeaveRequest.findAll({
      where: { employeeId },
      order: [['createdAt', 'DESC']]
    });

    res.json({ leaveRequests });
  } catch (error) {
    console.error('Get leave requests error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
