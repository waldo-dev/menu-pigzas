export const clp = (n: number) => "$" + Math.round(n).toLocaleString("es-CL");

/** Normaliza para búsqueda: sin tildes y en minúsculas */
export const norm = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export const descuento = (antes: number, ahora: number) => Math.round((1 - ahora / antes) * 100);
