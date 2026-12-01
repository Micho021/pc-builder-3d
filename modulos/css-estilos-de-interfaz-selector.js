/* ══ ESTILOS DE INTERFAZ (selector «Estilo»): cada uno redefine los tokens y ajusta la forma de botones y paneles. Sin data-ui = estilo actual */
/* Gamer neón: casi negro, cian y magenta con brillo, letra técnica, esquinas cortadas */
:root[data-ui="neon"]{--bg:#07080c;--panel:#0d1016;--fg:#e6f7ff;--muted:#7d8ca2;--line:#1d2838;--accent:#22d8ff;--accent-soft:#0a2a35;--price:#ff4fb8;--warn:#ffb347;
  --display:"Chakra Petch","Space Grotesk",system-ui,sans-serif;--body:"Exo 2","Inter",system-ui,sans-serif;color-scheme:dark}
[data-ui="neon"] body{background:var(--bg)}
[data-ui="neon"] h1,[data-ui="neon"] h2,[data-ui="neon"] h3,[data-ui="neon"] .eyebrow{text-transform:uppercase;letter-spacing:.05em}
[data-ui="neon"] .tb,[data-ui="neon"] .opt,[data-ui="neon"] .cmp-open,[data-ui="neon"] .cmp-x,[data-ui="neon"] .ui-pick select{border-radius:0;clip-path:polygon(9px 0,100% 0,100% calc(100% - 9px),calc(100% - 9px) 100%,0 100%,0 9px)}
[data-ui="neon"] .tb[aria-pressed="true"],[data-ui="neon"] .opt[aria-pressed="true"],[data-ui="neon"] .cmp-open{box-shadow:0 0 14px color-mix(in srgb,var(--accent) 55%,transparent);background:var(--accent);color:#04121a}
[data-ui="neon"] .opt[aria-pressed="true"] span{color:#04121a}
[data-ui="neon"] #total,[data-ui="neon"] .pm-sum b{text-shadow:0 0 12px color-mix(in srgb,var(--price) 60%,transparent)}
[data-ui="neon"] aside{border-left:1px solid color-mix(in srgb,var(--accent) 35%,transparent)}
[data-ui="neon"] .part,[data-ui="neon"] .cp,[data-ui="neon"] .buy-box,[data-ui="neon"] .pm-sum div{border-radius:0}

/* Claro minimalista: blanco y gris muy claro, mucho aire, botones en píldora y sombras suaves */
:root[data-ui="minimal"]{--bg:#f4f4f6;--panel:#ffffff;--fg:#1c1c1f;--muted:#6b6b73;--line:#e4e4ea;--accent:#0a6cdf;--accent-soft:#e7f0fc;--price:#167a43;--warn:#a35a00;
  --display:"Manrope","Inter",system-ui,sans-serif;--body:"Inter",system-ui,sans-serif;color-scheme:light}
[data-ui="minimal"] body{background:var(--bg)}
[data-ui="minimal"] h1,[data-ui="minimal"] h2{font-weight:700;letter-spacing:-.01em}
[data-ui="minimal"] .tb,[data-ui="minimal"] .opt,[data-ui="minimal"] .cmp-open,[data-ui="minimal"] .cmp-x,[data-ui="minimal"] .ui-pick select{border-radius:999px}
[data-ui="minimal"] .opt{border-radius:14px}
[data-ui="minimal"] .tb[aria-pressed="true"]{box-shadow:0 2px 8px color-mix(in srgb,var(--accent) 25%,transparent)}
[data-ui="minimal"] aside{border-left:none;box-shadow:-1px 0 0 var(--line),-12px 0 32px rgba(20,20,40,.05)}
[data-ui="minimal"] header{box-shadow:0 1px 0 var(--line),0 6px 24px rgba(20,20,40,.04);border-bottom:none}
[data-ui="minimal"] .part,[data-ui="minimal"] .cp,[data-ui="minimal"] .buy-box,[data-ui="minimal"] .pm-sum div{border-radius:14px}

/* Plano técnico: azul de plano con cuadrícula, letra monoespaciada en títulos y cifras, esquinas rectas */
:root[data-ui="blueprint"]{--bg:#0c2a50;--panel:#0f3260;--fg:#e8f1ff;--muted:#9fbbe0;--line:#2f5a8f;--accent:#ffd166;--accent-soft:#1a416f;--price:#8fe6ff;--warn:#ffb4a2;
  --display:"IBM Plex Mono",ui-monospace,monospace;--body:"IBM Plex Sans","Inter",system-ui,sans-serif;--mono:"IBM Plex Mono",ui-monospace,monospace;--grid:rgba(160,200,255,.07);color-scheme:dark}
[data-ui="blueprint"] body{background-color:var(--bg);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:24px 24px}
[data-ui="blueprint"] aside,[data-ui="blueprint"] header{background-color:color-mix(in srgb,var(--panel) 92%,transparent)}
[data-ui="blueprint"] h1,[data-ui="blueprint"] h2,[data-ui="blueprint"] h3,[data-ui="blueprint"] .eyebrow{text-transform:uppercase;letter-spacing:.04em}
[data-ui="blueprint"] .tb,[data-ui="blueprint"] .opt,[data-ui="blueprint"] .cmp-open,[data-ui="blueprint"] .cmp-x,[data-ui="blueprint"] .ui-pick select,[data-ui="blueprint"] .part,[data-ui="blueprint"] .cp,[data-ui="blueprint"] .buy-box,[data-ui="blueprint"] .pm-sum div{border-radius:0}
[data-ui="blueprint"] .tb[aria-pressed="true"],[data-ui="blueprint"] .opt[aria-pressed="true"],[data-ui="blueprint"] .cmp-open{color:#0c2a50}
[data-ui="blueprint"] .opt[aria-pressed="true"] span{color:#0c2a50}
[data-ui="blueprint"] .part,[data-ui="blueprint"] .cp{border-style:dashed}
[data-ui="blueprint"] #total,[data-ui="blueprint"] .pm-sum b{font-family:var(--display)}

/* Vidrio esmerilado: la escena ocupa todo y el panel flota encima, translúcido y desenfocado */
:root[data-ui="glass"]{--bg:#0a0e18;--panel:rgba(22,28,44,.58);--fg:#f1f4fb;--muted:#aab3c7;--line:rgba(255,255,255,.13);--accent:#9cb6ff;--accent-soft:rgba(156,182,255,.16);--price:#7ff0c2;--warn:#ffc978;
  --display:"Space Grotesk",system-ui,sans-serif;--body:"Inter",system-ui,sans-serif;color-scheme:dark}
[data-ui="glass"] body{background-color:var(--bg);background-image:radial-gradient(1200px 700px at 15% 10%,rgba(92,110,200,.22),transparent 60%),radial-gradient(900px 600px at 90% 90%,rgba(60,170,150,.16),transparent 60%)}
[data-ui="glass"] header,[data-ui="glass"] .cmp-card,[data-ui="glass"] .shot-card,[data-ui="glass"] .conn-card,[data-ui="glass"] .label{-webkit-backdrop-filter:blur(16px) saturate(140%);backdrop-filter:blur(16px) saturate(140%)}
[data-ui="glass"] .tb,[data-ui="glass"] .opt,[data-ui="glass"] .cmp-open,[data-ui="glass"] .cmp-x,[data-ui="glass"] .ui-pick select{border-radius:12px}
[data-ui="glass"] .tb{-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
[data-ui="glass"] .part,[data-ui="glass"] .cp,[data-ui="glass"] .buy-box,[data-ui="glass"] .pm-sum div{border-radius:14px}
@media (min-width:861px){
  [data-ui="glass"] .app{grid-template-columns:1fr;position:relative}
  [data-ui="glass"] aside{position:absolute;z-index:6;top:14px;right:14px;bottom:14px;width:390px;border:1px solid var(--line);border-radius:20px;
    -webkit-backdrop-filter:blur(22px) saturate(150%);backdrop-filter:blur(22px) saturate(150%);box-shadow:0 18px 50px rgba(0,0,0,.35)}
}
[data-ui="glass"] .tb[aria-pressed="true"],[data-ui="glass"] .opt[aria-pressed="true"] span,[data-ui="glass"] .cmp-open,[data-ui="glass"] .conn-m b{color:#0a0e18}
[data-ui="glass"] .opt[aria-pressed="true"]{background:var(--accent);color:#0a0e18}
@media (min-width:861px){[data-ui="glass"] .toolbar{right:424px}[data-ui="glass"] .hint,[data-ui="glass"] .cine-l{max-width:calc(100% - 440px)}}

/* Botones «Cerrar» más visibles (pedido de la persona, 28/11/2026): fondo y borde del color de acento, en negrita, en los 4 estilos */
.conn-x,#detClose,.tb.shot-x{font-weight:700;background:var(--accent-soft);color:var(--fg);border:1.5px solid var(--accent)}
.conn-x:hover,#detClose:hover,.tb.shot-x:hover{background:color-mix(in srgb,var(--accent) 32%,var(--accent-soft))}
.conn-x{width:32px;height:32px;font-size:15px;flex:none}
