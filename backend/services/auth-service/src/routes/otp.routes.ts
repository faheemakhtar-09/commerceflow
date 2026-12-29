import { Router } from "express";
import { sendOtp, verifyOtp } from "../controllers/otp.controller.js";

const router = Router();

/**
 * @openapi
 * /otp/generate:
 *   post:
 *     summary: Send a one-time code
 *     tags: [OTP]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, purpose]
 *             properties:
 *               email: { type: string, format: email, maxLength: 255, example: user@example.com }
 *               purpose: { type: string, enum: [EMAIL_VERIFICATION, PASSWORD_RESET] }
 *     responses:
 *       200:
 *         description: Code sent. For PASSWORD_RESET the response is the same when the email has no account
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404:
 *         description: No account found with this email (EMAIL_VERIFICATION only)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       409:
 *         description: Email already verified
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       429:
 *         description: Too many codes requested, or requested too soon (EMAIL_VERIFICATION only)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/generate", sendOtp);

/**
 * @openapi
 * /otp/resend:
 *   post:
 *     summary: Send a new code, which replaces the previous one
 *     tags: [OTP]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, purpose]
 *             properties:
 *               email: { type: string, format: email, maxLength: 255, example: user@example.com }
 *               purpose: { type: string, enum: [EMAIL_VERIFICATION, PASSWORD_RESET] }
 *     responses:
 *       200:
 *         description: Code sent. For PASSWORD_RESET the response is the same when the email has no account
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404:
 *         description: No account found with this email (EMAIL_VERIFICATION only)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       409:
 *         description: Email already verified
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       429:
 *         description: Too many codes requested, or requested too soon (EMAIL_VERIFICATION only)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/resend", sendOtp);

/**
 * @openapi
 * /otp/verify:
 *   post:
 *     summary: Verify a one-time code
 *     tags: [OTP]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, purpose, otp]
 *             properties:
 *               email: { type: string, format: email, maxLength: 255, example: user@example.com }
 *               purpose: { type: string, enum: [EMAIL_VERIFICATION, PASSWORD_RESET] }
 *               otp: { type: string, pattern: '^[0-9]{6}$', example: '123456' }
 *     responses:
 *       200:
 *         description: Code verified. For PASSWORD_RESET the response contains the resetToken needed by /password/reset
 *       400:
 *         description: Validation failed, incorrect code, or expired code
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       404:
 *         description: No account found with this email (EMAIL_VERIFICATION only)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       409:
 *         description: Email already verified
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       429:
 *         description: Too many incorrect attempts (EMAIL_VERIFICATION only)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/verify", verifyOtp);

export default router;
