"""
Genera docs/prompts-imagenes.md: prompts para crear las fotos del menú en Google Flow.
Uso: python scripts/prompts_imagenes.py
Todos los prompts comparten el mismo estilo (mesa, luz, ángulo) para que las fotos sean consistentes.
"""
import io
import os

STYLE_PIZZA = (
    "Photorealistic professional food photography for a pizzeria menu. {s} "
    "Artisan stone-baked pizza: thin hand-stretched crust with blistered, lightly charred edges, bubbling melted mozzarella and homemade tomato sauce, "
    "toppings evenly spread and clearly visible. Served in an open kraft cardboard pizza box lined with black-and-white checkered paper, "
    "on a dark rustic wooden table. Moody dark background with soft purple (#9506b8) bokeh light in the back, warm key light from the left, "
    "a little steam rising. 45-degree overhead angle, 50mm lens, shallow depth of field, sharp focus on the food, rich natural colors, appetizing, "
    "ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands."
)
STYLE_SIDE = (
    "Photorealistic professional food photography for a pizzeria menu. {s} "
    "Served on a dark rustic wooden table with a small piece of black-and-white checkered paper. Moody dark background with soft purple (#9506b8) "
    "bokeh light in the back, warm key light from the left. 45-degree angle, 50mm lens, shallow depth of field, sharp focus on the food, "
    "rich natural colors, appetizing, ultra detailed, 4:3 aspect ratio. No text, no logos, no brand names, no watermark, no people, no hands."
)
NEG = ("cartoon, illustration, 3D render, CGI, plastic look, oversaturated, text, letters, logo, watermark, brand label, "
       "deformed food, extra ingredients, pineapple, mushrooms, people, hands")

ING = {
    "pepperoni": "crispy cupped pepperoni slices",
    "pimenton": "diced green bell pepper",
    "jalapeno": "sliced green jalapeno rings",
    "choricillo": "thin slices of Chilean choricillo (small cured pork sausage)",
    "cebolla_caramel": "soft caramelized onions",
    "salame": "thin salami slices",
    "aceitunas": "sliced black olives",
    "jamon": "pieces of cooked ham",
    "tomate": "fresh tomato slices",
    "choclo": "sweet corn kernels",
    "jamon_vegano": "pieces of plant-based ham",
    "cebolla_morada": "thin red onion rings",
}


def pz(a, b):
    return f"{ING[a]} and {ING[b]}"


FAM = "One large family-size round pizza (about 38 cm)"
PER = "personal-size round pizza (about 22 cm)"
PERS = "personal-size round pizzas (about 22 cm each)"
CAN = "a cold generic red soda can with condensation and no label"
BOTTLE = "a 1.5 liter plastic soda bottle with a plain unbranded label"


def P(s):
    return STYLE_PIZZA.format(s=s)


def S(s):
    return STYLE_SIDE.format(s=s)


ITEMS = [
    ("Portada", [
        ("hero", "Portada del sitio (hero)", P(f"Hero shot: {FAM.lower()} topped with {pz('pepperoni', 'pimenton')}, one slice slightly pulled out with a long cheese pull.")),
    ]),
    ("Promos", [
        ("2x1-familiar", "2x1 Familiar", P(f"Two large family-size round pizzas side by side, each in its own open box: one with {pz('pepperoni', 'pimenton')}, the other with {pz('jamon', 'choclo')}.")),
        ("3x2-familiar", "3x2 Familiar", P(f"Three large family-size round pizzas in open boxes arranged in a fan: one with {pz('pepperoni', 'jalapeno')}, one with {pz('choricillo', 'cebolla_caramel')}, one with {pz('salame', 'aceitunas')}.")),
        ("2x1-personal", "2x1 Personal", P(f"Two {PERS} side by side: one with {pz('pepperoni', 'pimenton')}, one with {pz('jamon', 'tomate')}.")),
        ("personal-elige-opcion", "Personal + acompañamiento", P(f"One {PER} with {pz('pepperoni', 'aceitunas')}, next to 4 golden chicken nuggets and 4 crispy onion rings on checkered paper.")),
        ("promo-fin-de-semana", "Promo Fin de Semana", P(f"Two {PERS} in open boxes, next to five golden fried Chilean cheese empanadas (small half-moon pastries) and {CAN}.")),
        ("promo-personal-aros", "La Promo Personal · Aros", P(f"Two {PERS} in open boxes, a red paper tray of golden french fries, ten crispy breaded onion rings and {CAN}.")),
        ("promo-personal-nuggets", "La Promo Personal · Nuggets", P(f"Two {PERS} in open boxes, a red paper tray of golden french fries, ten golden chicken nuggets and {CAN}.")),
        ("momentos-unicos", "Momentos Únicos", P(f"{FAM} with {pz('choricillo', 'cebolla_caramel')}, next to twelve golden chicken nuggets and {BOTTLE}.")),
        ("me-comi-una-salchipapa", "Me comí una Salchipapa", P(f"{FAM} with {pz('salame', 'aceitunas')}, next to a large kraft paper tray of salchipapas (french fries topped with sliced grilled sausages, ketchup, mustard and mayonnaise) and {BOTTLE}.")),
    ]),
    ("Pizzas", [
        ("arma-tu-pigza", "Arma tu Pigza", P(f"{FAM} with only tomato sauce and mozzarella, surrounded by small bowls of raw ingredients: sweet corn, sliced black olives, diced green bell pepper, pepperoni, ham and red onion.")),
        ("pepperoni-pimenton", "Pepperoni Pimentón", P(f"{FAM} topped with {pz('pepperoni', 'pimenton')}.")),
        ("pepperoni-jalapeno", "Pepperoni Picante", P(f"{FAM} topped with {pz('pepperoni', 'jalapeno')} and a few chili flakes.")),
        ("choricillo-cebolla", "Choricillo Caramel", P(f"{FAM} topped with {pz('choricillo', 'cebolla_caramel')}.")),
        ("salame-aceituna", "Salame Aceituna", P(f"{FAM} topped with {pz('salame', 'aceitunas')}.")),
        ("jamon-tomate", "Jamón Tomate", P(f"{FAM} topped with {pz('jamon', 'tomate')} and a sprinkle of oregano.")),
        ("choclo-tomate", "Choclo Tomate (veggie)", P(f"{FAM} topped with {pz('choclo', 'tomate')}, vegetarian.")),
        ("jamon-vegano-cebolla", "Jamón Vegano", P(f"{FAM} topped with {pz('jamon_vegano', 'cebolla_morada')}.")),
    ]),
    ("Acompañamientos y bebidas", [
        ("papitas-fritas", "Papitas fritas caseras", S("A red paper tray of thick-cut homemade golden french fries with a little salt.")),
        ("salchipapas", "Salchipapas", S("A kraft paper tray of salchipapas: french fries topped with sliced grilled sausages, drizzled with ketchup, mustard and mayonnaise, chopped green onion.")),
        ("empanadas-queso", "Empanadas de queso", S("Five small golden fried Chilean cheese empanadas (half-moon pastries with blistered dough), one cut open showing melted cheese.")),
        ("nuggets", "Nuggets de pollo", S("A pile of golden crispy chicken nuggets, one broken in half showing white chicken meat, a small bowl of ketchup.")),
        ("alitas-bbq", "Alitas BBQ", S("Glossy sticky BBQ chicken wings on a dark plate, lightly charred, sesame seeds, a small bowl of BBQ sauce.")),
        ("tutitos-krispi", "Tutitos krispi", S("Three crispy golden fried breaded chicken drumsticks with a crunchy coating.")),
        ("aritos-cebolla", "Aritos de cebolla", S("A stack of crispy golden breaded onion rings.")),
        ("salsas", "Salsas", S("Three small white ramekins with ketchup, mayonnaise and BBQ sauce.")),
        ("bebida-lata", "Bebida lata", S("Three cold generic soda cans (red, green and orange) with condensation droplets and no labels or logos.")),
        ("bebida-15", "Bebida 1.5 L", S("Two cold 1.5 liter plastic soda bottles (one dark cola, one yellow) with condensation and plain unbranded labels.")),
    ]),
]

out = [
    "# Prompts para generar las imágenes en Google Flow", "",
    "Guía para crear las fotos del menú de Pigzas con **Google Flow** (o Gemini). Claude no genera fotografías realistas;",
    "estos prompts comparten el mismo estilo para que **todas las fotos salgan con la misma mesa, luz y ángulo**, como una sesión de fotos.",
    "", "> Generado por `python scripts/prompts_imagenes.py`. Para cambiar el estilo de todas, edita `STYLE_PIZZA` / `STYLE_SIDE` ahí.", "",
    "## Cómo usarlos", "",
    "1. En Flow, crea una **imagen** (no video) con formato **4:3**.",
    "2. Copia el prompt completo del producto (en inglés: el modelo responde mejor).",
    "3. Si hay campo de *negative prompt*, pega el de abajo.",
    "4. Genera varias variantes y elige la más apetitosa. Revisa que **no haya letras, logos ni ingredientes que no van** (piña, champiñón, etc.).",
    "5. Cuando tengas la primera que te guste (ideal: `hero`), úsala como **imagen de referencia** en las siguientes para mantener el mismo estilo.",
    "6. Descarga en JPG o WebP (mínimo 1600 px de ancho) y guárdala en `public/img/productos/` con **el nombre exacto** indicado.",
    "7. `npm run dev` / `npm run build` la detectan solas (o `npm run fotos`). En la web se marca como *Imagen referencial*.", "",
    "**Negative prompt (para todas):**", "", "```", NEG, "```", "",
    "> Las fotos reales de Pigzas (`public/img/instagram/`) sirven para comparar cómo se ven sus pizzas y cajas.",
    "> Los afiches originales están en `docs/referencias/afiches/`.", "",
]
n = 0
for sec, lst in ITEMS:
    out += [f"## {sec}", ""]
    for fid, name, prompt in lst:
        n += 1
        out += [f"### {n}. {name}", "", f"Archivo: `public/img/productos/{fid}.jpg` · Formato: **4:3**", "", "```", prompt, "```", ""]

root = os.path.join(os.path.dirname(__file__), "..")
with io.open(os.path.join(root, "docs", "prompts-imagenes.md"), "w", encoding="utf-8") as f:
    f.write("\n".join(out))
print(n, "prompts en docs/prompts-imagenes.md")
