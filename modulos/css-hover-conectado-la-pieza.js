/* ══ HOVER CONECTADO: la pieza bajo el mouse se destaca en la lista, en su etiqueta y en el modelo; las demás etiquetas ceden */
.label{transition:opacity 200ms ease,background-color 150ms ease,border-color 150ms ease,color 150ms ease}
.label.hov{border-color:var(--accent);z-index:4}
.hovering .label:not(.hov):not(.sel):not(.dim){opacity:.4}
.part.hov{border-color:var(--accent);background:var(--accent-soft)}
@media (hover:hover) and (pointer:fine){
  .tb:not([aria-pressed="true"]):hover,.opt:not([aria-pressed="true"]):hover,.cmp-x:hover,.shot-seg button:not([aria-pressed="true"]):hover{border-color:color-mix(in srgb,var(--accent) 55%,var(--line))}
  .tab:not([aria-selected="true"]):hover{color:var(--fg)}
  .cp:not(.on):hover{border-color:color-mix(in srgb,var(--accent) 45%,var(--line))}
  .conn-m:not(.on):hover{box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 25%,transparent)}
}

