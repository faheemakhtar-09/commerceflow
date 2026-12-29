import type { Request, Response, NextFunction } from "express";
import * as roleService from "../services/role.service.js";
import { idParamSchema } from "../validators/common.validator.js";
import { roleSchema } from "../validators/role.validator.js";

export const createRole = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = roleSchema.parse(req.body);

    const role = await roleService.createRole(validatedData);

    return res.status(201).json({
      success: true,
      message: "Role created",
      data: { role },
    });
  } catch (error) {
    next(error);
  }
};

export const listRoles = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const roles = await roleService.listRoles();

    return res.status(200).json({
      success: true,
      message: "Roles",
      data: { roles },
    });
  } catch (error) {
    next(error);
  }
};

export const getRole = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    const role = await roleService.getRole(id);

    return res.status(200).json({
      success: true,
      message: "Role details",
      data: { role },
    });
  } catch (error) {
    next(error);
  }
};

export const updateRole = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const validatedData = roleSchema.parse(req.body);

    const role = await roleService.updateRole(id, validatedData);

    return res.status(200).json({
      success: true,
      message: "Role updated",
      data: { role },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteRole = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = idParamSchema.parse(req.params);

    await roleService.deleteRole(id);

    return res.status(200).json({
      success: true,
      message: "Role deleted",
    });
  } catch (error) {
    next(error);
  }
};
