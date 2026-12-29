import type { Request, Response, NextFunction } from "express";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";
import * as authService from "../services/auth.service.js";
import * as tokenService from "../services/token.service.js";
import { REFRESH_COOKIE_NAME } from "../config/token.js";
import { clearRefreshCookie, setRefreshCookie } from "../utils/refresh-cookie.js";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = registerSchema.parse(req.body);

    const user = await authService.register(validatedData);

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};


export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = loginSchema.parse(req.body);

    const { user, accessToken, refreshToken } =
      await authService.login(validatedData);
    setRefreshCookie(res, refreshToken);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: { user, accessToken },
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { accessToken, refreshToken } = await tokenService.refreshSession(
      req.cookies[REFRESH_COOKIE_NAME],
    );
    setRefreshCookie(res, refreshToken);

    return res.status(200).json({
      success: true,
      message: "Token refreshed",
      data: { accessToken },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await tokenService.endSession(req.cookies[REFRESH_COOKIE_NAME]);
    clearRefreshCookie(res);

    return res.status(200).json({
      success: true,
      message: "Logged out",
    });
  } catch (error) {
    next(error);
  }
};

export const me = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await authService.getCurrentUser(res.locals.userId);

    return res.status(200).json({
      success: true,
      message: "Current user",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
};
