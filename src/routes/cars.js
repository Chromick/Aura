const express = require('express');
const { createCar, getAllCars, getCarById, updateCar, deleteCar } = require('../controllers/carController');
const { verifyToken, requireAdmin } = require('../middlewares/auth');

const router = express.Router();

/**
 * @swagger
 * /cars:
 *   get:
 *     summary: Retorna todos os carros
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de carros
 */
router.get('/', verifyToken, getAllCars);

/**
 * @swagger
 * /cars/{id}:
 *   get:
 *     summary: Retorna um carro por ID
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Detalhes do carro
 */
router.get('/:id', verifyToken, getCarById);

/**
 * @swagger
 * /cars:
 *   post:
 *     summary: Cadastra um novo carro (Apenas Admin)
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - model
 *               - brand
 *               - year
 *               - price
 *             properties:
 *               model:
 *                 type: string
 *               brand:
 *                 type: string
 *               year:
 *                 type: number
 *               price:
 *                 type: number
 *               isArmored:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Carro criado
 */
router.post('/', verifyToken, requireAdmin, createCar);

/**
 * @swagger
 * /cars/{id}:
 *   put:
 *     summary: Atualiza um carro (Apenas Admin)
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               price:
 *                 type: number
 *     responses:
 *       200:
 *         description: Carro atualizado
 */
router.put('/:id', verifyToken, requireAdmin, updateCar);

/**
 * @swagger
 * /cars/{id}:
 *   delete:
 *     summary: Remove um carro (Apenas Admin)
 *     tags: [Cars]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Carro removido
 */
router.delete('/:id', verifyToken, requireAdmin, deleteCar);

module.exports = router;
