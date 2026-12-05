// Luna Wars Crazy Race Sim: ships race a looping lane through space and fire lasers at rivals ahead.
// Two players share one keyboard. The first humans to finish three laps win, then the race restarts.
const SAMPLES = 900;
const LAPS = 3;
const GATE_COUNT = 18;
const LANE_LIMIT = 14;
const HEIGHT_LIMIT = 7;
const CRUISE_SPEED = 26;
const MIN_SPEED = 8;
const MAX_SPEED = 48;
const SHIP_RADIUS = 2.2;
const LASER_SPEED = 110;
const LASER_LIFE = 1.2;
const LASER_COOLDOWN = 0.4;
const MAX_HP = 100;
const HIT_DAMAGE = 25;
const RESPAWN_TIME = 3;
const INVULN_TIME = 2;
const AI_COUNT = 4;
const RESTART_DELAY = 6;
const HUMAN_COLORS = [0x00e5ff, 0xff3bd4];
const AI_COLORS = [0x2ad16b, 0xf5a623, 0x8e44ad, 0xecf0f1];
const PLAYER_CONTROLS = [
  { forward: "KeyW", back: "KeyS", left: "KeyA", right: "KeyD", up: "KeyR", down: "KeyF", fire: "Space" },
  { forward: "ArrowUp", back: "ArrowDown", left: "ArrowLeft", right: "ArrowRight", up: "ShiftRight", down: "ControlRight", fire: "Enter" }
];

const approach = (value, target, step) => (value < target ? Math.min(target, value + step) : Math.max(target, value - step));
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
// How far route position `a` is ahead of `b`, in samples, wrapped to half a lap either way.
const loopGap = (a, b) => ((((a - b) % SAMPLES) + SAMPLES * 1.5) % SAMPLES) - SAMPLES / 2;
const sampleIndex = (route) => ((Math.floor(route) % SAMPLES) + SAMPLES) % SAMPLES;

export const lunaWars = {
  id: "luna-wars",
  title: "Luna Wars Crazy Race Sim",
  category: "Racing",
  tag: "Race a space loop against rival ships and fire lasers at anyone ahead. P1: WASD, R/F lift, Space fires. P2: arrows, Right Shift/Ctrl lift, Enter fires.",
  create(kit) {
    const { THREE, scene, camera, keys, hud } = kit;
    const UP = new THREE.Vector3(0, 1, 0);
    scene.background = new THREE.Color(0x02030a);
    scene.fog = null;
    camera.far = 2000;
    camera.updateProjectionMatrix();

    const starCount = 1600;
    const starArray = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
        .normalize()
        .multiplyScalar(900 + Math.random() * 400);
      starArray.set([dir.x, dir.y, dir.z], i * 3);
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starArray, 3));
    scene.add(new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xffffff, size: 1.8, sizeAttenuation: false })));
    const planet = new THREE.Mesh(new THREE.SphereGeometry(160, 48, 32), new THREE.MeshStandardMaterial({ color: 0x2c6e8f, roughness: 0.9 }));
    planet.position.set(-520, -180, -640);
    scene.add(planet);

    // The lane is a closed loop. Routes are measured in samples, so one sample is about one world unit.
    const points = [];
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const radius = 170 + Math.sin(angle * 3) * 30 + Math.sin(angle * 5) * 10;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);
    const unitsPerSample = curve.getLength() / SAMPLES;
    const path = [];
    for (let i = 0; i < SAMPLES; i++) {
      const t = i / SAMPLES;
      const tangent = curve.getTangentAt(t).normalize();
      path.push({ p: curve.getPointAt(t), t: tangent, n: new THREE.Vector3().crossVectors(UP, tangent).normalize() });
    }
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 600, 0.35, 6, true), new THREE.MeshBasicMaterial({ color: 0x1d4f73 })));

    // Placing an object on the lane: `route` is in samples, `lateral` is sideways, `height` is up.
    const placeAt = (object, route, lateral, height) => {
      const frame = path[sampleIndex(route)];
      object.position.copy(frame.p).addScaledVector(frame.n, lateral).addScaledVector(UP, height);
      object.lookAt(object.position.clone().add(frame.t));
    };

    // Gates mark the lap. The red gate at route 0 is the start and finish line.
    const gateGeometry = new THREE.TorusGeometry(9, 0.5, 8, 32);
    const gateMaterial = new THREE.MeshStandardMaterial({ color: 0x7fd8ff, emissive: 0x2a8fd0, emissiveIntensity: 0.8, metalness: 0.4, roughness: 0.3 });
    const finishMaterial = new THREE.MeshStandardMaterial({ color: 0xff4d4d, emissive: 0xcc1f1f, emissiveIntensity: 0.9 });
    for (let g = 0; g < GATE_COUNT; g++) {
      const gate = new THREE.Mesh(gateGeometry, g === 0 ? finishMaterial : gateMaterial);
      placeAt(gate, (g * SAMPLES) / GATE_COUNT, 0, 0);
      scene.add(gate);
    }

    const hullGeometry = new THREE.ConeGeometry(1.1, 4.2, 8);
    hullGeometry.rotateX(Math.PI / 2);
    const wingGeometry = new THREE.BoxGeometry(6, 0.15, 1.8);
    const engineGeometry = new THREE.SphereGeometry(0.7, 10, 8);
    const engineMaterial = new THREE.MeshBasicMaterial({ color: 0x9ff3ff });
    const laserGeometry = new THREE.BoxGeometry(0.3, 0.3, 3.5);
    const explosionGeometry = new THREE.SphereGeometry(1, 12, 8);
    const explosionMaterial = new THREE.MeshBasicMaterial({ color: 0xffa640, transparent: true, opacity: 0.85 });

    const makeShip = (name, color, controls) => {
      const group = new THREE.Group();
      const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.3 });
      const hull = new THREE.Mesh(hullGeometry, paint);
      const wings = new THREE.Mesh(wingGeometry, paint);
      wings.position.z = -0.6;
      const engine = new THREE.Mesh(engineGeometry, engineMaterial);
      engine.position.z = -2.2;
      group.add(hull, wings, engine);
      scene.add(group);
      return {
        name,
        color,
        controls,
        human: Boolean(controls),
        mesh: group,
        laser: new THREE.MeshBasicMaterial({ color }),
        route: 0,
        lateral: 0,
        height: 0,
        v: CRUISE_SPEED,
        hp: MAX_HP,
        kills: 0,
        alive: true,
        respawn: 0,
        invuln: 0,
        cooldown: 0,
        finished: false,
        ai: { timer: 0, lateral: 0, height: 0, speed: CRUISE_SPEED }
      };
    };
    const ships = [
      makeShip("P1", HUMAN_COLORS[0], PLAYER_CONTROLS[0]),
      makeShip("P2", HUMAN_COLORS[1], PLAYER_CONTROLS[1]),
      ...Array.from({ length: AI_COUNT }, (_, i) => makeShip(`AI ${i + 1}`, AI_COLORS[i % AI_COLORS.length], null))
    ];
    const humans = ships.filter((ship) => ship.human);
    const projectiles = [];
    const explosions = [];
    const finishOrder = [];
    let matchOver = false;
    let restartTimer = 0;

    const fire = (ship) => {
      const mesh = new THREE.Mesh(laserGeometry, ship.laser);
      scene.add(mesh);
      projectiles.push({ owner: ship, mesh, route: ship.route + 3 / unitsPerSample, lateral: ship.lateral, height: ship.height, life: LASER_LIFE });
      ship.cooldown = LASER_COOLDOWN;
    };

    const explode = (position) => {
      const mesh = new THREE.Mesh(explosionGeometry, explosionMaterial);
      mesh.position.copy(position);
      scene.add(mesh);
      explosions.push({ mesh, life: 0.5 });
    };

    const damage = (target, attacker) => {
      target.hp -= HIT_DAMAGE;
      if (target.hp > 0) return;
      target.alive = false;
      target.respawn = RESPAWN_TIME;
      target.mesh.visible = false;
      attacker.kills += 1;
      explode(target.mesh.position);
    };

    const resetRace = () => {
      ships.forEach((ship, index) => {
        ship.route = -index * 9;
        ship.lateral = ((index % 3) - 1) * 5;
        ship.height = 0;
        ship.v = CRUISE_SPEED;
        ship.hp = MAX_HP;
        ship.kills = 0;
        ship.alive = true;
        ship.respawn = 0;
        ship.invuln = 1.5;
        ship.cooldown = 0;
        ship.finished = false;
        ship.mesh.visible = true;
        ship.ai.timer = 0;
        placeAt(ship.mesh, ship.route, ship.lateral, ship.height);
      });
      for (const shot of projectiles) scene.remove(shot.mesh);
      for (const blast of explosions) scene.remove(blast.mesh);
      projectiles.length = 0;
      explosions.length = 0;
      finishOrder.length = 0;
      matchOver = false;
      restartTimer = 0;
    };

    const updateAi = (ship, dt) => {
      const ai = ship.ai;
      ai.timer -= dt;
      if (ai.timer <= 0) {
        ai.timer = 2 + Math.random() * 2.5;
        ai.lateral = (Math.random() * 2 - 1) * (LANE_LIMIT - 3);
        ai.height = (Math.random() * 2 - 1) * (HEIGHT_LIMIT - 2);
        ai.speed = 30 + Math.random() * 12;
      }
      ship.v = approach(ship.v, ai.speed, 14 * dt);
      ship.lateral = approach(ship.lateral, ai.lateral, 6 * dt);
      ship.height = approach(ship.height, ai.height, 4 * dt);
    };

    // An AI ship fires when a rival is ahead in its lane, within laser range.
    const aiTryFire = (ship) => {
      if (ship.cooldown > 0) return;
      const rivalAhead = ships.some((other) => {
        if (other === ship || !other.alive || other.invuln > 0) return false;
        const ahead = loopGap(other.route, ship.route) * unitsPerSample;
        return ahead > 4 && ahead < 70 && Math.abs(other.lateral - ship.lateral) < 4 && Math.abs(other.height - ship.height) < 3;
      });
      if (rivalAhead) fire(ship);
    };

    const updateShip = (ship, dt) => {
      ship.cooldown = Math.max(0, ship.cooldown - dt);
      ship.invuln = Math.max(0, ship.invuln - dt);
      if (!ship.alive) {
        ship.respawn -= dt;
        if (ship.respawn <= 0) {
          ship.alive = true;
          ship.hp = MAX_HP;
          ship.invuln = INVULN_TIME;
          ship.lateral = 0;
          ship.height = 0;
          ship.v = CRUISE_SPEED;
          ship.mesh.visible = true;
        }
        return;
      }

      if (ship.human && !ship.finished) {
        const c = ship.controls;
        const throttle = (keys.has(c.forward) ? 1 : 0) - (keys.has(c.back) ? 1 : 0);
        const targetSpeed = throttle > 0 ? MAX_SPEED : throttle < 0 ? MIN_SPEED : CRUISE_SPEED;
        ship.v = approach(ship.v, targetSpeed, (throttle ? 22 : 6) * dt);
        const steer = (keys.has(c.right) ? 1 : 0) - (keys.has(c.left) ? 1 : 0);
        ship.lateral = clamp(ship.lateral + steer * 18 * dt, LANE_LIMIT);
        const lift = (keys.has(c.up) ? 1 : 0) - (keys.has(c.down) ? 1 : 0);
        ship.height = clamp(ship.height + lift * 12 * dt, HEIGHT_LIMIT);
        if (keys.has(c.fire) && ship.cooldown === 0) fire(ship);
      } else if (!ship.human) {
        updateAi(ship, dt);
        if (!ship.finished) aiTryFire(ship);
      } else {
        ship.v = approach(ship.v, CRUISE_SPEED, 6 * dt);
      }

      ship.route += (ship.v * dt) / unitsPerSample;
      if (!ship.finished && ship.route >= LAPS * SAMPLES) {
        ship.finished = true;
        finishOrder.push(ship);
      }
      placeAt(ship.mesh, ship.route, ship.lateral, ship.height);
    };

    const standings = () => [...finishOrder, ...ships.filter((ship) => !ship.finished).sort((a, b) => b.route - a.route)];
    const lapOf = (ship) => Math.min(LAPS, Math.max(0, Math.floor(ship.route / SAMPLES)) + 1);

    resetRace();

    return {
      update(dt) {
        if (matchOver) {
          restartTimer -= dt;
          if (restartTimer <= 0) resetRace();
        }

        ships.forEach((ship) => updateShip(ship, dt));

        for (const shot of projectiles) {
          shot.life -= dt;
          shot.route += (LASER_SPEED * dt) / unitsPerSample;
          for (const ship of ships) {
            if (shot.life <= 0 || ship === shot.owner || !ship.alive || ship.invuln > 0) continue;
            const gap = loopGap(ship.route, shot.route) * unitsPerSample;
            if (Math.abs(gap) < SHIP_RADIUS + 1.5 && Math.abs(ship.lateral - shot.lateral) < SHIP_RADIUS && Math.abs(ship.height - shot.height) < SHIP_RADIUS) {
              shot.life = 0;
              damage(ship, shot.owner);
            }
          }
          placeAt(shot.mesh, shot.route, shot.lateral, shot.height);
        }
        for (let i = projectiles.length - 1; i >= 0; i--) {
          if (projectiles[i].life > 0) continue;
          scene.remove(projectiles[i].mesh);
          projectiles.splice(i, 1);
        }

        for (let i = explosions.length - 1; i >= 0; i--) {
          const blast = explosions[i];
          blast.life -= dt;
          blast.mesh.scale.setScalar(1 + (0.5 - blast.life) * 12);
          if (blast.life > 0) continue;
          scene.remove(blast.mesh);
          explosions.splice(i, 1);
        }

        if (!matchOver && humans.every((human) => human.finished)) {
          matchOver = true;
          restartTimer = RESTART_DELAY;
        }

        const focus = new THREE.Vector3();
        humans.forEach((human) => focus.add(human.mesh.position));
        focus.multiplyScalar(1 / humans.length);
        const forward = path[sampleIndex(humans[0].route)].t;
        const separation = humans[0].mesh.position.distanceTo(humans[1].mesh.position);
        const desired = focus
          .clone()
          .addScaledVector(forward, -(18 + Math.min(30, separation * 0.6)))
          .addScaledVector(UP, 6 + Math.min(10, separation * 0.2));
        camera.position.lerp(desired, Math.min(1, dt * 4));
        camera.lookAt(focus.clone().addScaledVector(forward, 8));

        const order = standings();
        const row = (ship) => {
          const status = ship.alive ? `HP ${ship.hp}` : `respawn ${Math.ceil(ship.respawn)}s`;
          return `${ship.name} ${status} · Lap ${lapOf(ship)}/${LAPS} · Kills ${ship.kills} · Pos ${order.indexOf(ship) + 1}/${ships.length}`;
        };
        const banner = matchOver ? ` · Race over, restarting in ${Math.ceil(restartTimer)}s` : "";
        hud.textContent = `Luna Wars · ${humans.map(row).join(" | ")}${banner}`;
      }
    };
  }
};
