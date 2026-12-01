// Uso: node pruebas/prueba-seguridad.mjs — prueba los arreglos de seguridad con datos malos a propósito (no toca nada del proyecto).
import fs from 'fs';
import { aplicar, tiendaDe, leerBuild } from '../herramientas/datos-lib.mjs';
process.chdir(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));   // carpeta motor/
const plantilla = fs.readFileSync('pc-opcion-1.html', 'utf8');
const prueba = (nombre, f) => { try { const r = f(); console.log((r === false ? 'FALLA ' : 'ok    ') + nombre); } catch (e) { console.log('ok    ' + nombre + ' → bloqueado: ' + e.message.slice(0, 90)); } };
// 1. nombre de pieza con código
prueba('nombre con <script> queda sin HTML', () => { const D = leerBuild(1); delete D.primerEncendido; delete D.tienda; D.piezas[0].name = 'Ryzen <img src=x onerror=alert(1)></script><script>alert(2)</script>';
  const s = aplicar(plantilla, D, 1); return !s.includes('onerror=alert(1)>') && !s.includes('</script><script>alert(2)'); });
// 2. enlace javascript:
prueba('enlace javascript: se rechaza', () => { const D = leerBuild(1); D.piezas[0].url = 'javascript:alert(1)'; aplicar(plantilla, D, 1); return false; });
// 3. tienda con logo fuera de su carpeta
const dir = 'tiendas/zz-prueba-seguridad'; fs.mkdirSync(dir, { recursive: true });
const perfil = o => fs.writeFileSync(dir + '/perfil.json', JSON.stringify({ tienda: 'Prueba', 'Nombre de la tienda': 'Prueba <b>x</b>', ...o }));
prueba('logo con ruta a otro archivo del computador se rechaza', () => { perfil({ Logo: '../../package.json' }); const T = tiendaDe('zz-prueba-seguridad'); return !String(T.logo).startsWith('data:'); });
prueba('logo que no es imagen se rechaza', () => { fs.writeFileSync(dir + '/notas.txt', 'secreto'); perfil({ Logo: 'notas.txt' }); tiendaDe('zz-prueba-seguridad'); return false; });
prueba('color con código se rechaza', () => { perfil({ 'Color principal': 'red;background:url(x)' }); tiendaDe('zz-prueba-seguridad'); return false; });
prueba('correo raro se rechaza', () => { perfil({ Correo: 'a@b.co?bcc=otro@x.com <x>' }); tiendaDe('zz-prueba-seguridad'); return false; });
prueba('nombre de tienda sin HTML', () => { perfil({}); return !tiendaDe('zz-prueba-seguridad').nombre.includes('<'); });
prueba('tienda de ejemplo sigue funcionando', () => !!tiendaDe('tienda-de-ejemplo').logo);
fs.rmSync(dir, { recursive: true });
