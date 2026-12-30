import { z } from "zod";
import { MENU_SECTIONS } from "../config/menu.js";
import { textSchema } from "./common.validator.js";

// Browsers read "//" and "/\" at the start as a link to another site.
const pagePathSchema = z.string().regex(/^\/(?![/\\])[^\s\\]*$/);

const urlSchema = z
  .union(
    [pagePathSchema, z.url({ protocol: /^https?$/ })],
    "Must be a page such as /sale, or a link that starts with http:// or https://",
  )
  .refine((url) => url.length <= 2048, "Must be at most 2048 characters");

const menuItemFields = z.strictObject({
  section: z.enum(MENU_SECTIONS),
  label: textSchema.min(1).max(60),
  labelHi: textSchema.min(1).max(60).nullable(),
  url: urlSchema,
  sortOrder: z.number().int().min(0).max(9999),
  isActive: z.boolean(),
});

export const createMenuItemSchema = menuItemFields.extend({
  labelHi: menuItemFields.shape.labelHi.default(null),
  sortOrder: menuItemFields.shape.sortOrder.default(100),
  isActive: menuItemFields.shape.isActive.default(true),
});

// Built from the fields without defaults: a default would overwrite the saved
// value whenever a field is left out.
export const updateMenuItemSchema = menuItemFields
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Send at least one field to update",
  );

export type CreateMenuItemInput = z.infer<typeof createMenuItemSchema>;
export type UpdateMenuItemInput = z.infer<typeof updateMenuItemSchema>;
