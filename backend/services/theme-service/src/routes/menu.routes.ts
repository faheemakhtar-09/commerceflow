import { Router } from "express";
import {
  createMenuItem,
  deleteMenuItem,
  getMenus,
  listMenuItems,
  updateMenuItem,
} from "../controllers/menu-item.controller.js";
import { authenticate, requireRole } from "../middlewares/auth.middleware.js";

const router = Router();
const adminOnly = [authenticate, requireRole("ADMIN")];

/**
 * @openapi
 * /menus:
 *   get:
 *     summary: Get the visible header and footer links, in menu order
 *     tags: [Menus]
 *     responses:
 *       200:
 *         description: Menus
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string, example: Menus }
 *                 data:
 *                   type: object
 *                   properties:
 *                     menus: { $ref: '#/components/schemas/Menus' }
 */
router.get("/menus", getMenus);

/**
 * @openapi
 * /menu-items:
 *   get:
 *     summary: List all links, including hidden ones (admin only)
 *     tags: [Menus]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Menu links
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 */
router.get("/menu-items", adminOnly, listMenuItems);

/**
 * @openapi
 * /menu-items:
 *   post:
 *     summary: Add a link (admin only)
 *     tags: [Menus]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateMenuItem' }
 *     responses:
 *       201:
 *         description: Menu link created
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 */
router.post("/menu-items", adminOnly, createMenuItem);

/**
 * @openapi
 * /menu-items/{id}:
 *   patch:
 *     summary: Update some fields of a link (admin only)
 *     tags: [Menus]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/MenuItemFields' }
 *     responses:
 *       200:
 *         description: Menu link updated
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.patch("/menu-items/:id", adminOnly, updateMenuItem);

/**
 * @openapi
 * /menu-items/{id}:
 *   delete:
 *     summary: Delete a link (admin only)
 *     tags: [Menus]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     responses:
 *       200:
 *         description: Menu link deleted
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.delete("/menu-items/:id", adminOnly, deleteMenuItem);

export default router;
