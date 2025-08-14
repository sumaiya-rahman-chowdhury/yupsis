import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { products } from "./products";
import { variants } from "./variants";
import { channels } from "./channels";

export const productMappings = pgTable("product_mappings", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
  channelId: integer("channel_id").references(() => channels.id, { onDelete: "cascade" }).notNull(),
  remoteProductId: text("remote_product_id"),   
  status: text("status").default("not_synced"), 
  lastError: text("last_error"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const variantMappings = pgTable("variant_mappings", {
  id: serial("id").primaryKey(),
  variantId: integer("variant_id").references(() => variants.id, { onDelete: "cascade" }).notNull(),
  channelId: integer("channel_id").references(() => channels.id, { onDelete: "cascade" }).notNull(),
  remoteVariantId: text("remote_variant_id"),
  status: text("status").default("not_synced"),
  lastError: text("last_error"),
  updatedAt: timestamp("updated_at").defaultNow(),
});
