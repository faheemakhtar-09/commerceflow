import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .email()
  .max(255)
  .transform((v) => v.toLowerCase());

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: emailSchema,
  password: z.string().min(12).max(72),
});


export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(12).max(72),
});