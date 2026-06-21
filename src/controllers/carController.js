const Car = require('../models/Car');

exports.createCar = async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.status(201).json(car);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar carro' });
  }
};

exports.getAllCars = async (req, res) => {
  try {
    const cars = await Car.find();
    res.status(200).json(cars);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar carros' });
  }
};

exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ error: 'Carro não encontrado' });
    res.status(200).json(car);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar carro' });
  }
};

exports.updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!car) return res.status(404).json({ error: 'Carro não encontrado' });
    res.status(200).json(car);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao atualizar carro' });
  }
};

exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) return res.status(404).json({ error: 'Carro não encontrado' });
    res.status(200).json({ message: 'Carro removido com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao remover carro' });
  }
};
