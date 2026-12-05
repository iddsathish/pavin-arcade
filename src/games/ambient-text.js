// Small corner feed for ambient robot and crew chatter. It only shows the latest few lines and fades them out,
// so it never covers the game view.
export function createChatFeed() {
  const feed = document.createElement("div");
  feed.style.cssText =
    "position:fixed;left:16px;bottom:56px;width:min(320px,40vw);display:flex;flex-direction:column;gap:4px;" +
    "pointer-events:none;z-index:20;font:13px system-ui,sans-serif;color:#cfe9ff";
  document.body.appendChild(feed);
  const timers = new Set();
  return {
    say(speaker, text) {
      const line = document.createElement("div");
      line.textContent = `${speaker}: ${text}`;
      line.style.cssText =
        "background:rgba(4,10,22,0.72);border-left:3px solid #00e5ff;padding:3px 8px;border-radius:4px;transition:opacity 0.6s";
      feed.append(line);
      while (feed.children.length > 3) feed.firstElementChild.remove();
      timers.add(setTimeout(() => (line.style.opacity = "0"), 5000));
      timers.add(setTimeout(() => line.remove(), 5700));
    },
    dispose() {
      timers.forEach(clearTimeout);
      feed.remove();
    },
  };
}

// A floating label that always faces the camera. The canvas keeps the text sharp at any distance.
export function buildSign(THREE, scene, text, { x, y, z }, width = 2) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgba(4,8,18,0.85)";
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = "#00e5ff";
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 500, 116);
  ctx.fillStyle = "#00e5ff";
  ctx.font = "bold 56px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 66);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false })
  );
  sprite.renderOrder = 2;
  sprite.position.set(x, y, z);
  sprite.scale.set(width, width / 4, 1);
  scene.add(sprite);
  return sprite;
}
