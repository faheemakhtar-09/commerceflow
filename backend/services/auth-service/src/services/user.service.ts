import { sequelize } from "../database/connection.js";
import { AppError } from "../errors/app-error.js";
import { Role, type User } from "../models/index.js";
import * as refreshTokenRepository from "../repositories/refresh-token.repository.js";
import * as userRepository from "../repositories/user.repository.js";
import type { UserStatus } from "../validators/user.validator.js";

export const toUserResponse = (user: User) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role.name,
  status: user.status,
});

const toProfileResponse = (user: User) => ({
  ...toUserResponse(user),
  emailVerified: user.emailVerified,
  createdAt: user.createdAt,
});

export const getCustomerRoleId = async (): Promise<string> => {
  const role = await Role.findOne({ where: { name: "CUSTOMER" } });
  if (!role) throw new Error("Customer role is not configured");
  return role.id;
};

const userNotFound = () =>
  new AppError(404, "USER_NOT_FOUND", "User not found");

// For the logged-in user: an access token can outlive the account's active status.
export const getActiveUser = async (userId: string) => {
  const user = await userRepository.findByIdWithRole(userId);

  if (!user || user.status !== "ACTIVE") {
    throw new AppError(401, "UNAUTHORIZED", "Please log in to continue");
  }

  return user;
};

export const getProfile = async (userId: string) =>
  toProfileResponse(await getActiveUser(userId));

export const updateProfile = async (userId: string, data: { name: string }) => {
  const user = await getActiveUser(userId);
  await user.update(data);
  return toProfileResponse(user);
};

export const listUsers = async (page: number, limit: number) => {
  const { rows, count } = await userRepository.findPageWithRole(page, limit);
  return {
    users: rows.map(toProfileResponse),
    pagination: {
      page,
      limit,
      total: count,
      totalPages: Math.ceil(count / limit),
    },
  };
};

export const getUser = async (id: string) => {
  const user = await userRepository.findByIdWithRole(id);
  if (!user) throw userNotFound();
  return toProfileResponse(user);
};

export const updateStatus = async (
  adminId: string,
  id: string,
  status: UserStatus,
) => {
  if (id === adminId) {
    throw new AppError(
      409,
      "CANNOT_CHANGE_OWN_STATUS",
      "You cannot change your own status",
    );
  }

  return sequelize.transaction(async (transaction) => {
    const user = await userRepository.findByIdForUpdate(id, transaction);
    if (!user) throw userNotFound();

    await user.update({ status }, { transaction });
    if (status !== "ACTIVE") {
      await refreshTokenRepository.revokeAllByUserId(id, transaction);
    }
    return toProfileResponse(user);
  });
};
