import { site } from "@/config/site";
import type { Fulfillment } from "@/types/menu";

export const CUSTOMER_KEY = "pigzas_cliente_v1";
export const FULFILLMENT_KEY = "pigzas_entrega_v1";

export const DEFAULT_FULFILLMENT: Fulfillment = {
  tipo: "delivery",
  direccion: "",
  comuna: site.comunasDespacho[0],
};

export function readFulfillment(comunas: readonly string[] = site.comunasDespacho): Fulfillment {
  for (const key of [FULFILLMENT_KEY, CUSTOMER_KEY]) {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null") as Partial<Fulfillment> | null;
      if (!saved || (saved.tipo !== "delivery" && saved.tipo !== "retiro")) continue;
      return {
        tipo: saved.tipo,
        direccion: typeof saved.direccion === "string" ? saved.direccion.trim() : "",
        comuna: comunas.find((comuna) => comuna === saved.comuna) ?? comunas[0],
      };
    } catch {
      // Se intenta recuperar el formato anterior.
    }
  }
  return { ...DEFAULT_FULFILLMENT, comuna: comunas[0] };
}
