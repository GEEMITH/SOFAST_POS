const express = require('express');
const router = express.Router();
const { getProductionNotes, createProductionNote } = require('../controllers/productionController');

router.route('/').get(getProductionNotes).post(createProductionNote);

module.exports = router;
