const Salesperson = require('../models/Salesperson');

// @desc    List salespersons
// @route   GET /api/salespersons
// @access  Admin only
exports.listSalespersons = async (req, res) => {
  try {
    const list = await Salesperson.find().sort({ name: 1 });
    res.json({ success: true, count: list.length, salespersons: list });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create salesperson
// @route   POST /api/salespersons
// @access  Admin only
exports.createSalesperson = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Name and email are required' });
    }

    const existing = await Salesperson.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Salesperson with this email already exists' });
    }

    const sp = await Salesperson.create({ name: name.trim(), email: email.toLowerCase().trim() });
    res.status(201).json({ success: true, salesperson: sp });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Import salespersons from CSV
// @route   POST /api/salespersons/import
// @access  Admin only
exports.importSalespersons = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'CSV file is required' });
    const csv = req.file.buffer.toString('utf8');
    const parse = require('csv-parse/lib/sync');
    const records = parse(csv, { columns: true, skip_empty_lines: true });

    const created = [];
    const skipped = [];

    for (const row of records) {
      const name = (row.name || row.Name || '').trim();
      const email = (row.email || row.Email || '').trim().toLowerCase();
      if (!name || !email) { skipped.push({ row, reason: 'missing name/email' }); continue; }
      const exists = await Salesperson.findOne({ email });
      if (exists) { skipped.push({ row, reason: 'exists' }); continue; }
      const sp = await Salesperson.create({ name, email });
      created.push(sp);
    }

    res.json({ success: true, createdCount: created.length, skippedCount: skipped.length, skipped });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete salesperson
// @route   DELETE /api/salespersons/:id
// @access  Admin only
exports.deleteSalesperson = async (req, res) => {
  try {
    const sp = await Salesperson.findById(req.params.id);
    if (!sp) return res.status(404).json({ success: false, message: 'Not found' });
    await sp.remove();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update salesperson
// @route   PUT /api/salespersons/:id
// @access  Admin only
exports.updateSalesperson = async (req, res) => {
  try {
    const { name, email, active } = req.body;
    const sp = await Salesperson.findById(req.params.id);
    if (!sp) return res.status(404).json({ success: false, message: 'Not found' });

    if (name) sp.name = name.trim();
    if (email) sp.email = email.toLowerCase().trim();
    if (typeof active !== 'undefined') sp.active = !!active;

    await sp.save();
    res.json({ success: true, salesperson: sp });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
