import { Router } from "express";
import {
  activateTheme,
  createTheme,
  deleteTheme,
  getActiveTheme,
  getTheme,
  listThemes,
  updateTheme,
} from "../controllers/theme.controller.js";
import { authenticate, requireRole } from "../middlewares/auth.middleware.js";

const router = Router();
const adminOnly = [authenticate, requireRole("ADMIN")];

/**
 * @openapi
 * /themes/active:
 *   get:
 *     summary: Get the theme the site uses now
 *     tags: [Themes]
 *     responses:
 *       200:
 *         description: Active theme
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string, example: Active theme }
 *                 data:
 *                   type: object
 *                   properties:
 *                     theme: { $ref: '#/components/schemas/Theme' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
// Must stay above /:id, which would read "active" as an id.
router.get("/active", getActiveTheme);

/**
 * @openapi
 * /themes:
 *   get:
 *     summary: List themes (admin only)
 *     tags: [Themes]
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Themes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string, example: Themes }
 *                 data:
 *                   type: object
 *                   properties:
 *                     themes: { type: array, items: { $ref: '#/components/schemas/Theme' } }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 */
router.get("/", adminOnly, listThemes);

/**
 * @openapi
 * /themes:
 *   post:
 *     summary: Create a theme (admin only)
 *     tags: [Themes]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CreateTheme' }
 *     responses:
 *       201:
 *         description: Theme created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string, example: Theme created }
 *                 data:
 *                   type: object
 *                   properties:
 *                     theme: { $ref: '#/components/schemas/Theme' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       409:
 *         description: A theme with this name already exists
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/", adminOnly, createTheme);

/**
 * @openapi
 * /themes/{id}:
 *   get:
 *     summary: Get a theme (admin only)
 *     tags: [Themes]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     responses:
 *       200:
 *         description: Theme details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string, example: Theme details }
 *                 data:
 *                   type: object
 *                   properties:
 *                     theme: { $ref: '#/components/schemas/Theme' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.get("/:id", adminOnly, getTheme);

/**
 * @openapi
 * /themes/{id}:
 *   patch:
 *     summary: Update some fields of a theme (admin only)
 *     tags: [Themes]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ThemeFields' }
 *     responses:
 *       200:
 *         description: Theme updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string, example: Theme updated }
 *                 data:
 *                   type: object
 *                   properties:
 *                     theme: { $ref: '#/components/schemas/Theme' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409:
 *         description: A theme with this name already exists
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.patch("/:id", adminOnly, updateTheme);

/**
 * @openapi
 * /themes/{id}:
 *   delete:
 *     summary: Delete a theme (admin only)
 *     tags: [Themes]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     responses:
 *       200:
 *         description: Theme deleted
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409:
 *         description: The theme is active
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.delete("/:id", adminOnly, deleteTheme);

/**
 * @openapi
 * /themes/{id}/activate:
 *   post:
 *     summary: Make this the theme the site uses (admin only)
 *     tags: [Themes]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string, format: uuid } }
 *     responses:
 *       200:
 *         description: Theme activated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 message: { type: string, example: Theme activated }
 *                 data:
 *                   type: object
 *                   properties:
 *                     theme: { $ref: '#/components/schemas/Theme' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 *       403: { $ref: '#/components/responses/Forbidden' }
 *       404: { $ref: '#/components/responses/NotFound' }
 */
router.post("/:id/activate", adminOnly, activateTheme);

export default router;
