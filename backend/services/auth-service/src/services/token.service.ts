import { randomUUID } from "node:crypto";
import type { Transaction } from "sequelize";
import { REFRESH_TOKEN_TTL_SECONDS } from "../config/token.js";
import { sequelize } from "../database/connection.js";
import { AppError } from "../errors/app-error.js";
import * as refreshTokenRepository from "../repositories/refresh-token.repository.js";
import * as userRepository from "../repositories/user.repository.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.js";

const invalidRefreshToken = () =>
  new AppError(
    401,
    "INVALID_REFRESH_TOKEN",
    "Your session has expired. Please log in again",
  );

const issueTokens = async (
  userId: string,
  role: string,
  familyId: string,
  transaction: Transaction,
) => {
  const id = randomUUID();
  await refreshTokenRepository.createRefreshToken(
    {
      id,
      userId,
      familyId,
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_SECONDS * 1000),
    },
    transaction,
  );
  return {
    accessToken: signAccessToken(userId, role),
    refreshToken: signRefreshToken(userId, id),
  };
};

export const startSession = async (userId: string, role: string) =>
  sequelize.transaction(async (transaction) => {
    await refreshTokenRepository.deleteExpiredByUserId(userId, transaction);
    return issueTokens(userId, role, randomUUID(), transaction);
  });

export const refreshSession = async (token: string | undefined) => {
  const payload = token ? verifyRefreshToken(token) : null;
  if (!payload) throw invalidRefreshToken();

  const tokens = await sequelize.transaction(async (transaction) => {
    // The row lock makes refresh and logout for one user run in turn.
    const user = await userRepository.findByIdForUpdate(
      payload.sub,
      transaction,
    );
    const stored = await refreshTokenRepository.findById(
      payload.jti,
      transaction,
    );
    if (!user || !stored) return null;

    // A revoked token being used again may be stolen, so end the whole session.
    const canRefresh = stored.revokedAt === null && user.status === "ACTIVE";
    await refreshTokenRepository.revokeFamily(stored.familyId, transaction);
    if (!canRefresh) return null;

    return issueTokens(user.id, user.role.name, stored.familyId, transaction);
  });

  // Thrown after the commit: throwing inside would roll back the revocation.
  if (!tokens) throw invalidRefreshToken();
  return tokens;
};

export const endSession = async (token: string | undefined): Promise<void> => {
  const payload = token ? verifyRefreshToken(token) : null;
  if (!payload) return;

  await sequelize.transaction(async (transaction) => {
    await userRepository.findByIdForUpdate(payload.sub, transaction);
    const stored = await refreshTokenRepository.findById(
      payload.jti,
      transaction,
    );
    if (stored) {
      await refreshTokenRepository.revokeFamily(stored.familyId, transaction);
    }
  });
};
