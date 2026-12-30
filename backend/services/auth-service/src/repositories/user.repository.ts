import type { Transaction } from "sequelize";
import { User } from "../models/index.js";

export const findByEmail = async (email: string) => {
  return User.findOne({
    where: { email },
  });
};

export const findByPhone = async (phone: string, transaction: Transaction) => {
  return User.findOne({ where: { phone }, transaction });
};

export const findByEmailWithRole = async (email: string) => {
  return User.findOne({
    where: { email },
    include: [{ association: "role", required: true }],
  });
};

export const findByIdWithRole = async (id: string) => {
  return User.findByPk(id, {
    include: [{ association: "role", required: true }],
  });
};

export const findByIdForUpdate = async (
  id: string,
  transaction: Transaction,
) => {
  return User.findByPk(id, {
    include: [{ association: "role", required: true }],
    transaction,
    lock: { level: transaction.LOCK.UPDATE, of: User },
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

export const findPageWithRole = async (page: number, limit: number) => {
  return User.findAndCountAll({
    include: [{ association: "role", required: true }],
    order: [
      ["createdAt", "DESC"],
      ["id", "ASC"],
    ],
    limit,
    offset: (page - 1) * limit,
  });
};

interface EmailUser {
  name: string;
  email: string;
  passwordHash: string;
  roleId: string;
}

interface PhoneUser {
  phone: string;
  whatsappUpdates: boolean;
  roleId: string;
}

export const createUser = async (
  data: EmailUser | PhoneUser,
  transaction?: Transaction,
) => {
  return User.create({ ...data }, { transaction });
};
