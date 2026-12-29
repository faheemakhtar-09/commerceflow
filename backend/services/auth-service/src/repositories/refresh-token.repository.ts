import { Op, type Transaction } from "sequelize";
import RefreshToken from "../models/refresh-token.model.js";

export const createRefreshToken = async (
  data: { id: string; userId: string; familyId: string; expiresAt: Date },
  transaction: Transaction,
) => {
  return RefreshToken.create(data, { transaction });
};

export const findById = async (id: string, transaction: Transaction) => {
  return RefreshToken.findByPk(id, { transaction });
};

export const revokeFamily = async (
  familyId: string,
  transaction: Transaction,
) => {
  await RefreshToken.update(
    { revokedAt: new Date() },
    { where: { familyId, revokedAt: null }, transaction },
  );
};

export const revokeAllByUserId = async (
  userId: string,
  transaction: Transaction,
) => {
  await RefreshToken.update(
    { revokedAt: new Date() },
    { where: { userId, revokedAt: null }, transaction },
  );
};

export const deleteExpiredByUserId = async (
  userId: string,
  transaction: Transaction,
) => {
  await RefreshToken.destroy({
    where: { userId, expiresAt: { [Op.lt]: new Date() } },
    transaction,
  });
};
