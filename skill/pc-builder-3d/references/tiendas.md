# Tiendas

Las tiendas que ya se revisaron y lo que se sabe de cada una. **Para otro país, o si la lista del país tiene más de un mes, seguir [buscar-tiendas.md](buscar-tiendas.md)** (descubrir todas las posibles, probar si se leen, revisar su confianza) y agregar aquí lo aprendido.

Confianza: «sin revisar» quiere decir que todavía no se aplicaron las señales de [buscar-tiendas.md](buscar-tiendas.md); no es una mala nota.

## Colombia (COP) — revisada el 30/11/2026
| Tienda | Sitio | Lectura automática | Notas |
|---|---|---|---|
| Speed Logic | speedlogic.com.co | sí (WooCommerce) | catálogo amplio; galería con atributo `data-large_image` |
| TigerTech | tigercomputadores.com | sí | precio con tarjeta más alto que por transferencia o efectivo: guardar los dos |
| PC Masters Bogotá | pcmastersbogota.com.co | sí | algunas piezas solo se venden con equipos armados o «para reserva» |
| MIPS Colombia | mipscolombia.com.co | sí | |
| Mundo Tech Colombia | mundotechcolombia.com | sí | |
| Enjoy Videogames | enjoyvideogames.com.co | sí | |
| Cometware | cometware.com | sí (WooCommerce, unas 323 referencias) | Bogotá (Cra. 15 # 77-75, según su página). En la comparación del 30/11/2026 no salió más barata en modelos idénticos, pero tenía la board X870E más económica. Confianza: comprobada por el dueño del proyecto (30/11/2026, por conocerla él; no por las señales de buscar-tiendas.md) |
| PCWARE | pcware.com.co | sí (WooCommerce, unas 1244 referencias) | mucho «disponible para reserva»: no es «con existencias». Algunas direcciones de producto tienen un nombre viejo (de otro producto): revisar el título. Confianza: comprobada por el dueño del proyecto (30/11/2026, por conocerla él; no por las señales de buscar-tiendas.md). Ojo: el dueño del proyecto vio un reporte de un cliente que no recibió su pedido (30/11/2026, enlace no guardado); igual la considera confiable. Con productos «para reserva», confirmar la fecha de entrega antes de pagar |
| Clones y Periféricos | clonesyperifericos.com | sí (WooCommerce, unas 502 referencias) | Bogotá, Medellín y Barranquilla. Confianza: comprobada por el dueño del proyecto (30/11/2026, por conocerla él; no por las señales de buscar-tiendas.md) |
| Computadores EPC | tienda.computadoresepc.com | sí (WooCommerce, unas 452 referencias) | sus categorías mezclan equipos armados y piezas: el tipo de pieza a veces se adivina mal. Confianza sin revisar |
| GTech Systems | gtech.systems | sí (WooCommerce, unas 149 referencias) | catálogo chico, sobre todo gabinetes y algunas gráficas. Confianza: reseñas mixtas (30/11/2026): tiene términos, portal de garantías y teléfono, pero no publica dirección ni NIT. En Reddit (r/Colombia, hilo «Gtech systems es confiable para comprar una pc?», de hace un año; Reddit no se deja leer automáticamente, se leyó en capturas) 3 compradores cuentan entregas completas en unos 5 días hábiles y 1 cuenta demora y falta de respuesta; varios dicen que la atención por WhatsApp es lenta. Sin señales de estafa |
| Compufy | compufy.co | **no** (catálogo cerrado) | revisar producto por producto |
| Stackpc | stackpc.com.co | **no** (catálogo cerrado) | revisar producto por producto |
| Gamers Colombia | gamerscolombia.com | **no** (catálogo cerrado) | Medellín; revisar producto por producto |
| Impulso Gamer | impulsogamer.com | sí (WooCommerce, catálogo público) | Medellín, envíos a toda Colombia; catálogo chico (unas 176 referencias al 30/11/2026). Varias gráficas dicen «SOLO EN ENSAMBLE»: solo se venden comprando el PC armado ahí. Avisarlo si se cotiza una suelta |
| Homecenter | homecenter.com.co | **no** | pedir capturas (muebles, sillas, soportes) |
| Ktronix | ktronix.com | resultados de búsqueda cargados con JavaScript: leer con Claude in Chrome | **la tienda de tecnología del grupo Alkosto: computadores, piezas y periféricos se buscan aquí, no en Alkosto** (lo aclaró el dueño del proyecto el 3/12/2026) |
| Alkosto | alkosto.com | **no** automática; **sí con Claude in Chrome** (probado el 30/11/2026: búsqueda y precios se leen con el texto de la página) | si no hay navegador conectado, pedir capturas (consolas, televisores). Ojo: un producto retirado no da error, redirige a la categoría: comprobar que la página abierta sea la del producto |
| Amazon | amazon.com | **no** | pedir capturas; contar envío e impuestos si se importa |

**Comparar en todas las tiendas a la vez** (30/11/2026): importar el catálogo de cada tienda que se pueda leer y correr `node herramientas/comparar-tiendas.mjs`, que deja `refs/comparacion-tiendas-AAAA-MM-DD.md` con, por cada pieza, el mismo modelo más barato con existencias, lo que está por encargo y las variantes. Solo compara con tiendas de la misma moneda que la opción (6/12/2026: PCMIG, de México y en pesos mexicanos, salía como «ahorro» frente a precios en COP).
- Se leen solas: Speed Logic, PC Masters, Mundo Tech, Enjoy Videogames, Impulso Gamer, Cometware, PCWARE, Clones y Periféricos, Computadores EPC y GTech Systems. **TigerTech y MIPS no publican su catálogo**: para ellas, revisar las páginas de producto una por una.
- **Enjoy Videogames:** muchos productos dicen «21 días»: son por encargo (preventa con anticipo), no entrega inmediata. No presentarlos como «con existencias».
- La comparación exige todas las palabras del modelo y la capacidad exacta, y descarta portátiles. Igual, **revisar el nombre exacto** de cada coincidencia antes de proponer un cambio: en la primera prueba, sin esas reglas, cruzó RAM de portátil y discos de otra capacidad.

Para comparar una tienda nueva con piezas ya elegidas: `node herramientas/catalogo-importar.mjs --tienda "Nombre" https://…` (lee su catálogo si es WooCommerce o Shopify) y después `node herramientas/comparar-tienda.mjs <carpeta>`, que muestra el mismo producto con su precio y existencias en las dos tiendas. Ojo con las variantes: «B550M DS3H AC» no es la misma board que «B550M DS3H» (trae WiFi).

Lo que se aprendió en el proyecto: comprobar siempre las existencias, porque una opción entera quedó inservible por piezas agotadas. También conviene revisar las reseñas de muebles y sillas: se cambió una silla de 1,5 estrellas.
- En la revisión del 30/11/2026 las tiendas pequeñas bajaron la opción más cara en $1.488.000 con el mismo nivel de piezas (board en Cometware, RAM en PCWARE, gráfica en Clones y Periféricos): vale la pena revisarlas todas.
- Reseñas: Trustpilot, el perfil de vendedor de Mercado Libre y las páginas de los fabricantes bloquearon la lectura automática, y la búsqueda de reseñas devolvió empresas con nombres parecidos. Por eso la confianza se revisa con las señales de [buscar-tiendas.md](buscar-tiendas.md).

## México (MXN) — prueba del método, 30/11/2026 (solo tiendas; no se armó ningún PC)
Lección principal: **en México casi ninguna tienda grande deja leer su catálogo completo** (a diferencia de Colombia). Muchas bloquean incluso la página de inicio (403 o «Just a moment…» de Cloudflare). Hay que leer producto por producto donde se pueda, y para las bloqueadas pedir capturas o usar el navegador de la persona.
| Tienda | Sitio | Lectura automática | Notas |
|---|---|---|---|
| Cyberpuerta | cyberpuerta.mx | catálogo no; **página de producto sí** (schema.org con precio y existencias, a veces en texto: «Discontinued», «InStock») | grande y conocida. Publica garantías y devoluciones (30 días para reportar, 45 min para cancelar); en Promodescuentos hay quejas de garantía y cancelaciones. Confianza: comprobada, con quejas en foros |
| PCMIG | pcmig.com.mx | **sí (WooCommerce, unas 1130 referencias)** | no se encontraron reseñas ni dirección en la página de inicio (tiene aviso de privacidad). Confianza: reputación no verificada |
| Zegucom, Abasteo, MiPC | zegucom.com.mx, abasteo.mx, mipc.com.mx | catálogo no; la página de inicio sí abre (falta probar productos) | sin revisar |
| PCEL, Intercompras, DD Tech, Digitalife | pcel.com, intercompras.com, ddtech.mx, digitalife.com.mx | **no** (403) | pedir capturas o usar el navegador |
| Walmart, Newegg México, NVIDIA Marketplace, Amazon México, Mercado Libre | | **no** (verificación de identidad o 403) | pedir capturas |
| Lowpi (comparador de precios) | lowpi.com | **no** (403) | sirve para descubrir qué tiendas venden un modelo, abriéndolo la persona; sus precios en los resultados de búsqueda pueden ser viejos |
Comunidad útil para quejas: Promodescuentos (promodescuentos.com, foro «discusiones»).

**Actualización 30/11/2026 (primer PC armado para México):**
- **Cyberpuerta con Claude in Chrome:** las listas de categoría ordenan por precio con `?listorderby=oxvarminprice&listorder=asc` y se pueden leer con `fetch` + DOMParser desde la propia página (los precios están en el HTML, aunque `get_page_text` no los muestra; las existencias solo salen en la página ya cargada). La búsqueda (`index.php?cl=search&searchparam=…`) solo funciona navegando, no con fetch. Muchas búsquedas seguidas muestran «Un momento…» (Cloudflare): esperar unos segundos, se resuelve solo. Las páginas de producto se leen sin navegador (schema.org: precio y `InStock`/`OutOfStock`). El envío se cobra **por pedido** (proporcional al paquete; cada producto muestra un «costo de envío» de referencia; el total exacto solo en el carrito). Hay productos marcados «Importado».
- **PCMIG:** dirección física en el Centro de la CDMX (República del Salvador 12 y República de Uruguay 9), dice tener más de 18 años, envía por FedEx (2 a 5 días hábiles, recomienda seguro), pago en 24 h. **Sus precios valen solo en efectivo, depósito o transferencia**; con tarjeta cobra comisión. Costo de envío no publicado. **Varias páginas de producto dan «error crítico» de WordPress (HTTP 500)** aunque la API diga «en existencia» (ej.: ASUS Dual RTX 3060 12GB a $5,590): no usar esas piezas sin ver la página. No se encontraron opiniones. Confianza: reputación no verificada.
- **DD Tech** (ddtech.mx, Guadalajara, 3 sucursales): abre en Chrome y su buscador `/buscar/<texto>` se lee con fetch desde la página (nombre, precio, «CON/SIN EXISTENCIA»); solo funcionan búsquedas cortas. Precios de gráficas más altos que Cyberpuerta.
- **Marketplace de NVIDIA México:** las fichas viejas redirigen a la lista general (casi todo serie 50).
- Mercado en nov 2026: la RTX 3060 casi desapareció (agotada o a ~$11,900); RAM y SSD muy caros (DDR4 8GB ~$1,300; NVMe 1TB con existencias ~$4,700).


## Estados Unidos (USD) — primer PC armado, 1/12/2026 (opción 14)
| Tienda | Sitio | ¿Se lee? | Notas |
|---|---|---|---|
| Newegg | newegg.com | lectura automática **no** (403); **con Claude in Chrome sí**: en las búsquedas (`/p/pl?d=<texto>&Order=1`) cada producto es un enlace `/p/N82…` y el precio está en el texto de su tarjeta; en la página del producto el precio es el primero de `.product-buy-box`, «Add to cart» = disponible, «BACKORDERED» = por encargo, y la pestaña de especificaciones (`#IsSpecTab`) se lee con las filas de `table tr` (medidas, conectores, TDP, fuente recomendada…) | Muchas piezas las vende un vendedor del **Marketplace de Newegg**, no Newegg: el nombre sale en «Sold by». Marcarlas «Newegg Marketplace seller, reputation not verified» y buscar la misma pieza vendida por Newegg. Ojo con las versiones «tray» de procesadores (sin disipador) y con «Refurbished/Open Box/Used» en los resultados. |
| Best Buy | bestbuy.com | **no** (Claude in Chrome no tiene permiso para abrirla) | pedir capturas si hace falta |
| Micro Center | microcenter.com | **no** (403; en Chrome muestra verificación de Cloudflare: no se pasa) | sus títulos de producto en el buscador sirven como pista, no como precio |
| B&H | bhphotovideo.com | **no** (403) | |
| Amazon | amazon.com | **no** | |
| Fabricantes (Gigabyte, AMD, Acer) | | Gigabyte: 403; AMD: la ficha vieja del 5600 da 404 y la de soporte no deja leer las especificaciones; Acer EE. UU.: el buscador da error | usar la pestaña de especificaciones de Newegg como fuente |
- **Mercado en dic 2026:** precios muy por encima del lanzamiento: RTX 5060 nueva desde $499 (salió a $299), RTX 5050 $566, Arc B580 nueva $499, RX 9060 XT 16 GB $729; DDR5 16 GB desde $279, DDR4 16 GB (2×8) desde $119; NVMe 1 TB desde ~$124–156. Con US$1.000 no alcanza un PC nuevo para jugar con monitor y periféricos: avisarlo antes de buscar.
- **Luz:** precio promedio residencial de la EIA (Electric Power Monthly, Tabla 5.6.A), 18,17 ¢/kWh en sep 2026; varía mucho por estado.
- **Impuesto de venta (sales tax):** depende del estado; los precios se dan antes de impuesto y envío.
