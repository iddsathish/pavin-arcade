// Pooled debris for broken lab items and cracked glass. burst() flings pieces that bounce on the floor and fade out.
export function createDebris(THREE, scene) {
  const POOL_SIZE = 180;
  const GRAVITY = 14;
  const FADE_SECONDS = 0.6;
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const pieces = Array.from({ length: POOL_SIZE }, () => {
    const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, transparent: true, opacity: 0 });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, material, alive: 0, life: 0, vx: 0, vy: 0, vz: 0, spin: [0, 0, 0], size: 0.1 };
  });
  let cursor = 0;

  return {
    burst(position, { colors = [0xffffff], count = 12, speed = 4, size = 0.12, lift = 3, life = 2.5 } = {}) {
      for (let i = 0; i < count; i += 1) {
        const piece = pieces[cursor];
        cursor = (cursor + 1) % POOL_SIZE;
        const angle = Math.random() * Math.PI * 2;
        const force = speed * (0.4 + Math.random() * 0.6);
        piece.alive = life * (0.7 + Math.random() * 0.3);
        piece.life = piece.alive;
        piece.vx = Math.cos(angle) * force;
        piece.vz = Math.sin(angle) * force;
        piece.vy = lift * (0.5 + Math.random());
        piece.spin = [Math.random() * 12 - 6, Math.random() * 12 - 6, Math.random() * 12 - 6];
        piece.size = size * (0.5 + Math.random());
        piece.material.color.setHex(colors[i % colors.length]);
        piece.mesh.position.set(position.x, position.y, position.z);
        piece.mesh.scale.setScalar(piece.size);
        piece.mesh.visible = true;
      }
    },
    update(dt) {
      for (const piece of pieces) {
        if (piece.alive <= 0) continue;
        piece.alive -= dt;
        piece.vy -= GRAVITY * dt;
        const { mesh } = piece;
        mesh.position.x += piece.vx * dt;
        mesh.position.y += piece.vy * dt;
        mesh.position.z += piece.vz * dt;
        if (mesh.position.y < piece.size / 2) {
          mesh.position.y = piece.size / 2;
          piece.vy = Math.abs(piece.vy) * 0.35;
          piece.vx *= 0.6;
          piece.vz *= 0.6;
        }
        mesh.rotation.x += piece.spin[0] * dt;
        mesh.rotation.y += piece.spin[1] * dt;
        mesh.rotation.z += piece.spin[2] * dt;
        piece.material.opacity = Math.min(1, piece.alive / FADE_SECONDS);
        if (piece.alive <= 0) mesh.visible = false;
      }
    },
    dispose() {
      for (const piece of pieces) {
        scene.remove(piece.mesh);
        piece.material.dispose();
      }
      geometry.dispose();
    },
  };
}
