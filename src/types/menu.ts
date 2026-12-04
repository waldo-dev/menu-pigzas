export type CategoryId = "combos" | "promos" | "arma" | "favoritas" | "veggie" | "acompanamientos" | "bebidas";

export interface Category {
  id: CategoryId;
  nombre: string;
  icono: string;
  descripcion?: string;
}

export interface Size {
  nombre: string;
  precio: number;
}

export interface Product {
  id: string;
  categoria: CategoryId;
  nombre: string;
  descripcion: string;
  /** Ruta en /public. Foto real (/img) o ilustración (/ilustraciones). */
  imagen: string;
  /** true si la imagen es una foto real (se muestra un sello "Foto real"). */
  fotoReal?: boolean;
  /** Imagen sin fondo para banners destacados (opcional). */
  imagenDestacada?: string;
  tamanos: Size[];
  /** Precio normal del PRIMER tamaño, para mostrar descuento. */
  precioAntes?: number;
  etiqueta?: string;
  /** Lo que trae (promos/combos). */
  incluye?: string[];
  /** Arte tipográfico de la promo mientras no tenga foto: texto grande + bajada. */
  arte?: { grande: string; chico: string };
  /** (calculado) true si hay foto en public/img/productos o es foto real. */
  tieneFoto?: boolean;
  /** (calculado) la imagen es generada/referencial: se avisa "Imagen referencial". */
  imagenReferencial?: boolean;
  /** Ingredientes incluidos por pizza y cantidad de pizzas personalizables. */
  armable?: { incluidos: number; pizzas?: number };
  /** Precio aún no confirmado por Pigzas (solo informativo para el equipo). */
  precioReferencial?: boolean;
  disponible?: boolean;
}

export interface CartItem {
  /** Clave única por producto, tamaño, nota y armado. */
  key: string;
  productId: string;
  sizeIndex: number;
  qty: number;
  note: string;
  ingredientesPorPizza?: string[][];
}

export type OrderType = "delivery" | "retiro";

export interface Fulfillment {
  tipo: OrderType;
  direccion: string;
  comuna: string;
}

export interface CustomerData extends Fulfillment {
  nombre: string;
  telefono: string;
  pago: string;
  comentario: string;
}
