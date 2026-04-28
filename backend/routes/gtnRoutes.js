const express = require('express');
const router = express.Router();
const { getGTNs, createGTN } = require('../controllers/gtnController');
router.route('/').get(getGTNs).post(createGTN);
module.exports = router;
