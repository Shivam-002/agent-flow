import { BCRYPT_SALT_ROUND } from "@/server/config.server";
import bcrypt from "bcrypt";

export const hashPassword = async (plainPassword: string): Promise<string> => {
  return await bcrypt.hash(plainPassword, BCRYPT_SALT_ROUND);
};

export const verifyPassword = async (
  plainPassword: string,
  hashedPassword: string,
): Promise<boolean> => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};
