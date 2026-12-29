import type { Request, Response, NextFunction } from "express";
import * as brandService from "../services/brand.service.js";
import { idParamSchema } from "../validators/common.validator.js";
import { brandSchema } from "../validators/brand.validator.js";

export const createBrand = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = brandSchema.parse(req.body);

    const brand = await brandService.createBrand(validatedData);

    return res.status(201).json({
      success: true,
      message: "Brand created",
      data: { brand },
    });
  } catch (error) {
    next(error);
  }
};

export const listBrands = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const brands = await brandService.listBrands();

    return res.status(200).json({
      success: true,
      message: "Brands",
      data: { brands },
    });
  } catch (error) {
    next(error);
  }
};

export const getBrand = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const brand = await brandService.getBrand(id);

    return res.status(200).json({
      success: true,
      message: "Brand details",
      data: { brand },
    });
  } catch (error) {
    next(error);
  }
};

export const updateBrand = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const validatedData = brandSchema.parse(req.body);

    const brand = await brandService.updateBrand(id, validatedData);

    return res.status(200).json({
      success: true,
      message: "Brand updated",
      data: { brand },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBrand = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    await brandService.deleteBrand(id);

    return res.status(200).json({
      success: true,
      message: "Brand deleted",
    });
  } catch (error) {
    next(error);
  }
};
