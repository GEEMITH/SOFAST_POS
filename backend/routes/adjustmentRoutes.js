const express = require('express');
const router = express.Router();
const { getAdjustments, createAdjustment } = require('../controllers/adjustmentController');

router.route('/').get(getAdjustments).post(createAdjustment);

module.exports = router;
