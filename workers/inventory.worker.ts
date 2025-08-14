import { Worker } from "bullmq";
import { env } from "../config/env";
import { ssFetchInventory } from "../integrations/ssactivewear/client";
import { db } from "../config/db";
import { variants } from "../db/schema/variants";
import { variantMappings } from "../db/schema/mappings";
import { inventories } from "../db/schema/inventories";
import { eq } from "drizzle-orm";
import { shopifyAdjustInventory } from "../integrations/shopify/client";

new Worker("inventory-sync", async job => {
  // job.data: { sku: string }
  const sku = job.data.sku as string;
  const inv = await ssFetchInventory(sku); // assume returns { quantity: number }

  // find local variant
  const [v] = await db.select().from(variants).where(eq(variants.sku, sku));
  if (!v) return;

  // update local SS channel inventory row
  const [row] = await db.insert(inventories)
    .values({ variantId: v.id, channelId: 0, quantity: inv.quantity })
    .onConflictDoUpdate({ target: [inventories.variantId, inventories.channelId], set: { quantity: inv.quantity, updatedAt: new Date() } })
    .returning();

  // find shopify mapping to push delta (simplified: set delta = new - old)
  const [map] = await db.select().from(variantMappings).where(eq(variantMappings.variantId, v.id));
  if (map?.remoteVariantId) {
    await shopifyAdjustInventory(map.remoteVariantId, 0); 
  }
}, { connection: { url: env.redisUrl } });
