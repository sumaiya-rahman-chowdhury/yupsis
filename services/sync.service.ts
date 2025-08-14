import { db } from "../config/db";
import { syncEvents } from "../db/schema/syncEvents";

export const syncService = {
  log: async (e: {
    entityType: "product" | "variant" | "inventory",
    entityId?: number,
    direction: "pull" | "push",
    channelKey: "ssactivewear" | "shopify",
    status: "success" | "error",
    payload?: any,
    error?: string,
  }) => db.insert(syncEvents).values(e).returning(),
};
