# Pigzas Pizzería — Menú web

Catálogo y pedidos online para **Pigzas Pizzería** (Araucaria 666, Puente Alto). El cliente arma su carrito y el
pedido llega armado al WhatsApp de Pigzas (**+56 9 3589 5899**).

Hecho con **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4**. Por ahora es solo front;
la estructura está pensada para crecer (API, panel de administración, pagos online, etc.).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción (todo se genera estático)
npm run lint
```

Variable opcional: `NEXT_PUBLIC_SITE_URL` (por defecto `https://pigzas.cl`). Se usa para SEO (Open Graph, sitemap, JSON-LD).

## Estructura

```
src/
  app/                 layout (SEO + JSON-LD Restaurant), página, sitemap, robots, manifest, íconos, OG image
  config/site.ts       datos del negocio: WhatsApp, dirección, horarios, despacho, medios de pago, redes
  data/menu.ts         categorías, ingredientes y productos (precios)
  data/presencia.ts    posts de Instagram, eventos donde han estado, tipos de evento, preguntas frecuentes
  types/menu.ts        tipos del dominio (Product, CartItem, CustomerData…)
  lib/                 formato CLP, horario abierto/cerrado, armado del mensaje de WhatsApp
  components/
    store/             estado global: carrito (persistido en el navegador) + ficha de producto
    menu/              barra de categorías pegajosa, tarjetas, ficha de producto, "Arma tu Pigza"
    cart/              carrito con checkout a WhatsApp, barra móvil, botón flotante
    sections/          hero, promos, cómo pedir, eventos, comunidad, contacto, FAQ
    layout/ ui/        header, footer, Sheet (modal / bottom sheet accesible), íconos
public/
  img/                 fotos reales (del Instagram de Pigzas)
  ilustraciones/       ilustraciones SVG propias (generadas)
tools/ilustraciones.py generador de ilustraciones
```

## Editar contenido

| Qué | Dónde |
|---|---|
| Productos, precios, tamaños, promos | `src/data/menu.ts` |
| WhatsApp, horario, dirección, despacho, pagos | `src/config/site.ts` |
| Fotos de Instagram, eventos, FAQ | `src/data/presencia.ts` |
| Colores y tipografías | `@theme` en `src/app/globals.css` |

Para pasar más adelante a un CMS o API, basta con que los datos cumplan los tipos de `src/types/menu.ts`.

### Ilustraciones

```bash
python tools/ilustraciones.py   # genera public/ilustraciones/*.svg
```

Para un producto nuevo, agrega una entrada en `PIZZAS` dentro del script (ingredientes y cantidades), corre el script y
usa `imagen: "/ilustraciones/<id>.svg"`. Si después hay foto real, se cambia `imagen` y se marca `fotoReal: true`.

## ⚠️ Pendiente de confirmar con Pigzas

- **Precios.** No están publicados; los de `data/menu.ts` son referenciales.
- Costo de despacho (hoy "Por confirmar", `costoDelivery: null`).
- Medios de pago.
- Lista completa de productos, ingredientes de "Arma tu Pigza", clásicas y bebidas.
- La promo "Pigza + Alitas" es un ejemplo.
- Dominio: `pigzas.cl` aparece en su WhatsApp pero no existe todavía.

## Fuentes de datos reales

Instagram [@pigzas_](https://www.instagram.com/pigzas_/), TikTok [@pigzaspigzas](https://www.tiktok.com/@pigzaspigzas)
y perfil de WhatsApp Business (noviembre 2026): dirección, horario, despacho a Puente Alto y La Florida, promo 2x1,
"Arma tu Pigza" (hasta 4 ingredientes), eventos y ferias, logo y fotos.
