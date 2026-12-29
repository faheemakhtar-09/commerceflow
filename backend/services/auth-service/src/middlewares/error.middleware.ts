import type { ErrorRequestHandler, RequestHandler } from "express";
import { ZodError } from "zod";
import { env } from "../config/env.js";
import { AppError } from "../errors/app-error.js";

export const notFoundHandler: RequestHandler = (_req, _res, next) => {
  next(new AppError(404, "NOT_FOUND", "Route not found"));
};

// body-parser errors (malformed JSON, body too large) carry a 4xx status.
const getClientErrorStatus = (error: unknown): number | null => {
  if (!(error instanceof Error) || !("status" in error)) return null;
  const { status } = error;
  return typeof status === "number" && status >= 400 && status < 500
    ? status
    : null;
};

// Express only recognises an error handler if it declares four parameters.
export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ZodError) {
    res.status(400).json({
      success: false,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  if (error instanceof AppError) {
    if (env.NODE_ENV === "development") {
      console.warn(`[DEV] ${error.code}: ${error.message}`);
    }
    res.status(error.statusCode).json({
      success: false,
      code: error.code,
      message: error.message,
      ...(error.data && { data: error.data }),
    });
    return;
  }

  const status = getClientErrorStatus(error);
  if (status !== null) {
    res.status(status).json({
      success: false,
      code: "BAD_REQUEST",
      message: "Invalid request",
    });
    return;
  }

  console.error(error);
  res.status(500).json({
    success: false,
    code: "INTERNAL_ERROR",
    message: "Something went wrong",
  });
};
