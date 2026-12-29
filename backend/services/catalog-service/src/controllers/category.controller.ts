import type { Request, Response, NextFunction } from "express";
import * as categoryService from "../services/category.service.js";
import { idParamSchema } from "../validators/common.validator.js";
import { categorySchema } from "../validators/category.validator.js";

export const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = categorySchema.parse(req.body);

    const category = await categoryService.createCategory(validatedData);

    return res.status(201).json({
      success: true,
      message: "Category created",
      data: { category },
    });
  } catch (error) {
    next(error);
  }
};

export const listCategories = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const categories = await categoryService.listCategories();

    return res.status(200).json({
      success: true,
      message: "Categories",
      data: { categories },
    });
  } catch (error) {
    next(error);
  }
};

export const getCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const category = await categoryService.getCategory(id);

    return res.status(200).json({
      success: true,
      message: "Category details",
      data: { category },
    });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const validatedData = categorySchema.parse(req.body);

    const category = await categoryService.updateCategory(id, validatedData);

    return res.status(200).json({
      success: true,
      message: "Category updated",
      data: { category },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    await categoryService.deleteCategory(id);

    return res.status(200).json({
      success: true,
      message: "Category deleted",
    });
  } catch (error) {
    next(error);
  }
};
