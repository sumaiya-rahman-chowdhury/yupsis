// local e product convert korar jnno
export function mapSSProduct(p: any) {
  return {
    product: {
      title: p?.name ?? p?.styleName ?? "Untitled",
      description: p?.description ?? null,
      defaultImageUrl: p?.images?.[0]?.url ?? null,
      source: "ssactivewear",
    },
    variants: (p?.variants ?? []).map((v: any) => ({
      sku: v?.sku ?? `${p?.style}-${v?.color}-${v?.size}`,
      option1: v?.size ?? null,
      option2: v?.color ?? null,
      price: Number(v?.price ?? 0),
      cost: Number(v?.cost ?? 0),
      barcode: v?.upc ?? null,
    })),
    images: (p?.images ?? []).map((img: any, i: number) => ({ url: img.url, position: i })),
    remote: { remoteProductId: p?.style ?? p?.id?.toString() ?? null },
  };
}
