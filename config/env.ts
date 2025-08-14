export const env = {
  port: Number(process.env.PORT ?? 4000),
  ss: {
    base: process.env.SSACTIVEWEAR_API_BASE ?? "",
    key: process.env.SSACTIVEWEAR_API_KEY ?? "",
  },
  shopify: {
    apiVersion: process.env.SHOPIFY_API_VERSION ?? "2024-07",
    shop: process.env.SHOPIFY_SHOP ?? "",
    adminToken: process.env.SHOPIFY_ADMIN_TOKEN ?? "",
    locationId: process.env.SHOPIFY_LOCATION_ID ?? "",
  },
  redisUrl: process.env.REDIS_URL ?? "redis://127.0.0.1:6379",
};
