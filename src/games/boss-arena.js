// A first-person boss arena. Walk, turn, and aim with the mouse or keys, fire at the boss, and dodge its shots.
// Beating the boss pays out coins to the lab wallet. Press E after the fight to return to the station.
import { blockedBy } from "./lab-nav.js";
import { earnCoins, loadWallet } from "./wallet.js";

const ARENA_RADIUS = 18;
const PILLARS = [0, 1, 2, 3, 4, 5].map((i) => {
  const angle = (i / 6) * Math.PI * 2;
  return { x: Math.cos(angle) * 9, z: Math.sin(angle) * 9 };
});
const PILLAR_HALF = 0.9;
const PLAYER_RADIUS = 0.45;
const EYE_HEIGHT = 1.65;
const MOVE_SPEED = 6;
const TURN_SPEED = 1.8;
const PITCH_SPEED = 0.9;
const PITCH_LIMIT = 0.6;
const SHOT_SPEED = 40;
const SHOT_LIFE = 2.5;
const FIRE_COOLDOWN = 0.35;
const BOSS_SHOT_SPEED = 9;
const BOSS_SHOT_EVERY = 1.4;
const BOSS_RADIUS = 2.2;
const BOSS_Z = -12;
const HIT_RADIUS = 0.9;
const HIT_INVULN = 1;
const PLAYER_LIVES = 3;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function bossArenaDefinition(boss, onLeave) {
  return {
    title: `Boss: ${boss.name}`,
    create(kit) {
      const { THREE, scene, camera, renderer, keys, hud, addGround } = kit;
      scene.background = new THREE.Color(0x03050d);
      addGround(ARENA_RADIUS * 2 + 4, 0x1a1f2e);
      scene.add(new THREE.AmbientLight(0x9fb4d6, 0.5));
      const bossLight = new THREE.PointLight(boss.color, 30, 40);
      bossLight.position.set(0, 6, BOSS_Z + 4);
      scene.add(bossLight);

      const arenaWall = new THREE.Mesh(
        new THREE.CylinderGeometry(ARENA_RADIUS, ARENA_RADIUS, 9, 48, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x0a1020, side: THREE.BackSide, roughness: 1 })
      );
      arenaWall.position.y = 4.5;
      scene.add(arenaWall);

      const pillarMat = new THREE.MeshStandardMaterial({ color: 0x3b4658, metalness: 0.5, roughness: 0.5 });
      const solids = PILLARS.map(({ x, z }) => {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(PILLAR_HALF * 2, 4, PILLAR_HALF * 2), pillarMat);
        pillar.position.set(x, 2, z);
        scene.add(pillar);
        return { minX: x - PILLAR_HALF, maxX: x + PILLAR_HALF, minZ: z - PILLAR_HALF, maxZ: z + PILLAR_HALF };
      });

      const bossColor = new THREE.Color(boss.color);
      const bossMat = new THREE.MeshStandardMaterial({ color: bossColor, emissive: bossColor, emissiveIntensity: 0.6 });
      const bossGroup = new THREE.Group();
      bossGroup.add(new THREE.Mesh(new THREE.IcosahedronGeometry(BOSS_RADIUS * 0.8, 1), bossMat));
      for (let i = 0; i < 6; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.4, 8), bossMat);
        const angle = (i / 6) * Math.PI * 2;
        spike.position.set(Math.cos(angle) * BOSS_RADIUS, Math.sin(angle) * 0.6, Math.sin(angle) * BOSS_RADIUS * 0.4);
        spike.lookAt(spike.position.clone().multiplyScalar(2));
        bossGroup.add(spike);
      }
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0x03050d });
      for (const x of [-0.6, 0.6]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), eyeMat);
        eye.position.set(x, 0.3, BOSS_RADIUS * 0.7);
        bossGroup.add(eye);
      }
      scene.add(bossGroup);

      const shotGeo = new THREE.SphereGeometry(0.22, 10, 8);
      const playerShotMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
      const bossShotMat = new THREE.MeshBasicMaterial({ color: boss.color });

      const player = { x: 0, z: 13, yaw: 0, pitch: 0, lives: PLAYER_LIVES, invuln: 0, fireCooldown: 0 };
      const state = { hp: boss.hp, time: 0, bossShotTimer: 0, done: false, won: false, message: "" };
      const shots = [];
      const bossShots = [];
      let prevKeys = new Set();

      function spawn(list, geo, mat, origin, velocity, life) {
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.copy(origin);
        scene.add(mesh);
        list.push({ mesh, velocity, life });
      }

      function removeShot(list, index) {
        scene.remove(list[index].mesh);
        list.splice(index, 1);
      }

      function fire() {
        const cp = Math.cos(player.pitch);
        const dir = new THREE.Vector3(-Math.sin(player.yaw) * cp, Math.sin(player.pitch), -Math.cos(player.yaw) * cp);
        const origin = new THREE.Vector3(player.x, EYE_HEIGHT - 0.2, player.z).addScaledVector(dir, 0.6);
        spawn(shots, shotGeo, playerShotMat, origin, dir.multiplyScalar(SHOT_SPEED), SHOT_LIFE);
      }

      function finish(won) {
        state.done = true;
        state.won = won;
        if (won) {
          const wallet = loadWallet();
          earnCoins(wallet, boss.coins);
          state.message = `You beat the ${boss.name}! +${boss.coins} coins`;
        } else {
          state.message = `The ${boss.name} won this round`;
        }
      }

      function step(dt) {
        const pressed = (code) => keys.has(code) && !prevKeys.has(code);
        state.time += dt;
        player.fireCooldown = Math.max(0, player.fireCooldown - dt);
        player.invuln = Math.max(0, player.invuln - dt);

        if (keys.has("ArrowLeft")) player.yaw += dt * TURN_SPEED;
        if (keys.has("ArrowRight")) player.yaw -= dt * TURN_SPEED;
        if (keys.has("ArrowUp")) player.pitch += dt * PITCH_SPEED;
        if (keys.has("ArrowDown")) player.pitch -= dt * PITCH_SPEED;
        player.pitch = clamp(player.pitch, -PITCH_LIMIT, PITCH_LIMIT);

        const forwardInput = (keys.has("KeyW") ? 1 : 0) - (keys.has("KeyS") ? 1 : 0);
        const strafeInput = (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0);
        if (forwardInput || strafeInput) {
          const length = Math.hypot(forwardInput, strafeInput);
          const sin = Math.sin(player.yaw);
          const cos = Math.cos(player.yaw);
          const moveX = (-sin * forwardInput + cos * strafeInput) / length;
          const moveZ = (-cos * forwardInput - sin * strafeInput) / length;
          const limit = ARENA_RADIUS - 1.5;
          const nextX = clamp(player.x + moveX * MOVE_SPEED * dt, -limit, limit);
          if (!blockedBy(solids, nextX, player.z, PLAYER_RADIUS)) player.x = nextX;
          const nextZ = clamp(player.z + moveZ * MOVE_SPEED * dt, -limit, limit);
          if (!blockedBy(solids, player.x, nextZ, PLAYER_RADIUS)) player.z = nextZ;
        }

        if ((keys.has("Space") || mouseDown) && player.fireCooldown === 0) {
          fire();
          player.fireCooldown = FIRE_COOLDOWN;
        }

        const bossX = Math.sin(state.time * 0.8) * 8;
        const bossY = 3.2 + Math.sin(state.time * 1.3) * 0.6;
        bossGroup.position.set(bossX, bossY, BOSS_Z);
        bossGroup.rotation.y += dt * 0.6;

        state.bossShotTimer += dt;
        if (state.bossShotTimer >= BOSS_SHOT_EVERY) {
          state.bossShotTimer = 0;
          const target = new THREE.Vector3(player.x, EYE_HEIGHT - 0.6, player.z);
          const origin = new THREE.Vector3(bossX, bossY, BOSS_Z);
          const dir = target.sub(origin).normalize();
          spawn(bossShots, shotGeo, bossShotMat, origin, dir.multiplyScalar(BOSS_SHOT_SPEED), 6);
        }

        for (let i = shots.length - 1; i >= 0; i--) {
          const shot = shots[i];
          shot.life -= dt;
          shot.mesh.position.addScaledVector(shot.velocity, dt);
          const hitBoss = shot.mesh.position.distanceTo(bossGroup.position) < BOSS_RADIUS;
          const hitPillar = solids.some(
            (box) => shot.mesh.position.x > box.minX && shot.mesh.position.x < box.maxX &&
              shot.mesh.position.z > box.minZ && shot.mesh.position.z < box.maxZ
          );
          if (hitBoss) {
            state.hp -= 1;
            removeShot(shots, i);
            if (state.hp <= 0) finish(true);
          } else if (shot.life <= 0 || hitPillar || shot.mesh.position.length() > ARENA_RADIUS) {
            removeShot(shots, i);
          }
        }

        for (let i = bossShots.length - 1; i >= 0; i--) {
          const shot = bossShots[i];
          shot.life -= dt;
          shot.mesh.position.addScaledVector(shot.velocity, dt);
          const dx = shot.mesh.position.x - player.x;
          const dz = shot.mesh.position.z - player.z;
          const dy = shot.mesh.position.y - (EYE_HEIGHT - 0.6);
          if (player.invuln === 0 && Math.hypot(dx, dy, dz) < HIT_RADIUS) {
            player.lives -= 1;
            player.invuln = HIT_INVULN;
            removeShot(bossShots, i);
            if (player.lives <= 0 && !state.done) finish(false);
          } else if (shot.life <= 0) {
            removeShot(bossShots, i);
          }
        }

        if (state.done && pressed("KeyE")) {
          setTimeout(onLeave, 0);
          return;
        }

        camera.position.set(player.x, EYE_HEIGHT, player.z);
        const cp = Math.cos(player.pitch);
        camera.lookAt(
          player.x - Math.sin(player.yaw) * cp * 10,
          EYE_HEIGHT + Math.sin(player.pitch) * 10,
          player.z - Math.cos(player.yaw) * cp * 10
        );

        hud.textContent = state.done
          ? `${state.message} · Press E to return to the station`
          : `${boss.name} HP ${Math.max(0, state.hp)}/${boss.hp} · Lives ${player.lives} · Space or click to fire · WASD move · arrows aim`;
        prevKeys = new Set(keys);
      }

      let mouseDown = false;
      const onDown = () => {
        mouseDown = true;
      };
      const onUp = () => {
        mouseDown = false;
      };
      renderer.domElement.addEventListener("mousedown", onDown);
      window.addEventListener("mouseup", onUp);

      return {
        update(dt) {
          step(dt);
        },
        dispose() {
          renderer.domElement.removeEventListener("mousedown", onDown);
          window.removeEventListener("mouseup", onUp);
        },
      };
    },
  };
}
