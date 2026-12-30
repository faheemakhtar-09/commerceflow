import { env } from "../config/env.js";
import {
  OTP_EXPIRY_MS,
  OTP_MAX_ATTEMPTS,
  OTP_MAX_PER_WINDOW,
  OTP_RESEND_WAIT_MS,
} from "../config/otp.js";
import { sequelize } from "../database/connection.js";
import { AppError } from "../errors/app-error.js";
import * as codeRepository from "../repositories/phone-login-code.repository.js";
import * as userRepository from "../repositories/user.repository.js";
import { generateOTP } from "../utils/generate-otp.js";
import { compareHash, hashData } from "../utils/hash.js";
import { assertCanRequestCode, assertCodeUsable } from "../utils/otp-rules.js";
import type { VerifyPhoneInput } from "../validators/phone-login.validator.js";
import * as tokenService from "./token.service.js";
import { getCustomerRoleId, toUserResponse } from "./user.service.js";

// Works the same for new and existing numbers, so it does not reveal who has
// an account.
export const sendCode = async (phone: string) => {
  const code = generateOTP();
  const otpHash = await hashData(code, 10);

  await sequelize.transaction(async (transaction) => {
    await codeRepository.lockPhone(phone, transaction);
    const now = Date.now();
    assertCanRequestCode(
      await codeRepository.findNthLatest(phone, 1, transaction),
      await codeRepository.findNthLatest(
        phone,
        OTP_MAX_PER_WINDOW,
        transaction,
      ),
      now,
    );
    await codeRepository.createCode(
      { phone, otpHash, expiresAt: new Date(now + OTP_EXPIRY_MS) },
      transaction,
    );
  });

  // TODO: send the code by SMS. Until then it is only visible in development.
  if (env.NODE_ENV === "development") {
    console.log(`[DEV] PHONE_LOGIN code for ${phone}: ${code}`);
  }

  return { retryAfterSeconds: OTP_RESEND_WAIT_MS / 1000 };
};

/** Logs in, and creates the account first if the number is new. */
export const verifyCode = async ({
  phone,
  otp,
  whatsappUpdates,
}: VerifyPhoneInput) => {
  const result = await sequelize.transaction(async (transaction) => {
    await codeRepository.lockPhone(phone, transaction);

    // Only the newest code is valid; requesting a new one replaces the old.
    const latest = await codeRepository.findNthLatest(phone, 1, transaction);
    const now = new Date();
    assertCodeUsable(latest, now);

    if (!(await compareHash(otp, latest.otpHash))) {
      const attempts = latest.attempts + 1;
      await latest.update({ attempts }, { transaction });
      return { attemptsLeft: OTP_MAX_ATTEMPTS - attempts };
    }
    await latest.update({ verifiedAt: now }, { transaction });

    const existing = await userRepository.findByPhone(phone, transaction);
    if (!existing) {
      const { id } = await userRepository.createUser(
        { phone, whatsappUpdates, roleId: await getCustomerRoleId() },
        transaction,
      );
      return { userId: id };
    }

    // The box starts unticked, so leaving it alone must not opt anyone out.
    if (whatsappUpdates && !existing.whatsappUpdates) {
      await existing.update({ whatsappUpdates }, { transaction });
    }
    return { userId: existing.id };
  });

  // Thrown after the commit: throwing inside would roll back the attempt count.
  if (result.userId === undefined) {
    throw new AppError(400, "INVALID_OTP", "Incorrect verification code", {
      attemptsLeft: result.attemptsLeft,
    });
  }

  const user = await userRepository.findByIdWithRole(result.userId);
  if (!user || user.status !== "ACTIVE") {
    throw new AppError(403, "ACCOUNT_NOT_ACTIVE", "Your account is not active");
  }

  const tokens = await tokenService.startSession(user.id, user.role.name);
  return { user: toUserResponse(user), ...tokens };
};
