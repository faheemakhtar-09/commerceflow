import {
  DatabaseError,
  ForeignKeyConstraintError,
  UniqueConstraintError,
} from "sequelize";
import { isSystemRole } from "../config/roles.js";
import { AppError } from "../errors/app-error.js";
import type { Role } from "../models/index.js";
import * as roleRepository from "../repositories/role.repository.js";
import type { RoleInput } from "../validators/role.validator.js";

const toRoleResponse = (role: Role) => ({
  id: role.id,
  name: role.name,
  description: role.description,
});

const findRole = async (id: string) => {
  const role = await roleRepository.findById(id);
  if (!role) throw new AppError(404, "ROLE_NOT_FOUND", "Role not found");
  return role;
};

const systemRoleProtected = (action: string) =>
  new AppError(
    409,
    "SYSTEM_ROLE_PROTECTED",
    `Built-in roles cannot be ${action}`,
  );

const rethrowDuplicateName = (error: unknown): never => {
  if (error instanceof UniqueConstraintError) {
    throw new AppError(
      409,
      "ROLE_ALREADY_EXISTS",
      "A role with this name already exists",
    );
  }
  throw error;
};

// PostgreSQL 18 reports ON DELETE RESTRICT as restrict_violation (23001), which
// Sequelize does not map to ForeignKeyConstraintError.
const isStillReferenced = (error: unknown): boolean =>
  error instanceof ForeignKeyConstraintError ||
  (error instanceof DatabaseError &&
    "code" in error.original &&
    error.original.code === "23001");

export const createRole = async (data: RoleInput) =>
  toRoleResponse(
    await roleRepository.createRole(data).catch(rethrowDuplicateName),
  );

export const listRoles = async () =>
  (await roleRepository.findAll()).map(toRoleResponse);

export const getRole = async (id: string) => toRoleResponse(await findRole(id));

export const updateRole = async (id: string, data: RoleInput) => {
  const role = await findRole(id);
  if (isSystemRole(role.name) && data.name !== role.name) {
    throw systemRoleProtected("renamed");
  }
  return toRoleResponse(await role.update(data).catch(rethrowDuplicateName));
};

export const deleteRole = async (id: string): Promise<void> => {
  const role = await findRole(id);
  if (isSystemRole(role.name)) throw systemRoleProtected("deleted");

  try {
    await role.destroy();
  } catch (error) {
    if (isStillReferenced(error)) {
      throw new AppError(
        409,
        "ROLE_IN_USE",
        "This role is assigned to users and cannot be deleted",
      );
    }
    throw error;
  }
};
