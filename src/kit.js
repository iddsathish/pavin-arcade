import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { groundTexture, skyTexture } from "./textures.js";

// Shared scene setup for every 3D game: renderer, lights, camera, keyboard, and a HUD line.
export function createKit(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = skyTexture(THREE, 0x02030a, 0x142040, 0x2a1640);
  scene.fog = new THREE.Fog(0x142040, 60, 180);

  // Image-based light from a studio room gives soft, realistic reflections on every material.
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 400);
  camera.position.set(0, 12, 18);

  scene.add(new THREE.HemisphereLight(0xbfd8ff, 0x1a1030, 0.6));
  const sun = new THREE.DirectionalLight(0xfff1dd, 2.2);
  sun.position.set(20, 30, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -40;
  sun.shadow.camera.right = 40;
  sun.shadow.camera.top = 40;
  sun.shadow.camera.bottom = -40;
  sun.shadow.bias = -0.0005;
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
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: groundTexture(THREE, color, size / 4), roughness: 0.85, metalness: 0.05 })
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
    scene.traverse((object) => {
      object.geometry?.dispose();
      for (const material of [].concat(object.material ?? [])) {
        for (const value of Object.values(material ?? {})) {
          if (value?.isTexture) value.dispose();
        }
        material?.dispose();
      }
    });
    scene.background?.dispose?.();
    scene.environment?.dispose?.();
    renderer.dispose();
    // Browsers cap live WebGL contexts; releasing this one keeps the next game (e.g. the embedded Universe Crazy) from losing its own.
    renderer.forceContextLoss();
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
