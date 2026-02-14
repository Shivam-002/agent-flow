import { AuthContext } from "@/server/type";
import jwt from "jsonwebtoken";

const AUTH_JWT_SECRET = process.env.AUTH_JWT_SECRET;
const JWT_EXPIRES_IN = "1d";

if (!AUTH_JWT_SECRET) {
  throw new Error("JWT Secret Not Found!");
}

const signToken = (payload: AuthContext): string => {
  return jwt.sign(payload, AUTH_JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

const verifyToken = (token: string): AuthContext => {
  return jwt.verify(token, AUTH_JWT_SECRET) as AuthContext;
};

export const jwtService = {
  signToken: signToken,
  verifyToken: verifyToken,
};
