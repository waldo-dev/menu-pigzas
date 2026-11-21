# Videos realistas con Google Flow (Veo) para animar la web

Objetivo: que la web se sienta como un **comercial de comida**, no como un videojuego. Nada de 3D ni de
ilustraciones animadas: todo es **video fotorrealista** generado en Google Flow, que en la web avanza
y retrocede **con el scroll**, cuadro a cuadro (la misma técnica de las páginas de producto de Apple).

## Cómo funciona en la web

1. Generas el clip en Flow y lo guardas en `media/videos/<id>.mp4` (esa carpeta no se sube a git).
2. Si haces la versión vertical, guárdala como `media/videos/<id>.movil.mp4`.
3. `npm run dev`, `npm run build` o `npm run secuencias` extraen 80 cuadros WebP a `public/secuencias/<id>/`.
   **Esos cuadros sí se suben al repo**, así el sitio publicado funciona sin el video original.
4. La sección aparece sola en cuanto existe la secuencia. Si cambias el video, se re-extrae solo
   (`npm run secuencias -- --force` para forzarlo).

| Clip | Archivo | Dónde se ve | Estado |
|---|---|---|---|
| 1. Anatomía de la Pigza | `pizza-anatomia.mp4` | Sección después del hero (se desarma y se arma con el scroll) | ✅ Publicado (Flow · Omni 1.2 Flash, recortado a 4,4 s) |
| 2. Tirón de queso | `trozo-queso.mp4` | Siguiente paso: fondo del hero | Prompt listo |
| 3. Lluvia de ingredientes | `lluvia-ingredientes.mp4` | Siguiente paso: "Arma tu Pigza" | Prompt listo |
| 4. Del horno a la caja | `horno-caja.mp4` | Siguiente paso: "Cómo pedir" | Prompt listo |

## Reglas para que funcione con scroll (importante)

- **Cámara fija** (o un acercamiento muy lento). Si la cámara se mueve mucho, el scroll marea.
- **Un solo plano, sin cortes.** Veo a veces mete un corte: descarta esa toma.
- **Fondo oscuro y limpio**, con espacio vacío a los lados: ahí van los textos.
- **Sin texto, logos, manos ni personas.**
- Mejor **1080p**. Haz 2–4 tomas de cada clip y quédate con la más limpia.
- Mismo look que las fotos del menú: mesa de madera oscura, luz cálida desde la izquierda y un poco de luz morada de fondo (#9506b8).

---

## Clip 1 · Anatomía de la Pigza (el principal)

Este es el que **se desarma y se arma**. Basta con UN clip de "se desarma": la web lo reproduce hacia
adelante en la primera mitad del scroll y **hacia atrás** en la segunda, así se vuelve a armar sola.

Se hace en Flow con **Frames to Video** (cuadro inicial → cuadro final), para controlar exactamente
cómo empieza y cómo termina.

### Paso A: cuadro inicial (imagen, 16:9)

Usa `public/img/productos/hero.jpg` como **imagen de referencia** para que sea la misma pizza.

```
Photorealistic commercial food photography, 16:9. A single large round artisan stone-baked pizza seen from a 30-degree high angle, centered in frame, resting on a dark rustic wooden table. Topped with crispy cupped pepperoni slices and diced green bell pepper over bubbling melted mozzarella and homemade tomato sauce, thin crust with blistered, lightly charred edges. Dark moody studio background with soft purple (#9506b8) bokeh glow behind, warm key light from the left, thin wisps of steam. Generous empty dark space on the left and right sides of the frame. Ultra detailed, shallow depth of field, rich natural colors. No text, no logos, no people, no hands.
```

### Paso B: cuadro final, la pizza "explotada" en capas (imagen, 16:9)

Usa el cuadro A como referencia.

```
Photorealistic commercial food photography, 16:9, levitation food photography style. The same pizza deconstructed into its layers floating in mid-air, stacked vertically with clear gaps between them, centered in frame: at the bottom the baked golden pizza crust with charred blistered edges resting on the dark wooden table; above it a floating layer of glossy homemade tomato sauce; above that a floating layer of stretchy melted mozzarella with cheese strands connecting to the sauce; at the top floating crispy cupped pepperoni slices and diced green bell pepper pieces, slightly spread apart. Same camera angle, same dark moody background with soft purple (#9506b8) bokeh, same warm key light from the left, a few crumbs and droplets suspended in the air. Generous empty dark space on the left and right sides. Ultra realistic, high-end food commercial, sharp focus. No text, no logos, no people, no hands.
```

### Paso C: el video (Frames to Video, A → B, 8 s)

```
Photorealistic high-end food commercial shot. Locked-off static camera, no camera movement, single continuous shot with no cuts. The pizza slowly and smoothly deconstructs into its layers: first the pepperoni slices and green pepper pieces lift gently into the air, then the melted mozzarella peels upward with long stretchy cheese strands, then the tomato sauce layer rises, leaving the golden crust on the table. All layers float in slow motion and settle into a clean vertical exploded view. Realistic physics, natural cheese stretch, subtle steam, warm key light from the left, dark background with soft purple bokeh. Smooth, elegant, satisfying. No text, no logos, no people, no hands.
```

Guárdalo como `media/videos/pizza-anatomia.mp4`. Para la versión de celular repite A, B y C en **9:16**
(cambia "16:9" por "9:16, vertical", con la pizza en la mitad superior del cuadro y espacio libre abajo,
porque en el celular el texto va abajo) y guárdala como `pizza-anatomia.movil.mp4`.

> Si las capas salen raras, prueba primero sin el cuadro final (solo Image to Video con A + el prompt C)
> y elige la toma más limpia.

---

## Clip 2 · Tirón de queso (fondo del hero)

Image to Video desde `hero.jpg`, 16:9, 8 s. Se usaría en bucle detrás del título.

```
Photorealistic food commercial, extreme slow motion. Locked-off camera with a very slow push-in. A slice of pepperoni pizza is slowly lifted from the whole pizza, long glossy strands of melted mozzarella stretching and dripping, steam rising and curling in the warm light, tiny bubbles still popping in the hot cheese. Dark moody background with soft purple bokeh, warm key light from the left. Single continuous shot, no cuts. No text, no logos, no people visible, no hands visible.
```

## Clip 3 · Lluvia de ingredientes (Arma tu Pigza)

Image to Video, 16:9, 8 s. Base: una pizza solo con salsa y queso, vista cenital.

```
Photorealistic food commercial, top-down overhead shot, locked-off camera. A round pizza base with homemade tomato sauce and fresh shredded mozzarella on a dark wooden table. In slow motion, fresh ingredients fall from above and land on the pizza: cupped pepperoni slices, sweet corn kernels, black olive rings, green bell pepper, slices of ham, bouncing slightly as they land. Warm light, dark background, crisp detail, satisfying. Single continuous shot. No text, no logos, no people, no hands.
```

## Clip 4 · Del horno a la caja (Cómo pedir)

Image to Video, 16:9, 8 s.

```
Photorealistic food commercial. Inside a glowing stone pizza oven, a bubbling pepperoni pizza with flames dancing in the background, the crust blistering and turning golden in slow motion, cheese bubbling. Locked-off camera with a slow push-in, warm orange firelight, embers floating. Single continuous shot. No text, no logos, no people, no hands.
```

**Negative prompt (para todos, si Flow lo permite):**

```
cartoon, illustration, 3D render, CGI, video game, plastic look, oversaturated, text, letters, logo, watermark, deformed food, pineapple, mushrooms, people, hands, camera shake, cuts, transitions
```

---

## Fotos vivas (promos y ficha de producto)

Videos cortos en bucle con movimiento sutil (vapor, queso burbujeando). Reemplazan la foto del producto
en las promos, las tarjetas del menú y la ficha, y solo se reproducen mientras están en pantalla.

1. En Flow: **Vídeo → Fotogramas**, con la **misma foto del producto como Inicio y como Fin** (así el bucle no se nota). x1, 8 s.
2. Guárdalo como `media/videos/vivos/<id-del-producto>.mp4` (ej. `2x1-familiar.mp4`).
3. `npm run secuencias` lo comprime (~300–400 KB) a `public/vivos/` y genera la portada con su primer cuadro.

Ya hechas (24 puntos cada una): `2x1-familiar`, `3x2-familiar`, `2x1-personal`, `personal-elige-opcion`,
`promo-fin-de-semana`, `promo-personal-aros`, `promo-personal-nuggets`, `momentos-unicos`,
`me-comi-una-salchipapa`, `arma-tu-pigza` y `hero` (portada). Las 8 últimas se hicieron con la cuenta
chilsmart en el proyecto de Flow "Pigzas · Fotos vivas".

```
Photorealistic food commercial cinemagraph. Locked-off static camera, the scene stays exactly like the image. Only gentle natural motion: soft wisps of steam rising and curling from the hot pizzas, the melted mozzarella gently bubbling and glistening, tiny flickers in the purple bokeh lights in the background. The pizzas, boxes and toppings stay perfectly still and unchanged. No cuts, no new objects, no people, no hands, no text. Seamless, calm, appetizing.
```
