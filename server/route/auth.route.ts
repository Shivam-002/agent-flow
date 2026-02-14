import { authService } from "@/server/service/auth/auth.service";
import { Elysia, t } from "elysia";
import {
  authCookieSchema,
  loginReqSchema,
  signupReqSchema,
} from "../../lib/schema/auth.schema";
import { APIErrorSchema } from "../../lib/schema/error.schema";
import { dbPlugin } from "../plugin/db.plugin";

//TODO : move maxAge to const file and create a func to reuse setting cookies
export const authRoutes = new Elysia({ prefix: "/auth" })
  .use(dbPlugin)
  .post(
    "/signup",
    async ({ db, body, cookie }) => {
      const result = await authService.signup({
        db,
        body: body,
      });

      // Set JWT cookie
      cookie.token.value = result.token;
      cookie.token.httpOnly = true;
      cookie.token.secure = process.env.NODE_ENV === "production";
      cookie.token.sameSite = "strict";
      cookie.token.maxAge = 60 * 60 * 24; // seconds (1 day)

      // Return user data
      return {
        id: result.id,
        email: result.email,
      };
    },
    {
      body: signupReqSchema,
      response: {
        200: t.Object({
          id: t.String(),
          email: t.String(),
        }),
        400: APIErrorSchema,
        422: APIErrorSchema,
        500: APIErrorSchema,
      },
    },
  )
  .post(
    "/login",
    async ({ db, body, cookie }) => {
      const result = await authService.login({
        db,
        body: body,
      });

      // Set JWT cookie
      cookie.token.value = result.token;
      cookie.token.httpOnly = true;
      cookie.token.secure = process.env.NODE_ENV === "production";
      cookie.token.sameSite = "strict";
      cookie.token.maxAge = 60 * 60 * 24; // seconds (1 day)

      // Return user data
      return {
        id: result.id,
        email: result.email,
      };
    },
    {
      body: loginReqSchema,
      response: {
        200: t.Object({
          id: t.String(),
          email: t.String(),
        }),
        400: APIErrorSchema,
        422: APIErrorSchema,
        500: APIErrorSchema,
      },
    },
  );
