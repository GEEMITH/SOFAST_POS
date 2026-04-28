const express = require('express');
const router = express.Router();
const { getWorkers, createWorker } = require('../controllers/workerController');

router.route('/').get(getWorkers).post(createWorker);

module.exports = router;
