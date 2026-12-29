import type { Transaction } from "sequelize";
import User from "../models/user.model.js";

export const findByEmail = async (email: string) => {
  return User.findOne({
    where: { email },
  });
};

export const findByEmailForUpdate = async (
  email: string,
  transaction: Transaction,
) => {
  return User.findOne({
    where: { email },
    transaction,
    lock: transaction.LOCK.UPDATE,
  });
};

export const createUser = async (data: {
  name: string;
  email: string;
  passwordHash: string;
  roleId: string;
}) => {
  return User.create(data);
};
