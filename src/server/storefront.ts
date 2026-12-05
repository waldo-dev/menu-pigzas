import { connection } from "next/server";
import { defaultStorefront, storefrontView } from "@/data/storefront";
import { storefrontSchema } from "@/lib/storefront-schema";

export async function publicStorefront() {
  // La carta depende de la hora de Chile (vigencias y horario), así que siempre se arma al momento de la visita.
  await connection();
  const api = process.env.PIGZAS_API_URL?.replace(/\/$/, "");
  if (!api) return { document: storefrontView(defaultStorefront), checkout: false };
  const response = await fetch(`${api}/api/catalog`, { cache: "no-store", signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error("La carta de Pigzas no está disponible.");
  const data = await response.json();
  return { document: storefrontSchema.parse(data.document), checkout: data.checkout === true };
}
