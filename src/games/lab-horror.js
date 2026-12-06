// Horror layer for the lab: a fear meter saved between sessions, the shadow monster, its step sound, and floor stains.
import { blockedBy } from "./lab-nav.js";

const FEAR_KEY = "pavin-lab-fear";
const FEAR_PER_SECOND = 1 / 5400;
const FEAR_PER_OUTAGE = 0.05;
const MONSTER_SPEED = 1.6;
const STEP_DISTANCE = 1.5;

export function loadFear(storage = globalThis.localStorage) {
  const value = Number(storage?.getItem(FEAR_KEY));
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
}

export function saveFear(value, storage = globalThis.localStorage) {
  storage?.setItem(FEAR_KEY, String(Math.min(1, Math.max(0, value))));
}

// Creates a short synthesized tick for each monster step. Returns a no-op when Web Audio is unavailable.
export function createStepSound() {
  const AudioCtor = globalThis.AudioContext || globalThis.webkitAudioContext;
  let ctx = null;
  return () => {
    if (!AudioCtor) return;
    if (!ctx) ctx = new AudioCtor();
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 70 + Math.random() * 25;
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  };
}

export function createMonster(THREE, scene) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.5, 2.2, 10),
    new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 }),
  );
  body.position.y = 1.1;
  const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0xff2a2a });
  for (const side of [-0.12, 0.12]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), eyeMaterial);
    eye.position.set(side, 2.45, 0.3);
    group.add(eye);
  }
  group.add(body);
  group.visible = false;
  scene.add(group);

  let emerged = false;
  let stepDistance = 0;

  return {
    group,
    get emerged() {
      return emerged;
    },
    emerge(x, z) {
      emerged = true;
      group.position.set(x, 0, z);
      group.visible = true;
    },
    hide() {
      emerged = false;
      group.visible = false;
    },
    // Moves toward (targetX, targetZ) around solid obstacles. Calls onStep every STEP_DISTANCE units travelled.
    update(dt, targetX, targetZ, solids, onStep) {
      if (!emerged) return;
      const { x, z } = group.position;
      const dx = targetX - x;
      const dz = targetZ - z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.01) return;
      const step = Math.min(dist, MONSTER_SPEED * dt);
      const nx = x + (dx / dist) * step;
      const nz = z + (dz / dist) * step;
      const moveX = blockedBy(solids, nx, z, 0.6) ? x : nx;
      const moveZ = blockedBy(solids, moveX, nz, 0.6) ? z : nz;
      stepDistance += Math.hypot(moveX - x, moveZ - z);
      group.position.set(moveX, 0, moveZ);
      group.rotation.y = Math.atan2(dx, dz);
      if (stepDistance >= STEP_DISTANCE) {
        stepDistance = 0;
        onStep?.();
      }
    },
  };
}

// Dark stains on the floor give the friendly station a used, bloody look. They sit at y=0.01 above the floor.
export function addFloorStains(THREE, scene, spots) {
  const material = new THREE.MeshBasicMaterial({ color: 0x2a0a0a, transparent: true, opacity: 0.85 });
  const geometry = new THREE.CircleGeometry(0.7, 14);
  for (const [x, z, scale] of spots) {
    const stain = new THREE.Mesh(geometry, material);
    stain.rotation.x = -Math.PI / 2;
    stain.position.set(x, 0.01, z);
    stain.scale.setScalar(scale);
    scene.add(stain);
  }
}

export function fearTick(fear, dt) {
  return Math.min(1, fear + dt * FEAR_PER_SECOND);
}

export const OUTAGE_FEAR = FEAR_PER_OUTAGE;
