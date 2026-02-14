import { saveWorkflowSchema } from "@/lib/schema/workflow.schema";
import { Elysia } from "elysia";
import { authGuard } from "../guard/auth.guard";
import { dbPlugin } from "../plugin/db.plugin";
import { workflowService } from "../service/workflow/workflow.service";
import { AuthContext } from "../type";
import { blockRoutes } from "./block.workflow.route";
import { workflowRunRoutes } from "./run.workflow.route";

export const workflowRoutes = new Elysia({ prefix: "/workflow" })
  .use(dbPlugin)
  .guard(authGuard, (app) =>
    app
      .get("/recent", async ({ db, set }) => {
        const user = (set as any).user as AuthContext;
        return await workflowService.getUserRecentWorkflows({ db, user });
      })
      .post("/:id", async ({ db, set, params }) => {
        const user = (set as any).user as AuthContext;

        const { id } = params;

        return await workflowService.loadWorkflow({
          db,
          user,
          id,
        });
      })
      .post(
        "/save",
        async ({ db, set, body }) => {
          const user = (set as any).user as AuthContext;
          return await workflowService.saveWorkflow({
            db,
            user,
            saveWorkflowReqData: body,
          });
        },
        {
          body: saveWorkflowSchema,
        },
      )
      .delete("/:id", async ({ db, set, params }) => {
        const user = (set as any).user as AuthContext;

        console.log("PARAMS: ", params);

        const { id } = params;

        return await workflowService.deleteWorkflowById({
          db,
          user,
          id,
        });
      }),
  )
  .use(blockRoutes)
  .use(workflowRunRoutes);
