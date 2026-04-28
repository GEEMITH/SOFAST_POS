const express = require('express');
const router = express.Router();
const { getReturns, createReturn } = require('../controllers/returnController');
router.route('/').get(getReturns).post(createReturn);
module.exports = router;
