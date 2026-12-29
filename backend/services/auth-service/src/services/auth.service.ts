import bcrypt from "bcrypt";
import * as userRepository from "../repositories/user.repository.js";
import Role from "../models/role.model.js";
import { AppError } from "../errors/app-error.js";
import { compareHash } from "../utils/hash.js";

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface LginInput {
  email: string;
  password: string;
}
export const register = async (input: RegisterInput) => {
  const existingUser = await userRepository.findByEmail(input.email);

  if (existingUser) {
    throw new AppError(409, "EMAIL_ALREADY_REGISTERED", "Email already registered");
  }

  const customerRole = await Role.findOne({
    where: { name: "CUSTOMER" },
  });

  if (!customerRole) {
    throw new Error("Customer role is not configured");
  }

  const passwordHash = await bcrypt.hash(input.password, 12);

  const user = await userRepository.createUser({
    name: input.name,
    email: input.email,
    passwordHash,
    roleId: customerRole.id,
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: "CUSTOMER",
    status: user.status,
  };
};


export const login = async (input: LoginInput) => {
  const user = await userRepository.findByEmail(input.email);

  if (!user || !(await compareHash(input.password, user.passwordHash))) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Invalid email or password");
  }

  if (user.status !== "ACTIVE") {
    throw new AppError(403, "ACCOUNT_NOT_ACTIVE", "Your account is not active");
  }

  if (!user.emailVerified) {
    throw new AppError(
      403,
      "EMAIL_NOT_VERIFIED",
      "Please verify your email before logging in",
    );
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    status: user.status,
  };
};

