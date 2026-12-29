import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../config/env.js";
import {
  ACCESS_TOKEN_TTL_SECONDS,
  REFRESH_TOKEN_TTL_SECONDS,
} from "../config/token.js";

const accessPayloadSchema = z.object({ sub: z.uuid(), role: z.string() });
const refreshPayloadSchema = z.object({ sub: z.uuid(), jti: z.uuid() });

export const signAccessToken = (userId: string, role: string): string =>
  jwt.sign({ role }, env.JWT_ACCESS_SECRET, {
    algorithm: "HS256",
    subject: userId,
    expiresIn: ACCESS_TOKEN_TTL_SECONDS,
  });

export const signRefreshToken = (userId: string, tokenId: string): string =>
  jwt.sign({}, env.JWT_REFRESH_SECRET, {
    algorithm: "HS256",
    subject: userId,
    jwtid: tokenId,
    expiresIn: REFRESH_TOKEN_TTL_SECONDS,
  });

// Returns null for any token that is malformed, expired or wrongly signed.
const verify = <T>(
  token: string,
  secret: string,
  schema: z.ZodType<T>,
): T | null => {
  try {
    const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });
    return schema.safeParse(payload).data ?? null;
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) return null;
    throw error;
  }
};

export const verifyAccessToken = (token: string) =>
  verify(token, env.JWT_ACCESS_SECRET, accessPayloadSchema);

export const verifyRefreshToken = (token: string) =>
  verify(token, env.JWT_REFRESH_SECRET, refreshPayloadSchema);
