import { asphaltTexture } from "../textures.js";

// Racer 3D: a closed track with rings to collect and three laps to finish.
export const racer = {
  id: "racer-3d",
  title: "Racer 3D",
  category: "Racing",
  tag: "Steer around the loop, grab every ring, and finish three laps.",
  create(kit) {
    const { THREE, scene, camera, keys, hud } = kit;
    kit.addGround(260, 0x0d2a1a);

    const points = [];
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const radius = 34 + Math.sin(angle * 3) * 8;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, 0.3, Math.sin(angle) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);

    const asphalt = asphaltTexture(THREE, 12);
    const road = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 300, 3.2, 10, true),
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: asphalt, roughness: 0.75, metalness: 0.05 })
    );
    road.scale.y = 0.08;
    road.receiveShadow = true;
    scene.add(road);

    const kerbMaterial = new THREE.MeshStandardMaterial({ color: 0xff3b3b, emissive: 0x330000, roughness: 0.5 });
    for (let i = 0; i < 60; i++) {
      const t = i / 60;
      const pos = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t);
      const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
      for (const sign of [-1, 1]) {
        const kerb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 1.2), kerbMaterial);
        kerb.position.copy(pos).addScaledVector(side, sign * 3.5);
        kerb.position.y = 0.06;
        kerb.lookAt(kerb.position.clone().add(tangent));
        scene.add(kerb);
      }
    }

    const rings = [];
    const ringMaterial = new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffd23f, emissiveIntensity: 0.6, metalness: 0.5, roughness: 0.25 });
    for (let i = 0; i < 24; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.15, 8, 24), ringMaterial);
      ring.position.copy(curve.getPointAt(i / 24)).add(new THREE.Vector3(0, 1.2, 0));
      ring.lookAt(ring.position.clone().add(curve.getTangentAt(i / 24)));
      ring.castShadow = true;
      scene.add(ring);
      rings.push({ mesh: ring, taken: false });
    }

    // Car: a lower body, a glass cabin, and four wheels. Its nose points along local -Z.
    const car = new THREE.Group();
    const paint = new THREE.MeshStandardMaterial({ color: 0xff3b6b, metalness: 0.5, roughness: 0.25 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x0a1020, metalness: 0.9, roughness: 0.05 });
    const tyre = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 2.6), paint);
    chassis.position.y = 0.5;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.42, 1.2), glass);
    cabin.position.set(0, 0.92, 0.1);
    car.add(chassis, cabin);
    for (const [x, z] of [[-0.8, -0.9], [0.8, -0.9], [-0.8, 0.9], [0.8, 0.9]]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.3, 14), tyre);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, 0.34, z);
      wheel.castShadow = true;
      car.add(wheel);
    }
    car.traverse((object) => {
      if (object.isMesh) object.castShadow = true;
    });
    scene.add(car);

    const length = curve.getLength();
    const state = { progress: 0, lateral: 0, speed: 0, ringsTaken: 0, lap: 0, lapStart: 0, finished: false, bestLap: 0 };

    function placeCar() {
      const t = ((state.progress % 1) + 1) % 1;
      const pos = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t);
      const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
      car.position.copy(pos).addScaledVector(side, state.lateral);
      car.position.y = 0.3;
      car.lookAt(car.position.clone().add(tangent));
    }

    return {
      update(dt, elapsed) {
        if (!state.finished) {
          const accel = keys.has("KeyW") || keys.has("ArrowUp") ? 22 : keys.has("KeyS") || keys.has("ArrowDown") ? -14 : 0;
          state.speed = THREE.MathUtils.clamp(state.speed + accel * dt - state.speed * 0.4 * dt, -6, 34);
          const steer = (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) - (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0);
          state.lateral = THREE.MathUtils.clamp(state.lateral + steer * dt * 9, -2.4, 2.4);

          const before = state.progress;
          state.progress += (state.speed * dt) / length;
          if (Math.floor(state.progress) > Math.floor(before)) {
            state.lap += 1;
            const lapTime = elapsed - state.lapStart;
            state.bestLap = state.bestLap === 0 ? lapTime : Math.min(state.bestLap, lapTime);
            state.lapStart = elapsed;
            if (state.lap >= 3) state.finished = true;
          }
        } else {
          state.speed = Math.max(0, state.speed - 10 * dt);
          state.progress += (state.speed * dt) / length;
        }
        placeCar();

        rings.forEach((ring) => {
          ring.mesh.rotation.z += dt * 2;
          if (!ring.taken && ring.mesh.position.distanceTo(car.position) < 2.2) {
            ring.taken = true;
            ring.mesh.visible = false;
            state.ringsTaken += 1;
          }
        });

        const kmh = Math.round(Math.abs(state.speed) * 9);
        const status = state.finished ? "FINISHED" : `Lap ${state.lap + 1}/3`;
        const best = state.bestLap ? ` · Best ${state.bestLap.toFixed(1)}s` : "";
        hud.textContent = `Racer 3D · ${status} · Rings ${state.ringsTaken}/24 · ${kmh} km/h${best}`;

        const forward = car.getWorldDirection(new THREE.Vector3());
        const behind = car.position.clone().add(new THREE.Vector3(0, 6, 0)).addScaledVector(forward, -12);
        camera.position.lerp(behind, Math.min(1, dt * 5));
        camera.lookAt(car.position.clone().add(new THREE.Vector3(0, 1, 0)));
      }
    };
  }
};
