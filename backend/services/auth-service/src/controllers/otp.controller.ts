import type { Request, Response, NextFunction } from "express";
import * as otpService from "../services/otp.service.js";
import { sendOtpSchema, verifyOtpSchema } from "../validators/otp.validator.js";

export const sendOtp = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const { email, purpose } = sendOtpSchema.parse(req.body);

        const data = await otpService.sendOtp(email, purpose);

        return res.status(200).json({
            success: true,
            message:
                purpose === "PASSWORD_RESET"
                    ? "If an account exists for this email, a code has been sent"
                    : "Verification code sent",
            data,
        });
    } catch (error) {
        next(error);
    }
};

export const verifyOtp = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const { email, purpose, otp } = verifyOtpSchema.parse(req.body);

        if (purpose === "PASSWORD_RESET") {
            const data = await otpService.verifyPasswordReset(email, otp);
            return res.status(200).json({
                success: true,
                message: "Code verified. You can now reset your password",
                data,
            });
        }

        await otpService.verifyEmail(email, otp);

        return res.status(200).json({
            success: true,
            message: "Email verified successfully",
        });
    } catch (error) {
        next(error);
    }
};
