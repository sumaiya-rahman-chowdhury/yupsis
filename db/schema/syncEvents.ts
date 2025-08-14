import { pgTable, serial, text, integer, jsonb, timestamp } from "drizzle-orm/pg-core";

export const syncEvents = pgTable("sync_events", {
  id: serial("id").primaryKey(),
  entityType: text("entity_type").notNull(),  // 'product' | 'variant' | 'inventory'
  entityId: integer("entity_id"),
  direction: text("direction").notNull(),     // 'pull' (from SS) | 'push' (to Shopify)
  channelKey: text("channel_key").notNull(),  // 'ssactivewear' | 'shopify'
  status: text("status").notNull(),           
  payload: jsonb("payload"),
  error: text("error"),
  createdAt: timestamp("created_at").defaultNow(),
});
