// A walkable 3D arcade room. Each cabinet launches its game when you press E or click its screen.
const ROOM = 30;
const WALK_SPEED = 7;
const INTERACT_RANGE = 6;
const EXTRA_CABINETS = 4;
const PORTAL_RANGE = 3;
const EYE_HEIGHT = 1.65;
const TURN_SPEED = 2.2;
const TALK_RANGE = 3.5;
const TERMINAL = { x: 24, z: -20 };
const ROBOT_LINES = [
  "Welcome to the lab. Every cabinet here runs a game that someone built.",
  "I'm practising for the high-score board. Beat my time if you can.",
  "The factory builds new cabinets when the lab is quiet.",
  "Use the terminal by the wall to pick a game from the list.",
];
// The laboratory sits behind a glass wall on the right side of the room, with a doorway.
const LAB_WALL_X = 7;
const LAB_DOOR_FROM = 8;
const LAB_DOOR_TO = 14;
const LAB_MIN_Z = -24;
const LAB_MAX_Z = 28;
const BENCHES = [
  { x: 12, z: -10 },
  { x: 20, z: -10 },
  { x: 12, z: 2 },
  { x: 20, z: 2 },
];
const ROBOT_PATHS = [
  { name: "Robot K-1", cx: 16, cz: -4, radius: 2, speed: 0.6, phase: 0 },
  { name: "Robot V-2", cx: 22, cz: 16, radius: 2.5, speed: 0.45, phase: 2 },
  { name: "Robot B-4", cx: 12, cz: 18, radius: 2, speed: 0.7, phase: 4 },
];

function screenTexture(THREE, title, category, action) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 0, 320);
  gradient.addColorStop(0, "#1d3a7a");
  gradient.addColorStop(1, "#05060f");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 320);
  ctx.textAlign = "center";
  ctx.fillStyle = "#7fc4ff";
  ctx.font = "bold 22px system-ui, sans-serif";
  ctx.fillText(category.toUpperCase(), 256, 70);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 46px system-ui, sans-serif";
  ctx.fillText(title, 256, 170);
  ctx.fillStyle = "#ffd166";
  ctx.font = "600 24px system-ui, sans-serif";
  ctx.fillText(action, 256, 250);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function canvasTexture(THREE, width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawCode(ctx, width, height) {
  ctx.fillStyle = "#0b1a2e";
  ctx.fillRect(0, 0, width, height);
  const colors = ["#7fc4ff", "#7dffb2", "#ffd166", "#c9a7ff"];
  for (let row = 0; row < 12; row++) {
    ctx.fillStyle = colors[row % colors.length];
    ctx.fillRect(14 + (row % 3) * 16, 12 + row * 12, 30 + ((row * 37) % 150), 5);
  }
}

function drawSign(ctx, width, height) {
  ctx.fillStyle = "#070b18";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#00e5ff";
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, width - 16, height - 16);
  ctx.fillStyle = "#00e5ff";
  ctx.font = "bold 84px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("LABORATORY", width / 2, height / 2);
}

function addLaptop(THREE, scene, x, y, z, screenMap, baseMaterial) {
  const laptop = new THREE.Group();
  laptop.position.set(x, y, z);
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.8), baseMaterial);
  base.position.y = 0.03;
  const lid = new THREE.Group();
  lid.position.set(0, 0.06, -0.4);
  lid.rotation.x = -0.25;
  const shell = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 0.04), baseMaterial);
  shell.position.y = 0.36;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.62), new THREE.MeshBasicMaterial({ map: screenMap }));
  screen.position.set(0, 0.36, 0.025);
  lid.add(shell, screen);
  laptop.add(base, lid);
  scene.add(laptop);
}

function buildRobot(THREE, scene, path) {
  const group = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0xd8dde6, metalness: 0.7, roughness: 0.3 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1f2a, metalness: 0.4, roughness: 0.5 });
  const visorMaterial = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 0.5, 16), dark);
  base.position.y = 0.25;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.0, 0.7), metal);
  torso.position.y = 1.0;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.55, 0.6), metal);
  head.position.y = 1.99;
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.2, 0.02), visorMaterial);
  visor.position.set(0, 2.0, 0.31);
  group.add(base, torso, head, visor);
  for (const x of [-0.6, 0.6]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.8, 0.2), metal);
    arm.position.set(x, 1.0, 0);
    group.add(arm);
  }
  group.traverse((object) => {
    if (object.isMesh) object.castShadow = true;
  });
  scene.add(group);
  return { ...path, group, talks: 0 };
}

function drawTerminal(ctx, width, height) {
  ctx.fillStyle = "#04140c";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#7dffb2";
  ctx.font = "bold 26px monospace";
  ctx.textAlign = "left";
  ctx.fillText("PAVIN LAB TERMINAL", 14, 40);
  ctx.font = "20px monospace";
  ctx.fillText("> press E to use", 14, 80);
}

function buildTerminal(THREE, scene, position) {
  const group = new THREE.Group();
  group.position.set(position.x, 0, position.z);
  const steel = new THREE.MeshStandardMaterial({ color: 0xaab4c8, metalness: 0.7, roughness: 0.3 });
  const desk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1, 1.1), steel);
  desk.position.y = 0.5;
  const monitor = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 0.1), new THREE.MeshStandardMaterial({ color: 0x14171f }));
  monitor.position.set(0, 1.55, -0.2);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 0.92),
    new THREE.MeshBasicMaterial({ map: canvasTexture(THREE, 256, 160, drawTerminal) })
  );
  screen.position.set(0, 1.55, -0.14);
  const glow = new THREE.PointLight(0x7dffb2, 3, 6);
  glow.position.set(0, 2, 1);
  group.add(desk, monitor, screen, glow);
  scene.add(group);
}

// Two arms in first person, parented to the scene and placed each frame in front of the camera.
function buildFirstPersonArms(THREE, scene) {
  const sleeve = new THREE.MeshStandardMaterial({ color: 0x2b3d66, roughness: 0.7 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xe0ac86, roughness: 0.6 });
  return [0, 1].map(() => {
    const arm = new THREE.Group();
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.3, 6, 12), sleeve);
    upper.position.set(0, -0.12, -0.04);
    upper.rotation.x = -0.35;
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.28, 6, 12), skin);
    forearm.position.set(0, -0.36, -0.2);
    forearm.rotation.x = -1.0;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), skin);
    hand.position.set(0, -0.5, -0.36);
    arm.add(upper, forearm, hand);
    scene.add(arm);
    return arm;
  });
}

function buildLab(THREE, scene) {
  const widthX = ROOM - LAB_WALL_X;
  const lengthZ = LAB_MAX_Z - LAB_MIN_Z;
  const centerX = (ROOM + LAB_WALL_X) / 2;
  const centerZ = (LAB_MAX_Z + LAB_MIN_Z) / 2;

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(widthX, lengthZ),
    new THREE.MeshStandardMaterial({ color: 0x22325c, roughness: 0.3, metalness: 0.1 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(centerX, 0.02, centerZ);
  floor.receiveShadow = true;
  scene.add(floor);

  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x2a2f44, metalness: 0.6, roughness: 0.4 });
  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x9fd8ff,
    transparent: true,
    opacity: 0.22,
    roughness: 0.05,
    metalness: 0.2,
    depthWrite: false,
  });
  const addGlassWall = (fromZ, toZ) => {
    const length = toZ - fromZ;
    const z = (fromZ + toZ) / 2;
    const pane = new THREE.Mesh(new THREE.BoxGeometry(0.12, 7, length), glassMaterial);
    pane.position.set(LAB_WALL_X, 3.5, z);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.25, length), frameMaterial);
    rail.position.set(LAB_WALL_X, 7.1, z);
    scene.add(pane, rail);
  };
  addGlassWall(LAB_MIN_Z, LAB_DOOR_FROM);
  addGlassWall(LAB_DOOR_TO, LAB_MAX_Z);

  const lintel = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1, LAB_DOOR_TO - LAB_DOOR_FROM),
    frameMaterial
  );
  lintel.position.set(LAB_WALL_X, 7.5, (LAB_DOOR_FROM + LAB_DOOR_TO) / 2);
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(4, 1),
    new THREE.MeshBasicMaterial({ map: canvasTexture(THREE, 512, 128, drawSign) })
  );
  sign.position.set(LAB_WALL_X - 0.1, 6.2, (LAB_DOOR_FROM + LAB_DOOR_TO) / 2);
  sign.rotation.y = -Math.PI / 2;
  scene.add(lintel, sign);

  const steel = new THREE.MeshStandardMaterial({ color: 0xaab4c8, metalness: 0.7, roughness: 0.3 });
  const laptopBase = new THREE.MeshStandardMaterial({ color: 0x2b2f3a, metalness: 0.5, roughness: 0.4 });
  const laptopScreen = canvasTexture(THREE, 256, 160, drawCode);
  const flaskMaterial = new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.35, roughness: 0.05 });
  const liquidMaterial = new THREE.MeshStandardMaterial({ color: 0x35ffa0, emissive: 0x11aa66, emissiveIntensity: 0.6 });
  for (const { x, z } of BENCHES) {
    const top = new THREE.Mesh(new THREE.BoxGeometry(4, 0.12, 1.6), steel);
    top.position.set(x, 1.0, z);
    top.castShadow = true;
    top.receiveShadow = true;
    scene.add(top);
    for (const dx of [-1.8, 1.8]) {
      for (const dz of [-0.65, 0.65]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1, 0.12), steel);
        leg.position.set(x + dx, 0.5, z + dz);
        scene.add(leg);
      }
    }
    addLaptop(THREE, scene, x - 0.9, 1.06, z, laptopScreen, laptopBase);
    const flask = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.6, 16), flaskMaterial);
    flask.position.set(x + 1, 1.36, z);
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.3, 16), liquidMaterial);
    liquid.position.set(x + 1, 1.25, z);
    scene.add(flask, liquid);
  }

  const machineMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1f2e, metalness: 0.6, roughness: 0.35 });
  const ledColors = [new THREE.Color(0x00ff99), new THREE.Color(0xffb000), new THREE.Color(0x00b7ff)];
  const dimLed = new THREE.Color(0x101418);
  const leds = [];
  for (const z of [-16, 12]) {
    const x = ROOM - 4;
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.6, 1.6), machineMaterial);
    body.position.set(x, 1.8, z);
    body.castShadow = true;
    scene.add(body);
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 2; col++) {
        const material = new THREE.MeshBasicMaterial({ color: 0x101418 });
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.12), material);
        led.position.set(x - 1.11, 0.8 + row * 0.5, z - 0.4 + col * 0.8);
        scene.add(led);
        leds.push({ material, color: ledColors[(row + col) % ledColors.length], phase: row * 0.9 + col * 1.7 });
      }
    }
  }

  const robots = ROBOT_PATHS.map((path) => buildRobot(THREE, scene, path));

  return {
    robots,
    update(elapsed) {
      for (const led of leds) {
        const on = Math.sin(elapsed * 3 + led.phase) > -0.3;
        led.material.color.copy(on ? led.color : dimLed);
      }
      for (const robot of robots) {
        const angle = robot.phase + elapsed * robot.speed;
        robot.group.position.set(
          robot.cx + Math.cos(angle) * robot.radius,
          0,
          robot.cz + Math.sin(angle) * robot.radius
        );
        robot.group.rotation.y = Math.atan2(-Math.sin(angle), Math.cos(angle));
      }
    },
  };
}

export function lobbyDefinition(games, onPlay) {
  return {
    title: "Arcade Room",
    create(kit) {
      const { THREE, scene, camera, renderer, keys, hud, addGround } = kit;
      addGround(ROOM * 4, 0x0f1a3a);

      const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1640, roughness: 0.9 });
      const addWall = (w, h, d, x, y, z) => {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMaterial);
        wall.position.set(x, y, z);
        wall.receiveShadow = true;
        scene.add(wall);
      };
      addWall(ROOM * 2, 8, 1, 0, 4, -ROOM);
      addWall(ROOM * 2, 8, 1, 0, 4, ROOM);
      addWall(1, 8, ROOM * 2, -ROOM, 4, 0);
      addWall(1, 8, ROOM * 2, ROOM, 4, 0);

      const backZ = -ROOM + 3;
      const cabinetMaterial = new THREE.MeshStandardMaterial({ color: 0x151826, roughness: 0.5, metalness: 0.2 });
      // Extra machines are placeholders with no game attached yet.
      const slots = [...games, ...Array.from({ length: EXTRA_CABINETS }, () => null)];
      const cabinets = slots.map((game, index) => {
        const x = (index - (slots.length - 1) / 2) * 9;
        const group = new THREE.Group();
        group.position.set(x, 0, backZ);
        const body = new THREE.Mesh(new THREE.BoxGeometry(3, 4.2, 2), cabinetMaterial);
        body.position.y = 2.1;
        body.castShadow = true;
        const label = game ?? { title: "Coming Soon", category: "Arcade" };
        const texture = screenTexture(THREE, label.title, label.category, game ? "PRESS E TO PLAY" : "NEW GAMES SOON");
        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(2.4, 1.6),
          new THREE.MeshStandardMaterial({ map: texture, emissiveMap: texture, emissive: 0xffffff, emissiveIntensity: 0.9 })
        );
        screen.position.set(0, 2.8, 1.01);
        const glow = new THREE.PointLight(0x6aa8ff, 4, 8);
        glow.position.set(0, 3, 2.5);
        group.add(body, screen, glow);
        scene.add(group);
        return { game, x, z: backZ, body, screen };
      });

      const arms = buildFirstPersonArms(THREE, scene);
      buildTerminal(THREE, scene, TERMINAL);

      // The portal on the left wall starts Racer 3D when you walk into it.
      const portalGame = games.find((game) => game.title === "Racer 3D");
      const portal = new THREE.Group();
      portal.position.set(-ROOM + 1.5, 3, 0);
      portal.rotation.y = Math.PI / 2;
      const portalRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.2, 0.18, 16, 48),
        new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 2 })
      );
      const portalDisc = new THREE.Mesh(
        new THREE.CircleGeometry(2, 40),
        new THREE.MeshBasicMaterial({ color: 0x3a1cff, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
      );
      portal.add(portalRing, portalDisc, new THREE.PointLight(0x00e5ff, 6, 12));
      scene.add(portal);

      const lab = buildLab(THREE, scene);

      const player = { x: 0, z: ROOM - 6, yaw: 0 };
      let prevKeys = new Set();
      const justPressed = (code) => keys.has(code) && !prevKeys.has(code);
      let nearest = null;
      let dragging = false;
      let terminalOpen = false;
      let lastRobotLine = null;

      const talkTo = (robot) => {
        const line = ROBOT_LINES[robot.talks % ROBOT_LINES.length];
        robot.talks += 1;
        lastRobotLine = { robot, text: `${robot.name}: "${line}"` };
      };

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onClick = (event) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const robotHit = raycaster.intersectObjects(lab.robots.map((robot) => robot.group), true)[0];
        if (robotHit) {
          let node = robotHit.object;
          while (node && !lab.robots.some((robot) => robot.group === node)) node = node.parent;
          const robot = lab.robots.find((entry) => entry.group === node);
          if (robot) talkTo(robot);
          return;
        }
        const meshes = cabinets.flatMap((cabinet) => [cabinet.body, cabinet.screen]);
        const hit = raycaster.intersectObjects(meshes, false)[0];
        if (!hit) return;
        const cabinet = cabinets.find((entry) => entry.body === hit.object || entry.screen === hit.object);
        if (cabinet?.game) launch(cabinet.game);
      };
      const onDown = () => {
        dragging = true;
      };
      const onUp = () => {
        dragging = false;
      };
      const onMove = (event) => {
        if (dragging) player.yaw -= event.movementX * 0.004;
      };
      renderer.domElement.addEventListener("click", onClick);
      renderer.domElement.addEventListener("mousedown", onDown);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("mousemove", onMove);

      // Launch after the current frame finishes, because launching tears this room down.
      let launched = false;
      function launch(game) {
        if (launched) return;
        launched = true;
        setTimeout(() => onPlay(game), 0);
      }

      return {
        update(dt, elapsed) {
          const forwardInput = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0);
          const strafeInput = (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0);
          if (keys.has("ArrowLeft")) player.yaw += dt * TURN_SPEED;
          if (keys.has("ArrowRight")) player.yaw -= dt * TURN_SPEED;
          if (forwardInput || strafeInput) {
            const length = Math.hypot(forwardInput, strafeInput);
            const f = forwardInput / length;
            const s = strafeInput / length;
            const sin = Math.sin(player.yaw);
            const cos = Math.cos(player.yaw);
            const moveX = -sin * f + cos * s;
            const moveZ = -cos * f - sin * s;
            let nextX = Math.min(ROOM - 2, Math.max(-ROOM + 2, player.x + moveX * WALK_SPEED * dt));
            const inDoorway = player.z > LAB_DOOR_FROM && player.z < LAB_DOOR_TO;
            if (!inDoorway && player.x <= LAB_WALL_X && nextX > LAB_WALL_X) nextX = LAB_WALL_X;
            player.x = nextX;
            player.z = Math.min(ROOM - 2, Math.max(LAB_MIN_Z, player.z + moveZ * WALK_SPEED * dt));
          }

          nearest = null;
          let best = INTERACT_RANGE;
          for (const cabinet of cabinets) {
            const distance = Math.hypot(player.x - cabinet.x, player.z - cabinet.z);
            if (distance < best) {
              best = distance;
              nearest = cabinet;
            }
          }

          const nearRobot = lab.robots.find(
            (robot) => Math.hypot(player.x - robot.group.position.x, player.z - robot.group.position.z) < TALK_RANGE
          ) ?? null;
          const nearTerminal = Math.hypot(player.x - TERMINAL.x, player.z - TERMINAL.z) < TALK_RANGE;
          if (justPressed("KeyE")) {
            if (terminalOpen) terminalOpen = false;
            else if (nearRobot) talkTo(nearRobot);
            else if (nearTerminal) terminalOpen = true;
            else if (nearest?.game) launch(nearest.game);
          }
          if (terminalOpen) {
            games.forEach((game, index) => {
              if (index < 9 && justPressed(`Digit${index + 1}`)) launch(game);
            });
          }

          portalRing.rotation.z += dt * 0.8;
          lab.update(elapsed);
          const portalDistance = Math.hypot(player.x - portal.position.x, player.z - portal.position.z);
          if (portalGame && portalDistance < PORTAL_RANGE) launch(portalGame);

          let hudText;
          if (terminalOpen) {
            hudText = "Terminal: " + games.map((game, index) => `${index + 1} ${game.title}`).join("   ") + "   (E to close)";
          } else if (nearRobot) {
            hudText = lastRobotLine?.robot === nearRobot
              ? `${lastRobotLine.text}  (E for more)`
              : `Press E or click to talk to ${nearRobot.name}`;
          } else if (nearTerminal) {
            hudText = "Press E to use the lab terminal";
          } else if (nearest) {
            hudText = nearest.game ? `Press E or click the screen to play ${nearest.game.title}` : "Coming soon";
          } else {
            hudText = "Walk the arcade · WASD move · arrows or drag to look · E to interact";
          }
          hud.textContent = hudText;

          const fwdX = -Math.sin(player.yaw);
          const fwdZ = -Math.cos(player.yaw);
          const rightX = Math.cos(player.yaw);
          const rightZ = -Math.sin(player.yaw);
          arms.forEach((arm, index) => {
            const side = index === 0 ? -1 : 1;
            arm.position.set(
              player.x + rightX * side * 0.28 + fwdX * 0.55,
              EYE_HEIGHT - 0.45,
              player.z + rightZ * side * 0.28 + fwdZ * 0.55
            );
            arm.rotation.y = player.yaw;
          });

          camera.position.set(player.x, EYE_HEIGHT, player.z);
          camera.lookAt(player.x + fwdX * 10, EYE_HEIGHT - 0.2, player.z + fwdZ * 10);
          prevKeys = new Set(keys);
        },
        dispose() {
          renderer.domElement.removeEventListener("click", onClick);
          renderer.domElement.removeEventListener("mousedown", onDown);
          window.removeEventListener("mouseup", onUp);
          window.removeEventListener("mousemove", onMove);
        },
      };
    },
  };
}
