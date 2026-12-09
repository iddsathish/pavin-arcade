// High-quality procedural textures for ultra-realistic look with offline support.

function canvasTexture(THREE, size, draw, repeat = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d"), size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return texture;
}

function hex(color) {
  return `#${color.toString(16).padStart(6, "0")}`;
}

// Perlin-like noise for realistic surfaces
function noise(x, y, seed = 0) {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453;
  return n - Math.floor(n);
}

// Speckled ground with detailed surface texture
export function groundTexture(THREE, color, repeat = 24) {
  return canvasTexture(THREE, 512, (ctx, size) => {
    ctx.fillStyle = hex(color);
    ctx.fillRect(0, 0, size, size);
    
    // Fine grain detail layer
    for (let i = 0; i < 2500; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const n = noise(x, y);
      ctx.fillStyle = n > 0.6 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.15)";
      ctx.fillRect(x, y, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
    
    // Macro surface details
    for (let i = 0; i < 150; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      ctx.fillRect(x, y, 3 + Math.random() * 8, 3 + Math.random() * 8);
    }
    
    // Subtle tile seams
    ctx.strokeStyle = "rgba(0,0,0,0.12)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const pos = (size / 4) * i;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(size, pos);
      ctx.stroke();
    }
  }, repeat);
}

// Ultra-realistic asphalt with multiple detail layers
export function asphaltTexture(THREE, repeat = 1) {
  return canvasTexture(THREE, 512, (ctx, size) => {
    ctx.fillStyle = "#1a1f2b";
    ctx.fillRect(0, 0, size, size);
    
    // Coarse aggregate (pebbles)
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const n = noise(x, y, 42);
      const brightness = Math.floor(100 + n * 80);
      ctx.fillStyle = `rgba(${brightness}, ${brightness - 20}, ${brightness - 40}, ${0.15 + n * 0.2})`;
      ctx.fillRect(x, y, 0.5 + Math.random() * 3, 0.5 + Math.random() * 3);
    }
    
    // Fine grain overlay
    for (let i = 0; i < 6000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.12)";
      ctx.fillRect(x, y, Math.random() * 1.5, Math.random() * 1.5);
    }
    
    // Dark cracks and weathering
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.strokeStyle = `rgba(0,0,0,${0.3 + Math.random() * 0.4})`;
      ctx.lineWidth = 0.5 + Math.random() * 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 20 + Math.random() * 40, y + 10 + Math.random() * 20);
      ctx.stroke();
    }
  }, repeat);
}

// Realistic concrete with detailed weathering
export function concreteTexture(THREE, repeat = 2) {
  return canvasTexture(THREE, 512, (ctx, size) => {
    ctx.fillStyle = "#a8a8a8";
    ctx.fillRect(0, 0, size, size);
    
    // Concrete aggregate
    for (let i = 0; i < 3000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const n = noise(x, y, 123);
      const color = Math.floor(150 + n * 60);
      ctx.fillStyle = `rgba(${color}, ${color}, ${color}, ${0.3 + n * 0.4})`;
      ctx.fillRect(x, y, 1 + Math.random() * 4, 1 + Math.random() * 4);
    }
    
    // Fine surface detail
    for (let i = 0; i < 8000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.1)";
      ctx.fillRect(x, y, Math.random() * 1, Math.random() * 1);
    }
    
    // Weathering stains
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const gradient = ctx.createRadialGradient(x, y, 2, x, y, 40);
      gradient.addColorStop(0, "rgba(100,100,100,0.3)");
      gradient.addColorStop(1, "rgba(100,100,100,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(x - 40, y - 40, 80, 80);
    }
  }, repeat);
}

// Metallic texture with realistic reflections
export function metalTexture(THREE, repeat = 1) {
  return canvasTexture(THREE, 512, (ctx, size) => {
    ctx.fillStyle = "#555555";
    ctx.fillRect(0, 0, size, size);
    
    // Brushed metal streaks
    for (let i = 0; i < 100; i++) {
      ctx.strokeStyle = `rgba(255,255,255,${0.02 + Math.random() * 0.08})`;
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath();
      const x = Math.random() * size;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    
    // Surface imperfections
    for (let i = 0; i < 2000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.12)";
      ctx.fillRect(x, y, 0.5 + Math.random() * 1.5, 0.5 + Math.random() * 1.5);
    }
  }, repeat);
}

// Brick wall texture
export function brickTexture(THREE, repeat = 2) {
  return canvasTexture(THREE, 512, (ctx, size) => {
    ctx.fillStyle = "#a85c3c";
    ctx.fillRect(0, 0, size, size);
    
    // Brick pattern
    const brickW = size / 4;
    const brickH = size / 6;
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 4; col++) {
        const x = col * brickW + (row % 2) * (brickW / 2);
        const y = row * brickH;
        
        // Brick color variation
        const n = noise(x, y, 456);
        const color = 160 + Math.floor(n * 60);
        ctx.fillStyle = `rgb(${color}, ${Math.floor(color * 0.7)}, ${Math.floor(color * 0.5)})`;
        ctx.fillRect(x, y, brickW, brickH);
        
        // Mortar (grout lines)
        ctx.strokeStyle = "#c0a080";
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, brickW, brickH);
        
        // Surface variation
        for (let i = 0; i < 50; i++) {
          const px = x + Math.random() * brickW;
          const py = y + Math.random() * brickH;
          ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.08)";
          ctx.fillRect(px, py, Math.random() * 1, Math.random() * 1);
        }
      }
    }
  }, repeat);
}

// Wood grain texture
export function woodTexture(THREE, repeat = 2) {
  return canvasTexture(THREE, 512, (ctx, size) => {
    ctx.fillStyle = "#8b6f47";
    ctx.fillRect(0, 0, size, size);
    
    // Wood grain rings
    for (let i = 0; i < size; i += 8) {
      const n = noise(i, 0, 789);
      ctx.strokeStyle = `rgba(0,0,0,${0.15 + n * 0.15})`;
      ctx.lineWidth = 1 + Math.random() * 1.5;
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 3 + Math.random() * 4, size);
      ctx.stroke();
    }
    
    // Surface knots and imperfections
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const n = noise(x, y, 999);
      ctx.fillStyle = `rgba(0,0,0,${n * 0.3})`;
      ctx.beginPath();
      ctx.ellipse(x, y, 5 + n * 10, 3 + n * 8, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Fine grain overlay
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.05)";
      ctx.fillRect(x, y, Math.random() * 1, Math.random() * 1);
    }
  }, repeat);
}

// Diagonal warning stripes
export function stripeTexture(THREE, colorA, colorB, repeat = 1) {
  return canvasTexture(THREE, 256, (ctx, size) => {
    ctx.fillStyle = hex(colorA);
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = hex(colorB);
    for (let x = -size; x < size * 2; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, size);
      ctx.lineTo(x + 24, size);
      ctx.lineTo(x + 24 + size, 0);
      ctx.lineTo(x + size, 0);
      ctx.fill();
    }
  }, repeat);
}

// Vertical gradient for the sky dome
export function skyTexture(THREE, top, horizon, bottom) {
  return canvasTexture(THREE, 1024, (ctx, size) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, size);
    gradient.addColorStop(0, hex(top));
    gradient.addColorStop(0.5, hex(horizon));
    gradient.addColorStop(1, hex(bottom));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  });
}

// Neon glow texture for arcade screens
export function neonGlowTexture(THREE, color, repeat = 1) {
  return canvasTexture(THREE, 256, (ctx, size) => {
    const c = hex(color);
    for (let i = 0; i < size; i += 2) {
      const brightness = Math.sin(i / size * Math.PI) * 255;
      ctx.fillStyle = `rgba(${brightness}, ${brightness * 0.8}, ${brightness * 0.6}, 0.9)`;
      ctx.fillRect(0, i, size, 2);
    }
    
    // Add scanlines for arcade feel
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.lineWidth = 1;
    for (let i = 0; i < size; i += 4) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
  }, repeat);
}

// Glass/reflective material
export function glassTexture(THREE, repeat = 1) {
  return canvasTexture(THREE, 256, (ctx, size) => {
    ctx.fillStyle = "rgba(200,220,255,0.1)";
    ctx.fillRect(0, 0, size, size);
    
    // Reflection highlights
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      ctx.strokeStyle = `rgba(255,255,255,${0.1 + Math.random() * 0.3})`;
      ctx.lineWidth = 0.5 + Math.random() * 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 5 + Math.random() * 20, y + 5 + Math.random() * 20);
      ctx.stroke();
    }
  }, repeat);
}
