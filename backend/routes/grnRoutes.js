const express = require('express');
const router = express.Router();
const { getGRNs, createGRN, importBulkGRN } = require('../controllers/grnController');

router.route('/').get(getGRNs).post(createGRN);
router.route('/bulk').post(importBulkGRN);

module.exports = router;
