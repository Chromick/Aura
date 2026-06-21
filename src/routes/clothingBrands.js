const express = require('express');
const { createClothingBrand, getAllClothingBrands, getClothingBrandById, updateClothingBrand, deleteClothingBrand } = require('../controllers/clothingBrandController');
const { verifyToken, requireAdmin } = require('../middlewares/auth');

const router = express.Router();

/**
 * @swagger
 * /clothing-brands:
 *   get:
 *     summary: Retorna todas as marcas de roupas
 *     tags: [ClothingBrands]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de marcas
 */
router.get('/', verifyToken, getAllClothingBrands);

/**
 * @swagger
 * /clothing-brands/{id}:
 *   get:
 *     summary: Retorna uma marca por ID
 *     tags: [ClothingBrands]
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
 *         description: Detalhes da marca
 */
router.get('/:id', verifyToken, getClothingBrandById);

/**
 * @swagger
 * /clothing-brands:
 *   post:
 *     summary: Cadastra uma nova marca de roupa (Apenas Admin)
 *     tags: [ClothingBrands]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - countryOfOrigin
 *               - style
 *             properties:
 *               name:
 *                 type: string
 *               countryOfOrigin:
 *                 type: string
 *               style:
 *                 type: string
 *               headDesigner:
 *                 type: string
 *     responses:
 *       201:
 *         description: Marca criada
 */
router.post('/', verifyToken, requireAdmin, createClothingBrand);

/**
 * @swagger
 * /clothing-brands/{id}:
 *   put:
 *     summary: Atualiza uma marca (Apenas Admin)
 *     tags: [ClothingBrands]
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
 *               headDesigner:
 *                 type: string
 *     responses:
 *       200:
 *         description: Marca atualizada
 */
router.put('/:id', verifyToken, requireAdmin, updateClothingBrand);

/**
 * @swagger
 * /clothing-brands/{id}:
 *   delete:
 *     summary: Remove uma marca (Apenas Admin)
 *     tags: [ClothingBrands]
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
 *         description: Marca removida
 */
router.delete('/:id', verifyToken, requireAdmin, deleteClothingBrand);

module.exports = router;
