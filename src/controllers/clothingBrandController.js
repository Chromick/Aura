const ClothingBrand = require('../models/ClothingBrand');

exports.createClothingBrand = async (req, res) => {
  try {
    const brand = await ClothingBrand.create(req.body);
    res.status(201).json(brand);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar marca de roupa' });
  }
};

exports.getAllClothingBrands = async (req, res) => {
  try {
    const brands = await ClothingBrand.find();
    res.status(200).json(brands);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar marcas de roupa' });
  }
};

exports.getClothingBrandById = async (req, res) => {
  try {
    const brand = await ClothingBrand.findById(req.params.id);
    if (!brand) return res.status(404).json({ error: 'Marca não encontrada' });
    res.status(200).json(brand);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar marca' });
  }
};

exports.updateClothingBrand = async (req, res) => {
  try {
    const brand = await ClothingBrand.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!brand) return res.status(404).json({ error: 'Marca não encontrada' });
    res.status(200).json(brand);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao atualizar marca' });
  }
};

exports.deleteClothingBrand = async (req, res) => {
  try {
    const brand = await ClothingBrand.findByIdAndDelete(req.params.id);
    if (!brand) return res.status(404).json({ error: 'Marca não encontrada' });
    res.status(200).json({ message: 'Marca removida com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao remover marca' });
  }
};
