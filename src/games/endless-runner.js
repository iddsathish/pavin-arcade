// Endless runner: three lanes, the road rushes toward you. Switch lanes, jump barriers, and grab coins.
const LANES = [-2.4, 0, 2.4];
const LANE_SWITCH_SPEED = 14;
const GRAVITY = 26;
const JUMP_SPEED = 10;
const SPAWN_Z = -70;
const PLAYER_Z = 0;
const ROAD_LENGTH = 90;

export const endlessRunner = {
  id: "endless-runner",
  title: "Endless Runner",
  category: "Action",
  tag: "A/D or Left/Right switch lanes. Space, W, or Up jumps over barriers. Grab coins for points. Hit a barrier and the run ends. Speed climbs the longer you survive. Space starts a new run.",
  create(kit) {
    const { THREE, scene, camera, keys, hud, addGround } = kit;
    addGround(ROAD_LENGTH + 40, 0x0c1024);

    const roadMaterial = new THREE.MeshStandardMaterial({ color: 0x1b2446, roughness: 0.7, metalness: 0.2 });
    const stripeMaterial = new THREE.MeshStandardMaterial({ color: 0x3ce0ff, emissive: 0x1a8ab0, emissiveIntensity: 0.8 });
    const barrierMaterial = new THREE.MeshStandardMaterial({ color: 0xff4d6d, emissive: 0x7a1020, roughness: 0.4 });
    const coinMaterial = new THREE.MeshStandardMaterial({ color: 0xffd24a, emissive: 0xaa7a00, metalness: 0.6, roughness: 0.3 });
    const runnerMaterial = new THREE.MeshStandardMaterial({ color: 0xbfe9ff, emissive: 0x2a6a90, roughness: 0.3 });

    const road = new THREE.Mesh(new THREE.PlaneGeometry(7.6, ROAD_LENGTH), roadMaterial);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.01, -ROAD_LENGTH / 2 + 10);
    road.receiveShadow = true;
    scene.add(road);

    const stripes = [];
    for (let index = 0; index < 2; index++) {
      for (let lane = 0; lane < LANES.length - 1; lane++) {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 3), stripeMaterial);
        stripe.position.set((LANES[lane] + LANES[lane + 1]) / 2, 0.03, 0);
        scene.add(stripe);
        stripes.push({ mesh: stripe, offset: index * 12 });
      }
    }

    const runnerGeometry = new THREE.CapsuleGeometry(0.5, 0.8, 4, 10);
    const runner = new THREE.Mesh(runnerGeometry, runnerMaterial);
    runner.castShadow = true;
    scene.add(runner);

    const barrierGeometry = new THREE.BoxGeometry(1.4, 1.2, 1.4);
    const coinGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.12, 20);
    coinGeometry.rotateX(Math.PI / 2);

    let lane;
    let laneX;
    let y;
    let vy;
    let obstacles;
    let coins;
    let score;
    let distance;
    let speed;
    let state;
    let restartReady = false;
    let spawnTimer;
    let coinTimer;
    const prev = {};
    const edge = (code) => {
      const down = keys.has(code);
      const fired = down && !prev[code];
      prev[code] = down;
      return fired;
    };
    const jumpPressed = () => edge("Space") || edge("ArrowUp") || edge("KeyW");

    const clearWorld = () => {
      for (const item of [...obstacles ?? [], ...coins ?? []]) scene.remove(item.mesh);
    };

    const reset = () => {
      clearWorld();
      lane = 1;
      laneX = LANES[lane];
      y = 0;
      vy = 0;
      obstacles = [];
      coins = [];
      score = 0;
      distance = 0;
      speed = 14;
      spawnTimer = 0.6;
      coinTimer = 0.4;
      state = "playing";
    };

    const spawnObstacle = () => {
      const count = Math.random() < 0.35 ? 2 : 1;
      const lanesTaken = [...LANES.keys()].sort(() => Math.random() - 0.5).slice(0, count);
      for (const index of lanesTaken) {
        const mesh = new THREE.Mesh(barrierGeometry, barrierMaterial);
        mesh.position.set(LANES[index], 0.6, SPAWN_Z);
        mesh.castShadow = true;
        scene.add(mesh);
        obstacles.push({ mesh, lane: index });
      }
    };

    const spawnCoins = () => {
      const index = Math.floor(Math.random() * LANES.length);
      for (let step = 0; step < 5; step++) {
        const mesh = new THREE.Mesh(coinGeometry, coinMaterial);
        mesh.position.set(LANES[index], 0.9, SPAWN_Z + step * 1.6);
        scene.add(mesh);
        coins.push({ mesh, lane: index });
      }
    };

    reset();

    return {
      dispose() {
        runnerGeometry.dispose();
        barrierGeometry.dispose();
        coinGeometry.dispose();
      },
      update(dt) {
        const jumpKey = keys.has("Space") || keys.has("ArrowUp") || keys.has("KeyW");
        if (state === "over") {
          if (!jumpKey) restartReady = true;
          else if (restartReady) {
            restartReady = false;
            reset();
          }
        } else {
          if (edge("ArrowLeft") || edge("KeyA")) lane = Math.max(0, lane - 1);
          if (edge("ArrowRight") || edge("KeyD")) lane = Math.min(LANES.length - 1, lane + 1);
          if (jumpPressed() && y === 0) vy = JUMP_SPEED;

          vy -= GRAVITY * dt;
          y = Math.max(0, y + vy * dt);
          if (y === 0) vy = 0;
          laneX += (LANES[lane] - laneX) * Math.min(1, dt * LANE_SWITCH_SPEED);

          speed = 14 + Math.min(16, distance * 0.02);
          distance += speed * dt;
          score = Math.floor(distance);

          spawnTimer -= dt;
          if (spawnTimer <= 0) {
            spawnObstacle();
            spawnTimer = 0.7 + Math.random() * 0.6 - Math.min(0.3, distance * 0.0005);
          }
          coinTimer -= dt;
          if (coinTimer <= 0) {
            spawnCoins();
            coinTimer = 1.4 + Math.random() * 1.2;
          }

          for (const obstacle of [...obstacles]) {
            obstacle.mesh.position.z += speed * dt;
            if (obstacle.mesh.position.z > 6) {
              scene.remove(obstacle.mesh);
              obstacles.splice(obstacles.indexOf(obstacle), 1);
              continue;
            }
            const hit =
              obstacle.lane === lane &&
              Math.abs(obstacle.mesh.position.z - PLAYER_Z) < 0.9 &&
              y < 1.1;
            if (hit) {
              state = "over";
              restartReady = false;
            }
          }

          for (const coin of [...coins]) {
            coin.mesh.position.z += speed * dt;
            coin.mesh.rotation.y += dt * 4;
            if (coin.mesh.position.z > 6) {
              scene.remove(coin.mesh);
              coins.splice(coins.indexOf(coin), 1);
              continue;
            }
            const grabbed = coin.lane === lane && Math.abs(coin.mesh.position.z - PLAYER_Z) < 0.8 && y < 1.6;
            if (grabbed) {
              score += 25;
              scene.remove(coin.mesh);
              coins.splice(coins.indexOf(coin), 1);
            }
          }

          for (const stripe of stripes) {
            stripe.offset = (stripe.offset + speed * dt) % 12;
            stripe.mesh.position.z = stripe.offset - 6;
          }
        }

        runner.position.set(laneX, 0.9 + y, PLAYER_Z);
        runner.rotation.z = (LANES[lane] - laneX) * -0.15;
        camera.position.set(laneX * 0.4, 4.5, 9);
        camera.lookAt(laneX * 0.4, 1, -6);

        hud.textContent = state === "over"
          ? `Crashed · Score ${score} · Hold jump, then press to run again`
          : `Score ${score} · Speed ${speed.toFixed(0)}`;
      }
    };
  }
};
