import { Queue } from "bullmq";
import { redis } from "../config/redis";

export const importQueue = new Queue("import-products", { connection: redis });
export const inventoryQueue = new Queue("inventory-sync", { connection: redis });
