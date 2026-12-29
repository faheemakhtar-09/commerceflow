import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

// The gateway only checks that a token is genuine and has not expired.
// The services decide what the user is allowed to do.
export const isValidAccessToken = (token: string): boolean => {
  try {
    jwt.verify(token, env.JWT_ACCESS_SECRET, { algorithms: ["HS256"] });
    return true;
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) return false;
    throw error;
  }
};
