import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../config/env.js";

const accessPayloadSchema = z.object({ sub: z.uuid(), role: z.string() });

// The Auth Service creates the tokens; this service only checks them.
// Returns null for any token that is malformed, expired or wrongly signed.
export const verifyAccessToken = (token: string) => {
  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET, {
      algorithms: ["HS256"],
    });
    return accessPayloadSchema.safeParse(payload).data ?? null;
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) return null;
    throw error;
  }
};
