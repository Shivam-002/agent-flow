import { Elysia } from "elysia";
import { authGuard } from "../guard/auth.guard";
import { dbPlugin } from "../plugin/db.plugin";
import { AuthContext } from "../type";

export const userRoutes = new Elysia({ prefix: "/user" })
  .use(dbPlugin)
  .guard(authGuard, (app) =>
    app.get("/", async ({ db, set }) => {
      const user = (set as any).user as AuthContext;

      return {
        id: user.id,
        email: user.email,
      };
    }),
  );
