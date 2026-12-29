import type { RequestHandler } from "express";
import { AppError } from "../errors/app-error.js";
import { getActiveUser } from "../services/user.service.js";
import { verifyAccessToken } from "../utils/jwt.js";

// Sets res.locals.userId and res.locals.role for the handlers that follow.
export const authenticate: RequestHandler = (req, res, next) => {
  const [scheme, token] = req.headers.authorization?.split(" ") ?? [];
  const payload =
    scheme?.toLowerCase() === "bearer" && token
      ? verifyAccessToken(token)
      : null;

  if (!payload) {
    next(new AppError(401, "UNAUTHORIZED", "Please log in to continue"));
    return;
  }

  res.locals.userId = payload.sub;
  res.locals.role = payload.role;
  next();
};

// Use after authenticate. Reads the database because the role in the token
// stays the same until it expires, even if the admin is deactivated.
export const requireAdmin: RequestHandler = async (_req, res, next) => {
  const user = await getActiveUser(res.locals.userId);

  if (user.role.name !== "ADMIN") {
    throw new AppError(403, "FORBIDDEN", "Admin access required");
  }

  next();
};
