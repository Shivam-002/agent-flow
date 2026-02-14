import { ERROR_CODE } from "@/lib/error-code";
import { Context } from "elysia";
import { jwtService } from "../service/auth/jwt.service";

export const authGuard = {
  beforeHandle({ cookie, set, status }: Context) {
    const token = cookie.token.value as string; // TODO : Fix this type issue;

    if (!token) {
      return status(401, {
        message: "Unauthorized",
        errorCode: ERROR_CODE.AUTH.UNAUTHORIZED,
      });
    }

    try {
      const payload = jwtService.verifyToken(token);
      (set as any).user = payload;
    } catch {
      return status(401, {
        message: "Invalid token",
        errorCode: ERROR_CODE.AUTH.INVALID_TOKEN,
      });
    }
  },
};
