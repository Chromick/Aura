const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  model: { type: String, required: true },
  brand: { type: String, required: true },
  year: { type: Number, required: true },
  price: { type: Number, required: true },
  isArmored: { type: Boolean, default: false },
  edition: { type: String, required: true },
  unitsTotal: { type: Number, required: true },
  description: { type: String },
  imageUrl: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);
