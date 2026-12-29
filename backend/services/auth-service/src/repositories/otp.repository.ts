import type { Transaction } from "sequelize";
import EmailVerificationOtp from "../models/email-verification-otp.model.js";

interface CreateOtpInput {
    userId: string;
    otpHash: string;
    expiresAt: Date;
}

// position 1 is the newest code, 2 the one before it, and so on.
export const findNthLatestByUserId = async (
    userId: string,
    position: number,
    transaction?: Transaction,
) => {
    return EmailVerificationOtp.findOne({
        where: { userId },
        order: [["createdAt", "DESC"]],
        offset: position - 1,
        transaction: transaction ?? null,
    });
};

export const createOtp = async (
    input: CreateOtpInput,
    transaction?: Transaction,
) => {
    return EmailVerificationOtp.create(
        {
            userId: input.userId,
            otpHash: input.otpHash,
            expiresAt: input.expiresAt,
            attempts: 0,
        },
        { transaction: transaction ?? null },
    );
};
