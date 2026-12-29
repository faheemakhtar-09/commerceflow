import Brand from "../models/brand.model.js";
import type { BrandInput } from "../validators/brand.validator.js";

export const findAll = async () => {
  return Brand.findAll({ order: [["name", "ASC"]] });
};

export const findById = async (id: string) => {
  return Brand.findByPk(id);
};

export const createBrand = async (data: BrandInput) => {
  return Brand.create({ ...data });
};
