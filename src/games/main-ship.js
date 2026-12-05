// Walkable interior of the main ship, entered from the space station's boarding hatch. The helm starts a
// manual flight. The robot pilot in the seat beside it can fly the ship on autopilot.
import { blockedBy } from "./lab-nav.js";
import { spaceFlightDefinition } from "./space-flight.js";
import { buildSign, createChatFeed } from "./ambient-text.js";

const HALF_W = 7;
const HALF_L = 12;
const DOOR_HALF = 2;
const PLAYER_RADIUS = 0.35;
const EYE_HEIGHT = 1.65;
const WALK_SPEED = 6;
const TURN_SPEED = 2.2;
const INTERACT_RANGE = 3.2;
const HELM = { x: 0, z: -9.4 };
const ROBOT_SEAT = { x: 2.4, z: -9.4 };
const DOOR = { x: 0, z: HALF_L - 0.6 };
const WALL_HEIGHT = 4.4;
const WALL_THICKNESS = 0.5;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function mainShipDefinition(onLeave, onLaunch, { spawnAtHelm = false } = {}) {
  return {
    title: "Main Ship",
    create(kit) {
      const { THREE, scene, camera, keys, hud, addGround } = kit;
      scene.background = new THREE.Color(0x02030a);
      addGround(HALF_W * 2 + 2, 0x2a3140);
      scene.add(new THREE.AmbientLight(0x8fa8c8, 0.6));
      const lamp = new THREE.PointLight(0x9fe8ff, 40, 30);
      lamp.position.set(0, 3.8, 0);
      scene.add(lamp);

      const hullMat = new THREE.MeshStandardMaterial({ color: 0xdfe8ff, metalness: 0.6, roughness: 0.35 });
      const trimMat = new THREE.MeshStandardMaterial({ color: 0x00c8e0, emissive: 0x00c8e0, emissiveIntensity: 1.2 });
      const seatMat = new THREE.MeshStandardMaterial({ color: 0x3b4658, roughness: 0.8 });
      const glassMat = new THREE.MeshBasicMaterial({ color: 0x0c2748 });

      // Walls are boxes so the collision list matches the meshes exactly.
      const solids = [];
      function addBox(minX, maxX, minZ, maxZ, material) {
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(maxX - minX, WALL_HEIGHT, maxZ - minZ),
          material
        );
        mesh.position.set((minX + maxX) / 2, WALL_HEIGHT / 2, (minZ + maxZ) / 2);
        scene.add(mesh);
        solids.push({ minX, maxX, minZ, maxZ });
      }
      const t = WALL_THICKNESS;
      addBox(-HALF_W - t, HALF_W + t, -HALF_L - t, -HALF_L, hullMat);
      addBox(-HALF_W - t, -HALF_W, -HALF_L, HALF_L, hullMat);
      addBox(HALF_W, HALF_W + t, -HALF_L, HALF_L, hullMat);
      addBox(-HALF_W - t, -DOOR_HALF, HALF_L, HALF_L + t, hullMat);
      addBox(DOOR_HALF, HALF_W + t, HALF_L, HALF_L + t, hullMat);

      // Glass front window and a cyan trim line along the top of each wall.
      const window = new THREE.Mesh(new THREE.PlaneGeometry(HALF_W * 1.4, 2.6), glassMat);
      window.position.set(0, 2.2, -HALF_L + 0.02);
      scene.add(window);
      for (const z of [-HALF_L + 0.1, HALF_L - 0.1]) {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(HALF_W * 2, 0.08, 0.08), trimMat);
        strip.position.set(0, WALL_HEIGHT - 0.2, z);
        scene.add(strip);
      }

      // Helm console and the robot pilot's seat beside it.
      const helm = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.1, 0.9), seatMat);
      helm.position.set(HELM.x, 0.55, HELM.z);
      const helmScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.6), trimMat);
      helmScreen.position.set(HELM.x, 1.2, HELM.z + 0.46);
      helmScreen.rotation.x = -0.4;
      scene.add(helm, helmScreen);
      solids.push({ minX: HELM.x - 1.2, maxX: HELM.x + 1.2, minZ: HELM.z - 0.45, maxZ: HELM.z + 0.45 });

      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), seatMat);
      seat.position.set(ROBOT_SEAT.x, 0.45, ROBOT_SEAT.z);
      scene.add(seat);
      solids.push({ minX: ROBOT_SEAT.x - 0.5, maxX: ROBOT_SEAT.x + 0.5, minZ: ROBOT_SEAT.z - 0.5, maxZ: ROBOT_SEAT.z + 0.5 });

      // A simple robot pilot sitting in the seat. Its eye light pulses while it flies.
      const robot = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.45), hullMat);
      body.position.y = 0.9;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.45), hullMat);
      head.position.y = 1.6;
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.02), trimMat);
      eye.position.set(0, 1.62, 0.23);
      robot.add(body, head, eye);
      robot.position.set(ROBOT_SEAT.x, 0.45, ROBOT_SEAT.z);
      scene.add(robot);

      buildSign(THREE, scene, "HELM", { x: HELM.x, y: 2.2, z: HELM.z }, 1.6);
      buildSign(THREE, scene, "ROBOT PILOT", { x: ROBOT_SEAT.x, y: 2.5, z: ROBOT_SEAT.z }, 2.2);
      buildSign(THREE, scene, "EXIT", { x: DOOR.x, y: 3.2, z: DOOR.z }, 1.6);
      const chat = createChatFeed();
      const CREW_LINES = [
        "Helm is clear, nothing on the scanners.",
        "Who moved the spare cells?",
        "The robot pilot keeps humming that song again.",
        "Door seal holds. Good.",
        "Shift change at the station in ten minutes.",
        "Anyone want coffee from the galley?",
      ];
      let chatTimer = 4;
      let chatIndex = 0;

      // Crew robots wander the open floor between random spots, stopping briefly at each one.
      const CREW_AREA = { minX: -HALF_W + 1.5, maxX: HALF_W - 1.5, minZ: -5, maxZ: HALF_L - 1.5 };
      const randomSpot = () => ({
        x: CREW_AREA.minX + Math.random() * (CREW_AREA.maxX - CREW_AREA.minX),
        z: CREW_AREA.minZ + Math.random() * (CREW_AREA.maxZ - CREW_AREA.minZ),
      });
      const crew = [
        { name: "Crew C-1", x: -3, z: 2, accent: 0xffd166 },
        { name: "Crew D-2", x: 3, z: 6, accent: 0x7dffb2 },
        { name: "Crew E-5", x: -1, z: -2, accent: 0xff7ab8 },
        { name: "Crew F-8", x: 4, z: 0, accent: 0xc9a7ff },
      ].map((start) => {
        const group = new THREE.Group();
        const body = new THREE.Group();
        const bodyMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.45, 4, 10), hullMat);
        bodyMesh.position.y = 0.75;
        const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), hullMat);
        headMesh.position.y = 1.4;
        const lightMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.02), new THREE.MeshBasicMaterial({ color: start.accent }));
        lightMesh.position.set(0, 1.42, 0.18);
        body.add(bodyMesh, headMesh, lightMesh);
        group.add(body);
        group.position.set(start.x, 0, start.z);
        group.traverse((object) => {
          if (object.isMesh) object.castShadow = true;
        });
        scene.add(group);
        return { name: start.name, group, body, target: randomSpot(), wait: Math.random() * 2 };
      });
      const CREW_SPEED = 1.6;
      function walkCrew(walker, dt) {
        const position = walker.group.position;
        if (walker.wait > 0) {
          walker.wait -= dt;
          walker.body.position.y = 0;
          return;
        }
        const dx = walker.target.x - position.x;
        const dz = walker.target.z - position.z;
        const distance = Math.hypot(dx, dz);
        const step = CREW_SPEED * dt;
        walker.group.rotation.y = Math.atan2(dx, dz);
        if (distance <= step) {
          position.x = walker.target.x;
          position.z = walker.target.z;
          walker.target = randomSpot();
          walker.wait = 1 + Math.random() * 3;
          walker.body.position.y = 0;
          return;
        }
        position.x += (dx / distance) * step;
        position.z += (dz / distance) * step;
        walker.body.position.y = Math.abs(Math.sin(time * 9)) * 0.05;
      }

      const player = spawnAtHelm
        ? { x: 0, z: -4, yaw: 0 }
        : { x: DOOR.x, z: DOOR.z - 2.5, yaw: Math.PI };
      let prevKeys = new Set();
      let time = 0;

      function launch(autopilot) {
        // Defer the hand-off so the scene is not torn down mid-frame.
        setTimeout(() => {
          const back = () => onLaunch(mainShipDefinition(onLeave, onLaunch, { spawnAtHelm: true }));
          onLaunch(spaceFlightDefinition(back, { autopilot }));
        }, 0);
      }

      function leave() {
        setTimeout(onLeave, 0);
      }

      const candidates = [
        { x: HELM.x, z: HELM.z + 1.1, label: "Press E to fly the ship yourself", act: () => launch(false) },
        { x: ROBOT_SEAT.x, z: ROBOT_SEAT.z + 1.1, label: "Press E to let the robot pilot take the helm", act: () => launch(true) },
        { x: DOOR.x, z: DOOR.z, label: "Press E to leave the ship for the station", act: leave },
      ];

      return {
        update(dt) {
          time += dt;
          const pressed = (code) => keys.has(code) && !prevKeys.has(code);
          robot.children[2].material.emissiveIntensity = 0.5 + 0.5 * Math.sin(time * 4);
          crew.forEach((walker) => walkCrew(walker, dt));
          chatTimer -= dt;
          if (chatTimer <= 0) {
            const speaker = crew[chatIndex % crew.length];
            chat.say(speaker.name, CREW_LINES[chatIndex % CREW_LINES.length]);
            chatIndex += 1;
            chatTimer = 8 + Math.random() * 6;
          }

          if (keys.has("ArrowLeft")) player.yaw += dt * TURN_SPEED;
          if (keys.has("ArrowRight")) player.yaw -= dt * TURN_SPEED;
          const forwardInput = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0);
          const strafeInput = (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0);
          if (forwardInput || strafeInput) {
            const length = Math.hypot(forwardInput, strafeInput);
            const f = forwardInput / length;
            const s = strafeInput / length;
            const sin = Math.sin(player.yaw);
            const cos = Math.cos(player.yaw);
            const moveX = -sin * f + cos * s;
            const moveZ = -cos * f - sin * s;
            const limitX = HALF_W - 0.6;
            const limitZ = HALF_L - 0.6;
            const nextX = clamp(player.x + moveX * WALK_SPEED * dt, -limitX, limitX);
            if (!blockedBy(solids, nextX, player.z, PLAYER_RADIUS)) player.x = nextX;
            const nextZ = clamp(player.z + moveZ * WALK_SPEED * dt, -limitZ, limitZ);
            if (!blockedBy(solids, player.x, nextZ, PLAYER_RADIUS)) player.z = nextZ;
          }

          let best = null;
          let bestDistance = Infinity;
          for (const candidate of candidates) {
            const distance = Math.hypot(player.x - candidate.x, player.z - candidate.z);
            if (distance < INTERACT_RANGE && distance < bestDistance) {
              best = candidate;
              bestDistance = distance;
            }
          }
          if (pressed("KeyE") && best) best.act();

          camera.position.set(player.x, EYE_HEIGHT, player.z);
          camera.lookAt(player.x - Math.sin(player.yaw) * 10, EYE_HEIGHT, player.z - Math.cos(player.yaw) * 10);
          hud.textContent = best
            ? best.label
            : "Main ship · WASD move · arrows turn · E to interact";
          prevKeys = new Set(keys);
        },
        dispose() {
          chat.dispose();
        },
      };
    },
  };
}
