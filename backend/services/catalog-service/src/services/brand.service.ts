import { UniqueConstraintError } from "sequelize";
import { AppError } from "../errors/app-error.js";
import type { Brand } from "../models/index.js";
import * as brandRepository from "../repositories/brand.repository.js";
import { isStillReferenced } from "../utils/database-error.js";
import type { BrandInput } from "../validators/brand.validator.js";

const toBrandResponse = (brand: Brand) => ({
  id: brand.id,
  name: brand.name,
  description: brand.description,
});

const findBrand = async (id: string) => {
  const brand = await brandRepository.findById(id);
  if (!brand) {
    throw new AppError(404, "BRAND_NOT_FOUND", "Brand not found");
  }
  return brand;
};

const rethrowDuplicateName = (error: unknown): never => {
  if (error instanceof UniqueConstraintError) {
    throw new AppError(
      409,
      "BRAND_ALREADY_EXISTS",
      "A brand with this name already exists",
    );
  }
  throw error;
};

export const createBrand = async (data: BrandInput) =>
  toBrandResponse(
    await brandRepository.createBrand(data).catch(rethrowDuplicateName),
  );

export const listBrands = async () =>
  (await brandRepository.findAll()).map(toBrandResponse);

export const getBrand = async (id: string) =>
  toBrandResponse(await findBrand(id));

export const updateBrand = async (id: string, data: BrandInput) => {
  const brand = await findBrand(id);
  return toBrandResponse(
    await brand.update(data).catch(rethrowDuplicateName),
  );
};

export const deleteBrand = async (id: string): Promise<void> => {
  const brand = await findBrand(id);

  try {
    await brand.destroy();
  } catch (error) {
    if (isStillReferenced(error)) {
      throw new AppError(
        409,
        "BRAND_IN_USE",
        "This brand has products and cannot be deleted",
      );
    }
    throw error;
  }
};
