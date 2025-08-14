import { pgTable, serial, integer, text, timestamp } from "drizzle-orm/pg-core";
import { products } from "./products";

export const images = pgTable("images", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").references(() => products.id, { onDelete: "cascade" }).notNull(),
  url: text("url").notNull(),
  position: integer("position").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});
