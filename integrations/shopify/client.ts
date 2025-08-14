import axios from "axios";
import { env } from "../../config/env";

const base = `https://${env.shopify.shop}/admin/api/${env.shopify.apiVersion}`;

export const shopify = axios.create({
  baseURL: base,
  headers: {
    "X-Shopify-Access-Token": env.shopify.adminToken,
    "Content-Type": "application/json",
  },
  timeout: 20000,
});

// Create product with variants
export async function shopifyCreateProduct(body: {
  title: string;
  body_html?: string;
  images?: { src: string }[];
  variants: Array<{ sku: string; price: string; option1?: string; option2?: string; barcode?: string }>;
  options?: { name: string }[];
}) {
  const res = await shopify.post("/products.json", { product: body });
  return res.data.product;
}

// Adjust inventory level for a Shopify inventoryItem at a location
export async function shopifyAdjustInventory(inventoryItemId: number | string, availableDelta: number) {
  // Newer APIs use GraphQL inventoryAdjustQuantity; REST fallback shown here:
  const res = await shopify.post(`/inventory_levels/adjust.json`, {
    location_id: env.shopify.locationId?.toString().replace(/\D/g, ""),
    inventory_item_id: inventoryItemId,
    available_adjustment: availableDelta,
  });
  return res.data;
}
