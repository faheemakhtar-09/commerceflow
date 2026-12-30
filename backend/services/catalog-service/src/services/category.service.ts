import { UniqueConstraintError } from "sequelize";
import { AppError } from "../errors/app-error.js";
import type { Category } from "../models/index.js";
import * as categoryRepository from "../repositories/category.repository.js";
import { isStillReferenced } from "../utils/database-error.js";
import { slugify } from "../utils/slugify.js";
import type { CategoryInput } from "../validators/category.validator.js";

const toCategoryResponse = (category: Category) => ({
  id: category.id,
  name: category.name,
  nameHi: category.nameHi,
  slug: category.slug,
  description: category.description,
  imageUrl: category.imageUrl,
  sortOrder: category.sortOrder,
  showInMenu: category.showInMenu,
});

const findCategory = async (id: string) => {
  const category = await categoryRepository.findById(id);
  if (!category) {
    throw new AppError(404, "CATEGORY_NOT_FOUND", "Category not found");
  }
  return category;
};

const rethrowDuplicate = (error: unknown): never => {
  if (error instanceof UniqueConstraintError) {
    if ("slug" in error.fields) {
      throw new AppError(
        409,
        "CATEGORY_SLUG_TAKEN",
        "Another category already uses this link name",
      );
    }
    throw new AppError(
      409,
      "CATEGORY_ALREADY_EXISTS",
      "A category with this name already exists",
    );
  }
  throw error;
};

export const createCategory = async (data: CategoryInput) => {
  const slug = data.slug ?? slugify(data.name);
  if (!slug) {
    throw new AppError(
      400,
      "CATEGORY_SLUG_REQUIRED",
      "Add a link name in English letters for this category",
    );
  }
  return toCategoryResponse(
    await categoryRepository
      .createCategory({ ...data, slug })
      .catch(rethrowDuplicate),
  );
};

export const listCategories = async () =>
  (await categoryRepository.findAll()).map(toCategoryResponse);

export const getCategory = async (id: string) =>
  toCategoryResponse(await findCategory(id));

export const updateCategory = async (id: string, data: CategoryInput) => {
  const category = await findCategory(id);
  return toCategoryResponse(
    await category.update(data).catch(rethrowDuplicate),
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
