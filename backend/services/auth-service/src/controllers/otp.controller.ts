import type { Request, Response, NextFunction } from "express";
import * as otpService from "../services/otp.service.js";
import { sendOtpSchema } from "../validators/otp.validator.js";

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
