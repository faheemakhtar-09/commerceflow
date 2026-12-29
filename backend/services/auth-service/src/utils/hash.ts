import bcrypt from "bcrypt";

export const hashData = async (
  data: string,
  saltRounds = 12
): Promise<string> => {
  return bcrypt.hash(data, saltRounds);
};

export const compareHash = async (
  data: string,
  hashedData: string
): Promise<boolean> => {
  return bcrypt.compare(data, hashedData);
};