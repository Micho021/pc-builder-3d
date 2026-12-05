// ══ SUPERFICIES MÁS REALISTAS (5/12/2026, pedido por la persona: «texturas más realistas»).
//    Los materiales lisos de un solo color se ven de plástico de juguete. superficie(p) les agrega, sin cambiar su color ni su forma:
//    · plásticos y pinturas (metalness < 0.5): un grano fino en relieve (como el plástico texturizado de gabinetes, teclados y mouse) y
//      brillo irregular (manchas suaves donde la superficie brilla un poco más, como el uso);
//    · metales: líneas de cepillado en el brillo y un relieve muy leve, como el aluminio cepillado.
//    No toca vidrios, luces ni materiales que ya traen su propio relieve. En calidad «básica» no hace nada (ahí todo va plano a propósito).
//    Las texturas se arman una sola vez y las comparten todos los materiales. Lo usan std() de la escena, std2() del visor de detalle y
//    los ambientes de las opciones 9 y 10.
const SUP=(()=>{const T={};
  const lienzo=(n,draw,rep)=>{const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t};
  const rnd=s=>()=>{s=(s*16807)%2147483647;return(s-1)/2147483646};
  const hacer={
    grano:()=>lienzo(256,(g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);const r=rnd(71);for(let i=0;i<16000;i++){const v=r()*255|0;g.fillStyle=`rgba(${v},${v},${v},.5)`;g.fillRect(r()*n,r()*n,1+r(),1+r())}},6),
    mancha:()=>lienzo(256,(g,n)=>{g.fillStyle='#ffffff';g.fillRect(0,0,n,n);const r=rnd(73);
      for(let i=0;i<70;i++){const x=r()*n,y=r()*n,R=10+r()*45,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`rgba(150,150,150,${.18+r()*.2})`);gr.addColorStop(1,'rgba(150,150,150,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,2*R,2*R)}
      for(let i=0;i<9000;i++){const v=200+r()*55|0;g.fillStyle=`rgba(${v},${v},${v},.25)`;g.fillRect(r()*n,r()*n,1,1)}},2),
    cepillado:()=>lienzo(256,(g,n)=>{g.fillStyle='#d8d8d8';g.fillRect(0,0,n,n);const r=rnd(77);for(let i=0;i<900;i++){const v=150+r()*105|0;g.strokeStyle=`rgba(${v},${v},${v},.5)`;g.lineWidth=.5+r();const y=r()*n;g.beginPath();g.moveTo(0,y);g.lineTo(n,y+(r()-.5)*2);g.stroke()}},3),
    cepilladoB:()=>lienzo(256,(g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);const r=rnd(79);for(let i=0;i<700;i++){const v=r()*255|0;g.strokeStyle=`rgba(${v},${v},${v},.35)`;g.lineWidth=1;const y=r()*n;g.beginPath();g.moveTo(0,y);g.lineTo(n,y);g.stroke()}},3)};
  const tex=k=>T[k]||(T[k]=hacer[k]());
  const apagado=()=>typeof LOD!=='undefined'&&LOD.level===0;
  return p=>{if(apagado()||!p||p.bumpMap||p.normalMap||p.transparent||p.wireframe||p.emissiveMap||p.alphaMap)return p;
    if(p.emissive!==undefined&&new THREE.Color(p.emissive).getHex()!==0)return p;   // luces y pantallas: sin relieve
    const m=p.metalness===undefined?0:p.metalness;
    if(m<.5){p.bumpMap=tex('grano');p.bumpScale=p.map?.015:.04;if(!p.roughnessMap)p.roughnessMap=tex('mancha')}
    else{if(!p.roughnessMap)p.roughnessMap=tex('cepillado');p.bumpMap=tex('cepilladoB');p.bumpScale=.008}
    return p}})();
function superficie(p){return SUP(p)}
