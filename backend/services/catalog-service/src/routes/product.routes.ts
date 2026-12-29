import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
  updateProductStatus,
} from "../controllers/product.controller.js";
import {
  authenticate,
  authenticateIfPresent,
  requireRole,
} from "../middlewares/auth.middleware.js";

const router = Router();
// The service also checks that a vendor owns the product.
const vendorOrAdmin = [authenticate, requireRole("VENDOR", "ADMIN")];

/**
 * @openapi
 * /products:
 *   post:
 *     summary: Create a product as a draft (vendor only)
 *     tags: [Products]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, price, categoryId]
 *             properties:
 *               name: { type: string, minLength: 2, maxLength: 200, example: Running Shoes }
 *               description: { type: string, nullable: true, maxLength: 5000, example: Lightweight shoes }
 *               price: { type: number, minimum: 0.01, example: 59.99, description: At most 2 decimal places }
 *               categoryId: { type: string, format: uuid }
 *               brandId: { type: string, format: uuid, nullable: true }
 *               images:
 *                 type: array
 *                 maxItems: 10
 *                 description: In display order. The first is the main image
 *                 items:
 *                   type: object
 *                   required: [url]
 *                   properties:
 *                     url: { type: string, format: uri, example: 'https://example.com/shoe.jpg' }
 *                     altText: { type: string, nullable: true, maxLength: 255 }
 *     responses:
 *       201:
 *         description: Product created
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 */
router.post("/", authenticate, requireRole("VENDOR"), createProduct);

/**
 * @openapi
 * /products:
 *   get:
 *     summary: "List, search, filter and sort products"
 *     tags: [Products]
 *     security: [{}, { bearerAuth: [] }]
 *     parameters:
 *       - { in: query, name: page, schema: { type: integer, minimum: 1, default: 1 } }
 *       - { in: query, name: limit, schema: { type: integer, minimum: 1, maximum: 100, default: 20 } }
 *       - { in: query, name: search, description: Text in the name or description, schema: { type: string, maxLength: 100 } }
 *       - { in: query, name: categoryId, schema: { type: string, format: uuid } }
 *       - { in: query, name: brandId, schema: { type: string, format: uuid } }
 *       - { in: query, name: vendorId, schema: { type: string, format: uuid } }
 *       - { in: query, name: minPrice, schema: { type: number, minimum: 0 } }
 *       - { in: query, name: maxPrice, schema: { type: number, minimum: 0 } }
 *       - { in: query, name: status, description: Vendors get only their own products for any value except ACTIVE, schema: { type: string, enum: [ACTIVE, DRAFT, INACTIVE, ALL], default: ACTIVE } }
 *       - { in: query, name: sort, schema: { type: string, enum: [newest, price_asc, price_desc, name_asc], default: newest } }
 *     responses:
 *       200:
 *         description: Products
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 */
router.get("/", authenticateIfPresent, listProducts);

/**
 * @openapi
 * /products/{id}:
 *   get:
 *     summary: Get a product
 *     tags: [Products]
 *     security: [{}, { bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     responses:
 *       200:
 *         description: Product details
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.get("/:id", authenticateIfPresent, getProduct);

/**
 * @openapi
 * /products/{id}:
 *   put:
 *     summary: Replace a product's details and images (its vendor or an admin)
 *     tags: [Products]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, price, categoryId]
 *             properties:
 *               name: { type: string, minLength: 2, maxLength: 200, example: Running Shoes }
 *               description: { type: string, nullable: true, maxLength: 5000, example: Lightweight shoes }
 *               price: { type: number, minimum: 0.01, example: 59.99, description: At most 2 decimal places }
 *               categoryId: { type: string, format: uuid }
 *               brandId: { type: string, format: uuid, nullable: true }
 *               images:
 *                 type: array
 *                 maxItems: 10
 *                 description: In display order. The first is the main image
 *                 items:
 *                   type: object
 *                   required: [url]
 *                   properties:
 *                     url: { type: string, format: uri, example: 'https://example.com/shoe.jpg' }
 *                     altText: { type: string, nullable: true, maxLength: 255 }
 *     responses:
 *       200:
 *         description: Product updated
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.put("/:id", vendorOrAdmin, updateProduct);

/**
 * @openapi
 * /products/{id}/status:
 *   patch:
 *     summary: Change a product's status (its vendor or an admin)
 *     tags: [Products]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status]
 *             properties:
 *               status: { type: string, enum: [DRAFT, ACTIVE, INACTIVE] }
 *     responses:
 *       200:
 *         description: Product status updated
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.patch("/:id/status", vendorOrAdmin, updateProductStatus);

/**
 * @openapi
 * /products/{id}:
 *   delete:
 *     summary: Delete a product and its images (its vendor or an admin)
 *     tags: [Products]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     responses:
 *       200:
 *         description: Product deleted
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.delete("/:id", vendorOrAdmin, deleteProduct);

export default router;
