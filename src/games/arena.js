// Arena engine: one 3D arena driven by a config. Each rule-based game is a config object.
// cfg fields: items (count), hazards (count), hazardMode ("chase" | "wander"), hazardSpeed,
// goal (score to win), time (seconds, optional), lives, speed, jump (boolean),
// palette: { floor, player, item, hazard }, theme (scenery key), itemShape ("gem" | "coin" | "star" | "crystal").
const PLAYER_RADIUS = 0.55;
const HAZARD_RADIUS = 0.8;
const ITEM_RADIUS = 0.6;
const JUMP_CLEAR_HEIGHT = 1.6;
const ARENA_HALF = 26;
const ITEM_HOVER = 0.9;
const SCENERY_COUNT = 28;

function horizontalDistance(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

function buildPlayer(THREE, color) {
  const root = new THREE.Group();
  const suit = new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.25 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xffe0bd, roughness: 0.6 });
  const visor = new THREE.MeshStandardMaterial({ color: 0x0b1020, roughness: 0.1, metalness: 0.8, emissive: color, emissiveIntensity: 0.7 });
  const add = (geometry, material, x, y, z) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    root.add(mesh);
    return mesh;
  };

  add(new THREE.CapsuleGeometry(0.28, 0.45, 6, 14), suit, 0, 0.95, 0);
  add(new THREE.SphereGeometry(0.26, 24, 18), skin, 0, 1.5, 0);
  add(new THREE.BoxGeometry(0.34, 0.12, 0.1), visor, 0, 1.53, 0.22);

  const limb = (x, pivotY, material) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, pivotY, 0);
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.35, 4, 10), material);
    mesh.position.y = -0.3;
    mesh.castShadow = true;
    pivot.add(mesh);
    root.add(pivot);
    return pivot;
  };
  const legs = [limb(-0.14, 0.6, suit), limb(0.14, 0.6, suit)];
  const arms = [limb(-0.36, 1.2, suit), limb(0.36, 1.2, suit)];
  root.scale.setScalar(0.85);
  return { root, legs, arms };
}

function buildItem(THREE, shape, material) {
  const group = new THREE.Group();
  let mesh;
  if (shape === "coin") {
    mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.14, 28), material);
    mesh.rotation.x = Math.PI / 2;
  } else if (shape === "star") {
    const outline = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const radius = i % 2 ? 0.26 : 0.56;
      const angle = (i / 10) * Math.PI * 2 + Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) outline.moveTo(x, y);
      else outline.lineTo(x, y);
    }
    outline.closePath();
    const geometry = new THREE.ExtrudeGeometry(outline, { depth: 0.14, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
    geometry.center();
    mesh = new THREE.Mesh(geometry, material);
  } else if (shape === "crystal") {
    const geometry = new THREE.OctahedronGeometry(0.5);
    geometry.scale(0.7, 1.4, 0.7);
    mesh = new THREE.Mesh(geometry, material);
  } else {
    const geometry = new THREE.OctahedronGeometry(0.45);
    geometry.scale(1, 1.25, 1);
    mesh = new THREE.Mesh(geometry, material);
  }
  mesh.castShadow = true;
  group.add(mesh);
  return group;
}

// Rounded, flat-shaded hazard with a glowing base ring. Chase hazards get spikes.
function buildHazard(THREE, mode, color) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.75, 1),
    new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.3, emissive: color, emissiveIntensity: 0.25, flatShading: true })
  );
  body.position.y = 0.8;
  body.castShadow = true;
  group.add(body);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.05, 8, 32), new THREE.MeshBasicMaterial({ color }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.05;
  group.add(ring);

  if (mode === "chase") {
    const spikeMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: color, emissiveIntensity: 0.5 });
    for (let i = 0; i < 6; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 6), spikeMaterial);
      const angle = (i / 6) * Math.PI * 2;
      spike.position.set(Math.cos(angle) * 0.8, 0.8, Math.sin(angle) * 0.8);
      spike.rotation.z = -Math.cos(angle) * Math.PI / 2;
      spike.rotation.x = Math.sin(angle) * Math.PI / 2;
      group.add(spike);
    }
  }
  return { group, body };
}

// Scenery sits outside the play area so it never blurs gameplay. Each theme has its own props.
const SCENERY = {
  neon(THREE, color) {
    const group = new THREE.Group();
    const height = 5 + Math.random() * 6;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.8, height, 8), new THREE.MeshStandardMaterial({ color: 0x141a2e, metalness: 0.6, roughness: 0.3 }));
    pillar.position.y = height / 2;
    pillar.castShadow = true;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.06, 8, 24), new THREE.MeshBasicMaterial({ color }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = height;
    group.add(pillar, ring);
    return group;
  },
  lava(THREE, color) {
    const group = new THREE.Group();
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.5 + Math.random() * 1.2, 1), new THREE.MeshStandardMaterial({ color: 0x1d1410, roughness: 0.9, flatShading: true }));
    rock.position.y = 1.2;
    rock.castShadow = true;
    const glow = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), new THREE.MeshBasicMaterial({ color }));
    glow.position.set(0.9, 0.4, 0.7);
    group.add(rock, glow);
    return group;
  },
  ice(THREE) {
    const group = new THREE.Group();
    const height = 4 + Math.random() * 4;
    const spire = new THREE.Mesh(
      new THREE.ConeGeometry(0.9, height, 6),
      new THREE.MeshPhysicalMaterial({ color: 0xbfe9ff, roughness: 0.15, metalness: 0, clearcoat: 1, transparent: true, opacity: 0.9 })
    );
    spire.position.y = height / 2;
    spire.castShadow = true;
    group.add(spire);
    return group;
  },
  space(THREE, color) {
    const group = new THREE.Group();
    const radius = 2.5 + Math.random() * 3;
    const planet = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), new THREE.MeshStandardMaterial({ color, roughness: 0.8, flatShading: false }));
    planet.position.y = radius + 1;
    planet.castShadow = true;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.6, radius * 0.22, 2, 64), new THREE.MeshStandardMaterial({ color: 0xd8c9a6, roughness: 0.6 }));
    ring.rotation.x = Math.PI / 2.6;
    ring.position.y = planet.position.y;
    group.add(planet, ring);
    return group;
  },
  desert(THREE) {
    const group = new THREE.Group();
    const green = new THREE.MeshStandardMaterial({ color: 0x3f8f4a, roughness: 0.7 });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 2.5, 10), green);
    trunk.position.y = 1.25;
    trunk.castShadow = true;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 1.1, 8), green);
    arm.position.set(0.5, 1.6, 0);
    arm.rotation.z = -Math.PI / 2.5;
    group.add(trunk, arm);
    if (Math.random() > 0.5) {
      const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2, 1), new THREE.MeshStandardMaterial({ color: 0xb07a46, roughness: 0.95, flatShading: true }));
      boulder.position.set(-1.8, 0.6, 1.2);
      boulder.scale.y = 0.6;
      boulder.castShadow = true;
      group.add(boulder);
    }
    return group;
  },
  moon(THREE, color) {
    const group = new THREE.Group();
    const crater = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 0.12, 28), new THREE.MeshStandardMaterial({ color: 0x4a4a55, roughness: 1 }));
    crater.position.y = 0.06;
    crater.receiveShadow = true;
    group.add(crater);
    const crystalMaterial = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.7, roughness: 0.2 });
    for (let i = 0; i < 3; i++) {
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.6 + Math.random() * 0.4), crystalMaterial);
      crystal.position.set((i - 1) * 0.9, 1, (Math.random() - 0.5) * 0.8);
      crystal.scale.y = 1.8;
      group.add(crystal);
    }
    return group;
  },
  cave(THREE, color) {
    const group = new THREE.Group();
    const height = 3 + Math.random() * 3;
    const stalagmite = new THREE.Mesh(new THREE.ConeGeometry(0.7, height, 7), new THREE.MeshStandardMaterial({ color: 0x3a3d4a, roughness: 0.9, flatShading: true }));
    stalagmite.position.y = height / 2;
    stalagmite.castShadow = true;
    const glow = new THREE.Mesh(new THREE.OctahedronGeometry(0.35), new THREE.MeshBasicMaterial({ color }));
    glow.position.y = height + 0.2;
    group.add(stalagmite, glow);
    return group;
  },
  meadow(THREE, color) {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 2, 8), new THREE.MeshStandardMaterial({ color: 0x6d4c2e, roughness: 0.9 }));
    trunk.position.y = 1;
    trunk.castShadow = true;
    const foliage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 1), new THREE.MeshStandardMaterial({ color, roughness: 0.8, flatShading: true }));
    foliage.position.y = 2.9;
    foliage.castShadow = true;
    group.add(trunk, foliage);
    return group;
  }
};

function addScenery(THREE, scene, theme, color) {
  const build = SCENERY[theme] ?? SCENERY.neon;
  for (let i = 0; i < SCENERY_COUNT; i++) {
    const angle = (i / SCENERY_COUNT) * Math.PI * 2 + Math.random() * 0.2;
    const radius = 31 + Math.random() * 12;
    const prop = build(THREE, color);
    prop.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    prop.rotation.y = Math.random() * Math.PI * 2;
    scene.add(prop);
  }
}

export function createArenaGame(cfg) {
  return {
    ...cfg,
    create(kit) {
      const { THREE, scene, camera, keys, hud } = kit;
      const palette = cfg.palette;
      kit.addGround(120, palette.floor);
      addScenery(THREE, scene, cfg.theme ?? "neon", palette.item);

      // Glowing rails mark the play area edge.
      const railMaterial = new THREE.MeshBasicMaterial({ color: palette.item });
      const railLong = new THREE.BoxGeometry(ARENA_HALF * 2 + 0.4, 0.08, 0.25);
      const railShort = new THREE.BoxGeometry(0.25, 0.08, ARENA_HALF * 2 + 0.4);
      [[0, ARENA_HALF + 0.2, railLong], [0, -ARENA_HALF - 0.2, railLong], [ARENA_HALF + 0.2, 0, railShort], [-ARENA_HALF - 0.2, 0, railShort]].forEach(([x, z, geometry]) => {
        const rail = new THREE.Mesh(geometry, railMaterial);
        rail.position.set(x, 0.04, z);
        scene.add(rail);
      });

      const player = buildPlayer(THREE, palette.player);
      scene.add(player.root);
      const playerLight = new THREE.PointLight(palette.player, 5, 12, 1.6);
      scene.add(playerLight);

      const itemMaterial = new THREE.MeshPhysicalMaterial({ color: palette.item, emissive: palette.item, emissiveIntensity: 0.35, roughness: 0.15, metalness: 0.3, clearcoat: 1 });
      const items = Array.from({ length: cfg.items }, () => {
        const group = buildItem(THREE, cfg.itemShape ?? "gem", itemMaterial);
        scene.add(group);
        return group;
      });

      const hazards = Array.from({ length: cfg.hazards }, () => {
        const { group, body } = buildHazard(THREE, cfg.hazardMode, palette.hazard);
        scene.add(group);
        return { group, body, dir: new THREE.Vector3(Math.random() - 0.5, 0, Math.random() - 0.5).normalize() };
      });

      // Pooled sparks for pickups and hits.
      const sparkGeometry = new THREE.SphereGeometry(0.09, 6, 6);
      const sparkMaterial = new THREE.MeshBasicMaterial({ color: palette.item });
      const sparks = Array.from({ length: 48 }, () => {
        const mesh = new THREE.Mesh(sparkGeometry, sparkMaterial);
        mesh.visible = false;
        scene.add(mesh);
        return { mesh, vel: new THREE.Vector3(), life: 0 };
      });

      const state = {};
      const randomSpot = (margin = 0) => new THREE.Vector3(
        (Math.random() * 2 - 1) * (ARENA_HALF - margin),
        0,
        (Math.random() * 2 - 1) * (ARENA_HALF - margin)
      );
      const camBase = new THREE.Vector3(0, 7.5, 12.5);
      const playerPos = player.root.position;
      let facing = 0;
      let walk = 0;

      function burst(position, color = palette.item) {
        sparkMaterial.color.set(color);
        let spawned = 0;
        for (const spark of sparks) {
          if (spark.life > 0) continue;
          spark.life = 0.7;
          spark.mesh.position.copy(position);
          spark.vel.set((Math.random() - 0.5) * 6, 2 + Math.random() * 4, (Math.random() - 0.5) * 6);
          spark.mesh.visible = true;
          if (++spawned >= 12) break;
        }
      }

      function updateSparks(dt) {
        for (const spark of sparks) {
          if (spark.life <= 0) continue;
          spark.life -= dt;
          spark.vel.y -= 14 * dt;
          spark.mesh.position.addScaledVector(spark.vel, dt);
          spark.mesh.scale.setScalar(Math.max(0.01, spark.life / 0.7));
          if (spark.life <= 0) spark.mesh.visible = false;
        }
      }

      function reset() {
        playerPos.set(0, 0, 0);
        state.velocity = new THREE.Vector3();
        state.vy = 0;
        state.score = 0;
        state.lives = cfg.lives ?? 3;
        state.timeLeft = cfg.time ?? Infinity;
        state.hurtTimer = 0;
        state.shake = 0;
        state.clock = 0;
        state.over = false;
        state.won = false;
        items.forEach((item) => {
          const spot = randomSpot(2);
          item.position.set(spot.x, ITEM_HOVER, spot.z);
        });
        hazards.forEach((hazard) => {
          const spot = randomSpot(6);
          hazard.group.position.set(spot.x, 0, spot.z);
        });
        camBase.set(playerPos.x, playerPos.y + 7.5, playerPos.z + 12.5);
      }
      reset();

      function update(dt) {
        if (state.over) {
          if (keys.has("Space") || keys.has("Enter")) reset();
          updateSparks(dt);
          return render(dt);
        }
        state.clock += dt;
        if (cfg.time) state.timeLeft = Math.max(0, state.timeLeft - dt);

        const input = new THREE.Vector3();
        if (keys.has("KeyW") || keys.has("ArrowUp")) input.z -= 1;
        if (keys.has("KeyS") || keys.has("ArrowDown")) input.z += 1;
        if (keys.has("KeyA") || keys.has("ArrowLeft")) input.x -= 1;
        if (keys.has("KeyD") || keys.has("ArrowRight")) input.x += 1;
        if (input.lengthSq() > 0) input.normalize().multiplyScalar(cfg.speed);
        state.velocity.lerp(input, Math.min(1, dt * 8));
        playerPos.x = THREE.MathUtils.clamp(playerPos.x + state.velocity.x * dt, -ARENA_HALF + 0.5, ARENA_HALF - 0.5);
        playerPos.z = THREE.MathUtils.clamp(playerPos.z + state.velocity.z * dt, -ARENA_HALF + 0.5, ARENA_HALF - 0.5);

        if (cfg.jump) {
          const grounded = playerPos.y <= 1e-3;
          if (grounded && keys.has("Space")) state.vy = 9;
          state.vy -= 22 * dt;
          playerPos.y = Math.max(0, playerPos.y + state.vy * dt);
        }

        // Face the direction of movement and animate legs and arms while walking.
        const speed = state.velocity.length();
        if (speed > 0.5) {
          const target = Math.atan2(state.velocity.x, state.velocity.z);
          const diff = Math.atan2(Math.sin(target - facing), Math.cos(target - facing));
          facing += diff * Math.min(1, dt * 10);
        }
        player.root.rotation.y = facing;
        walk += dt * speed * 1.2;
        const swing = Math.min(1, speed / 4) * 0.7;
        player.legs[0].rotation.x = Math.sin(walk) * swing;
        player.legs[1].rotation.x = -Math.sin(walk) * swing;
        player.arms[0].rotation.x = -Math.sin(walk) * swing * 0.6;
        player.arms[1].rotation.x = Math.sin(walk) * swing * 0.6;

        items.forEach((item, index) => {
          item.rotation.y += dt * 2.5;
          item.position.y = ITEM_HOVER + Math.sin(state.clock * 3 + index) * 0.15;
          const reach = Math.abs(item.position.y - (playerPos.y + 0.6));
          if (horizontalDistance(item.position, playerPos) < PLAYER_RADIUS + ITEM_RADIUS && reach < 1.4) {
            state.score += 1;
            burst(item.position);
            const spot = randomSpot(2);
            item.position.set(spot.x, ITEM_HOVER, spot.z);
          }
        });

        hazards.forEach((hazard) => {
          const pos = hazard.group.position;
          if (cfg.hazardMode === "chase") {
            const toPlayer = new THREE.Vector3(playerPos.x - pos.x, 0, playerPos.z - pos.z);
            if (toPlayer.lengthSq() > 0) hazard.dir.copy(toPlayer.normalize());
            pos.addScaledVector(hazard.dir, cfg.hazardSpeed * dt);
          } else {
            pos.addScaledVector(hazard.dir, cfg.hazardSpeed * dt);
            if (Math.abs(pos.x) > ARENA_HALF - 2) hazard.dir.x *= -1;
            if (Math.abs(pos.z) > ARENA_HALF - 2) hazard.dir.z *= -1;
          }
          pos.x = THREE.MathUtils.clamp(pos.x, -ARENA_HALF, ARENA_HALF);
          pos.z = THREE.MathUtils.clamp(pos.z, -ARENA_HALF, ARENA_HALF);
          hazard.body.rotation.y += dt * 1.5;
          hazard.body.rotation.x += dt * 0.7;

          const airborneClear = playerPos.y > JUMP_CLEAR_HEIGHT;
          if (state.hurtTimer <= 0 && !airborneClear && horizontalDistance(pos, playerPos) < PLAYER_RADIUS + HAZARD_RADIUS - 0.1) {
            state.lives -= 1;
            state.hurtTimer = 1.2;
            state.shake = 0.6;
            burst(playerPos.clone().setY(0.8), palette.hazard);
            const push = new THREE.Vector3(playerPos.x - pos.x, 0, playerPos.z - pos.z);
            if (push.lengthSq() === 0) push.set(1, 0, 0);
            state.velocity.copy(push.normalize().multiplyScalar(10));
          }
        });
        state.hurtTimer = Math.max(0, state.hurtTimer - dt);
        updateSparks(dt);

        if (cfg.goal && state.score >= cfg.goal) finish(true);
        else if (state.lives <= 0) finish(false);
        else if (cfg.time && state.timeLeft <= 0) finish(state.score >= (cfg.goal ?? 1));
        render(dt);
      }

      function finish(won) {
        state.over = true;
        state.won = won;
      }

      function render(dt) {
        player.root.visible = state.hurtTimer <= 0 || Math.floor(state.clock * 12) % 2 === 0;
        playerLight.position.set(playerPos.x, playerPos.y + 3, playerPos.z);

        const target = new THREE.Vector3(playerPos.x, playerPos.y + 7.5, playerPos.z + 12.5);
        camBase.lerp(target, Math.min(1, dt * 4));
        state.shake = Math.max(0, state.shake - dt * 2.5);
        const shake = state.shake * 0.6;
        camera.position.set(
          camBase.x + (Math.random() - 0.5) * shake,
          camBase.y + (Math.random() - 0.5) * shake * 0.5,
          camBase.z + (Math.random() - 0.5) * shake
        );
        camera.lookAt(playerPos.x, playerPos.y + 1, playerPos.z);

        const timer = cfg.time ? ` · ${Math.ceil(state.timeLeft)}s` : "";
        const goal = cfg.goal ? ` / ${cfg.goal}` : "";
        let line = `${cfg.title} · Score ${state.score}${goal} · Lives ${state.lives}${timer}`;
        if (state.over) {
          line += state.won ? " · YOU WIN · Space to play again" : " · GAME OVER · Space to retry";
        }
        hud.textContent = line;
      }

      return { update };
    }
  };
}
