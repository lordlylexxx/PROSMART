const mongoose = require('mongoose');

const salespersonSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  active: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Salesperson', salespersonSchema);
