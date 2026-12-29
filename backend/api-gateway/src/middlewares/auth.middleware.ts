import type { RequestHandler } from "express";
import { AppError } from "../errors/app-error.js";
import { isValidAccessToken } from "../utils/jwt.js";

export const markPublic: RequestHandler = (_req, res, next) => {
  res.locals.isPublic = true;
  next();
};

export const markReadsPublic: RequestHandler = (req, res, next) => {
  if (req.method === "GET" || req.method === "HEAD") {
    res.locals.isPublic = true;
  }
  next();
};

export const authenticateUnlessPublic: RequestHandler = (req, res, next) => {
  if (res.locals.isPublic) {
    next();
    return;
  }

  const [scheme, token] = req.headers.authorization?.split(" ") ?? [];
  if (
    scheme?.toLowerCase() !== "bearer" ||
    !token ||
    !isValidAccessToken(token)
  ) {
    next(new AppError(401, "UNAUTHORIZED", "Please log in to continue"));
    return;
  }

  next();
};
