const Case = require('../models/Case');

// CREATE
exports.createCase = async (req, res) => {
  try {
    const newCase = new Case({
      ...req.body,
      createdAt: new Date()
    });
    await newCase.save();
    res.status(201).json(newCase);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// READ ALL
exports.getCases = async (req, res) => {
  try {
    const cases = await Case.find()
      .populate('customer', 'name')
      .populate('assignedTo', 'username');
    res.json(cases);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// READ ONE
exports.getCase = async (req, res) => {
  try {
    const caseItem = await Case.findById(req.params.id)
      .populate('customer', 'name')
      .populate('assignedTo', 'username');
    if (!caseItem) return res.status(404).json({ message: 'Case not found' });
    res.json(caseItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
exports.updateCase = async (req, res) => {
  try {
    const updated = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Case not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteCase = async (req, res) => {
  try {
    const deleted = await Case.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Case not found' });
    res.json({ message: 'Case deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
