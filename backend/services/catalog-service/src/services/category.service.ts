import { UniqueConstraintError } from "sequelize";
import { AppError } from "../errors/app-error.js";
import type { Category } from "../models/index.js";
import * as categoryRepository from "../repositories/category.repository.js";
import { isStillReferenced } from "../utils/database-error.js";
import type { CategoryInput } from "../validators/category.validator.js";

const toCategoryResponse = (category: Category) => ({
  id: category.id,
  name: category.name,
  description: category.description,
});

const findCategory = async (id: string) => {
  const category = await categoryRepository.findById(id);
  if (!category) {
    throw new AppError(404, "CATEGORY_NOT_FOUND", "Category not found");
  }
  return category;
};

const rethrowDuplicateName = (error: unknown): never => {
  if (error instanceof UniqueConstraintError) {
    throw new AppError(
      409,
      "CATEGORY_ALREADY_EXISTS",
      "A category with this name already exists",
    );
  }
  throw error;
};

export const createCategory = async (data: CategoryInput) =>
  toCategoryResponse(
    await categoryRepository.createCategory(data).catch(rethrowDuplicateName),
  );

export const listCategories = async () =>
  (await categoryRepository.findAll()).map(toCategoryResponse);

export const getCategory = async (id: string) =>
  toCategoryResponse(await findCategory(id));

export const updateCategory = async (id: string, data: CategoryInput) => {
  const category = await findCategory(id);
  return toCategoryResponse(
    await category.update(data).catch(rethrowDuplicateName),
  );
};

export const deleteCategory = async (id: string): Promise<void> => {
  const category = await findCategory(id);

  try {
    await category.destroy();
  } catch (error) {
    if (isStillReferenced(error)) {
      throw new AppError(
        409,
        "CATEGORY_IN_USE",
        "This category has products and cannot be deleted",
      );
    }
    throw error;
  }
};
