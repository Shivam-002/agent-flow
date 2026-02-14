// import { redisConfig } from "@/lib/redis";
// import { Worker } from "bullmq";

// const worker = new Worker(
//   "workflow-queue",
//   async (job) => {
//     return { status: "completed" };
//   },
//   { connection: redisConfig, concurrency: 5 },
// );

// worker.on("completed", (job) => console.log(`Job ${job.id} done!`));
// worker.on("failed", (job, err) =>
//   console.error(`Job ${job?.id} failed: ${err.message}`),
// );
