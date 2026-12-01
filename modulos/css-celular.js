/* ══ CELULAR */
@media (max-width:860px),(orientation:portrait) and (max-width:1300px) and (pointer:coarse){
  .app{grid-template-rows:min(62svh,560px) auto}
  .toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;right:0;padding-right:16px;pointer-events:auto}
  .toolbar::-webkit-scrollbar{display:none}
  .toolbar .tb{flex:0 0 auto;padding:7px 11px;font-size:12.5px}
  .xp-menu{top:58px;max-height:calc(100% - 70px)}
  aside{padding-inline:max(16px,env(safe-area-inset-left,0px)) max(16px,env(safe-area-inset-right,0px))}
  .tabs .tab{padding:8px 10px;font-size:13px}
  .pay{flex-wrap:wrap}
  .cmp-card{padding:14px}
  .conn-card{left:12px;right:12px;width:auto;bottom:12px;max-height:48%}
  .air-lg{bottom:12px}
}
@media (max-width:600px),(orientation:portrait) and (max-width:1300px) and (pointer:coarse){
  header h1{font-size:16px}
  header .cmp-open{padding:7px 12px;font-size:13px}
  .ui-pick .ui-txt{display:none}
}

