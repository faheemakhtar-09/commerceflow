import type { Request, Response, NextFunction } from "express";
import * as themeService from "../services/theme.service.js";
import { idParamSchema } from "../validators/common.validator.js";
import {
  createThemeSchema,
  updateThemeSchema,
} from "../validators/theme.validator.js";

export const createTheme = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = createThemeSchema.parse(req.body);

    const theme = await themeService.createTheme(validatedData);

    return res.status(201).json({
      success: true,
      message: "Theme created",
      data: { theme },
    });
  } catch (error) {
    next(error);
  }
};

export const listThemes = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const themes = await themeService.listThemes();

    return res.status(200).json({
      success: true,
      message: "Themes",
      data: { themes },
    });
  } catch (error) {
    next(error);
  }
};

export const getActiveTheme = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const theme = await themeService.getActiveTheme();

    return res.status(200).json({
      success: true,
      message: "Active theme",
      data: { theme },
    });
  } catch (error) {
    next(error);
  }
};

export const getTheme = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const theme = await themeService.getTheme(id);

    return res.status(200).json({
      success: true,
      message: "Theme details",
      data: { theme },
    });
  } catch (error) {
    next(error);
  }
};

export const updateTheme = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const validatedData = updateThemeSchema.parse(req.body);

    const theme = await themeService.updateTheme(id, validatedData);

    return res.status(200).json({
      success: true,
      message: "Theme updated",
      data: { theme },
    });
  } catch (error) {
    next(error);
  }
};

export const activateTheme = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const theme = await themeService.activateTheme(id);

    return res.status(200).json({
      success: true,
      message: "Theme activated",
      data: { theme },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTheme = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    await themeService.deleteTheme(id);

    return res.status(200).json({
      success: true,
      message: "Theme deleted",
    });
  } catch (error) {
    next(error);
  }
};
