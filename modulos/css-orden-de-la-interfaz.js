/* ══ ORDEN DE LA INTERFAZ */
/* menú «Explorar» */
.xp-menu{position:absolute;z-index:7;top:64px;left:max(16px,env(safe-area-inset-left,0px));width:min(420px,calc(100% - 32px));max-height:calc(100% - 90px);overflow:auto;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:10px;box-shadow:0 16px 40px rgba(0,0,0,.28);transform-origin:top left;transition:opacity 180ms var(--ease-out),transform 200ms var(--ease-out)}
@starting-style{.xp-menu{opacity:0;transform:scale(.97) translateY(-4px)}}
.xp-menu[hidden]{display:none}
.xp-menu section{display:flex;flex-direction:column;gap:6px}.xp-menu section[hidden]{display:none}
.xp-menu h4{margin:0;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);font-weight:600}
.xp-row{display:flex;flex-wrap:wrap;gap:6px}
.xp-row .tb{flex:0 0 auto}
.xp-btn span{display:inline-block;transition:transform 200ms var(--ease-out)}
.xp-btn[aria-expanded="true"] span{transform:rotate(180deg)}
/* tarjetas: a la vista nombre, precio, tienda y existencias; el resto al tocar */
.parts li:not(:has(.part.sel)) :is(.part .d,.go,.det-btn,.buy-chk){display:none}
.parts li:not(:has(.part.sel)) .age{display:none}
.part{position:relative}
.parts li:not(:has(.part.sel)) .part::after{content:"▾";position:absolute;right:10px;bottom:8px;font-size:11px;color:var(--muted)}
/* periféricos dentro de «Piezas» */
.per-sec{display:flex;flex-direction:column;gap:12px;margin-top:6px;padding-top:14px;border-top:1px solid var(--line)}
.per-h{margin:0;font-family:var(--display);font-size:15px}
/* guía de encendido dentro de compatibilidad */
.boot{margin-top:18px;padding-top:14px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:8px}
/* aviso de uso que se va solo */
.hint{transition:opacity 600ms ease}.hint.gone{opacity:0}
