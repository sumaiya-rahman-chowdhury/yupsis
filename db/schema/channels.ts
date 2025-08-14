import { pgTable, serial, text, jsonb, timestamp } from "drizzle-orm/pg-core";

export const channels = pgTable("channels", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(), 
  name: text("name").notNull(),
  config: jsonb("config"), 
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
