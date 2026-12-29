import { Router } from "express";
import {
    register, login
} from "../controllers/auth.controller.js";

const router = Router();

/**
 * @openapi
 * /register:
 *   post:
 *     summary: Register a new customer
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name: { type: string, minLength: 2, maxLength: 100, example: Test User }
 *               email: { type: string, format: email, maxLength: 255, example: user@example.com }
 *               password: { type: string, minLength: 12, maxLength: 72, example: StrongPass1234 }
 *     responses:
 *       201:
 *         description: Registration successful
 *       400:
 *         description: Validation failed
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       409:
 *         description: Email already registered
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/register", register);

// login
/**
 * @openapi
 * /login:
 *   post:
 *     summary: Login customer
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 maxLength: 255
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 minLength: 12
 *                 maxLength: 72
 *                 example: StrongPass1234
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Invalid email or password
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/login", login);

export default router;