import type { Order } from "sequelize";
import MenuItem from "../models/menu-item.model.js";
import type { CreateMenuItemInput } from "../validators/menu-item.validator.js";

const menuOrder: Order = [
  ["sortOrder", "ASC"],
  ["label", "ASC"],
];

export const findAll = async () => {
  return MenuItem.findAll({ order: menuOrder });
};

export const findActive = async () => {
  return MenuItem.findAll({ where: { isActive: true }, order: menuOrder });
};

export const findById = async (id: string) => {
  return MenuItem.findByPk(id);
};

export const createMenuItem = async (data: CreateMenuItemInput) => {
  return MenuItem.create({ ...data });
};
