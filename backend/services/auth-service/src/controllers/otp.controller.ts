import type { Request, Response, NextFunction } from "express";
import * as otpService from "../services/otp.service.js";
import { sendOtpSchema, verifyOtpSchema } from "../validators/otp.validator.js";

export const sendOtp = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    try {
        const { email } = sendOtpSchema.parse(req.body);

        const data = await otpService.sendOtp(email);

        return res.status(200).json({
            success: true,
            message: "Verification code sent",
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
        const { email, otp } = verifyOtpSchema.parse(req.body);

        await otpService.verifyOtp(email, otp);

        return res.status(200).json({
            success: true,
            message: "Email verified successfully",
        });
    } catch (error) {
        next(error);
    }
};
