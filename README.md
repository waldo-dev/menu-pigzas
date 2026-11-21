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
| Colores y tipografías | `@theme` en `src/app/globals.css` (morado de marca `--color-brand: #9506b8`, sacado de los afiches) |

Para pasar más adelante a un CMS o API, basta con que los datos cumplan los tipos de `src/types/menu.ts`.

### Videos animados con scroll (Google Flow / Veo)

La pizza que **se desarma y se vuelve a armar** al hacer scroll es un video fotorrealista de Google Flow
reproducido cuadro a cuadro (sin 3D). Prompts y pasos en [`docs/prompts-videos.md`](docs/prompts-videos.md):

1. Guarda el clip en `media/videos/pizza-anatomia.mp4` (opcional: `pizza-anatomia.movil.mp4` vertical).
2. `npm run dev` / `npm run build` / `npm run secuencias` extraen los cuadros a `public/secuencias/` (ffmpeg viene incluido).
3. Sube a git los cuadros de `public/secuencias/` (los videos de `media/` quedan fuera). La sección aparece sola.

### Fotos de productos (Google Flow)

Las fotos del menú se generan con **Google Flow** usando los prompts de [`docs/prompts-imagenes.md`](docs/prompts-imagenes.md)
(todos con el mismo estilo: mesa, luz y ángulo). Para cargarlas:

1. Guarda la imagen en `public/img/productos/` con el **id del producto** como nombre: `3x2-familiar.jpg`, `hero.jpg`, etc.
2. `npm run dev` o `npm run build` la detectan solas (o `npm run fotos` para refrescar con el servidor corriendo).
3. Se muestra en tarjetas, ficha y portada con la etiqueta *Imagen referencial*. Mientras una promo no tenga foto,
   se ve un arte tipográfico con los colores de la marca.

Para cambiar el estilo de todos los prompts: edita `scripts/prompts_imagenes.py` y corre `python scripts/prompts_imagenes.py`.

### Ilustraciones

```bash
python tools/ilustraciones.py   # genera public/ilustraciones/*.svg
```

Para un producto nuevo, agrega una entrada en `PIZZAS` dentro del script (ingredientes y cantidades), corre el script y
usa `imagen: "/ilustraciones/<id>.svg"`. Si después hay foto real, se cambia `imagen` y se marca `fotoReal: true`.

## Precios y datos

- **Promos: precios REALES** tomados de los afiches oficiales de Pigzas (guardados como referencia en `docs/referencias/afiches/`):
  2x1 Familiar ($16.990 lun–jue / $17.990 fin de semana), 3x2 Familiar ($23.990), 2x1 Personal ($9.000),
  Personal + acompañamiento ($7.490), Promo Fin de Semana ($13.490), La Promo Personal ($14.290 / $14.590),
  Momentos Únicos ($17.690) y Me comí una Salchipapa ($19.990).
- **Ingredientes reales** (afiche "Ingredientes"): toda Pigza lleva salsa de tomates casera, mozzarella y 2 ingredientes.
- **Tamaños:** Personal y Familiar (no hay mediana).

### ⚠️ Pendiente de confirmar con Pigzas
- Precio de **pizzas sueltas y acompañamientos** (marcados con `precioReferencial: true` en `data/menu.ts`).
- Las "Favoritas" son combinaciones sugeridas de 2 ingredientes reales; confirmar nombres.
- Costo de despacho (hoy "Por confirmar") y medios de pago.
- Link directo de Uber Eats ("pigzaspizzeria"); hoy apunta a la búsqueda.
- Palitos de queso y mini donitas están agotados (`disponible: false`).
- Dominio: `pigzas.cl` aparece en su WhatsApp pero no existe todavía.

## Fuentes de datos reales

Instagram [@pigzas_](https://www.instagram.com/pigzas_/), TikTok [@pigzaspigzas](https://www.tiktok.com/@pigzaspigzas),
Facebook pigzaspigzas, perfil de WhatsApp Business y afiches oficiales (noviembre 2026): dirección, horario, despacho a Puente Alto y La Florida, promo 2x1,
"Arma tu Pigza" (2 ingredientes), promos con precios, eventos y ferias, logo y fotos.
