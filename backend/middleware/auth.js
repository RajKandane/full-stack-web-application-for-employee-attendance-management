const jwt = require('jsonwebtoken');
const { Session } = require('../models');

const SESSION_TIMEOUT = parseInt(process.env.SESSION_TIMEOUT) || 900000;

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const session = await Session.findOne({
      where: { token, isActive: true }
    });

    if (!session) {
      return res.status(401).json({ error: 'Invalid or expired session' });
    }

    const now = new Date();
    const lastActivity = new Date(session.lastActivity);
    const timeSinceLastActivity = now - lastActivity;

    if (timeSinceLastActivity > SESSION_TIMEOUT) {
      await session.update({ isActive: false });
      return res.status(401).json({ error: 'Session expired due to inactivity' });
    }

    if (now > new Date(session.expiresAt)) {
      await session.update({ isActive: false });
      return res.status(401).json({ error: 'Session expired' });
    }

    await session.update({ lastActivity: now });

    req.employeeId = decoded.employeeId;
    req.token = token;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    return res.status(500).json({ error: 'Authentication failed' });
  }
};

module.exports = authMiddleware;
