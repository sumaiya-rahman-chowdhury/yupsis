import { pgTable, serial, integer, timestamp, integer as int } from "drizzle-orm/pg-core";
import { variants } from "./variants";
import { channels } from "./channels";

export const inventories = pgTable("inventories", {
  id: serial("id").primaryKey(),
  variantId: integer("variant_id").references(() => variants.id, { onDelete: "cascade" }).notNull(),
  channelId: integer("channel_id").references(() => channels.id, { onDelete: "cascade" }).notNull(),
  quantity: int("quantity").notNull(),             
  updatedAt: timestamp("updated_at").defaultNow(), 
});
