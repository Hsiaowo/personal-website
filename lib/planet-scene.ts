import {
  ACESFilmicToneMapping, AmbientLight, Box3, BufferGeometry, Color, DirectionalLight, Float32BufferAttribute,
  Group, LineBasicMaterial, LineLoop, MathUtils, Mesh, MeshStandardMaterial,
  PerspectiveCamera, Scene, SphereGeometry, Vector3, WebGLRenderer, type Object3D, type Texture,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

function disposeModel(model: Object3D, texture?: Texture | null) {
  model.traverse(object => {
    if (object instanceof Mesh) {
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        if ('map' in material && material.map !== texture) material.map?.dispose();
        material.dispose();
      }
    }
  });
}

function orbitLine(width: number, height: number, tilt: number, color: string) {
  const points = Array.from({ length: 112 }, (_, i) => {
    const angle = i / 112 * Math.PI * 2;
    return new Vector3(Math.cos(angle) * width, Math.sin(angle) * height, Math.sin(angle) * .8);
  });
  const geometry = new BufferGeometry().setFromPoints(points);
  const material = new LineBasicMaterial({ color, transparent: true, opacity: .31, depthWrite: false });
  const line = new LineLoop(geometry, material);
  line.rotation.z = tilt;
  return line;
}

export function mountPlanetScene(host: HTMLDivElement) {
  const canvas = host.querySelector('canvas');
  if (!canvas) return;

  let renderer: WebGLRenderer;
  try {
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
    if (!context) return;
    renderer = new WebGLRenderer({ canvas, context, alpha: true });
  } catch {
    return;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, .1, 30);
  camera.position.z = 12;
  const system = new Group();
  scene.add(system, new AmbientLight(0x99add9, 1.1));
  const sunlight = new DirectionalLight(0xffdfb4, 3.1);
  sunlight.position.set(-5, 5, 4);
  scene.add(sunlight);
  const rim = new DirectionalLight(0x8fa9ff, 3.5);
  rim.position.set(4, -2, -3);
  scene.add(rim);

  const giant = new Group();
  giant.rotation.z = -.24;
  system.add(giant);
  const moonGeometry = new SphereGeometry(1, 44, 32);
  const vertices = moonGeometry.getAttribute('position');
  const tones: number[] = [];
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i);
    const y = vertices.getY(i);
    const z = vertices.getZ(i);
    const tone = .81 + .1 * Math.sin(x * 13 + 2 * Math.sin(z * 8)) * Math.cos(y * 12) + .08 * Math.sin((x + z) * 27) * Math.cos(y * 19);
    tones.push(tone, tone, tone);
  }
  moonGeometry.setAttribute('color', new Float32BufferAttribute(tones, 3));
  const coolMaterial = new MeshStandardMaterial({ color: 0x83ade8, roughness: .72, vertexColors: true });
  const rustMaterial = new MeshStandardMaterial({ color: 0xc27659, roughness: .86, vertexColors: true });
  const outerMoon = new Mesh(moonGeometry, coolMaterial);
  outerMoon.scale.setScalar(.54);
  const innerMoon = new Mesh(moonGeometry, rustMaterial);
  innerMoon.scale.setScalar(.36);
  const outerOrbit = orbitLine(3.55, 1.3, -.34, '#c1d1fa');
  const innerOrbit = orbitLine(2.45, 1.02, .36, '#dab08c');
  system.add(outerOrbit, innerOrbit, outerMoon, innerMoon);

  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (any-hover: hover)');
  let model: Object3D | undefined;
  let texture: Texture | null = null;
  let frame = 0;
  let lastTime = 0;
  let disposed = false;
  let visible = true;
  let lost = false;

  function placeMoon(mesh: Mesh, orbit: LineLoop, width: number, height: number, angle: number) {
    const x = Math.cos(angle) * width;
    const y = Math.sin(angle) * height;
    const tilt = orbit.rotation.z;
    mesh.position.set(x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt), Math.sin(angle) * .8);
  }

  function draw() {
    if (!model || !visible || lost) return;
    const height = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const width = height * camera.aspect;
    const scale = Math.min(1.04, width / 8.8, height / 6.8);
    system.scale.setScalar(scale);
    system.position.set(eased.x * Math.max(0, width / 2 - scale * 1.9) * .86, eased.y * (height / 2 - scale * 1.7) * .88, 0);
    system.rotation.set(-eased.y * .15, eased.x * .19, eased.x * .04);
    giant.rotation.y = -.42 + eased.x * 1.28;
    giant.rotation.x = .19 - eased.y * .45;
    placeMoon(outerMoon, outerOrbit, 3.55, 1.3, .36 + eased.x * .4 + eased.y * .31);
    placeMoon(innerMoon, innerOrbit, 2.45, 1.02, 3.64 - eased.x * .52 + eased.y * .34);
    outerMoon.rotation.y = eased.x * .6;
    innerMoon.rotation.y = -.7 + eased.x * .46;
    renderer.render(scene, camera);
  }

  function animate(time: number) {
    frame = 0;
    if (!visible || lost || !motion.matches || document.hidden) return;
    const elapsed = lastTime ? Math.min(time - lastTime, 48) : 16;
    lastTime = time;
    const blend = 1 - Math.exp(-elapsed / 145);
    eased.x += (pointer.x - eased.x) * blend;
    eased.y += (pointer.y - eased.y) * blend;
    const still = Math.abs(pointer.x - eased.x) + Math.abs(pointer.y - eased.y) < .001;
    if (still) Object.assign(eased, pointer);
    draw();
    if (still) lastTime = 0;
    else frame = requestAnimationFrame(animate);
  }

  function schedule() {
    if (!frame && model && visible && !lost && motion.matches) frame = requestAnimationFrame(animate);
  }

  function resize() {
    if (!host || lost) return;
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  }

  function move(event: PointerEvent) {
    if (!host || !model || !motion.matches || event.pointerType === 'touch') return;
    const bounds = host.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointer.x = MathUtils.clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1);
    pointer.y = MathUtils.clamp(1 - (event.clientY - bounds.top) / bounds.height * 2, -1, 1);
    schedule();
  }

  function center() {
    pointer.x = 0;
    pointer.y = 0;
    if (motion.matches) schedule();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
      Object.assign(eased, pointer);
      draw();
    }
  }

  function contextLost(event: Event) {
    event.preventDefault();
    lost = true;
    if (host) delete host.dataset.rendered;
  }

  function contextRestored() {
    lost = false;
    resize();
    if (model && host) host.dataset.rendered = '';
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    } else {
      draw();
      schedule();
    }
  });
  observer.observe(host);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  host.addEventListener('pointermove', move, { passive: true });
  host.addEventListener('pointerleave', center);
  canvas.addEventListener('webglcontextlost', contextLost);
  canvas.addEventListener('webglcontextrestored', contextRestored);
  motion.addEventListener('change', center);
  resize();

  const modelUrl = new URL('./models/jupiter.glb', document.baseURI).href;
  void new GLTFLoader().loadAsync(modelUrl).then(({ scene: loaded }) => {
    if (disposed) {
      disposeModel(loaded);
      return;
    }
    const bounds = new Box3().setFromObject(loaded);
    const centerOffset = bounds.getCenter(new Vector3());
    const diameter = bounds.getSize(new Vector3()).x;
    loaded.position.sub(centerOffset);
    loaded.scale.setScalar(3.24 / diameter);
    loaded.position.multiplyScalar(3.24 / diameter);
    loaded.traverse(object => {
      if (object instanceof Mesh && !Array.isArray(object.material)) {
        const source = object.material as MeshStandardMaterial;
        texture = source.map;
        object.material = new MeshStandardMaterial({ map: texture, roughness: .84, color: new Color('#ffdfc4') });
        source.dispose();
      }
    });
    model = loaded;
    giant.add(model);
    draw();
    if (!lost) host.dataset.rendered = '';
  }).catch(() => {
    delete host.dataset.rendered;
  });

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    resizeObserver.disconnect();
    host.removeEventListener('pointermove', move);
    host.removeEventListener('pointerleave', center);
    motion.removeEventListener('change', center);
    canvas.removeEventListener('webglcontextlost', contextLost);
    canvas.removeEventListener('webglcontextrestored', contextRestored);
    if (model) disposeModel(model, texture);
    texture?.dispose();
    moonGeometry.dispose();
    coolMaterial.dispose();
    rustMaterial.dispose();
    for (const orbit of [outerOrbit, innerOrbit]) {
      orbit.geometry.dispose();
      (orbit.material as LineBasicMaterial).dispose();
    }
    renderer.dispose();
    delete host.dataset.rendered;
  };
}
