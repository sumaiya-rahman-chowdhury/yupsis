import { Router } from "express";
import { ssFetchProducts } from "../integrations/ssactivewear/client";
import { mapSSProduct } from "../integrations/ssactivewear/mapper";
import { db } from "../config/db";
import { products } from "../db/schema/products";
import { productMappings, variantMappings } from "../db/schema/mappings";
import { images } from "../db/schema/images";
import { variants } from "../db/schema/variants";
import { eq } from "drizzle-orm";
import { syncService } from "../services/sync.service";

const r = Router();

/** Import a page of SSActiveWear products into local DB */
r.post("/ss/import", async (req, res) => {
  try {
    const page = Number(req.body?.page ?? 1);
    const perPage = Number(req.body?.perPage ?? 20);
    const raw = await ssFetchProducts({ page, perPage, style: req.body?.style });

    const results: any[] = [];

    for (const item of raw) {
      const mapped = mapSSProduct(item);

      // Check if we already have a mapping by remote style/id
      const existing = mapped.remote.remoteProductId
        ? await db.select().from(productMappings).where(eq(productMappings.remoteProductId, String(mapped.remote.remoteProductId)))
        : [];

      let productId: number;

      if (existing.length) {
        productId = existing[0].productId;
        // Optionally update title/desc/image
        await db.update(products).set({
          title: mapped.product.title,
          description: mapped.product.description ?? undefined,
          defaultImageUrl: mapped.product.defaultImageUrl ?? undefined,
          updatedAt: new Date(),
        }).where(eq(products.id, productId));
      } else {
        const [p] = await db.insert(products).values(mapped.product).returning();
        productId = p.id;
        await db.insert(productMappings).values({
          productId,
          channelId: 0, // optional if you create seeded channel rows; otherwise store channelKey in a separate column
          remoteProductId: mapped.remote.remoteProductId ?? null,
          status: "synced",
        });
      }

      // Images (simple: insert if not exist)
      if (mapped.images?.length) {
        await db.insert(images).values(mapped.images.map((im: any) => ({ ...im, productId })));
      }

      // Variants (simple: append)
      let createdVariants = [];
      if (mapped.variants?.length) {
        const vs = mapped.variants.map((v: any) => ({ ...v, productId }));
        createdVariants = await db.insert(variants).values(vs).returning();
      }

      results.push({ productId, variants: createdVariants.length });
      await syncService.log({
        entityType: "product",
        entityId: productId,
        direction: "pull",
        channelKey: "ssactivewear",
        status: "success",
        payload: { page, perPage },
      });
    }

    res.json({ ok: true, imported: results.length, results });
  } catch (err: any) {
    await syncService.log({
      entityType: "product",
      direction: "pull",
      channelKey: "ssactivewear",
      status: "error",
      error: err?.message,
    });
    res.status(500).json({ ok: false, error: err?.message || "Import failed" });
  }
});

export default r;
