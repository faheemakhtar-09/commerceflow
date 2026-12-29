import { z } from "zod";
import { OTP_PURPOSES } from "../config/otp.js";
import { emailSchema } from "./auth.validator.js";

export const sendOtpSchema = z.object({
  email: emailSchema,
  purpose: z.enum(OTP_PURPOSES),
});

export const verifyOtpSchema = sendOtpSchema.extend({
  otp: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, "OTP must be 6 digits"),
});
