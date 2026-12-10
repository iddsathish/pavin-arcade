// A walkable space station reached through the arcade airlock. It opens with a docking cutscene, then has crew
// on scripted routes, three consoles that run mini-games, two easter eggs, a boss room, and a flight cabinet
// that launches a ship into open space. Humans and robots live in separate rooms. Press E or click to interact.
import { blockedBy } from "./lab-nav.js";
import { BOSSES } from "./bosses.js";
import { bossArenaDefinition } from "./boss-arena.js";
import { loadWallet } from "./wallet.js";
import { spaceFlightDefinition } from "./space-flight.js";
import { mainShipDefinition } from "./main-ship.js";

const HALF = 60; // Space station half-width
const ROOM_EDGE = 8;
// Each room's door sits at the middle of its wall span, which keeps the straight north-south hallway clear.
const DOOR_AT = (HALF + ROOM_EDGE) / 2;
const DOOR_HALF = 3;

// Player health and kill tracking
const MAX_HEALTH = 100;
const ENEMY_DAMAGE = 15;
const BOSS_PADS = [
  { boss: BOSSES[0], x: 12, z: 13.5 },
  { boss: BOSSES[1], x: 22.5, z: 13.5 },
  { boss: BOSSES[2], x: 17, z: 24 },
];

// Staircase leading up to the Racing Platform (Heavy Station)
// Player walks up these stairs to reach the racing level
const STAIRCASE = {
  startX: 0,
  startZ: -65,  // South side of the main station
  stepCount: 20,
  stepHeight: 0.5,
  stepDepth: 1.0,
  stepWidth: 8,
  topY: 10,  // Height of racing platform
  racingPlatformStart: -65,
};

// Lab/reactor rooms connected via hallways (now with secret areas, brewing labs, and hidden rooms)
const LAB_ROOMS = [
  { name: "Chemistry Lab", x: -50, z: 50, w: 24, h: 20, doorDir: "east" },
  { name: "Physics Lab", x: -50, z: -50, w: 24, h: 20, doorDir: "east" },
  { name: "Reactor Room", x: 50, z: -50, w: 24, h: 20, doorDir: "west" },
];

// Secret and hidden rooms (brewing, anomalies, ancient lab)
const SECRET_ROOMS = [
  { name: "Secret Brewing Lab", x: -80, z: 50, w: 20, h: 18, doorDir: "east", isHidden: true },
  { name: "Anomaly Zone", x: -50, z: 80, w: 30, h: 25, doorDir: "south", isHidden: true },
  { name: "Ancient Vault", x: 80, z: 50, w: 22, h: 20, doorDir: "west", isHidden: true },
];

// Hallways connecting all major areas (all walkable, no teleports)
const HALLWAYS = [
  { from: { x: -24, z: 0 }, to: { x: 24, z: 0 }, width: 6, name: "East-West Main Hallway" },
  { from: { x: 0, z: -24 }, to: { x: 0, z: 24 }, width: 6, name: "North-South Main Hallway" },
  { from: { x: -50, z: 50 }, to: { x: -24, z: 50 }, width: 5, name: "Chemistry Access" },
  { from: { x: -50, z: -50 }, to: { x: -24, z: -50 }, width: 5, name: "Physics Access" },
  { from: { x: 50, z: -50 }, to: { x: 24, z: -50 }, width: 5, name: "Reactor Access" },
  { from: { x: 0, z: -24 }, to: { x: 0, z: -65 }, width: 6, name: "Staircase Access Hallway" },
  // Secret room access (hidden hallways)
  { from: { x: -50, z: 50 }, to: { x: -80, z: 50 }, width: 4, name: "Brewing Lab Access", isHidden: true },
  { from: { x: -50, z: 50 }, to: { x: -50, z: 80 }, width: 5, name: "Anomaly Zone Access", isHidden: true },
  { from: { x: 50, z: -50 }, to: { x: 80, z: 50 }, width: 5, name: "Vault Access", isHidden: true },
];
// Where the player reappears after leaving a boss arena, just in front of the pad area.
const BOSS_RETURN = { x: 17, z: 20 };
const ROBOTS = [
  { x: 24, z: -22.5 },
  { x: 26, z: -15 },
  { x: 21, z: -12 },
];
const WALL_HEIGHT = 10;
const AIRLOCK_HALF = 3;
const PLAYER_RADIUS = 0.35;
const EYE_HEIGHT = 1.65;
const WALK_SPEED = 6;
const TURN_SPEED = 2.2;
const TALK_RANGE = 3.5;
const INTERACT_RANGE = 4.2;
const CUTSCENE_TIME = 4;
const SHIP_START_Z = 80;
const SHIP_END_Z = 22;
const MINI_W = 640;
const MINI_H = 400;
const TARGET_RADIUS = 26;
const PAD_HALF_W = 110;
const PAD_HALF_H = 75;
const PADS = [
  { x: 170, y: 120, color: "#ff5577" },
  { x: 470, y: 120, color: "#ffd166" },
  { x: 170, y: 290, color: "#06d6a0" },
  { x: 470, y: 290, color: "#4cc9f0" },
];
const CRATE = { x: -22.5, z: 22.5 };
const FLIGHT_CABINET = { x: 0, z: -27 };
const BOARD_HATCH = { x: -9, z: 25.5 };
const PLAQUE_X = HALF - 0.06;
const CREW_LINES = [
  "Keep clear of the ring while the reactor is warm.",
  "Every console here runs a mini-game. Some of the high scores are old.",
  "If you find the crate, don't tell the robots.",
];
const CREW = [
  { name: "Ops Lead Mara", task: "logging orbit data", suit: 0x2f6fdb, half: 5.25, reverse: false, start: 0 },
  { name: "Engineer Tomo", task: "checking the reactor gauges", suit: 0xe0a100, half: 5.25, reverse: true, start: 2 },
  { name: "Cook Haru", task: "restocking the galley", suit: 0xc23b5b, half: 6, reverse: false, start: 1 },
  { name: "Tech Vale", task: "re-tuning the relays", suit: 0x3fb27a, half: 6, reverse: true, start: 3 },
  { name: "Navigator Ilse", task: "plotting the next jump", suit: 0x8e5cf0, half: 4.5, reverse: false, start: 0 },
  { name: "Medic Quill", task: "stocking the med bay", suit: 0xdedede, half: 4.5, reverse: true, start: 2 },
];
const CONSOLES = [
  { title: "Reactor Tap", x: -13.5, z: -22.5, make: reactorTap },
  { title: "Debris Dodge", x: 13.5, z: -22.5, make: debrisDodge },
  { title: "Crew Memory", x: -13.5, z: 13.5, make: crewMemory },
];
const CRATE_MESSAGE = "Crate stencilled COLA-7 · LAB RESERVE. Someone marker-wrote 'Mentos not included'.";
const PLAQUE_MESSAGE = "Plaque: 'Every cabinet in the arcade started as a sketch on a station like this one.'";
const ROBOT_LINE = "Robot Bay unit: 'Crew quarters are through the north door. The robots keep this bay running.'";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// onLaunch(definition) starts another game. docked returns from a flight to the cabinet, fromShip returns from the
// main ship to the boarding hatch. skipCutscene enters from the lab airlock without the docking animation.
export function stationDefinition(onExit, onLaunch, { docked = false, skipCutscene = false, fromShip = false, fromBoss = false } = {}) {
  return {
    title: "Pavin Station",
    create(kit) {
      const { THREE, scene, camera, renderer, keys, hud, addGround } = kit;
      addGround(HALF * 2, 0x2b3345);

      const metal = new THREE.MeshStandardMaterial({ color: 0x3b4658, metalness: 0.5, roughness: 0.5 });
      const trim = new THREE.MeshStandardMaterial({ color: 0x00c8e0, emissive: 0x00c8e0, emissiveIntensity: 1.2 });
      const addBox = (w, h, d, x, y, z) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), metal);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        scene.add(mesh);
        return mesh;
      };

      // Outer walls with a gap in the south wall for the airlock. The lintel closes the top of the gap.
      const wallY = WALL_HEIGHT / 2;
      const walls = [];
      const solids = []; // Initialize early - will be populated as we build
      const addWall = (w, d, x, z) => {
        addBox(w, WALL_HEIGHT, d, x, wallY, z);
        walls.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
      };
      addWall(HALF * 2, 1, 0, -HALF);
      addWall(1, HALF * 2, -HALF, 0);
      addWall(1, HALF * 2, HALF, 0);
      const sideWidth = HALF - AIRLOCK_HALF;
      const sideX = (HALF + AIRLOCK_HALF) / 2;
      addWall(sideWidth, 1, -sideX, HALF);
      addWall(sideWidth, 1, sideX, HALF);
      addBox(AIRLOCK_HALF * 2, 4, 1, 0, 8, HALF);

      // Room partitions. Each run is split around a door gap of DOOR_HALF on each side of its centre.
      const partition = (axis, fixed, from, to, doorAt) => {
        const runs = [[from, doorAt - DOOR_HALF], [doorAt + DOOR_HALF, to]];
        for (const [a, b] of runs) {
          const len = b - a;
          const mid = (a + b) / 2;
          if (axis === "x") addWall(1, len, fixed, mid);
          else addWall(len, 1, mid, fixed);
        }
      };
      // The human quarters (north-west) and robot bay (north-east) sit either side of the north corridor.
      partition("x", -ROOM_EDGE, -HALF, -ROOM_EDGE, -DOOR_AT);
      partition("x", ROOM_EDGE, -HALF, -ROOM_EDGE, -DOOR_AT);
      // The galley (south-west) and boss room (south-east) sit either side of the south corridor.
      partition("x", -ROOM_EDGE, ROOM_EDGE, HALF, DOOR_AT);
      partition("x", ROOM_EDGE, ROOM_EDGE, HALF, DOOR_AT);
      partition("z", -ROOM_EDGE, -HALF, -ROOM_EDGE, -DOOR_AT);
      partition("z", -ROOM_EDGE, ROOM_EDGE, HALF, DOOR_AT);
      partition("z", ROOM_EDGE, -HALF, -ROOM_EDGE, -DOOR_AT);
      partition("z", ROOM_EDGE, ROOM_EDGE, HALF, DOOR_AT);

      // Add new lab rooms connected via hallways (no teleports - all walking)
      for (const room of LAB_ROOMS) {
        // Create room walls (outer perimeter)
        const halfW = room.w / 2;
        const halfH = room.h / 2;
        // North wall
        addWall(room.w, 1, room.x, room.z - halfH);
        // South wall
        addWall(room.w, 1, room.x, room.z + halfH);
        // West wall
        addWall(1, room.h, room.x - halfW, room.z);
        // East wall with door gap
        const doorZ = room.z;
        const doorGap = 3;
        const wallSegment1 = halfH - doorGap;
        const wallSegment2 = halfH - doorGap;
        addWall(1, wallSegment1, room.x + halfW, room.z - wallSegment1 / 2 - doorGap);
        addWall(1, wallSegment2, room.x + halfW, room.z + wallSegment2 / 2 + doorGap);
        
        // Add room to solids
        solids.push({ minX: room.x - halfW, maxX: room.x + halfW, minZ: room.z - halfH, maxZ: room.z + halfH });
        
        // Add glass windows to Reactor Room for visibility
        if (room.name === "Reactor Room") {
          const glassMaterial = new THREE.MeshStandardMaterial({
            color: 0x88ccff,
            transparent: true,
            opacity: 0.4,
            metalness: 0.1,
            roughness: 0.1,
            emissive: 0x1188ff,
            emissiveIntensity: 0.2
          });
          
          // North wall windows
          const northWindow = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), glassMaterial);
          northWindow.position.set(room.x - 6, 2, room.z - halfH - 0.1);
          northWindow.castShadow = true;
          scene.add(northWindow);
          
          const northWindow2 = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), glassMaterial);
          northWindow2.position.set(room.x + 6, 2, room.z - halfH - 0.1);
          northWindow2.castShadow = true;
          scene.add(northWindow2);
          
          // South wall windows
          const southWindow = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), glassMaterial);
          southWindow.position.set(room.x - 6, 2, room.z + halfH + 0.1);
          southWindow.castShadow = true;
          scene.add(southWindow);
          
          const southWindow2 = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), glassMaterial);
          southWindow2.position.set(room.x + 6, 2, room.z + halfH + 0.1);
          southWindow2.castShadow = true;
          scene.add(southWindow2);
          
          // Add bright blue reactor core visible glow
          const coreGlow = new THREE.PointLight(0x00ffff, 2, 30);
          coreGlow.position.set(room.x, 3, room.z);
          scene.add(coreGlow);
        }
      }

      // Create secret and hidden rooms with VISIBLE YELLOW DOORS
      for (const room of SECRET_ROOMS) {
        const halfW = room.w / 2;
        const halfH = room.h / 2;
        // North wall
        addWall(room.w, 1, room.x, room.z - halfH);
        // South wall
        addWall(room.w, 1, room.x, room.z + halfH);
        // West wall
        addWall(1, room.h, room.x - halfW, room.z);
        // East wall with door gap
        const doorGap = 3;
        const wallSegment1 = halfH - doorGap;
        const wallSegment2 = halfH - doorGap;
        addWall(1, wallSegment1, room.x + halfW, room.z - wallSegment1 / 2 - doorGap);
        addWall(1, wallSegment2, room.x + halfW, room.z + wallSegment2 / 2 + doorGap);
        
        // Add room to solids
        solids.push({ minX: room.x - halfW, maxX: room.x + halfW, minZ: room.z - halfH, maxZ: room.z + halfH });

        // ADD VISIBLE BRIGHT YELLOW DOOR instead of hidden walls
        const doorGeom = new THREE.BoxGeometry(3, 4, 0.2);
        const doorMat = new THREE.MeshStandardMaterial({ 
          color: 0xffff00,
          emissive: 0xffff00,
          emissiveIntensity: 1.2,
          metalness: 0.3,
          roughness: 0.2
        });
        const door = new THREE.Mesh(doorGeom, doorMat);
        
        // Add bright yellow point light at each door for extreme visibility
        const doorLight = new THREE.PointLight(0xffff00, 2, 20);
        
        // Position door at entrance to secret room
        if (room.name === "Secret Brewing Lab") {
          door.position.set(room.x - halfW - 1.5, 2, room.z);
          doorLight.position.set(room.x - halfW - 1.5, 2.5, room.z);
          door.userData = { type: 'door', label: '🚪 Secret Brewing Lab - Press E to enter', isOpen: false };
        } else if (room.name === "Anomaly Zone") {
          door.position.set(room.x, 2, room.z - halfH - 1.5);
          doorLight.position.set(room.x, 2.5, room.z - halfH - 1.5);
          door.userData = { type: 'door', label: '⚠️ Anomaly Zone - Dangerous! Press E', isOpen: false };
        } else if (room.name === "Ancient Vault") {
          door.position.set(room.x + halfW + 1.5, 2, room.z);
          doorLight.position.set(room.x + halfW + 1.5, 2.5, room.z);
          door.userData = { type: 'door', label: '🔐 Ancient Vault - Treasures Within! Press E', isOpen: false };
        }
        
        door.castShadow = true;
        door.receiveShadow = true;
        scene.add(door);
        scene.add(doorLight);
        clickables.push(door);

        // Secret room specific features
        if (room.name === "Secret Brewing Lab") {
          // Add brewing stations (cauldron-like vessels with glowing materials)
          const brewingStations = [
            { x: room.x - 8, z: room.z - 6 },
            { x: room.x, z: room.z - 6 },
            { x: room.x + 8, z: room.z - 6 },
            { x: room.x - 8, z: room.z + 6 },
            { x: room.x + 8, z: room.z + 6 },
          ];
          
          for (const station of brewingStations) {
            const brewingGeom = new THREE.CylinderGeometry(1.5, 1.8, 2.5, 8);
            const brewingMat = new THREE.MeshStandardMaterial({ 
              color: 0x2a4d7f, 
              metalness: 0.4, 
              roughness: 0.5,
              emissive: 0x1a3d6f,
              emissiveIntensity: 0.3
            });
            const brewStation = new THREE.Mesh(brewingGeom, brewingMat);
            brewStation.position.set(station.x, 1.2, station.z);
            brewStation.castShadow = true;
            brewStation.receiveShadow = true;
            scene.add(brewStation);
            
            // Add glow particles above station
            const particleCount = 15;
            const particles = new THREE.BufferGeometry();
            const positions = new Float32Array(particleCount * 3);
            for (let i = 0; i < particleCount * 3; i += 3) {
              positions[i] = (Math.random() - 0.5) * 2 + station.x;
              positions[i + 1] = 2 + Math.random() * 1.5;
              positions[i + 2] = (Math.random() - 0.5) * 2 + station.z;
            }
            particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            const particleMat = new THREE.PointsMaterial({ 
              color: 0x00ff88, 
              size: 0.2,
              sizeAttenuation: true 
            });
            const particleSystem = new THREE.Points(particles, particleMat);
            scene.add(particleSystem);
          }

          // Add chemical items scattered around (can be picked up for brewing)
          const chemItems = [
            { x: room.x - 10, z: room.z, name: "Vial of Catalyst", color: 0xff6600 },
            { x: room.x, z: room.z + 8, name: "Crystalline Powder", color: 0x00ffff },
            { x: room.x + 10, z: room.z, name: "Luminescent Gel", color: 0x88ff00 },
          ];

          for (const item of chemItems) {
            const itemGeom = new THREE.BoxGeometry(0.5, 0.5, 0.5);
            const itemMat = new THREE.MeshStandardMaterial({ 
              color: item.color,
              emissive: item.color,
              emissiveIntensity: 0.4,
              metalness: 0.3,
              roughness: 0.4
            });
            const itemMesh = new THREE.Mesh(itemGeom, itemMat);
            itemMesh.position.set(item.x, 0.5, item.z);
            itemMesh.castShadow = true;
            itemMesh.receiveShadow = true;
            itemMesh.userData = { type: 'brewingItem', name: item.name, fuelValue: 15 };
            scene.add(itemMesh);
          }
        } else if (room.name === "Anomaly Zone") {
          // Add anomaly/glitch effects - glowing floating orb (not an entity)
          const anomalyGeom = new THREE.SphereGeometry(1.5, 16, 16);
          const anomalyMat = new THREE.MeshStandardMaterial({ 
            color: 0xff0088,
            emissive: 0xff0088,
            emissiveIntensity: 0.8,
            metalness: 0.9,
            roughness: 0.1
          });
          const anomaly = new THREE.Mesh(anomalyGeom, anomalyMat);
          anomaly.position.set(room.x, 2.5, room.z);
          anomaly.castShadow = true;
          anomaly.receiveShadow = true;
          anomaly.userData = { type: 'anomaly', rotationSpeed: 0.01 };
          scene.add(anomaly);
          
          // Add glow effect around anomaly
          const glowGeom = new THREE.SphereGeometry(2.5, 16, 16);
          const glowMat = new THREE.MeshStandardMaterial({ 
            color: 0xff0088,
            emissive: 0xff0088,
            emissiveIntensity: 0.3,
            transparent: true,
            opacity: 0.3,
            metalness: 0.5,
            roughness: 0.5
          });
          const glow = new THREE.Mesh(glowGeom, glowMat);
          glow.position.set(room.x, 2.5, room.z);
          scene.add(glow);
        } else if (room.name === "Ancient Vault") {
          // Add sealed doors and treasure
          const vaultDoorGeom = new THREE.BoxGeometry(3, 4, 0.3);
          const vaultDoorMat = new THREE.MeshStandardMaterial({ 
            color: 0x8b7355,
            metalness: 0.7,
            roughness: 0.3
          });
          const vaultDoor = new THREE.Mesh(vaultDoorGeom, vaultDoorMat);
          vaultDoor.position.set(room.x, 2, room.z - 8);
          vaultDoor.castShadow = true;
          vaultDoor.receiveShadow = true;
          vaultDoor.userData = { type: 'vaultDoor', isLocked: true, requiredFuel: 50 };
          scene.add(vaultDoor);

          // Add treasure inside (fuel canisters)
          const treasureItems = [
            { x: room.x - 6, z: room.z },
            { x: room.x, z: room.z },
            { x: room.x + 6, z: room.z },
          ];

          for (const treasure of treasureItems) {
            const treasureGeom = new THREE.CylinderGeometry(0.8, 0.8, 1.5, 8);
            const treasureMat = new THREE.MeshStandardMaterial({ 
              color: 0xffd700,
              emissive: 0xffaa00,
              emissiveIntensity: 0.4,
              metalness: 0.8,
              roughness: 0.2
            });
            const treasureMesh = new THREE.Mesh(treasureGeom, treasureMat);
            treasureMesh.position.set(treasure.x, 1, treasure.z);
            treasureMesh.castShadow = true;
            treasureMesh.receiveShadow = true;
            treasureMesh.userData = { type: 'fuelCanister', fuelValue: 30, hidden: true };
            scene.add(treasureMesh);
          }
        }
      }

      // Create hallways connecting all rooms (walkable, no teleporting)
      for (const hallway of HALLWAYS) {
        const dx = hallway.to.x - hallway.from.x;
        const dz = hallway.to.z - hallway.from.z;
        const len = Math.hypot(dx, dz);
        const midX = (hallway.from.x + hallway.to.x) / 2;
        const midZ = (hallway.from.z + hallway.to.z) / 2;
        
        if (Math.abs(dx) > Math.abs(dz)) {
          // Horizontal hallway
          addWall(len, 1, midX, midZ - hallway.width / 2);
          addWall(len, 1, midX, midZ + hallway.width / 2);
        } else {
          // Vertical hallway
          addWall(1, len, midX - hallway.width / 2, midZ);
          addWall(1, len, midX + hallway.width / 2, midZ);
        }
      }

      // Add staircase leading up to the Racing Platform (Heavy Station)
      const stair = STAIRCASE;
      const stairMaterial = new THREE.MeshStandardMaterial({ color: 0x444455, metalness: 0.3, roughness: 0.7 });
      const railMaterial = new THREE.MeshStandardMaterial({ color: 0x00c8e0, metalness: 0.6, roughness: 0.3 });
      
      // Build stairs - each step is a box
      for (let i = 0; i < stair.stepCount; i++) {
        const stepX = stair.startX;
        const stepZ = stair.startZ + (i * stair.stepDepth);
        const stepY = (i * stair.stepHeight) + (stair.stepHeight / 2);
        
        const step = new THREE.Mesh(new THREE.BoxGeometry(stair.stepWidth, stair.stepHeight, stair.stepDepth), stairMaterial);
        step.position.set(stepX, stepY, stepZ);
        step.castShadow = true;
        step.receiveShadow = true;
        scene.add(step);
        
        // Add collision box for stairs
        solids.push({ 
          minX: stepX - stair.stepWidth / 2, 
          maxX: stepX + stair.stepWidth / 2, 
          minZ: stepZ - stair.stepDepth / 2, 
          maxZ: stepZ + stair.stepDepth / 2 
        });
        
        // Add guardrails on each side of stairs
        if (i % 2 === 0) {
          const railLeft = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.2, stair.stepDepth * 0.8), railMaterial);
          railLeft.position.set(stepX - (stair.stepWidth / 2) - 0.3, stepY + 1, stepZ);
          railLeft.castShadow = true;
          scene.add(railLeft);
          
          const railRight = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.2, stair.stepDepth * 0.8), railMaterial);
          railRight.position.set(stepX + (stair.stepWidth / 2) + 0.3, stepY + 1, stepZ);
          railRight.castShadow = true;
          scene.add(railRight);
        }
      }
      
      // Platform at top of stairs (Racing Platform entrance)
      const racingPlatform = new THREE.Mesh(
        new THREE.BoxGeometry(stair.stepWidth + 4, 1, stair.stepWidth + 4),
        stairMaterial
      );
      racingPlatform.position.set(stair.startX, stair.topY + 1, stair.startZ + (stair.stepCount * stair.stepDepth));
      racingPlatform.castShadow = true;
      racingPlatform.receiveShadow = true;
      scene.add(racingPlatform);
      
      // Add warning/directional sign to racing platform
      const racingSign = new THREE.Mesh(
        new THREE.PlaneGeometry(4, 2),
        new THREE.MeshBasicMaterial({ map: makeTexture(THREE, 512, 256, (g, w, h) => {
          g.fillStyle = "#1a1a2e";
          g.fillRect(0, 0, w, h);
          g.fillStyle = "#00ff00";
          g.font = "bold 32px Arial";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText("RACING PLATFORM", w / 2, h / 3);
          g.font = "16px Arial";
          g.fillText("⬆ Upward ⬆", w / 2, (h * 2) / 3);
        }) })
      );
      racingSign.position.set(stair.startX, stair.topY + 3, stair.startZ + (stair.stepCount * stair.stepDepth));
      scene.add(racingSign);
      
      solids.push({ 
        minX: stair.startX - stair.stepWidth / 2 - 2, 
        maxX: stair.startX + stair.stepWidth / 2 + 2, 
        minZ: stair.startZ + (stair.stepCount * stair.stepDepth) - stair.stepWidth / 2 - 2, 
        maxZ: stair.startZ + (stair.stepCount * stair.stepDepth) + stair.stepWidth / 2 + 2 
      });

      // Return staircase from Racing Platform back down to main station
      const returnStairZ = stair.startZ + (stair.stepCount * stair.stepDepth) + 15;
      
      for (let i = 0; i < stair.stepCount; i++) {
        const stepX = stair.startX + 5; // Offset to side
        const stepZ = returnStairZ - (i * stair.stepDepth);
        const stepY = (stair.stepCount - i) * stair.stepHeight + (stair.stepHeight / 2);
        
        const step = new THREE.Mesh(new THREE.BoxGeometry(stair.stepWidth, stair.stepHeight, stair.stepDepth), stairMaterial);
        step.position.set(stepX, stepY, stepZ);
        step.castShadow = true;
        step.receiveShadow = true;
        scene.add(step);
        
        // Add collision box for return stairs
        solids.push({ 
          minX: stepX - stair.stepWidth / 2, 
          maxX: stepX + stair.stepWidth / 2, 
          minZ: stepZ - stair.stepDepth / 2, 
          maxZ: stepZ + stair.stepDepth / 2 
        });
      }
      
      // Platform at bottom of return stairs (links back to main station)
      const returnPlatform = new THREE.Mesh(
        new THREE.BoxGeometry(stair.stepWidth + 4, 1, stair.stepWidth + 4),
        stairMaterial
      );
      returnPlatform.position.set(stair.startX + 5, 0.5, returnStairZ);
      returnPlatform.castShadow = true;
      returnPlatform.receiveShadow = true;
      scene.add(returnPlatform);
      
      solids.push({ 
        minX: stair.startX + 5 - stair.stepWidth / 2 - 2, 
        maxX: stair.startX + 5 + stair.stepWidth / 2 + 2, 
        minZ: returnStairZ - stair.stepWidth / 2 - 2, 
        maxZ: returnStairZ + stair.stepWidth / 2 + 2 
      });

      // Add Security/Camera Room (visible room with cameras and monitoring)
      const securityRoom = {
        name: "Security Room",
        x: -50,
        z: 0,
        w: 20,
        h: 18
      };
      
      const secHalfW = securityRoom.w / 2;
      const secHalfH = securityRoom.h / 2;
      
      // Security room walls
      addWall(securityRoom.w, 1, securityRoom.x, securityRoom.z - secHalfH);
      addWall(securityRoom.w, 1, securityRoom.x, securityRoom.z + secHalfH);
      addWall(1, securityRoom.h, securityRoom.x - secHalfW, securityRoom.z);
      
      // East wall with door gap for security room
      const secDoorGap = 3;
      const secWallSeg1 = secHalfH - secDoorGap;
      const secWallSeg2 = secHalfH - secDoorGap;
      addWall(1, secWallSeg1, securityRoom.x + secHalfW, securityRoom.z - secWallSeg1 / 2 - secDoorGap);
      addWall(1, secWallSeg2, securityRoom.x + secHalfW, securityRoom.z + secWallSeg2 / 2 + secDoorGap);
      
      solids.push({ 
        minX: securityRoom.x - secHalfW, 
        maxX: securityRoom.x + secHalfW, 
        minZ: securityRoom.z - secHalfH, 
        maxZ: securityRoom.z + secHalfH 
      });
      
      // Add security door (green door)
      const secDoor = new THREE.Mesh(
        new THREE.BoxGeometry(3, 4, 0.2),
        new THREE.MeshStandardMaterial({ 
          color: 0x00ff00,
          emissive: 0x00ff00,
          emissiveIntensity: 1.0,
          metalness: 0.3,
          roughness: 0.2
        })
      );
      secDoor.position.set(securityRoom.x - secHalfW - 1.5, 2, securityRoom.z);
      secDoor.castShadow = true;
      secDoor.receiveShadow = true;
      secDoor.userData = { type: 'door', label: '📹 Security Room - Cameras & Monitoring - Press E', isOpen: false };
      scene.add(secDoor);
      
      // Add green light at security door
      const secLight = new THREE.PointLight(0x00ff00, 1.5, 20);
      secLight.position.set(securityRoom.x - secHalfW - 1.5, 2.5, securityRoom.z);
      scene.add(secLight);
      
      clickables.push(secDoor);
      
      // Add monitoring stations with screens
      const monitorStations = [
        { x: securityRoom.x - 6, z: securityRoom.z - 6 },
        { x: securityRoom.x + 6, z: securityRoom.z - 6 },
        { x: securityRoom.x - 6, z: securityRoom.z + 6 },
        { x: securityRoom.x + 6, z: securityRoom.z + 6 },
      ];
      
      for (const station of monitorStations) {
        // Monitor desk
        const deskGeom = new THREE.BoxGeometry(3, 1, 2);
        const deskMat = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, metalness: 0.3, roughness: 0.6 });
        const desk = new THREE.Mesh(deskGeom, deskMat);
        desk.position.set(station.x, 0.5, station.z);
        desk.castShadow = true;
        desk.receiveShadow = true;
        scene.add(desk);
        
        // Monitor screen
        const screenGeom = new THREE.BoxGeometry(2.5, 1.8, 0.2);
        const screenMat = new THREE.MeshStandardMaterial({ 
          color: 0x001100,
          emissive: 0x00ff00,
          emissiveIntensity: 0.3,
          metalness: 0.6,
          roughness: 0.2
        });
        const screen = new THREE.Mesh(screenGeom, screenMat);
        screen.position.set(station.x, 1.5, station.z - 0.5);
        screen.castShadow = true;
        scene.add(screen);
        
        // Add glowing camera indicator
        const cameraLight = new THREE.PointLight(0x00ff00, 1, 10);
        cameraLight.position.set(station.x, 2.2, station.z);
        scene.add(cameraLight);
      }

      // Add Ventilation Shaft (crawlable vent system)
      const ventShaft = {
        startX: 50,
        startZ: 50,
        endX: 80,
        endZ: -30,
        width: 1.5,
        height: 1.5
      };
      
      // Vent entrance (grated opening)
      const ventEntranceGeom = new THREE.BoxGeometry(ventShaft.width + 0.1, ventShaft.height + 0.1, 0.3);
      const ventMat = new THREE.MeshStandardMaterial({ 
        color: 0x888888,
        metalness: 0.7,
        roughness: 0.4
      });
      const ventEntrance = new THREE.Mesh(ventEntranceGeom, ventMat);
      ventEntrance.position.set(ventShaft.startX, 1, ventShaft.startZ);
      ventEntrance.castShadow = true;
      scene.add(ventEntrance);
      
      // Vent entrance grating (visible)
      const gratingGeom = new THREE.PlaneGeometry(ventShaft.width, ventShaft.height);
      const gratingMat = new THREE.MeshStandardMaterial({
        color: 0x666666,
        metalness: 0.8,
        roughness: 0.3,
        wireframe: false
      });
      const grating = new THREE.Mesh(gratingGeom, gratingMat);
      grating.position.set(ventShaft.startX, 1, ventShaft.startZ + 0.2);
      scene.add(grating);
      
      // Add interaction for vent entrance
      ventEntrance.userData = { 
        type: 'door', 
        label: 'Ventilation Shaft - Press E to crawl through', 
        isOpen: false,
        isVent: true
      };
      clickables.push(ventEntrance);
      
      // Vent tunnel walls (crawlable section)
      const ventDx = ventShaft.endX - ventShaft.startX;
      const ventDz = ventShaft.endZ - ventShaft.startZ;
      const ventLen = Math.hypot(ventDx, ventDz);
      const ventMidX = (ventShaft.startX + ventShaft.endX) / 2;
      const ventMidZ = (ventShaft.startZ + ventShaft.endZ) / 2;
      
      // Top of vent
      const ventTopGeom = new THREE.BoxGeometry(ventLen, 0.1, ventShaft.width);
      const ventTop = new THREE.Mesh(ventTopGeom, ventMat);
      ventTop.position.set(ventMidX, 1.75, ventMidZ);
      ventTop.rotation.z = Math.atan2(ventDz, ventDx);
      ventTop.castShadow = true;
      scene.add(ventTop);
      
      // Bottom of vent
      const ventBottom = new THREE.Mesh(ventTopGeom, ventMat);
      ventBottom.position.set(ventMidX, 0.25, ventMidZ);
      ventBottom.rotation.z = Math.atan2(ventDz, ventDx);
      ventBottom.castShadow = true;
      scene.add(ventBottom);
      
      // Add vent exit
      const ventExitGeom = new THREE.BoxGeometry(ventShaft.width + 0.1, ventShaft.height + 0.1, 0.3);
      const ventExit = new THREE.Mesh(ventExitGeom, ventMat);
      ventExit.position.set(ventShaft.endX, 1, ventShaft.endZ);
      ventExit.castShadow = true;
      scene.add(ventExit);
      
      ventExit.userData = { 
        type: 'door', 
        label: 'Vent Exit - Leads to Anomaly Zone', 
        isVent: true,
        targetX: -50,
        targetZ: 80
      };
      clickables.push(ventExit);

      const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, HALF * 2), metal);
      ceiling.rotation.x = Math.PI / 2;
      ceiling.position.y = WALL_HEIGHT;
      scene.add(ceiling);

      // The reactor core in the middle of the hub.
      const core = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 7, 32), metal);
      core.position.y = 3.5;
      core.castShadow = true;
      const coreRing = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.12, 12, 48), trim);
      coreRing.rotation.x = Math.PI / 2;
      coreRing.position.y = 7;
      scene.add(core, coreRing);
      scene.add(new THREE.PointLight(0x00e5ff, 30, 24, 2).translateY(5));
      scene.add(new THREE.PointLight(0xfff1dd, 40, 30, 2).translateX(-10.5).translateY(8).translateZ(7.5));
      scene.add(new THREE.PointLight(0xfff1dd, 40, 30, 2).translateX(10.5).translateY(8).translateZ(-3));

      const clickables = [];
      // Add initial solids that were here before
      solids.push({ minX: -3, maxX: 3, minZ: -3, maxZ: 3 });
      solids.push(...walls);
      solids.push(...CONSOLES.map((spot) => ({ minX: spot.x - 1.4, maxX: spot.x + 1.4, minZ: spot.z - 1.4, maxZ: spot.z + 1.4 })));
      solids.push({ minX: CRATE.x - 1.4, maxX: CRATE.x + 1.4, minZ: CRATE.z - 1.4, maxZ: CRATE.z + 1.4 });

      // Consoles face the core. Each screen starts a mini-game on E or click.
      const consoles = CONSOLES.map((spot) => {
        const group = new THREE.Group();
        group.position.set(spot.x, 0, spot.z);
        group.rotation.y = Math.atan2(-spot.x, -spot.z);
        const desk = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1, 1.2), metal);
        desk.position.y = 0.5;
        desk.castShadow = true;
        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(2.2, 1.2),
          new THREE.MeshBasicMaterial({ map: makeTexture(THREE, 512, 256, (g, w, h) => drawConsole(g, w, h, spot.title)) })
        );
        screen.position.set(0, 1.6, 0.62);
        const action = () => openMini(spot.make);
        desk.userData.action = action;
        screen.userData.action = action;
        group.add(desk, screen);
        scene.add(group);
        clickables.push(desk, screen);
        return { title: spot.title, x: spot.x, z: spot.z, action };
      });

      // Easter egg 1: a cola crate in the corner.
      const crate = new THREE.Group();
      crate.position.set(CRATE.x, 0, CRATE.z);
      const crateBox = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 1.6, 2.4),
        new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.9 })
      );
      crateBox.position.y = 0.8;
      crateBox.castShadow = true;
      const canMaterial = new THREE.MeshStandardMaterial({ color: 0xc1121f, metalness: 0.5, roughness: 0.3 });
      for (let i = 0; i < 6; i++) {
        const can = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 14), canMaterial);
        can.position.set(-0.75 + (i % 3) * 0.75, 1.85, -0.5 + Math.floor(i / 3) * 0.9);
        crate.add(can);
      }
      crate.add(crateBox);
      crate.userData.action = () => showMessage(CRATE_MESSAGE);
      scene.add(crate);
      clickables.push(crate);

      // Easter egg 2: a plaque on the east wall.
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 1.3),
        new THREE.MeshBasicMaterial({ map: makeTexture(THREE, 512, 208, drawPlaque) })
      );
      plaque.position.set(PLAQUE_X, 3, 0);
      plaque.rotation.y = -Math.PI / 2;
      plaque.userData.action = () => showMessage(PLAQUE_MESSAGE);
      scene.add(plaque);
      clickables.push(plaque);

      // Each room gets its own light so the partitions read clearly.
      // Flight cabinet at the head of the station: a cabinet with a screen that launches the open-space flight.
      const flightCabinet = new THREE.Group();
      flightCabinet.position.set(FLIGHT_CABINET.x, 0, FLIGHT_CABINET.z);
      const flightBody = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.4, 1.4), metal);
      flightBody.position.y = 1.2;
      const flightScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(2.0, 1.1),
        new THREE.MeshBasicMaterial({ map: makeTexture(THREE, 512, 256, (g, w, h) => drawConsole(g, w, h, "Flight Cabinet")) })
      );
      flightScreen.position.set(0, 1.7, 0.72);
      flightScreen.userData.action = () => launchFlight();
      flightBody.userData.action = () => launchFlight();
      flightCabinet.add(flightBody, flightScreen);
      scene.add(flightCabinet);
      clickables.push(flightBody, flightScreen);

      for (const [x, z] of [[-19, -19], [19, -19], [-19, 19], [19, 19]]) {
        scene.add(new THREE.PointLight(0xdfeeff, 22, 22, 2).translateX(x).translateY(7).translateZ(z));
      }

      // Human quarters: two bunks.
      for (const z of [-27, -23]) {
        const bunk = addBox(2.2, 0.8, 4, -25.5, 0.4, z);
        bunk.material = new THREE.MeshStandardMaterial({ color: 0x5b6b8a, roughness: 0.8 });
        solids.push({ minX: -26.6, maxX: -24.4, minZ: z - 2.1, maxZ: z + 2.1 });
      }

      // Robot bay: robots stand at their posts with a blinking status light.
      const robotUnits = ROBOTS.map((spot) => {
        const unit = buildStationRobot(THREE, metal, trim);
        unit.position.set(spot.x, 0, spot.z);
        unit.rotation.y = Math.atan2(-spot.x, -spot.z);
        scene.add(unit);
        solids.push({ minX: spot.x - 0.7, maxX: spot.x + 0.7, minZ: spot.z - 0.7, maxZ: spot.z + 0.7 });
        return unit;
      });

      // Boss room: each pad is a teleporter. Stepping up and pressing E or clicking starts that fight.
      const bossPads = BOSS_PADS.map((spot) => {
        const pad = new THREE.Group();
        pad.position.set(spot.x, 0, spot.z);
        const disc = new THREE.Mesh(
          new THREE.CylinderGeometry(2.2, 2.2, 0.2, 32),
          new THREE.MeshStandardMaterial({ color: spot.boss.color, emissive: spot.boss.color, emissiveIntensity: 1 })
        );
        disc.position.y = 0.1;
        const label = new THREE.Mesh(
          new THREE.PlaneGeometry(2.4, 1.2),
          new THREE.MeshBasicMaterial({
            map: makeTexture(THREE, 512, 256, (g, w, h) => drawConsole(g, w, h, spot.boss.name)),
          })
        );
        label.position.set(0, 2.4, 0);
        label.rotation.y = Math.PI;
        pad.add(disc, label);
        const action = () => startBoss(spot.boss);
        disc.userData.action = action;
        label.userData.action = action;
        scene.add(pad);
        clickables.push(disc, label);
        return { x: spot.x, z: spot.z, boss: spot.boss, action };
      });
      scene.add(new THREE.PointLight(0xff5577, 10, 14, 2).translateX(17).translateY(4).translateZ(20));

      // Boss arenas are full 3D games. The arena pays out coins itself, so the station only needs to return.
      const wallet = loadWallet();
      function startBoss(boss) {
        if (active || !onLaunch) return;
        // A short flash reads as a teleport into the arena.
        stationTime = 0;
        fade.style.opacity = "1";
        setTimeout(() => onLaunch(bossArenaDefinition(boss, () => onLaunch(stationDefinition(onExit, onLaunch, { fromBoss: true })))), 0);
      }

      const crew = CREW.map((member, index) => {
        const h = member.half;
        const corners = [
          { x: h, z: h },
          { x: h, z: -h },
          { x: -h, z: -h },
          { x: -h, z: h },
        ];
        const ordered = member.reverse ? [...corners].reverse() : corners;
        const route = ordered.map((_, k) => ordered[(k + member.start) % 4]);
        const group = buildCrew(THREE, member.suit);
        group.position.set(route[0].x, 0, route[0].z);
        const npc = { member, group, route, index: 0, pause: 0 };
        group.userData.action = () => talk(npc, index);
        scene.add(group);
        clickables.push(group);
        return npc;
      });

      const ship = buildShip(THREE);
      ship.position.set(0, 3, SHIP_START_Z);
      scene.add(ship);

      // Overlays: a letterbox banner for the cutscene and a black fade for the hand-off.
      const fade = document.createElement("div");
      fade.style.cssText = "position:fixed;inset:0;background:#02030a;opacity:0;pointer-events:none;z-index:55";
      const banner = document.createElement("div");
      banner.style.cssText =
        "position:fixed;left:0;right:0;bottom:0;padding:28px 6vw 36px;background:linear-gradient(transparent,rgba(2,3,10,0.9));" +
        "color:#cfe9ff;font:600 15px system-ui,sans-serif;letter-spacing:0.2em;z-index:56;pointer-events:none";
      const subtitle = document.createElement("div");
      const skipHint = document.createElement("span");
      skipHint.textContent = "   ·   ENTER TO SKIP";
      skipHint.style.display = "none";
      const bar = document.createElement("div");
      bar.style.cssText = "height:4px;background:#00e5ff;width:0;margin-top:12px;box-shadow:0 0 12px #00e5ff";
      subtitle.append(skipHint);
      banner.append(subtitle, bar);
      document.body.append(fade, banner);

      let active = null;
      let phase = "cutscene";
      let cutsceneTime = 0;
      let stationTime = 0;
      let messageText = "";
      let messageTime = 0;
      let exited = false;
      const player = { 
        x: 0, 
        z: HALF - 4.5, 
        yaw: 0, 
        health: MAX_HEALTH, 
        kills: 0, 
        isDamaged: false, 
        damageTime: 0,
        // Inventory system (5 slots for items)
        inventory: [],
        maxInventory: 5,
        fuel: 0,
        maxFuel: 100
      };
      let prevKeys = new Set();
      let dragging = false;

      function showMessage(text) {
        messageText = text;
        messageTime = 6;
      }

      function talk(npc, index) {
        showMessage(`${npc.member.name}: "Busy ${npc.member.task}. ${CREW_LINES[index % CREW_LINES.length]}"`);
      }

      function exit() {
        if (exited) return;
        exited = true;
        // Smooth undocking animation: fade to black, then return to lab
        fade.style.transition = "opacity 1.5s ease-in-out";
        fade.style.opacity = "1";
        // Wait for fade animation to complete, then exit to lab
        setTimeout(onExit, 1500);
      }

      function takeDamage(amount) {
        player.health = Math.max(0, player.health - amount);
        player.isDamaged = true;
        player.damageTime = 0.3;
        if (player.health <= 0) {
          showMessage("⚠ CRITICAL DAMAGE - Returning to arcade");
          setTimeout(() => onExit(), 2000);
        }
      }

      function addKill() {
        player.kills += 1;
        showMessage(`🎯 ENEMY DEFEATED! Kills: ${player.kills}`);
      }

      function recoverHealth(amount) {
        player.health = Math.min(MAX_HEALTH, player.health + amount);
      }

      let flying = false;
      function launchFlight() {
        if (flying || !onLaunch) return;
        flying = true;
        setTimeout(() => onLaunch(spaceFlightDefinition(() => onLaunch(stationDefinition(onExit, onLaunch, { docked: true })))), 0);
      }

      function boardShip() {
        if (!onLaunch) return;
        setTimeout(() => onLaunch(mainShipDefinition(() => onLaunch(stationDefinition(onExit, onLaunch, { fromShip: true })), onLaunch)), 0);
      }

      function openMini(make) {
        if (active) return;
        const game = make();
        const root = document.createElement("div");
        root.style.cssText =
          "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(4,10,22,0.96);" +
          "border:1px solid #00e5ff;border-radius:10px;padding:14px;color:#cfe9ff;font:14px system-ui,sans-serif;" +
          "z-index:58;box-shadow:0 0 40px rgba(0,229,255,0.25);text-align:center";
        const heading = document.createElement("div");
        heading.textContent = game.title;
        heading.style.cssText = "font-weight:700;font-size:17px;color:#7dffb2;margin-bottom:8px";
        const canvas = document.createElement("canvas");
        canvas.width = MINI_W;
        canvas.height = MINI_H;
        canvas.style.cssText = "width:min(640px,88vw);height:auto;display:block;border-radius:6px;cursor:crosshair";
        const hint = document.createElement("div");
        hint.style.cssText = "margin-top:8px;color:#7fc4ff";
        root.append(heading, canvas, hint);
        canvas.addEventListener("click", (event) => {
          const rect = canvas.getBoundingClientRect();
          game.click(((event.clientX - rect.left) * MINI_W) / rect.width, ((event.clientY - rect.top) * MINI_H) / rect.height);
        });
        document.body.append(root);
        active = { game, root, hint, ctx: canvas.getContext("2d") };
      }

      function closeMini() {
        active?.root.remove();
        active = null;
      }

      function updateMini(dt, pressed) {
        const { game } = active;
        if (pressed("Escape") || ((game.done) && (pressed("Enter") || pressed("Space")))) {
          closeMini();
          return;
        }
        game.update(dt, pressed, keys);
        game.draw(active.ctx);
        active.hint.textContent = game.done
          ? `${game.title} over · score ${game.score} · Enter to leave`
          : `${game.title} · Esc to leave`;
      }

      function endCutscene() {
        phase = "station";
        ship.visible = false;
        banner.style.display = "none";
        player.x = 0;
        player.z = HALF - 4.5;
        player.yaw = 0;
        stationTime = 0;
        fade.style.opacity = "1";
      }

      function updateCutscene(dt, pressed) {
        cutsceneTime += dt;
        const p = Math.min(1, cutsceneTime / CUTSCENE_TIME);
        const eased = p * p * (3 - 2 * p);
        ship.position.z = SHIP_START_Z + (SHIP_END_Z - SHIP_START_Z) * eased;
        camera.position.set(0, 5.2, ship.position.z + 9);
        camera.lookAt(0, 3, ship.position.z - 4);
        bar.style.width = `${p * 100}%`;
        subtitle.firstChild.textContent =
          p < 0.35 ? "UNDOCKING FROM THE ARCADE AIRLOCK" : p < 0.8 ? "APPROACHING PAVIN STATION" : "DOCKING IN PROGRESS";
        if (cutsceneTime > 0.3) skipHint.style.display = "inline";
        if (p >= 0.9) fade.style.opacity = String((p - 0.9) / 0.1);
        const skip = cutsceneTime > 0.3 && (pressed("Enter") || pressed("Space") || pressed("Escape"));
        if (p >= 1 || skip) endCutscene();
      }

      function updateStation(dt, pressed) {
        stationTime += dt;
        fade.style.opacity = String(Math.max(0, 1 - stationTime / 1.5));

        if (active) {
          updateMini(dt, pressed);
        } else {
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
            const limit = HALF - 1.2;
            // Move one axis at a time so the player slides along furniture instead of sticking.
            const nextX = clamp(player.x + moveX * WALK_SPEED * dt, -limit, limit);
            if (!blockedBy(solids, nextX, player.z, PLAYER_RADIUS)) player.x = nextX;
            const nextZ = clamp(player.z + moveZ * WALK_SPEED * dt, -limit, limit);
            if (!blockedBy(solids, player.x, nextZ, PLAYER_RADIUS)) player.z = nextZ;
          }

          // Check for item collection (brewing items, fuel, treasures)
          scene.traverse((mesh) => {
            if (mesh.userData.type === 'brewingItem' || mesh.userData.type === 'fuelCanister') {
              const distance = Math.hypot(player.x - mesh.position.x, player.z - mesh.position.z);
              if (distance < 2 && player.inventory.length < player.maxInventory) {
                // Collect item
                player.inventory.push({ name: mesh.userData.name, fuelValue: mesh.userData.fuelValue });
                showMessage(`📦 Collected: ${mesh.userData.name}`);
                scene.remove(mesh);
              }
            }

            // Anomaly rotation effect (just visual floating orb)
            if (mesh.userData.type === 'anomaly') {
              mesh.rotation.x += mesh.userData.rotationSpeed;
              mesh.rotation.y += mesh.userData.rotationSpeed;
            }

            // Door animations and interactions
            if (mesh.userData.type === 'door') {
              const distance = Math.hypot(player.x - mesh.position.x, player.z - mesh.position.z);
              if (distance < 5 && mesh.userData.isLocked) {
                mesh.userData.label = `Locked - Need ${mesh.userData.requiredFuel} fuel to open`;
              }
              // Swing door animation
              if (mesh.userData.isOpening) {
                mesh.userData.swingAngle = Math.min(mesh.userData.swingAngle + dt * 2, Math.PI / 2);
                mesh.rotation.y = mesh.userData.swingAngle;
              }
            }

            // Vault door lock check
            if (mesh.userData.type === 'vaultDoor') {
              if (!mesh.userData.isLocked && mesh.userData.vaultOpen) {
                // Door swings open
                mesh.userData.openAngle = Math.min((mesh.userData.openAngle || 0) + dt * 2, Math.PI / 2);
                mesh.rotation.y = mesh.userData.openAngle;
              }
            }
          });

          const candidates = [
            ...consoles.map((c) => ({ x: c.x, z: c.z, range: INTERACT_RANGE, label: `Press E to play ${c.title}`, act: c.action })),
            { x: CRATE.x, z: CRATE.z, range: INTERACT_RANGE, label: "Press E to look at the crate", act: () => showMessage(CRATE_MESSAGE) },
            { x: PLAQUE_X - 1.4, z: 0, range: INTERACT_RANGE, label: "Press E to read the plaque", act: () => showMessage(PLAQUE_MESSAGE) },
            { x: 0, z: HALF, range: INTERACT_RANGE, label: "Press E to undock back to the arcade", act: exit },
            { x: FLIGHT_CABINET.x, z: FLIGHT_CABINET.z, range: INTERACT_RANGE, label: "Press E to fly the ship into open space", act: launchFlight },
            { x: BOARD_HATCH.x, z: BOARD_HATCH.z, range: INTERACT_RANGE, label: "Press E to board the main ship", act: boardShip },
            ...bossPads.map((pad) => ({
              x: pad.x,
              z: pad.z,
              range: INTERACT_RANGE,
              label: `Press E to fight ${pad.boss.name} for ${pad.boss.coins} coins`,
              act: pad.action,
            })),
            ...ROBOTS.map((spot) => ({
              x: spot.x,
              z: spot.z,
              range: TALK_RANGE,
              label: "Press E to talk to the robot",
              act: () => showMessage(ROBOT_LINE),
            })),
            ...crew.map((npc, index) => ({
              x: npc.group.position.x,
              z: npc.group.position.z,
              range: TALK_RANGE,
              label: `Press E to talk to ${npc.member.name}`,
              act: () => talk(npc, index),
            })),
            // Add door interactions (from clickables)
            { x: -80, z: 50, range: INTERACT_RANGE, label: "Press E - Secret Brewing Lab (Yellow Door)", act: () => showMessage("Opening secret brewing lab...") },
            { x: -50, z: 80, range: INTERACT_RANGE, label: "Press E - WARNING: Anomaly Zone (Yellow Door)", act: () => showMessage("Entering anomaly zone...") },
            { x: 80, z: 50, range: INTERACT_RANGE, label: "Press E - Ancient Vault (Yellow Door)", act: () => showMessage("Opening ancient vault...") },
            { x: -50, z: 0, range: INTERACT_RANGE, label: "Press E - Security Room (Green Door)", act: () => showMessage("Entering security room...") },
            { x: 50, z: 50, range: INTERACT_RANGE, label: "Press E - Ventilation Shaft", act: () => { player.x = 80; player.z = -30; showMessage("Crawled through ventilation shaft!"); } },
          ];
          let best = null;
          let bestDistance = Infinity;
          for (const candidate of candidates) {
            const distance = Math.hypot(player.x - candidate.x, player.z - candidate.z);
            if (distance < candidate.range && distance < bestDistance) {
              best = candidate;
              bestDistance = distance;
            }
          }
          if (pressed("KeyE") && best) best.act();

          messageTime = Math.max(0, messageTime - dt);
          if (messageTime > 0) hud.textContent = messageText;
          else if (best) hud.textContent = best.label;
          else {
            const inventoryText = player.inventory.length > 0 ? ` · Inventory (${player.inventory.length}/${player.maxInventory})` : '';
            hud.textContent = `Pavin Station · Health ${player.health}/${MAX_HEALTH} · Kills ${player.kills} · Coins ${wallet.coins} · Fuel ${player.fuel}/${player.maxFuel}${inventoryText} · WASD move · arrows or drag to look · E to interact`;
          }
        }

        const fwdX = -Math.sin(player.yaw);
        const fwdZ = -Math.cos(player.yaw);
        camera.position.set(player.x, EYE_HEIGHT, player.z);
        camera.lookAt(player.x + fwdX * 10, EYE_HEIGHT - 0.2, player.z + fwdZ * 10);
      }

      // Crew movement is shared by every phase so the station stays alive during the cutscene.
      function stepCrew(dt) {
        for (const npc of crew) {
          if (npc.pause > 0) {
            npc.pause -= dt;
            continue;
          }
          const target = npc.route[npc.index];
          const dx = target.x - npc.group.position.x;
          const dz = target.z - npc.group.position.z;
          const distance = Math.hypot(dx, dz);
          if (distance < 0.1) {
            npc.index = (npc.index + 1) % npc.route.length;
            npc.pause = 2.2;
            continue;
          }
          const step = Math.min(distance, 2 * dt);
          npc.group.position.x += (dx / distance) * step;
          npc.group.position.z += (dz / distance) * step;
          npc.group.rotation.y = Math.atan2(dx, dz);
        }
      }

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onClick = (event) => {
        if (phase === "cutscene") {
          if (cutsceneTime > 0.3) endCutscene();
          return;
        }
        if (active) return;
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(clickables, true)[0];
        let node = hit?.object;
        
        // Handle door interactions
        if (node && node.userData.type === 'door') {
          if (node.userData.isVent) {
            showMessage(`Crawling through ventilation shaft...`);
            if (node.userData.targetX !== undefined) {
              player.x = node.userData.targetX;
              player.z = node.userData.targetZ;
              showMessage(`Exited ventilation shaft!`);
            }
          } else {
            showMessage(`${node.userData.label}`);
          }
          return;
        }
        
        while (node && !node.userData.action) node = node.parent;
        node?.userData.action();
      };
      const onDown = () => {
        dragging = true;
      };
      const onUp = () => {
        dragging = false;
      };
      const onMove = (event) => {
        if (dragging && phase === "station" && !active) player.yaw -= event.movementX * 0.004;
      };
      renderer.domElement.addEventListener("click", onClick);
      renderer.domElement.addEventListener("mousedown", onDown);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("mousemove", onMove);

      if (docked) {
        // Coming back from a flight: stand in front of the flight cabinet.
        endCutscene();
        player.x = FLIGHT_CABINET.x;
        player.z = FLIGHT_CABINET.z + 3;
      } else if (fromShip) {
        endCutscene();
        player.x = BOARD_HATCH.x;
        player.z = BOARD_HATCH.z - 2;
      } else if (fromBoss) {
        endCutscene();
        player.x = BOSS_RETURN.x;
        player.z = BOSS_RETURN.z;
      } else if (skipCutscene) {
        endCutscene();
      }

      return {
        update(dt) {
          const pressed = (code) => keys.has(code) && !prevKeys.has(code);
          stepCrew(dt);
          for (const unit of robotUnits) {
            unit.userData.light.material.emissiveIntensity = 0.5 + 0.5 * Math.sin(stationTime * 4 + unit.position.x);
          }
          if (phase === "cutscene") updateCutscene(dt, pressed);
          else updateStation(dt, pressed);
          prevKeys = new Set(keys);
        },
        dispose() {
          renderer.domElement.removeEventListener("click", onClick);
          renderer.domElement.removeEventListener("mousedown", onDown);
          window.removeEventListener("mouseup", onUp);
          window.removeEventListener("mousemove", onMove);
          banner.remove();
          fade.remove();
          closeMini();
        },
      };
    },
  };
}

// Mini-games share one shape: update(dt, pressed, keys), click(x, y), draw(ctx), plus title, done, and score.
function reactorTap() {
  const game = { title: "Reactor Tap", done: false, score: 0, misses: 0, time: 0, spawn: 0, targets: [] };
  game.update = (dt) => {
    if (game.done) return;
    game.time += dt;
    game.spawn -= dt;
    if (game.spawn <= 0) {
      game.spawn = 0.7;
      game.targets.push({ x: 60 + Math.random() * (MINI_W - 120), y: 60 + Math.random() * (MINI_H - 120), life: 1.4 });
    }
    for (const target of game.targets) target.life -= dt;
    const before = game.targets.length;
    game.targets = game.targets.filter((target) => target.life > 0);
    game.misses += before - game.targets.length;
    if (game.time >= 30) game.done = true;
  };
  game.click = (x, y) => {
    if (game.done) return;
    const index = game.targets.findIndex((target) => Math.hypot(target.x - x, target.y - y) < TARGET_RADIUS);
    if (index >= 0) {
      game.targets.splice(index, 1);
      game.score += 1;
    }
  };
  game.draw = (ctx) => {
    ctx.fillStyle = "#050a18";
    ctx.fillRect(0, 0, MINI_W, MINI_H);
    for (const target of game.targets) {
      const fraction = Math.max(0, target.life / 1.4);
      ctx.beginPath();
      ctx.arc(target.x, target.y, TARGET_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,229,255,0.35)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(target.x, target.y, TARGET_RADIUS * fraction + 4, 0, Math.PI * 2);
      ctx.strokeStyle = "#7dffb2";
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    drawHud(ctx, `Score ${game.score}   Misses ${game.misses}   Time ${Math.max(0, 30 - game.time).toFixed(0)}s`);
    if (game.done) drawCentre(ctx, `Shift complete · ${game.score} taps`);
  };
  return game;
}

function debrisDodge() {
  const game = { title: "Debris Dodge", done: false, score: 0, time: 0, x: MINI_W / 2, spawn: 0, rocks: [] };
  game.update = (dt, pressed, keys) => {
    if (game.done) return;
    game.time += dt;
    const move = (keys.has("ArrowRight") || keys.has("KeyD") ? 1 : 0) - (keys.has("ArrowLeft") || keys.has("KeyA") ? 1 : 0);
    game.x = clamp(game.x + move * 320 * dt, 24, MINI_W - 24);
    game.spawn -= dt;
    if (game.spawn <= 0) {
      game.spawn = Math.max(0.22, 0.7 - game.time * 0.01);
      game.rocks.push({ x: 20 + Math.random() * (MINI_W - 40), y: -30, r: 12 + Math.random() * 14, v: 170 + game.time * 5 });
    }
    for (const rock of game.rocks) rock.y += rock.v * dt;
    game.rocks = game.rocks.filter((rock) => rock.y < MINI_H + 40);
    const shipY = MINI_H - 40;
    if (game.rocks.some((rock) => Math.hypot(rock.x - game.x, rock.y - shipY) < rock.r + 14)) {
      game.done = true;
    }
    game.score = Math.floor(game.time);
    if (game.time >= 60) game.done = true;
  };
  game.click = () => {};
  game.draw = (ctx) => {
    ctx.fillStyle = "#03060f";
    ctx.fillRect(0, 0, MINI_W, MINI_H);
    ctx.fillStyle = "#3a4a66";
    for (const rock of game.rocks) {
      ctx.beginPath();
      ctx.arc(rock.x, rock.y, rock.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#00e5ff";
    ctx.beginPath();
    ctx.moveTo(game.x, MINI_H - 60);
    ctx.lineTo(game.x - 16, MINI_H - 18);
    ctx.lineTo(game.x + 16, MINI_H - 18);
    ctx.closePath();
    ctx.fill();
    drawHud(ctx, `Survived ${game.score}s · arrows or A/D to dodge`);
    if (game.done) drawCentre(ctx, game.time >= 60 ? "Clear skies! Full marks." : `Hit at ${game.score}s`);
  };
  return game;
}

function crewMemory() {
  const game = {
    title: "Crew Memory",
    done: false,
    score: 0,
    sequence: [Math.floor(Math.random() * 4)],
    phase: "show",
    showIndex: 0,
    inputIndex: 0,
    stepTime: 0,
    lit: -1,
    flash: 0,
  };
  const press = (index) => {
    if (game.done || game.phase !== "input") return;
    game.lit = index;
    game.flash = 0.25;
    if (index !== game.sequence[game.inputIndex]) {
      game.done = true;
      return;
    }
    game.inputIndex += 1;
    if (game.inputIndex === game.sequence.length) {
      game.score = game.sequence.length;
      game.sequence.push(Math.floor(Math.random() * 4));
      game.phase = "show";
      game.showIndex = 0;
      game.stepTime = 0;
    }
  };
  game.update = (dt, pressed) => {
    if (game.done) return;
    game.flash = Math.max(0, game.flash - dt);
    if (game.phase === "show") {
      game.stepTime += dt;
      game.lit = game.stepTime < 0.4 ? game.sequence[game.showIndex] : -1;
      if (game.stepTime >= 0.6) {
        game.stepTime = 0;
        game.showIndex += 1;
        if (game.showIndex >= game.sequence.length) {
          game.phase = "input";
          game.inputIndex = 0;
          game.lit = -1;
        }
      }
    } else {
      if (game.flash <= 0) game.lit = -1;
      PADS.forEach((_, index) => {
        if (pressed(`Digit${index + 1}`)) press(index);
      });
    }
  };
  game.click = (x, y) => {
    PADS.forEach((pad, index) => {
      if (Math.abs(x - pad.x) < PAD_HALF_W && Math.abs(y - pad.y) < PAD_HALF_H) press(index);
    });
  };
  game.draw = (ctx) => {
    ctx.fillStyle = "#050a18";
    ctx.fillRect(0, 0, MINI_W, MINI_H);
    PADS.forEach((pad, index) => {
      ctx.globalAlpha = index === game.lit ? 1 : 0.3;
      ctx.fillStyle = pad.color;
      ctx.fillRect(pad.x - PAD_HALF_W, pad.y - PAD_HALF_H, PAD_HALF_W * 2, PAD_HALF_H * 2);
    });
    ctx.globalAlpha = 1;
    const status = game.done ? "Wrong pad!" : game.phase === "show" ? "Watch the sequence" : "Your turn: press 1-4 or click";
    drawHud(ctx, `${status}   Round ${game.sequence.length}   Score ${game.score}`);
  };
  return game;
}

function drawHud(ctx, text) {
  ctx.fillStyle = "#cfe9ff";
  ctx.font = "20px system-ui, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(text, 16, 30);
}

function drawCentre(ctx, text) {
  ctx.fillStyle = "rgba(2,3,10,0.75)";
  ctx.fillRect(0, MINI_H / 2 - 36, MINI_W, 72);
  ctx.fillStyle = "#7dffb2";
  ctx.font = "bold 28px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(text, MINI_W / 2, MINI_H / 2 + 10);
  ctx.textAlign = "left";
}

function makeTexture(THREE, width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawConsole(g, w, h, title) {
  g.fillStyle = "#061225";
  g.fillRect(0, 0, w, h);
  g.strokeStyle = "#00e5ff";
  g.lineWidth = 8;
  g.strokeRect(4, 4, w - 8, h - 8);
  g.textAlign = "center";
  g.fillStyle = "#7dffb2";
  g.font = "bold 52px system-ui, sans-serif";
  g.fillText(title, w / 2, h / 2 - 10);
  g.fillStyle = "#7fc4ff";
  g.font = "28px system-ui, sans-serif";
  g.fillText("PRESS E OR CLICK TO PLAY", w / 2, h / 2 + 50);
}

function drawPlaque(g, w, h) {
  g.fillStyle = "#1a1f2e";
  g.fillRect(0, 0, w, h);
  g.strokeStyle = "#c9a227";
  g.lineWidth = 10;
  g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = "#f4e3a1";
  g.textAlign = "center";
  g.font = "bold 40px serif";
  g.fillText("PAVIN STATION", w / 2, 80);
  g.font = "26px serif";
  g.fillText("Built by everyone who walked the arcade floor.", w / 2, 140);
  g.fillText("Keep looking around.", w / 2, 185);
}

function buildStationRobot(THREE, metal, trim) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.7), metal);
  body.position.y = 0.95;
  body.castShadow = true;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 0.6), metal);
  head.position.y = 1.9;
  head.castShadow = true;
  const light = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), trim.clone());
  light.position.set(0, 1.92, 0.31);
  group.add(body, head, light);
  group.userData.light = light;
  return group;
}

function buildCrew(THREE, suitColor) {
  const group = new THREE.Group();
  const suit = new THREE.MeshStandardMaterial({ color: suitColor, roughness: 0.7 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xd9a37f, roughness: 0.6 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1f2a, roughness: 0.8 });
  const legs = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.75, 6, 12), dark);
  legs.position.y = 0.55;
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.55, 6, 12), suit);
  torso.position.y = 1.25;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), skin);
  head.position.y = 1.78;
  group.add(legs, torso, head);
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.55, 4, 8), suit);
    arm.position.set(side * 0.33, 1.2, 0);
    group.add(arm);
  }
  group.traverse((object) => {
    if (object.isMesh) object.castShadow = true;
  });
  return group;
}

function buildShip(THREE) {
  const ship = new THREE.Group();
  const hull = new THREE.MeshStandardMaterial({ color: 0xdfe8ff, metalness: 0.6, roughness: 0.35 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x12305a, metalness: 0.9, roughness: 0.1 });
  const glow = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.6, 3, 8, 16), hull);
  body.rotation.x = Math.PI / 2;
  const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), glass);
  cockpit.position.set(0, 0.35, -1.5);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(5, 0.08, 1.4), hull);
  wing.position.set(0, 0, 0.4);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1, 1.2), hull);
  fin.position.set(0, 0.5, 1.2);
  ship.add(body, cockpit, wing, fin);
  for (const x of [-0.45, 0.45]) {
    const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.6, 12), hull);
    engine.rotation.x = Math.PI / 2;
    engine.position.set(x, 0, 2.2);
    const flame = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16), glow);
    flame.position.set(x, 0, 2.52);
    ship.add(engine, flame);
  }
  return ship;
}
