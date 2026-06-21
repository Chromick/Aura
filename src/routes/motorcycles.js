const express = require('express');
const { createMotorcycle, getAllMotorcycles, getMotorcycleById, updateMotorcycle, deleteMotorcycle } = require('../controllers/motorcycleController');
const { verifyToken, requireAdmin } = require('../middlewares/auth');

const router = express.Router();

/**
 * @swagger
 * /motorcycles:
 *   get:
 *     summary: Retorna todas as motos
 *     tags: [Motorcycles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de motos
 */
router.get('/', verifyToken, getAllMotorcycles);

/**
 * @swagger
 * /motorcycles/{id}:
 *   get:
 *     summary: Retorna uma moto por ID
 *     tags: [Motorcycles]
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
 *         description: Detalhes da moto
 */
router.get('/:id', verifyToken, getMotorcycleById);

/**
 * @swagger
 * /motorcycles:
 *   post:
 *     summary: Cadastra uma nova moto (Apenas Admin)
 *     tags: [Motorcycles]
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
 *               - engineCapacity
 *               - price
 *             properties:
 *               model:
 *                 type: string
 *               brand:
 *                 type: string
 *               engineCapacity:
 *                 type: number
 *               price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Moto criada
 */
router.post('/', verifyToken, requireAdmin, createMotorcycle);

/**
 * @swagger
 * /motorcycles/{id}:
 *   put:
 *     summary: Atualiza uma moto (Apenas Admin)
 *     tags: [Motorcycles]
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
 *         description: Moto atualizada
 */
router.put('/:id', verifyToken, requireAdmin, updateMotorcycle);

/**
 * @swagger
 * /motorcycles/{id}:
 *   delete:
 *     summary: Remove uma moto (Apenas Admin)
 *     tags: [Motorcycles]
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
 *         description: Moto removida
 */
router.delete('/:id', verifyToken, requireAdmin, deleteMotorcycle);

module.exports = router;
