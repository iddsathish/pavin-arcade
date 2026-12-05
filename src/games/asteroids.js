// Asteroids-style shooter in a wrapping 3D field, viewed from above. Big rocks split into smaller ones.
const FIELD = 20;
const TURN_SPEED = 3.2;
const THRUST = 9;
const DRAG = 0.6;
const MAX_SPEED = 10;
const BULLET_SPEED = 18;
const FIRE_COOLDOWN = 0.22;
const BULLET_LIFE = 1.2;
const RADIUS = { 3: 1.6, 2: 1.05, 1: 0.6 };

export const asteroids = {
  id: "asteroids",
  title: "Asteroids",
  category: "Classic",
  tag: "A/D or Left/Right turn, W or Up thrusts, Space fires. Shoot rocks to split them into smaller ones. Lose all three ships and the run ends. Space starts a new run.",
  create(kit) {
    const { THREE, scene, camera, keys, hud, addGround } = kit;
    addGround(FIELD * 2 + 6, 0x070b18);
    camera.position.set(0, 34, 0.01);
    camera.lookAt(0, 0, 0);

    const shipMaterial = new THREE.MeshStandardMaterial({ color: 0x9fe8ff, emissive: 0x1d6a8a, roughness: 0.35 });
    const rockMaterial = new THREE.MeshStandardMaterial({ color: 0x8a7a6a, roughness: 0.9, flatShading: true });
    const bulletMaterial = new THREE.MeshBasicMaterial({ color: 0xffe066 });
    const shipGeometry = new THREE.ConeGeometry(0.7, 1.8, 3);
    shipGeometry.rotateX(Math.PI / 2);
    const bulletGeometry = new THREE.SphereGeometry(0.16, 8, 6);

    let ship;
    let rocks;
    let bullets;
    let lives;
    let score;
    let fireTimer;
    let state;
    let restartReady = false;
    const shipMesh = new THREE.Mesh(shipGeometry, shipMaterial);
    scene.add(shipMesh);

    const wrap = (value) => {
      if (value > FIELD) return value - FIELD * 2;
      if (value < -FIELD) return value + FIELD * 2;
      return value;
    };
    const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

    const spawnRock = (size, x, z) => {
      const geometry = new THREE.IcosahedronGeometry(RADIUS[size], 0);
      const mesh = new THREE.Mesh(geometry, rockMaterial);
      mesh.position.set(x, 0, z);
      scene.add(mesh);
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 2.5 + (3 - size) * 1.2;
      rocks.push({ size, mesh, vx: Math.cos(angle) * speed, vz: Math.sin(angle) * speed, spin: (Math.random() - 0.5) * 2 });
    };

    const removeRock = (rock) => {
      scene.remove(rock.mesh);
      rock.mesh.geometry.dispose();
      rocks.splice(rocks.indexOf(rock), 1);
    };

    const removeBullet = (bullet) => {
      scene.remove(bullet.mesh);
      bullets.splice(bullets.indexOf(bullet), 1);
    };

    const resetShip = () => {
      ship = { x: 0, z: 0, vx: 0, vz: 0, heading: 0, invuln: 2 };
    };

    const startLevel = (count) => {
      for (const rock of rocks ?? []) scene.remove(rock.mesh);
      for (const bullet of bullets ?? []) scene.remove(bullet.mesh);
      rocks = [];
      bullets = [];
      for (let index = 0; index < count; index++) {
        let x;
        let z;
        do {
          x = (Math.random() - 0.5) * FIELD * 2;
          z = (Math.random() - 0.5) * FIELD * 2;
        } while (Math.hypot(x, z) < 8);
        spawnRock(3, x, z);
      }
    };

    const reset = () => {
      lives = 3;
      score = 0;
      fireTimer = 0;
      state = "playing";
      resetShip();
      startLevel(4);
    };

    reset();

    return {
      update(dt) {
        if (state === "over") {
          if (!keys.has("Space")) restartReady = true;
          else if (restartReady) reset();
        } else {
          const left = keys.has("ArrowLeft") || keys.has("KeyA");
          const right = keys.has("ArrowRight") || keys.has("KeyD");
          const thrust = keys.has("ArrowUp") || keys.has("KeyW");
          if (left) ship.heading += TURN_SPEED * dt;
          if (right) ship.heading -= TURN_SPEED * dt;
          if (thrust) {
            ship.vx += -Math.sin(ship.heading) * THRUST * dt;
            ship.vz += -Math.cos(ship.heading) * THRUST * dt;
          }
          const drag = Math.max(0, 1 - DRAG * dt);
          ship.vx *= drag;
          ship.vz *= drag;
          const speed = Math.hypot(ship.vx, ship.vz);
          if (speed > MAX_SPEED) {
            ship.vx = (ship.vx / speed) * MAX_SPEED;
            ship.vz = (ship.vz / speed) * MAX_SPEED;
          }
          ship.x = wrap(ship.x + ship.vx * dt);
          ship.z = wrap(ship.z + ship.vz * dt);
          ship.invuln = Math.max(0, ship.invuln - dt);

          fireTimer = Math.max(0, fireTimer - dt);
          if (keys.has("Space") && fireTimer === 0) {
            fireTimer = FIRE_COOLDOWN;
            const mesh = new THREE.Mesh(bulletGeometry, bulletMaterial);
            scene.add(mesh);
            bullets.push({
              mesh,
              x: ship.x,
              z: ship.z,
              vx: -Math.sin(ship.heading) * BULLET_SPEED,
              vz: -Math.cos(ship.heading) * BULLET_SPEED,
              life: BULLET_LIFE
            });
          }

          for (const bullet of bullets) {
            bullet.x = wrap(bullet.x + bullet.vx * dt);
            bullet.z = wrap(bullet.z + bullet.vz * dt);
            bullet.life -= dt;
          }
          for (const bullet of [...bullets]) {
            if (bullet.life <= 0) removeBullet(bullet);
          }

          for (const rock of [...rocks]) {
            rock.mesh.position.x = wrap(rock.mesh.position.x + rock.vx * dt);
            rock.mesh.position.z = wrap(rock.mesh.position.z + rock.vz * dt);
            rock.mesh.rotation.x += rock.spin * dt;
            rock.mesh.rotation.y += rock.spin * 0.7 * dt;
          }

          for (const bullet of [...bullets]) {
            const hit = rocks.find((rock) => dist(bullet, rock.mesh.position) < RADIUS[rock.size] + 0.2);
            if (!hit) continue;
            removeBullet(bullet);
            const { x, z } = hit.mesh.position;
            score += hit.size * 20;
            removeRock(hit);
            if (hit.size > 1) {
              spawnRock(hit.size - 1, x, z);
              spawnRock(hit.size - 1, x, z);
            }
          }

          if (ship.invuln === 0) {
            const crashed = rocks.find((rock) => dist(ship, rock.mesh.position) < RADIUS[rock.size] + 0.5);
            if (crashed) {
              lives -= 1;
              resetShip();
              if (lives <= 0) {
                state = "over";
                restartReady = false;
              }
            }
          }

          if (rocks.length === 0 && state === "playing") {
            startLevel(4 + Math.min(4, Math.floor(score / 300)));
            ship.invuln = 1.5;
          }
        }

        shipMesh.position.set(ship.x, 0.4, ship.z);
        shipMesh.rotation.set(0, ship.heading + Math.PI, 0);
        shipMesh.visible = state === "playing" && (ship.invuln === 0 || Math.floor(ship.invuln * 10) % 2 === 0);
        for (const bullet of bullets) bullet.mesh.position.set(bullet.x, 0.4, bullet.z);

        hud.textContent = state === "over"
          ? `Game over · Score ${score} · Press Space to play again`
          : `Score ${score} · Ships ${lives} · Rocks ${rocks.length}`;
      }
    };
  }
};
