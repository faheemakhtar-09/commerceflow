import { randomUUID } from "node:crypto";
import type { RequestHandler } from "express";
import { AppError } from "../errors/app-error.js";

// Always a new ID: one sent by the client could be fake or repeated.
export const requestId: RequestHandler = (req, res, next) => {
  const id = randomUUID();
  req.headers["x-request-id"] = id; // forwarded to the service
  res.setHeader("X-Request-Id", id);
  next();
};

export const requestLogger: RequestHandler = (req, res, next) => {
  const start = performance.now();
  // Without the query string, which can contain personal data.
  const path = req.path;

  res.on("finish", () => {
    const ms = Math.round(performance.now() - start);
    console.log(
      `${req.method} ${path} ${res.statusCode} ${ms}ms ${res.getHeader("X-Request-Id")}`,
    );
  });
  next();
};

// A path like /auth/login/../../users looks public here, but a service could
// read it as /users. Browsers never send these, so they are refused.
export const rejectUnsafePaths: RequestHandler = (req, _res, next) => {
  const hasDotSegment = req.path
    .replace(/%2e/gi, ".")
    .split(/[/\\]|%2f|%5c/i)
    .some((segment) => segment === "." || segment === "..");

  if (hasDotSegment || !req.originalUrl.startsWith("/")) {
    next(new AppError(400, "BAD_REQUEST", "Invalid request"));
    return;
  }
  next();
};
