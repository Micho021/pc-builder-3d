// Crea tiendas/plantilla-catalogo.xlsx: el Excel que se le entrega a una tienda para que cargue sus datos y su catálogo.
// Uso: node herramientas/catalogo-plantilla.mjs
import fs from 'fs';
import { escribirXlsx } from './xlsx-lib.mjs';
import { TIPOS } from './catalogo-comun.js';
export { TIPOS };
fs.mkdirSync('tiendas', { recursive: true });
escribirXlsx('tiendas/plantilla-catalogo.xlsx', [
  { nombre: 'Instrucciones', anchos: [110], filas: [
    ['Catálogo para cotizaciones con modelo 3D'],
    [''],
    ['Con estos datos se arman cotizaciones para sus clientes con el computador en 3D, compatibilidad, consumo de luz y lista de compras. Se guardan para todas las cotizaciones siguientes: cuando cambien precios o existencias, basta con enviar el archivo actualizado.'],
    [''],
    ['1. Hoja «Tienda»: los datos de la tienda (nombre, contacto, logo, cuánto dura la cotización, formas de pago). Solo la columna «Valor».'],
    ['2. Hoja «Catálogo»: un producto por fila. Obligatorio: Tipo, Nombre, Precio y Existencias. Muy recomendado: el enlace del producto en su página (de ahí se sacan la ficha técnica, las medidas y las fotos).'],
    ['3. Si no tiene página web: escriba Marca y Modelo exactos (por ejemplo «Corsair» y «CX650»); la ficha y las fotos se buscan en la página del fabricante.'],
    ['4. Precios en pesos, sin puntos ni símbolos si es posible (1299000). Si el precio con tarjeta es distinto, póngalo en su columna.'],
    ['5. No hace falta llenar todo de una vez: lo que falte se le pedirá después, solo lo necesario.'],
    [''],
    ['Otras formas de enviar el catálogo, si le queda más fácil: el enlace de su tienda en línea, su propio Excel o CSV (con las columnas que tenga), una lista de enlaces de productos, o un PDF o fotos de su lista de precios.'],
  ] },
  { nombre: 'Tienda', encabezado: true, anchos: [34, 50, 70], filas: [
    ['Campo', 'Valor', 'Nota'],
    ['Nombre de la tienda', '', 'Como debe aparecer en la cotización'],
    ['País', '', ''],
    ['Ciudad', '', ''],
    ['Moneda', '', 'COP, MXN, PEN…'],
    ['Página web', '', 'Si tiene tienda en línea'],
    ['WhatsApp', '', 'Para el botón «Pedir esta cotización»'],
    ['Correo', '', ''],
    ['Logo', '', 'Enlace a la imagen o nombre del archivo que envía junto con este Excel'],
    ['Color principal', '', 'Opcional (por ejemplo #2f62c9); si no, se toma del logo'],
    ['Validez de la cotización (días)', '', 'Cuántos días se respetan los precios'],
    ['Formas de pago', '', 'Ej.: efectivo, transferencia, tarjeta, crédito'],
    ['¿El precio cambia con tarjeta?', '', 'Sí / No'],
    ['Garantía', '', 'Ej.: 1 año en piezas'],
    ['Armado y envío', '', 'Si arma el equipo, si envía y cuánto cuesta'],
    ['Funciones ocultas', '', 'Opcional. Lo que no quiere mostrar, separado por comas: passmark, consumo, resenas, pregunta-claude, compatibilidad, encendido, escritorio, lista-compras, habitacion, medidas, flujo-aire, conexiones, recorrido, ensamblado, detalle, foto, rgb'],
  ] },
  { nombre: 'Catálogo', encabezado: true, anchos: [18, 16, 20, 48, 14, 16, 14, 50, 40, 40], listas: { columna: 'A', valores: TIPOS },
    filas: [['Tipo', 'Marca', 'Modelo', 'Nombre', 'Precio', 'Precio con tarjeta', 'Existencias', 'Enlace del producto', 'Foto (enlace o archivo)', 'Notas']] },
]);
console.log('tiendas/plantilla-catalogo.xlsx');
