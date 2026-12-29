import { z } from "zod";
import { textSchema } from "./common.validator.js";

export const brandSchema = z.strictObject({
  name: textSchema.min(2).max(100),
  description: textSchema.max(500).nullable().default(null),
});

export type BrandInput = z.infer<typeof brandSchema>;
