# Prompts para generar las imágenes en Google Flow

Guía para crear las fotos del menú de Pigzas con **Google Flow** (o Gemini). Claude no genera fotografías realistas;
estos prompts comparten el mismo estilo para que **todas las fotos salgan con la misma mesa, luz y ángulo**, como una sesión de fotos.

> Generado por `python scripts/prompts_imagenes.py`. Para cambiar el estilo de todas, edita `STYLE_PIZZA` / `STYLE_SIDE` ahí.

## Cómo usarlos

1. En Flow, crea una **imagen** (no video) con formato **4:3**.
2. Copia el prompt completo del producto (en inglés: el modelo responde mejor).
3. Si hay campo de *negative prompt*, pega el de abajo.
4. Genera varias variantes y elige la más apetitosa. Revisa que **no haya letras, logos ni ingredientes que no van** (piña, champiñón, etc.).
5. Cuando tengas la primera que te guste (ideal: `hero`), úsala como **imagen de referencia** en las siguientes para mantener el mismo estilo.
6. Descarga en JPG o WebP (mínimo 1600 px de ancho) y guárdala en `public/img/productos/` con **el nombre exacto** indicado.
7. `npm run dev` / `npm run build` la detectan solas (o `npm run fotos`). En la web se marca como *Imagen referencial*.

**Negative prompt (para todas):**

```
cartoon, illustration, 3D render, CGI, plastic look, oversaturated, text, letters, logo, watermark, brand label, deformed food, extra ingredients, pineapple, mushrooms, people, hands
```

> Las fotos reales de Pigzas (`public/img/instagram/`) sirven para comparar cómo se ven sus pizzas y cajas.
> Los afiches originales están en `docs/referencias/afiches/`.

## Portada

### 1. Portada del sitio (hero)

Archivo: `public/img/productos/hero.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Hero shot: one large family-size round pizza (about 38 cm) topped with crispy cupped pepperoni slices and diced green bell pepper, one slice slightly pulled out with a long cheese pull. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

## Promos

### 2. 2x1 Familiar

Archivo: `public/img/productos/2x1-familiar.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Two large family-size round pizzas side by side, each in its own open box: one with crispy cupped pepperoni slices and diced green bell pepper, the other with pieces of cooked ham and sweet corn kernels. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 3. 3x2 Familiar

Archivo: `public/img/productos/3x2-familiar.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Three large family-size round pizzas in open boxes arranged in a fan: one with crispy cupped pepperoni slices and sliced green jalapeno rings, one with thin slices of Chilean choricillo (small cured pork sausage) and soft caramelized onions, one with thin salami slices and sliced black olives. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 4. 2x1 Personal

Archivo: `public/img/productos/2x1-personal.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Two personal-size round pizzas (about 22 cm each) side by side: one with crispy cupped pepperoni slices and diced green bell pepper, one with pieces of cooked ham and fresh tomato slices. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 5. Personal + acompañamiento

Archivo: `public/img/productos/personal-elige-opcion.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One personal-size round pizza (about 22 cm) with crispy cupped pepperoni slices and sliced black olives, next to 4 golden chicken nuggets and 4 crispy onion rings on checkered paper. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 6. Promo Fin de Semana

Archivo: `public/img/productos/promo-fin-de-semana.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Two personal-size round pizzas (about 22 cm each) in open boxes, next to five golden fried Chilean cheese empanadas (small half-moon pastries) and a cold generic red soda can with condensation and no label. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 7. La Promo Personal · Aros

Archivo: `public/img/productos/promo-personal-aros.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Two personal-size round pizzas (about 22 cm each) in open boxes, a red paper tray of golden french fries, ten crispy breaded onion rings and a cold generic red soda can with condensation and no label. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 8. La Promo Personal · Nuggets

Archivo: `public/img/productos/promo-personal-nuggets.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Two personal-size round pizzas (about 22 cm each) in open boxes, a red paper tray of golden french fries, ten golden chicken nuggets and a cold generic red soda can with condensation and no label. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 9. Momentos Únicos

Archivo: `public/img/productos/momentos-unicos.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) with thin slices of Chilean choricillo (small cured pork sausage) and soft caramelized onions, next to twelve golden chicken nuggets and a 1.5 liter plastic soda bottle with a plain unbranded label. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 10. Me comí una Salchipapa

Archivo: `public/img/productos/me-comi-una-salchipapa.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) with thin salami slices and sliced black olives, next to a large kraft paper tray of salchipapas (french fries topped with sliced grilled sausages, ketchup, mustard and mayonnaise) and a 1.5 liter plastic soda bottle with a plain unbranded label. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

## Pizzas

### 11. Arma tu Pigza

Archivo: `public/img/productos/arma-tu-pigza.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) with only tomato sauce and mozzarella, surrounded by small bowls of raw ingredients: sweet corn, sliced black olives, diced green bell pepper, pepperoni, ham and red onion. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 12. Pepperoni Pimentón

Archivo: `public/img/productos/pepperoni-pimenton.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) topped with crispy cupped pepperoni slices and diced green bell pepper. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 13. Pepperoni Picante

Archivo: `public/img/productos/pepperoni-jalapeno.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) topped with crispy cupped pepperoni slices and sliced green jalapeno rings and a few chili flakes. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 14. Choricillo Caramel

Archivo: `public/img/productos/choricillo-cebolla.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) topped with thin slices of Chilean choricillo (small cured pork sausage) and soft caramelized onions. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 15. Salame Aceituna

Archivo: `public/img/productos/salame-aceituna.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) topped with thin salami slices and sliced black olives. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 16. Jamón Tomate

Archivo: `public/img/productos/jamon-tomate.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) topped with pieces of cooked ham and fresh tomato slices and a sprinkle of oregano. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 17. Choclo Tomate (veggie)

Archivo: `public/img/productos/choclo-tomate.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) topped with sweet corn kernels and fresh tomato slices, vegetarian. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 18. Jamón Vegano

Archivo: `public/img/productos/jamon-vegano-cebolla.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. One large family-size round pizza (about 38 cm) topped with pieces of plant-based ham and thin red onion rings. Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

## Acompañamientos y bebidas

### 19. Papitas fritas caseras

Archivo: `public/img/productos/papitas-fritas.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. A red paper tray of thick-cut homemade golden french fries with a little salt. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 20. Salchipapas

Archivo: `public/img/productos/salchipapas.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. A kraft paper tray of salchipapas: french fries topped with sliced grilled sausages, drizzled with ketchup, mustard and mayonnaise, chopped green onion. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 21. Empanadas de queso

Archivo: `public/img/productos/empanadas-queso.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Five small golden fried Chilean cheese empanadas (half-moon pastries with blistered dough), one cut open showing melted cheese. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 22. Nuggets de pollo

Archivo: `public/img/productos/nuggets.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. A pile of golden crispy chicken nuggets, one broken in half showing white chicken meat, a small bowl of ketchup. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 23. Alitas BBQ

Archivo: `public/img/productos/alitas-bbq.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Glossy sticky BBQ chicken wings on a dark plate, lightly charred, sesame seeds, a small bowl of BBQ sauce. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 24. Tutitos krispi

Archivo: `public/img/productos/tutitos-krispi.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Three crispy golden fried breaded chicken drumsticks with a crunchy coating. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 25. Aritos de cebolla

Archivo: `public/img/productos/aritos-cebolla.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. A stack of crispy golden breaded onion rings. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 26. Salsas

Archivo: `public/img/productos/salsas.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Three small white ramekins with ketchup, mayonnaise and BBQ sauce. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 27. Bebida lata

Archivo: `public/img/productos/bebida-lata.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Three cold generic soda cans (red, green and orange) with condensation droplets and no labels or logos. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```

### 28. Bebida 1.5 L

Archivo: `public/img/productos/bebida-15.jpg` · Formato: **4:3**

```
Photorealistic professional food photography for a pizzeria menu. Two cold 1.5 liter plastic soda bottles (one dark cola, one yellow) with condensation and plain unbranded labels. Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands.
```
