# Revisión del proyecto — 3 de diciembre de 2026

## Cambios realizados

- Las tarjetas del catálogo y la ficha usan imágenes estáticas, sin videos en bucle.
- Se retiró del inicio la sección de desarmado al hacer scroll. Sus archivos se conservan.
- Las pizzas personalizables se arman dentro de la carta y las promociones, con una base y recortes de ingredientes de estilo fotográfico. Cada pizza de una promoción conserva su propia selección.
- El armado permite elegir todo el catálogo de ingredientes. Los primeros dos se incluyen por pizza y los extras se cobran si el precio está configurado. La selección se guarda por pizza y aparece en el carrito y el mensaje de WhatsApp. Se respeta la preferencia de movimiento reducido.
- Los recursos WebP están en `public/img/pizza-builder/`. Se generaron con ImageGen a partir de dos prompts, uno para una pizza de mozzarella y salsa vista desde arriba, y otro para una cuadrícula cenital de los doce ingredientes, ambos con fondo transparente.

## Prioridad antes de vender

1. **Confirmar precios y contenido.** `precioReferencial` existe en los datos pero no informa al comprador. Confirmar pizzas sueltas, acompañamientos, nombres y fotografías. No publicar precios supuestos como definitivos.
2. **Aplicar promociones automáticamente.** El 2x1 familiar permite elegir «Lunes a jueves» o «Fin de semana» como si fueran tamaños. Debe resolverse por fecha del local, reglas de vigencia y excepciones; el servidor debe validar el precio.
3. **Definir despacho.** Las comunas son una selección general; no hay zonas, tarifa por dirección ni pedido mínimo. El total actual puede dejar el despacho pendiente.
4. **Registrar pedidos.** Abrir WhatsApp no prueba que el usuario envió el mensaje ni que el local aceptó el pedido. Mantener ese canal como contacto, pero crear número y estado de pedido en el backend antes de afirmar recepción.
5. **Horarios del local.** `estadoLocal` usa la zona horaria del dispositivo. Debe calcular en `America/Santiago` y contemplar feriados, pausas y cierres excepcionales.
6. **Disponibilidad real.** Hoy es una propiedad estática del producto; faltan disponibilidad por ingrediente y bebida, bloqueo de productos y validación al confirmar.

## Mejoras del flujo de cliente

- Editar una pizza del carrito sin eliminarla y volver a empezar. Hoy los ingredientes se guardan como texto dentro de la nota; migrarlos a campos estructurados antes de incorporar edición, cocina o inventario.
- Separar comentario libre de ingredientes y acompañamientos. Definir si se permiten pizzas con menos de dos ingredientes como una regla explícita del negocio.
- Mostrar toda la composición de las promociones en el resumen. El carrito trunca las notas y puede ocultar diferencias entre pizzas.
- Elegir bebida y salsa desde opciones disponibles, en lugar de depender del comentario libre.
- Agregar información de alérgenos y restricciones confirmada por el local.
- Revisar el recorrido completo en móvil: búsqueda, categorías, promociones, teclado en modales, despacho/retiro y retorno desde WhatsApp. Las categorías usan semántica de pestañas sin navegación de flechas; conviene tratarlas como navegación por secciones.
- Validar y normalizar datos restaurados de localStorage (cantidades, notas, índices, forma del objeto), y ofrecer control sobre los datos personales guardados.
- Medir apertura de producto, inicio de armado, agregado al carrito y salida a WhatsApp; no contar esa salida como venta confirmada.

## Administrador separado, backend y base de datos

Separar tres aplicaciones o superficies con contratos claros:

| Parte | Responsabilidad |
| --- | --- |
| Tienda pública | Catálogo, armado, carrito y seguimiento del propio pedido |
| Administrador privado | Productos, ingredientes, fotos, precios, promociones, disponibilidad, horarios y operación de pedidos |
| Backend | Autenticación, permisos, cálculo de precios, validación, pedidos, pagos y persistencia |

El administrador puede vivir en otro proyecto y subdominio. Una URL distinta no es una barrera de seguridad: cada operación administrativa debe verificar sesión y permisos en el servidor. La tienda no debe recibir credenciales ni acceso directo a operaciones de administración.

Modelo relacional propuesto:

- `products`, `product_variants`, `categories`, `ingredients`, `product_ingredients`: catálogo, tamaños y composición.
- `promotions`, `promotion_rules`: vigencia, días, combinaciones y precios.
- `delivery_zones`, `business_hours`, `business_exceptions`: cobertura y operación.
- `orders`, `order_items`, `order_item_pizzas`, `order_item_ingredients`: pedido, cada pizza y sus ingredientes; almacenar copia de nombre y precio al comprar para conservar el historial.
- `order_status_events`: recibido, aceptado, en preparación, listo, despachado, entregado o cancelado, con fecha y responsable.
- `admin_users`, `roles`, `audit_events`: acceso y trazabilidad de cambios.
- `payments`, si se incorporan pagos: referencia del proveedor, monto y estado; confirmar mediante notificación autenticada del proveedor.

Contratos mínimos: consulta pública de catálogo y disponibilidad; cotización calculada en servidor; creación idempotente del pedido con validación de ingredientes, promociones y despacho; consulta de un pedido mediante identificador privado; operaciones administrativas autenticadas. El precio enviado por el navegador nunca es la fuente de verdad.

## Orden de implementación

1. Confirmar reglas y precios con el negocio y cerrar el flujo de armado y resumen.
2. Crear base de datos, migraciones y carga inicial desde los datos actuales, con copia de seguridad y restauración verificable.
3. Implementar cotización y registro de pedidos en backend; mantener WhatsApp como canal de coordinación.
4. Construir el administrador separado, empezando por disponibilidad, precios y bandeja de pedidos; roles de propietario y operación.
5. Incorporar despacho detallado, seguimiento y pagos según la operación real.

Este cambio no incorpora un backend, base de datos ni administrador. La separación anterior define el alcance de esa siguiente etapa sin simular funciones que todavía no existen.

## Validación de esta entrega

- `npm run build`: correcto, incluida la comprobación TypeScript.
- `npm run lint`: correcto.
- `git diff --check`: sin errores de espacios.
- Verificación visual automática incompleta: el reporte de la skill no consiguió recorrer 1440 ni 390 px y dejó sus comprobaciones como `not checked`. Se interrumpió el proceso tras varios minutos sin completar. No hay aprobación visual ni prueba de interacción de extremo a extremo; revisar en navegador antes de publicar.
- Se conservaron colores, tipografías y fotografías existentes. El alcance fue la interacción del catálogo, no un rediseño general. No se añadieron fotografías de terceros ni datos comerciales supuestos.
