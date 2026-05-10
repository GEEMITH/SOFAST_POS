const DamageClaimReturnNote = require('../models/DamageClaimReturnNote');

const getAllDamageClaimReturnNotes = async (req, res) => {
  try {
    const notes = await DamageClaimReturnNote.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createDamageClaimReturnNote = async (req, res) => {
  try {
    const created = await DamageClaimReturnNote.create(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateDamageClaimReturnNote = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await DamageClaimReturnNote.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getAllDamageClaimReturnNotes,
  createDamageClaimReturnNote,
  updateDamageClaimReturnNote
};
