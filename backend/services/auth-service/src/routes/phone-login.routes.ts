import { Router } from "express";
import { sendCode, verifyCode } from "../controllers/phone-login.controller.js";

const router = Router();

/**
 * @openapi
 * /auth/phone/send-code:
 *   post:
 *     summary: Send a login code to a mobile number, new or existing
 *     tags: [Phone login]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [phone]
 *             properties:
 *               phone: { type: string, pattern: '^\+91[6-9][0-9]{9}$', example: '+919876543210' }
 *     responses:
 *       200:
 *         description: Code sent. It also replaces any earlier code
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       429:
 *         description: Too many codes requested, or requested too soon
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/send-code", sendCode);

/**
 * @openapi
 * /auth/phone/verify:
 *   post:
 *     summary: Log in with the code. A new number gets a customer account
 *     tags: [Phone login]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [phone, otp]
 *             properties:
 *               phone: { type: string, pattern: '^\+91[6-9][0-9]{9}$', example: '+919876543210' }
 *               otp: { type: string, pattern: '^[0-9]{6}$', example: '123456' }
 *               whatsappUpdates:
 *                 type: boolean
 *                 default: false
 *                 description: True turns on order updates on WhatsApp. False never turns them off for an existing account
 *     responses:
 *       200:
 *         description: Login successful. Returns an access token and sets the refresh token cookie. The user's name is null until they set it
 *       400:
 *         description: Validation failed, incorrect code, or expired code
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       403:
 *         description: Account not active
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       429:
 *         description: Too many incorrect attempts
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/verify", verifyCode);

export default router;
