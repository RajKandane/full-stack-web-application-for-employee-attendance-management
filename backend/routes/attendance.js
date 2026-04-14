const express = require('express');
const router = express.Router();
const { Attendance } = require('../models');
const authMiddleware = require('../middleware/auth');
const { Op } = require('sequelize');

router.use(authMiddleware);

// CHECK-IN
router.post('/checkin', async (req, res) => {
  try {
    const employeeId = req.employeeId;
    const today = new Date().toISOString().split('T')[0];

    const existingAttendance = await Attendance.findOne({
      where: {
        employeeId,
        date: today
      }
    });

    if (existingAttendance) {
      return res.status(400).json({ error: 'Already checked in today' });
    }

    const attendance = await Attendance.create({
      employeeId,
      date: today,
      checkIn: new Date(),
      checkOut: null,
      totalHours: null
    });

    res.json({
      message: 'Checked in successfully',
      attendance: {
        id: attendance.id,
        date: attendance.date,
        checkIn: attendance.checkIn
      }
    });
  } catch (error) {
    console.error('Check-in error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// CHECK-OUT (UPDATED 🔥)
router.post('/checkout', async (req, res) => {
  try {
    const employeeId = req.employeeId;
    const today = new Date().toISOString().split('T')[0];

    const attendance = await Attendance.findOne({
      where: {
        employeeId,
        date: today
      }
    });

    if (!attendance) {
      return res.status(400).json({ error: 'No check-in found for today' });
    }

    if (attendance.checkOut) {
      return res.status(400).json({ error: 'Already checked out today' });
    }

    const checkOutTime = new Date();
    const checkInTime = new Date(attendance.checkIn);

    const diffMs = checkOutTime - checkInTime;

    // NEW TIME CALCULATION (HOURS + MINUTES + SECONDS)
    const totalSeconds = Math.floor(diffMs / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const formattedTime = `${hours}h ${minutes}m ${seconds}s`;

    await attendance.update({
      checkOut: checkOutTime,
      totalHours: formattedTime
    });

    res.json({
      message: 'Checked out successfully',
      attendance: {
        id: attendance.id,
        date: attendance.date,
        checkIn: attendance.checkIn,
        checkOut: checkOutTime,
        totalHours: formattedTime
      }
    });

  } catch (error) {
    console.error('Check-out error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// STATUS
router.get('/status', async (req, res) => {
  try {
    const employeeId = req.employeeId;
    const today = new Date().toISOString().split('T')[0];

    const attendance = await Attendance.findOne({
      where: {
        employeeId,
        date: today
      }
    });

    if (!attendance) {
      return res.json({ status: 'not_checked_in', attendance: null });
    }

    if (attendance.checkOut) {
      return res.json({ status: 'checked_out', attendance });
    }

    return res.json({ status: 'checked_in', attendance });
  } catch (error) {
    console.error('Status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// HISTORY
router.get('/history', async (req, res) => {
  try {
    const employeeId = req.employeeId;
    const { startDate, endDate, month, year } = req.query;

    let whereClause = { employeeId };

    if (startDate && endDate) {
      whereClause.date = {
        [Op.between]: [startDate, endDate]
      };
    } else if (month && year) {
      const monthNum = parseInt(month);
      const yearNum = parseInt(year);

      const startOfMonth = new Date(yearNum, monthNum - 1, 1);
      const endOfMonth = new Date(yearNum, monthNum, 0);

      whereClause.date = {
        [Op.between]: [
          startOfMonth.toISOString().split('T')[0],
          endOfMonth.toISOString().split('T')[0]
        ]
      };
    }

    const attendances = await Attendance.findAll({
      where: whereClause,
      order: [['date', 'DESC']]
    });

    res.json({ attendances });

  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;