const mongoose = require('mongoose');

const clothingBrandSchema = new mongoose.Schema({
  name: { type: String, required: true },
  countryOfOrigin: { type: String, required: true },
  style: { type: String, required: true },
  headDesigner: { type: String },
  price: { type: Number, required: true },
  edition: { type: String, required: true },
  unitsTotal: { type: Number, required: true },
  description: { type: String },
  imageUrl: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('ClothingBrand', clothingBrandSchema);
