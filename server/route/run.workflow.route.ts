import { Elysia } from "elysia";
import { authGuard } from "../guard/auth.guard";
import { dbPlugin } from "../plugin/db.plugin";
import { workflowRunService } from "../service/workflow/run.workflow.service";
import { AuthContext } from "../type";

export const workflowRunRoutes = new Elysia({ prefix: "/run" })
  .use(dbPlugin)
  .guard(authGuard, (app) =>
    app
      .get("/", async ({ db, set }) => {
        const user = (set as any).user as AuthContext;
        const workflowRuns = await workflowRunService.getUserWorkflowRuns({
          db,
          user,
        });
        return workflowRuns;
      })
      .post("/:workflowId", async ({ db, set, params }) => {
        const user = (set as any).user as AuthContext;

        const { workflowId } = params;

        const result = await workflowRunService.runWorkflow({
          db,
          user,
          workflowId,
        });
        return result;
      }),
  );
