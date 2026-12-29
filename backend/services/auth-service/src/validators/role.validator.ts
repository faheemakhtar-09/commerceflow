import { z } from "zod";

export const roleSchema = z.object({
  name: z
    .string()
    .trim()
    .toUpperCase()
    .min(2)
    .max(50)
    .regex(
      /^[A-Z][A-Z0-9_]*$/,
      "Name can only contain letters, numbers and underscores",
    ),
  description: z.string().trim().max(255).nullable().default(null),
});

export type RoleInput = z.infer<typeof roleSchema>;
