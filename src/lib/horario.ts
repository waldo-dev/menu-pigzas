import { site } from "@/config/site";

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export interface Estado {
  abierto: boolean;
  /** Texto corto para mostrar: "Cierra a las 22:30" / "Abre hoy a las 13:00" */
  detalle: string;
}

/** Calcula si el local está abierto. Usar SOLO en el cliente (depende de la hora local). */
export function estadoLocal(now = new Date()): Estado {
  const H = site.horarioPorDia;
  const mins = now.getHours() * 60 + now.getMinutes();
  const d = now.getDay();

  const rango = (dia: number) => {
    const r = H[dia];
    if (!r) return null;
    const a = toMin(r[0]);
    let b = toMin(r[1]);
    if (b <= a) b += 1440;
    return { a, b, cierre: r[1], apertura: r[0] };
  };

  // ¿Abierto por el turno de hoy?
  const hoy = rango(d);
  if (hoy && mins >= hoy.a && mins < hoy.b) return { abierto: true, detalle: `Cierra a las ${hoy.cierre}` };
  // ¿Abierto por el turno de ayer que pasa la medianoche?
  const ayer = rango((d + 6) % 7);
  if (ayer && mins + 1440 >= ayer.a && mins + 1440 < ayer.b) return { abierto: true, detalle: `Cierra a las ${ayer.cierre}` };

  // Próxima apertura
  if (hoy && mins < hoy.a) return { abierto: false, detalle: `Abre hoy a las ${hoy.apertura}` };
  for (let i = 1; i <= 7; i++) {
    const r = rango((d + i) % 7);
    if (r) return { abierto: false, detalle: `Abre ${i === 1 ? "mañana" : "el " + DIAS[(d + i) % 7]} a las ${r.apertura}` };
  }
  return { abierto: false, detalle: "Cerrado" };
}
