import { Router } from "express";
import { sendOtp, verifyOtp } from "../controllers/otp.controller.js";

const router = Router();

/**
 * @openapi
 * /email-verification/send:
 *   post:
 *     summary: Send an email verification code
 *     tags: [Email verification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email: { type: string, format: email, maxLength: 255, example: user@example.com }
 *     responses:
 *       200:
 *         description: Verification code sent
 *       400:
 *         description: Validation failed
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       404:
 *         description: No account found with this email
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       409:
 *         description: Email already verified
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       429:
 *         description: Too many codes requested, or requested too soon
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/email-verification/send", sendOtp);

/**
 * @openapi
 * /email-verification/verify:
 *   post:
 *     summary: Verify an email with the code that was sent
 *     tags: [Email verification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, otp]
 *             properties:
 *               email: { type: string, format: email, maxLength: 255, example: user@example.com }
 *               otp: { type: string, pattern: '^[0-9]{6}$', example: '123456' }
 *     responses:
 *       200:
 *         description: Email verified successfully
 *       400:
 *         description: Validation failed, incorrect code, or expired code
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       404:
 *         description: No account found with this email
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       409:
 *         description: Email already verified
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       429:
 *         description: Too many incorrect attempts
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/email-verification/verify", verifyOtp);

export default router;
