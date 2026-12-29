import { Op, type Transaction } from "sequelize";
import type { OtpPurpose } from "../config/otp.js";
import Otp from "../models/otp.model.js";

interface CreateOtpInput {
    userId: string;
    purpose: OtpPurpose;
    otpHash: string;
    expiresAt: Date;
}

// position 1 is the newest code, 2 the one before it, and so on.
export const findNthLatest = async (
    userId: string,
    purpose: OtpPurpose,
    position: number,
    transaction: Transaction,
) => {
    return Otp.findOne({
        where: { userId, purpose },
        order: [["createdAt", "DESC"]],
        offset: position - 1,
        transaction,
    });
};

export const createOtp = async (
    input: CreateOtpInput,
    transaction: Transaction,
) => {
    return Otp.create({ ...input, attempts: 0 }, { transaction });
};

// The row lock stops two requests from using the same token.
export const findByResetTokenHashForUpdate = async (
    resetTokenHash: string,
    transaction: Transaction,
) => {
    return Otp.findOne({
        where: { resetTokenHash },
        transaction,
        lock: transaction.LOCK.UPDATE,
    });
};

export const clearResetTokensByUserId = async (
    userId: string,
    transaction: Transaction,
) => {
    await Otp.update(
        { resetTokenHash: null, resetTokenExpiresAt: null },
        {
            where: { userId, resetTokenHash: { [Op.ne]: null } },
            transaction,
        },
    );
};
