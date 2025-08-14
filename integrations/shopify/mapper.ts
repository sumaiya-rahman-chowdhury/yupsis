export function toShopifyProduct(payload: {
  title: string;
  description?: string | null;
  images?: { url: string }[];
  variants: Array<{ sku: string; price: number; option1?: string | null; option2?: string | null; barcode?: string | null }>;
}) {
  const options = [];
  if (payload.variants.some(v => v.option1)) options.push({ name: "Size" });
  if (payload.variants.some(v => v.option2)) options.push({ name: "Color" });
  return {
    title: payload.title,
    body_html: payload.description ?? undefined,
    images: payload.images?.map(i => ({ src: i.url })) ?? [],
    variants: payload.variants.map(v => ({
      sku: v.sku,
      price: v.price.toFixed(2),
      option1: v.option1 ?? undefined,
      option2: v.option2 ?? undefined,
      barcode: v.barcode ?? undefined,
    })),
    options,
  };
}
