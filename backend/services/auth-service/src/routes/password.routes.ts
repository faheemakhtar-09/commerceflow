import { Router } from "express";
import {
  changePassword,
  forgotPassword,
  resetPassword,
} from "../controllers/password.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @openapi
 * /password/forgot:
 *   post:
 *     summary: Request a password reset code
 *     tags: [Password]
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
 *         description: Code sent if the account exists. Verify it with /otp/verify
 *       400: { $ref: '#/components/responses/BadRequest' }
 */
router.post("/forgot", forgotPassword);

/**
 * @openapi
 * /password/reset:
 *   post:
 *     summary: Set a new password using the resetToken from /otp/verify
 *     tags: [Password]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [resetToken, newPassword]
 *             properties:
 *               resetToken: { type: string }
 *               newPassword: { type: string, minLength: 12, maxLength: 72, example: NewStrongPass1234 }
 *     responses:
 *       200:
 *         description: Password reset. Every session is ended
 *       400:
 *         description: Validation failed, or the reset token is invalid, used or expired
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 */
router.post("/reset", resetPassword);

/**
 * @openapi
 * /password/change:
 *   put:
 *     summary: Change the password while logged in
 *     tags: [Password]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [currentPassword, newPassword]
 *             properties:
 *               currentPassword: { type: string, maxLength: 72, example: StrongPass1234 }
 *               newPassword: { type: string, minLength: 12, maxLength: 72, example: NewStrongPass1234 }
 *     responses:
 *       200:
 *         description: Password changed. Other sessions are ended and new tokens are issued
 *       400:
 *         description: Validation failed, or the current password is incorrect
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       401: { $ref: '#/components/responses/Unauthorized' }
 */
router.put("/change", authenticate, changePassword);

export default router;
