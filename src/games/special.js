import { asphaltTexture } from "../textures.js";

// Racer 3D: a large closed track with rings to collect and three laps to finish.
const RING_COUNT = 40;
const KERB_COUNT = 160;

export const racer = {
  id: "racer-3d",
  title: "Racer 3D",
  category: "Racing",
  tag: "Race a big loop across the map, grab every ring, and finish three laps.",
  create(kit) {
    const { THREE, scene, camera, keys, hud } = kit;
    kit.addGround(760, 0x0d2a1a);
    camera.far = 700;
    camera.updateProjectionMatrix();
    scene.fog.near = 120;
    scene.fog.far = 460;

    const points = [];
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * Math.PI * 2;
      const radius = 135 + Math.sin(angle * 3) * 26 + Math.sin(angle * 5) * 9;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, 0.3, Math.sin(angle) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);

    const asphalt = asphaltTexture(THREE, 40);
    const road = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 1400, 3.6, 10, true),
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: asphalt, roughness: 0.75, metalness: 0.05 })
    );
    road.scale.y = 0.08;
    road.receiveShadow = true;
    scene.add(road);

    const kerbMaterial = new THREE.MeshStandardMaterial({ color: 0xff3b3b, emissive: 0x330000, roughness: 0.5 });
    for (let i = 0; i < KERB_COUNT; i++) {
      const t = i / KERB_COUNT;
      const pos = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t);
      const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
      for (const sign of [-1, 1]) {
        const kerb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 1.2), kerbMaterial);
        kerb.position.copy(pos).addScaledVector(side, sign * 3.9);
        kerb.position.y = 0.06;
        kerb.lookAt(kerb.position.clone().add(tangent));
        scene.add(kerb);
      }
    }

    const rings = [];
    const ringMaterial = new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffd23f, emissiveIntensity: 0.6, metalness: 0.5, roughness: 0.25 });
    for (let i = 0; i < RING_COUNT; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.15, 8, 24), ringMaterial);
      ring.position.copy(curve.getPointAt(i / RING_COUNT)).add(new THREE.Vector3(0, 1.2, 0));
      ring.lookAt(ring.position.clone().add(curve.getTangentAt(i / RING_COUNT)));
      ring.castShadow = true;
      scene.add(ring);
      rings.push({ mesh: ring, taken: false });
    }

    // Car: an extruded side profile with a rounded nose, a glass cabin, lights, and four rimmed wheels.
    // Local y=0 is the road surface. The nose points along local -Z.
    const car = new THREE.Group();
    const paint = new THREE.MeshStandardMaterial({ color: 0xff3b6b, metalness: 0.55, roughness: 0.22 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x0a1020, metalness: 0.9, roughness: 0.05 });
    const tyre = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    const rim = new THREE.MeshStandardMaterial({ color: 0xc8ccd4, metalness: 0.9, roughness: 0.3 });
    const lampOn = new THREE.MeshStandardMaterial({ color: 0xfff6d0, emissive: 0xfff0b0, emissiveIntensity: 1.2 });
    const lampOff = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1010, emissiveIntensity: 0.8 });

    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.25, 0.3);
    bodyShape.lineTo(2.25, 0.3);
    bodyShape.quadraticCurveTo(2.5, 0.55, 2.2, 0.85);
    bodyShape.lineTo(-2.2, 0.85);
    bodyShape.quadraticCurveTo(-2.45, 0.55, -2.25, 0.3);
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, { depth: 1.7, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 3 });
    bodyGeo.translate(0, 0, -0.85);
    bodyGeo.rotateY(Math.PI / 2);
    const body = new THREE.Mesh(bodyGeo, paint);
    car.add(body);

    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-1.1, 0.8);
    cabinShape.lineTo(1.0, 0.8);
    cabinShape.lineTo(0.5, 1.32);
    cabinShape.lineTo(-0.75, 1.32);
    cabinShape.closePath();
    const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, { depth: 1.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
    cabinGeo.translate(0, 0, -0.65);
    cabinGeo.rotateY(Math.PI / 2);
    car.add(new THREE.Mesh(cabinGeo, glass));

    for (const x of [-0.6, 0.6]) {
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.05), lampOn);
      head.position.set(x, 0.72, -2.26);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.05), lampOff);
      tail.position.set(x, 0.72, 2.26);
      car.add(head, tail);
    }

    for (const [x, z] of [[-0.98, -1.0], [0.98, -1.0], [-0.98, 1.0], [0.98, 1.0]]) {
      const wheel = new THREE.Group();
      const tread = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.34, 18), tyre);
      tread.rotation.z = Math.PI / 2;
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.36, 12), rim);
      hub.rotation.z = Math.PI / 2;
      wheel.add(tread, hub);
      wheel.position.set(x, 0.36, z);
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
      car.position.y = 0.56;
      car.lookAt(car.position.clone().add(tangent));
    }

    return {
      update(dt, elapsed) {
        if (!state.finished) {
          const accel = keys.has("KeyW") || keys.has("ArrowUp") ? 22 : keys.has("KeyS") || keys.has("ArrowDown") ? -14 : 0;
          state.speed = THREE.MathUtils.clamp(state.speed + accel * dt - state.speed * 0.4 * dt, -6, 44);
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
        hud.textContent = `Racer 3D · ${status} · Rings ${state.ringsTaken}/${RING_COUNT} · ${kmh} km/h${best}`;

        const forward = car.getWorldDirection(new THREE.Vector3());
        const behind = car.position.clone().add(new THREE.Vector3(0, 6, 0)).addScaledVector(forward, -12);
        camera.position.lerp(behind, Math.min(1, dt * 5));
        camera.lookAt(car.position.clone().add(new THREE.Vector3(0, 1, 0)));
      }
    };
  }
};
