// Horror layer for the lab: a fear meter saved between sessions, the shadow monster and its glimpses, its step sound, the electrical panel, and the vents.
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
  const pivot = new THREE.Group();
  group.add(pivot);
  const flesh = new THREE.MeshStandardMaterial({ color: 0x0b0b0e, roughness: 0.95 });
  const pale = new THREE.MeshStandardMaterial({ color: 0x2a2a30, roughness: 0.8 });
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 1.1, 8), flesh);
  torso.position.set(0, 1.5, 0.05);
  torso.rotation.x = 0.3;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), pale);
  head.scale.set(0.85, 1.15, 0.9);
  head.position.set(0, 2.3, 0.3);
  pivot.add(torso, head);
  const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0xff2a2a });
  for (const side of [-0.08, 0.08]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), eyeMaterial);
    eye.position.set(side, 2.34, 0.5);
    pivot.add(eye);
  }
  // Each limb pivots at its joint, so the arms and legs swing when it walks.
  const makeLimb = (x, y, length, radius) => {
    const joint = new THREE.Group();
    joint.position.set(x, y, 0);
    const limb = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.7, radius, length, 6), flesh);
    limb.position.y = -length / 2;
    joint.add(limb);
    pivot.add(joint);
    return joint;
  };
  const arms = [makeLimb(-0.26, 1.9, 1.3, 0.07), makeLimb(0.26, 1.9, 1.3, 0.07)];
  const legs = [makeLimb(-0.13, 1.0, 1.0, 0.09), makeLimb(0.13, 1.0, 1.0, 0.09)];
  group.visible = false;
  scene.add(group);

  let emerged = false;
  let stepDistance = 0;
  let glimpseLeft = 0;
  let walkPhase = 0;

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
      glimpseLeft = 0;
      group.visible = false;
    },
    // A brief sighting: the figure shows at a spot for a moment, then slips away. Does nothing once it has emerged.
    glimpse(x, z, seconds) {
      if (emerged) return;
      group.position.set(x, 0, z);
      group.visible = true;
      glimpseLeft = seconds;
    },
    // Moves toward (targetX, targetZ) around solid obstacles. Calls onStep every STEP_DISTANCE units travelled.
    update(dt, targetX, targetZ, solids, onStep) {
      if (!emerged) {
        if (glimpseLeft > 0) {
          glimpseLeft -= dt;
          if (glimpseLeft <= 0) group.visible = false;
        }
        return;
      }
      const { x, z } = group.position;
      const dx = targetX - x;
      const dz = targetZ - z;
      const dist = Math.hypot(dx, dz);
      const step = Math.min(dist, MONSTER_SPEED * dt);
      const nx = x + (dx / dist) * step;
      const nz = z + (dz / dist) * step;
      const moveX = dist < 0.01 || blockedBy(solids, nx, z, 0.6) ? x : nx;
      const moveZ = dist < 0.01 || blockedBy(solids, moveX, nz, 0.6) ? z : nz;
      const moved = Math.hypot(moveX - x, moveZ - z);
      stepDistance += moved;
      group.position.set(moveX, 0, moveZ);
      if (dist > 0.01) group.rotation.y = Math.atan2(dx, dz);
      walkPhase += dt * (moved > 0 ? 9 : 2);
      const swing = moved > 0 ? 0.7 : 0.05;
      legs[0].rotation.x = Math.sin(walkPhase) * swing;
      legs[1].rotation.x = -Math.sin(walkPhase) * swing;
      arms[0].rotation.x = -0.5 + Math.sin(walkPhase) * swing * 0.6;
      arms[1].rotation.x = -0.5 - Math.sin(walkPhase) * swing * 0.6;
      pivot.position.y = Math.sin(walkPhase * 0.5) * 0.03;
      if (stepDistance >= STEP_DISTANCE) {
        stepDistance = 0;
        onStep?.();
      }
    },
  };
}

// A grey wall panel with status lamps. The lamps turn red and spit sparks when the power is cut.
export function addElectricalPanel(THREE, scene, x, z, rotationY) {
  const group = new THREE.Group();
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 1.4, 0.15),
    new THREE.MeshStandardMaterial({ color: 0x3a3f48, roughness: 0.5, metalness: 0.6 }),
  );
  box.position.y = 1.6;
  group.add(box);
  const lamps = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      const material = new THREE.MeshBasicMaterial({ color: 0x30ff70 });
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 5), material);
      lamp.position.set(-0.3 + col * 0.2, 1.9 - row * 0.3, 0.09);
      group.add(lamp);
      lamps.push(material);
    }
  }
  group.position.set(x, 0, z);
  group.rotation.y = rotationY;
  scene.add(group);
  return {
    group,
    update(powerOut) {
      for (const material of lamps) {
        material.color.setHex(powerOut ? (Math.random() < 0.5 ? 0xff3030 : 0x2a0808) : 0x30ff70);
      }
    },
  };
}

// Wall vents with fans. Fans spin up with the power and wind down slowly when it is cut.
export function addVentGrilles(THREE, scene, spots) {
  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x1c2026, roughness: 0.7, metalness: 0.4 });
  const bladeMaterial = new THREE.MeshStandardMaterial({ color: 0x59616c, roughness: 0.6, metalness: 0.5 });
  const group = new THREE.Group();
  const fans = spots.map(([x, y, z]) => {
    const vent = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 0.08), frameMaterial);
    const fan = new THREE.Group();
    for (let i = 0; i < 4; i += 1) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.02), bladeMaterial);
      blade.position.y = 0.18;
      const arm = new THREE.Group();
      arm.rotation.z = (i * Math.PI) / 2;
      arm.add(blade);
      fan.add(arm);
    }
    fan.position.z = 0.05;
    vent.add(frame, fan);
    vent.position.set(x, y, z);
    group.add(vent);
    return { fan, speed: 0 };
  });
  scene.add(group);
  return {
    group,
    update(dt, running) {
      for (const entry of fans) {
        const target = running ? 14 : 0;
        entry.speed += (target - entry.speed) * Math.min(1, dt * (running ? 2 : 0.8));
        entry.fan.rotation.z += entry.speed * dt;
      }
    },
  };
}

// A jointed crawler that skitters along the vent wall. It only shows itself while the power is out.
export function createCrawler(THREE, scene, fromX, toX, y, z) {
  const material = new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: 0.9, metalness: 0.1 });
  const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0xff2a2a, emissive: 0xff2a2a, emissiveIntensity: 2 });
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 10), material);
  body.scale.set(1, 0.7, 1.3);
  group.add(body);
  for (const sx of [-0.12, 0.12]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), eyeMaterial);
    eye.position.set(sx, 0.12, 0.42);
    group.add(eye);
  }
  const legs = [];
  for (let i = 0; i < 8; i += 1) {
    const side = i < 4 ? -1 : 1;
    const pivot = new THREE.Group();
    pivot.position.set(0, 0, (i % 4) * 0.2 - 0.3);
    pivot.rotation.y = side * (0.6 + (i % 4) * 0.2);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.9, 5), material);
    leg.position.x = side * 0.45;
    leg.rotation.z = side * 0.9;
    pivot.add(leg);
    group.add(pivot);
    legs.push(pivot);
  }
  group.position.set(fromX, y, z);
  group.visible = false;
  scene.add(group);
  let direction = 1;
  let phase = 0;
  return {
    group,
    update(dt, powerOut) {
      group.visible = powerOut;
      if (!powerOut) return;
      const speed = 2.4;
      group.position.x += direction * speed * dt;
      if (group.position.x > toX) direction = -1;
      if (group.position.x < fromX) direction = 1;
      group.rotation.y = direction > 0 ? 0 : Math.PI;
      phase += dt * 14;
      legs.forEach((leg, i) => {
        leg.rotation.y = (i < 4 ? -1 : 1) * (0.6 + (i % 4) * 0.2) + Math.sin(phase + i) * 0.25;
      });
      group.position.y = y + Math.abs(Math.sin(phase)) * 0.05;
    },
    dispose() {
      scene.remove(group);
    },
  };
}

export function fearTick(fear, dt) {
  return Math.min(1, fear + dt * FEAR_PER_SECOND);
}

export const OUTAGE_FEAR = FEAR_PER_OUTAGE;
