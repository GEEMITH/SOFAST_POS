const ActivityLog = require('../models/ActivityLog');

// @desc    Get all activity logs
// @route   GET /api/logs
// @access  Private (Admin only)
const getLogs = async (req, res) => {
  try {
    const logs = await ActivityLog.find().sort({ timestamp: -1 }).limit(200);
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an activity log
// @route   POST /api/logs
// @access  Private
const createLog = async (req, res) => {
  try {
    const { action, details, userId, username } = req.body;
    const log = new ActivityLog({
      userId,
      username,
      action,
      details,
      ipAddress: req.ip
    });
    await log.save();
    res.status(201).json(log);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getLogs, createLog };
