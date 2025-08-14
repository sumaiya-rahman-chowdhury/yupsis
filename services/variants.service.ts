import { db } from "../config/db";
import { variants } from "../db/schema/variants";
import { eq } from "drizzle-orm";

export const variantsService = {
  byProduct: async (productId: number) => db.select().from(variants).where(eq(variants.productId, productId)),
  createMany: async (productId: number, list: Array<any>) => {
    if (!list.length) return [];
    const rows = list.map(v => ({ ...v, productId }));
    return db.insert(variants).values(rows).returning();
  },
};
