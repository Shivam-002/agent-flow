import { t } from "elysia";
import z from "zod";

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .max(32, "Password cannot exceed 32 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/\d/, "Password must contain at least one number")
  .regex(
    /[^A-Za-z0-9]/,
    "Password must contain at least one special character",
  );

export const signupReqSchema = z.object({
  email: z.email(),
  password: passwordSchema,
});

export const loginReqSchema = z.object({
  email: z.email(),
  password: passwordSchema,
});

export type SignupReqSchema = z.infer<typeof signupReqSchema>;
export type LoginReqSchema = z.infer<typeof signupReqSchema>;

export const authCookieSchema = t.Cookie({
  token: t.String(),
});
