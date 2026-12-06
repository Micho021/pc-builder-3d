# Buscar tiendas (cualquier país)

Se usa en el paso 2 cuando el país no tiene tiendas en [tiendas.md](tiendas.md), cuando su lista tiene más de un mes, o cuando la persona pide «buscar en todas». Aunque el país ya tenga tiendas guardadas, en cada búsqueda (también de una sola pieza) se revisan al menos los marketplaces y una búsqueda web por el modelo: las guardadas son el punto de partida, no el límite. La meta es **no quedarse con las 3 tiendas conocidas**: el mismo modelo puede costar cientos de dólares menos en una tienda pequeña, y una pieza agotada en una tienda puede estar en otra.

## 1. Descubrir tiendas (varias búsquedas, no una)
Hacer las búsquedas en el idioma del país y anotar cada tienda que aparezca, sin filtrar todavía:
- Por pieza concreta: «<modelo exacto> precio <país>», «comprar <modelo> <ciudad>» (con 2 o 3 piezas de la build: gráfica, procesador, board). Las tiendas que tienen esas piezas son las que sirven.
- Por categoría: «tienda de computadores gamer <país>», «tienda de componentes PC <ciudad principal>» (repetir con 2 o 3 ciudades grandes), «armar PC <país>».
- Comparadores de precios del país (en Colombia no se encontró uno confiable; en otros países suele haber: buscar «comparador precios componentes PC <país>»). Un comparador da en una sola página las tiendas que venden cada modelo.
- Marketplaces: Mercado Libre, Amazon del país, Newegg, Falabella, Liverpool, etc. Muchas veces tienen el precio más bajo y sirven para ver qué tiendas venden como vendedor oficial. Sus páginas suelen bloquear la lectura automática: leerlas con Claude in Chrome si está conectado. Revisar la reputación del vendedor, no solo la del marketplace.
- Cadenas de tecnología: si un grupo tiene una tienda de hogar y otra de tecnología, buscar en la de tecnología (en Colombia, Ktronix y no Alkosto).
- Comunidades: foros y grupos de armado de PC del país (Reddit «r/<país>», foros locales). Preguntar ahí no; leer qué tiendas recomiendan o de cuáles se quejan.
- Fabricantes: la sección «dónde comprar» de MSI, ASUS, Gigabyte, Corsair, etc., para el país (lista de distribuidores autorizados).

## 2. Probar si se puede leer
Para cada tienda, probar en este orden y anotar el resultado:
1. **WooCommerce:** `https://<sitio>/wp-json/wc/store/v1/products?per_page=1` responde JSON → se puede importar todo con `node herramientas/catalogo-importar.mjs --tienda "Nombre" https://<sitio>`.
2. **Shopify:** `https://<sitio>/products.json?limit=1` responde JSON → igual, se importa.
3. **VTEX** (grandes cadenas): `/api/catalog_system/pub/products/search` suele estar detrás de Cloudflare y bloquearse. No insistir.
4. **Si ninguna tienda grande se deja leer** (pasó en México): no rendirse ni inventar. Leer producto por producto en las que abran; para las bloqueadas, usar el navegador de la persona si está conectado (Claude in Chrome) o pedirle capturas de las 2 o 3 piezas más caras. Decirle desde el principio que en su país la búsqueda será más lenta.
5. Si no: leer la página de producto (schema.org `offers.price` y existencias). Si también se bloquea, la tienda queda como «no se lee»: pedirle a la persona una captura solo si esa tienda es importante.

Después de importar las que se leen, correr `node herramientas/comparar-tiendas.mjs` (mismo modelo más barato con existencias, por encargo y variantes). Revisar el nombre exacto de cada coincidencia antes de proponer un cambio. Solo compara tiendas de la misma moneda que la opción (desde el 6/12/2026): un «ahorro» entre países o monedas distintas no es real y nunca se propone.

## 3. ¿Es confiable? (señales que se pueden comprobar)
Las reseñas automáticas casi nunca están: Trustpilot, Google Maps y los perfiles de vendedor de los marketplaces suelen bloquear la lectura, y la búsqueda de reseñas devuelve otras empresas con nombres parecidos. Por eso se miran señales que sí se pueden leer en la propia página, y se dice qué se encontró:
- **Dirección física y razón social** (pie de página, «contáctanos», schema.org `Organization`/`LocalBusiness`). Una tienda sin dirección ni razón social es una alerta.
- **Políticas publicadas:** garantía, devoluciones y envíos (que existan y digan plazos).
- **Medios de pago:** pasarela conocida o contra entrega dan más tranquilidad que «solo transferencia a una cuenta personal».
- **Antigüedad:** año del aviso legal o de las primeras publicaciones; antigüedad del dominio si se puede ver.
- **Quejas:** buscar «<tienda> estafa», «<tienda> garantía», «<tienda> opiniones» y leer los resultados que sí sean de esa tienda (comprobar el dominio). Contar cuántas quejas y de qué tipo, sin exagerar.
- **Distribuidor autorizado:** si aparece en la lista «dónde comprar» de un fabricante.
- **Reseñas reales** solo si se pudieron leer (con enlace y fecha). Si no se pudieron leer, se dice.

Con eso, cada tienda queda en una de tres marcas, que se muestran junto a la pieza:
- **comprobada:** dirección, políticas y sin quejas graves encontradas (o reseñas leídas buenas);
- **reputación no verificada:** no se encontró lo suficiente (no es lo mismo que mala; se dice qué faltó);
- **con alertas:** quejas de estafa o de garantía no cumplida, o faltan dirección y políticas. Se evita; si es muchísimo más barata, se muestra con la alerta y la fuente.

Nunca se inventa una calificación ni se resume como «buena tienda» sin decir de dónde sale.

## 4. Guardar lo aprendido
Agregar el país (o las tiendas nuevas) a [tiendas.md](tiendas.md) con: sitio, si se lee y cómo, ciudad, marca de confianza con lo que se comprobó, y notas (dos precios, «solo en ensamble», preventa, variantes que confunden). La fecha va en el título del país. A más de un mes, repetir los pasos 1 y 2 antes de confiar en la lista.

## Al hablar con la persona
- Los precios que salen en los resultados del buscador (resúmenes, comparadores) **no sirven como precio**: suelen ser de otra fecha. Siempre se abre la página del producto.
- Decir cuántas tiendas se revisaron y cuántas se pudieron leer completas («revisé 15 tiendas; 10 dejan leer todo su catálogo»).
- Si la pieza más barata está en una tienda con reputación no verificada, decirlo y mostrar también la siguiente opción en una tienda comprobada.
- Por encargo, preventa, «disponible para reserva» o «solo en ensamble» no es «con existencias»: se dice tal cual.
