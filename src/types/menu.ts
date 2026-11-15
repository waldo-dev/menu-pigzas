export type CategoryId =
  | "promos"
  | "especiales"
  | "arma"
  | "clasicas"
  | "veggie"
  | "acompanamientos"
  | "bebidas";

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
  /** Producto armable: el cliente elige ingredientes. */
  armable?: { max: number };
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
