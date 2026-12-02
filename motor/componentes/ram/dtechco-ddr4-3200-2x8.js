//@@pieza ram/dtechco-ddr4-3200-2x8 — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"ram","nombre":"2 × DTECHCO 8 GB DDR4-3200 (escritorio)","memoria":"DDR4","modulos":2,"medidasMm":{"largo":133.35,"alto":"31,25 (alto estándar de un DIMM sin disipador)","fuente":"largo DIMM estándar"},"fuentes":["https://mundotechcolombia.com/producto/memoria-ram-dtechco-ddr4-8gb-3200mhz-1-2v-escritorio/"],"fotos":["refs/productos/opcion-5-ram.webp","refs/productos/opcion-6-ram.webp"],"detalle":{"h":34,"color":1776671,"accent":3026997,"rgb":false,"brand":"DTECHCO","plain":true,"pcbOscura":true}}
// ══ RAM 2 × DTECHCO 8 GB DDR4-3200 según la foto de Mundo Tech Colombia (refs/productos/opcion-5-ram.*): módulos sin disipador,
//    placa oscura con los chips negros a la vista en las dos caras y una etiqueta blanca; alto estándar de un DIMM (31,25 mm); sin luces
//    Va en las ranuras RAM_X de la board.
RAM_X.forEach(x=>{B(x-.65,x+.65,56.3,189.6,zb+8,zb+39.25,M.pcb,'ram');
  const it=[];for(let i=0;i<8;i++){const y=64+i*15.4+(i>3?4:0);it.push([x+1.1,y,zb+24],[x-1.1,y,zb+24])}Inst(new THREE.BoxGeometry(.9,8.5,10),M.chip,'ram',it);
  B(x+.65,x+.85,126,160,zb+30,zb+37.5,std(0xffffff,.7,0),'ram');});
