const express = require('express');
const router = express.Router();
const {
  getAllDamageClaimReturnNotes,
  createDamageClaimReturnNote,
  updateDamageClaimReturnNote
} = require('../controllers/damageClaimReturnNoteController');

router.route('/')
  .get(getAllDamageClaimReturnNotes)
  .post(createDamageClaimReturnNote);

router.route('/:id')
  .put(updateDamageClaimReturnNote);

module.exports = router;
