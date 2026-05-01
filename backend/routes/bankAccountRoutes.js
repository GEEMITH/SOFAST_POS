const express = require('express');
const router = express.Router();
const masterController = require('../controllers/masterController');
const Bank = require('../models/Bank');

router.use((req, res, next) => {
  req.Model = Bank;
  next();
});

router.route('/')
  .get(masterController.getAll)
  .post(masterController.create);

router.route('/:id')
  .delete(masterController.remove);

module.exports = router;
