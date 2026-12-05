# Reglas de datos

## Cada dato con fuente
- **Precio:** el de la página del producto en la tienda (schema.org `offers.price` o el precio visible), en la moneda del país, con la fecha de consulta («consultado el 27 nov 2026»). Si la tienda tiene dos precios (efectivo/transferencia y tarjeta), se guardan los dos y se dice cuál se usa en el total.
- **Precio principal = el que la tienda cobra con cualquier medio de pago.** Un descuento solo por transferencia va como nota, no en el total. Un descuento muy grande solo por transferencia (ej.: ~31 %) es una señal de alerta: pagar así no tiene reclamo.
- **Mercado Libre:** descartar las publicaciones «Internacional» (importadas, con garantía solo del vendedor) y mirar la reputación del vendedor.
- **Existencias:** lo que diga la página («7 disponibles», «agotado», «solo para reserva»). Si no lo dice: «la página no muestra existencias».
- **Medidas:** de la ficha de la tienda o del fabricante, con su fuente. Si solo se pueden estimar de una foto: «aproximado».
- **Consumo:** de la ficha (TDP del procesador, consumo de la gráfica, fuente recomendada). El total es una suma de piezas con fuente.
- **Rendimiento:** solo PassMark (CPU Mark, Single Thread, G3D Mark), de la página de PassMark de cada pieza. Geekbench bloquea la lectura automática. No se usan fps de juegos.
- **Tasa de cambio:** banco central del país u otra fuente reconocida, con fecha.

## Cuando algo no cuadra
- Si dos fuentes se contradicen, se muestran las dos. Ejemplo real: el combo Genius C126, que TigerTech anuncia inalámbrico pero su foto lo muestra con cable.
- Una tienda puede equivocarse en la ficha: la ASRock **H610M-HDV** (sin «/M.2») no tiene ranura M.2 según ASRock aunque una tienda diga que sí. Ante la duda, manda la página del fabricante.
- Si la tienda dice una cosa y sus fotos muestran otra (ej.: «vidrio» y las fotos muestran malla; fotos de otra versión del producto), se dice en la página y se modela lo que muestran las fotos del producto correcto.
- Si un dato no se encontró, se escribe «no encontrado» o «no verificado». Nunca se rellena con un valor «típico».
- Si una tienda bloquea la lectura automática, se le piden capturas a la persona. Con capturas, la fuente es «captura de la página de <tienda>, <fecha>».

## Modelos 3D
- Antes de modelar una pieza se miran sus fotos reales: galería de la tienda, fotos del fabricante o reseñas con fotos.
- La versión simple (escena) y la detallada (visor y ensamblado) deben coincidir entre sí y con las fotos: colores, franjas, logos, ventiladores y conectores.
- En el código se anota de dónde salen la forma y cada medida, y qué es aproximado.

## Revisar precios después
En el proyecto, `node herramientas/precios-revisar.mjs` vuelve a leer la página de cada producto y deja un informe sin tocar datos. `node herramientas/precios-aplicar.mjs <informe>` aplica solo lo que se pudo leer.
