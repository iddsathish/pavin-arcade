// Bumble Boy Racing: ships race a looping route through space and fire lasers at rivals ahead.
// The route is a guide, not a wall: ships can fly anywhere. Two players share one keyboard.
const SAMPLES = 900;
const LAPS = 3;
const GATE_COUNT = 18;
const AI_LATERAL_RANGE = 11;
const AI_HEIGHT_RANGE = 5;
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
const COUNTDOWN_TIME = 3;
// Pilots from the Universe Crazy roster: [name, special]. The boss Entity.exe is left out.
const ROSTER = [
  ["Bumble Boy", "Stinger Shot"], ["Robot Boy", "Coffee Rush"], ["Nova Fox", "Starburst"], ["Cinder Titan", "Groundquake"],
  ["Glitch", "Phase Blink"], ["Tide Runner", "Tidal Wave"], ["Moss Hopper", "Tongue Lash"], ["Rex Rumble", "Fire Breath"],
  ["Monkeyman", "Banana Peel"], ["Surface Lizard", "Tongue Lash"], ["Dune Piper", "Dust Devil"], ["Frostling", "Frost Nova"],
  ["Shade Wraith", "Shadow Dash"], ["Pinwheel Pup", "Comet Chain"], ["Shell Beetle", "Shell Guard"], ["Gusty Glider", "Gale Gust"],
  ["Ghost Boy", "Phantom Warp"], ["Mister Star", "Nova Shower"], ["Fleet Stubby", "Stubby Blitz"], ["Stickman", "Stick Dash"],
  ["Larry", "Power Dash"], ["Bob", "Belly Slam"], ["Michael", "Visor Bolt"], ["Rand", "Chaos Burst"],
  ["Robert", "Steel Charge"], ["Stately Bopper", "Top-Hat Slam"], ["Pew Stickman", "Laser Pew"], ["Liz", "Star Shower"],
  ["Cindy", "Star Pop"], ["Munchy", "Snack Snatch"], ["Cryptokin", "Cryptic Rift"], ["Greg", "—"],
  ["Birdew", "Flight"], ["Alieny", "Abduct Pulse"], ["DOPS", "Pulse Wave"], ["Secret Cartoon Guy", "Anvil Drop"],
  ["Jingle Elf", "Candy Cane Sting"], ["Frosty Gent", "Snowball Sting"], ["Lost Apple", "Apple Core Slam"], ["Jim", "Chill Wave"],
  ["Immy", "Spark Blink"], ["Pixel Pal", "Laser Pixel"], ["Flame Knight", "Flame Breath"], ["Frostbite", "Ice Wave"],
  ["Shadow Cat", "Shadow Pounce"], ["Thunderbolt", "Lightning Dash"], ["Captain Claw", "Pincer Bite"], ["Astro Duck", "Quack Stars"],
  ["Cyber Ninja", "Neon Blink"], ["Slime King", "Slime Bounce"], ["Rocket Pup", "Rocket Bark"], ["Magma Orb", "Magma Blast"],
  ["Clockwork", "Gear Shot"], ["Cosmic Owl", "Star Swoop"], ["Neon Panda", "Bamboo Slam"], ["Pirate Bones", "Bone Chop"],
  ["Cactus Jack", "Needle Volley"], ["Bubble Pop", "Bubble Surge"], ["Laser Bear", "Bear Beam"], ["Turbo Snail", "Shell Drift"],
  ["Volt Bunny", "Volt Chain"], ["Golden Knight", "Royal Impact"], ["Cheese Wizard", "Fondue Boulder"], ["Disco Agent", "Disco Flash"],
  ["Iron Beaver", "Timber Pound"], ["Star Jelly", "Jelly Pull"], ["Comet Kid", "Comet Dash"], ["Spooky Bat", "Night Swoop"],
  ["Mega Toad", "Mega Tongue"], ["Galaxy Dragon", "Fire Breed"], ["Omega Bot", "Omega Rift"], ["Polar Pete", "Coffee Spill"]
];
const PLAYER_CONTROLS = [
  { forward: "KeyW", back: "KeyS", left: "KeyA", right: "KeyD", up: "KeyR", down: "KeyF", fire: "Space" },
  { forward: "ArrowUp", back: "ArrowDown", left: "ArrowLeft", right: "ArrowRight", up: "ShiftRight", down: "ControlRight", fire: "Enter" }
];

const approach = (value, target, step) => (value < target ? Math.min(target, value + step) : Math.max(target, value - step));
// How far route position `a` is ahead of `b`, in samples, wrapped to half a lap either way.
const loopGap = (a, b) => ((((a - b) % SAMPLES) + SAMPLES * 1.5) % SAMPLES) - SAMPLES / 2;
const sampleIndex = (route) => ((Math.floor(route) % SAMPLES) + SAMPLES) % SAMPLES;

export const lunaWars = {
  id: "luna-wars",
  title: "Bumble Boy Racing",
  category: "Racing",
  tag: "Pick a Universe Crazy pilot, then race a space loop in first person and fire lasers at rivals. P1: A/D pick, Space locks, WASD drive, R/F lift, Space fires. P2: arrows pick, Enter locks, arrows drive, Right Shift/Ctrl lift, Enter fires. Q swaps the cockpit view between P1 and P2.",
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

    const makeShip = (controls) => {
      const group = new THREE.Group();
      const paint = new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.3 });
      const hull = new THREE.Mesh(hullGeometry, paint);
      const wings = new THREE.Mesh(wingGeometry, paint);
      wings.position.z = -0.6;
      const engine = new THREE.Mesh(engineGeometry, engineMaterial);
      engine.position.z = -2.2;
      group.add(hull, wings, engine);
      scene.add(group);
      return {
        name: "",
        special: "",
        pilot: -1,
        controls,
        human: Boolean(controls),
        locked: false,
        mesh: group,
        paint,
        laser: new THREE.MeshBasicMaterial(),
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
      makeShip(PLAYER_CONTROLS[0]),
      makeShip(PLAYER_CONTROLS[1]),
      ...Array.from({ length: AI_COUNT }, () => makeShip(null))
    ];
    const humans = ships.filter((ship) => ship.human);
    const ais = ships.filter((ship) => !ship.human);
    const applyPilot = (ship, index) => {
      const [name, special] = ROSTER[index];
      ship.pilot = index;
      ship.name = name;
      ship.special = special;
      const color = new THREE.Color().setHSL(index / ROSTER.length, 0.75, 0.55);
      ship.paint.color.copy(color);
      ship.laser.color.copy(color);
    };
    // Next roster entry in direction `dir` that no other ship has picked.
    const nextPilot = (ship, dir) => {
      let index = ship.pilot;
      for (let step = 0; step < ROSTER.length; step++) {
        index = (index + dir + ROSTER.length) % ROSTER.length;
        if (!ships.some((other) => other !== ship && other.pilot === index)) return index;
      }
      return ship.pilot;
    };
    // The pilot select room: a big screen in front of the camera showing the roster and each player's pick.
    const panelCanvas = document.createElement("canvas");
    panelCanvas.width = 1280;
    panelCanvas.height = 720;
    const panelContext = panelCanvas.getContext("2d");
    const panelTexture = new THREE.CanvasTexture(panelCanvas);
    panelTexture.colorSpace = THREE.SRGBColorSpace;
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(18, 10.125), new THREE.MeshBasicMaterial({ map: panelTexture }));
    panel.visible = false;
    scene.add(panel);
    let panelKey = "";
    const cardColor = (index) => `hsl(${(index / ROSTER.length) * 360} 60% 30%)`;
    const ringColors = ["#7fd8ff", "#ffb84d"];
    const COLS = 12;
    const drawSelectRoom = () => {
      const key = `${phase}|${Math.ceil(countdown)}|${ships.map((s) => `${s.pilot}${s.locked ? "L" : ""}`).join(",")}`;
      if (key === panelKey) return;
      panelKey = key;
      const ctx = panelContext;
      const cellW = 80;
      const cellH = 96;
      const gridX = 40;
      const gridY = 90;
      ctx.fillStyle = "#05070f";
      ctx.fillRect(0, 0, 1280, 720);
      ctx.fillStyle = "#e8f4ff";
      ctx.font = "bold 34px sans-serif";
      ctx.fillText("Bumble Boy Racing · Pick your pilot", 40, 60);
      ROSTER.forEach(([name], index) => {
        const x = gridX + (index % COLS) * cellW;
        const y = gridY + Math.floor(index / COLS) * cellH;
        ctx.fillStyle = cardColor(index);
        ctx.fillRect(x + 3, y + 3, cellW - 6, cellH - 6);
        ctx.fillStyle = "#ffffff";
        ctx.font = "12px sans-serif";
        ctx.fillText(name, x + 8, y + cellH - 12, cellW - 16);
      });
      ships.forEach((ship) => {
        if (ship.pilot < 0) return;
        const x = gridX + (ship.pilot % COLS) * cellW;
        const y = gridY + Math.floor(ship.pilot / COLS) * cellH;
        const seat = humans.indexOf(ship);
        const color = ship.human ? ringColors[seat] : "#9aa4b8";
        ctx.strokeStyle = color;
        ctx.lineWidth = ship.human ? 5 : 2;
        ctx.strokeRect(x + 4, y + 4, cellW - 8, cellH - 8);
        ctx.fillStyle = ship.human && ship.locked ? color : "#05070f";
        ctx.fillRect(x + 4, y + 4, 40, 18);
        ctx.fillStyle = ship.human && ship.locked ? "#05070f" : color;
        ctx.font = "bold 13px sans-serif";
        ctx.fillText(ship.human ? `P${seat + 1}` : "AI", x + 9, y + 18);
      });
      humans.forEach((human, seat) => {
        const x = 1020;
        const y = 90 + seat * 300;
        const w = 230;
        const h = 270;
        ctx.fillStyle = "#101a2c";
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = ringColors[seat];
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = ringColors[seat];
        ctx.font = "bold 22px sans-serif";
        ctx.fillText(`P${seat + 1}`, x + 14, y + 34);
        ctx.fillStyle = cardColor(human.pilot);
        ctx.fillRect(x + 14, y + 50, w - 28, 14);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 26px sans-serif";
        ctx.fillText(human.name, x + 14, y + 110, w - 28);
        ctx.fillStyle = "#c8d6ff";
        ctx.font = "20px sans-serif";
        ctx.fillText(`Special: ${human.special}`, x + 14, y + 150, w - 28);
        ctx.fillStyle = human.locked ? "#7dffb2" : "#9aa4b8";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText(human.locked ? "LOCKED IN" : "Picking...", x + 14, y + 200);
        ctx.fillStyle = "#9aa4b8";
        ctx.font = "16px sans-serif";
        const help = human.locked ? "Back key unlocks" : seat === 0 ? "A/D browse, Space locks" : "Left/Right browse, Enter locks";
        ctx.fillText(help, x + 14, y + 240, w - 28);
      });
      ctx.fillStyle = "#e8f4ff";
      ctx.font = "bold 24px sans-serif";
      const footer = phase === "countdown" ? `Race starts in ${Math.ceil(countdown)}` : "Both pilots lock in to start the race";
      ctx.fillText(footer, 40, 705);
      panelTexture.needsUpdate = true;
    };

    let phase = "select";
    let countdown = 0;
    let viewer = humans[0];
    let lastKeys = new Set();
    const justPressed = (code) => keys.has(code) && !lastKeys.has(code);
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
        ai.lateral = (Math.random() * 2 - 1) * AI_LATERAL_RANGE;
        ai.height = (Math.random() * 2 - 1) * AI_HEIGHT_RANGE;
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
        }
        return;
      }

      if (ship.human && !ship.finished) {
        const c = ship.controls;
        const throttle = (keys.has(c.forward) ? 1 : 0) - (keys.has(c.back) ? 1 : 0);
        const targetSpeed = throttle > 0 ? MAX_SPEED : throttle < 0 ? MIN_SPEED : CRUISE_SPEED;
        ship.v = approach(ship.v, targetSpeed, (throttle ? 22 : 6) * dt);
        const steer = (keys.has(c.right) ? 1 : 0) - (keys.has(c.left) ? 1 : 0);
        ship.lateral += steer * 18 * dt;
        const lift = (keys.has(c.up) ? 1 : 0) - (keys.has(c.down) ? 1 : 0);
        ship.height += lift * 12 * dt;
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

    // Back to pilot selection: ships line up on the grid and AI rivals draw new pilots.
    const enterSelect = () => {
      phase = "select";
      resetRace();
      humans.forEach((human) => {
        human.locked = false;
      });
      const taken = new Set(humans.map((human) => human.pilot));
      for (const ship of ais) {
        let index;
        do {
          index = Math.floor(Math.random() * ROSTER.length);
        } while (taken.has(index));
        taken.add(index);
        applyPilot(ship, index);
      }
    };
    applyPilot(humans[0], 0);
    applyPilot(humans[1], 1);
    enterSelect();

    const updateRace = (dt) => {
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

    };

    const updateSelect = () => {
      for (const human of humans) {
        const c = human.controls;
        if (human.locked) {
          if (justPressed(c.back)) human.locked = false;
          continue;
        }
        if (justPressed(c.left)) applyPilot(human, nextPilot(human, -1));
        if (justPressed(c.right)) applyPilot(human, nextPilot(human, 1));
        if (justPressed(c.fire)) human.locked = true;
      }
      if (humans.every((human) => human.locked)) {
        phase = "countdown";
        countdown = COUNTDOWN_TIME;
      }
    };

    // First person: the camera sits in the viewer's cockpit and their own hull is hidden.
    const updateCamera = () => {
      if (phase === "select") {
        for (const ship of ships) ship.mesh.visible = false;
        panel.visible = true;
        drawSelectRoom();
        camera.position.set(0, 0, 12);
        camera.lookAt(0, 0, 0);
        return;
      }
      panel.visible = false;
      if (justPressed("KeyQ")) viewer = humans[(humans.indexOf(viewer) + 1) % humans.length];
      const living = humans.filter((human) => human.alive);
      if (living.length && !viewer.alive) viewer = living[0];
      for (const ship of ships) ship.mesh.visible = ship.alive && ship !== viewer;

      const frame = path[sampleIndex(viewer.route)];
      camera.position.copy(viewer.mesh.position).addScaledVector(frame.t, 0.8).addScaledVector(UP, 0.4);
      camera.lookAt(camera.position.clone().addScaledVector(frame.t, 30));
    };

    const raceRow = (order) => (ship) => {
      const status = ship.alive ? `HP ${ship.hp}` : `respawn ${Math.ceil(ship.respawn)}s`;
      return `${ship.name} ${status} · Lap ${lapOf(ship)}/${LAPS} · Kills ${ship.kills} · Pos ${order.indexOf(ship) + 1}/${ships.length}`;
    };

    return {
      update(dt) {
        if (phase === "select") {
          updateSelect();
        } else if (phase === "countdown") {
          countdown -= dt;
          if (countdown <= 0) phase = "race";
        } else {
          updateRace(dt);
          if (matchOver) {
            restartTimer -= dt;
            if (restartTimer <= 0) enterSelect();
          }
        }

        updateCamera();

        if (phase === "select") {
          hud.textContent = "Bumble Boy Racing · Pick your pilot on the select screen";
        } else if (phase === "countdown") {
          hud.textContent = `Bumble Boy Racing · Starting in ${Math.ceil(countdown)}`;
        } else {
          const order = standings();
          const banner = matchOver ? ` · Race over, pick pilots in ${Math.ceil(restartTimer)}s` : "";
          hud.textContent = `Bumble Boy Racing · ${humans.map(raceRow(order)).join(" | ")}${banner}`;
        }
        lastKeys = new Set(keys);
      }
    };
  }
};

