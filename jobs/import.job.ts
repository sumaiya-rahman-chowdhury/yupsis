import { Worker } from "bullmq";
import { redis } from "../config/redis";

const worker = new Worker(
  "import-products",
  async job => {
    console.log("Import job received:", job.data);
    // Call SSActiveWear API here and insert products into DB
  },
  { connection: redis }
);

worker.on("completed", job => {
  console.log(` Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(` Job ${job?.id} failed:`, err);
});
