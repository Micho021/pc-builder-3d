//@@pieza audifonos/hyperx-cloudx-stinger-core — no la usa el ejemplo de este repositorio
//@@datos {"tipo":"audifonos","nombre":"Audífonos HyperX CloudX Stinger Core (con cable 3,5 mm)","medidasMm":{"fuente":"la ficha de Cyberpuerta no da medidas; forma aproximada de las fotos"},"fuentes":["https://www.cyberpuerta.mx/Audio-y-Video/Audio/Audifonos/HyperX-Audifonos-Gamer-con-Microfono-CloudX-Stinger-Core-Alambrico-3-5mm-para-Multiplataforma-Negro-Verde.html"],"fotos":["refs/productos/audifonos-hyperx-cloudx-stinger-core/1.jpg","refs/productos/audifonos-hyperx-cloudx-stinger-core/2.jpg","refs/productos/audifonos-hyperx-cloudx-stinger-core/3.jpg","refs/productos/audifonos-hyperx-cloudx-stinger-core/4.png"],"detalle":{"type":"over","color":1118996,"accent":3125836,"pad":1447963,"band":1316379,"mic":true,"cable":true}}
// ══ HyperX CloudX Stinger Core (versión de cable, negro con verde): forma aproximada (la tienda no da medidas).
//    Según las fotos de Cyberpuerta (refs/productos/audifonos-hyperx-cloudx-stinger-core/): copas ovaladas negras, aro verde
//    entre la copa y la almohadilla, diadema y horquillas negras, micrófono a la izquierda y un cable de 3,5 mm.
marcar('headset');
buildHeadset({x:-470,z:-930,shell:0x141517,accent:0x16171a,fork:0x16171a,mic:true,cable:true});
{const g=groups.headset.children[groups.headset.children.length-1],green=std(new THREE.Color('#2fb24c').convertSRGBToLinear(),.45,.1);   // aro verde (fotos 1.jpg y 2.jpg)
 [-1,1].forEach(sd=>{const r=new THREE.Mesh(new THREE.TorusGeometry(30,2.2,10,48),green);r.scale.set(1.15,1.45,1);r.position.set(0,52,sd*(70-6));r.castShadow=true;g.add(r)});}
correr('headset');
