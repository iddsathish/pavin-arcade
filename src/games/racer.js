import { asphaltTexture } from "../textures.js";

// Racer 3D: drive freely over a grassy world with trees, rocks, houses, shops, and parking lots. A paved loop road runs through it.
// Rings along the loop mark the route; three laps finish the race. Six AI racers and slow traffic share the loop.
// Grass slows you but never blocks you. Parked cars and buildings are solid; moving cars are ghosts.
const WORLD = 760;
const RING_COUNT = 40;
const LAPS = 3;
const ROAD_HALF_WIDTH = 4;
const SAMPLES = 800;
const TREE_COUNT = 460;
const ROCK_COUNT = 140;
const HOUSE_COUNT = 14;
const SHOP_COUNT = 12;
const LOT_COUNT = 5;
const TALL_BUILDING_COUNT = 8;
const LOT_WIDTH = 24;
const LOT_DEPTH = 16;
const PARKED_ROADSIDE = 16;
const AI_RACER_COUNT = 12; // Increased from 8 for more competition
const TRAFFIC_COUNT = 10; // Increased from 6 for busier streets
const CAR_RADIUS = 1.9;
const EDGE = WORLD / 2 - 8;
const AI_COLORS = [0x2a7fff, 0xffffff, 0x2ad16b, 0xf5a623, 0x8e44ad, 0x222222, 0xff1744, 0x00bcd4];
const PARKED_COLORS = [0xc0392b, 0x95a5a6, 0x34495e, 0xecf0f1, 0x2c3e50, 0xd35400];
const LAKE_COUNT = 3;
const BRIDGE_COUNT = 2;
const OVERPASS_COUNT = 2;
const WEATHER_EFFECTS = true; // Enable dynamic weather
const LIGHT_INTENSITY = 2.5; // Brighter racing environment

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Returns how far the car must move to get out of an obstacle, or null if it is clear.
// Circles are trees and rocks. Boxes (`hw`, `hd`, `rot`) are houses, matched to their walls.
function pushOutOfObstacle(obstacle, x, z) {
  if (!obstacle.hw) {
    const dx = x - obstacle.x;
    const dz = z - obstacle.z;
    const d = Math.hypot(dx, dz);
    const min = obstacle.r + CAR_RADIUS;
    if (d >= min || d === 0) return null;
    return { x: (dx / d) * (min - d), z: (dz / d) * (min - d) };
  }
  const cos = Math.cos(obstacle.rot);
  const sin = Math.sin(obstacle.rot);
  const wx = x - obstacle.x;
  const wz = z - obstacle.z;
  const lx = wx * cos - wz * sin;
  const lz = wx * sin + wz * cos;
  const ex = lx - THREE_CLAMP(lx, obstacle.hw);
  const ez = lz - THREE_CLAMP(lz, obstacle.hd);
  const d = Math.hypot(ex, ez);
  let nx;
  let nz;
  let depth;
  if (d > 0) {
    if (d >= CAR_RADIUS) return null;
    nx = ex / d;
    nz = ez / d;
    depth = CAR_RADIUS - d;
  } else {
    // The car centre is inside the box: leave by the nearest wall.
    const px = obstacle.hw - Math.abs(lx);
    const pz = obstacle.hd - Math.abs(lz);
    if (px < pz) {
      nx = Math.sign(lx) || 1;
      nz = 0;
      depth = px + CAR_RADIUS;
    } else {
      nx = 0;
      nz = Math.sign(lz) || 1;
      depth = pz + CAR_RADIUS;
    }
  }
  const localX = nx * depth;
  const localZ = nz * depth;
  return { x: localX * cos + localZ * sin, z: -localX * sin + localZ * cos };
}

function THREE_CLAMP(value, half) {
  return Math.min(half, Math.max(-half, value));
}

export const racer = {
  id: "racer-3d",
  title: "Racer 3D",
  category: "Racing",
  tag: "Race freely across a beautiful city! Collect rings, beat 12 AI racers, dodge traffic, and compete for the fastest lap. Drive on roads for speed or cut through grass. 3 laps to victory!",
  create(kit) {
    const { THREE, scene, camera, keys, hud } = kit;
    const rand = seeded(20260);
    kit.addGround(WORLD, 0x3f8a36);
    camera.far = 700;
    camera.updateProjectionMatrix();
    
    // Set up bright sky and fog for racing visibility
    scene.background = new THREE.Color(0x87ceeb); // Sky blue
    scene.fog.near = 120;
    scene.fog.far = 460;
    scene.fog.color.set(0x87ceeb); // Match fog to sky
    
    // Add bright sun-like lighting for daytime racing
    const sunLight = new THREE.DirectionalLight(0xffffff, LIGHT_INTENSITY);
    sunLight.position.set(100, 150, 100);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.far = 500;
    sunLight.shadow.camera.left = -380;
    sunLight.shadow.camera.right = 380;
    sunLight.shadow.camera.top = 380;
    sunLight.shadow.camera.bottom = -380;
    scene.add(sunLight);
    
    // Add fill light for shadows
    const fillLight = new THREE.HemisphereLight(0x87ceeb, 0x654321, 0.4);
    scene.add(fillLight);

    const points = [];
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * Math.PI * 2;
      const radius = 135 + Math.sin(angle * 3) * 26 + Math.sin(angle * 5) * 9;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);
    const roadPoints = [];
    for (let i = 0; i < SAMPLES; i++) roadPoints.push(curve.getPointAt(i / SAMPLES));
    const roadLength = curve.getLength();

    // Road ribbon: a flat strip that follows the loop, so it reads as a real paved path.
    const roadPositions = [];
    const roadUvs = [];
    const roadIndices = [];
    for (let i = 0; i <= SAMPLES; i++) {
      const t = i / SAMPLES;
      const p = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t);
      const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
      const v = t * (roadLength / 12);
      roadPositions.push(p.x + side.x * ROAD_HALF_WIDTH, 0.06, p.z + side.z * ROAD_HALF_WIDTH);
      roadPositions.push(p.x - side.x * ROAD_HALF_WIDTH, 0.06, p.z - side.z * ROAD_HALF_WIDTH);
      roadUvs.push(0, v, 1, v);
      if (i < SAMPLES) {
        const a = i * 2;
        roadIndices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const roadGeometry = new THREE.BufferGeometry();
    roadGeometry.setAttribute("position", new THREE.Float32BufferAttribute(roadPositions, 3));
    roadGeometry.setAttribute("uv", new THREE.Float32BufferAttribute(roadUvs, 2));
    roadGeometry.setIndex(roadIndices);
    roadGeometry.computeVertexNormals();
    const road = new THREE.Mesh(
      roadGeometry,
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: asphaltTexture(THREE, 1), roughness: 0.8, metalness: 0.02 })
    );
    road.receiveShadow = true;
    scene.add(road);

    // Dashed centre line.
    const dashMaterial = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.6 });
    for (let i = 0; i < SAMPLES; i += 8) {
      const t = i / SAMPLES;
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.04, 2.2), dashMaterial);
      dash.position.copy(curve.getPointAt(t)).setY(0.08);
      dash.lookAt(dash.position.clone().add(curve.getTangentAt(t)));
      scene.add(dash);
    }

    // Start/Finish line: prominent grid markers at race start
    const startTangent = curve.getTangentAt(0);
    const startSide = new THREE.Vector3(-startTangent.z, 0, startTangent.x).normalize();
    for (let i = -2; i <= 2; i++) {
      for (let j = -4; j <= 4; j++) {
        const tile = new THREE.Mesh(
          new THREE.PlaneGeometry(1.6, 1.6),
          new THREE.MeshStandardMaterial({ 
            color: (i + j) % 2 === 0 ? 0xffffff : 0x000000, 
            roughness: 0.4 
          })
        );
        const basePos = roadPoints[0].clone();
        tile.position.copy(basePos).add(startSide.clone().multiplyScalar(i * 1.6)).add(startTangent.clone().multiplyScalar(j * 1.6));
        tile.position.y = 0.09;
        tile.rotation.x = -Math.PI / 2;
        scene.add(tile);
      }
    }

    // Rings mark the lap route.
    const rings = [];
    const ringMaterial = new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffd23f, emissiveIntensity: 0.6, metalness: 0.5, roughness: 0.25 });
    for (let i = 0; i < RING_COUNT; i++) {
      const t = i / RING_COUNT;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.15, 8, 24), ringMaterial);
      ring.position.copy(curve.getPointAt(t)).add(new THREE.Vector3(0, 2.2, 0));
      ring.lookAt(ring.position.clone().add(curve.getTangentAt(t)));
      ring.castShadow = true;
      scene.add(ring);
      rings.push({ mesh: ring, taken: false });
    }

    // Obstacles are circles on the ground: the car bounces off them.
    const obstacles = [];
    const nearestRoad = (x, z) => {
      let best = Infinity;
      let index = 0;
      for (let i = 0; i < SAMPLES; i++) {
        const dx = roadPoints[i].x - x;
        const dz = roadPoints[i].z - z;
        const d = dx * dx + dz * dz;
        if (d < best) {
          best = d;
          index = i;
        }
      }
      return { distance: Math.sqrt(best), index };
    };
    const clearOfRoad = (x, z, margin) => nearestRoad(x, z).distance > ROAD_HALF_WIDTH + margin;

    // Parking lots: painted asphalt pads beside the road. Their cars are added later as obstacles.
    const lots = [];
    const lotAsphalt = new THREE.MeshStandardMaterial({ color: 0xffffff, map: asphaltTexture(THREE, 2), roughness: 0.9 });
    const lineMaterial = new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.6 });
    const lotLineGeometry = new THREE.BoxGeometry(0.18, 0.03, 12);
    // Lots sit beside the road so the player passes them; the margin keeps the pad's corners off the asphalt.
    const lotClearance = Math.hypot(LOT_WIDTH, LOT_DEPTH) / 2 + 2;
    for (let attempt = 0; lots.length < LOT_COUNT && attempt < 800; attempt++) {
      const anchor = roadPoints[Math.floor(rand() * SAMPLES)];
      const angle = rand() * Math.PI * 2;
      const dist = 24 + rand() * 20;
      const x = anchor.x + Math.cos(angle) * dist;
      const z = anchor.z + Math.sin(angle) * dist;
      if (Math.abs(x) > EDGE || Math.abs(z) > EDGE) continue;
      if (!clearOfRoad(x, z, lotClearance)) continue;
      if (lots.some((lot) => Math.hypot(lot.x - x, lot.z - z) < 44)) continue;
      const lot = { x, z, hw: LOT_WIDTH / 2, hd: LOT_DEPTH / 2 };
      lots.push(lot);
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(LOT_WIDTH, LOT_DEPTH), lotAsphalt);
      ground.rotation.x = -Math.PI / 2;
      ground.position.set(x, 0.04, z);
      ground.receiveShadow = true;
      scene.add(ground);
      for (const lineX of [-10.2, -6.8, -3.4, 0, 3.4, 6.8, 10.2]) {
        const line = new THREE.Mesh(lotLineGeometry, lineMaterial);
        line.position.set(x + lineX, 0.06, z);
        scene.add(line);
      }
    }

    // Anything placed later must stay off the road, off lots, and off other obstacles.
    const isFree = (x, z, margin) =>
      clearOfRoad(x, z, margin) &&
      !lots.some((lot) => Math.abs(x - lot.x) < lot.hw + margin && Math.abs(z - lot.z) < lot.hd + margin) &&
      obstacles.every((o) => Math.hypot(x - o.x, z - o.z) > (o.hw ? o.hw + o.hd : o.r) + margin);

    // Trees: a trunk and a foliage crown, drawn as instanced meshes for speed.
    const trunkGeometry = new THREE.CylinderGeometry(0.3, 0.42, 2.4, 6);
    trunkGeometry.translate(0, 1.2, 0);
    const pineGeometry = new THREE.ConeGeometry(2.1, 4.6, 8);
    pineGeometry.translate(0, 2.7, 0);
    const roundGeometry = new THREE.IcosahedronGeometry(2, 1);
    roundGeometry.translate(0, 2.6, 0);
    const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.9 });
    const pineMaterial = new THREE.MeshStandardMaterial({ color: 0x1f5a2b, roughness: 0.8 });
    const roundMaterial = new THREE.MeshStandardMaterial({ color: 0x3d8f35, roughness: 0.8 });
    const dummy = new THREE.Object3D();
    const trees = [];
    let attempts = 0;
    while (trees.length < TREE_COUNT && attempts < TREE_COUNT * 20) {
      attempts += 1;
      const x = (rand() - 0.5) * (EDGE * 2);
      const z = (rand() - 0.5) * (EDGE * 2);
      if (!isFree(x, z, 3.5)) continue;
      const scale = 0.8 + rand() * 0.6;
      trees.push({ x, z, scale, pine: rand() < 0.55, turn: rand() * Math.PI * 2 });
      obstacles.push({ x, z, r: 1.8 * scale });
    }
    const trunks = new THREE.InstancedMesh(trunkGeometry, trunkMaterial, trees.length);
    const pines = new THREE.InstancedMesh(pineGeometry, pineMaterial, trees.filter((t) => t.pine).length);
    const rounds = new THREE.InstancedMesh(roundGeometry, roundMaterial, trees.filter((t) => !t.pine).length);
    let pineIndex = 0;
    let roundIndex = 0;
    trees.forEach((tree, i) => {
      dummy.position.set(tree.x, 0, tree.z);
      dummy.rotation.set(0, tree.turn, 0);
      dummy.scale.setScalar(tree.scale);
      dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);
      if (tree.pine) pines.setMatrixAt(pineIndex++, dummy.matrix);
      else rounds.setMatrixAt(roundIndex++, dummy.matrix);
    });
    for (const mesh of [trunks, pines, rounds]) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
    }

    // Rocks: grey boulders scattered over the grass.
    const rockGeometry = new THREE.DodecahedronGeometry(1, 0);
    const rockMaterial = new THREE.MeshStandardMaterial({ color: 0x80807a, roughness: 0.95 });
    const rocks = new THREE.InstancedMesh(rockGeometry, rockMaterial, ROCK_COUNT);
    let rockCount = 0;
    attempts = 0;
    while (rockCount < ROCK_COUNT && attempts < ROCK_COUNT * 20) {
      attempts += 1;
      const x = (rand() - 0.5) * (EDGE * 2);
      const z = (rand() - 0.5) * (EDGE * 2);
      if (!isFree(x, z, 2)) continue;
      const scale = 0.6 + rand() * 1.2;
      dummy.position.set(x, scale * 0.4, z);
      dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3);
      dummy.scale.set(scale, scale * 0.7, scale);
      dummy.updateMatrix();
      rocks.setMatrixAt(rockCount++, dummy.matrix);
      obstacles.push({ x, z, r: scale * 0.9 });
    }
    rocks.count = rockCount;
    rocks.castShadow = true;
    rocks.receiveShadow = true;
    scene.add(rocks);

    // Houses: small cottages beside the road with pitched roofs.
    const wallMaterial = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.8 });
    const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x8a2d24, roughness: 0.7 });
    let houseCount = 0;
    attempts = 0;
    while (houseCount < HOUSE_COUNT && attempts < HOUSE_COUNT * 40) {
      attempts += 1;
      const x = (rand() - 0.5) * (EDGE * 1.6);
      const z = (rand() - 0.5) * (EDGE * 1.6);
      if (!isFree(x, z, 9)) continue;
      const house = new THREE.Group();
      const rot = rand() * Math.PI * 2;
      const walls = new THREE.Mesh(new THREE.BoxGeometry(5, 3.2, 4), wallMaterial);
      walls.position.y = 1.6;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(3.9, 2.4, 4), roofMaterial);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 4.4;
      house.add(walls, roof);
      house.position.set(x, 0, z);
      house.rotation.y = rot;
      house.traverse((object) => {
        if (object.isMesh) {
          object.castShadow = true;
          object.receiveShadow = true;
        }
      });
      scene.add(house);
      obstacles.push({ x, z, rot, hw: 2.5, hd: 2 });
      houseCount += 1;
    }

    // Shops: boxy units with a coloured awning and a glowing sign.
    const shopWalls = [0xf2e7d5, 0xcfe3f0, 0xf6d7a7, 0xe2d0e8];
    const awningColors = [0xc0392b, 0x2e86c1, 0x27ae60, 0xf39c12];
    const shopBody = new THREE.BoxGeometry(8, 5, 6);
    const awningGeo = new THREE.BoxGeometry(8.4, 0.5, 1.4);
    const signGeo = new THREE.BoxGeometry(6, 1.1, 0.2);
    let shopCount = 0;
    for (let attempt = 0; shopCount < SHOP_COUNT && attempt < SHOP_COUNT * 40; attempt++) {
      const x = (rand() - 0.5) * (EDGE * 1.6);
      const z = (rand() - 0.5) * (EDGE * 1.6);
      if (!isFree(x, z, 10)) continue;
      const shop = new THREE.Group();
      const accent = awningColors[shopCount % awningColors.length];
      const body = new THREE.Mesh(shopBody, new THREE.MeshStandardMaterial({ color: shopWalls[shopCount % shopWalls.length], roughness: 0.8 }));
      body.position.y = 2.5;
      const awning = new THREE.Mesh(awningGeo, new THREE.MeshStandardMaterial({ color: accent, roughness: 0.6 }));
      awning.position.set(0, 3.4, 3.5);
      const sign = new THREE.Mesh(signGeo, new THREE.MeshStandardMaterial({ color: 0x222222, emissive: accent, emissiveIntensity: 0.9 }));
      sign.position.set(0, 4.4, 3.1);
      shop.add(body, awning, sign);
      shop.position.set(x, 0, z);
      shop.rotation.y = Math.floor(rand() * 4) * (Math.PI / 2);
      shop.traverse((object) => {
        if (object.isMesh) {
          object.castShadow = true;
          object.receiveShadow = true;
        }
      });
      scene.add(shop);
      obstacles.push({ x, z, rot: shop.rotation.y, hw: 4, hd: 3 });
      shopCount += 1;
    }

    // Tall buildings: massive skyscrapers and office towers with windows and variety.
    const tallBuildingColors = [0xc0c0c0, 0xb8b8b8, 0xd0d0d0, 0xa8a8a8, 0xd8d8d8];
    const windowMaterial = (emissiveColor) => new THREE.MeshStandardMaterial({ 
      color: 0x1a2b3c, 
      emissive: emissiveColor, 
      emissiveIntensity: 0.7, 
      roughness: 0.3, 
      metalness: 0.4 
    });
    const steelMaterial = new THREE.MeshStandardMaterial({ color: 0x444444, roughness: 0.5, metalness: 0.8 });
    
    function buildTallBuilding(height, width, depth, windowColor) {
      const building = new THREE.Group();
      
      // Main walls with window pattern
      const bodyMaterial = new THREE.MeshStandardMaterial({ color: tallBuildingColors[Math.floor(Math.random() * tallBuildingColors.length)], roughness: 0.6, metalness: 0.3 });
      const walls = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), bodyMaterial);
      walls.position.y = height / 2;
      building.add(walls);
      
      // Windows grid
      const windowGeo = new THREE.BoxGeometry(1.2, 1.2, 0.3);
      const winMat = windowMaterial(windowColor);
      const rows = Math.floor(height / 2.5);
      const cols = Math.floor(width / 2.2);
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          if (Math.random() > 0.15) {
            const window = new THREE.Mesh(windowGeo, winMat);
            window.position.set(
              -width/2 + 1.6 + col * 2.2,
              1.6 + row * 2.5,
              depth / 2 + 0.2
            );
            building.add(window);
          }
        }
      }
      
      // Top antenna/spire
      const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, Math.min(height * 0.4, 12), 8), steelMaterial);
      antenna.position.y = height + Math.min(height * 0.2, 6);
      building.add(antenna);
      
      // Corner accents
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const accent = new THREE.Mesh(new THREE.BoxGeometry(0.6, height * 1.1, 0.6), steelMaterial);
          accent.position.set(sx * (width/2 - 0.3), height/2, sz * (depth/2 - 0.3));
          building.add(accent);
        }
      }
      
      building.traverse((object) => {
        if (object.isMesh) {
          object.castShadow = true;
          object.receiveShadow = true;
        }
      });
      return building;
    }
    
    let tallBuildingCount = 0;
    attempts = 0;
    const windowColors = [0x0066ff, 0x00ff66, 0xff6600, 0xffff00, 0xff00ff];
    while (tallBuildingCount < TALL_BUILDING_COUNT && attempts < TALL_BUILDING_COUNT * 50) {
      attempts += 1;
      const x = (rand() - 0.5) * (EDGE * 1.4);
      const z = (rand() - 0.5) * (EDGE * 1.4);
      const height = 18 + rand() * 20;
      const width = 12 + rand() * 10;
      const depth = 10 + rand() * 8;
      const margin = Math.max(width, depth) / 2 + 3;
      
      if (!isFree(x, z, margin)) continue;
      
      const building = buildTallBuilding(height, width, depth, windowColors[tallBuildingCount % windowColors.length]);
      building.position.set(x, 0, z);
      building.rotation.y = rand() * Math.PI * 2;
      scene.add(building);
      obstacles.push({ x, z, rot: building.rotation.y, hw: width/2 + 1, hd: depth/2 + 1 });
      tallBuildingCount += 1;
    }

    // Realistic lakes: deep blue water bodies with shore details and high-quality reflections
    const waterMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x1a4d7a, 
      emissive: 0x0d2640,
      metalness: 0.6, // Higher metalness for mirror-like reflections
      roughness: 0.08, // Lower roughness for smooth reflective surface
      envMapIntensity: 1.2,
      side: THREE.DoubleSide
    });
    const shoreMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x8b7355, 
      roughness: 0.9,
      metalness: 0.0
    });
    for (let lakeCount = 0; lakeCount < LAKE_COUNT; lakeCount++) {
      let lakeX, lakeZ, lakeRadius;
      let lakeValid = false;
      for (let attempt = 0; attempt < 50 && !lakeValid; attempt++) {
        lakeX = (rand() - 0.5) * (EDGE * 1.5);
        lakeZ = (rand() - 0.5) * (EDGE * 1.5);
        lakeRadius = 24 + rand() * 18;
        if (isFree(lakeX, lakeZ, lakeRadius + 8)) {
          lakeValid = true;
        }
      }
      if (!lakeValid) continue;
      
      // Water surface with higher polygon count for better reflections
      const waterSurface = new THREE.Mesh(
        new THREE.CircleGeometry(lakeRadius, 128, 32), // Increased segments for smoother reflections
        waterMaterial
      );
      waterSurface.rotation.x = -Math.PI / 2;
      waterSurface.position.set(lakeX, 0.1, lakeZ);
      waterSurface.castShadow = true;
      waterSurface.receiveShadow = true;
      scene.add(waterSurface);
      
      // Shore ring with improved geometry
      const shoreRing = new THREE.Mesh(
        new THREE.TorusGeometry(lakeRadius + 2, 1.2, 16, 64), // Higher quality shore
        shoreMaterial
      );
      shoreRing.rotation.x = -Math.PI / 2;
      shoreRing.position.set(lakeX, 0.08, lakeZ);
      shoreRing.castShadow = true;
      shoreRing.receiveShadow = true;
      scene.add(shoreRing);
      
      // Add lake as obstacle
      obstacles.push({ x: lakeX, z: lakeZ, r: lakeRadius });
    }

    // Bridges crossing over terrain: steel beam construction with railings
    const bridgeSteelMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x4a4a4a, 
      metalness: 0.8, 
      roughness: 0.3 
    });
    const bridgeDeckMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x555555, 
      roughness: 0.6 
    });
    
    function buildBridge(length, width, height) {
      const bridge = new THREE.Group();
      
      // Main deck
      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(width, 0.6, length),
        bridgeDeckMaterial
      );
      deck.position.y = height;
      bridge.add(deck);
      
      // Support pillars at ends
      for (const z of [-length / 2 + 2, length / 2 - 2]) {
        const pillar = new THREE.Mesh(
          new THREE.BoxGeometry(1.4, height - 0.5, 1.4),
          bridgeSteelMaterial
        );
        pillar.position.set(0, (height - 0.5) / 2, z);
        bridge.add(pillar);
      }
      
      // Railings
      for (const sx of [-1, 1]) {
        const railing = new THREE.Mesh(
          new THREE.BoxGeometry(0.3, 1.2, length),
          bridgeSteelMaterial
        );
        railing.position.set(sx * (width / 2 - 0.2), height + 0.6, 0);
        bridge.add(railing);
      }
      
      bridge.traverse((object) => {
        if (object.isMesh) {
          object.castShadow = true;
          object.receiveShadow = true;
        }
      });
      return bridge;
    }
    
    attempts = 0;
    for (let bridgeCount = 0; bridgeCount < BRIDGE_COUNT && attempts < BRIDGE_COUNT * 40; attempts++) {
      const x = (rand() - 0.5) * (EDGE * 1.5);
      const z = (rand() - 0.5) * (EDGE * 1.5);
      const length = 32 + rand() * 24;
      const width = ROAD_HALF_WIDTH * 2 + 1;
      const height = 6 + rand() * 4;
      
      if (!isFree(x, z, Math.max(length, width) / 2 + 2)) continue;
      if (obstacles.some((o) => Math.hypot(x - o.x, z - o.z) < 40)) continue;
      
      const bridge = buildBridge(length, width, height);
      bridge.position.set(x, 0, z);
      bridge.rotation.y = rand() * Math.PI * 2;
      scene.add(bridge);
      bridgeCount += 1;
    }

    // Overpasses: elevated highway sections creating visual drama and racing challenges
    const overpassSteelMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x505050, 
      metalness: 0.7, 
      roughness: 0.4 
    });
    
    attempts = 0;
    for (let overpassCount = 0; overpassCount < OVERPASS_COUNT && attempts < OVERPASS_COUNT * 40; attempts++) {
      const x = (rand() - 0.5) * (EDGE * 1.5);
      const z = (rand() - 0.5) * (EDGE * 1.5);
      const length = 48 + rand() * 32;
      const width = 12 + rand() * 8;
      const height = 10 + rand() * 6;
      
      if (!isFree(x, z, Math.max(length, width) / 2 + 3)) continue;
      if (obstacles.some((o) => Math.hypot(x - o.x, z - o.z) < 50)) continue;
      
      const overpass = new THREE.Group();
      
      // Main structure: thick concrete-like beam
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(width, 1.2, length),
        overpassSteelMaterial
      );
      beam.position.y = height;
      overpass.add(beam);
      
      // Massive support columns (4 pillars)
      const columnPositions = [
        [-width/3, -length/3],
        [width/3, -length/3],
        [-width/3, length/3],
        [width/3, length/3]
      ];
      for (const [cx, cz] of columnPositions) {
        const column = new THREE.Mesh(
          new THREE.BoxGeometry(2, height - 0.8, 2),
          overpassSteelMaterial
        );
        column.position.set(cx, (height - 0.8) / 2, cz);
        overpass.add(column);
      }
      
      // Top railing for safety
      for (const sz of [-length/2 + 2, length/2 - 2]) {
        const railSegment = new THREE.Mesh(
          new THREE.BoxGeometry(width, 0.4, 0.4),
          overpassSteelMaterial
        );
        railSegment.position.set(0, height + 0.8, sz);
        overpass.add(railSegment);
      }
      
      overpass.traverse((object) => {
        if (object.isMesh) {
          object.castShadow = true;
          object.receiveShadow = true;
        }
      });
      
      overpass.position.set(x, 0, z);
      overpass.rotation.y = rand() * Math.PI * 2;
      scene.add(overpass);
      overpassCount += 1;
    }

    // Car: an extruded side profile with a rounded nose, a glass cabin, lights, and four rimmed wheels.
    // Local y=0 is the ground. The nose points along local -Z. Geometry is shared; only the paint differs per car.
    const glass = new THREE.MeshStandardMaterial({ color: 0x0a1020, metalness: 0.9, roughness: 0.05 });
    const tyre = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
    const rim = new THREE.MeshStandardMaterial({ color: 0xc8ccd4, metalness: 0.9, roughness: 0.3 });
    const lampOn = new THREE.MeshStandardMaterial({ color: 0xfff6d0, emissive: 0xfff0b0, emissiveIntensity: 1.2 });
    const lampOff = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1010, emissiveIntensity: 0.8 });

    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.25, 0.3);
    bodyShape.lineTo(2.25, 0.3);
    bodyShape.quadraticCurveTo(2.5, 0.55, 2.2, 0.85);
    bodyShape.lineTo(-2.2, 0.85);
    bodyShape.quadraticCurveTo(-2.45, 0.55, -2.25, 0.3);
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, { depth: 1.7, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 3 });
    bodyGeo.translate(0, 0, -0.85);
    bodyGeo.rotateY(Math.PI / 2);

    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-1.1, 0.8);
    cabinShape.lineTo(1.0, 0.8);
    cabinShape.lineTo(0.5, 1.32);
    cabinShape.lineTo(-0.75, 1.32);
    cabinShape.closePath();
    const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, { depth: 1.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
    cabinGeo.translate(0, 0, -0.65);
    cabinGeo.rotateY(Math.PI / 2);

    const lampGeo = new THREE.BoxGeometry(0.38, 0.14, 0.05);
    const treadGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.34, 18);
    treadGeo.rotateZ(Math.PI / 2);
    const hubGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.36, 12);
    hubGeo.rotateZ(Math.PI / 2);
    const WHEEL_SPOTS = [[-0.98, -1.0], [0.98, -1.0], [-0.98, 1.0], [0.98, 1.0]];

    function buildCar(color) {
      const car = new THREE.Group();
      const paint = new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.22 });
      car.add(new THREE.Mesh(bodyGeo, paint));
      car.add(new THREE.Mesh(cabinGeo, glass));
      for (const x of [-0.6, 0.6]) {
        const head = new THREE.Mesh(lampGeo, lampOn);
        head.position.set(x, 0.72, -2.26);
        const tail = new THREE.Mesh(lampGeo, lampOff);
        tail.position.set(x, 0.72, 2.26);
        car.add(head, tail);
      }
      for (const [x, z] of WHEEL_SPOTS) {
        const wheel = new THREE.Group();
        wheel.add(new THREE.Mesh(treadGeo, tyre), new THREE.Mesh(hubGeo, rim));
        wheel.position.set(x, 0.36, z);
        car.add(wheel);
      }
      car.traverse((object) => {
        if (object.isMesh) object.castShadow = true;
      });
      return car;
    }

    const car = buildCar(0xff3b6b);
    scene.add(car);

    // Parked cars: solid obstacles in the lots and along the road edge.
    const parkedPaint = (i) => PARKED_COLORS[i % PARKED_COLORS.length];
    let parkedIndex = 0;
    for (const lot of lots) {
      for (const stallX of [-8.5, -5.1, -1.7, 1.7, 5.1, 8.5]) {
        if (rand() < 0.35) continue;
        const parked = buildCar(parkedPaint(parkedIndex++));
        parked.position.set(lot.x + stallX, 0.08, lot.z);
        parked.rotation.y = rand() < 0.5 ? 0 : Math.PI;
        scene.add(parked);
        obstacles.push({ x: lot.x + stallX, z: lot.z, r: 1.6 });
      }
    }
    for (let placed = 0, attempt = 0; placed < PARKED_ROADSIDE && attempt < PARKED_ROADSIDE * 40; attempt++) {
      const s = Math.floor(rand() * SAMPLES);
      const a = roadPoints[s];
      const b = roadPoints[(s + 1) % SAMPLES];
      const len = Math.hypot(b.x - a.x, b.z - a.z) || 1;
      const tx = (b.x - a.x) / len;
      const tz = (b.z - a.z) / len;
      const side = rand() < 0.5 ? 1 : -1;
      const x = a.x - tz * 6 * side;
      const z = a.z + tx * 6 * side;
      if (!isFree(x, z, 1)) continue;
      const parked = buildCar(parkedPaint(parkedIndex++));
      parked.position.set(x, 0.08, z);
      parked.rotation.y = Math.atan2(-tx, -tz) + (rand() < 0.5 ? 0 : Math.PI);
      scene.add(parked);
      obstacles.push({ x, z, r: 1.6 });
      placed += 1;
    }

    // Start on the road at the start line, facing along the loop.
    const state = {
      x: roadPoints[0].x,
      z: roadPoints[0].z,
      heading: Math.atan2(-startTangent.x, -startTangent.z),
      speed: 0,
      ringsTaken: 0,
      lap: 0,
      lapStart: 0,
      bestLap: 0,
      finished: false,
      lastIndex: 0,
      routeProgress: 0,
      onRoad: true,
      damage: 0,
      lastCrashTime: 0
    };

    // Places a car on the loop: `progress` is in road samples, `lateral` is the offset to the left, and `dir` is the driving direction.
    const poseOnLoop = (progress, lateral, dir) => {
      const i = ((Math.floor(progress) % SAMPLES) + SAMPLES) % SAMPLES;
      const a = roadPoints[i];
      const b = roadPoints[(i + 1) % SAMPLES];
      const len = Math.hypot(b.x - a.x, b.z - a.z) || 1;
      const tx = ((b.x - a.x) / len) * dir;
      const tz = ((b.z - a.z) / len) * dir;
      return { x: a.x - tz * lateral, z: a.z + tx * lateral, heading: Math.atan2(-tx, -tz) };
    };

    // AI racers and traffic ignore collisions: they drive their lanes and pass through everything.
    // Racer progress uses the same road-sample units as the player, so race position is a direct comparison.
    const unitsPerSample = roadLength / SAMPLES;
    const laneOffsets = [-1.2, 0, 1.2];
    const racers = [];
    for (let i = 0; i < AI_RACER_COUNT; i++) {
      racers.push({
        car: buildCar(AI_COLORS[i % AI_COLORS.length]),
        progress: -(i + 1) * 14,
        speed: (26 + rand() * 5) / unitsPerSample,
        lane: laneOffsets[i % laneOffsets.length]
      });
    }
    const traffic = [];
    for (let i = 0; i < TRAFFIC_COUNT; i++) {
      traffic.push({
        car: buildCar(PARKED_COLORS[(i + 2) % PARKED_COLORS.length]),
        progress: ((i + 1) * SAMPLES) / (TRAFFIC_COUNT + 1),
        speed: (9 + rand() * 4) / unitsPerSample,
        lane: 2.6,
        dir: -1
      });
    }
    for (const entry of [...racers, ...traffic]) scene.add(entry.car);

    return {
      update(dt, elapsed) {
        const accel = keys.has("KeyW") || keys.has("ArrowUp") ? 22 : keys.has("KeyS") || keys.has("ArrowDown") ? -14 : 0;
        if (state.finished) state.speed = Math.max(0, state.speed - 10 * dt);
        const near = nearestRoad(state.x, state.z);
        state.onRoad = near.distance < ROAD_HALF_WIDTH;
        const maxSpeed = state.onRoad ? 42 : 24;
        const drag = state.onRoad ? 0.4 : 1.2;
        if (!state.finished) state.speed = THREE.MathUtils.clamp(state.speed + accel * dt - state.speed * drag * dt, -8, maxSpeed);

        const steer = (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) - (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0);
        const turnRate = 1.9 * Math.min(1, Math.abs(state.speed) / 12) * Math.sign(state.speed || 1);
        state.heading -= steer * turnRate * dt;

        const forwardX = -Math.sin(state.heading);
        const forwardZ = -Math.cos(state.heading);
        state.x += forwardX * state.speed * dt;
        state.z += forwardZ * state.speed * dt;

        // Trees, rocks, and houses push the car back and scrub its speed.
        for (const obstacle of obstacles) {
          const push = pushOutOfObstacle(obstacle, state.x, state.z);
          if (push) {
            state.x += push.x;
            state.z += push.z;
            const impactSpeed = Math.abs(state.speed);
            state.speed *= 0.4;
            // Accumulate damage based on impact speed
            if (impactSpeed > 10) {
              state.damage += impactSpeed * 0.08;
              state.lastCrashTime = elapsed;
            }
          }
        }
        state.x = THREE.MathUtils.clamp(state.x, -EDGE, EDGE);
        state.z = THREE.MathUtils.clamp(state.z, -EDGE, EDGE);

        // Lap counting uses distance travelled along the loop, so circling near the start line cannot count as a lap.
        const index = nearestRoad(state.x, state.z).index;
        let step = (index - state.lastIndex + SAMPLES) % SAMPLES;
        if (step > SAMPLES / 2) step -= SAMPLES;
        state.routeProgress += step;
        state.lastIndex = index;
        const completed = Math.max(0, Math.floor(state.routeProgress / SAMPLES));
        if (completed > state.lap && !state.finished) {
          state.lap = completed;
          const lapTime = elapsed - state.lapStart;
          state.bestLap = state.bestLap === 0 ? lapTime : Math.min(state.bestLap, lapTime);
          state.lapStart = elapsed;
          if (state.lap >= LAPS) state.finished = true;
        }

        car.position.set(state.x, 0.08, state.z);
        car.rotation.y = state.heading;
        
        // Visual damage effects
        const damageAlpha = Math.min(1, state.damage / 100);
        car.traverse((mesh) => {
          if (mesh.isMesh && mesh.material.color) {
            // Darken the car based on damage
            const originalColor = new THREE.Color(mesh.material.userData.originalColor || mesh.material.color);
            mesh.material.color.copy(originalColor).multiplyScalar(1 - damageAlpha * 0.5);
            // Increase roughness with damage
            if (mesh.material.roughness !== undefined) {
              mesh.material.roughness = Math.min(1, (mesh.material.userData.originalRoughness || mesh.material.roughness) + damageAlpha * 0.3);
            }
          }
        });
        
        // Flash effect on recent crashes
        const flashIntensity = Math.max(0, 1 - (elapsed - state.lastCrashTime) * 2);
        if (flashIntensity > 0) {
          scene.fog.color.setHSL(0, 0, Math.max(0.15, 0.4 - flashIntensity * 0.2));
        } else {
          // Dynamic weather effects based on lap progress
          const weatherCycle = (elapsed * 0.3) % 1; // Weather transitions over time
          const skyColor = weatherCycle < 0.5 
            ? new THREE.Color(0x87ceeb).lerp(new THREE.Color(0x6b7f99), weatherCycle * 2) // Daytime to overcast
            : new THREE.Color(0x6b7f99).lerp(new THREE.Color(0x87ceeb), (weatherCycle - 0.5) * 2); // Back to clear
          scene.fog.color.copy(skyColor);
          scene.background.copy(skyColor);
        }

        for (const racer of racers) {
          racer.progress = Math.min(LAPS * SAMPLES, racer.progress + racer.speed * dt);
          const pose = poseOnLoop(racer.progress, racer.lane, 1);
          racer.car.position.set(pose.x, 0.08, pose.z);
          racer.car.rotation.y = pose.heading;
        }
        for (const vehicle of traffic) {
          vehicle.progress += vehicle.dir * vehicle.speed * dt;
          const pose = poseOnLoop(vehicle.progress, vehicle.lane, vehicle.dir);
          vehicle.car.position.set(pose.x, 0.08, pose.z);
          vehicle.car.rotation.y = pose.heading;
        }
        const position = 1 + racers.filter((racer) => racer.progress > state.routeProgress).length;

        rings.forEach((ring) => {
          ring.mesh.rotation.z += dt * 2;
          if (!ring.taken && ring.mesh.position.distanceTo(car.position) < 3) {
            ring.taken = true;
            ring.mesh.visible = false;
            state.ringsTaken += 1;
          }
        });

        const behind = car.position.clone().add(new THREE.Vector3(Math.sin(state.heading) * 12, 6, Math.cos(state.heading) * 12));
        camera.position.lerp(behind, Math.min(1, dt * 5));
        camera.lookAt(car.position.clone().add(new THREE.Vector3(0, 1, 0)));

        const kmh = Math.round(Math.abs(state.speed) * 9);
        const status = state.finished ? "🏁 FINISHED! YOU WON!" : `Lap ${state.lap + 1}/${LAPS}`;
        const best = state.bestLap ? ` · Best Lap ${state.bestLap.toFixed(1)}s` : "";
        const surface = state.onRoad ? "🛣️ Road" : "🌱 Grass";
        const damageStatus = state.damage > 0 ? ` · 🔧 Damage ${Math.round(state.damage)}%` : "";
        const speedEmoji = kmh > 150 ? "🚀" : kmh > 100 ? "🏎️" : kmh > 50 ? "🚗" : "🐌";
        hud.textContent = `${speedEmoji} Racer 3D · ${status} · 🏁 Pos ${position}/${AI_RACER_COUNT + 1} · 💍 Rings ${state.ringsTaken}/${RING_COUNT} · ${kmh} km/h · ${surface}${damageStatus}${best}`;
      }
    };
  }
};
