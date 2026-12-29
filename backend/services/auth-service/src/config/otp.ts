export const OTP_EXPIRY_MS = 5 * 60 * 1000;
export const OTP_RESEND_WAIT_MS = 60 * 1000;
export const OTP_LIMIT_WINDOW_MS = 60 * 60 * 1000;
export const OTP_MAX_PER_WINDOW = 5;
export const OTP_MAX_ATTEMPTS = 5;
export const RESET_TOKEN_EXPIRY_MS = 10 * 60 * 1000;

export const OTP_PURPOSES = ["EMAIL_VERIFICATION", "PASSWORD_RESET"] as const;
export type OtpPurpose = (typeof OTP_PURPOSES)[number];
