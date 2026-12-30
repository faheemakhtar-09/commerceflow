import { z } from "zod";
import { otpSchema } from "./otp.validator.js";

export const sendPhoneCodeSchema = z.object({
  phone: z
    .string()
    .regex(/^\+91[6-9][0-9]{9}$/, "Enter a valid Indian mobile number"),
});

export const verifyPhoneSchema = sendPhoneCodeSchema.extend({
  otp: otpSchema,
  whatsappUpdates: z.boolean().default(false),
});

export type VerifyPhoneInput = z.infer<typeof verifyPhoneSchema>;
