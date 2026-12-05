// Snake on a glowing grid, viewed from above. Eat the orbs, grow longer, and avoid walls and yourself.
const SIZE = 20;
const STEP = 0.11;
const DIRS = {
  ArrowUp: [0, -1], KeyW: [0, -1],
  ArrowDown: [0, 1], KeyS: [0, 1],
  ArrowLeft: [-1, 0], KeyA: [-1, 0],
  ArrowRight: [1, 0], KeyD: [1, 0]
};

export const snake = {
  id: "snake",
  title: "Snake",
  category: "Classic",
  tag: "Steer with arrow keys or WASD. Eat the glowing orbs to grow. Hitting a wall or your own tail ends the run. Space starts a new run.",
  create(kit) {
    const { THREE, scene, camera, keys, hud, addGround } = kit;
    addGround(SIZE + 6, 0x0b1a2e);
    camera.position.set(0, 26, 10);
    camera.lookAt(0, 0, 0);

    const grid = new THREE.GridHelper(SIZE, SIZE, 0x2a6ea8, 0x123050);
    grid.position.y = 0.02;
    scene.add(grid);

    const bodyGeometry = new THREE.BoxGeometry(0.92, 0.6, 0.92);
    const headMaterial = new THREE.MeshStandardMaterial({ color: 0x7dffb2, emissive: 0x1a8a4a, roughness: 0.3 });
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x2fd27a, emissive: 0x0d4a28, roughness: 0.4 });
    const foodMaterial = new THREE.MeshStandardMaterial({ color: 0xffb347, emissive: 0xff7a00, emissiveIntensity: 1.2 });
    const food = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 14), foodMaterial);
    scene.add(food);

    const meshes = [];
    const half = SIZE / 2;
    let body;
    let dir;
    let pendingDir;
    let foodCell;
    let score;
    let timer;
    let state;
    const prev = {};
    const edge = (code) => {
      const down = keys.has(code);
      const fired = down && !prev[code];
      prev[code] = down;
      return fired;
    };

    const placeFood = () => {
      let cell;
      do {
        cell = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) };
      } while (body.some((part) => part.x === cell.x && part.y === cell.y));
      foodCell = cell;
    };

    const reset = () => {
      body = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
      dir = [1, 0];
      pendingDir = dir;
      score = 0;
      timer = 0;
      state = "ready";
      placeFood();
    };

    const toWorld = (cell) => new THREE.Vector3(cell.x - half + 0.5, 0.4, cell.y - half + 0.5);

    const sync = () => {
      while (meshes.length < body.length) {
        const mesh = new THREE.Mesh(bodyGeometry, bodyMaterial);
        scene.add(mesh);
        meshes.push(mesh);
      }
      meshes.forEach((mesh, index) => {
        if (index >= body.length) {
          mesh.visible = false;
          return;
        }
        mesh.visible = true;
        mesh.position.copy(toWorld(body[index]));
        mesh.material = index === 0 ? headMaterial : bodyMaterial;
      });
      food.position.copy(toWorld(foodCell)).setY(0.5);
    };

    const step = () => {
      dir = pendingDir;
      const head = { x: body[0].x + dir[0], y: body[0].y + dir[1] };
      const hitWall = head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE;
      const hitSelf = body.some((part) => part.x === head.x && part.y === head.y);
      if (hitWall || hitSelf) {
        state = "over";
        return;
      }
      body.unshift(head);
      if (head.x === foodCell.x && head.y === foodCell.y) {
        score += 1;
        placeFood();
      } else {
        body.pop();
      }
    };

    reset();
    sync();
    // Only the first direction press starts movement, so the snake never runs into a wall unprompted.

    return {
      update(dt) {
        if (edge("Space") && state === "over") reset();
        if (state === "ready" || state === "playing") {
          for (const code of Object.keys(DIRS)) {
            if (!edge(code)) continue;
            const [dx, dy] = DIRS[code];
            // Ignore reversing straight into your own body.
            if (dx === -pendingDir[0] && dy === -pendingDir[1]) continue;
            pendingDir = [dx, dy];
            if (state === "ready") state = "playing";
          }
        } else {
          for (const code of Object.keys(DIRS)) edge(code);
        }
        if (state === "playing") {
          timer += dt;
          while (timer >= STEP && state === "playing") {
            timer -= STEP;
            step();
          }
        }
        sync();
        foodMaterial.emissiveIntensity = 0.9 + Math.sin(performance.now() / 180) * 0.4;
        hud.textContent = state === "over"
          ? `Game over · Score ${score} · Press Space to play again`
          : state === "ready"
            ? "Press an arrow key or WASD to start"
            : `Score ${score} · Length ${body.length}`;
      }
    };
  }
};
