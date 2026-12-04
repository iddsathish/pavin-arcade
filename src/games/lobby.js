// A walkable 3D arcade room. Each cabinet launches its game when you press E or click its screen.
const ROOM = 30;
const WALK_SPEED = 7;
const INTERACT_RANGE = 6;

function screenTexture(THREE, title, category) {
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
  ctx.fillText("PRESS E TO PLAY", 256, 250);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function lobbyDefinition(games, onPlay) {
  return {
    title: "Arcade Room",
    create(kit) {
      const { THREE, scene, camera, renderer, keys, hud, addGround } = kit;
      addGround(ROOM * 4, 0x1b1d2e);

      const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x20243a, roughness: 0.9 });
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
      const cabinets = games.map((game, index) => {
        const x = (index - (games.length - 1) / 2) * 9;
        const group = new THREE.Group();
        group.position.set(x, 0, backZ);
        const body = new THREE.Mesh(new THREE.BoxGeometry(3, 4.2, 2), cabinetMaterial);
        body.position.y = 2.1;
        body.castShadow = true;
        const texture = screenTexture(THREE, game.title, game.category);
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

      const avatar = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.5, 1, 4, 10),
        new THREE.MeshStandardMaterial({ color: 0x3b6cff, roughness: 0.6 })
      );
      avatar.position.y = 1.1;
      avatar.castShadow = true;
      scene.add(avatar);

      const player = { x: 0, z: ROOM - 6, heading: Math.PI };
      let ePressed = false;
      let nearest = null;

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onClick = (event) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const meshes = cabinets.flatMap((cabinet) => [cabinet.body, cabinet.screen]);
        const hit = raycaster.intersectObjects(meshes, false)[0];
        if (!hit) return;
        const cabinet = cabinets.find((entry) => entry.body === hit.object || entry.screen === hit.object);
        if (cabinet) launch(cabinet.game);
      };
      renderer.domElement.addEventListener("click", onClick);

      // Launch after the current frame finishes, because launching tears this room down.
      let launched = false;
      function launch(game) {
        if (launched) return;
        launched = true;
        setTimeout(() => onPlay(game), 0);
      }

      return {
        update(dt) {
          let moveX = 0;
          let moveZ = 0;
          if (keys.has("KeyW") || keys.has("ArrowUp")) moveZ -= 1;
          if (keys.has("KeyS") || keys.has("ArrowDown")) moveZ += 1;
          if (keys.has("KeyA") || keys.has("ArrowLeft")) moveX -= 1;
          if (keys.has("KeyD") || keys.has("ArrowRight")) moveX += 1;
          if (moveX || moveZ) {
            const length = Math.hypot(moveX, moveZ);
            moveX /= length;
            moveZ /= length;
            player.x = Math.min(ROOM - 2, Math.max(-ROOM + 2, player.x + moveX * WALK_SPEED * dt));
            player.z = Math.min(ROOM - 2, Math.max(-ROOM + 6, player.z + moveZ * WALK_SPEED * dt));
            player.heading = Math.atan2(-moveX, -moveZ);
          }
          avatar.position.set(player.x, 1.1, player.z);
          avatar.rotation.y = player.heading;

          nearest = null;
          let best = INTERACT_RANGE;
          for (const cabinet of cabinets) {
            const distance = Math.hypot(player.x - cabinet.x, player.z - cabinet.z);
            if (distance < best) {
              best = distance;
              nearest = cabinet;
            }
          }

          const ePress = keys.has("KeyE");
          if (ePress && !ePressed && nearest) launch(nearest.game);
          ePressed = ePress;

          hud.textContent = nearest
            ? `Press E or click the screen to play ${nearest.game.title}`
            : "Walk up to a cabinet · WASD / arrows to move";

          const target = new THREE.Vector3(player.x, 2, player.z);
          camera.position.lerp(new THREE.Vector3(player.x, 7, player.z + 10), Math.min(1, dt * 4));
          camera.lookAt(target.x, 2.5, target.z - 3);
        },
        dispose() {
          renderer.domElement.removeEventListener("click", onClick);
        },
      };
    },
  };
}
