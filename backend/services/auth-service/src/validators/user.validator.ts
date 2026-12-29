import { z } from "zod";

// Strict, so trying to change the email or role fails instead of being ignored.
export const updateProfileSchema = z.strictObject({
  name: z.string().trim().min(2).max(100),
});

export const listUsersSchema = z.object({
  page: z.coerce.number().int().min(1).max(1_000_000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const updateStatusSchema = z.object({
  status: z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]),
});

export type UserStatus = z.infer<typeof updateStatusSchema>["status"];
