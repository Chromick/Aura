const mongoose = require('mongoose');

const motorcycleSchema = new mongoose.Schema({
  model: { type: String, required: true },
  brand: { type: String, required: true },
  engineCapacity: { type: Number, required: true },
  price: { type: Number, required: true },
  edition: { type: String, required: true },
  unitsTotal: { type: Number, required: true },
  description: { type: String },
  imageUrl: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Motorcycle', motorcycleSchema);
