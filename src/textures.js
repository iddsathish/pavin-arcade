// Procedural canvas textures so every game looks detailed without downloading any assets (works offline).

function canvasTexture(THREE, size, draw, repeat = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d"), size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function hex(color) {
  return `#${color.toString(16).padStart(6, "0")}`;
}

// Speckled ground with faint tile seams.
export function groundTexture(THREE, color, repeat = 24) {
  return canvasTexture(THREE, 256, (ctx, size) => {
    ctx.fillStyle = hex(color);
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 900; i++) {
      const shade = Math.random() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.12)";
      ctx.fillStyle = shade;
      ctx.fillRect(Math.random() * size, Math.random() * size, 2 + Math.random() * 3, 2 + Math.random() * 3);
    }
    ctx.strokeStyle = "rgba(0,0,0,0.25)";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, size, size);
  }, repeat);
}

// Dark asphalt with grain.
export function asphaltTexture(THREE, repeat = 1) {
  return canvasTexture(THREE, 256, (ctx, size) => {
    ctx.fillStyle = "#2b2f38";
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 2500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.25)";
      ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
  }, repeat);
}

// Diagonal warning stripes, used for kerbs and hazards.
export function stripeTexture(THREE, colorA, colorB, repeat = 1) {
  return canvasTexture(THREE, 128, (ctx, size) => {
    ctx.fillStyle = hex(colorA);
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = hex(colorB);
    for (let x = -size; x < size * 2; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, size);
      ctx.lineTo(x + 16, size);
      ctx.lineTo(x + 16 + size, 0);
      ctx.lineTo(x + size, 0);
      ctx.fill();
    }
  }, repeat);
}

// Vertical gradient for the sky dome.
export function skyTexture(THREE, top, horizon, bottom) {
  return canvasTexture(THREE, 512, (ctx, size) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, size);
    gradient.addColorStop(0, hex(top));
    gradient.addColorStop(0.5, hex(horizon));
    gradient.addColorStop(1, hex(bottom));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  });
}
