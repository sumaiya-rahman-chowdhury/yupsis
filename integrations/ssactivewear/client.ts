import axios from "axios";
import { env } from "../../config/env";

/** Minimal SSActiveWear client */
export const ssClient = axios.create({
  baseURL: env.ss.base,
  headers: {
    // Some SSActiveWear endpoints use API keys or Basic auth.
    // If Basic: Authorization: `Basic ${Buffer.from(`${env.ss.key}:x`).toString("base64")}`
    "x-api-key": env.ss.key,
    "Content-Type": "application/json",
  },
  timeout: 20000,
});

export async function ssFetchProducts(params: { page?: number; perPage?: number; style?: string }) {
  const { page = 1, perPage = 50, style } = params;
  const res = await ssClient.get("/products", { params: { page, perPage, style } });
  return res.data as any[];
}


export async function ssFetchInventory(styleOrSku: string) {
  const res = await ssClient.get(`/inventory`, { params: { q: styleOrSku } });
  return res.data as any;
}
