import type { Request, Response, NextFunction } from "express";
import * as menuItemService from "../services/menu-item.service.js";
import { idParamSchema } from "../validators/common.validator.js";
import {
  createMenuItemSchema,
  updateMenuItemSchema,
} from "../validators/menu-item.validator.js";

export const getMenus = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const menus = await menuItemService.getMenus();

    return res.status(200).json({
      success: true,
      message: "Menus",
      data: { menus },
    });
  } catch (error) {
    next(error);
  }
};

export const listMenuItems = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const menuItems = await menuItemService.listMenuItems();

    return res.status(200).json({
      success: true,
      message: "Menu links",
      data: { menuItems },
    });
  } catch (error) {
    next(error);
  }
};

export const createMenuItem = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = createMenuItemSchema.parse(req.body);

    const menuItem = await menuItemService.createMenuItem(validatedData);

    return res.status(201).json({
      success: true,
      message: "Menu link created",
      data: { menuItem },
    });
  } catch (error) {
    next(error);
  }
};

export const updateMenuItem = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const validatedData = updateMenuItemSchema.parse(req.body);

    const menuItem = await menuItemService.updateMenuItem(id, validatedData);

    return res.status(200).json({
      success: true,
      message: "Menu link updated",
      data: { menuItem },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteMenuItem = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    await menuItemService.deleteMenuItem(id);

    return res.status(200).json({
      success: true,
      message: "Menu link deleted",
    });
  } catch (error) {
    next(error);
  }
};
