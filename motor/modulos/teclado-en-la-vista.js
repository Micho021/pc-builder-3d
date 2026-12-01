// ══ TECLADO EN LA VISTA 3D: se enfoca con Tab; flechas para girar, + y − para acercar o alejar, Inicio para volver a la vista inicial
(()=>{const cv=renderer.domElement;cv.tabIndex=0;cv.setAttribute('role','img');
  cv.setAttribute('aria-label','Modelo 3D de '+((document.querySelector('h1')||{}).textContent||'esta opción').trim()+'. Con el teclado: flechas para girar, más y menos para acercar, Inicio para volver a la vista inicial. La lista de piezas está en el panel.');
  const S=new THREE.Spherical(),off=new THREE.Vector3();
  cv.addEventListener('keydown',e=>{const k=e.key;let dth=0,dph=0,z=1;
    if(k==='ArrowLeft')dth=-.12;else if(k==='ArrowRight')dth=.12;else if(k==='ArrowUp')dph=-.08;else if(k==='ArrowDown')dph=.08;
    else if(k==='+'||k==='=')z=.88;else if(k==='-'||k==='_')z=1.14;
    else if(k==='Home'){const b=document.getElementById('bReset');if(b)b.click();e.preventDefault();return}else return;
    e.preventDefault();off.copy(camera.position).sub(controls.target);S.setFromVector3(off);S.theta+=dth;
    S.phi=Math.min(controls.maxPolarAngle||Math.PI,Math.max(.05,S.phi+dph));S.radius=Math.min(controls.maxDistance||1e5,Math.max(controls.minDistance||1,S.radius*z));
    off.setFromSpherical(S);camera.position.copy(controls.target).add(off);camera.lookAt(controls.target);if(window.__redraw)__redraw()})})();
</script>

