import { z } from "zod";
import { textSchema } from "./common.validator.js";

const colorSchema = z
  .string()
  .regex(/^#[0-9a-f]{6}$/i, "Must be a hex color such as #1976d2");

const themeFields = z.strictObject({
  name: textSchema.min(2).max(100),
  mode: z.enum(["light", "dark"]),
  primaryColor: colorSchema,
  secondaryColor: colorSchema,
  backgroundColor: colorSchema,
  textColor: colorSchema,
  // Used in CSS, so characters that could end the font rule are refused.
  fontFamily: textSchema
    .min(1)
    .max(200)
    .regex(/^[\w ,'"-]+$/, "Contains an invalid character"),
  borderRadius: z.number().int().min(0).max(50),
  logoUrl: z.url({ protocol: /^https?$/ }).max(2048).nullable(),
});

export const createThemeSchema = themeFields.extend({
  fontFamily: themeFields.shape.fontFamily.default("Poppins, Arial, sans-serif"),
  borderRadius: themeFields.shape.borderRadius.default(4),
  logoUrl: themeFields.shape.logoUrl.default(null),
});

// Built from the fields without defaults: a default would overwrite the saved
// value whenever a field is left out.
export const updateThemeSchema = themeFields
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Send at least one field to update",
  );

export type CreateThemeInput = z.infer<typeof createThemeSchema>;
export type UpdateThemeInput = z.infer<typeof updateThemeSchema>;
