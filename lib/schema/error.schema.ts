import { t } from "elysia";

export const APIErrorSchema = t.Object({
  message: t.String(),
  errorCode: t.Optional(t.String()),
  details: t.Optional(t.Any()),
});
