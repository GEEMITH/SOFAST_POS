const SystemConfig = require('../models/SystemConfig');

// @desc    Get system settings (Module 16)
// @route   GET /api/config
// @access  Private
const getConfig = async (req, res) => {
  try {
    let config = await SystemConfig.findOne();
    if (!config) {
      config = await SystemConfig.create({ 
        companyName: 'SoFast Business App',
        allowNegativeStock: false,
        enableSerialTracking: false
      });
    }
    res.json(config);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update system settings
// @route   PUT /api/config
// @access  Private
const updateConfig = async (req, res) => {
  try {
    const config = await SystemConfig.findOneAndUpdate({}, req.body, { 
      new: true, 
      upsert: true,
      setDefaultsOnInsert: true
    });
    res.json(config);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getConfig, updateConfig };
