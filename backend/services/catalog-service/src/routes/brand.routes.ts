import { Router } from "express";
import {
  createBrand,
  deleteBrand,
  getBrand,
  listBrands,
  updateBrand,
} from "../controllers/brand.controller.js";
import { authenticate, requireRole } from "../middlewares/auth.middleware.js";

const router = Router();
const adminOnly = [authenticate, requireRole("ADMIN")];

/**
 * @openapi
 * /brands:
 *   post:
 *     summary: Create a brand (admin only)
 *     tags: [Brands]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, minLength: 2, maxLength: 100, example: Acme }
 *               description: { type: string, nullable: true, maxLength: 500, example: Sportswear maker }
 *     responses:
 *       201:
 *         description: Brand created
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       409:
 *         description: A brand with this name already exists
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/", adminOnly, createBrand);

/**
 * @openapi
 * /brands:
 *   get:
 *     summary: List brands
 *     tags: [Brands]
 *     responses:
 *       200:
 *         description: Brands
 */
router.get("/", listBrands);

/**
 * @openapi
 * /brands/{id}:
 *   get:
 *     summary: Get a brand
 *     tags: [Brands]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     responses:
 *       200:
 *         description: Brand details
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.get("/:id", getBrand);

/**
 * @openapi
 * /brands/{id}:
 *   put:
 *     summary: Replace the name and description of a brand (admin only)
 *     tags: [Brands]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, minLength: 2, maxLength: 100, example: Acme }
 *               description: { type: string, nullable: true, maxLength: 500, example: Sportswear maker }
 *     responses:
 *       200:
 *         description: Brand updated
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409:
 *         description: A brand with this name already exists
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.put("/:id", adminOnly, updateBrand);

/**
 * @openapi
 * /brands/{id}:
 *   delete:
 *     summary: Delete a brand (admin only)
 *     tags: [Brands]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     responses:
 *       200:
 *         description: Brand deleted
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409:
 *         description: The brand still has products
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.delete("/:id", adminOnly, deleteBrand);

export default router;
