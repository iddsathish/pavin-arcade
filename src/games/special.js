// Racer 3D: a closed track with rings to collect and laps to finish.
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
    const road = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 300, 3.2, 8, true),
      new THREE.MeshStandardMaterial({ color: 0x2a2f3a, roughness: 0.8 })
    );
    road.scale.y = 0.08;
    road.receiveShadow = true;
    scene.add(road);

    const rings = [];
    const ringMaterial = new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffd23f, emissiveIntensity: 0.6 });
    for (let i = 0; i < 24; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.15, 8, 20), ringMaterial);
      ring.position.copy(curve.getPointAt(i / 24)).add(new THREE.Vector3(0, 1.2, 0));
      ring.lookAt(ring.position.clone().add(curve.getTangentAt(i / 24)));
      scene.add(ring);
      rings.push({ mesh: ring, taken: false });
    }

    const car = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.5, 2.4),
      new THREE.MeshStandardMaterial({ color: 0xff3b6b, metalness: 0.4, roughness: 0.3 })
    );
    body.position.y = 0.5;
    body.castShadow = true;
    car.add(body);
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

// Basics: a gentle first game to learn movement and collecting.
export const basics = {
  id: "basics",
  title: "Basics",
  category: "Starter",
  tag: "Walk with WASD or arrow keys and collect all 10 gems.",
  create(kit) {
    const { THREE, scene, camera, keys, hud } = kit;
    kit.addGround(40, 0x1c2140);

    const player = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshStandardMaterial({ color: 0x3bd1ff })
    );
    player.position.y = 0.5;
    player.castShadow = true;
    scene.add(player);

    const gemMaterial = new THREE.MeshStandardMaterial({ color: 0xff7ad9, emissive: 0xff7ad9, emissiveIntensity: 0.5 });
    const gems = [];
    for (let i = 0; i < 10; i++) {
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.45), gemMaterial);
      gem.position.set((Math.random() - 0.5) * 30, 0.8, (Math.random() - 0.5) * 30);
      scene.add(gem);
      gems.push(gem);
    }

    let collected = 0;
    return {
      update(dt, elapsed) {
        const dir = new THREE.Vector3(
          (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) - (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0),
          0,
          (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) - (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0)
        );
        if (dir.lengthSq() > 0) {
          dir.normalize();
          player.position.addScaledVector(dir, dt * 7);
          player.position.x = THREE.MathUtils.clamp(player.position.x, -19, 19);
          player.position.z = THREE.MathUtils.clamp(player.position.z, -19, 19);
          player.rotation.y = Math.atan2(dir.x, dir.z);
        }
        gems.forEach((gem) => {
          gem.rotation.y += dt * 2;
          if (gem.visible && gem.position.distanceTo(player.position) < 1.2) {
            gem.visible = false;
            collected += 1;
          }
        });
        camera.position.lerp(player.position.clone().add(new THREE.Vector3(0, 9, 13)), Math.min(1, dt * 4));
        camera.lookAt(player.position);
        hud.textContent = collected === gems.length
          ? `Basics · All ${gems.length} gems in ${elapsed.toFixed(1)}s`
          : `Basics · Gems ${collected}/${gems.length} · ${elapsed.toFixed(0)}s`;
      }
    };
  }
};
