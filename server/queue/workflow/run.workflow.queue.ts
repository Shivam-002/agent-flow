// import { Elysia, t } from "elysia";
// import { Queue } from "bullmq";
// import { redisConfig } from "@/lib/redis";

// const workflowQueue = new Queue("workflow-queue", { connection: redisConfig });

// export const workflowRouter = new Elysia().post(
//   "/run",
//   async ({ body }) => {
//     const { workflowId, snapshot } = body;

//     // Add the job to the queue
//     const job = await workflowQueue.add("process-dag", {
//       workflowId,
//       snapshot,
//     });

//     return { success: true, jobId: job.id };
//   },
//   {
//     body: t.Object({
//       workflowId: t.String(),
//       snapshot: t.Any(),
//     }),
//   },
// );
