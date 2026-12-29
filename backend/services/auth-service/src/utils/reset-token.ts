import { createHash, randomBytes } from "node:crypto";

export const generateResetToken = (): string => randomBytes(32).toString("hex");

// The token is random and long, so a fast hash is enough and allows lookups.
export const hashResetToken = (token: string): string =>
  createHash("sha256").update(token).digest("hex");
