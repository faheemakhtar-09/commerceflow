import type { Transaction } from "sequelize";
import { env } from "../config/env.js";
import {
    OTP_EXPIRY_MS,
    OTP_LIMIT_WINDOW_MS,
    OTP_MAX_PER_WINDOW,
    OTP_RESEND_WAIT_MS,
} from "../config/otp.js";
import { AppError } from "../errors/app-error.js";
import { sequelize } from "../database/connection.js";
import * as otpRepository from "../repositories/otp.repository.js";
import * as userRepository from "../repositories/user.repository.js";
import { generateOTP } from "../utils/generate-otp.js";
import { hashData } from "../utils/hash.js";

const plural = (count: number, unit: string) =>
    `${count} ${unit}${count === 1 ? "" : "s"}`;

const assertCanRequestOtp = async (
    userId: string,
    now: number,
    transaction: Transaction,
): Promise<void> => {
    const latest = await otpRepository.findNthLatestByUserId(
        userId,
        1,
        transaction,
    );
    // Once this code leaves the window, the user is back under the limit.
    const limiting = await otpRepository.findNthLatestByUserId(
        userId,
        OTP_MAX_PER_WINDOW,
        transaction,
    );

    const resendWaitMs = latest
        ? latest.createdAt.getTime() + OTP_RESEND_WAIT_MS - now
        : 0;
    const limitWaitMs = limiting
        ? limiting.createdAt.getTime() + OTP_LIMIT_WINDOW_MS - now
        : 0;

    const retryAfterSeconds = Math.ceil(
        Math.max(resendWaitMs, limitWaitMs) / 1000,
    );
    if (retryAfterSeconds <= 0) return;

    if (limitWaitMs > resendWaitMs) {
        const minutes = Math.ceil(retryAfterSeconds / 60);
        throw new AppError(
            429,
            "OTP_LIMIT_REACHED",
            `Too many codes requested. Try again in ${plural(minutes, "minute")}`,
            { retryAfterSeconds },
        );
    }

    throw new AppError(
        429,
        "OTP_RESEND_TOO_SOON",
        `Please wait ${plural(retryAfterSeconds, "second")} before requesting a new code`,
        { retryAfterSeconds },
    );
};

export const sendOtp = async (email: string) => {
    const otp = await sequelize.transaction(async (transaction) => {
        // The row lock makes simultaneous requests for one user run in turn.
        const user = await userRepository.findByEmailForUpdate(
            email,
            transaction,
        );
        if (!user) {
            throw new AppError(
                404,
                "USER_NOT_FOUND",
                "No account found with this email",
            );
        }
        if (user.emailVerified) {
            throw new AppError(
                409,
                "EMAIL_ALREADY_VERIFIED",
                "This email is already verified",
            );
        }

        const now = Date.now();
        await assertCanRequestOtp(user.id, now, transaction);

        const code = generateOTP();
        await otpRepository.createOtp(
            {
                userId: user.id,
                otpHash: await hashData(code, 10),
                expiresAt: new Date(now + OTP_EXPIRY_MS),
            },
            transaction,
        );
        return code;
    });

    // TODO: send the code by email. Until then it is only visible in development.
    if (env.NODE_ENV === "development") {
        console.log(`[DEV] Verification code for ${email}: ${otp}`);
    }

    return { retryAfterSeconds: OTP_RESEND_WAIT_MS / 1000 };
};
