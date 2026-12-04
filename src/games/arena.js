// Arena engine: one 3D arena driven by a config. Each rule-based game is a config object.
// cfg fields: items (count), hazards (count), hazardMode ("chase" | "wander"), hazardSpeed,
// goal (score to win), time (seconds, optional), lives, speed, jump (boolean),
// palette: { floor, player, item, hazard }.
export function createArenaGame(cfg) {
  return {
    ...cfg,
    create(kit) {
      const { THREE, scene, camera, keys, hud } = kit;
      const palette = cfg.palette;
      const half = 26;
      kit.addGround(60, palette.floor);

      const player = new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 24, 16),
        new THREE.MeshStandardMaterial({ color: palette.player, roughness: 0.4 })
      );
      player.castShadow = true;
      scene.add(player);

      const itemGeometry = new THREE.OctahedronGeometry(0.5);
      const itemMaterial = new THREE.MeshStandardMaterial({ color: palette.item, emissive: palette.item, emissiveIntensity: 0.4 });
      const items = [];
      for (let i = 0; i < cfg.items; i++) {
        const mesh = new THREE.Mesh(itemGeometry, itemMaterial);
        scene.add(mesh);
        items.push(mesh);
      }

      const hazardMaterial = new THREE.MeshStandardMaterial({ color: palette.hazard, roughness: 0.6 });
      const hazards = [];
      for (let i = 0; i < cfg.hazards; i++) {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), hazardMaterial);
        mesh.castShadow = true;
        scene.add(mesh);
        hazards.push({ mesh, dir: new THREE.Vector3(Math.random() - 0.5, 0, Math.random() - 0.5).normalize() });
      }

      const state = {};
      const randomSpot = (margin = 0) => new THREE.Vector3(
        (Math.random() * 2 - 1) * (half - margin),
        0,
        (Math.random() * 2 - 1) * (half - margin)
      );

      function reset() {
        player.position.set(0, 0.5, 0);
        state.velocity = new THREE.Vector3();
        state.vy = 0;
        state.score = 0;
        state.lives = cfg.lives ?? 3;
        state.timeLeft = cfg.time ?? Infinity;
        state.hurtTimer = 0;
        state.over = false;
        state.won = false;
        items.forEach((mesh) => {
          mesh.position.copy(randomSpot(2));
          mesh.position.y = 0.8;
        });
        hazards.forEach((hazard) => {
          hazard.mesh.position.copy(randomSpot(6));
          hazard.mesh.position.y = 0.5;
        });
      }
      reset();

      function update(dt) {
        if (state.over) {
          if (keys.has("Space") || keys.has("Enter")) reset();
          return render(dt);
        }
        if (cfg.time) state.timeLeft = Math.max(0, state.timeLeft - dt);

        const input = new THREE.Vector3();
        if (keys.has("KeyW") || keys.has("ArrowUp")) input.z -= 1;
        if (keys.has("KeyS") || keys.has("ArrowDown")) input.z += 1;
        if (keys.has("KeyA") || keys.has("ArrowLeft")) input.x -= 1;
        if (keys.has("KeyD") || keys.has("ArrowRight")) input.x += 1;
        if (input.lengthSq() > 0) input.normalize().multiplyScalar(cfg.speed);
        state.velocity.lerp(input, Math.min(1, dt * 8));
        player.position.x = THREE.MathUtils.clamp(player.position.x + state.velocity.x * dt, -half, half);
        player.position.z = THREE.MathUtils.clamp(player.position.z + state.velocity.z * dt, -half, half);

        if (cfg.jump) {
          const grounded = player.position.y <= 0.5 + 1e-3;
          if (grounded && keys.has("Space")) state.vy = 9;
          state.vy -= 22 * dt;
          player.position.y = Math.max(0.5, player.position.y + state.vy * dt);
        }
        player.rotation.y += dt * (state.velocity.lengthSq() > 0.01 ? 4 : 0);

        items.forEach((mesh) => {
          mesh.rotation.y += dt * 2;
          mesh.position.y = 0.8 + Math.sin(performance.now() / 300 + mesh.id) * 0.15;
          if (mesh.position.distanceTo(player.position) < 1.2) {
            state.score += 1;
            mesh.position.copy(randomSpot(2));
          }
        });

        hazards.forEach((hazard) => {
          const pos = hazard.mesh.position;
          if (cfg.hazardMode === "chase") {
            const toPlayer = player.position.clone().sub(pos).setY(0);
            if (toPlayer.lengthSq() > 0) hazard.dir.copy(toPlayer.normalize());
            pos.addScaledVector(hazard.dir, cfg.hazardSpeed * dt);
          } else {
            pos.addScaledVector(hazard.dir, cfg.hazardSpeed * dt);
            if (Math.abs(pos.x) > half - 2) hazard.dir.x *= -1;
            if (Math.abs(pos.z) > half - 2) hazard.dir.z *= -1;
          }
          hazard.mesh.rotation.y += dt;
          if (state.hurtTimer <= 0 && pos.distanceTo(player.position) < 1.2) {
            state.lives -= 1;
            state.hurtTimer = 1.2;
            state.velocity.copy(player.position).sub(pos).setY(0).normalize().multiplyScalar(10);
          }
        });
        state.hurtTimer = Math.max(0, state.hurtTimer - dt);

        if (cfg.goal && state.score >= cfg.goal) finish(true);
        else if (state.lives <= 0) finish(false);
        else if (cfg.time && state.timeLeft <= 0) finish(state.score >= (cfg.goal ?? 1));
        render(dt);
      }

      function finish(won) {
        state.over = true;
        state.won = won;
      }

      function render(dt) {
        player.visible = state.hurtTimer <= 0 || Math.floor(performance.now() / 80) % 2 === 0;
        const target = player.position.clone().add(new THREE.Vector3(0, 7, 12));
        camera.position.lerp(target, Math.min(1, dt * 4));
        camera.lookAt(player.position);

        const timer = cfg.time ? ` · ${Math.ceil(state.timeLeft)}s` : "";
        const goal = cfg.goal ? ` / ${cfg.goal}` : "";
        let line = `${cfg.title} · Score ${state.score}${goal} · Lives ${state.lives}${timer}`;
        if (state.over) {
          line += state.won ? " · YOU WIN · Space to play again" : " · GAME OVER · Space to retry";
        }
        hud.textContent = line;
      }

      return { update };
    }
  };
}
