import { z } from "zod";
import { emailSchema } from "./auth.validator.js";

export const sendOtpSchema = z.object({
  email: emailSchema,
});

export const verifyOtpSchema = z.object({
  email: emailSchema,
  otp: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, "OTP must be 6 digits"),
});
