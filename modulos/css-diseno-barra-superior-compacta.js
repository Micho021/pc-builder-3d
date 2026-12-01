/* ══ DISEÑO: barra superior compacta (título, estilo y comparar en una fila; las 9 opciones en una fila desplazable) */
header{display:grid;grid-template-columns:minmax(0,1fr) auto auto;grid-template-areas:"t s c" "o o o";align-items:center;gap:8px 14px}
header h1{grid-area:t;min-width:0;overflow:hidden;text-overflow:ellipsis}
header .ui-pick{grid-area:s}
header .cmp-open{grid-area:c}
header .seg{grid-area:o;flex-wrap:nowrap;overflow-x:auto;-webkit-mask-image:linear-gradient(90deg,transparent,#000 18px,#000 calc(100% - 18px),transparent);mask-image:linear-gradient(90deg,transparent,#000 18px,#000 calc(100% - 18px),transparent);padding-inline:12px;scroll-padding-inline:12px;scroll-snap-type:x proximity;scrollbar-width:thin;padding-bottom:4px;margin-bottom:-4px}
header .opt{flex:none;scroll-snap-align:start;max-width:290px}
header .opt span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (max-width:600px),(orientation:portrait) and (max-width:1300px) and (pointer:coarse){header{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"t t" "s c" "o o"}}
/* botones de la escena: del tamaño de su texto en pantallas chicas, para ocupar menos filas sobre el modelo */
@media (max-width:860px),(orientation:portrait) and (max-width:1300px) and (pointer:coarse){.toolbar .tb{flex:0 0 auto}}

