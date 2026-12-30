import type { Transaction } from "sequelize";
import { env } from "../config/env.js";
import {
    OTP_EXPIRY_MS,
    OTP_MAX_ATTEMPTS,
    OTP_MAX_PER_WINDOW,
    OTP_RESEND_WAIT_MS,
    RESET_TOKEN_EXPIRY_MS,
    type OtpPurpose,
} from "../config/otp.js";
import { createCodeEmail } from "../emails/code-email.js";
import { getEmailTheme } from "../emails/email-theme.js";
import { AppError } from "../errors/app-error.js";
import { sequelize } from "../database/connection.js";
import * as otpRepository from "../repositories/otp.repository.js";
import * as userRepository from "../repositories/user.repository.js";
import { sendEmail } from "./email.service.js";
import { generateOTP } from "../utils/generate-otp.js";
import { compareHash, hashData } from "../utils/hash.js";
import { assertCanRequestCode, assertCodeUsable } from "../utils/otp-rules.js";
import { generateResetToken, hashResetToken } from "../utils/reset-token.js";

const assertCanRequestOtp = async (
    userId: string,
    purpose: OtpPurpose,
    now: number,
    transaction: Transaction,
): Promise<void> => {
    const latest = await otpRepository.findNthLatest(
        userId,
        purpose,
        1,
        transaction,
    );
    // Once this code leaves the window, the user is back under the limit.
    const limiting = await otpRepository.findNthLatest(
        userId,
        purpose,
        OTP_MAX_PER_WINDOW,
        transaction,
    );
    assertCanRequestCode(latest, limiting, now);
};

const findUserForOtp = async (
    email: string,
    purpose: OtpPurpose,
    transaction: Transaction,
) => {
    // The row lock makes simultaneous requests for one user run in turn, so
    // parallel guesses cannot bypass the attempt limit.
    const user = await userRepository.findByEmailForUpdate(email, transaction);
    if (!user) {
        throw new AppError(
            404,
            "USER_NOT_FOUND",
            "No account found with this email",
        );
    }
    if (purpose === "EMAIL_VERIFICATION" && user.emailVerified) {
        throw new AppError(
            409,
            "EMAIL_ALREADY_VERIFIED",
            "This email is already verified",
        );
    }
    return user;
};

const sendCodeEmail = async (
    email: string,
    purpose: OtpPurpose,
    code: string,
): Promise<void> => {
    try {
        const theme = await getEmailTheme();
        await sendEmail({
            to: email,
            ...createCodeEmail(purpose, code, theme),
        });
    } catch (error) {
        console.error(
            `Could not send the ${purpose} email:`,
            error instanceof Error ? error.message : error,
        );
        throw new AppError(
            503,
            "EMAIL_NOT_SENT",
            "We could not send the email. Please try again",
        );
    }
};

const issueOtp = async (email: string, purpose: OtpPurpose): Promise<void> => {
    // Hashed before the lookup so unknown emails take about as long as known ones.
    const code = generateOTP();
    const otpHash = await hashData(code, 10);

    const otp = await sequelize.transaction(async (transaction) => {
        const user = await findUserForOtp(email, purpose, transaction);
        const now = Date.now();
        await assertCanRequestOtp(user.id, purpose, now, transaction);
        return otpRepository.createOtp(
            {
                userId: user.id,
                purpose,
                otpHash,
                expiresAt: new Date(now + OTP_EXPIRY_MS),
            },
            transaction,
        );
    });

    if (env.NODE_ENV === "development") {
        console.log(`[DEV] ${purpose} code for ${email}: ${code}`);
    }

    if (purpose === "PASSWORD_RESET") {
        // Not awaited: the extra time would reveal that the account exists.
        // A failure is already logged.
        sendCodeEmail(email, purpose, code).catch(() => {});
        return;
    }

    try {
        await sendCodeEmail(email, purpose, code);
    } catch (error) {
        // Nobody received this code, so a new one can be requested at once.
        await otp.destroy();
        throw error;
    }
};

export const sendOtp = async (email: string, purpose: OtpPurpose) => {
    try {
        await issueOtp(email, purpose);
    } catch (error) {
        // A password reset must not reveal whether the email has an account.
        if (!(purpose === "PASSWORD_RESET" && error instanceof AppError)) {
            throw error;
        }
    }

    return { retryAfterSeconds: OTP_RESEND_WAIT_MS / 1000 };
};

const checkOtp = async (email: string, purpose: OtpPurpose, otp: string) => {
    const result = await sequelize.transaction(async (transaction) => {
        const user = await findUserForOtp(email, purpose, transaction);

        // Only the newest code is valid; requesting a new one replaces the old.
        const latest = await otpRepository.findNthLatest(
            user.id,
            purpose,
            1,
            transaction,
        );
        const now = new Date();
        assertCodeUsable(latest, now);

        if (!(await compareHash(otp, latest.otpHash))) {
            const attempts = latest.attempts + 1;
            await latest.update({ attempts }, { transaction });
            return { attemptsLeft: OTP_MAX_ATTEMPTS - attempts };
        }

        if (purpose === "EMAIL_VERIFICATION") {
            await latest.update({ verifiedAt: now }, { transaction });
            await user.update(
                { emailVerified: true, emailVerifiedAt: now },
                { transaction },
            );
            return {};
        }

        const resetToken = generateResetToken();
        await latest.update(
            {
                verifiedAt: now,
                resetTokenHash: hashResetToken(resetToken),
                resetTokenExpiresAt: new Date(
                    now.getTime() + RESET_TOKEN_EXPIRY_MS,
                ),
            },
            { transaction },
        );
        return { resetToken };
    });

    // Thrown after the commit: throwing inside would roll back the attempt count.
    if (result.attemptsLeft !== undefined) {
        throw new AppError(400, "INVALID_OTP", "Incorrect verification code", {
            attemptsLeft: result.attemptsLeft,
        });
    }
    return result.resetToken;
};

export const verifyEmail = async (email: string, otp: string) => {
    await checkOtp(email, "EMAIL_VERIFICATION", otp);
};

export const verifyPasswordReset = async (email: string, otp: string) => {
    try {
        const resetToken = await checkOtp(email, "PASSWORD_RESET", otp);
        return {
            resetToken,
            expiresInSeconds: RESET_TOKEN_EXPIRY_MS / 1000,
        };
    } catch (error) {
        // One error for every failure, so it does not reveal who has an account.
        if (error instanceof AppError) {
            throw new AppError(
                400,
                "INVALID_OTP",
                "This code is incorrect or has expired",
            );
        }
        throw error;
    }
};
