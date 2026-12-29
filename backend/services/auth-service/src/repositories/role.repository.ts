import Role from "../models/role.model.js";

interface RoleInput {
  name: string;
  description: string | null;
}

export const findAll = async () => {
  return Role.findAll({ order: [["name", "ASC"]] });
};

export const findById = async (id: string) => {
  return Role.findByPk(id);
};

export const createRole = async (data: RoleInput) => {
  return Role.create({ ...data });
};
