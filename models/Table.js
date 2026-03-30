const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema({
  number: { type: Number, required: true, unique: true },
  status: { type: String, enum: ['empty','occupied'], default: 'empty' },
  seats:  { type: Number, default: 4 },
}, { timestamps: true });

module.exports = mongoose.model('Table', tableSchema);
