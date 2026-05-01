const Item = require('../models/Item');

const normalizeItemPayload = (payload) => {
  const data = { ...payload };

  if (data.selling !== undefined && data.sellingPrice === undefined) {
    data.sellingPrice = data.selling;
  }
  if (data.sellingPrice !== undefined && data.selling === undefined) {
    data.selling = data.sellingPrice;
  }

  if (data.subcatagory && !data.subCategory) {
    data.subCategory = data.subcatagory;
  }
  if (data.subCategory && !data.subcatagory) {
    data.subcatagory = data.subCategory;
  }

  if (data.reorder !== undefined && data.reorderLevel === undefined) {
    data.reorderLevel = data.reorder;
  }
  if (data.reorderLevel !== undefined && data.reorder === undefined) {
    data.reorder = data.reorderLevel;
  }

  if (data.itmTypeCode !== undefined && data.type === undefined) {
    data.type = data.itmTypeCode;
  }

  if (data.note && !data.notes) {
    data.notes = data.note;
  }
  if (data.notes && !data.note) {
    data.note = data.notes;
  }

  if (data.roundOff !== undefined && data.roundOffValue === undefined) {
    data.roundOffValue = data.roundOff;
  }
  if (data.roundOffValue !== undefined && data.roundOff === undefined) {
    data.roundOff = data.roundOffValue;
  }

  return data;
};

// @desc    Get all items
// @route   GET /api/items
// @access  Private
const getItems = async (req, res) => {
  try {
    const items = await Item.find({ status: { $ne: 'N' } }).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an item
// @route   POST /api/items
// @access  Private
const createItem = async (req, res) => {
  try {
    const itemPayload = normalizeItemPayload(req.body);
    const itemExists = await Item.findOne({ code: itemPayload.code });
    if (itemExists) {
      return res.status(400).json({ message: 'Item code already exists' });
    }
    
    const item = new Item(itemPayload);
    const createdItem = await item.save();
    res.status(201).json(createdItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update item
// @route   PUT /api/items/:id
// @access  Private
const updateItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      normalizeItemPayload(req.body),
      { new: true }
    );
    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getItems, createItem, updateItem };
