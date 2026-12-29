import { rateLimit } from "express-rate-limit";
import {
  RATE_LIMIT_MAX,
  RATE_LIMIT_WINDOW_MS,
  SENSITIVE_RATE_LIMIT_MAX,
} from "../config/limits.js";
import { AppError } from "../errors/app-error.js";

// Counts are kept in memory, so each running copy of the gateway has its own.
const createLimiter = (limit: number) =>
  rateLimit({
    windowMs: RATE_LIMIT_WINDOW_MS,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (_req, _res, next) => {
      next(
        new AppError(
          429,
          "RATE_LIMIT_EXCEEDED",
          "Too many requests. Please try again later",
        ),
      );
    },
  });

export const generalLimiter = createLimiter(RATE_LIMIT_MAX);
export const sensitiveLimiter = createLimiter(SENSITIVE_RATE_LIMIT_MAX);
