import { skyTexture } from "../textures.js";

// Web Craft: a blocky voxel world you can walk, jump, break, and build in.
const WIDTH = 64;
const DEPTH = 64;
const HEIGHT = 24;
const CHUNK = 16;
const REACH = 6;
const HALF_WIDTH = 0.3;
const PLAYER_HEIGHT = 1.8;
const EYE_HEIGHT = 1.6;
const EPS = 0.001;

// Block ids. Index 0 is air. Each entry paints a 16x16 tile per face (top, side, bottom).
const BLOCKS = [
  null,
  { name: "Grass", paint: paintGrass },
  { name: "Dirt", paint: paintDirt },
  { name: "Stone", paint: paintStone },
  { name: "Wood", paint: paintWood },
  { name: "Leaves", paint: paintLeaves },
  { name: "Sand", paint: paintSand },
  { name: "Planks", paint: paintPlanks }
];
const HOTBAR = [1, 2, 3, 4, 5, 6, 7];
const FACE_TOP = 0;
const FACE_SIDE = 1;
const FACE_BOTTOM = 2;
const ATLAS_COLS = 8;
const ATLAS_ROWS = 3;

// Each face: outward normal, four corners (unit cube), and its shade.
const FACES = [
  { n: [0, 1, 0], kind: FACE_TOP, shade: 1, c: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]] },
  { n: [0, -1, 0], kind: FACE_BOTTOM, shade: 0.55, c: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] },
  { n: [1, 0, 0], kind: FACE_SIDE, shade: 0.8, c: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]] },
  { n: [-1, 0, 0], kind: FACE_SIDE, shade: 0.8, c: [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 0, 0]] },
  { n: [0, 0, 1], kind: FACE_SIDE, shade: 0.9, c: [[1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]] },
  { n: [0, 0, -1], kind: FACE_SIDE, shade: 0.9, c: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]] }
];

// Small seeded random so every tile looks the same on each load.
function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shade(base, amount, rand) {
  const d = (rand() - 0.5) * amount;
  return [base[0] + d, base[1] + d, base[2] + d];
}

function paintGrass(x, y, face, rand) {
  if (face === FACE_TOP) return shade([95, 168, 58], 40, rand);
  if (face === FACE_BOTTOM) return shade([134, 96, 60], 30, rand);
  return y < 4 ? shade([88, 160, 54], 40, rand) : shade([134, 96, 60], 30, rand);
}

function paintDirt(x, y, face, rand) {
  return shade([134, 96, 60], 34, rand);
}

function paintStone(x, y, face, rand) {
  return rand() < 0.08 ? shade([96, 96, 102], 20, rand) : shade([128, 128, 134], 36, rand);
}

function paintWood(x, y, face, rand) {
  if (face === FACE_TOP) {
    const ring = Math.floor(Math.hypot(x - 7.5, y - 7.5) * 1.5) % 2;
    return ring ? shade([176, 132, 78], 16, rand) : shade([150, 108, 60], 16, rand);
  }
  return x % 4 === 0 ? shade([80, 56, 34], 14, rand) : shade([110, 78, 46], 18, rand);
}

function paintLeaves(x, y, face, rand) {
  if (rand() < 0.12) return [30, 80, 26];
  return shade([48, 120, 40], 50, rand);
}

function paintSand(x, y, face, rand) {
  return shade([226, 206, 140], 24, rand);
}

function paintPlanks(x, y, face, rand) {
  if (y % 4 === 3) return [120, 88, 52];
  if (x % 8 === 0) return shade([140, 102, 60], 10, rand);
  return shade([176, 134, 84], 20, rand);
}

function blockColor(id) {
  const [r, g, b] = BLOCKS[id].paint(4, 4, FACE_SIDE, seeded(id * 31 + 7));
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}

// One texture atlas holds every face of every block, so the whole world uses a single material.
function buildAtlas(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = ATLAS_COLS * 16;
  canvas.height = ATLAS_ROWS * 16;
  const ctx = canvas.getContext("2d");
  for (let id = 1; id < BLOCKS.length; id++) {
    for (let face = 0; face < 3; face++) {
      const tile = (id - 1) * 3 + face;
      const ox = (tile % ATLAS_COLS) * 16;
      const oy = Math.floor(tile / ATLAS_COLS) * 16;
      const rand = seeded(tile * 9973 + 1);
      for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
          const [r, g, b] = BLOCKS[id].paint(x, y, face, rand);
          ctx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
          ctx.fillRect(ox + x, oy + y, 1, 1);
        }
      }
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  return texture;
}

function terrainHeight(x, z) {
  const h = 9 + 3.2 * Math.sin(x * 0.19) * Math.cos(z * 0.15) + 2 * Math.sin((x + z) * 0.31) + 1.2 * Math.cos(x * 0.5 - z * 0.4);
  return Math.min(HEIGHT - 6, Math.max(4, Math.round(h)));
}

function treeChance(x, z) {
  const v = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export const webcraft = {
  id: "web-craft",
  title: "Web Craft",
  category: "Creative",
  tag: "A blocky voxel world. Break, build, and explore with the mouse.",
  create(kit) {
    const { THREE, scene, camera, renderer, keys, hud } = kit;
    const canvas = renderer.domElement;
    const host = canvas.parentElement;

    scene.background?.dispose?.();
    scene.background = skyTexture(THREE, 0x2f6fd6, 0x9fd3ff, 0xdff3ff);
    scene.fog = new THREE.Fog(0xbfe3ff, 70, 170);
    camera.fov = 70;
    camera.updateProjectionMatrix();
    camera.rotation.order = "YXZ";

    const atlas = buildAtlas(THREE);
    const material = new THREE.MeshLambertMaterial({ map: atlas, vertexColors: true });

    const blocks = new Uint8Array(WIDTH * HEIGHT * DEPTH);
    const index = (x, y, z) => x + WIDTH * (y + HEIGHT * z);
    const inside = (x, y, z) => x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT && z >= 0 && z < DEPTH;

    // Rendering lookup: anything outside the world reads as air, so the outer edge stays visible.
    const get = (x, y, z) => (inside(x, y, z) ? blocks[index(x, y, z)] : 0);
    // Collision lookup: the world is walled in, and the sky above is open.
    const isSolid = (x, y, z) => {
      if (x < 0 || x >= WIDTH || z < 0 || z >= DEPTH || y < 0) return true;
      if (y >= HEIGHT) return false;
      return blocks[index(x, y, z)] !== 0;
    };

    for (let z = 0; z < DEPTH; z++) {
      for (let x = 0; x < WIDTH; x++) {
        const h = terrainHeight(x, z);
        const sand = h <= 6;
        for (let y = 0; y < h; y++) {
          let id = 3;
          if (y === h - 1) id = sand ? 6 : 1;
          else if (y >= h - 4) id = sand ? 6 : 2;
          blocks[index(x, y, z)] = id;
        }
      }
    }
    for (let z = 3; z < DEPTH - 3; z++) {
      for (let x = 3; x < WIDTH - 3; x++) {
        const h = terrainHeight(x, z);
        if (h <= 6 || h + 7 >= HEIGHT || treeChance(x, z) < 0.975) continue;
        for (let dy = 0; dy < 4; dy++) blocks[index(x, h + dy, z)] = 4;
        for (let dy = 2; dy <= 5; dy++) {
          const radius = dy >= 4 ? 1 : 2;
          for (let dz = -radius; dz <= radius; dz++) {
            for (let dx = -radius; dx <= radius; dx++) {
              if (Math.abs(dx) === radius && Math.abs(dz) === radius && dy < 4) continue;
              const i = index(x + dx, h + dy, z + dz);
              if (blocks[i] === 0) blocks[i] = 5;
            }
          }
        }
      }
    }

    const chunkMeshes = new Map();
    const chunkKey = (cx, cz) => `${cx},${cz}`;

    function buildChunk(cx, cz) {
      const positions = [];
      const normals = [];
      const uvs = [];
      const colors = [];
      const indices = [];
      const x0 = cx * CHUNK;
      const z0 = cz * CHUNK;
      const insetU = 0.002;
      const insetV = 0.002;

      for (let y = 0; y < HEIGHT; y++) {
        for (let lz = 0; lz < CHUNK; lz++) {
          for (let lx = 0; lx < CHUNK; lx++) {
            const x = x0 + lx;
            const z = z0 + lz;
            const id = get(x, y, z);
            if (!id) continue;
            for (const face of FACES) {
              if (get(x + face.n[0], y + face.n[1], z + face.n[2])) continue;
              const tile = (id - 1) * 3 + face.kind;
              const col = tile % ATLAS_COLS;
              const row = Math.floor(tile / ATLAS_COLS);
              const base = positions.length / 3;
              for (const [cxo, cyo, czo] of face.c) {
                positions.push(x + cxo, y + cyo, z + czo);
                normals.push(face.n[0], face.n[1], face.n[2]);
                // Texture coordinates follow the face plane so sides show the right way up.
                const a = face.n[1] !== 0 ? cxo : face.n[0] !== 0 ? czo : cxo;
                const b = face.n[1] !== 0 ? czo : cyo;
                const u0 = col / ATLAS_COLS + insetU;
                const v0 = 1 - (row + 1) / ATLAS_ROWS + insetV;
                uvs.push(u0 + a * (1 / ATLAS_COLS - 2 * insetU), v0 + b * (1 / ATLAS_ROWS - 2 * insetV));
                colors.push(face.shade, face.shade, face.shade);
              }
              indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
            }
          }
        }
      }

      const old = chunkMeshes.get(chunkKey(cx, cz));
      if (old) {
        scene.remove(old);
        old.geometry.dispose();
        chunkMeshes.delete(chunkKey(cx, cz));
      }
      if (!indices.length) return;
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
      geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      geometry.setIndex(indices);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      chunkMeshes.set(chunkKey(cx, cz), mesh);
    }

    const chunksX = WIDTH / CHUNK;
    const chunksZ = DEPTH / CHUNK;
    for (let cz = 0; cz < chunksZ; cz++) for (let cx = 0; cx < chunksX; cx++) buildChunk(cx, cz);

    function setBlock(x, y, z, id) {
      blocks[index(x, y, z)] = id;
      const cx = Math.floor(x / CHUNK);
      const cz = Math.floor(z / CHUNK);
      const dirty = new Set([chunkKey(cx, cz)]);
      const lx = x % CHUNK;
      const lz = z % CHUNK;
      if (lx === 0 && cx > 0) dirty.add(chunkKey(cx - 1, cz));
      if (lx === CHUNK - 1 && cx < chunksX - 1) dirty.add(chunkKey(cx + 1, cz));
      if (lz === 0 && cz > 0) dirty.add(chunkKey(cx, cz - 1));
      if (lz === CHUNK - 1 && cz < chunksZ - 1) dirty.add(chunkKey(cx, cz + 1));
      for (const key of dirty) {
        const [dx, dz] = key.split(",").map(Number);
        buildChunk(dx, dz);
      }
    }

    // Spawn on top of the centre column.
    const spawnX = WIDTH / 2 + 0.5;
    const spawnZ = DEPTH / 2 + 0.5;
    let spawnY = HEIGHT - 1;
    while (spawnY > 0 && !isSolid(Math.floor(spawnX), spawnY, Math.floor(spawnZ))) spawnY -= 1;

    const player = { x: spawnX, y: spawnY + 1, z: spawnZ };
    let velocityY = 0;
    let onGround = false;
    let yaw = 0;
    let pitch = -0.25;
    let selected = 0;
    let placed = 0;
    let broken = 0;

    function collides(x, y, z) {
      const minX = Math.floor(x - HALF_WIDTH + EPS);
      const maxX = Math.floor(x + HALF_WIDTH - EPS);
      const minY = Math.floor(y + EPS);
      const maxY = Math.floor(y + PLAYER_HEIGHT - EPS);
      const minZ = Math.floor(z - HALF_WIDTH + EPS);
      const maxZ = Math.floor(z + HALF_WIDTH - EPS);
      for (let iy = minY; iy <= maxY; iy++) {
        for (let iz = minZ; iz <= maxZ; iz++) {
          for (let ix = minX; ix <= maxX; ix++) {
            if (isSolid(ix, iy, iz)) return true;
          }
        }
      }
      return false;
    }

    // Moves one axis in small steps so fast movement cannot tunnel through blocks.
    function moveAxis(axis, distance) {
      const steps = Math.max(1, Math.ceil(Math.abs(distance) / 0.08));
      const step = distance / steps;
      for (let i = 0; i < steps; i++) {
        player[axis] += step;
        if (collides(player.x, player.y, player.z)) {
          player[axis] -= step;
          if (axis === "y") {
            if (step < 0) onGround = true;
            velocityY = 0;
          }
          return;
        }
      }
    }

    // Amanatides-Woo voxel traversal. Returns the first solid block and the face the ray entered through.
    function raycast(origin, direction, maxDistance) {
      let x = Math.floor(origin.x);
      let y = Math.floor(origin.y);
      let z = Math.floor(origin.z);
      const stepX = Math.sign(direction.x);
      const stepY = Math.sign(direction.y);
      const stepZ = Math.sign(direction.z);
      const deltaX = direction.x === 0 ? Infinity : Math.abs(1 / direction.x);
      const deltaY = direction.y === 0 ? Infinity : Math.abs(1 / direction.y);
      const deltaZ = direction.z === 0 ? Infinity : Math.abs(1 / direction.z);
      let maxX = stepX > 0 ? (x + 1 - origin.x) * deltaX : (origin.x - x) * deltaX;
      let maxY = stepY > 0 ? (y + 1 - origin.y) * deltaY : (origin.y - y) * deltaY;
      let maxZ = stepZ > 0 ? (z + 1 - origin.z) * deltaZ : (origin.z - z) * deltaZ;
      let normal = [0, 0, 0];
      let t = 0;

      while (t <= maxDistance) {
        if (inside(x, y, z) && blocks[index(x, y, z)] !== 0) {
          return { x, y, z, normal, distance: t };
        }
        if (maxX < maxY && maxX < maxZ) {
          t = maxX;
          maxX += deltaX;
          x += stepX;
          normal = [-stepX, 0, 0];
        } else if (maxY < maxZ) {
          t = maxY;
          maxY += deltaY;
          y += stepY;
          normal = [0, -stepY, 0];
        } else {
          t = maxZ;
          maxZ += deltaZ;
          z += stepZ;
          normal = [0, 0, -stepZ];
        }
      }
      return null;
    }

    const eye = new THREE.Vector3();
    const direction = new THREE.Vector3();
    const outline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.01, 1.01, 1.01)),
      new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.7 })
    );
    outline.visible = false;
    scene.add(outline);
    let target = null;

    const crosshair = document.createElement("div");
    crosshair.textContent = "+";
    crosshair.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;font:700 22px/1 system-ui;text-shadow:0 0 3px #000;pointer-events:none;";

    const hint = document.createElement("div");
    hint.textContent = "Click to play · WASD move · Space jump · Left click break · Right click place · 1-7 or wheel pick block · Esc pause";
    hint.style.cssText = "position:absolute;left:50%;top:18%;transform:translateX(-50%);padding:8px 14px;border-radius:8px;background:rgba(3,4,10,0.75);color:#e8ecff;font:500 14px system-ui;pointer-events:none;white-space:nowrap;";

    const hotbar = document.createElement("div");
    hotbar.style.cssText = "position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;gap:6px;pointer-events:none;";
    const slots = HOTBAR.map((id, i) => {
      const slot = document.createElement("div");
      slot.style.cssText = `width:52px;height:52px;border-radius:8px;border:2px solid #1e2857;background:${blockColor(id)};display:flex;align-items:flex-end;justify-content:center;font:700 12px system-ui;color:#fff;text-shadow:0 0 3px #000;padding-bottom:3px;box-sizing:border-box;`;
      slot.textContent = `${i + 1} ${BLOCKS[id].name}`;
      hotbar.append(slot);
      return slot;
    });
    function refreshHotbar() {
      slots.forEach((slot, i) => {
        slot.style.borderColor = i === selected ? "#ffd23f" : "#1e2857";
        slot.style.transform = i === selected ? "scale(1.12)" : "scale(1)";
      });
    }
    host.append(crosshair, hint, hotbar);
    refreshHotbar();

    const locked = () => document.pointerLockElement === canvas;

    const onMouseDown = (event) => {
      if (!locked()) {
        const request = canvas.requestPointerLock();
        request?.catch?.(() => {});
        return;
      }
      if (!target) return;
      if (event.button === 0) {
        setBlock(target.x, target.y, target.z, 0);
        broken += 1;
      } else if (event.button === 2) {
        const tx = target.x + target.normal[0];
        const ty = target.y + target.normal[1];
        const tz = target.z + target.normal[2];
        const overlapsPlayer =
          player.x + HALF_WIDTH > tx && player.x - HALF_WIDTH < tx + 1 &&
          player.y + PLAYER_HEIGHT > ty && player.y < ty + 1 &&
          player.z + HALF_WIDTH > tz && player.z - HALF_WIDTH < tz + 1;
        if (inside(tx, ty, tz) && blocks[index(tx, ty, tz)] === 0 && !overlapsPlayer) {
          setBlock(tx, ty, tz, HOTBAR[selected]);
          placed += 1;
        }
      }
    };
    const onMouseMove = (event) => {
      if (!locked()) return;
      yaw -= event.movementX * 0.0022;
      pitch = Math.max(-1.5, Math.min(1.5, pitch - event.movementY * 0.0022));
    };
    const onWheel = (event) => {
      selected = (selected + (event.deltaY > 0 ? 1 : -1) + HOTBAR.length) % HOTBAR.length;
      refreshHotbar();
    };
    const onKeyDown = (event) => {
      const digit = Number(event.code.replace("Digit", ""));
      if (digit >= 1 && digit <= HOTBAR.length) {
        selected = digit - 1;
        refreshHotbar();
      }
    };
    const onContextMenu = (event) => event.preventDefault();

    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("mousemove", onMouseMove);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return {
      update(dt) {
        const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
        const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
        const move = new THREE.Vector3();
        if (keys.has("KeyW") || keys.has("ArrowUp")) move.add(forward);
        if (keys.has("KeyS") || keys.has("ArrowDown")) move.sub(forward);
        if (keys.has("KeyD") || keys.has("ArrowRight")) move.add(right);
        if (keys.has("KeyA") || keys.has("ArrowLeft")) move.sub(right);
        if (move.lengthSq() > 0) move.normalize();
        const speed = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 7 : 4.6;

        velocityY = Math.max(-40, velocityY - 28 * dt);
        if (keys.has("Space") && onGround) {
          velocityY = 8.6;
          onGround = false;
        }
        onGround = false;
        moveAxis("x", move.x * speed * dt);
        moveAxis("z", move.z * speed * dt);
        moveAxis("y", velocityY * dt);

        eye.set(player.x, player.y + EYE_HEIGHT, player.z);
        camera.position.copy(eye);
        camera.rotation.set(pitch, yaw, 0);
        camera.getWorldDirection(direction);
        target = raycast(eye, direction, REACH);
        if (target) {
          outline.visible = true;
          outline.position.set(target.x + 0.5, target.y + 0.5, target.z + 0.5);
        } else {
          outline.visible = false;
        }
        crosshair.style.color = target ? "#ffd23f" : "#fff";
        hint.style.display = locked() ? "none" : "block";
        hud.textContent = `Web Craft · ${BLOCKS[HOTBAR[selected]].name} · Placed ${placed} · Broken ${broken}`;
      },
      dispose() {
        canvas.removeEventListener("mousedown", onMouseDown);
        canvas.removeEventListener("contextmenu", onContextMenu);
        document.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("keydown", onKeyDown);
        if (locked()) document.exitPointerLock();
        crosshair.remove();
        hint.remove();
        hotbar.remove();
        for (const mesh of chunkMeshes.values()) mesh.geometry.dispose();
        chunkMeshes.clear();
        outline.geometry.dispose();
        outline.material.dispose();
        atlas.dispose();
        material.dispose();
      }
    };
  }
};
