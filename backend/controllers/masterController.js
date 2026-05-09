// @desc    Generic Master Data Controller
// Handles basic CRUD for simple models (Color, Brand, etc.)

const getAll = async (req, res) => {
  try {
    const data = await req.Model.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const create = async (req, res) => {
  try {
    const data = { ...req.body };
    
    // Compatibility fix for models using different field names for 'code'
    if (req.Model.modelName === 'JobGroup' && data.code && !data.jg) {
      data.jg = data.code;
    }

    const entry = new req.Model(data);
    const created = await entry.save();
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };

    // Compatibility fix for models using different field names for 'code'
    if (req.Model.modelName === 'JobGroup' && data.code && !data.jg) {
      data.jg = data.code;
    }

    const updated = await req.Model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!updated) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    await req.Model.findByIdAndDelete(id);
    res.json({ message: 'Entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAll, create, update, remove };
