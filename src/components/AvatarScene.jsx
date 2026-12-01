import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export default function AvatarScene() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch { return; }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 40);
    const materials = new Map();
    const geometries = new Set();
    function add(parent, geometry, color, position, scale = [1, 1, 1]) {
      geometries.add(geometry);
      if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.68 }));
      const mesh = new THREE.Mesh(geometry, materials.get(color));
      mesh.position.set(...position);
      mesh.scale.set(...scale);
      parent.add(mesh);
      return mesh;
    }
    const sphere = new THREE.SphereGeometry(1, 40, 32);
    const oval = (p, color, x, y, z, w, h, d) => add(p, sphere, color, [x,y,z], [w,h,d]);
    const box = (p, color, x,y,z, w,h,d, radius) =>
      add(p, new RoundedBoxGeometry(w,h,d,3,radius),color,[x,y,z]);
    const skin = 0xbf805d, hair = 0x29252b, shirt = 0x52685b, metal = 0x999487;
    const head = new THREE.Group();
    head.position.y = 1.53;
    scene.add(head);
    oval(scene, shirt, 0,0.66,0, 0.79,0.77,0.43);
    oval(scene, skin, 0,1.28,0, 0.21,0.32,0.22);
    oval(head, skin, 0,0.25,0, 0.55,0.65,0.48);
    oval(head, hair, 0,0.67,-0.04, 0.56,0.34,0.49);
    for (const [x,y,angle] of [[-.32,.72,.35],[-.09,.79,.22],[.18,.83,-.2],[.34,.77,-.45]]) {
      oval(head,hair,x,y,.23,.24,.22,.26).rotation.z = angle;
    }
    const eyes = [];
    for (const side of [-1,1]) {
      const x = side * .21;
      oval(head,0xfaf4e8,x,.32,.425,.127,.103,.065);
      const iris = oval(head,0x443327,x,.32,.484,.061,.067,.022);
      oval(iris,0x130f15,0,0,.63,.53,.54,.55);
      oval(iris,0xffffff,-.23,.25,1.02,.15,.14,.2);
      eyes.push(iris);
      oval(head,hair,x,.48,.41,.131,.034,.036).rotation.z = side * -.08;
      oval(head,skin,side*.53,.22,0,.11,.18,.13);
      oval(head,0x394338,side*.59,.25,-.01,.12,.235,.18);
      oval(head,0xcbb48c,side*.68,.25,-.01,.035,.16,.12);
      oval(scene,shirt,side*.65,.64,.08,.245,.44,.25).rotation.z = side*.25;
      oval(scene,skin,side*.62,.37,.46,.17,.14,.34);
    }
    oval(head,skin,0,.17,.47,.083,.103,.107);
    const smile = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-.13,.01,.435), new THREE.Vector3(0,-.08,.48), new THREE.Vector3(.13,.01,.435));
    add(head,new THREE.TubeGeometry(smile,20,.013,8,false),0x7b4841,[0,0,0]);
    const band = add(head,new THREE.TorusGeometry(.62,.045,12,64,Math.PI),0x353934,[0,.31,-.055]);
    band.scale.y = 1.14;
    box(scene,0x423e39,0,.11,.45,2.95,.13,1.55,.055);
    box(scene,metal,0,.21,.64,1.46,.075,.67,.035);
    const lid = box(scene,0x7a837e,0,.58,.94,1.48,.82,.068,.055);
    lid.rotation.x = -.13;
    oval(lid,0xdbd2b8,0,0,.039,.068,.068,.009);
    scene.add(new THREE.HemisphereLight(0xfff5df,0x797c8a,2.3));
    const key = new THREE.DirectionalLight(0xffedce,2.5);
    key.position.set(-3,5,4); scene.add(key);
    let frame = 0, visible = true, x = 0, y = 0;
    const hero = canvas.closest('section');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function draw() {
      frame = 0;
      if (!visible || document.hidden) return;
      const yaw = motion.matches ? 0 : x * .47;
      const pitch = motion.matches ? 0 : -y * .24;
      head.rotation.y += (yaw-head.rotation.y)*.13;
      head.rotation.x += (pitch-head.rotation.x)*.13;
      eyes.forEach((eye,i) => {
        eye.position.x = (i ? .21 : -.21) + (motion.matches ? 0 : x*.045);
        eye.position.y = .32 + (motion.matches ? 0 : y*.032);
      });
      renderer.render(scene,camera);
      canvas.classList.remove('opacity-0');
      if (Math.abs(yaw-head.rotation.y)+Math.abs(pitch-head.rotation.x)>.001) schedule();
    }
    function schedule() { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw); }
    function follow(e) {
      const r=canvas.getBoundingClientRect();
      x=THREE.MathUtils.clamp((e.clientX-r.left)/r.width*2-1,-1,1);
      y=THREE.MathUtils.clamp(1-(e.clientY-r.top)/r.height*2,-1,1);
      schedule();
    }
    function reset() { x=0;y=0;schedule(); }
    function resize() {
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if (!w||!h) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
      renderer.setSize(w,h,false);
      camera.aspect=w/h;
      camera.position.set(.12,1.69,Math.max(5.7,6.35/camera.aspect));
      camera.lookAt(0,1.24,.2);camera.updateProjectionMatrix();schedule();
    }
    const size=new ResizeObserver(resize);size.observe(canvas);
    const visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});
    visibility.observe(canvas);
    const lost=()=>{canvas.classList.add('opacity-0');visible=false;cancelAnimationFrame(frame);frame=0;};
    canvas.addEventListener('webglcontextlost',lost);
    hero.addEventListener('pointermove',follow);
    hero.addEventListener('pointerleave',reset);
    hero.addEventListener('pointercancel',reset);
    hero.addEventListener('pointerup',reset);
    document.addEventListener('visibilitychange',schedule);
    motion.addEventListener('change',reset);
    resize();
    return () => {
      cancelAnimationFrame(frame);size.disconnect();visibility.disconnect();
      canvas.removeEventListener('webglcontextlost',lost);
      hero.removeEventListener('pointermove',follow);hero.removeEventListener('pointerleave',reset);
      hero.removeEventListener('pointerup',reset);hero.removeEventListener('pointercancel',reset);
      document.removeEventListener('visibilitychange',schedule);motion.removeEventListener('change',reset);
      geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();
    };
  }, []);
  return <canvas ref={ref} aria-label="Animated male developer wearing headphones at a laptop" role="img"
    className="absolute inset-0 h-full w-full bg-[#eee9df] opacity-0 transition-opacity motion-reduce:transition-none"/>;
}



