import { Router } from "express";
import { getProducts, createProduct } from "../controllers/products.controller";
import { db } from "../config/db";
import { products } from "../db/schema/products";
import { eq } from "drizzle-orm";
import { variants } from "../db/schema/variants";
import { images } from "../db/schema/images";
import { toShopifyProduct } from "../integrations/shopify/mapper";
import { shopifyCreateProduct } from "../integrations/shopify/client";
import { productMappings, variantMappings } from "../db/schema/mappings";
import { syncService } from "../services/sync.service";

const router = Router();

router.get("/", getProducts);
router.post("/", createProduct);
router.post("/:id/deploy/shopify", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const [p] = await db.select().from(products).where(eq(products.id, id));
    if (!p) return res.status(404).json({ ok: false, error: "Not found" });

    const vs = await db.select().from(variants).where(eq(variants.productId, id));
    const imgs = await db.select().from(images).where(eq(images.productId, id));

    const body = toShopifyProduct({
      title: p.title,
      description: p.description,
      images: imgs,
      variants: vs.map(v => ({ sku: v.sku, price: Number(v.price), option1: v.option1, option2: v.option2, barcode: v.barcode })),
    });

    const sp = await shopifyCreateProduct(body);

    // Save product + variant mappings
    await db.insert(productMappings).values({
      productId: id,
      channelId: 0, // optional channel row
      remoteProductId: String(sp.id),
      status: "synced",
    });

    for (const v of vs) {
      const spVar = sp.variants.find((sv: any) => sv.sku === v.sku);
      if (spVar) {
        await db.insert(variantMappings).values({
          variantId: v.id,
          channelId: 0,
          remoteVariantId: String(spVar.id),
          status: "synced",
        });
      }
    }

    await syncService.log({
      entityType: "product",
      entityId: id,
      direction: "push",
      channelKey: "shopify",
      status: "success",
      payload: { shopifyProductId: sp.id },
    });

    res.json({ ok: true, shopifyProductId: sp.id, url: `https://${process.env.SHOPIFY_SHOP}/admin/products/${sp.id}` });
  } catch (err: any) {
    await syncService.log({
      entityType: "product",
      entityId: id,
      direction: "push",
      channelKey: "shopify",
      status: "error",
      error: err?.message,
    });
    res.status(500).json({ ok: false, error: err?.message || "Deploy failed" });
  }
});
export default router;
