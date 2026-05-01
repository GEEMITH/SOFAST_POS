const InvoiceNote = require('../models/InvoiceNote');

const getInvoiceNotes = async (req, res) => {
  try {
    const notes = await InvoiceNote.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createInvoiceNote = async (req, res) => {
  try {
    const { remark } = req.body;
    if (!remark) {
      return res.status(400).json({ message: 'Remark is required' });
    }

    const note = new InvoiceNote({ remark });
    const createdNote = await note.save();
    res.status(201).json(createdNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getInvoiceNotes, createInvoiceNote };
