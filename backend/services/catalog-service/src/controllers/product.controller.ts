import type { Request, Response, NextFunction } from "express";
import * as productService from "../services/product.service.js";
import { idParamSchema } from "../validators/common.validator.js";
import {
  listProductsSchema,
  productSchema,
  productStatusSchema,
} from "../validators/product.validator.js";

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = productSchema.parse(req.body);

    const product = await productService.createProduct(
      res.locals.user.id,
      validatedData,
    );

    return res.status(201).json({
      success: true,
      message: "Product created",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

export const listProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = listProductsSchema.parse(req.query);

    const data = await productService.listProducts(res.locals.user, query);

    return res.status(200).json({
      success: true,
      message: "Products",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const product = await productService.getProduct(res.locals.user, id);

    return res.status(200).json({
      success: true,
      message: "Product details",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const validatedData = productSchema.parse(req.body);

    const product = await productService.updateProduct(
      res.locals.user,
      id,
      validatedData,
    );

    return res.status(200).json({
      success: true,
      message: "Product updated",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

export const updateProductStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const { status } = productStatusSchema.parse(req.body);

    const product = await productService.updateStatus(
      res.locals.user,
      id,
      status,
    );

    return res.status(200).json({
      success: true,
      message: "Product status updated",
      data: { product },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    await productService.deleteProduct(res.locals.user, id);

    return res.status(200).json({
      success: true,
      message: "Product deleted",
    });
  } catch (error) {
    next(error);
  }
};
