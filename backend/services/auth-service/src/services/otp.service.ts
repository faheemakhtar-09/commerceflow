import type { Transaction } from "sequelize";
import { env } from "../config/env.js";
import {
    OTP_EXPIRY_MS,
    OTP_LIMIT_WINDOW_MS,
    OTP_MAX_ATTEMPTS,
    OTP_MAX_PER_WINDOW,
    OTP_RESEND_WAIT_MS,
} from "../config/otp.js";
import { AppError } from "../errors/app-error.js";
import { sequelize } from "../database/connection.js";
import * as otpRepository from "../repositories/otp.repository.js";
import * as userRepository from "../repositories/user.repository.js";
import { generateOTP } from "../utils/generate-otp.js";
import { compareHash, hashData } from "../utils/hash.js";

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

export const verifyOtp = async (email: string, otp: string): Promise<void> => {
    const attemptsLeft = await sequelize.transaction(async (transaction) => {
        // The row lock stops parallel guesses from bypassing the attempt limit.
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

        // Only the newest code is valid; requesting a new one replaces the old.
        const latest = await otpRepository.findNthLatestByUserId(
            user.id,
            1,
            transaction,
        );
        const now = new Date();
        if (!latest || latest.expiresAt <= now) {
            throw new AppError(
                400,
                "OTP_EXPIRED",
                "This code has expired. Please request a new one",
            );
        }
        if (latest.attempts >= OTP_MAX_ATTEMPTS) {
            throw new AppError(
                429,
                "OTP_ATTEMPTS_EXCEEDED",
                "Too many incorrect attempts. Please request a new code",
            );
        }

        if (!(await compareHash(otp, latest.otpHash))) {
            const attempts = latest.attempts + 1;
            await latest.update({ attempts }, { transaction });
            return OTP_MAX_ATTEMPTS - attempts;
        }

        await latest.update({ verifiedAt: now }, { transaction });
        await user.update(
            { emailVerified: true, emailVerifiedAt: now },
            { transaction },
        );
        return null;
    });

    // Thrown after the commit: throwing inside would roll back the attempt count.
    if (attemptsLeft !== null) {
        throw new AppError(400, "INVALID_OTP", "Incorrect verification code", {
            attemptsLeft,
        });
    }
};
