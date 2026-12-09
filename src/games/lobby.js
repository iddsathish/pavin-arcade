// A walkable 3D arcade room. Each cabinet launches its game when you press E or click its screen.
import { blockedBy, buildNavGrid } from "./lab-nav.js";
import { CHEMICALS, REACTIONS, averageColor, bottleLabel, createLabEffects, findReaction } from "./lab-chemistry.js";
import { createDebris } from "./lab-debris.js";
import { OUTAGE_FEAR, addElectricalPanel, addVentGrilles, createCrawler, createMonster, createStepSound, fearTick, loadFear, saveFear } from "./lab-horror.js";
import { stationDefinition } from "./station.js";
import { buildChair, createRobotAI, stunRobot } from "./lab-robots.js";
import { buildSign, createChatFeed } from "./ambient-text.js";
import { 
  groundTexture, asphaltTexture, concreteTexture, metalTexture, brickTexture, 
  woodTexture, stripeTexture, skyTexture, neonGlowTexture, glassTexture 
} from "../textures.js";
import {
  FORGE_UNITS_PER_FUEL,
  SHOP_ITEMS,
  addForgedUnits,
  buyItem,
  currencyLabel,
  earnCoins,
  forgeCurrency,
  loadWallet,
  saveWallet,
} from "./wallet.js";

const ROOM = 30;
const PLAYER_RADIUS = 0.35;
const PLAY_TIME = [6, 12];
const BEAKER_MAX = 4;
const BOTTLE_RANGE = 2.2;
const BENCH_RANGE = 2.6;
const WALK_SPEED = 7;
const INTERACT_RANGE = 6;
const EXTRA_CABINETS = 11;
const CABINET_ROW_WIDTH = 54;
// The fuel room sits south of the lab, through a doorway in the glass wall. Generators charge up on their own.
const FUEL_ROOM_DOOR_FROM = 14;
const FUEL_ROOM_DOOR_TO = 18;
const FUEL_ROOM_MAX_Z = 44;
const GENERATORS = [
  { x: 17, z: 38 },
  { x: 21, z: 38 },
  { x: 25, z: 38 },
];
const FORGE = { x: 11, z: 38 };
const GENERATOR_MAX_CHARGE = 3;
const GENERATOR_CHARGE_SECONDS = 45;
const FORGE_FUEL_COST = 3;
const FUEL_RANGE = 2.2;
const FORGE_RANGE = 2.6;
const FUEL_CHALLENGE_SECONDS = 8;
const FUEL_TAPS_TO_WIN = 20;
const REACTOR_MAX_FUEL = 10;
const REACTOR_DRAIN_SECONDS = 30;
const AIRLOCK_RANGE = 4.5;
const EYE_HEIGHT = 1.65;
const TURN_SPEED = 2.2;
const TALK_RANGE = 3.5;
const TERMINAL = { x: 24, z: -20 };
const MIX_BENCH = { x: 16, z: 17 };
const SHELF = { minX: 9, maxX: 23, z: 25 };
const ROBOT_LINES = [
  "Welcome to the lab. Every cabinet here runs a game that someone built.",
  "I'm practising for the high-score board. Beat my time if you can.",
  "Pour two things into the beaker, then press E on the bench to see what happens.",
  "Take a bottle from the counter and add it with E. Press Q at the bench to empty it.",
  "Use the lab computer by the wall for the game list and the web browser.",
];
// The laboratory sits behind a glass wall on the right side of the room, with a doorway.
const LAB_WALL_X = 7;
const LAB_DOOR_FROM = 8;
const LAB_DOOR_TO = 14;
const LAB_MIN_Z = -24;
const LAB_MAX_Z = 28;
const ANOMALY_MIN_Z = 28;  // Start right at the lab boundary
const ANOMALY_MAX_Z = 50;  // Extended unfinished area beyond the lab
const BENCHES = [
  { x: 12, z: -10 },
  { x: 20, z: -10 },
  { x: 12, z: 2 },
  { x: 20, z: 2 },
];
// Chairs sit beside each laptop, offset from the bench centre so the robot faces the screen.
const SEAT_OFFSET = { x: -0.9, z: 1.4 };
// The reactor stands in the fuel room, clear of the door, forge, and generators.
const REACTOR = { x: 11, z: 34 };
// A hidden vault south of the fuel room, reached through a faint pad beside the reactor.
const VAULT = { x: REACTOR.x, z: FUEL_ROOM_MAX_Z + 14 };
const VAULT_KEY = "pavin-lab-vault";
const VAULT_REWARD = 25;
const REACTOR_RANGE = 3;
const REACTOR_READOUTS = [
  "Core temperature 412 K, stable.",
  "Coolant flow 98%, pumps nominal.",
  "Output 84 MW into the arcade grid.",
  "No warnings. Robot T-3 is logging the core again.",
];
const ROBOT_STARTS = [
  { name: "Robot K-1", x: 16, z: -4 },
  { name: "Robot V-2", x: 22, z: 16 },
  { name: "Robot B-4", x: 12, z: 18 },
  { name: "Robot M-7", x: 16, z: -18 },
  { name: "Robot Q-9", x: 10, z: -15 },
  { name: "Robot T-3", x: 14, z: 10 },
  { name: "Robot H-5", x: 24, z: 8 },
  { name: "Robot S-6", x: 9, z: -4 },
  { name: "Robot P-8", x: 18, z: -14 },
  { name: "Robot L-2", x: 26, z: -6 },
];
const LAB_CHATTER = [
  "Cabinet 3 needs a new joystick.",
  "Who left the beaker full?",
  "Reactor output steady, no alarms.",
  "Has anyone seen Robot Q-9?",
  "Shop prices went up. Again.",
  "Bench 2 is free if you want it.",
  "The arcade screens look brighter today.",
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
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let size = 84;
  ctx.font = `bold ${size}px system-ui, sans-serif`;
  while (ctx.measureText("LABORATORY").width > width - 60 && size > 20) {
    size -= 2;
    ctx.font = `bold ${size}px system-ui, sans-serif`;
  }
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
  return laptop;
}

// The robot faces +z. `body` holds everything above the hover base so the AI can bob it while walking.
function buildRobot(THREE, scene, path, accentHex) {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const metal = new THREE.MeshStandardMaterial({ color: 0xd8dde6, metalness: 0.7, roughness: 0.3 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1f2a, metalness: 0.4, roughness: 0.5 });
  const accent = new THREE.MeshBasicMaterial({ color: accentHex });
  const visorMaterial = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const add = (mesh) => body.add(mesh);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 0.3, 24), dark);
  base.position.y = 0.2;
  const hoverRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.04, 8, 32), accent);
  hoverRing.rotation.x = Math.PI / 2;
  hoverRing.position.y = 0.06;
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.3, 16), dark);
  waist.position.y = 0.6;
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.45, 6, 16), metal);
  torso.position.y = 1.15;
  const chestPanel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.04), accent);
  chestPanel.position.set(0, 1.2, 0.34);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.2, 12), dark);
  neck.position.y = 1.8;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 24, 18), metal);
  head.scale.set(1, 0.85, 0.95);
  head.position.y = 2.1;
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.03), visorMaterial);
  visor.position.set(0, 2.12, 0.32);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), metal);
  antenna.position.y = 2.6;
  const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), accent);
  antennaTip.position.y = 2.78;
  [base, hoverRing, waist, torso, chestPanel, neck, head, visor, antenna, antennaTip].forEach(add);

  const arms = [-0.46, 0.46].map((x) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.42, 0);
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), dark);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.5, 4, 10), metal);
    arm.position.y = -0.35;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), dark);
    hand.position.y = -0.72;
    pivot.add(shoulder, arm, hand);
    add(pivot);
    return pivot;
  });
  group.traverse((object) => {
    if (object.isMesh) object.castShadow = true;
  });
  scene.add(group);
  return { ...path, group, body, arms, visor, visorMaterial, talks: 0, mode: "idle", goal: null, route: [], pause: 1, playTime: 0, cabinet: null };
}

const ROBOT_ACCENTS = [0x7fc4ff, 0xffd166, 0x7dffb2, 0xff7ab8, 0xc9a7ff, 0xff9f43];

function drawTerminal(ctx, width, height) {
  ctx.fillStyle = "#04140c";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#7dffb2";
  ctx.font = "bold 26px monospace";
  ctx.textAlign = "left";
  ctx.fillText("PAVIN LAB COMPUTER", 14, 40);
  ctx.font = "20px monospace";
  ctx.fillText("> press E to use", 14, 80);
}

function drawTiles(ctx, width, height) {
  ctx.fillStyle = "#26386a";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#3d5496";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, width - 4, height - 4);
}

function drawGlassBench(ctx, width, height) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#d7dfeb");
  gradient.addColorStop(0.5, "#8d98ae");
  gradient.addColorStop(1, "#dfe6f2");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(20,24,36,0.35)";
  ctx.lineWidth = 2;
  for (let x = 0; x < width; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 6, height);
    ctx.stroke();
  }
}

function buildTerminal(THREE, scene, position) {
  const group = new THREE.Group();
  group.position.set(position.x, 0, position.z);
  const steel = new THREE.MeshStandardMaterial({ color: 0xaab4c8, metalness: 0.7, roughness: 0.3 });
  const desk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1, 1.1), steel);
  desk.position.y = 0.5;
  desk.castShadow = true;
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
  return group;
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
  const obstacles = [];
  const seats = [];
  const glassPanes = [];

  const tileTexture = canvasTexture(THREE, 128, 128, drawTiles);
  tileTexture.wrapS = THREE.RepeatWrapping;
  tileTexture.wrapT = THREE.RepeatWrapping;
  tileTexture.repeat.set(widthX / 2, lengthZ / 2);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(widthX, lengthZ),
    new THREE.MeshStandardMaterial({ map: tileTexture, roughness: 0.3, metalness: 0.1 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(centerX, 0.02, centerZ);
  floor.receiveShadow = true;
  scene.add(floor);
  const benchMaterial = new THREE.MeshStandardMaterial({
    map: canvasTexture(THREE, 256, 128, drawGlassBench),
    metalness: 0.5,
    roughness: 0.35,
  });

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
    const obstacle = { minX: LAB_WALL_X - 0.2, maxX: LAB_WALL_X + 0.2, minZ: fromZ, maxZ: toZ };
    obstacles.push(obstacle);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.25, length), frameMaterial);
    rail.position.set(LAB_WALL_X, 7.1, z);
    // cracks is filled in by crackGlassAt; crumbled panes are removed from collision.
    pane.userData = { minZ: fromZ, maxZ: toZ, hits: 0, crumbled: false, obstacle, cracks: null };
    glassPanes.push(pane);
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
  const laptops = [];
  for (const { x, z } of BENCHES) {
    const top = new THREE.Mesh(new THREE.BoxGeometry(4, 0.12, 1.6), benchMaterial);
    top.position.set(x, 1.0, z);
    top.castShadow = true;
    top.receiveShadow = true;
    scene.add(top);
    obstacles.push({ minX: x - 2, maxX: x + 2, minZ: z - 0.8, maxZ: z + 0.8 });
    for (const dx of [-1.8, 1.8]) {
      for (const dz of [-0.65, 0.65]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1, 0.12), steel);
        leg.position.set(x + dx, 0.5, z + dz);
        scene.add(leg);
      }
    }
    for (const dx of [-0.9, 0.9]) {
      const mesh = addLaptop(THREE, scene, x + dx, 1.06, z, laptopScreen, laptopBase);
      laptops.push({ kind: "laptop", name: "laptop", fuel: 2, mesh, home: { x: x + dx, y: 1.06, z }, x: x + dx, y: 1.06, z, state: "home" });
    }
    const seatX = x + SEAT_OFFSET.x;
    const seatZ = z + SEAT_OFFSET.z;
    buildChair(THREE, scene, seatX, seatZ);
    seats.push({ kind: "seat", x: seatX, z: seatZ, angle: Math.PI });
    const flask = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.6, 16), flaskMaterial);
    flask.position.set(x + 1, 1.36, z);
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.3, 16), liquidMaterial);
    liquid.position.set(x + 1, 1.25, z);
    scene.add(flask, liquid);
  }

  const mixTop = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 1.6), benchMaterial);
  mixTop.position.set(MIX_BENCH.x, 1.0, MIX_BENCH.z);
  mixTop.castShadow = true;
  mixTop.receiveShadow = true;
  scene.add(mixTop);
  for (const dx of [-1.4, 1.4]) {
    for (const dz of [-0.65, 0.65]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1, 0.12), steel);
      leg.position.set(MIX_BENCH.x + dx, 0.5, MIX_BENCH.z + dz);
      scene.add(leg);
    }
  }
  obstacles.push({ minX: MIX_BENCH.x - 1.6, maxX: MIX_BENCH.x + 1.6, minZ: MIX_BENCH.z - 0.8, maxZ: MIX_BENCH.z + 0.8 });
  const beakerGlass = new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.3, roughness: 0.05 });
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.34, 0.8, 20, 1, true), beakerGlass);
  beaker.position.set(MIX_BENCH.x, 1.5, MIX_BENCH.z);
  const beakerLiquid = new THREE.MeshStandardMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.85, roughness: 0.2 });
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.4, 20), beakerLiquid);
  liquid.position.set(MIX_BENCH.x, 1.25, MIX_BENCH.z);
  scene.add(beaker, liquid);

  const counterWidth = SHELF.maxX - SHELF.minX;
  const counter = new THREE.Mesh(new THREE.BoxGeometry(counterWidth, 1.0, 1.2), benchMaterial);
  counter.position.set((SHELF.minX + SHELF.maxX) / 2, 0.5, SHELF.z);
  counter.castShadow = true;
  counter.receiveShadow = true;
  scene.add(counter);
  obstacles.push({ minX: SHELF.minX, maxX: SHELF.maxX, minZ: SHELF.z - 0.6, maxZ: SHELF.z + 0.6 });
  const bottles = CHEMICALS.map((chem, index) => {
    const x = SHELF.minX + 1 + index * 2;
    const bottle = new THREE.Group();
    const glass = new THREE.MeshStandardMaterial({ color: chem.color, transparent: true, opacity: 0.8, roughness: 0.1 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.9, 20), glass);
    body.position.y = 0.45;
    const tag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.5),
      new THREE.MeshBasicMaterial({ map: bottleLabel(THREE, chem) })
    );
    tag.position.set(0, 0.45, 0.31);
    bottle.add(body, tag);
    bottle.position.set(x, 1.0, SHELF.z);
    scene.add(bottle);
    return { chem, name: `${chem.name} bottle`, kind: "bottle", fuel: 1, mesh: bottle, home: { x, y: 1.0, z: SHELF.z }, x, y: 1.0, z: SHELF.z, state: "home" };
  });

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
    obstacles.push({ minX: x - 1.1, maxX: x + 1.1, minZ: z - 0.8, maxZ: z + 0.8 });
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

  const reactorCore = new THREE.MeshStandardMaterial({ color: 0x00e5ff, emissive: 0x00e5ff, emissiveIntensity: 1.2, roughness: 0.2 });
  const housing = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.3, 2.4, 32), steel);
  housing.position.set(REACTOR.x, 1.2, REACTOR.z);
  housing.castShadow = true;
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.6, 24), reactorCore);
  core.position.set(REACTOR.x, 1.3, REACTOR.z);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.08, 12, 48), reactorCore);
  ring.rotation.x = Math.PI / 2;
  ring.position.set(REACTOR.x, 2.45, REACTOR.z);
  const reactorLight = new THREE.PointLight(0x00e5ff, 4, 9);
  reactorLight.position.set(REACTOR.x, 2.2, REACTOR.z);
  scene.add(housing, core, ring, reactorLight);
  obstacles.push({ minX: REACTOR.x - 1.3, maxX: REACTOR.x + 1.3, minZ: REACTOR.z - 1.3, maxZ: REACTOR.z + 1.3 });

  // Smoke puffs rise from the reactor while it is shut down.
  const smokeMaterial = new THREE.MeshBasicMaterial({ color: 0x9a9a9a, transparent: true, opacity: 0.35, depthWrite: false });
  const smoke = new THREE.Group();
  for (let index = 0; index < 5; index += 1) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), smokeMaterial);
    puff.position.set(REACTOR.x + (index % 2 - 0.5) * 0.6, 3, REACTOR.z);
    smoke.add(puff);
  }
  smoke.visible = false;
  scene.add(smoke);
  let reactorIsDown = false;
  let venting = false;

  const robots = ROBOT_STARTS.map((start, index) => {
    const robot = buildRobot(THREE, scene, { name: start.name, cx: start.x, cz: start.z }, ROBOT_ACCENTS[index % ROBOT_ACCENTS.length]);
    robot.group.position.set(start.x, 0, start.z);
    return robot;
  });

  buildSign(THREE, scene, "REACTOR", { x: REACTOR.x, y: 3.6, z: REACTOR.z }, 2.2);
  buildSign(THREE, scene, "CHEMISTRY", { x: MIX_BENCH.x, y: 2.5, z: MIX_BENCH.z }, 2.6);
  buildSign(THREE, scene, "COMPUTER", { x: TERMINAL.x, y: 3.2, z: TERMINAL.z }, 2.2);

  // Security monitoring station: reinforced room with surveillance displays and robot guard
  const securityX = TERMINAL.x + 8;
  const securityZ = TERMINAL.z;
  const securityWallMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, metalness: 0.5, roughness: 0.4 });
  const securityScreenMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x001a33, 
    emissive: 0x00ff66, 
    emissiveIntensity: 0.8,
    roughness: 0.2 
  });
  
  // Security room walls
  const securityWallBack = new THREE.Mesh(new THREE.BoxGeometry(6, 3.5, 0.3), securityWallMaterial);
  securityWallBack.position.set(securityX, 1.75, securityZ - 3.2);
  scene.add(securityWallBack);
  obstacles.push({ minX: securityX - 3, maxX: securityX + 3, minZ: securityZ - 3.4, maxZ: securityZ - 3 });
  
  const securityWallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.5, 5), securityWallMaterial);
  securityWallLeft.position.set(securityX - 3.15, 1.75, securityZ - 1);
  scene.add(securityWallLeft);
  obstacles.push({ minX: securityX - 3.3, maxX: securityX - 3, minZ: securityZ - 3.5, maxZ: securityZ + 1.5 });
  
  // Security monitors (3 screens)
  for (let i = 0; i < 3; i++) {
    const screenX = securityX - 2.2 + i * 1.8;
    const screen = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 0.2), securityScreenMaterial);
    screen.position.set(screenX, 2.4, securityZ - 3);
    screen.castShadow = true;
    scene.add(screen);
    
    // Monitor bezel
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, 0.3), securityWallMaterial);
    bezel.position.set(screenX, 2.4, securityZ - 2.95);
    scene.add(bezel);
  }
  
  // Security door frame with reinforced glass
  const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.4, 2), securityScreenMaterial);
  doorGlass.position.set(securityX + 2.8, 1.2, securityZ - 1);
  scene.add(doorGlass);
  
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3, 2.3), securityWallMaterial);
  doorFrame.position.set(securityX + 3, 1.5, securityZ - 1);
  scene.add(doorFrame);
  obstacles.push({ minX: securityX + 2.8, maxX: securityX + 3.2, minZ: securityZ - 2.3, maxZ: securityZ + 0.3 });
  
  // Warning light on security room
  const warningLight = new THREE.PointLight(0xff3b2f, 2, 8);
  warningLight.position.set(securityX - 2.8, 3.3, securityZ);
  scene.add(warningLight);
  
  buildSign(THREE, scene, "SECURITY", { x: securityX - 1, y: 3.4, z: securityZ - 3.4 }, 1.8);

  return {
    robots,
    seats,
    obstacles,
    glassPanes,
    bottles,
    carryables: [...laptops, ...bottles],
    beakerTop: new THREE.Vector3(MIX_BENCH.x, 1.95, MIX_BENCH.z),
    setLiquid(hex) {
      beakerLiquid.color.setHex(hex);
    },
    update(elapsed) {
      reactorCore.emissiveIntensity = 1.2 + Math.sin(elapsed * 4) * 0.4;
      reactorLight.intensity = 4 + Math.sin(elapsed * 4) * 1.2;
      for (const led of leds) {
        const on = Math.sin(elapsed * 3 + led.phase) > -0.3;
        led.material.color.copy(on ? led.color : dimLed);
      }
      // Animate security monitors with pulsing effect
      warningLight.intensity = 1.5 + Math.sin(elapsed * 3) * 0.8;
      if (smoke.visible) {
        smoke.children.forEach((puff, index) => {
          const rise = (elapsed * 0.6 + index * 0.2) % 1.5;
          puff.position.y = 2.9 + rise;
          puff.scale.setScalar(1 + rise * 0.8);
        });
      }
    },
    setReactorDown(down) {
      const color = down ? 0xff3b2f : 0x00e5ff;
      reactorCore.color.setHex(color);
      reactorCore.emissive.setHex(color);
      reactorLight.color.setHex(color);
      reactorIsDown = down;
      smoke.visible = reactorIsDown || venting;
    },
    setVenting(on) {
      venting = on;
      smoke.visible = reactorIsDown || venting;
    },
  };
}

function buildGenerator(THREE, scene, { x, z }) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 2.6, 1.4),
    new THREE.MeshStandardMaterial({ color: 0x1d2a1f, roughness: 0.5, metalness: 0.2 })
  );
  body.position.y = 1.3;
  body.castShadow = true;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 1.1), new THREE.MeshBasicMaterial({ color: 0x7dffb2 }));
  glass.position.set(-0.72, 1.7, 0);
  const light = new THREE.PointLight(0x7dffb2, 2.5, 6);
  light.position.set(-1.2, 2.2, 0);
  group.add(body, glass, light);
  scene.add(group);
  buildSign(THREE, scene, "GENERATOR", { x, y: 3.3, z }, 2.2);
  return { x, z, charge: 0, obstacle: { minX: x - 0.8, maxX: x + 0.8, minZ: z - 0.8, maxZ: z + 0.8 } };
}

// The fuel room: generators along the back wall and the robot forge computer beside them.
function buildFuelRoom(THREE, scene) {
  const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1640, roughness: 0.9 });
  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x9fd8ff,
    transparent: true,
    opacity: 0.25,
    roughness: 0.1,
  });
  const addPanel = (material, w, h, d, x, y, z) => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    panel.position.set(x, y, z);
    panel.receiveShadow = true;
    scene.add(panel);
  };
  // Glass wall between the lab and fuel room, with a doorway at the middle.
  addPanel(glassMaterial, FUEL_ROOM_DOOR_FROM - LAB_WALL_X, 7, 0.3, (LAB_WALL_X + FUEL_ROOM_DOOR_FROM) / 2, 3.5, ROOM);
  addPanel(glassMaterial, ROOM - FUEL_ROOM_DOOR_TO, 7, 0.3, (ROOM + FUEL_ROOM_DOOR_TO) / 2, 3.5, ROOM);
  addPanel(wallMaterial, 1, 8, FUEL_ROOM_MAX_Z - ROOM, LAB_WALL_X, 4, (ROOM + FUEL_ROOM_MAX_Z) / 2);
  addPanel(wallMaterial, 1, 8, FUEL_ROOM_MAX_Z - ROOM, ROOM, 4, (ROOM + FUEL_ROOM_MAX_Z) / 2);
  addPanel(wallMaterial, ROOM - LAB_WALL_X, 8, 1, (ROOM + LAB_WALL_X) / 2, 4, FUEL_ROOM_MAX_Z);

  const light = new THREE.PointLight(0x7dffb2, 3, 16);
  light.position.set(18, 5, 38);
  scene.add(light);
  buildSign(THREE, scene, "FUEL ROOM", { x: 18, y: 6.2, z: ROOM + 0.2 }, 2.6);

  const generators = GENERATORS.map((spot) => buildGenerator(THREE, scene, spot));
  const forge = buildTerminal(THREE, scene, FORGE);
  buildSign(THREE, scene, "ROBOT FORGE", { x: FORGE.x, y: 3.2, z: FORGE.z }, 2.4);
  return {
    generators,
    forgeObstacle: { minX: FORGE.x - 1.2, maxX: FORGE.x + 1.2, minZ: FORGE.z - 1.2, maxZ: FORGE.z + 1.2 },
    update(dt) {
      for (const generator of generators) {
        generator.charge = Math.min(GENERATOR_MAX_CHARGE, generator.charge + dt / GENERATOR_CHARGE_SECONDS);
      }
    },
    forge,
  };
}


// The lab computer: a game list plus a browser that only opens pages stored in the app, because the app works offline.
const OFFLINE_PAGES = {
  home: {
    title: "Lab Home",
    body: [
      "Welcome to the offline lab browser.",
      "Pavin Arcade runs without internet, so these pages are stored on this computer.",
      "Type a page name in the address bar, or search for any word.",
    ],
    links: ["games", "chemistry", "robots", "crew", "shop", "ship", "controls", "about", "factory"],
  },
  about: {
    title: "About Pavin Arcade",
    body: [
      "Pavin Arcade is an offline 3D arcade. No accounts, no downloads, no waiting.",
      "Every game and page runs inside the app, so nothing needs a connection.",
    ],
    links: ["home"],
  },
  controls: {
    title: "Controls",
    body: [
      "WASD move · arrow keys turn · drag the mouse to look.",
      "E talks, uses a machine, or interacts. Q empties the beaker.",
      "Esc closes the lab computer. Number keys launch games from the computer.",
    ],
    links: ["home"],
  },
  ship: {
    title: "Main Ship",
    body: [
      "The main ship has a helm for manual flight and a seat for the robot pilot.",
      "Crew walk the deck between the helm and the door, and talk to each other as they go.",
    ],
    links: ["home"],
  },
  chemistry: {
    title: "Chemistry Notes",
    body: REACTIONS.map((reaction) => `${reaction.title}: ${reaction.text}`),
    links: ["home"],
  },
  robots: {
    title: "Robot Notes",
    body: [
      "Robots walk the lab on their own and visit the arcade cabinets to play.",
      "Each robot picks a cabinet, plays for a while, then wanders off to the next one.",
      "Press E or click a robot to hear what it has to say.",
    ],
    links: ["home"],
  },
  factory: {
    title: "Arcade Factory",
    body: ["Robots will build new cabinets here. The factory is still being designed."],
    links: ["home"],
  },
};

// A tiny teaching language for the lab computer. It only understands the commands below, so typed code cannot run anything else.
const CODE_HELP = "Commands: print <text> · set NAME = <number> · add NAME <number> · show NAME";
const CODE_SAMPLE = "# Try it: press Run\nset score = 0\nadd score 5\nadd score 10\nshow score\nprint Hello from the lab computer";

export function runLabCode(source) {
  const out = [];
  const vars = {};
  source.split("\n").forEach((raw, index) => {
    const line = raw.trim();
    if (!line || line.startsWith("#")) return;
    const [cmd, ...rest] = line.split(/\s+/);
    const args = rest.join(" ");
    const numberOf = (text) => (/^-?\d+(\.\d+)?$/.test(text) ? Number(text) : null);
    if (cmd === "print") {
      out.push(args);
    } else if (cmd === "set") {
      const match = args.match(/^([a-zA-Z_]\w*)\s*=\s*(-?\d+(\.\d+)?)$/);
      if (match) vars[match[1]] = Number(match[2]);
      else out.push(`Line ${index + 1}: use set NAME = <number>`);
    } else if (cmd === "add") {
      const [name, amount] = rest;
      if (!(name in vars) || numberOf(amount) === null) out.push(`Line ${index + 1}: use add NAME <number> for a set variable`);
      else vars[name] += numberOf(amount);
    } else if (cmd === "show") {
      const name = rest[0];
      out.push(name in vars ? `${name} = ${vars[name]}` : `Line ${index + 1}: ${name} is not set`);
    } else {
      out.push(`Line ${index + 1}: unknown command "${cmd}"`);
    }
  });
  return out;
}

function buildComputerPanel(games, launch) {
  const root = document.createElement("div");
  root.style.cssText =
    "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(720px,92vw);max-height:80vh;overflow:auto;" +
    "background:rgba(4,10,22,0.96);border:1px solid #00e5ff;border-radius:10px;padding:16px;color:#cfe9ff;" +
    "font:15px system-ui,sans-serif;display:none;z-index:50;box-shadow:0 0 40px rgba(0,229,255,0.25)";
  const heading = document.createElement("div");
  heading.textContent = "Lab Computer";
  heading.style.cssText = "font-weight:700;font-size:18px;color:#7dffb2;margin-bottom:10px";
  const tabBar = document.createElement("div");
  tabBar.style.cssText = "display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap";
  const content = document.createElement("div");
  root.append(heading, tabBar, content);
  document.body.appendChild(root);

  const button = (label, onClick) => {
    const element = document.createElement("button");
    element.textContent = label;
    element.style.cssText =
      "background:#13203f;color:#cfe9ff;border:1px solid #2d4a7a;border-radius:6px;padding:6px 12px;cursor:pointer;font:inherit";
    element.onclick = onClick;
    return element;
  };

  let tab = "arcade";
  // Each browser tab keeps its own back and forward history of addresses.
  const browserTabs = [{ history: ["home"], index: 0 }];
  let activeTab = 0;
  const pageFor = (key) => {
    if (key === "games") {
      return { title: "Game Catalog", body: games.map((game) => `${game.title} · ${game.category}`), links: ["home"] };
    }
    if (key === "shop") {
      const wallet = loadWallet();
      return {
        title: "Shop Prices",
        body: SHOP_ITEMS.map((item) => `${item.name} · ${item.price} ${currencyLabel(wallet, item.currency)} · ${item.note}`),
        links: ["home"],
      };
    }
    if (key === "crew") {
      return {
        title: "Crew Roster",
        body: ROBOT_STARTS.map((robot) => `${robot.name} · works the lab and arcade cabinets`),
        links: ["home"],
      };
    }
    return OFFLINE_PAGES[key] ?? null;
  };
  const searchPage = (query) => {
    const needle = query.toLowerCase();
    const keys = [...Object.keys(OFFLINE_PAGES), "games", "shop", "crew"];
    const matches = keys.filter((key) => {
      const entry = pageFor(key);
      return entry.title.toLowerCase().includes(needle) || entry.body.some((line) => line.toLowerCase().includes(needle));
    });
    return {
      title: `Search: ${query}`,
      body: matches.length ? [`${matches.length} page(s) found.`] : ["No pages match that search."],
      links: matches,
    };
  };
  const pageForAddress = (address) => {
    if (address.startsWith("search:")) return searchPage(address.slice("search:".length));
    return pageFor(address) ?? { title: "Page not found", body: [`No page called "${address}".`], links: ["home"] };
  };
  const resolveAddress = (text) => {
    const key = text.trim().toLowerCase().replace(/^pavin:\/\//, "").replace(/\/+$/, "");
    if (key === "") return "home";
    if (pageFor(key)) return key;
    return `search:${text.trim()}`;
  };
  const currentAddress = () => {
    const tab = browserTabs[activeTab];
    return tab.history[tab.index];
  };
  const navigate = (address) => {
    const tab = browserTabs[activeTab];
    tab.history = [...tab.history.slice(0, tab.index + 1), address];
    tab.index = tab.history.length - 1;
  };
  let codeText = CODE_SAMPLE;
  let codeOutput = "";
  const renderCode = () => {
    const help = document.createElement("p");
    help.textContent = CODE_HELP;
    const editor = document.createElement("textarea");
    editor.value = codeText;
    editor.spellcheck = false;
    editor.rows = 10;
    editor.style.cssText =
      "width:100%;box-sizing:border-box;background:#06101f;color:#9dffc4;border:1px solid #2d4a7a;border-radius:6px;padding:8px;font:14px ui-monospace,Consolas,monospace";
    editor.oninput = () => {
      codeText = editor.value;
    };
    const output = document.createElement("pre");
    output.textContent = codeOutput;
    output.style.cssText = "background:#06101f;border-radius:6px;padding:8px;min-height:60px;white-space:pre-wrap;margin-top:8px";
    const run = button("Run", () => {
      codeOutput = runLabCode(codeText).join("\n");
      output.textContent = codeOutput;
    });
    content.append(help, editor, run, output);
  };
  const renderArcade = () => {
    const note = document.createElement("p");
    note.textContent = "Pick a game to launch. You can also press its number key.";
    content.append(note);
    games.forEach((game, index) => {
      content.append(button(`${index + 1}. ${game.title}`, () => launch(game)));
    });
  };
  const renderBrowser = () => {
    const tab = browserTabs[activeTab];
    const address = currentAddress();
    const current = pageForAddress(address);

    const tabStrip = document.createElement("div");
    tabStrip.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px";
    browserTabs.forEach((entry, index) => {
      const label = pageForAddress(entry.history[entry.index]).title;
      tabStrip.append(
        button(index === activeTab ? `[${label}]` : label, () => {
          activeTab = index;
          render();
        })
      );
    });
    tabStrip.append(
      button("+ New tab", () => {
        browserTabs.push({ history: ["home"], index: 0 });
        activeTab = browserTabs.length - 1;
        render();
      })
    );
    if (browserTabs.length > 1) {
      tabStrip.append(
        button("Close tab", () => {
          browserTabs.splice(activeTab, 1);
          activeTab = Math.min(activeTab, browserTabs.length - 1);
          render();
        })
      );
    }

    const nav = document.createElement("div");
    nav.style.cssText = "display:flex;gap:6px;align-items:center;margin-bottom:10px";
    const back = button("◀", () => {
      if (tab.index > 0) {
        tab.index -= 1;
        render();
      }
    });
    const forward = button("▶", () => {
      if (tab.index < tab.history.length - 1) {
        tab.index += 1;
        render();
      }
    });
    back.disabled = tab.index === 0;
    forward.disabled = tab.index >= tab.history.length - 1;
    const input = document.createElement("input");
    input.type = "text";
    input.spellcheck = false;
    input.value = address.startsWith("search:") ? address.slice("search:".length) : `pavin://${address}`;
    input.style.cssText =
      "flex:1;min-width:0;background:#0b1630;color:#7fc4ff;border:1px solid #2d4a7a;border-radius:6px;padding:6px 10px;font:inherit";
    const go = () => {
      navigate(resolveAddress(input.value));
      render();
      content.querySelector("input")?.focus();
    };
    input.onkeydown = (event) => {
      if (event.key === "Enter") go();
    };
    nav.append(
      back,
      forward,
      button("Home", () => {
        navigate("home");
        render();
      }),
      input,
      button("Go", go)
    );

    const title = document.createElement("h3");
    title.textContent = current.title;
    title.style.cssText = "margin:4px 0 8px";
    content.append(tabStrip, nav, title);
    for (const line of current.body) {
      const paragraph = document.createElement("p");
      paragraph.textContent = line;
      content.append(paragraph);
    }
    const links = document.createElement("div");
    links.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:10px";
    for (const target of current.links) {
      links.append(
        button(pageForAddress(target).title, () => {
          navigate(target);
          render();
        })
      );
    }
    content.append(links);
  };
  let shopNote = null;
  const renderShop = () => {
    const wallet = loadWallet();
    const balance = document.createElement("p");
    balance.textContent = wallet.forged
      ? `Balance: ${wallet.coins} coins · ${wallet.forged.units} ${wallet.forged.name}`
      : `Balance: ${wallet.coins} coins`;
    balance.style.cssText = "font-weight:700;color:#ffd166";
    const message = document.createElement("p");
    message.style.cssText = "min-height:1.4em;color:#7dffb2";
    if (shopNote) {
      message.textContent = shopNote.message;
      message.style.color = shopNote.ok ? "#7dffb2" : "#ff7a8a";
      shopNote = null;
    }
    content.append(balance, message);
    for (const item of SHOP_ITEMS) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;gap:12px;margin-bottom:8px";
      const label = document.createElement("span");
      label.textContent = `${item.name} · ${item.price} ${currencyLabel(wallet, item.currency)} · ${item.note}`;
      label.style.cssText = "flex:1";
      const owned = wallet.owned.includes(item.id);
      const buy = button(owned ? "Owned" : "Buy", () => {
        shopNote = buyItem(wallet, item.id, globalThis.localStorage);
        render();
      });
      buy.disabled = owned;
      row.append(label, buy);
      content.append(row);
    }
  };
  const render = () => {
    content.replaceChildren();
    tabBar.replaceChildren(
      button(tab === "arcade" ? "[Arcade]" : "Arcade", () => {
        tab = "arcade";
        render();
      }),
      button(tab === "browser" ? "[Browser]" : "Browser", () => {
        tab = "browser";
        render();
      }),
      button(tab === "code" ? "[Code]" : "Code", () => {
        tab = "code";
        render();
      }),
      button(tab === "shop" ? "[Shop]" : "Shop", () => {
        tab = "shop";
        render();
      }),
      button("Close", () => close())
    );
    if (tab === "arcade") renderArcade();
    else if (tab === "code") renderCode();
    else if (tab === "shop") renderShop();
    else renderBrowser();
  };
  const open = () => {
    root.style.display = "block";
    render();
  };
  const close = () => {
    root.style.display = "none";
  };
  return {
    open,
    close,
    isOpen: () => root.style.display === "block",
    // Typing in the code editor must not close the panel or launch games from digit keys.
    isTyping: () => ["TEXTAREA", "INPUT"].includes(document.activeElement?.tagName),
    remove: () => root.remove(),
  };
}

// The robot forge panel: spend carried fuel to forge a currency once, then convert more fuel into its units.
function buildForgePanel({ getFuel, onForge, onConvert }) {
  const root = document.createElement("div");
  root.style.cssText =
    "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,92vw);" +
    "background:rgba(4,10,22,0.96);border:1px solid #7dffb2;border-radius:10px;padding:16px;color:#cfe9ff;" +
    "font:15px system-ui,sans-serif;display:none;z-index:50;box-shadow:0 0 40px rgba(125,255,178,0.25)";
  document.body.appendChild(root);

  const button = (label, onClick) => {
    const element = document.createElement("button");
    element.textContent = label;
    element.style.cssText =
      "background:#13203f;color:#cfe9ff;border:1px solid #2d4a7a;border-radius:6px;padding:6px 12px;cursor:pointer;font:inherit;margin-right:8px";
    element.onclick = onClick;
    return element;
  };
  const line = (text) => {
    const element = document.createElement("p");
    element.textContent = text;
    element.style.cssText = "margin:8px 0";
    return element;
  };

  let feedback = null;
  const render = (wallet) => {
    root.replaceChildren();
    const heading = line("Robot Forge");
    heading.style.cssText = "font-weight:700;font-size:18px;color:#7dffb2;margin:0 0 10px";
    root.append(heading, line(`Carried fuel: ${getFuel()}`));
    if (wallet.forged) {
      root.append(
        line(`${wallet.forged.name}: ${wallet.forged.units} units. Each fuel converts into ${FORGE_UNITS_PER_FUEL} units.`),
        button("Convert 1 fuel", () => {
          feedback = onConvert();
          render(wallet);
        })
      );
    } else {
      const input = document.createElement("input");
      input.value = "Robo Credits";
      input.maxLength = 20;
      input.style.cssText = "background:#0b1428;color:#cfe9ff;border:1px solid #2d4a7a;border-radius:6px;padding:6px;font:inherit;margin:4px 0 8px;width:100%;box-sizing:border-box";
      root.append(line("The robots can forge a new currency for fuel. Name it:"), input, button("Forge", () => {
        feedback = onForge(input.value);
        render(loadWallet());
      }));
    }
    if (feedback) {
      const note = line(feedback.message);
      note.style.color = feedback.ok ? "#7dffb2" : "#ff7a8a";
      root.append(note);
    }
    root.append(button("Close", () => close()));
  };
  const open = () => {
    feedback = null;
    root.style.display = "block";
    render(loadWallet());
  };
  const close = () => {
    root.style.display = "none";
  };
  return {
    open,
    close,
    isOpen: () => root.style.display === "block",
    isTyping: () => ["TEXTAREA", "INPUT"].includes(document.activeElement?.tagName),
    remove: () => root.remove(),
  };
}

export function lobbyDefinition(games, onPlay) {
  return {
    title: "Arcade Room",
    create(kit) {
      const { THREE, scene, camera, renderer, keys, hud, addGround } = kit;
      addGround(ROOM * 4, 0x0f1a3a);
      
      // Enhanced arcade lighting - brighter and more inviting
      scene.background = new THREE.Color(0x1a1a2e);
      scene.fog = new THREE.Fog(0x1a1a2e, 50, 150);
      
      // Add arcade lights for better visibility and atmosphere
      const ambientLight = new THREE.AmbientLight(0x6688ff, 1.2);
      scene.add(ambientLight);
      
      const arcadeLight1 = new THREE.PointLight(0x00ff88, 60, 100);
      arcadeLight1.position.set(-40, 20, -20);
      scene.add(arcadeLight1);
      
      const arcadeLight2 = new THREE.PointLight(0xff00ff, 50, 100);
      arcadeLight2.position.set(40, 20, -20);
      scene.add(arcadeLight2);
      
      const topLight = new THREE.DirectionalLight(0xffffff, 1.5);
      topLight.position.set(0, 50, 0);
      scene.add(topLight);

      const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1640, roughness: 0.9 });
      const addWall = (w, h, d, x, y, z) => {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMaterial);
        wall.position.set(x, y, z);
        wall.receiveShadow = true;
        scene.add(wall);
      };
      addWall(ROOM * 2, 8, 1, 0, 4, -ROOM);
      // The south wall stops at the fuel room, so the glass wall there can have a doorway.
      addWall(ROOM + LAB_WALL_X, 8, 1, (-ROOM + LAB_WALL_X) / 2, 4, ROOM);
      addWall(1, 8, ROOM * 2, -ROOM, 4, 0);
      addWall(1, 8, ROOM * 2, ROOM, 4, 0);

      const backZ = -ROOM + 3;
      const cabinetMaterial = new THREE.MeshStandardMaterial({ color: 0x1a2540, roughness: 0.5, metalness: 0.3 }); // Brighter cabinet body
      // Extra machines are placeholders with no game attached yet.
      const slots = [...games, ...Array.from({ length: EXTRA_CABINETS }, () => null)];
      const cabinets = slots.map((game, index) => {
        const spacing = Math.min(9, CABINET_ROW_WIDTH / (slots.length - 1));
        const x = (index - (slots.length - 1) / 2) * spacing;
        const group = new THREE.Group();
        group.position.set(x, 0, backZ);
        const body = new THREE.Mesh(new THREE.BoxGeometry(3, 4.2, 2), cabinetMaterial);
        body.position.y = 2.1;
        body.castShadow = true;
        const label = game ?? { title: "Coming Soon", category: "Arcade" };
        const accentHex = game ? 0x3fa9ff : 0x5a6280;
        const accent = new THREE.MeshBasicMaterial({ color: accentHex });
        const trim = new THREE.MeshStandardMaterial({ color: 0x0c0e16, roughness: 0.4, metalness: 0.5 });
        const texture = screenTexture(THREE, label.title, label.category, game ? "PRESS E TO PLAY" : "NEW GAMES SOON");
        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(2.4, 1.6),
          new THREE.MeshStandardMaterial({ map: texture, emissiveMap: texture, emissive: 0xffffff, emissiveIntensity: 1.3 }) // Increased brightness
        );
        screen.position.set(0, 2.8, 1.01);
        const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 0.05), trim);
        bezel.position.set(0, 2.8, 0.98);
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.2, 2.1), trim);
        plinth.position.y = 0.1;
        const marquee = new THREE.Mesh(new THREE.BoxGeometry(3, 0.6, 2.05), accent);
        marquee.position.y = 4.5;
        const panel = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 0.6), trim);
        panel.position.set(0, 1.25, 0.75);
        panel.rotation.x = -0.25;
        const joystickShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.35, 8), trim);
        joystickShaft.position.set(-0.6, 1.42, 0.7);
        const joystickBall = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), accent);
        joystickBall.position.set(-0.6, 1.62, 0.7);
        const parts = [plinth, marquee, bezel, panel, joystickShaft, joystickBall];
        for (const [x, color] of [[-1.5, accentHex], [1.5, accentHex]]) {
          const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 4.0, 0.06), new THREE.MeshBasicMaterial({ color }));
          strip.position.set(x, 2.2, 1.02);
          parts.push(strip);
        }
        [0x7dffb2, 0xffd166, 0xff5c7a].forEach((color, buttonIndex) => {
          const button = new THREE.Mesh(
            new THREE.CylinderGeometry(0.08, 0.08, 0.06, 12),
            new THREE.MeshBasicMaterial({ color })
          );
          button.position.set(0.1 + buttonIndex * 0.3, 1.32, 0.75);
          parts.push(button);
        });
        const glow = new THREE.PointLight(0x6aa8ff, 4, 8);
        glow.position.set(0, 3, 2.5);
        group.add(body, screen, glow, ...parts);
        scene.add(group);
        return { game, x, z: backZ, body, screen };
      });

      const arms = buildFirstPersonArms(THREE, scene);
      const terminal = buildTerminal(THREE, scene, TERMINAL);
      const computer = buildComputerPanel(games, launch);
      const chat = createChatFeed();

      // The airlock on the left wall connects the lab to the space station. Walking through it docks you there.
      const airlockGame = stationDefinition(
        () => onPlay(lobbyDefinition(games, onPlay)),
        onPlay,
        { skipCutscene: true }
      );
      const airlockX = -ROOM + 1.5;
      const airlockFrame = new THREE.MeshStandardMaterial({ color: 0x3b4658, metalness: 0.5, roughness: 0.5 });
      const airlockTrim = new THREE.MeshStandardMaterial({ color: 0x00c8e0, emissive: 0x00c8e0, emissiveIntensity: 1.2 });
      const fluidPipeMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x1a7a9a, 
        emissive: 0x00e5ff, 
        emissiveIntensity: 0.6,
        metalness: 0.4, 
        roughness: 0.3 
      });
      const tunnelGlow = new THREE.MeshStandardMaterial({ 
        color: 0x0099cc, 
        emissive: 0x00ddff, 
        emissiveIntensity: 0.9,
        metalness: 0.6, 
        roughness: 0.2 
      });
      
      const airlock = new THREE.Group();
      
      // Main fluid tunnel structure: large horizontal tube connecting the spaces
      const tunnelRadius = 1.1;
      const tunnelLength = 3;
      const tunnelGeometry = new THREE.CylinderGeometry(tunnelRadius, tunnelRadius, tunnelLength, 16, 1, false);
      tunnelGeometry.rotateZ(Math.PI / 2);
      const tunnel = new THREE.Mesh(tunnelGeometry, fluidPipeMaterial);
      tunnel.position.set(airlockX - tunnelLength / 2 - 1, 1.8, 0);
      airlock.add(tunnel);
      
      // Entrance frame with posts and reinforcement
      for (const z of [-1.8, 1.8]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4.2, 0.5), airlockFrame);
        post.position.set(airlockX, 2.1, z);
        airlock.add(post);
        
        // Structural reinforcement rings around the tunnel
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(tunnelRadius + 0.3, 0.2, 8, 16),
          airlockFrame
        );
        ring.rotation.z = Math.PI / 2;
        ring.position.set(airlockX - 1.2, 1.8, z);
        airlock.add(ring);
      }
      
      // Top reinforcement beam
      const header = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 3.6), airlockTrim);
      header.position.set(airlockX - 1.2, 4.3, 0);
      airlock.add(header);
      
      // Fluid flow visualization: glowing interior
      const fluidInterior = new THREE.Mesh(
        new THREE.CylinderGeometry(tunnelRadius * 0.85, tunnelRadius * 0.85, tunnelLength * 0.9, 16, 1, true),
        tunnelGlow
      );
      fluidInterior.rotation.z = Math.PI / 2;
      fluidInterior.position.set(airlockX - tunnelLength / 2 - 1, 1.8, 0);
      airlock.add(fluidInterior);
      
      // Control panels on either side
      const panelMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, emissive: 0x002244, roughness: 0.8 });
      const panelScreenMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x003366, 
        emissive: 0x0099ff, 
        emissiveIntensity: 0.7,
        roughness: 0.3 
      });
      for (const sx of [-1, 1]) {
        const panelBase = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 0.3), panelMaterial);
        panelBase.position.set(airlockX + sx * 0.8, 1.8, 0);
        airlock.add(panelBase);
        
        const screen = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 0.1), panelScreenMaterial);
        screen.position.set(airlockX + sx * 0.8, 1.8, sx * 0.2);
        airlock.add(screen);
      }
      
      // Atmospheric lights
      const airlockLight = new THREE.PointLight(0x00e5ff, 4, 12);
      airlockLight.position.set(airlockX - 2, 2.5, 0);
      airlock.add(airlockLight);
      
      const airlockLight2 = new THREE.PointLight(0x0099ff, 3, 10);
      airlockLight2.position.set(airlockX + 0.5, 1.5, 0);
      airlock.add(airlockLight2);
      
      scene.add(airlock);

      const lab = buildLab(THREE, scene);
      const fuelRoom = buildFuelRoom(THREE, scene);
      // Everything the player cannot walk through: lab furniture, arcade cabinets, and the lab computer.
      const solids = [
        ...lab.obstacles,
        ...cabinets.map((cabinet) => ({ minX: cabinet.x - 1.5, maxX: cabinet.x + 1.5, minZ: backZ - 1, maxZ: backZ + 1 })),
        { minX: TERMINAL.x - 1.2, maxX: TERMINAL.x + 1.2, minZ: TERMINAL.z - 1.2, maxZ: TERMINAL.z + 1.2 },
      ];
      const playerSolids = [
        ...solids,
        ...fuelRoom.generators.map((generator) => generator.obstacle),
        fuelRoom.forgeObstacle,
      ];

      const navGrid = buildNavGrid(ROOM, solids, 0.3);
      // Robots have a wide hover base, so the player keeps a bigger gap than the furniture check uses.
      const ROBOT_BODY_RADIUS = 0.7;
      const robotBlocks = (x, z) =>
        lab.robots.some((robot) => distanceTo(robot.group.position, x, z) < ROBOT_BODY_RADIUS + PLAYER_RADIUS);
      // Fuel targets stand just in front of each generator and the reactor, so robots carry fuel from charge to core.
      const fuelTargets = [
        ...fuelRoom.generators.map((generator) => ({
          kind: "generator",
          x: generator.x,
          z: generator.z - 1.4,
          angle: 0,
          busy: [2, 3],
          generator,
        })),
        { kind: "reactor", x: REACTOR.x, z: REACTOR.z - 2.2, angle: 0, busy: [3, 4] },
      ];
      const robotTargets = [
        ...lab.seats,
        ...cabinets.map((cabinet) => ({ kind: "cabinet", x: cabinet.x, z: backZ + 2.2, angle: Math.PI })),
        ...fuelTargets,
      ];
      const robotAI = createRobotAI(lab.robots, robotTargets, navGrid, {
        canUse: (target) => {
          if (target.kind === "generator") return target.generator.charge >= 1;
          if (target.kind === "reactor") return reactorFuel < REACTOR_MAX_FUEL;
          return true;
        },
        takeFuel: (target) => {
          if (target.generator.charge < 1) return false;
          target.generator.charge -= 1;
          return true;
        },
        pourFuel: () => {
          if (reactorFuel >= REACTOR_MAX_FUEL) return false;
          reactorFuel += 1;
          notify(`A robot carried fuel into the reactor. Fuel ${reactorFuel}/${REACTOR_MAX_FUEL}.`, 4);
          return true;
        },
      });

      // Chemistry: the beaker holds up to BEAKER_MAX chemical ids. Mixing shows the reaction for the current contents.
      const beakerContents = [];
      const labEffects = createLabEffects(THREE, scene);
      const debris = createDebris(THREE, scene);
      // Lights dim toward black when the reactor is down. Each light's base intensity is captured once.
      const litBase = [];
      scene.traverse((object) => {
        if (object.isLight) litBase.push({ light: object, base: object.intensity });
      });
      let blackout = 0;
      // Fear builds over time and during outages, and is saved so it carries across sessions.
      let fear = loadFear();
      let fearSaveTimer = 0;
      const monster = createMonster(THREE, scene);
      const playStep = createStepSound();
      const panel = addElectricalPanel(THREE, scene, -29.6, 8, Math.PI / 2);
      const vents = addVentGrilles(THREE, scene, [
        [-12, 3.2, -29.6],
        [0, 3.2, -29.6],
        [12, 3.2, -29.6],
      ]);
      const crawler = createCrawler(THREE, scene, -20, -4, 3.2, -29.2);
      let glimpseTimer = 20;
      let restoreFlicker = 0;
      // Secret room: teleport pads in the lab lead to a hidden chamber past the east wall. A pad inside returns the player.
      const SECRET = { x: ROOM + 12, z: 0 };
      const secretGroup = new THREE.Group();
      const secretWallMaterial = new THREE.MeshStandardMaterial({ color: 0x2a1622, roughness: 0.8 });
      const addSecretWall = (w, h, d, x, y, z) => {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), secretWallMaterial);
        wall.position.set(x, y, z);
        secretGroup.add(wall);
      };
      addSecretWall(10, 4, 0.4, SECRET.x, 2, SECRET.z - 5);
      addSecretWall(10, 4, 0.4, SECRET.x, 2, SECRET.z + 5);
      addSecretWall(0.4, 4, 10, SECRET.x - 5, 2, SECRET.z);
      addSecretWall(0.4, 4, 10, SECRET.x + 5, 2, SECRET.z);
      addSecretWall(10, 4, 0.4, VAULT.x, 2, VAULT.z - 5);
      addSecretWall(10, 4, 0.4, VAULT.x, 2, VAULT.z + 5);
      addSecretWall(0.4, 4, 10, VAULT.x - 5, 2, VAULT.z);
      addSecretWall(0.4, 4, 10, VAULT.x + 5, 2, VAULT.z);
      const vaultLight = new THREE.PointLight(0x00e5ff, 2.5, 12);
      vaultLight.position.set(VAULT.x, 3, VAULT.z);
      secretGroup.add(vaultLight);
      const secretLight = new THREE.PointLight(0xff3050, 3, 12);
      secretLight.position.set(SECRET.x, 3, SECRET.z);
      secretGroup.add(secretLight);
      const padGeometry = new THREE.CircleGeometry(1, 24);
      const secretPads = [
        { x: -24, z: 22, to: { x: SECRET.x, z: SECRET.z - 2 } },
        { x: 24, z: -22, to: { x: SECRET.x, z: SECRET.z - 2 } },
        { x: -6, z: 25, to: { x: SECRET.x, z: SECRET.z - 2 } },
        { x: SECRET.x, z: SECRET.z + 3, to: { x: -20, z: 18 } },
        // Faint pad beside the reactor. Reaching the vault pays a one-time reward.
        { x: REACTOR.x - 5, z: REACTOR.z + 4, to: { x: VAULT.x, z: VAULT.z - 2 }, alpha: 0.12, vault: true },
        { x: VAULT.x, z: VAULT.z + 3, to: { x: REACTOR.x - 5, z: REACTOR.z + 6 } },
      ];
      for (const pad of secretPads) {
        const mesh = new THREE.Mesh(padGeometry, new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: pad.alpha ?? 0.55 }));
        mesh.rotation.x = -Math.PI / 2;
        mesh.position.set(pad.x, 0.05, pad.z);
        secretGroup.add(mesh);
      }
      scene.add(secretGroup);
      let secretCooldown = 0;

      // Old lab aesthetic: add vintage computers and glass test tubes with anomalous materials
      const addOldLab = () => {
        const computerMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.9, metalness: 0.2 });
        const screenMaterial = new THREE.MeshStandardMaterial({ color: 0x0a3030, emissive: 0x00aa66, emissiveIntensity: 0.4 });
        // Vintage computer stations in the secret room
        for (let i = 0; i < 3; i++) {
          const posX = SECRET.x - 4 + i * 2;
          const posZ = SECRET.z - 7;
          const monitor = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.1), screenMaterial);
          monitor.position.set(posX, 1.2, posZ);
          secretGroup.add(monitor);
          const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.15), computerMaterial);
          bezel.position.set(posX, 0.8, posZ);
          secretGroup.add(bezel);
        }
        // Glass test tubes with glowing anomalous materials
        const glassM = new THREE.MeshStandardMaterial({ color: 0x00ff88, transparent: true, opacity: 0.5, emissive: 0x00ff88, emissiveIntensity: 1.5, metalness: 0, roughness: 0.3 });
        for (let i = 0; i < 5; i++) {
          const tubeX = SECRET.x + 2 - i * 1;
          const tubeZ = SECRET.z + 4;
          const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.8, 8), glassM);
          tube.position.set(tubeX, 0.5, tubeZ);
          secretGroup.add(tube);
          const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.6, 8), new THREE.MeshStandardMaterial({ color: 0x00ff88, emissive: 0x00ff88, emissiveIntensity: 1 }));
          liquid.position.set(tubeX, 0.5, tubeZ);
          secretGroup.add(liquid);
        }
      };
      addOldLab();

      // Secret arcade: a broken robot in the hidden room hands out coins. Feeding it a coin powers the secret arcade cabinet,
      // which is plugged into a special machine that shows an Easter egg.
      const SECRET_ROBOT = { x: SECRET.x - 3.5, z: SECRET.z - 3.5 };
      const SECRET_ARCADE = { x: SECRET.x + 3.5, z: SECRET.z - 3.5 };
      const SECRET_SPECIAL = { x: SECRET.x + 3.5, z: SECRET.z + 3.5 };
      const EGG_KEY = "pavin-lab-eggs";
      const EASTER_EGGS = [
        "The arcade prints a ticket: PLAYER ONE. WELCOME BACK.",
        "A pixel robot waves from the screen and blinks twice.",
        "A high score table appears. The top name is SPARE.",
        "The special machine plays a tune from an old racing game.",
        "The lights flicker in a rainbow, then settle.",
      ];
      const rustMaterial = new THREE.MeshStandardMaterial({ color: 0x4a2a1a, roughness: 0.9, metalness: 0.3 });
      const brokenRobot = new THREE.Group();
      const robotBody = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.7), rustMaterial);
      robotBody.position.y = 0.55;
      robotBody.rotation.z = 0.25;
      const robotHead = new THREE.Mesh(new THREE.SphereGeometry(0.4, 14, 10), rustMaterial);
      robotHead.position.set(0.3, 1.45, 0);
      const robotVisor = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.05), new THREE.MeshBasicMaterial({ color: 0x331111 }));
      robotVisor.position.set(0.3, 1.45, 0.38);
      brokenRobot.add(robotBody, robotHead, robotVisor);
      brokenRobot.position.set(SECRET_ROBOT.x, 0, SECRET_ROBOT.z);
      secretGroup.add(brokenRobot);

      const makeCabinet = (x, z, screenColor) => {
        const cabinet = new THREE.Group();
        const shell = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.2, 1), new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.6 }));
        shell.position.y = 1.1;
        const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshBasicMaterial({ color: screenColor }));
        screen.position.set(0, 1.5, 0.51);
        cabinet.add(shell, screen);
        cabinet.position.set(x, 0, z);
        secretGroup.add(cabinet);
        return screen;
      };
      const arcadeScreen = makeCabinet(SECRET_ARCADE.x, SECRET_ARCADE.z, 0x050505);
      const specialScreen = makeCabinet(SECRET_SPECIAL.x, SECRET_SPECIAL.z, 0x0a1a2a);

      let secretCoinAt = -Infinity;
      let eggFlash = 0;
      const feedSecretRobot = () => {
        const wallet = loadWallet();
        if (wallet.coins > 0) {
          wallet.coins -= 1;
          saveWallet(wallet, globalThis.localStorage);
          const eggs = Number(globalThis.localStorage?.getItem(EGG_KEY)) || 0;
          globalThis.localStorage?.setItem(EGG_KEY, String(eggs + 1));
          arcadeScreen.material.color.set(0x00e5ff);
          eggFlash = 6;
          notify(`The robot feeds the coin into the secret arcade. The special machine lights up. ${EASTER_EGGS[eggs % EASTER_EGGS.length]}`, 8);
        } else if (clock - secretCoinAt > 45) {
          secretCoinAt = clock;
          earnCoins(wallet, 1, globalThis.localStorage);
          notify("The robot's speaker crackles and drops a coin in your hand. Give it back to feed the arcade.", 6);
        } else {
          notify("The robot is rebooting. Give it a moment.", 3);
        }
      };

      // Scares: the fear meter builds slowly. Once it passes a small threshold, the station flashes red, glitches, then returns to normal.
      const anomalyGroup = new THREE.Group();
      scene.add(anomalyGroup);
      // Gray concrete walls for the unfinished anomaly zone
      const anomalyMaterial = new THREE.MeshStandardMaterial({ color: 0x303030, roughness: 0.95, metalness: 0 });
      const addAnomalyWall = (w, h, d, x, y, z) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), anomalyMaterial);
        mesh.position.set(x, y, z);
        anomalyGroup.add(mesh);
        const obs = { minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 };
        solids.push(obs);
      };
      // Walls enclosing the anomaly zone
      addAnomalyWall(ROOM * 2, 7, 1, 0, 3.5, ANOMALY_MAX_Z);  // North wall
      addAnomalyWall(ROOM * 2, 7, 1, 0, 3.5, ANOMALY_MIN_Z);  // South wall (at LAB boundary)
      addAnomalyWall(1, 7, ANOMALY_MAX_Z - ANOMALY_MIN_Z, -ROOM, 3.5, (ANOMALY_MIN_Z + ANOMALY_MAX_Z) / 2);  // West wall
      addAnomalyWall(1, 7, ANOMALY_MAX_Z - ANOMALY_MIN_Z, ROOM, 3.5, (ANOMALY_MIN_Z + ANOMALY_MAX_Z) / 2);  // East wall
      // Dim lighting in the anomaly zone
      const anomalyLight = new THREE.PointLight(0x1a3a4a, 1, 30);
      anomalyLight.position.set(0, 4, (ANOMALY_MIN_Z + ANOMALY_MAX_Z) / 2);
      anomalyGroup.add(anomalyLight);
      
      // Crawlable vents in the anomaly zone
      const ventMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.8, metalness: 0.4 });
      const addCrawlVent = (x, z, length, horizontal) => {
        const vent = new THREE.Mesh(
          new THREE.BoxGeometry(horizontal ? length : 0.6, 0.6, horizontal ? 0.6 : length),
          ventMaterial
        );
        vent.position.set(x, 2.5, z);
        anomalyGroup.add(vent);
        return { x, z, length, horizontal, centerX: x, centerZ: z };
      };
      const crawlVents = [
        addCrawlVent(-25, 32, 8, true),   // West vent corridor
        addCrawlVent(25, 40, 8, true),    // East vent corridor
        addCrawlVent(-10, 48, 6, false),  // North vent
      ];

      // Create a chasing entity that hunts in the anomaly zone
      const createAnomalyHunter = () => {
        const hunterGroup = new THREE.Group();
        const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.8, metalness: 0.3 });
        const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0xff1a1a, emissive: 0xff1a1a, emissiveIntensity: 2 });
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.5, 0.8), bodyMaterial);
        hunterGroup.add(body);
        for (const sx of [-0.2, 0.2]) {
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), eyeMaterial);
          eye.position.set(sx, 0.3, 0.5);
          hunterGroup.add(eye);
        }
        anomalyGroup.add(hunterGroup);
        let hunterX = 0, hunterZ = 35, hunterVX = 0, hunterVZ = 0;
        hunterGroup.position.set(hunterX, 0.5, hunterZ);
        return {
          update(dt, pX, pZ) {
            const dx = pX - hunterX, dz = pZ - hunterZ;
            const dist = Math.hypot(dx, dz);
            if (dist > 0.1 && dist < 25) {
              hunterVX += (dx / dist) * 8 * dt;
              hunterVZ += (dz / dist) * 8 * dt;
            }
            const speedLimit = 6;
            const speed = Math.hypot(hunterVX, hunterVZ);
            if (speed > speedLimit) {
              hunterVX *= speedLimit / speed;
              hunterVZ *= speedLimit / speed;
            }
            hunterVX *= 0.85;  // Drag
            hunterVZ *= 0.85;
            hunterX += hunterVX * dt;
            hunterZ += hunterVZ * dt;
            // Keep in bounds
            hunterX = Math.max(-ROOM + 1, Math.min(ROOM - 1, hunterX));
            hunterZ = Math.max(ANOMALY_MIN_Z + 1, Math.min(ANOMALY_MAX_Z - 1, hunterZ));
            hunterGroup.position.set(hunterX, 0.5, hunterZ);
            // Face the player
            hunterGroup.lookAt(pX, 0.5, pZ);
            return { x: hunterX, z: hunterZ };
          },
          getPosition() { return { x: hunterX, z: hunterZ }; },
        };
      };
      const anomalyHunter = createAnomalyHunter();

      const scareTint = document.createElement("div");
      scareTint.style.cssText = "position:absolute;inset:0;pointer-events:none;opacity:0";
      renderer.domElement.parentElement?.append(scareTint);

      // Title card: Start reveals Play, and Play drops into the 3D lab.
      const titleCard = document.createElement("div");
      titleCard.style.cssText = "position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#000;color:#e8f4ff;font-family:system-ui,sans-serif;z-index:5";
      titleCard.innerHTML = `<h1 style="margin:0;font-size:48px;letter-spacing:6px">PAVIN LAB</h1><p style="margin:0;opacity:.7">The station is quiet. Keep it that way.</p><pre class="boot-log" style="margin:0;min-height:260px;width:min(560px,90vw);font:14px/1.5 Consolas,monospace;color:#7fffb2;white-space:pre-wrap"></pre>`;
      const bootLog = titleCard.querySelector(".boot-log");
      const startButton = document.createElement("button");
      startButton.textContent = "Start";
      const playButton = document.createElement("button");
      playButton.textContent = "Play";
      for (const button of [startButton, playButton]) {
        button.style.cssText = "padding:10px 36px;font-size:18px;background:#00e5ff;color:#001018;border:0;border-radius:6px;cursor:pointer";
      }
      playButton.style.display = "none";
      titleCard.append(startButton, playButton);
      renderer.domElement.parentElement?.append(titleCard);
      const BOOT_LINES = [
        "PAVIN STATION BIOS v3.2",
        "Checking memory ... 640K OK",
        "Mounting lab storage ... OK",
        "Starting reactor telemetry ... OK",
        "Calibrating robot S-6 ... OK",
        "Ventilation fans ... OK",
        "Electrical panel ... OK",
        "Security room ... LINK DOWN",
        "Rerouting power ... OK",
        "Loading arcade cabinets ... 4 OK",
        "Shadow sensor ... NO RESPONSE",
        "Welcome back, technician.",
      ];
      const playBootSound = () => {
        const audio = new (window.AudioContext || window.webkitAudioContext)();
        const hum = audio.createOscillator();
        const humGain = audio.createGain();
        hum.type = "sawtooth";
        hum.frequency.value = 60;
        humGain.gain.setValueAtTime(0, audio.currentTime);
        humGain.gain.linearRampToValueAtTime(0.05, audio.currentTime + 0.5);
        humGain.gain.linearRampToValueAtTime(0, audio.currentTime + 2.4);
        hum.connect(humGain).connect(audio.destination);
        hum.start();
        hum.stop(audio.currentTime + 2.5);
        const beep = audio.createOscillator();
        const beepGain = audio.createGain();
        beep.frequency.setValueAtTime(400, audio.currentTime + 1.6);
        beep.frequency.exponentialRampToValueAtTime(1200, audio.currentTime + 2.2);
        beepGain.gain.setValueAtTime(0.0001, audio.currentTime + 1.6);
        beepGain.gain.exponentialRampToValueAtTime(0.15, audio.currentTime + 1.7);
        beepGain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 2.3);
        beep.connect(beepGain).connect(audio.destination);
        beep.start(audio.currentTime + 1.6);
        beep.stop(audio.currentTime + 2.4);
        setTimeout(() => audio.close(), 3000);
      };
      startButton.addEventListener("click", () => {
        startButton.style.display = "none";
        playBootSound();
        BOOT_LINES.forEach((line, index) => {
          setTimeout(() => {
            bootLog.textContent += `${line}\n`;
            if (index === BOOT_LINES.length - 1) playButton.style.display = "";
          }, 200 + index * 220);
        });
      });
      playButton.addEventListener("click", () => titleCard.remove());

      let scareTimer = 60;
      let scareStage = "idle";
      let scareLeft = 0;
      const updateScare = (dt) => {
        if (scareStage === "idle") {
          if (fear > 0.1) scareTimer -= dt * (0.5 + fear);
          if (scareTimer <= 0) {
            scareStage = "red";
            scareLeft = 0.9;
            scareTimer = 80 - fear * 50 + Math.random() * 40;
          }
        } else {
          scareLeft -= dt;
          if (scareLeft <= 0) {
            if (scareStage === "red") {
              scareStage = "glitch";
              scareLeft = 1.4;
            } else {
              scareStage = "idle";
            }
          }
        }
        scareTint.style.opacity = scareStage === "idle" ? "0" : "1";
        if (scareStage === "red") scareTint.style.background = "rgba(160,0,20,0.45)";
        if (scareStage === "glitch") {
          const roll = Math.random();
          scareTint.style.background = roll < 0.4 ? "rgba(0,0,0,0.9)" : roll < 0.7 ? "rgba(0,229,255,0.2)" : "rgba(160,0,20,0.5)";
        }
      };

      let clock = 0;
      let notice = null;
      const notify = (text, seconds = 5) => {
        notice = { text, until: clock + seconds };
      };
      const setBeakerColor = () => lab.setLiquid(beakerContents.length ? averageColor(beakerContents) : 0x9fd8ff);
      const addToBeaker = (chem) => {
        if (beakerContents.includes(chem.id)) notify(`${chem.name} is already in the beaker.`);
        else if (beakerContents.length >= BEAKER_MAX) notify("The beaker is full. Press Q at the bench to empty it.");
        else {
          beakerContents.push(chem.id);
          setBeakerColor();
          notify(`Added ${chem.name}.`);
        }
      };
      const mixBeaker = () => {
        if (beakerContents.length < 2) {
          notify("Add at least two chemicals before mixing.");
          return;
        }
        const reaction = findReaction(beakerContents);
        lab.setLiquid(reaction.color);
        if (reaction.effect) labEffects.spawn(lab.beakerTop, reaction.effect);
        notify(`${reaction.title} ${reaction.text} ${reaction.robot}`, 10);
      };
      const emptyBeaker = () => {
        beakerContents.length = 0;
        setBeakerColor();
        notify("Beaker emptied.");
      };
      const beakerNames = () =>
        beakerContents.length ? beakerContents.map((id) => CHEMICALS.find((chem) => chem.id === id).name).join(", ") : "empty";
      let readoutIndex = 0;
      let reactorFuel = REACTOR_MAX_FUEL;
      let reactorDrain = 0;
      let reactorDown = false;
      let carriedFuel = 0;
      let fuelRun = null;
      const reactorStatus = () => (reactorDown ? "SHUT DOWN" : "running");
      const readReactor = () => {
        if (reactorDown) {
          notify(`Reactor shut down, smoking. Fuel ${reactorFuel}/${REACTOR_MAX_FUEL}. Press E to restart it.`, 6);
          return;
        }
        notify(`${REACTOR_READOUTS[readoutIndex % REACTOR_READOUTS.length]} Fuel ${reactorFuel}/${REACTOR_MAX_FUEL}.`, 6);
        readoutIndex += 1;
      };
      const restartReactor = () => {
        if (reactorFuel <= 0) {
          notify("No fuel left. Earn fuel at a FUEL machine, then pour it in at the bench.", 6);
          return;
        }
        reactorDown = false;
        lab.setReactorDown(false);
        notify("Reactor restarted. The robots are back on shift.", 6);
      };
      // The shadow entity cuts power every 2 to 4 minutes. Repair (step 2) will call restorePower.
      let powerOut = false;
      let outageTimer = 120 + Math.random() * 120;
      let outageLeft = 0;
      const startOutage = () => {
        powerOut = true;
        outageLeft = 25;
        fear = Math.min(1, fear + OUTAGE_FEAR);
        notify("Power cut. Something is in the wires.", 6);
      };
      const restorePower = () => {
        powerOut = false;
        restoreFlicker = 2;
        outageTimer = 120 + Math.random() * 120;
        notify("Power restored.", 4);
      };
      const pourFuel = () => {
        const added = Math.min(carriedFuel, REACTOR_MAX_FUEL - reactorFuel);
        if (added <= 0) {
          notify("The reactor tank is already full.", 4);
          return;
        }
        carriedFuel -= added;
        reactorFuel += added;
        notify(`Poured ${added} fuel into the reactor. Fuel ${reactorFuel}/${REACTOR_MAX_FUEL}.`, 5);
      };
      const startFuelRun = () => {
        fuelRun = { end: clock + FUEL_CHALLENGE_SECONDS, taps: 0 };
        notify("Tap SPACE as fast as you can!", 3);
      };
      const finishFuelRun = () => {
        if (fuelRun.taps >= FUEL_TAPS_TO_WIN) {
          carriedFuel += 1;
          notify("Fuel earned! 1 unit is ready to pour at the bench.", 5);
        } else {
          notify(`Too slow: ${fuelRun.taps}/${FUEL_TAPS_TO_WIN} taps. Try again.`, 5);
        }
        fuelRun = null;
      };
      // A generator stores up to GENERATOR_MAX_CHARGE on its own. E collects whole units, or starts a tap run when it is empty.
      const useGenerator = (generator) => {
        const whole = Math.floor(generator.charge);
        if (whole < 1) {
          startFuelRun();
          return;
        }
        generator.charge -= whole;
        carriedFuel += whole;
        notify(`Collected ${whole} fuel from the generator. You carry ${carriedFuel}.`, 5);
      };
      const forgeNow = (rawName) => {
        if (carriedFuel < FORGE_FUEL_COST) {
          return { ok: false, message: `The forge needs ${FORGE_FUEL_COST} fuel. You carry ${carriedFuel}.` };
        }
        const name = rawName.trim().slice(0, 20) || "Robo Credits";
        const result = forgeCurrency(loadWallet(), name, globalThis.localStorage);
        if (result.ok) {
          carriedFuel -= FORGE_FUEL_COST;
          chat.say(lab.robots[0].name, `We forged ${name}. Spend it in the shop.`);
        }
        return result;
      };
      const convertFuel = () => {
        const wallet = loadWallet();
        if (!wallet.forged) return { ok: false, message: "Forge a currency first." };
        if (carriedFuel < 1) return { ok: false, message: "You need 1 carried fuel to convert." };
        addForgedUnits(wallet, FORGE_UNITS_PER_FUEL, globalThis.localStorage);
        carriedFuel -= 1;
        return { ok: true, message: `Converted 1 fuel into ${FORGE_UNITS_PER_FUEL} ${wallet.forged.name}.` };
      };
      const forgePanel = buildForgePanel({ getFuel: () => carriedFuel, onForge: forgeNow, onConvert: convertFuel });

      const player = { x: 0, z: ROOM - 6, yaw: 0 };

      // Carrying: G picks up a laptop or chemical bottle and G again drops it. Dropping into a generator or
      // the reactor burns it as fuel. Dropping on a robot spills on it. Anywhere else it lands on the floor.
      const CARRY_RANGE = 1.8;
      const CARRY_HOLD_HEIGHT = 1.15;
      const CARRY_RESPAWN_SECONDS = 20;
      const SPILL_RANGE = 1.6;
      const SPILL_STUN_SECONDS = 3;
      const THROW_SPEED = 9;
      const THROW_LIFT = 3.5;
      const THROW_GRAVITY = 12;
      // Hitting a wall or floor faster than this breaks laptops and bottles for good.
      const BREAK_SPEED = 7.5;
      const ITEM_RADIUS = 0.25;
      const ITEM_BOUNCE = 0.3;
      let ventUntil = 0;
      let held = null;
      const carryPoint = () => ({ x: player.x - Math.sin(player.yaw) * 0.9, z: player.z - Math.cos(player.yaw) * 0.9 });
      const distanceTo = (target, x = player.x, z = player.z) => Math.hypot(x - target.x, z - target.z);
      const placeItem = (item, state, x, y, z) => {
        item.state = state;
        item.x = x;
        item.y = y;
        item.z = z;
        item.mesh.visible = true;
        item.mesh.position.set(x, y, z);
      };
      const consumeItem = (item) => {
        item.state = "gone";
        item.respawnAt = clock + CARRY_RESPAWN_SECONDS;
        item.mesh.visible = false;
      };
      const isPickable = (item) => (item.state === "home" || item.state === "floor") && distanceTo(item) < CARRY_RANGE;
      const grab = (item) => {
        item.state = "held";
        held = item;
        notify(`Picked up the ${item.name}. G drops it, T throws it.`, 3);
      };
      const pickUp = () => {
        const item = lab.carryables.find(isPickable);
        if (!item) {
          notify("Nothing close enough to pick up.", 2);
          return;
        }
        grab(item);
      };
      // Peroxide and yeast only react together. Dropping either alone just uses it up.
      const REACTOR_BONUS_INGREDIENTS = ["peroxide", "yeast"];
      const REACTOR_BONUS_FUEL = 3_000_000_000_000;
      const reactorIngredients = new Set();
      const feedReactorIngredient = (item) => {
        reactorIngredients.add(item.chem.id);
        consumeItem(item);
        if (!REACTOR_BONUS_INGREDIENTS.every((id) => reactorIngredients.has(id))) {
          notify(`The ${item.name} hisses in the reactor. It needs ${REACTOR_BONUS_INGREDIENTS.filter((id) => !reactorIngredients.has(id)).map((id) => CHEMICALS.find((chem) => chem.id === id).name).join(" and ")} too.`, 5);
          return;
        }
        reactorIngredients.clear();
        ventUntil = clock + 8;
        labEffects.spawn(new THREE.Vector3(REACTOR.x, 3, REACTOR.z), "foam");
        carriedFuel += REACTOR_BONUS_FUEL;
        notify(`Hydrogen peroxide and yeast reacted in the reactor. It smokes, and you get ${REACTOR_BONUS_FUEL.toLocaleString()} fuel!`, 8);
      };
      const throwHeld = () => {
        const item = held;
        held = null;
        const point = carryPoint();
        const forwardX = -Math.sin(player.yaw);
        const forwardZ = -Math.cos(player.yaw);
        placeItem(item, "thrown", point.x, CARRY_HOLD_HEIGHT, point.z);
        item.vx = forwardX * THROW_SPEED;
        item.vz = forwardZ * THROW_SPEED;
        item.vy = THROW_LIFT;
        notify(`Threw the ${item.name}.`, 2);
      };
      // Thrown items fly on a simple arc. They spill on a robot they hit or land on the floor.
      const blockedAt = (x, z) => blockedBy(solids, x, z, ITEM_RADIUS);
      const removeSolid = (box) => {
        for (const list of [solids, playerSolids]) {
          const index = list.indexOf(box);
          if (index >= 0) list.splice(index, 1);
        }
      };
      // Laptops snap their lid off and scatter parts. Bottles shatter into tinted shards and spill.
      const breakItem = (item) => {
        const origin = new THREE.Vector3(item.x, 0.4, item.z);
        placeItem(item, "broken", item.x, 0, item.z);
        if (item.kind === "bottle") {
          item.mesh.visible = false;
          debris.burst(origin, { colors: [item.chem?.color ?? 0xbfe8ff, 0xe8f7ff], count: 24, speed: 3.5, size: 0.09, lift: 2.5 });
          labEffects.spawn(origin, "foam");
          notify(`The ${item.name} shattered and spilled.`, 4);
          return;
        }
        item.mesh.children[1].visible = false;
        debris.burst(origin, { colors: [0x2a2f44, 0x101218, 0x00e5ff], count: 20, speed: 4.5, size: 0.1, lift: 4 });
        labEffects.spawn(origin, "foam");
        notify(`The ${item.name} snapped apart and is broken for good.`, 4);
      };
      // First hard hit cracks a pane (still solid). A second hit crumbles it and opens the wall.
      const crackGlassAt = (x, z) => {
        const pane = lab.glassPanes.find(
          (candidate) => !candidate.userData.crumbled && z >= candidate.userData.minZ - 0.3 && z <= candidate.userData.maxZ + 0.3
        );
        if (!pane) return;
        const info = pane.userData;
        info.hits += 1;
        const localZ = z - pane.position.z;
        if (info.hits === 1) {
          info.cracks = new THREE.Group();
          const crackMaterial = new THREE.MeshBasicMaterial({ color: 0x1a2a3a });
          for (let i = 0; i < 4; i += 1) {
            const crack = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.9 + Math.random() * 0.6, 0.02), crackMaterial);
            crack.position.set(0.065, 1 + Math.random() * 5, localZ + (Math.random() - 0.5) * 0.6);
            crack.rotation.x = (Math.random() - 0.5) * 1.2;
            info.cracks.add(crack);
          }
          pane.add(info.cracks);
          debris.burst(new THREE.Vector3(x, 3, z), { colors: [0xbfeaff, 0xffffff], count: 8, speed: 1.5, size: 0.06, lift: 1.5 });
          notify("The glass wall cracked.", 3);
          return;
        }
        info.crumbled = true;
        pane.visible = false;
        removeSolid(info.obstacle);
        debris.burst(new THREE.Vector3(LAB_WALL_X, 3.5, z), { colors: [0xbfeaff, 0x9fd8ff, 0xffffff], count: 70, speed: 3, size: 0.2, lift: 1.5, life: 3 });
        notify("The glass wall crumbled. The lab opens to the fuel room.", 5);
      };
      const glassCrumbledAt = (z) =>
        lab.glassPanes.some((pane) => pane.userData.crumbled && z >= pane.userData.minZ && z <= pane.userData.maxZ);
      // Thrown items bounce off walls, glass, and furniture. Hard hits break laptops and bottles.
      const updateThrown = (dt) => {
        for (const item of lab.carryables) {
          if (item.state !== "thrown") continue;
          item.vy -= THROW_GRAVITY * dt;
          let impact = 0;
          let nextX = item.x + item.vx * dt;
          let nextZ = item.z + item.vz * dt;
          if (blockedAt(nextX, item.z)) {
            impact = Math.max(impact, Math.abs(item.vx));
            if (Math.abs(nextX - LAB_WALL_X) < 0.6 && impact > BREAK_SPEED) crackGlassAt(LAB_WALL_X, item.z);
            item.vx *= -ITEM_BOUNCE;
            nextX = item.x;
          }
          if (blockedAt(nextX, nextZ)) {
            impact = Math.max(impact, Math.abs(item.vz));
            item.vz *= -ITEM_BOUNCE;
            nextZ = item.z;
          }
          item.x = Math.max(-ROOM + 1, Math.min(ROOM - 1, nextX));
          item.z = Math.max(-ROOM + 1, Math.min(ROOM - 1, nextZ));
          const fallSpeed = -item.vy;
          item.y += item.vy * dt;
          const robot = lab.robots.find((candidate) => distanceTo(candidate.group.position, item.x, item.z) < SPILL_RANGE);
          if (robot && item.y < 1.6) {
            stunRobot(robot, SPILL_STUN_SECONDS);
            labEffects.spawn(new THREE.Vector3(robot.group.position.x, 1.6, robot.group.position.z), "foam");
            chat.say(robot.name, `Ow! The ${item.name} just hit me!`);
            placeItem(item, "floor", robot.group.position.x, 0, robot.group.position.z);
            if (impact > BREAK_SPEED || fallSpeed > BREAK_SPEED) breakItem(item);
            continue;
          }
          if (item.y <= 0) {
            placeItem(item, "floor", item.x, 0, item.z);
            if (fallSpeed > BREAK_SPEED) breakItem(item);
            continue;
          }
          if (impact > BREAK_SPEED) {
            item.mesh.position.set(item.x, item.y, item.z);
            breakItem(item);
            continue;
          }
          item.mesh.position.set(item.x, item.y, item.z);
        }
      };

      const dropHeld = () => {
        const item = held;
        held = null;
        const point = carryPoint();
        const generator = fuelRoom.generators.find(
          (candidate) => distanceTo(candidate) < FUEL_RANGE && candidate.charge + item.fuel <= GENERATOR_MAX_CHARGE
        );
        if (generator) {
          generator.charge += item.fuel;
          consumeItem(item);
          notify(`The ${item.name} fed the generator.`, 4);
          return;
        }
        if (distanceTo(REACTOR) < REACTOR_RANGE && item.chem && REACTOR_BONUS_INGREDIENTS.includes(item.chem.id)) {
          feedReactorIngredient(item);
          return;
        }
        if (distanceTo(REACTOR) < REACTOR_RANGE && reactorFuel < REACTOR_MAX_FUEL) {
          const added = Math.min(item.fuel, REACTOR_MAX_FUEL - reactorFuel);
          reactorFuel += added;
          consumeItem(item);
          notify(`The ${item.name} went into the reactor. Fuel ${reactorFuel}/${REACTOR_MAX_FUEL}.`, 5);
          return;
        }
        const robot = lab.robots.find((candidate) => distanceTo(candidate.group.position, point.x, point.z) < SPILL_RANGE);
        if (robot) {
          stunRobot(robot, SPILL_STUN_SECONDS);
          labEffects.spawn(new THREE.Vector3(robot.group.position.x, 1.6, robot.group.position.z), "foam");
          chat.say(robot.name, `Hey! The ${item.name} just spilled all over me!`);
          placeItem(item, "floor", robot.group.position.x, 0, robot.group.position.z);
          notify(`You spilled the ${item.name} on ${robot.name}.`, 4);
          return;
        }
        placeItem(item, "floor", point.x, 0, point.z);
        notify(`Dropped the ${item.name} on the floor.`, 3);
      };
      let prevKeys = new Set();
      const justPressed = (code) => keys.has(code) && !prevKeys.has(code);
      let nearest = null;
      let dragging = false;
      let lastRobotLine = null;
      let chatTimer = 5;
      let chatIndex = 0;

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
        const itemHit = lab.carryables.find(
          (item) => (item.state === "home" || item.state === "floor") && raycaster.intersectObject(item.mesh, true).length > 0
        );
        if (itemHit && !held) {
          if (isPickable(itemHit)) grab(itemHit);
          else notify("Get closer to pick that up.", 2);
          return;
        }
        const robotHit = raycaster.intersectObjects(lab.robots.map((robot) => robot.group), true)[0];
        if (robotHit) {
          let node = robotHit.object;
          while (node && !lab.robots.some((robot) => robot.group === node)) node = node.parent;
          const robot = lab.robots.find((entry) => entry.group === node);
          if (robot) talkTo(robot);
          return;
        }
        const meshes = cabinets.flatMap((cabinet) => [cabinet.body, cabinet.screen]);
        const terminalHit = raycaster.intersectObject(terminal, true)[0];
        if (terminalHit) {
          if (Math.hypot(player.x - TERMINAL.x, player.z - TERMINAL.z) < TALK_RANGE) computer.open();
          return;
        }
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
          clock = elapsed;
          // Panels pause movement and E, so E closing a panel cannot also reopen one.
          const uiWasOpen = computer.isOpen() || forgePanel.isOpen();
          if (computer.isOpen() && !computer.isTyping()) {
            if (justPressed("Escape") || justPressed("KeyE")) computer.close();
            games.forEach((game, index) => {
              if (index < 9 && justPressed(`Digit${index + 1}`)) launch(game);
            });
          } else if (computer.isOpen() && justPressed("Escape")) {
            computer.close();
          }
          if (forgePanel.isOpen() && !forgePanel.isTyping() && (justPressed("Escape") || justPressed("KeyE"))) {
            forgePanel.close();
          }
          const forwardInput = uiWasOpen
            ? 0
            : (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0);
          const strafeInput = uiWasOpen ? 0 : (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0);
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
            // Move one axis at a time so the player slides along furniture instead of sticking.
            const inVault = player.z > VAULT.z - 6;
            const inFuelRoom = player.z > ROOM - 1;
            const inFuelDoor = player.x > FUEL_ROOM_DOOR_FROM && player.x < FUEL_ROOM_DOOR_TO;
            const inSecret = player.x > ROOM + 1;
            // If in secret room, don't allow access to fuel room (block power areas from secret room)
            const minX = inVault ? VAULT.x - 4 : inSecret ? SECRET.x - 4 : inFuelRoom ? LAB_WALL_X + PLAYER_RADIUS : -ROOM + 2;
            const maxX = inVault ? VAULT.x + 4 : inSecret ? SECRET.x + 4 : ROOM - 2;
            let nextX = Math.min(maxX, Math.max(minX, player.x + moveX * WALK_SPEED * dt));
            const inDoorway = player.z > LAB_DOOR_FROM && player.z < LAB_DOOR_TO;
            if (!inDoorway && !glassCrumbledAt(player.z) && player.x <= LAB_WALL_X && nextX > LAB_WALL_X) nextX = LAB_WALL_X;
            if (!blockedBy(playerSolids, nextX, player.z, PLAYER_RADIUS) && !robotBlocks(nextX, player.z)) player.x = nextX;
            // Block secret room from accessing fuel room area
            const minZ = inVault ? VAULT.z - 4 : inSecret ? SECRET.z - 4 : inFuelRoom && !inFuelDoor ? ROOM - 1 : LAB_MIN_Z;
            const maxZ = inVault ? VAULT.z + 4 : inSecret ? Math.min(SECRET.z + 4, LAB_MAX_Z - 1) : inFuelRoom || inFuelDoor ? FUEL_ROOM_MAX_Z - 2 : ANOMALY_MAX_Z;
            const nextZ = Math.min(maxZ, Math.max(minZ, player.z + moveZ * WALK_SPEED * dt));
            if (!blockedBy(playerSolids, player.x, nextZ, PLAYER_RADIUS) && !robotBlocks(player.x, nextZ)) player.z = nextZ;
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
          const nearSecretRobot = Math.hypot(player.x - SECRET_ROBOT.x, player.z - SECRET_ROBOT.z) < TALK_RANGE;
          const nearTerminal = Math.hypot(player.x - TERMINAL.x, player.z - TERMINAL.z) < TALK_RANGE;
          const nearBottle = lab.bottles.find(
            (bottle) => bottle.state === "home" && Math.hypot(player.x - bottle.x, player.z - bottle.z) < BOTTLE_RANGE
          ) ?? null;
          const nearGenerator = fuelRoom.generators.find(
            (generator) => Math.hypot(player.x - generator.x, player.z - generator.z) < FUEL_RANGE
          ) ?? null;
          const nearForge = Math.hypot(player.x - FORGE.x, player.z - FORGE.z) < FORGE_RANGE;
          const nearBench = Math.hypot(player.x - MIX_BENCH.x, player.z - MIX_BENCH.z) < BENCH_RANGE;
          const nearReactor = Math.hypot(player.x - REACTOR.x, player.z - REACTOR.z) < REACTOR_RANGE;
          if (justPressed("KeyG") && !uiWasOpen && !fuelRun) {
            if (held) dropHeld();
            else pickUp();
          }
          if (justPressed("KeyT") && held && !uiWasOpen && !fuelRun) throwHeld();
          if (held?.kind === "laptop" && !uiWasOpen && !fuelRun) {
            if (justPressed("Digit1")) throwHeld();
            if (justPressed("Digit2")) {
              notify(`Laptop diagnostics: reactor ${reactorStatus()}, fuel ${reactorFuel}/${REACTOR_MAX_FUEL}, you carry ${carriedFuel} fuel.`, 5);
            }
          }
          updateThrown(dt);
          lab.setVenting(clock < ventUntil);
          if (held) {
            const point = carryPoint();
            held.mesh.position.set(point.x, CARRY_HOLD_HEIGHT, point.z);
          }
          for (const item of lab.carryables) {
            if (item.state === "gone" && clock >= item.respawnAt) placeItem(item, "home", item.home.x, item.home.y, item.home.z);
          }
          if (justPressed("KeyE") && !uiWasOpen && !fuelRun) {
            if (nearSecretRobot) feedSecretRobot();
            else if (nearRobot) talkTo(nearRobot);
            else if (nearTerminal) computer.open();
            else if (nearBottle) addToBeaker(nearBottle.chem);
            else if (nearGenerator) useGenerator(nearGenerator);
            else if (nearForge) forgePanel.open();
            else if (nearBench && carriedFuel > 0) pourFuel();
            else if (nearBench) mixBeaker();
            else if (nearReactor && reactorDown) restartReactor();
            else if (nearReactor) readReactor();
            else if (nearest?.game) launch(nearest.game);
          }
          if (fuelRun) {
            if (justPressed("Space")) fuelRun.taps += 1;
            if (clock >= fuelRun.end) finishFuelRun();
          }
          if (justPressed("KeyQ") && nearBench && !computer.isOpen()) emptyBeaker();
          labEffects.update(dt);
          debris.update(dt);
          if (eggFlash > 0) {
            eggFlash -= dt;
            specialScreen.material.color.setHSL((clock * 0.8) % 1, 1, 0.5);
            if (eggFlash <= 0) specialScreen.material.color.set(0x0a1a2a);
          }
          fuelRoom.update(dt);
          if (powerOut) {
            outageLeft -= dt;
            if (outageLeft <= 0) restorePower();
            if (Math.random() < dt * 0.8 && lab.robots.length) {
              const spark = lab.robots[Math.floor(Math.random() * lab.robots.length)].group.position;
              labEffects.spawn(new THREE.Vector3(spark.x, 1.6, spark.z), "fizz");
            }
          } else {
            outageTimer -= dt;
            if (outageTimer <= 0) startOutage();
          }
          fear = fearTick(fear, dt);
          fearSaveTimer += dt;
          if (fearSaveTimer >= 5) {
            fearSaveTimer = 0;
            saveFear(fear);
          }
          if (fear >= 1 && !monster.emerged) {
            monster.emerge(-ROOM + 3, -ROOM + 3);
            notify("Something is loose on the station.", 8);
          }
          monster.update(dt, player.x, player.z, solids, playStep);
          if (!monster.emerged) {
            glimpseTimer -= dt * (0.5 + fear + (powerOut ? 1 : 0));
            if (glimpseTimer <= 0) {
              glimpseTimer = 12 + Math.random() * 18;
              let gx = player.x;
              let gz = player.z;
              for (let tries = 0; tries < 10 && Math.hypot(gx - player.x, gz - player.z) < 8; tries += 1) {
                gx = (Math.random() * 2 - 1) * (ROOM - 3);
                gz = (Math.random() * 2 - 1) * (ROOM - 3);
              }
              monster.glimpse(gx, gz, 1.2);
            }
          }
          panel.update(powerOut);
          vents.update(dt, !powerOut);
          crawler.update(dt, powerOut);
          const inAnomaly = player.z > ANOMALY_MIN_Z;
          if (inAnomaly) {
            const hunterPos = anomalyHunter.update(dt, player.x, player.z);
            const toHunter = Math.hypot(player.x - hunterPos.x, player.z - hunterPos.z);
            if (toHunter < 0.9) {
              player.z = ANOMALY_MIN_Z + 1;
              notify("The entity forces you back.", 4);
            }
          }
          if (powerOut && Math.random() < dt * 1.5) {
            labEffects.spawn(new THREE.Vector3(-29.6, 2.2, 8), "fizz");
          }
          if (restoreFlicker > 0) restoreFlicker -= dt;
          if (monster.emerged && Math.hypot(player.x - monster.group.position.x, player.z - monster.group.position.z) < 1.2) {
            monster.hide();
            fear = 0.5;
            saveFear(fear);
            notify("It caught you. It is gone for now, but it is still on the station.", 8);
          }
          updateScare(dt);
          if (secretCooldown > 0) {
            secretCooldown -= dt;
          } else {
            const pad = secretPads.find((entry) => Math.hypot(player.x - entry.x, player.z - entry.z) < 1);
            if (pad) {
              player.x = pad.to.x;
              player.z = pad.to.z;
              secretCooldown = 1.5;
              if (pad.vault && !globalThis.localStorage?.getItem(VAULT_KEY)) {
                globalThis.localStorage?.setItem(VAULT_KEY, "1");
                earnCoins(loadWallet(), VAULT_REWARD, globalThis.localStorage);
                notify(`A sealed reactor vault. A cache of ${VAULT_REWARD} coins waits inside.`, 8);
              } else {
                notify(pad.to.z > ROOM + 10 ? "The vault hums. Nothing else here moves." : pad.to.x > ROOM ? "A hidden chamber behind the east wall. The lights hum." : "Back in the lab.", 4);
              }
            }
          }
          const dark = reactorDown || powerOut;
          // Robots slump and their visors go dark when the reactor is down or power is cut; stunned robots tilt and flash orange.
          for (const robot of lab.robots) {
            const stunned = robot.ai.stun > 0;
            const targetTilt = dark ? 1.25 : stunned ? 0.3 : 0;
            robot.body.rotation.x += (targetTilt - robot.body.rotation.x) * Math.min(1, dt * 5);
            robot.visorMaterial.color.setHex(dark ? 0x1b2530 : stunned ? 0xff7a59 : 0x00e5ff);
          }
          blackout += ((dark ? 1 : 0) - blackout) * Math.min(1, dt * 1.5);
          // Past half fear the lights stutter; the stutter grows with fear.
          const stutter = (restoreFlicker > 0 && Math.random() < 0.5) || (fear > 0.5 && Math.random() < (fear - 0.5) * dt * 3) ? 0.3 : 1;
          for (const { light, base } of litBase) light.intensity = base * (1 - 0.95 * blackout) * stutter;
          if (!reactorDown && !powerOut) {
            robotAI.update(dt, elapsed);
            reactorDrain += dt;
            if (reactorDrain >= REACTOR_DRAIN_SECONDS) {
              reactorDrain = 0;
              reactorFuel -= 1;
              if (reactorFuel <= 0) {
                reactorFuel = 0;
                reactorDown = true;
                lab.setReactorDown(true);
                notify("The reactor ran out of fuel and shut down. The robots have stopped.", 10);
              }
            }
          }
          chatTimer -= dt;
          if (chatTimer <= 0) {
            const speaker = lab.robots[Math.floor(Math.random() * lab.robots.length)];
            chat.say(speaker.name, LAB_CHATTER[chatIndex % LAB_CHATTER.length]);
            chatIndex += 1;
            chatTimer = 8 + Math.random() * 8;
          }
          lab.update(elapsed);
          const airlockDistance = Math.hypot(player.x - airlockX, player.z);
          if (airlockDistance < AIRLOCK_RANGE) launch(airlockGame);

          let hudText;
          if (fuelRun) {
            hudText = `TAP SPACE ${fuelRun.taps}/${FUEL_TAPS_TO_WIN} · ${Math.max(0, Math.ceil(fuelRun.end - clock))}s left`;
          } else if (computer.isOpen()) {
            hudText = "Lab computer · click or number keys to launch · Esc to close";
          } else if (forgePanel.isOpen()) {
            hudText = "Robot forge · Esc to close";
          } else if (held) {
            hudText = notice && clock < notice.until
              ? notice.text
              : `Carrying the ${held.name} · G drop · T throw${held.kind === "laptop" ? " · 1 throw · 2 diagnostics" : ""}`;
          } else if (nearSecretRobot) {
            hudText = notice && clock < notice.until ? notice.text : "Press E to talk to the broken robot";
          } else if (nearRobot) {
            hudText = lastRobotLine?.robot === nearRobot
              ? `${lastRobotLine.text}  (E for more)`
              : `Press E or click to talk to ${nearRobot.name}`;
          } else if (nearTerminal) {
            hudText = "Press E or click the computer to use it";
          } else if (nearBottle) {
            hudText = notice && clock < notice.until ? notice.text : `Press E to add ${nearBottle.chem.name} to the beaker`;
          } else if (nearGenerator) {
            const whole = Math.floor(nearGenerator.charge);
            hudText = notice && clock < notice.until
              ? notice.text
              : whole >= 1
                ? `Press E to collect ${whole} fuel from the generator`
                : `Generator charging ${nearGenerator.charge.toFixed(1)}/${GENERATOR_MAX_CHARGE} · press E to tap SPACE for fuel`;
          } else if (nearForge) {
            hudText = notice && clock < notice.until ? notice.text : `Press E to use the robot forge · carrying ${carriedFuel} fuel`;
          } else if (nearBench) {
            hudText = notice && clock < notice.until
              ? notice.text
              : carriedFuel > 0
                ? `Press E to pour ${carriedFuel} fuel into the reactor`
                : `Beaker: ${beakerNames()} · E to mix · Q to empty`;
          } else if (nearReactor) {
            hudText = notice && clock < notice.until ? notice.text : `Reactor ${reactorStatus()} · fuel ${reactorFuel}/${REACTOR_MAX_FUEL}`;
          } else if (airlockDistance < AIRLOCK_RANGE * 3) {
            hudText = "Walk through the airlock on the left wall to board the space station";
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
          computer.remove();
          forgePanel.remove();
          chat.dispose();
          labEffects.dispose();
          debris.dispose();
          saveFear(fear);
          scene.remove(monster.group);
          scene.remove(panel.group);
          scene.remove(vents.group);
          crawler.dispose();
          scene.remove(anomalyGroup);
          scene.remove(secretGroup);
          scareTint.remove();
          titleCard.remove();
        },
      };
    },
  };
}
