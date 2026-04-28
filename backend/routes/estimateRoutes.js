const express = require('express');
const router = express.Router();
const { getEstimates, createEstimate } = require('../controllers/estimateController');

router.route('/').get(getEstimates).post(createEstimate);

module.exports = router;
