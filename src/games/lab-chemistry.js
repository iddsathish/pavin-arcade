// Chemistry set for the lab. Reactions are simplified demonstrations, not a lab procedure.
export const CHEMICALS = [
  { id: "cola", name: "Coca-Cola", color: 0x3b1d12, solid: false },
  { id: "mentos", name: "Mentos", color: 0xf2f2f2, solid: true },
  { id: "vinegar", name: "Vinegar", color: 0xf4e9b0, solid: false },
  { id: "soda", name: "Baking soda", color: 0xffffff, solid: true },
  { id: "peroxide", name: "Hydrogen peroxide", color: 0xdff7ff, solid: false },
  { id: "yeast", name: "Yeast", color: 0xe8d9a0, solid: true },
  { id: "water", name: "Water", color: 0x9fd8ff, solid: false },
];

export const REACTIONS = [
  {
    parts: ["cola", "mentos"],
    title: "Mentos geyser!",
    text: "Mentos give the cola thousands of tiny spots where CO2 bubbles form, so it erupts in a foam geyser.",
    effect: "geyser",
    color: 0xd9c7a8,
    robot: "Robot K-1: \"Stand back. That's the classic.\"",
  },
  {
    parts: ["vinegar", "soda"],
    title: "Fizz!",
    text: "Acetic acid and baking soda react to make carbon dioxide gas, so the mix bubbles hard.",
    effect: "fizz",
    color: 0xeef7d0,
    robot: "Robot V-2: \"Acid plus base. Textbook.\"",
  },
  {
    parts: ["peroxide", "yeast"],
    title: "Elephant toothpaste",
    text: "Yeast speeds up the breakdown of hydrogen peroxide into water and oxygen, which makes a tall foam column.",
    effect: "foam",
    color: 0xfff6d5,
    robot: "Robot B-4: \"Oxygen foam. Keep your hands clear.\"",
  },
  {
    parts: ["cola", "vinegar"],
    title: "Sour cola",
    text: "Cola and vinegar are both acidic, so nothing dramatic happens. It just tastes terrible.",
    effect: "fizz",
    color: 0x4a2a18,
    robot: "Robot K-1: \"Please don't drink that.\"",
  },
];

const DEFAULT_REACTION = {
  title: "No big reaction",
  text: "The liquids mix together quietly. Try a different combination.",
  effect: null,
  robot: "Robot V-2: \"Nothing fizzing. Try another pair.\"",
};

export function findReaction(ids) {
  const sorted = [...ids].sort();
  const liquid = sorted.filter((id) => !CHEMICALS.find((chem) => chem.id === id)?.solid);
  return (
    REACTIONS.find((reaction) => {
      const parts = [...reaction.parts].sort();
      return parts.length === sorted.length && parts.every((part, index) => sorted[index] === part);
    }) ?? { ...DEFAULT_REACTION, color: averageColor(liquid) }
  );
}

export function averageColor(ids) {
  if (ids.length === 0) return 0x9fd8ff;
  let r = 0;
  let g = 0;
  let b = 0;
  for (const id of ids) {
    const hex = CHEMICALS.find((chem) => chem.id === id).color;
    r += (hex >> 16) & 255;
    g += (hex >> 8) & 255;
    b += hex & 255;
  }
  const n = ids.length;
  return ((r / n) << 16) | ((g / n) << 8) | (b / n);
}

export function bottleLabel(THREE, chem) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f5f1e6";
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = "#c2352c";
  ctx.fillRect(0, 0, 128, 22);
  ctx.fillStyle = "#1b1b1b";
  ctx.textAlign = "center";
  ctx.font = "bold 17px system-ui, sans-serif";
  ctx.fillText(chem.name.toUpperCase(), 64, 70, 118);
  ctx.font = "13px system-ui, sans-serif";
  ctx.fillText("LAB GRADE", 64, 96);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Bubbles and foam drawn as points. spawn() starts an effect at a world position.
export function createLabEffects(THREE, scene) {
  const count = 160;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({ size: 0.16, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  const particles = Array.from({ length: count }, () => ({ alive: 0, vx: 0, vy: 0, vz: 0, x: 0, y: -99, z: 0 }));
  const origin = new THREE.Vector3();
  const profiles = {
    geyser: { life: 2.4, speed: 6, spread: 1.2, gravity: 6, tint: 0xf4e6c8 },
    foam: { life: 3.2, speed: 3, spread: 0.6, gravity: 1.2, tint: 0xffffff },
    fizz: { life: 1.8, speed: 0.6, spread: 0.5, gravity: -0.6, tint: 0xd8ffe8 },
  };

  return {
    spawn(position, kind) {
      const profile = profiles[kind];
      if (!profile) return;
      origin.copy(position);
      const tint = new THREE.Color(profile.tint);
      particles.forEach((p, index) => {
        p.alive = profile.life * (0.6 + Math.random() * 0.4);
        p.x = origin.x + (Math.random() - 0.5) * 0.2;
        p.y = origin.y;
        p.z = origin.z + (Math.random() - 0.5) * 0.2;
        p.vx = (Math.random() - 0.5) * profile.spread;
        p.vy = profile.speed * (0.5 + Math.random() * 0.5);
        p.vz = (Math.random() - 0.5) * profile.spread;
        p.gravity = profile.gravity;
        colors[index * 3] = tint.r;
        colors[index * 3 + 1] = tint.g;
        colors[index * 3 + 2] = tint.b;
      });
      geometry.attributes.color.needsUpdate = true;
    },
    update(dt) {
      particles.forEach((p, index) => {
        if (p.alive <= 0) {
          positions[index * 3 + 1] = -99;
          return;
        }
        p.alive -= dt;
        p.vy -= p.gravity * dt * 0.5;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        if (p.y < origin.y) p.y = origin.y;
        positions[index * 3] = p.x;
        positions[index * 3 + 1] = p.y;
        positions[index * 3 + 2] = p.z;
      });
      geometry.attributes.position.needsUpdate = true;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      scene.remove(points);
    },
  };
}
