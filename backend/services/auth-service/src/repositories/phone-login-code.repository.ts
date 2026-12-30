import type { Transaction } from "sequelize";
import { sequelize } from "../database/connection.js";
import PhoneLoginCode from "../models/phone-login-code.model.js";

// Makes simultaneous requests for one number run in turn. A new number has no
// row to lock, so this locks the number itself until the transaction ends.
export const lockPhone = async (phone: string, transaction: Transaction) => {
  await sequelize.query("SELECT pg_advisory_xact_lock(hashtext(:phone))", {
    replacements: { phone },
    transaction,
  });
};

// position 1 is the newest code, 2 the one before it, and so on.
export const findNthLatest = async (
  phone: string,
  position: number,
  transaction: Transaction,
) => {
  return PhoneLoginCode.findOne({
    where: { phone },
    order: [["createdAt", "DESC"]],
    offset: position - 1,
    transaction,
  });
};

export const createCode = async (
  data: { phone: string; otpHash: string; expiresAt: Date },
  transaction: Transaction,
) => {
  return PhoneLoginCode.create(data, { transaction });
};
