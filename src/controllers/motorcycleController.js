const Motorcycle = require('../models/Motorcycle');

exports.createMotorcycle = async (req, res) => {
  try {
    const motorcycle = await Motorcycle.create(req.body);
    res.status(201).json(motorcycle);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar moto' });
  }
};

exports.getAllMotorcycles = async (req, res) => {
  try {
    const motorcycles = await Motorcycle.find();
    res.status(200).json(motorcycles);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar motos' });
  }
};

exports.getMotorcycleById = async (req, res) => {
  try {
    const motorcycle = await Motorcycle.findById(req.params.id);
    if (!motorcycle) return res.status(404).json({ error: 'Moto não encontrada' });
    res.status(200).json(motorcycle);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar moto' });
  }
};

exports.updateMotorcycle = async (req, res) => {
  try {
    const motorcycle = await Motorcycle.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!motorcycle) return res.status(404).json({ error: 'Moto não encontrada' });
    res.status(200).json(motorcycle);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao atualizar moto' });
  }
};

exports.deleteMotorcycle = async (req, res) => {
  try {
    const motorcycle = await Motorcycle.findByIdAndDelete(req.params.id);
    if (!motorcycle) return res.status(404).json({ error: 'Moto não encontrada' });
    res.status(200).json({ message: 'Moto removida com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao remover moto' });
  }
};
