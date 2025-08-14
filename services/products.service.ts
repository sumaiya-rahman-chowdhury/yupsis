import { db } from "../config/db";
import { products } from "../db/schema/products";

export const productsService = {
  getAll: async () => {
    return db.select().from(products);
  },

  create: async (data: {
    title: string;
    description?: string;
    defaultImageUrl?: string; 
    source?: string;
  }) => {
    const [inserted] = await db
      .insert(products)
      .values({
        title: data.title,
        description: data.description,
        defaultImageUrl: data.defaultImageUrl,
        source: data.source ?? "local",
      })
      .returning();
    return inserted;
  },
};
