const express = require('express');
const router = express.Router();
const { getItems, createItem, updateItem } = require('../controllers/itemController');

router.route('/').get(getItems).post(createItem);
router.route('/:id').put(updateItem);

module.exports = router;
