import type { Request, Response, NextFunction } from "express";
import * as otpService from "../services/otp.service.js";
import * as passwordService from "../services/password.service.js";
import { setRefreshCookie } from "../utils/refresh-cookie.js";
import {
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validators/password.validator.js";

export const forgotPassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email } = forgotPasswordSchema.parse(req.body);

    const data = await otpService.sendOtp(email, "PASSWORD_RESET");

    return res.status(200).json({
      success: true,
      message: "If an account exists for this email, a code has been sent",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { resetToken, newPassword } = resetPasswordSchema.parse(req.body);

    await passwordService.resetPassword(resetToken, newPassword);

    return res.status(200).json({
      success: true,
      message: "Password reset. Please log in with your new password",
    });
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { currentPassword, newPassword } = changePasswordSchema.parse(
      req.body,
    );

    const { accessToken, refreshToken } = await passwordService.changePassword(
      res.locals.userId,
      currentPassword,
      newPassword,
    );
    setRefreshCookie(res, refreshToken);

    return res.status(200).json({
      success: true,
      message: "Password changed",
      data: { accessToken },
    });
  } catch (error) {
    next(error);
  }
};
