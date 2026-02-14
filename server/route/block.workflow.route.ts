import { Elysia } from "elysia";
import { authGuard } from "../guard/auth.guard";
import { dbPlugin } from "../plugin/db.plugin";
import { blockService } from "../service/workflow/block.workflow.service";
import { AuthContext } from "../type";

export const blockRoutes = new Elysia({ prefix: "/block" })
  .use(dbPlugin)
  .guard(authGuard, (app) =>
    app.get("/all", async ({ db, set }) => {
      const user = (set as any).user as AuthContext;
      return await blockService.getAllBlocks({ db, user });
    }),
  );
