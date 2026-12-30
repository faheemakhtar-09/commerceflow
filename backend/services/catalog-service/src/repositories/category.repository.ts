import Category from "../models/category.model.js";
import type { CategoryInput } from "../validators/category.validator.js";

export const findAll = async () => {
  return Category.findAll({
    order: [
      ["sortOrder", "ASC"],
      ["name", "ASC"],
    ],
  });
};

export const findById = async (id: string) => {
  return Category.findByPk(id);
};

export const createCategory = async (data: CategoryInput & { slug: string }) => {
  return Category.create({ ...data });
};
