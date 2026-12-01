/* ══ EXTRAS 2: antigüedad de precios, primer encendido y flujo de aire */
.age{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:var(--muted);margin-top:2px}
.age::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--line);flex:none}
.age-new::before{background:#3fbf7f}.age-mid::before{background:#f0b13c}.age-old::before{background:#e5484d}.age-none::before{background:transparent;border:1px solid var(--muted)}
.age-sum{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--muted);margin:0}
.age-sum::before{content:"";width:9px;height:9px;border-radius:50%;flex:none;background:var(--line)}
.age-sum.age-new::before{background:#3fbf7f}.age-sum.age-mid::before{background:#f0b13c}.age-sum.age-old::before{background:#e5484d}
.bt-sum{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:4px}
.bt-sum b{font-family:var(--display);font-size:15px}.bt-sum span{font-size:12px;color:var(--muted)}
.bt-list{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:8px;counter-reset:bt}
.bt{border:1px solid var(--line);border-radius:10px;padding:8px 10px;transition:border-color 200ms ease,background-color 200ms ease}
.bt.ok{border-color:color-mix(in srgb,var(--price) 55%,var(--line));background:color-mix(in srgb,var(--price) 8%,transparent)}
.bt label{display:flex;gap:10px;align-items:flex-start;cursor:pointer}
.bt input{accent-color:var(--price);width:17px;height:17px;margin-top:2px;flex:none}
.bt span{display:flex;flex-direction:column;gap:3px;min-width:0}
.bt b{font-size:13.5px}.bt.ok b{text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--fg) 40%,transparent)}
.bt small{font-size:12.5px;line-height:1.45;color:var(--muted)}
.air-lg{position:absolute;left:16px;bottom:44px;z-index:4;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;max-width:min(520px,calc(100% - 32px));background:color-mix(in srgb,var(--panel) 88%,transparent);border:1px solid var(--line);border-radius:10px;padding:8px 12px;font-size:12.5px}
.air-lg span{display:inline-flex;align-items:center;gap:6px;font-weight:600}
.air-lg i{width:10px;height:10px;border-radius:50%}.air-c{background:#49c6ff}.air-h{background:#ff8a3c}
.air-lg small{flex-basis:100%;color:var(--muted);font-size:11.5px;line-height:1.4}
@starting-style{.air-lg{opacity:0;transform:translateY(6px)}}
.air-lg{transition:opacity 200ms var(--ease-out),transform 220ms var(--ease-out)}
.air-lg[hidden]{display:none}

/* pestañas: pasan a una segunda fila en vez de quedar ocultas a la derecha */
.tabs{flex-wrap:wrap;overflow:visible;row-gap:2px}
.tabs .tab{flex:0 0 auto}

