const express = require('express');
const router = express.Router();
const { getDamages, createDamage } = require('../controllers/damageController');
router.route('/').get(getDamages).post(createDamage);
module.exports = router;
