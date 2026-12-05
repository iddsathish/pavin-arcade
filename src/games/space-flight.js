// Free flight through an endless void. Space is split into cells; each cell deterministically holds planets,
// suns, and rocks, so the universe never ends. Cells near the ship are built and far ones are dropped.
// The ship stays at the origin and the world moves around it, which keeps float precision stable far from home.

const CELL = 600;
const LOAD_RADIUS = 2;
const KEEP_RADIUS = 3;
const STAR_COUNT = 2200;
const STAR_SPAN = 800;
const MAX_SPEED = 260;
const THRUST = 60;
const VERTICAL_THRUST = 30;
const AUTOPILOT_LOOKAHEAD = 220;
const PLANET_COLORS = [0xc98b5a, 0x4f7cc9, 0x9fb36a, 0xb9a6d6, 0xd9695a, 0x6fb8b0];

// A cheap integer hash, so the same cell always produces the same planets.
function rnd(x, y, z, k) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 2147483647) ^ Math.imul(k + 1, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

// autopilot lets a robot pilot fly: it cruises, steers away from solid bodies, and yields to any movement key.
export function spaceFlightDefinition(onReturn, { autopilot = false } = {}) {
  return {
    title: "Deep Space Flight",
    create(kit) {
      const { THREE, scene, camera, keys, hud } = kit;
      let clock = 0;
      scene.background = new THREE.Color(0x000004);
      camera.far = 4000;
      camera.updateProjectionMatrix();

      scene.add(new THREE.AmbientLight(0x304060, 0.55));
      const sun = new THREE.DirectionalLight(0xfff3d6, 1.7);
      sun.position.set(1, 0.6, 0.4);
      scene.add(sun);

      const hullMat = new THREE.MeshStandardMaterial({ color: 0xbfd6e6, metalness: 0.6, roughness: 0.35 });
      const trimMat = new THREE.MeshStandardMaterial({ color: 0x00c8e0, emissive: 0x00c8e0, emissiveIntensity: 1.5 });
      const ship = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3.2, 12), hullMat);
      hull.rotation.x = -Math.PI / 2;
      hull.position.z = -1.6;
      const wings = new THREE.Mesh(new THREE.BoxGeometry(4, 0.12, 1.2), hullMat);
      wings.position.set(0, 0, 0.4);
      const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 0.8, 12), hullMat);
      engine.rotation.x = Math.PI / 2;
      engine.position.z = 0.7;
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 8), trimMat);
      glow.position.z = 1.2;
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.9), trimMat);
      canopy.position.set(0, 0.35, -1.2);
      ship.add(hull, wings, engine, glow, canopy);
      scene.add(ship);

      // Shared geometry and materials keep the many bodies cheap to draw.
      const sphereGeo = new THREE.SphereGeometry(1, 36, 22);
      const rockGeo = new THREE.DodecahedronGeometry(1, 0);
      const ringGeo = new THREE.RingGeometry(1.45, 2.3, 64);
      const palette = PLANET_COLORS.map(
        (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.05 })
      );
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xd8c8a0, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
      const rockMat = new THREE.MeshStandardMaterial({ color: 0x6d6a66, roughness: 1 });
      const sunMat = new THREE.MeshBasicMaterial({ color: 0xffd28a });
      const haloMat = new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.16, depthWrite: false });

      const starBase = new Float32Array(STAR_COUNT * 3);
      for (let i = 0; i < STAR_COUNT; i++) {
        starBase[i * 3] = (rnd(i, 1, 0, 0) * 2 - 1) * 400;
        starBase[i * 3 + 1] = (rnd(i, 2, 0, 0) * 2 - 1) * 400;
        starBase[i * 3 + 2] = (rnd(i, 3, 0, 0) * 2 - 1) * 400;
      }
      const starPos = new Float32Array(STAR_COUNT * 3);
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
      const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6 }));
      stars.frustumCulled = false;
      scene.add(stars);

      // Each chunk owns its bodies: { mesh, x, y, z, r, solid }. World coordinates are fixed.
      const chunks = new Map();

      function buildBodies(cx, cy, cz) {
        const out = [];
        const ox = cx * CELL;
        const oy = cy * CELL;
        const oz = cz * CELL;
        const place = (k) => ({
          x: ox + rnd(cx, cy, cz, k) * CELL,
          y: oy + rnd(cx, cy, cz, k + 1) * CELL,
          z: oz + rnd(cx, cy, cz, k + 2) * CELL,
        });

        if (rnd(cx, cy, cz, 0) < 0.5) {
          const p = place(3);
          const r = 25 + rnd(cx, cy, cz, 6) * 55;
          if (rnd(cx, cy, cz, 7) < 0.1) {
            const core = new THREE.Mesh(sphereGeo, sunMat);
            const halo = new THREE.Mesh(sphereGeo, haloMat);
            const sunR = 40 + rnd(cx, cy, cz, 8) * 40;
            core.scale.setScalar(sunR);
            halo.scale.setScalar(sunR * 1.6);
            out.push({ mesh: core, ...p, r: sunR, solid: true }, { mesh: halo, ...p, r: sunR * 1.6, solid: false });
          } else {
            const mesh = new THREE.Mesh(sphereGeo, palette[Math.floor(rnd(cx, cy, cz, 9) * palette.length)]);
            mesh.scale.setScalar(r);
            if (rnd(cx, cy, cz, 10) < 0.4) {
              const ring = new THREE.Mesh(ringGeo, ringMat);
              ring.rotation.x = 1.2;
              mesh.add(ring);
            }
            out.push({ mesh, ...p, r, solid: true });
          }
        }

        for (let k = 0; k < 3; k++) {
          if (rnd(cx, cy, cz, 20 + k * 5) < 0.4) {
            const p = place(21 + k * 5);
            const r = 1 + rnd(cx, cy, cz, 24 + k * 5) * 3;
            const mesh = new THREE.Mesh(rockGeo, rockMat);
            mesh.scale.setScalar(r);
            out.push({ mesh, ...p, r, solid: true });
          }
        }
        return out;
      }

      function loadAround(cx, cy, cz) {
        for (let dx = -LOAD_RADIUS; dx <= LOAD_RADIUS; dx++) {
          for (let dy = -LOAD_RADIUS; dy <= LOAD_RADIUS; dy++) {
            for (let dz = -LOAD_RADIUS; dz <= LOAD_RADIUS; dz++) {
              const x = cx + dx;
              const y = cy + dy;
              const z = cz + dz;
              const key = `${x},${y},${z}`;
              if (chunks.has(key)) continue;
              const bodies = buildBodies(x, y, z);
              for (const body of bodies) scene.add(body.mesh);
              chunks.set(key, { x, y, z, bodies });
            }
          }
        }
        for (const [key, chunk] of chunks) {
          if (Math.max(Math.abs(chunk.x - cx), Math.abs(chunk.y - cy), Math.abs(chunk.z - cz)) > KEEP_RADIUS) {
            for (const body of chunk.bodies) scene.remove(body.mesh);
            chunks.delete(key);
          }
        }
      }

      // Ship state uses world coordinates. Yaw turns the whole ship; pitch tilts the nose.
      const state = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0 };
      const quat = new THREE.Quaternion();
      const euler = new THREE.Euler(0, 0, 0, "YXZ");
      const forward = new THREE.Vector3();
      const up = new THREE.Vector3();
      const offset = new THREE.Vector3();
      let leaving = false;

      function collide(body) {
        const dx = state.x - body.x;
        const dy = state.y - body.y;
        const dz = state.z - body.z;
        const dist = Math.hypot(dx, dy, dz);
        const minDist = body.r + 2.5;
        if (dist >= minDist || dist === 0) return;
        const nx = dx / dist;
        const ny = dy / dist;
        const nz = dz / dist;
        state.x = body.x + nx * minDist;
        state.y = body.y + ny * minDist;
        state.z = body.z + nz * minDist;
        const into = state.vx * nx + state.vy * ny + state.vz * nz;
        if (into < 0) {
          state.vx -= 1.6 * into * nx;
          state.vy -= 1.6 * into * ny;
          state.vz -= 1.6 * into * nz;
        }
      }

      // Yaw increases to turn left. A body on the right of the nose pushes the ship left, and the reverse.
      function steerAutopilot(dt) {
        const sin = Math.sin(state.yaw);
        const cos = Math.cos(state.yaw);
        let turn = 0.25 * Math.sin(clock * 0.35);
        let nearest = AUTOPILOT_LOOKAHEAD;
        for (const chunk of chunks.values()) {
          for (const body of chunk.bodies) {
            if (!body.solid) continue;
            const rx = body.x - state.x;
            const rz = body.z - state.z;
            const ry = body.y - state.y;
            const ahead = -sin * rx - cos * rz;
            const distance = Math.hypot(rx, ry, rz);
            if (ahead <= 0 || distance > nearest) continue;
            const lateral = cos * rx - sin * rz;
            if (Math.abs(lateral) > body.r * 2.5) continue;
            nearest = distance;
            turn = Math.sign(lateral || 1) * 2.2;
          }
        }
        state.yaw += turn * dt;
        state.pitch += (-state.pitch * 0.8) * dt;
      }

      return {
        update(dt) {
          clock += dt;
          const humanSteering = ["KeyA", "KeyD", "KeyW", "KeyS", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].some((code) => keys.has(code));
          const piloted = autopilot && !humanSteering;
          if (keys.has("KeyA") || keys.has("ArrowLeft")) state.yaw += 1.6 * dt;
          if (keys.has("KeyD") || keys.has("ArrowRight")) state.yaw -= 1.6 * dt;
          if (keys.has("ArrowUp")) state.pitch += 1.1 * dt;
          if (keys.has("ArrowDown")) state.pitch -= 1.1 * dt;
          if (piloted) steerAutopilot(dt);
          state.pitch = Math.max(-1.5, Math.min(1.5, state.pitch));

          euler.set(state.pitch, state.yaw, 0);
          quat.setFromEuler(euler);
          forward.set(0, 0, -1).applyQuaternion(quat);
          up.set(0, 1, 0).applyQuaternion(quat);

          const throttle = piloted ? 1 : (keys.has("KeyW") ? 1 : 0) - (keys.has("KeyS") ? 0.5 : 0);
          const lift = (keys.has("Space") ? 1 : 0) - (keys.has("ShiftLeft") || keys.has("ShiftRight") ? 1 : 0);
          state.vx += (forward.x * throttle * THRUST + up.x * lift * VERTICAL_THRUST) * dt;
          state.vy += (forward.y * throttle * THRUST + up.y * lift * VERTICAL_THRUST) * dt;
          state.vz += (forward.z * throttle * THRUST + up.z * lift * VERTICAL_THRUST) * dt;
          if (keys.has("KeyX")) {
            const brake = Math.exp(-3 * dt);
            state.vx *= brake;
            state.vy *= brake;
            state.vz *= brake;
          }
          const speed = Math.hypot(state.vx, state.vy, state.vz);
          if (speed > MAX_SPEED) {
            const scale = MAX_SPEED / speed;
            state.vx *= scale;
            state.vy *= scale;
            state.vz *= scale;
          }
          state.x += state.vx * dt;
          state.y += state.vy * dt;
          state.z += state.vz * dt;

          const cx = Math.floor(state.x / CELL);
          const cy = Math.floor(state.y / CELL);
          const cz = Math.floor(state.z / CELL);
          loadAround(cx, cy, cz);
          for (const chunk of chunks.values()) {
            for (const body of chunk.bodies) {
              if (body.solid) collide(body);
            }
          }

          for (const chunk of chunks.values()) {
            for (const body of chunk.bodies) {
              body.mesh.position.set(body.x - state.x, body.y - state.y, body.z - state.z);
            }
          }

          for (let i = 0; i < STAR_COUNT; i++) {
            const i3 = i * 3;
            starPos[i3] = ((starBase[i3] - state.x + 400) % STAR_SPAN + STAR_SPAN) % STAR_SPAN - 400;
            starPos[i3 + 1] = ((starBase[i3 + 1] - state.y + 400) % STAR_SPAN + STAR_SPAN) % STAR_SPAN - 400;
            starPos[i3 + 2] = ((starBase[i3 + 2] - state.z + 400) % STAR_SPAN + STAR_SPAN) % STAR_SPAN - 400;
          }
          starGeo.attributes.position.needsUpdate = true;

          ship.quaternion.copy(quat);
          offset.set(0, 3.2, 11).applyQuaternion(quat);
          camera.position.copy(offset);
          camera.quaternion.copy(quat);

          hud.textContent = autopilot
            ? `Robot pilot at the helm · Speed ${Math.round(speed)} · press any steering key to take over · Esc back to ship`
            : `Deep space · Speed ${Math.round(speed)} · ` +
              `W thrust · S reverse · A/D yaw · arrows pitch · Space/Shift rise/fall · X brake · Esc back to station`;

          if (keys.has("Escape") && !leaving) {
            leaving = true;
            setTimeout(onReturn, 0);
          }
        },
        dispose() {
          sphereGeo.dispose();
          rockGeo.dispose();
          ringGeo.dispose();
          starGeo.dispose();
        },
      };
    },
  };
}
