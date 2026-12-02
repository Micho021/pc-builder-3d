//@@pieza cables/antec-vcx100m-sin-pcie — no la usa el ejemplo de este repositorio (recorrido de cables, no es una pieza que se compra)
// ══ CABLES (recorrido aproximado; sin tarjeta gráfica no hay cable PCIe)
const pf=px0;
const p24=[[pf,-120,-45],[pf-30,-100,-58],[-30,-70,-62],[-52,-20,-62],[-52,60,-75],[-46,112,-84]];
bundle(p24,6,3.2,1.6,[0,0,1]);bundle(p24,6,3.2,1.6,[0,1,0]);
B(-52,-42,86,139,zb+2,zb+16,M.plasticSoft,'cables');
bundle([[pf,-130,-55],[-20,-110,-75],[-56,40,-88],[-56,180,-88],[40,203,-88],[159,203,-88],[159,193,-88]],4,2.6,1.4,[0,0,1]);
B(150,168,191,197,zb+1,zb+14,M.plasticSoft,'cables');
Cyl(11,24,M.sleeve,'cables',V(pf-10,-125,-50),'x',20);
