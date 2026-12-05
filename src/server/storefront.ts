import { connection } from "next/server";
import { defaultStorefront, storefrontView } from "@/data/storefront";
import { storefrontSchema } from "@/lib/storefront-schema";

export async function publicStorefront() {
  const api = process.env.PIGZAS_API_URL?.replace(/\/$/, "");
  if (!api) return { document: storefrontView(defaultStorefront), checkout: false };
  await connection();
  const response = await fetch(`${api}/api/catalog`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error("La carta de Pigzas no está disponible.");
  const data = await response.json();
  return { document: storefrontSchema.parse(data.document), checkout: data.checkout === true };
}
