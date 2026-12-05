// ══ REALISMO EN «ALTA» (5/12/2026, pedido por la persona: «no entiendo por qué sigue sin verse tan realista»). Solo en calidad alta:
//    · Reflejos de un estudio fotográfico real: el entorno que se refleja en metales y plásticos deja de ser una caja con 3 paneles y pasa a
//      ser la foto «Studio Small 09» de Poly Haven (CC0, modulos/hdri-estudio.js). En media y básica queda la caja de siempre.
//    · Sombras de contacto (SSAO): oscurece un poco los rincones y las uniones (RAM en su ranura, cables, aletas, bordes de la board),
//      que es lo que más delata a un render. Los vidrios y lo transparente no cuentan, para que el vidrio del gabinete no tape el efecto.
//    Lo usan QUAL de plantilla/pc.html (y de los ambientes, si se pasa ahí).
const REAL=(()=>{
  let envFoto=null,envCaja=null,cargando=null,quiere=false;
  // la foto viene en bytes RGBE comprimidos: se descomprimen en el navegador (DecompressionStream) y se pasan por PMREM
  function cargar(){if(cargando)return cargando;
    if(typeof HDRI_ESTUDIO==='undefined'||!window.DecompressionStream)return cargando=Promise.resolve(null);
    const bin=Uint8Array.from(atob(HDRI_ESTUDIO.d),c=>c.charCodeAt(0));
    return cargando=new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer().then(buf=>{
      const t=new THREE.DataTexture(new Uint8Array(buf),HDRI_ESTUDIO.w,HDRI_ESTUDIO.h,THREE.RGBAFormat,THREE.UnsignedByteType);
      t.encoding=THREE.RGBEEncoding;t.mapping=THREE.EquirectangularReflectionMapping;t.minFilter=t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;
      const pm=new THREE.PMREMGenerator(renderer);envFoto=pm.fromEquirectangular(t).texture;pm.dispose();t.dispose();return envFoto}).catch(()=>null)}
  // alta = foto del estudio; media y básica = la caja de siempre
  function entorno(alta,listo){if(!envCaja)envCaja=scene.environment;quiere=alta;
    if(!alta){scene.environment=envCaja;return}
    cargar().then(e=>{if(e&&quiere){scene.environment=e;listo&&listo()}})}
  // sombras de contacto (paso propio; el SSAO de three r128 casi no oscurece a esta escala, en mm, y su textura de profundidad se pierde al
  // cambiar el tamaño). 1) Se dibuja la escena una vez con un material que guarda en cada píxel la normal (rojo y verde) y la distancia a la
  // cámara (azul y alfa, 16 bits). 2) Para cada punto se miran 16 vecinos en la pantalla dentro de un radio de RADIO mm y se oscurece según
  // cuánto quedan «por encima» de la superficie. 3) Se desenfoca 4 × 4 y se multiplica sobre la imagen ya dibujada (con su suavizado de bordes).
  let ultimoAO=null;
  const VQ='varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
  const G_V='#include <common>\nvarying vec3 vN;varying float vZ;void main(){\n#include <beginnormal_vertex>\n#include <defaultnormal_vertex>\nvN=normalize(transformedNormal);\n#include <begin_vertex>\n#include <project_vertex>\nvZ=-mvPosition.z;}';
  const G_F='uniform float cerca;uniform float lejos;varying vec3 vN;varying float vZ;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;if(n.z<0.0)n=-n;'+
    'float d=clamp((vZ-cerca)/(lejos-cerca),0.0,1.0)*255.0;float a=floor(d);gl_FragColor=vec4(n.xy*0.5+0.5,a/255.0,d-a);}';
  const AO_F='uniform sampler2D tG;uniform vec2 res;uniform float cerca;uniform float lejos;uniform float radio;uniform float intensidad;uniform vec2 foco;varying vec2 vUv;'+
    'float prof(vec4 g){return cerca+(g.z+g.w/255.0)*(lejos-cerca);}'+
    'vec3 pos(vec2 uv,float z){vec2 ndc=uv*2.0-1.0;return vec3(ndc*z/foco,-z);}'+
    'void main(){vec4 g=texture2D(tG,vUv);if(g.z+g.w>=1.99){gl_FragColor=vec4(1.0);return;}'+
    'float z=prof(g);vec3 P=pos(vUv,z);vec2 nx=g.xy*2.0-1.0;vec3 N=vec3(nx,sqrt(max(0.0,1.0-dot(nx,nx))));'+
    'float rpx=clamp(radio*foco.y*0.5*res.y/max(z,1.0),3.0,90.0);'+
    'vec2 q=mod(gl_FragCoord.xy,4.0);float a0=(q.x*4.0+q.y)*0.3927;float occ=0.0;'+
    'for(int i=0;i<16;i++){float t=(float(i)+0.5)/16.0;float an=a0+float(i)*2.39996;vec2 uv=vUv+vec2(cos(an),sin(an))*rpx*sqrt(t)/res;'+
    'vec4 gs=texture2D(tG,uv);if(gs.z+gs.w>=1.99)continue;vec3 v=pos(uv,prof(gs))-P;float l=length(v);'+
    'occ+=max(0.0,dot(N,v)/max(l,0.001)-0.15)*(1.0-smoothstep(radio*0.6,radio*1.6,l));}'+
    'gl_FragColor=vec4(vec3(1.0-clamp(occ/16.0*intensidad,0.0,0.85)),1.0);}';
  const BL_F='uniform sampler2D t;uniform vec2 res;varying vec2 vUv;void main(){float s=0.0;for(int i=-2;i<2;i++)for(int j=-2;j<2;j++)s+=texture2D(t,vUv+(vec2(float(i),float(j))+0.5)/res).r;gl_FragColor=vec4(vec3(s/16.0),1.0);}';
  function pasoAO(w,h){if(!THREE.Pass||!THREE.FullScreenQuad)return null;
    const rt=(f)=>new THREE.WebGLRenderTarget(w,h,{minFilter:f,magFilter:f,format:THREE.RGBAFormat});
    const tG=rt(THREE.NearestFilter),tA=rt(THREE.LinearFilter),tB=rt(THREE.LinearFilter);
    const gMat=new THREE.ShaderMaterial({uniforms:{cerca:{value:camera.near},lejos:{value:camera.far}},vertexShader:G_V,fragmentShader:G_F,side:THREE.DoubleSide,blending:THREE.NoBlending});
    const aoMat=new THREE.ShaderMaterial({uniforms:{tG:{value:tG.texture},res:{value:new THREE.Vector2(w,h)},cerca:{value:camera.near},lejos:{value:camera.far},
      radio:{value:30},intensidad:{value:3},foco:{value:new THREE.Vector2(1,1)}},vertexShader:VQ,fragmentShader:AO_F,blending:THREE.NoBlending,depthTest:false,depthWrite:false});
    const blMat=new THREE.ShaderMaterial({uniforms:{t:{value:tA.texture},res:{value:new THREE.Vector2(w,h)}},vertexShader:VQ,fragmentShader:BL_F,blending:THREE.NoBlending,depthTest:false,depthWrite:false});
    const cpMat=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:VQ,fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=texture2D(t,vUv);}',blending:THREE.NoBlending,depthTest:false,depthWrite:false});
    const muMat=new THREE.ShaderMaterial({uniforms:{t:{value:tB.texture}},vertexShader:VQ,fragmentShader:'uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb,1.0);}',
      transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.DstColorFactor,blendDst:THREE.ZeroFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});
    const quad=new THREE.FullScreenQuad(null),col=new THREE.Color();
    const quadA=(r,m,dest)=>{r.setRenderTarget(dest);quad.material=m;quad.render(r)};
    // lo transparente (vidrios, luces, etiquetas), los puntos y las líneas no cuentan: si no, el vidrio del gabinete tapa la sombra de lo de adentro
    const transp=m=>m&&(Array.isArray(m)?m.some(transp):(m.transparent||m.opacity<1||m.depthWrite===false||m.colorWrite===false));
    const ocultos=[];
    const p=new THREE.Pass();p.ajustes=aoMat.uniforms;p.output=0;p.destinos=[tG,tA,tB];
    p.setSize=(w,h)=>{[tG,tA,tB].forEach(t=>t.setSize(w,h));aoMat.uniforms.res.value.set(w,h);blMat.uniforms.res.value.set(w,h)};
    p.dispose=()=>{[tG,tA,tB].forEach(t=>t.dispose());[gMat,aoMat,blMat,cpMat,muMat].forEach(m=>m.dispose());quad.dispose()};
    p.render=(r,writeBuffer,readBuffer)=>{
      aoMat.uniforms.foco.value.set(camera.projectionMatrix.elements[0],camera.projectionMatrix.elements[5]);
      gMat.uniforms.cerca.value=aoMat.uniforms.cerca.value=camera.near;gMat.uniforms.lejos.value=aoMat.uniforms.lejos.value=camera.far;
      scene.traverse(o=>{if(o.visible&&(o.isSprite||o.isPoints||o.isLine||(o.isMesh&&transp(o.material)))){o.visible=false;ocultos.push(o)}});
      const bg=scene.background,ac=r.autoClear;r.getClearColor(col);const ca=r.getClearAlpha();
      scene.background=null;scene.overrideMaterial=gMat;r.setRenderTarget(tG);r.setClearColor(0xffffff,1);r.clear();r.autoClear=false;r.render(scene,camera);
      scene.overrideMaterial=null;scene.background=bg;ocultos.forEach(o=>o.visible=true);ocultos.length=0;r.setClearColor(col,ca);
      quadA(r,aoMat,tA);quadA(r,blMat,tB);
      const out=p.renderToScreen?null:writeBuffer;
      if(p.output>=2){cpMat.uniforms.t.value=[tB,tG,tA][p.output-2].texture;quadA(r,cpMat,out)}   // solo la sombra (para revisar)
      else{cpMat.uniforms.t.value=readBuffer.texture;quadA(r,cpMat,out);quadA(r,muMat,out)}
      r.autoClear=ac};
    return ultimoAO=p}
  return{entorno,pasoAO,get ao(){return ultimoAO}}})();
