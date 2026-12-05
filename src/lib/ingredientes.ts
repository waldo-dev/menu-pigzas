import { site } from "@/config/site";

export function costoExtras(pizzas: readonly (readonly string[])[], incluidos: number, precio = site.precioIngredienteExtra) {
  const cantidad = pizzas.reduce((total, pizza) => total + Math.max(0, pizza.length - incluidos), 0);
  return {
    cantidad,
    costo: cantidad * (precio ?? 0),
    pendiente: cantidad > 0 && precio == null,
  };
}

export function resumenIngredientes(pizzas: readonly (readonly string[])[]) {
  return pizzas.map((ingredientes, i) => {
    const seleccion = ingredientes.length ? ingredientes.join(", ") : "Solo salsa y mozzarella";
    return pizzas.length > 1 ? `Pizza ${i + 1}: ${seleccion}` : seleccion;
  });
}
