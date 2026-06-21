const mongoose = require('mongoose');

const motorcycleSchema = new mongoose.Schema({
  model: { type: String, required: true },
  brand: { type: String, required: true },
  engineCapacity: { type: Number, required: true }, // cilindradas
  price: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Motorcycle', motorcycleSchema);
