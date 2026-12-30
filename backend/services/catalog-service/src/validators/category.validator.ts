import { z } from "zod";
import { textSchema } from "./common.validator.js";

export const categorySchema = z.strictObject({
  name: textSchema.min(2).max(100),
  nameHi: textSchema.min(1).max(100).nullable().default(null),
  // Left out: made from the name when creating, and not changed when updating.
  slug: z
    .string()
    .max(120)
    .regex(
      /^[a-z0-9]+(-[a-z0-9]+)*$/,
      "Use small letters, numbers and single hyphens",
    )
    .optional(),
  description: textSchema.max(500).nullable().default(null),
  imageUrl: z.url({ protocol: /^https?$/ }).max(2048).nullable().default(null),
  sortOrder: z.number().int().min(0).max(9999).default(100),
  showInMenu: z.boolean().default(true),
});

export type CategoryInput = z.infer<typeof categorySchema>;
