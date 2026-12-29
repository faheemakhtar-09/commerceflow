import { z } from "zod";

export const idParamSchema = z.object({ id: z.uuid() });

// PostgreSQL cannot store the null character in text.
export const textSchema = z
  .string()
  .trim()
  .refine((value) => !value.includes("\0"), "Contains an invalid character");
