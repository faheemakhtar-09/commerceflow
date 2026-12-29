import { z } from "zod";
import { textSchema } from "./common.validator.js";

export const categorySchema = z.strictObject({
  name: textSchema.min(2).max(100),
  description: textSchema.max(500).nullable().default(null),
});

export type CategoryInput = z.infer<typeof categorySchema>;
