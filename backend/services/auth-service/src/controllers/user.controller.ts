import type { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service.js";
import { idParamSchema } from "../validators/common.validator.js";
import {
  listUsersSchema,
  updateProfileSchema,
  updateStatusSchema,
} from "../validators/user.validator.js";

export const getProfile = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await userService.getProfile(res.locals.userId);

    return res.status(200).json({
      success: true,
      message: "User profile",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = updateProfileSchema.parse(req.body);

    const user = await userService.updateProfile(
      res.locals.userId,
      validatedData,
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

export const listUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { page, limit } = listUsersSchema.parse(req.query);

    const data = await userService.listUsers(page, limit);

    return res.status(200).json({
      success: true,
      message: "Users",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const user = await userService.getUser(id);

    return res.status(200).json({
      success: true,
      message: "User details",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const { status } = updateStatusSchema.parse(req.body);

    const user = await userService.updateStatus(res.locals.userId, id, status);

    return res.status(200).json({
      success: true,
      message: "User status updated",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};
