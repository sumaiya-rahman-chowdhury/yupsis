import { db } from "../config/db";
import { inventories } from "../db/schema/inventories";
import { and, eq } from "drizzle-orm";

export const inventoriesService = {
  upsert: async (variantId: number, channelId: number, quantity: number) => {
    // naive upsert: try update, else insert
    const existing = await db.select().from(inventories)
      .where(and(eq(inventories.variantId, variantId), eq(inventories.channelId, channelId)));
    if (existing.length) {
      await db.update(inventories).set({ quantity }).where(eq(inventories.id, existing[0].id));
      return { ...existing[0], quantity };
    }
    const [inserted] = await db.insert(inventories).values({ variantId, channelId, quantity }).returning();
    return inserted;
  },
};
