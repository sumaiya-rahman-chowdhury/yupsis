import { Queue } from "bullmq";
import { env } from "./env";
export const queues = {
  inventorySync: new Queue("inventory-sync", { connection: { url: env.redisUrl } }),
  deploy: new Queue("deploy", { connection: { url: env.redisUrl } }),
};
