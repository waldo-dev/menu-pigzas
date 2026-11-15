export type CategoryId = "promos" | "arma" | "favoritas" | "veggie" | "acompanamientos" | "bebidas";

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
  /** Afiche oficial de la promo (se muestra completo en la ficha). */
  afiche?: string;
  /** El cliente elige ingredientes: `max` por pizza, para `pizzas` pizzas (por defecto 1). */
  armable?: { max: number; pizzas?: number };
  /** Precio aún no confirmado por Pigzas (solo informativo para el equipo). */
  precioReferencial?: boolean;
  disponible?: boolean;
}

export interface CartItem {
  /** clave única: id + tamaño + nota */
  key: string;
  productId: string;
  sizeIndex: number;
  qty: number;
  note: string;
}

export type OrderType = "delivery" | "retiro";

export interface CustomerData {
  tipo: OrderType;
  nombre: string;
  telefono: string;
  direccion: string;
  comuna: string;
  pago: string;
  comentario: string;
}
