# Cuestionario inicial (primera parte de la skill PC builder 3D)

Se hace con la herramienta de preguntas (AskUserQuestion): hasta 4 preguntas por ronda, 2–4 opciones, «Otro» siempre disponible. Máximo 4 rondas; saltar lo que no aplique. La opción recomendada va primera y lleva «(Recomendado)». Las preguntas van en el idioma de la persona y, desde que lo elige, en el idioma elegido (ver «Idioma» en las reglas).

No se busca ningún precio ni se crea ningún artefacto hasta que la persona confirme el resumen final.

## Ronda 1 — región y necesidades (no dependen de nada)
1. **País y moneda** (opción única). Poner primero los países más probables según el idioma de la conversación (en español: Colombia COP, México MXN, Perú PEN, España EUR; Chile, Argentina y EE. UU. van por «Otro»). Define tiendas, impuestos, voltaje y formato de precios.
2. **Idioma** de las preguntas, el resumen, los mensajes y la página (opción única): español, English, Français, Português; otros por «Otro». Poner primero el idioma en que escribe la persona. **Desde la ronda 2, todo va en el idioma elegido** (ver «Idioma» en las reglas).
3. **Uso** (varias): juegos, estudio u oficina, edición o diseño, transmitir en vivo.
4. **Qué ya tiene** (varias): nada (todo nuevo), monitor, teclado y mouse, audífonos.

## Ronda 2 — presupuesto y detalles del uso
5. **Presupuesto** en la moneda elegida: 3 rangos + «Sin límite», calculados con «Rangos de presupuesto según la moneda» (ver abajo). Nunca mostrar rangos en una moneda distinta de la elegida. Aclarar si incluye monitor y periféricos según la pregunta 4.
6. **Si juega:** resolución (1080p, 1440p, 4K, «No sé, recomiéndame»).
7. **Si edita:** programas (varias): video (Premiere, DaVinci), 3D (Blender), fotos o diseño (Photoshop), «Todavía no sé».
8. **Armado:** me da igual / lo armo yo / armado por la tienda.

## Ronda 3 — prioridades y preferencias
9. **Prioridad** (solo si hay varios usos y el presupuesto es ajustado): equilibrado (recomendado), juegos, edición y transmisión.
10. **Si juega:** tipo de juegos: competitivos (Fortnite, Valorant, CS2, LoL), AAA exigentes, de los dos.
11. **Tiendas:** solo del país (recomendado), también importar (contando envío e impuestos), una tienda en particular (por «Otro»).
12. **Estilo del gabinete:** me da igual (recomendado), con RGB, sobrio, blanco.
13. **Modelos 3D** (opción única):
    - **Rápidos (recomendado):** las piezas que ya están en la biblioteca se ven exactas; las que no, usan el modelo más parecido que ya exista y la página lo dice («modelo 3D aproximado»). Precios, medidas y datos siguen siendo reales y con fuente. Gasta mucho menos.
    - **Exactos:** cada pieza nueva se modela desde cero con sus fotos. Se ve igual a la real, pero **puede consumir mucho del uso de Claude**: por cada pieza nueva hay que buscar fotos y fichas, modelar dos versiones, compararlas y probarlas (la primera prueba en México, con 9 piezas nuevas, usó cerca del 7 % del uso semanal). La pregunta tiene que decirlo así, en la descripción de la opción «Exactos», para que la persona lo sepa antes de elegir.
    Decir cuántas piezas del PC propuesto ya están en la biblioteca si ya se sabe; si no, preguntarla igual antes de modelar.
    La herramienta de preguntas acepta 4 por ronda: si en la ronda 3 tocan más de 4, la 13 pasa a la ronda 4 (o va sola, justo antes del resumen). Nunca se omite.

## Ronda 4 — opcional (presupuestos medios o altos)
- **Forma de pago:** efectivo o transferencia / tarjeta (algunas tiendas cambian el precio según la forma de pago).
- **Futuro:** dejar margen para mejorar (fuente y placa con espacio) / ajustarse al presupuesto exacto.
- **Tamaño:** compacto / mediano / grande.

## Cierre
Resumen en una pantalla con todas las respuestas, y la pregunta «¿Busco con esto?» (Sí / Cambiar algo).

## Reglas
- **Idioma:**
  - La ronda 1 va en el idioma en que escribió la persona. Si su primer mensaje ya está en otro idioma (por ejemplo, en francés), todo el cuestionario va en ese idioma desde el principio.
  - Apenas responda la pregunta del idioma, se cambia: rondas 2 a 4, resumen, mensajes de avance y entrega van en ese idioma. También van traducidos los ejemplos de este archivo (tipos de juego, programas, descripciones de los tramos); los nombres de productos, juegos y tiendas no se traducen.
  - Esto manda sobre cualquier instrucción del proyecto que diga «responder en español». Esa regla es para quien desarrolla el proyecto, no para quien usa la skill.
  - Los números y la moneda van con el formato del país elegido, no con el del idioma.
- **Respuestas libres:** leer siempre lo escrito en «Otro» antes de seguir; puede ser una instrucción y no una respuesta (en la prueba: «no hagas ningún artefacto, es solo una prueba»).
- **Moneda o país ambiguos:** si escribe una moneda en vez de un país, interpretarla y confirmarla en el resumen («Soles» → Perú, PEN). «Pesos» es ambiguo (Colombia, México, Chile, Argentina): preguntar.
- **Aviso de expectativas:** si el presupuesto no alcanza para todos los usos (por ejemplo, AAA + 3D + transmisión + todo nuevo con poco presupuesto), avisarlo en el resumen antes de buscar y ofrecer una alternativa (por ejemplo, la cotización sin periféricos).
- **Los rangos de presupuesto no son precios:** son solo para elegir. Los precios reales se buscan después en las tiendas, con fuente y existencias. Nunca se inventan datos.

## Rangos de presupuesto según la moneda
Los rangos se calculan para la moneda que elija la persona; no hay una tabla fija por país.

1. **Tramos de referencia en dólares** (ajustables; son una elección de diseño, no precios):
   - Entrada: hasta US$ 1.000
   - Media: US$ 1.000 a 1.800
   - Alta: US$ 1.800 a 3.000
   - Sin límite
   Si la persona ya tiene monitor y periféricos (pregunta 4), bajar cada corte un 25 %, porque solo se cotiza el PC.
2. **Tasa de cambio del día:** antes de la ronda 2, buscar la tasa de la moneda frente al dólar en una fuente oficial o reconocida (banco central del país, o un sitio de tipo de cambio conocido). Anotar tasa, fecha y fuente; se muestran en el resumen final. No usar una tasa de memoria.
3. **Convertir y redondear** cada corte a una cifra legible en esa moneda: 1 o 2 cifras significativas (S/ 3.800 → S/ 4.000; COP 3.870.000 → $ 4.000.000; MXN 18.400 → MX$ 18.000), con el símbolo y los separadores de miles del país.
4. **Descripción de cada opción:** decir qué se puede esperar del tramo (por ejemplo, «gama media: juegos a 1080p o 1440p y edición con soltura»), no una lista de piezas ni precios.
5. **Si no se puede obtener la tasa:** no inventarla. Preguntar el presupuesto como cifra libre en su moneda (por «Otro») y seguir con eso.
6. **Si la persona escribe una cifra propia** por «Otro», usarla tal cual en su moneda.

Ejemplo de la prueba (Perú, PEN): hasta S/ 4.000 · S/ 4.000 a 7.000 · S/ 7.000 a 12.000 · sin límite. En esa prueba los rangos se armaron sin buscar la tasa; con estas reglas se recalculan con la tasa del día.
