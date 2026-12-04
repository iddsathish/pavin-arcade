// Grid pathfinding for robots in the arcade room. Obstacles are axis-aligned boxes in world units.
export function buildNavGrid(half, obstacles, margin) {
  const size = half * 2;
  const blocked = new Uint8Array(size * size);
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const x = -half + 0.5 + i;
      const z = -half + 0.5 + j;
      const hit = obstacles.some(
        (box) =>
          x >= box.minX - margin &&
          x <= box.maxX + margin &&
          z >= box.minZ - margin &&
          z <= box.maxZ + margin
      );
      blocked[j * size + i] = hit ? 1 : 0;
    }
  }
  return { half, size, blocked };
}

// True when a circle of `radius` centred at (x, z) overlaps any solid box.
export function blockedBy(solids, x, z, radius) {
  return solids.some(
    (box) =>
      x + radius > box.minX && x - radius < box.maxX && z + radius > box.minZ && z - radius < box.maxZ
  );
}

export function isWalkable(grid, x, z) {
  const i = Math.floor(x + grid.half);
  const j = Math.floor(z + grid.half);
  if (i < 0 || j < 0 || i >= grid.size || j >= grid.size) return false;
  return grid.blocked[j * grid.size + i] === 0;
}

// A* over 8-connected cells. Returns world-space cell centers from start to goal, or null.
export function findPath(grid, from, to) {
  const { half, size, blocked } = grid;
  const toIndex = (x, z) => {
    const i = Math.min(size - 1, Math.max(0, Math.floor(x + half)));
    const j = Math.min(size - 1, Math.max(0, Math.floor(z + half)));
    return j * size + i;
  };
  const start = toIndex(from.x, from.z);
  const goal = toIndex(to.x, to.z);
  if (blocked[goal]) return null;

  const cost = new Float64Array(size * size).fill(Infinity);
  const cameFrom = new Int32Array(size * size).fill(-1);
  const open = new Set([start]);
  cost[start] = 0;
  const heuristic = (index) => {
    const dx = (index % size) - (goal % size);
    const dz = Math.floor(index / size) - Math.floor(goal / size);
    return Math.hypot(dx, dz);
  };
  const neighbours = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

  while (open.size > 0) {
    let current = -1;
    let best = Infinity;
    for (const index of open) {
      const score = cost[index] + heuristic(index);
      if (score < best) {
        best = score;
        current = index;
      }
    }
    if (current === goal) {
      const path = [];
      for (let node = goal; node !== start; node = cameFrom[node]) {
        const i = node % size;
        const j = Math.floor(node / size);
        path.push({ x: -half + 0.5 + i, z: -half + 0.5 + j });
      }
      return path.reverse();
    }
    open.delete(current);
    const ci = current % size;
    const cj = Math.floor(current / size);
    for (const [di, dj] of neighbours) {
      const ni = ci + di;
      const nj = cj + dj;
      if (ni < 0 || nj < 0 || ni >= size || nj >= size) continue;
      const next = nj * size + ni;
      if (blocked[next]) continue;
      // Diagonal steps must not cut the corner of a blocked cell.
      if (di && dj && (blocked[cj * size + ni] || blocked[nj * size + ci])) continue;
      const step = di && dj ? Math.SQRT2 : 1;
      const candidate = cost[current] + step;
      if (candidate < cost[next]) {
        cost[next] = candidate;
        cameFrom[next] = current;
        open.add(next);
      }
    }
  }
  return null;
}
