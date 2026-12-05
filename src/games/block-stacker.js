// Block stacker: a slab slides back and forth. Drop it on the tower and the overhang is sliced off.
// Miss the stack entirely and the tower topples.
const LAYER_HEIGHT = 0.5;
const START_SIZE = 4;
const BASE_SPEED = 2.6;
const SLIDE_RANGE = 5;

export const blockStacker = {
  id: "block-stacker",
  title: "Block Stacker",
  category: "Puzzle",
  tag: "Press Space to drop each sliding block onto the tower. Hanging over the edge gets sliced off. Miss the tower completely and the run ends. Stack as high as you can.",
  create(kit) {
    const { THREE, scene, camera, keys, hud, addGround } = kit;
    addGround(60, 0x0a1220);

    const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
    const layers = [];
    const falling = [];
    let top;
    let moving;
    let axis;
    let state;
    let score;
    let elapsed = 0;
    let cameraY = 0;
    let restartReady = false;
    let spawnTime = 0;

    const colorFor = (index) => new THREE.Color().setHSL((index * 0.07) % 1, 0.7, 0.55);

    const makeMesh = (x, y, z, w, d, index) => {
      const material = new THREE.MeshStandardMaterial({
        color: colorFor(index),
        emissive: colorFor(index),
        emissiveIntensity: 0.12,
        roughness: 0.35,
        metalness: 0.2
      });
      const mesh = new THREE.Mesh(boxGeometry, material);
      mesh.scale.set(w, LAYER_HEIGHT, d);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      return mesh;
    };

    const clearScene = () => {
      const meshes = [...layers.map((layer) => layer.mesh), ...falling.map((piece) => piece.mesh)];
      if (moving) meshes.push(moving.mesh);
      for (const mesh of meshes) {
        scene.remove(mesh);
        mesh.material.dispose();
      }
      layers.length = 0;
      falling.length = 0;
    };

    const spawnMoving = () => {
      const index = layers.length;
      const layerY = (index + 1) * LAYER_HEIGHT;
      axis = index % 2 === 0 ? "x" : "z";
      const mesh = makeMesh(top.x, layerY, top.z, top.w, top.d, index);
      moving = { mesh, y: layerY, index };
      spawnTime = elapsed;
    };

    const reset = () => {
      clearScene();
      const base = { x: 0, z: 0, w: START_SIZE, d: START_SIZE };
      top = base;
      layers.push({ mesh: makeMesh(0, 0, 0, START_SIZE, START_SIZE, 0), y: 0 });
      score = 0;
      state = "playing";
      spawnMoving();
    };

    const prev = { Space: false };

    reset();

    return {
      dispose() {
        boxGeometry.dispose();
      },
      update(dt) {
        elapsed += dt;
        const space = keys.has("Space");
        const pressed = space && !prev.Space;
        prev.Space = space;

        if (state === "over") {
          if (!space) restartReady = true;
          else if (restartReady) {
            restartReady = false;
            reset();
          }
        } else {
          const speed = BASE_SPEED + Math.min(3, score * 0.08);
          const offset = Math.sin((elapsed - spawnTime) * speed) * SLIDE_RANGE;
          if (axis === "x") {
            moving.mesh.position.x = top.x + offset;
            moving.mesh.position.z = top.z;
          } else {
            moving.mesh.position.z = top.z + offset;
            moving.mesh.position.x = top.x;
          }

          if (pressed) {
            const movingX = moving.mesh.position.x;
            const movingZ = moving.mesh.position.z;
            const size = axis === "x" ? top.w : top.d;
            const start = Math.max(
              (axis === "x" ? top.x : top.z) - size / 2,
              (axis === "x" ? movingX : movingZ) - size / 2
            );
            const end = Math.min(
              (axis === "x" ? top.x : top.z) + size / 2,
              (axis === "x" ? movingX : movingZ) + size / 2
            );
            const overlap = end - start;

            if (overlap <= 0.05) {
              // Missed the tower entirely: the slab falls away and the run is over.
              falling.push({ mesh: moving.mesh, vy: 0 });
              state = "over";
              restartReady = false;
            } else {
              const center = (start + end) / 2;
              const cut = size - overlap;
              const placed = {
                x: axis === "x" ? center : top.x,
                z: axis === "z" ? center : top.z,
                w: axis === "x" ? overlap : top.w,
                d: axis === "z" ? overlap : top.d
              };
              // Snap the slab to its trimmed size and place it on the tower.
              moving.mesh.position.set(placed.x, moving.y, placed.z);
              moving.mesh.scale.set(placed.w, LAYER_HEIGHT, placed.d);
              layers.push({ mesh: moving.mesh, y: moving.y });
              if (cut > 0.01) {
                // Drop the sliced-off overhang so it visibly falls away.
                const sliceX = axis === "x" ? movingX + (movingX > top.x ? size / 2 - cut / 2 : -(size / 2 - cut / 2)) : top.x;
                const sliceZ = axis === "z" ? movingZ + (movingZ > top.z ? size / 2 - cut / 2 : -(size / 2 - cut / 2)) : top.z;
                const sliceMesh = makeMesh(sliceX, moving.y, sliceZ, axis === "x" ? cut : top.w, axis === "z" ? cut : top.d, moving.index);
                falling.push({ mesh: sliceMesh, vy: 0 });
              }
              top = placed;
              score += 1;
              spawnMoving();
            }
          }
        }

        for (const piece of [...falling]) {
          piece.vy -= 22 * dt;
          piece.mesh.position.y += piece.vy * dt;
          piece.mesh.rotation.x += dt * 2;
          if (piece.mesh.position.y < -30) {
            scene.remove(piece.mesh);
            falling.splice(falling.indexOf(piece), 1);
          }
        }

        const targetY = Math.max(0, (layers.length - 1) * LAYER_HEIGHT);
        cameraY += (targetY - cameraY) * Math.min(1, dt * 4);
        camera.position.set(11, cameraY + 9, 14);
        camera.lookAt(0, cameraY + 1, 0);

        hud.textContent = state === "over"
          ? `Tower fell · Height ${score} · Press Space to stack again`
          : `Height ${score} · Press Space to drop`;
      }
    };
  }
};
