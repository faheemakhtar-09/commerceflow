import type { RequestHandler } from "express";
import { AppError } from "../errors/app-error.js";
import { verifyAccessToken } from "../utils/jwt.js";

export interface AuthUser {
  id: string;
  role: string;
}

// Sets res.locals.user for the handlers that follow.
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

  res.locals.user = { id: payload.sub, role: payload.role } satisfies AuthUser;
  next();
};

// For public routes that show more to some users. An expired token is still
// refused, so the client knows to refresh it instead of seeing less data.
export const authenticateIfPresent: RequestHandler = (req, res, next) => {
  if (req.headers.authorization === undefined) {
    next();
    return;
  }
  void authenticate(req, res, next);
};

// Use after authenticate. The role comes from the token, because users are in
// the Auth Service. A role change applies once the token expires (15 minutes).
export const requireRole =
  (...roles: string[]): RequestHandler =>
  (_req, res, next) => {
    if (!roles.includes(res.locals.user.role)) {
      next(
        new AppError(403, "FORBIDDEN", "You do not have access to this action"),
      );
      return;
    }
    next();
  };
