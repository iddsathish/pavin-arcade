import * as THREE from "three";

// Shared scene setup for every 3D game: renderer, lights, camera, keyboard, and a HUD line.
export function createKit(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050714);
  scene.fog = new THREE.Fog(0x050714, 70, 190);

  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 400);
  camera.position.set(0, 12, 18);

  scene.add(new THREE.HemisphereLight(0xbfd8ff, 0x1a1030, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(20, 30, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  const keys = new Set();
  const onDown = (event) => keys.add(event.code);
  const onUp = (event) => keys.delete(event.code);
  window.addEventListener("keydown", onDown);
  window.addEventListener("keyup", onUp);

  const hud = document.createElement("div");
  hud.className = "game-hud";
  host.append(hud);

  const resize = () => {
    const width = host.clientWidth || 1;
    const height = host.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  function addGround(size, color) {
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(size, size),
      new THREE.MeshStandardMaterial({ color, roughness: 0.9 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
    return ground;
  }

  function dispose() {
    observer.disconnect();
    window.removeEventListener("keydown", onDown);
    window.removeEventListener("keyup", onUp);
    renderer.dispose();
    renderer.domElement.remove();
    hud.remove();
  }

  return { THREE, scene, camera, renderer, keys, hud, addGround, dispose };
}

// Runs a game definition inside a host element. Returns a stop function.
export function runGame(definition, host) {
  const kit = createKit(host);
  const instance = definition.create(kit);
  const clock = new kit.THREE.Clock();
  let elapsed = 0;
  let frameId = 0;

  const tick = () => {
    const dt = Math.min(clock.getDelta(), 0.05);
    elapsed += dt;
    instance.update(dt, elapsed);
    kit.renderer.render(kit.scene, kit.camera);
    frameId = requestAnimationFrame(tick);
  };
  tick();

  return () => {
    cancelAnimationFrame(frameId);
    instance.dispose?.();
    kit.dispose();
  };
}
