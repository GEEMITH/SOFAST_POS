const express = require('express');
const router = express.Router();
const { getGRNs, getGrnHead, getGrnQuery, createGRN, importBulkGRN } = require('../controllers/grnController');

router.route('/').get(getGRNs).post(createGRN);
router.route('/head').get(getGrnHead);
router.route('/query').get(getGrnQuery);
router.route('/bulk').post(importBulkGRN);

module.exports = router;
