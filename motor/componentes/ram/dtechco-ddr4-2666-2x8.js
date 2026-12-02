//@@pieza ram/dtechco-ddr4-2666-2x8 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ram","nombre":"2 × DTECHCO 8 GB DDR4-2666 (escritorio)","memoria":"DDR4","modulos":2,"medidasMm":{"largo":133.35,"alto":"31,25 (alto estándar de un DIMM sin disipador)","fuente":"largo DIMM estándar"},"fuentes":["https://mundotechcolombia.com/producto/memoria-ram-dtechco-ddr4-8gb-2666mhz-1-2v-escritorio/"],"fotos":["refs/productos/ram-dtechco-ddr4-2666-8gb/mundotech-1.webp","refs/productos/ram-dtechco-ddr4-2666-8gb/mundotech-2.webp"],"detalle":{"h":34,"color":1776671,"accent":3026997,"rgb":false,"brand":"DTECHCO","plain":true,"pcbOscura":true}}
// ══ RAM 2 × DTECHCO 8 GB DDR4-2666 según las fotos de Mundo Tech Colombia (refs/productos/ram-dtechco-ddr4-2666-8gb/): el mismo módulo que
//    el DDR4-3200 de la biblioteca (placa oscura, chips negros a la vista en las dos caras, etiqueta blanca «DTechCo»); cambia solo el texto de la etiqueta.
//    Alto estándar de un DIMM (31,25 mm); sin luces. Aproximado: posición de los chips y de la etiqueta.
//    Va en las ranuras RAM_X de la board.
RAM_X.forEach(x=>{B(x-.65,x+.65,56.3,189.6,zb+8,zb+39.25,M.pcb,'ram');
  const it=[];for(let i=0;i<8;i++){const y=64+i*15.4+(i>3?4:0);it.push([x+1.1,y,zb+24],[x-1.1,y,zb+24])}Inst(new THREE.BoxGeometry(.9,8.5,10),M.chip,'ram',it);
  B(x+.65,x+.85,126,160,zb+30,zb+37.5,std(0xffffff,.7,0),'ram');});
