import type { Transaction } from "sequelize";
import { sequelize } from "../database/connection.js";
import { AppError } from "../errors/app-error.js";
import type { User } from "../models/index.js";
import * as otpRepository from "../repositories/otp.repository.js";
import * as refreshTokenRepository from "../repositories/refresh-token.repository.js";
import * as userRepository from "../repositories/user.repository.js";
import { compareHash, hashData } from "../utils/hash.js";
import { hashResetToken } from "../utils/reset-token.js";
import * as tokenService from "./token.service.js";

// Also ends every session and cancels any other pending reset.
const setPassword = async (
  user: User,
  passwordHash: string,
  transaction: Transaction,
) => {
  await user.update({ passwordHash }, { transaction });
  await refreshTokenRepository.revokeAllByUserId(user.id, transaction);
  await otpRepository.clearResetTokensByUserId(user.id, transaction);
};

export const resetPassword = async (
  resetToken: string,
  newPassword: string,
): Promise<void> => {
  await sequelize.transaction(async (transaction) => {
    const challenge = await otpRepository.findByResetTokenHashForUpdate(
      hashResetToken(resetToken),
      transaction,
    );
    const user =
      challenge?.resetTokenExpiresAt &&
      challenge.resetTokenExpiresAt > new Date()
        ? await userRepository.findByIdForUpdate(challenge.userId, transaction)
        : null;
    if (!user) {
      throw new AppError(
        400,
        "INVALID_RESET_TOKEN",
        "This password reset has expired. Please start again",
      );
    }

    await setPassword(user, await hashData(newPassword), transaction);
  });
};

export const changePassword = async (
  userId: string,
  currentPassword: string,
  newPassword: string,
) => {
  const user = await sequelize.transaction(async (transaction) => {
    const user = await userRepository.findByIdForUpdate(userId, transaction);
    if (!user || user.status !== "ACTIVE") {
      throw new AppError(401, "UNAUTHORIZED", "Please log in to continue");
    }
    if (!user.passwordHash) {
      throw new AppError(
        400,
        "PASSWORD_NOT_SET",
        "This account logs in with a code and has no password",
      );
    }
    if (!(await compareHash(currentPassword, user.passwordHash))) {
      throw new AppError(
        400,
        "INVALID_CURRENT_PASSWORD",
        "Current password is incorrect",
      );
    }

    await setPassword(user, await hashData(newPassword), transaction);
    return user;
  });

  // Every session was just ended, so give this device a new one.
  return tokenService.startSession(user.id, user.role.name);
};
