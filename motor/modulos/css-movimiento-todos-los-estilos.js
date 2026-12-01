/* ══ MOVIMIENTO (todos los estilos): curvas propias, respuesta al presionar y entradas suaves de ventanas */
:root{--ease-out:cubic-bezier(0.23,1,0.32,1);--ease-in-out:cubic-bezier(0.77,0,0.175,1)}
.tb,.opt,.tab,.cmp-open,.cmp-x,.conn-m,.conn-x,.shot-seg button,.cp-h,.ui-pick select{transition:transform 160ms var(--ease-out),background-color 150ms ease,border-color 150ms ease,color 150ms ease,box-shadow 150ms ease}
.tb:active,.opt:active,.tab:active,.cmp-open:active,.cmp-x:active,.conn-m:active,.conn-x:active,.shot-seg button:active{transform:scale(.97)}
.part{transition:transform 160ms var(--ease-out),background-color 150ms ease,border-color 150ms ease}
.part:active{transform:scale(.99)}
.cp-h:active{transform:scale(.99)}
.part:not(.sel):hover{background:transparent}
@media (hover:hover) and (pointer:fine){.part:not(.sel):hover{background:var(--accent-soft)}}
.cp{transition:border-color 200ms ease,background-color 200ms ease}
.tg input{transition:background-color 150ms ease}
.tg input::after{transition:transform 150ms var(--ease-out)}
.buy-bar i{transition:width 300ms var(--ease-out)}
/* ventanas: el fondo aparece y la tarjeta crece desde el centro */
.cmp,.shot-modal{transition:opacity 200ms var(--ease-out)}
.cmp-card,.shot-card{transition:transform 240ms var(--ease-out),opacity 200ms var(--ease-out)}
@starting-style{.cmp,.shot-modal{opacity:0}.cmp-card,.shot-card{opacity:0;transform:scale(.96)}}
/* guía de conexiones: la tarjeta sube desde su esquina y los marcadores aparecen */
.conn-card{transform-origin:bottom left;transition:transform 240ms var(--ease-out),opacity 200ms var(--ease-out)}
.conn-m{opacity:1}
@starting-style{.conn-card{opacity:0;transform:translateY(8px) scale(.98)}.conn-m{opacity:0}}
/* visor de detalle y paneles de pestañas: solo fundido */
#det{transition:opacity 200ms var(--ease-out)}
.tpanel{transition:opacity 150ms ease}
@starting-style{#det{opacity:0}.tpanel{opacity:0}}
/* franjas de cine con transform en vez de altura */
.cine-t,.cine-b{height:9%;transform:scaleY(0);transition:transform 450ms var(--ease-in-out)}
.cine-t{transform-origin:top}.cine-b{transform-origin:bottom}
.cine.on .cine-t,.cine.on .cine-b{transform:scaleY(1)}
/* cambio de opción en la barra superior */
#frame{transition:opacity 220ms var(--ease-out)}
@media (prefers-reduced-motion:reduce){
  .tb:active,.opt:active,.tab:active,.cmp-open:active,.cmp-x:active,.conn-m:active,.conn-x:active,.shot-seg button:active,.part:active,.cp-h:active{transform:none}
  .cmp-card,.shot-card,.conn-card{transition:opacity 200ms ease}
  @starting-style{.cmp-card,.shot-card,.conn-card{transform:none}}
  .cine-t,.cine-b{transition:none}
}

