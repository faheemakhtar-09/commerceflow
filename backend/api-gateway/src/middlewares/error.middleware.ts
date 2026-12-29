import type { ErrorRequestHandler, RequestHandler, Response } from "express";
import { AppError } from "../errors/app-error.js";

export const notFoundHandler: RequestHandler = (_req, _res, next) => {
  next(new AppError(404, "NOT_FOUND", "Route not found"));
};

export const sendError = (res: Response, error: AppError) => {
  res.status(error.statusCode).json({
    success: false,
    code: error.code,
    message: error.message,
    ...(error.data && { data: error.data }),
  });
};

// Express only recognises an error handler if it declares four parameters.
export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof AppError) {
    sendError(res, error);
    return;
  }

  console.error(error);
  res.status(500).json({
    success: false,
    code: "INTERNAL_ERROR",
    message: "Something went wrong",
  });
};
