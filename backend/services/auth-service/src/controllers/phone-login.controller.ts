import type { Request, Response, NextFunction } from "express";
import * as phoneLoginService from "../services/phone-login.service.js";
import { setRefreshCookie } from "../utils/refresh-cookie.js";
import {
  sendPhoneCodeSchema,
  verifyPhoneSchema,
} from "../validators/phone-login.validator.js";

export const sendCode = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { phone } = sendPhoneCodeSchema.parse(req.body);

    const data = await phoneLoginService.sendCode(phone);

    return res.status(200).json({
      success: true,
      message: "Login code sent",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const verifyCode = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const validatedData = verifyPhoneSchema.parse(req.body);

    const { user, accessToken, refreshToken } =
      await phoneLoginService.verifyCode(validatedData);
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
