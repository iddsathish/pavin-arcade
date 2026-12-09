// Simon Says - Memory pattern game

export const simon = {
  id: "simon",
  title: "Simon",
  category: "Puzzle",
  tag: "Watch the pattern and repeat it correctly. Each level adds one more color to remember!",
  
  create(kit) {
    const { THREE, scene, camera, renderer } = kit;
    
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12, 1, 1),
      new THREE.MeshBasicMaterial({ map: texture })
    );
    plane.position.z = 5;
    scene.add(plane);
    
    const colors = [
      { name: "Red", hex: "#ff0000", emissive: 0xff0000 },
      { name: "Green", hex: "#00ff00", emissive: 0x00ff00 },
      { name: "Yellow", hex: "#ffff00", emissive: 0xffff00 },
      { name: "Blue", hex: "#0000ff", emissive: 0x0000ff },
    ];
    
    let sequence = [];
    let playerSequence = [];
    let currentIndex = 0;
    let gameActive = false;
    let speed = 600;
    let level = 0;
    
    function drawPad(index, brightness = 1) {
      const x = (index % 2) * 300;
      const y = Math.floor(index / 2) * 300;
      const color = colors[index];
      
      ctx.fillStyle = color.hex;
      ctx.globalAlpha = brightness;
      ctx.fillRect(x, y, 300, 300);
      ctx.globalAlpha = 1;
      
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, 300, 300);
    }
    
    function drawUI() {
      ctx.fillStyle = "#1a1a2e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < 4; i++) {
        const isInSequence = playerSequence.includes(i) && currentIndex <= playerSequence.length;
        const brightness = isInSequence ? 0.8 : 0.5;
        drawPad(i, brightness);
      }
      
      ctx.fillStyle = "#00ff00";
      ctx.font = "bold 24px Arial";
      ctx.textAlign = "center";
      ctx.fillText(`LEVEL: ${level}`, canvas.width / 2, 15);
      ctx.fillText(`SEQUENCE: ${sequence.length}`, canvas.width / 2, canvas.height - 10);
      
      if (!gameActive && sequence.length === 0) {
        ctx.font = "bold 32px Arial";
        ctx.fillText("PRESS ANY PAD TO START", canvas.width / 2, canvas.height / 2);
      } else if (playerSequence.length > sequence.length) {
        ctx.fillStyle = "#ff0000";
        ctx.font = "bold 28px Arial";
        ctx.fillText("GAME OVER!", canvas.width / 2, canvas.height / 2);
        ctx.font = "16px Arial";
        ctx.fillText(`Final Level: ${level}`, canvas.width / 2, canvas.height / 2 + 40);
      } else if (playerSequence.length === sequence.length && gameActive) {
        ctx.fillStyle = "#00ff00";
        ctx.font = "bold 24px Arial";
        ctx.fillText("CORRECT! Next Level...", canvas.width / 2, canvas.height / 2);
      }
    }
    
    function playSequence() {
      gameActive = false;
      let delay = 500;
      
      for (let i = 0; i < sequence.length; i++) {
        const colorIndex = sequence[i];
        setTimeout(() => {
          flashPad(colorIndex);
        }, delay);
        delay += speed + 200;
      }
      
      setTimeout(() => {
        gameActive = true;
        playerSequence = [];
        currentIndex = 0;
        drawUI();
        texture.needsUpdate = true;
      }, delay);
    }
    
    function flashPad(index) {
      ctx.fillStyle = colors[index].hex;
      ctx.globalAlpha = 1;
      ctx.fillRect((index % 2) * 300, Math.floor(index / 2) * 300, 300, 300);
      ctx.globalAlpha = 0.5;
      texture.needsUpdate = true;
      
      setTimeout(() => {
        drawUI();
        texture.needsUpdate = true;
      }, speed);
    }
    
    function nextLevel() {
      level++;
      if (sequence.length < 300) {
        sequence.push(Math.floor(Math.random() * 4));
      }
      playSequence();
    }
    
    function handleClick(event) {
      if (!gameActive && sequence.length > 0) return;
      
      const rect = renderer.domElement.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * canvas.width;
      const y = ((event.clientY - rect.top) / rect.height) * canvas.height;
      
      let padIndex = -1;
      if (x < 300 && y < 300) padIndex = 0;
      else if (x >= 300 && y < 300) padIndex = 1;
      else if (x < 300 && y >= 300) padIndex = 2;
      else if (x >= 300 && y >= 300) padIndex = 3;
      
      if (padIndex === -1) return;
      
      if (sequence.length === 0) {
        nextLevel();
      } else if (gameActive) {
        flashPad(padIndex);
        playerSequence.push(padIndex);
        currentIndex++;
        
        if (playerSequence[playerSequence.length - 1] !== sequence[playerSequence.length - 1]) {
          gameActive = false;
          drawUI();
          texture.needsUpdate = true;
          setTimeout(() => {
            if (confirm(`Game Over! You reached Level ${level}. Play again?`)) {
              sequence = [];
              level = 0;
              playerSequence = [];
              nextLevel();
            } else {
              drawUI();
              texture.needsUpdate = true;
            }
          }, 1000);
        } else if (playerSequence.length === sequence.length) {
          gameActive = false;
          drawUI();
          texture.needsUpdate = true;
          setTimeout(() => nextLevel(), 1000);
        }
      }
    }
    
    renderer.domElement.addEventListener("click", handleClick);
    
    return {
      update() {
        texture.needsUpdate = true;
      },
      end() {
        renderer.domElement.removeEventListener("click", handleClick);
      }
    };
  }
};
