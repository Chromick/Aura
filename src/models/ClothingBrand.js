const mongoose = require('mongoose');

const clothingBrandSchema = new mongoose.Schema({
  name: { type: String, required: true },
  countryOfOrigin: { type: String, required: true },
  style: { type: String, required: true },
  headDesigner: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('ClothingBrand', clothingBrandSchema);
