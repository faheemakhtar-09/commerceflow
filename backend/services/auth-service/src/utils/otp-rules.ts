import {
  OTP_LIMIT_WINDOW_MS,
  OTP_MAX_ATTEMPTS,
  OTP_RESEND_WAIT_MS,
} from "../config/otp.js";
import { AppError } from "../errors/app-error.js";

// The rules shared by email codes and phone login codes.

const plural = (count: number, unit: string) =>
  `${count} ${unit}${count === 1 ? "" : "s"}`;

/**
 * @param latest The newest code sent.
 * @param limiting The code that must leave the time window before another can
 * be sent: the OTP_MAX_PER_WINDOW-th newest.
 */
export const assertCanRequestCode = (
  latest: { createdAt: Date } | null,
  limiting: { createdAt: Date } | null,
  now: number,
): void => {
  const resendWaitMs = latest
    ? latest.createdAt.getTime() + OTP_RESEND_WAIT_MS - now
    : 0;
  const limitWaitMs = limiting
    ? limiting.createdAt.getTime() + OTP_LIMIT_WINDOW_MS - now
    : 0;

  const retryAfterSeconds = Math.ceil(
    Math.max(resendWaitMs, limitWaitMs) / 1000,
  );
  if (retryAfterSeconds <= 0) return;

  if (limitWaitMs > resendWaitMs) {
    const minutes = Math.ceil(retryAfterSeconds / 60);
    throw new AppError(
      429,
      "OTP_LIMIT_REACHED",
      `Too many codes requested. Try again in ${plural(minutes, "minute")}`,
      { retryAfterSeconds },
    );
  }

  throw new AppError(
    429,
    "OTP_RESEND_TOO_SOON",
    `Please wait ${plural(retryAfterSeconds, "second")} before requesting a new code`,
    { retryAfterSeconds },
  );
};

interface StoredCode {
  verifiedAt: Date | null;
  expiresAt: Date;
  attempts: number;
}

export function assertCodeUsable<T extends StoredCode>(
  code: T | null,
  now: Date,
): asserts code is T {
  if (!code || code.verifiedAt || code.expiresAt <= now) {
    throw new AppError(
      400,
      "OTP_EXPIRED",
      "This code has expired. Please request a new one",
    );
  }
  if (code.attempts >= OTP_MAX_ATTEMPTS) {
    throw new AppError(
      429,
      "OTP_ATTEMPTS_EXCEEDED",
      "Too many incorrect attempts. Please request a new code",
    );
  }
}
