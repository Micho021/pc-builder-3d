/* ══ PREGÚNTALE A CLAUDE */
.ask[hidden],.swap[hidden]{display:none}   /* dentro de cada opción no rige la regla general de [hidden] */
.ask{display:flex;flex-direction:column;gap:8px}
.ask-open{width:100%;text-align:left}
.ask-body{border:1px solid var(--line);border-radius:12px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}
.ask-body[hidden]{display:none}
.ask-sug{display:flex;flex-wrap:wrap;gap:6px}
.ask-chip{font:inherit;font-size:12px;cursor:pointer;color:var(--fg);background:transparent;border:1px solid var(--line);border-radius:999px;padding:4px 10px}
.ask-chip:hover,.ask-chip:focus-visible{border-color:var(--accent);outline:none}
.ask-log{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;max-height:320px;overflow:auto}
.ask-log:empty{display:none}
.ask-m{font-size:13px;line-height:1.5;white-space:pre-wrap;border-radius:10px;padding:7px 10px;max-width:92%;overflow-wrap:anywhere}
.ask-m.yo{align-self:flex-end;background:var(--accent);color:var(--panel)}
.ask-m.claude{align-self:flex-start;border:1px solid var(--line)}
.ask-f{display:flex;flex-direction:column;gap:6px}
.ask-l{font-size:12px;color:var(--muted)}
.ask-f textarea{font:inherit;font-size:13px;color:var(--fg);background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:7px 9px;resize:vertical;min-height:44px}
.ask-f textarea:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.ask-b{display:flex;justify-content:flex-end;gap:6px}
#view canvas:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}
</style>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Exo+2:wght@400;500;600&family=Manrope:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<style id="ui-themes">
