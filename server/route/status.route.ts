import { Elysia } from "elysia";
import { dbPlugin } from "../plugin/db.plugin";
import { statusService } from "../service/status.service";

export const statusRoutes = new Elysia({ prefix: "/status" })
  .use(dbPlugin)
  .get("/", async ({ db, set }) => {
    return await statusService.status({ db });
  });
