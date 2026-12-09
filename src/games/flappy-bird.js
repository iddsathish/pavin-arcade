// Flappy Bird - Classic tap-to-fly game

export const flappyBird = {
  id: "flappy-bird",
  title: "Flappy Bird",
  category: "Action",
  tag: "Click to flap! Avoid the pipes and stay in the air as long as possible.",
  
  create(kit) {
    const { THREE, scene, camera, renderer, keys } = kit;
    
    const canvas = document.createElement("canvas");
    canvas.width = 400;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 12, 1, 1),
      new THREE.MeshBasicMaterial({ map: texture })
    );
    plane.position.z = 5;
    scene.add(plane);
    
    const bird = { x: 60, y: canvas.height / 2, radius: 12, vy: 0, flapped: false };
    const gravity = 0.4;
    const flapPower = -8;
    const pipeWidth = 60;
    const pipeGap = 120;
    
    let score = 0;
    let gameOver = false;
    let speed = 4;
    let pipes = [];
    let pipeTimer = 0;
    
    function generatePipe() {
      const minHeight = 50;
      const maxHeight = canvas.height - minHeight - pipeGap;
      const topHeight = Math.random() * (maxHeight - minHeight) + minHeight;
      
      pipes.push({
        x: canvas.width,
        topHeight: topHeight,
        scored: false
      });
    }
    
    function update() {
      if (gameOver) return;
      
      // Bird physics
      bird.vy += gravity;
      bird.y += bird.vy;
      
      // Keep bird vertical bounds
      if (bird.y - bird.radius < 0 || bird.y + bird.radius > canvas.height) {
        gameOver = true;
      }
      
      // Update pipes
      pipeTimer++;
      if (pipeTimer > 100) {
        generatePipe();
        pipeTimer = 0;
      }
      
      for (let i = pipes.length - 1; i >= 0; i--) {
        pipes[i].x -= speed;
        
        // Score when passing pipe
        if (!pipes[i].scored && pipes[i].x + pipeWidth < bird.x) {
          pipes[i].scored = true;
          score++;
          speed = Math.min(7, speed + 0.1);
        }
        
        // Remove off-screen pipes
        if (pipes[i].x + pipeWidth < 0) {
          pipes.splice(i, 1);
        }
        
        // Collision detection
        const topPipeBottom = pipes[i].topHeight;
        const bottomPipeTop = pipes[i].topHeight + pipeGap;
        
        if (bird.x + bird.radius > pipes[i].x &&
            bird.x - bird.radius < pipes[i].x + pipeWidth) {
          if (bird.y - bird.radius < topPipeBottom ||
              bird.y + bird.radius > bottomPipeTop) {
            gameOver = true;
          }
        }
      }
    }
    
    function draw() {
      // Sky gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "#87ceeb");
      gradient.addColorStop(1, "#e0f6ff");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Ground
      ctx.fillStyle = "#90ee90";
      ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
      
      // Pipes
      ctx.fillStyle = "#228b22";
      for (const pipe of pipes) {
        // Top pipe
        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.topHeight);
        // Bottom pipe
        ctx.fillRect(pipe.x, pipe.topHeight + pipeGap, pipeWidth, canvas.height - pipe.topHeight - pipeGap - 50);
      }
      
      // Bird
      ctx.fillStyle = "#ffff00";
      ctx.beginPath();
      ctx.arc(bird.x, bird.y, bird.radius, 0, Math.PI * 2);
      ctx.fill();
      
      // Bird eye
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.arc(bird.x + 4, bird.y - 3, 3, 0, Math.PI * 2);
      ctx.fill();
      
      // Score
      ctx.fillStyle = "#fff";
      ctx.font = "bold 32px Arial";
      ctx.textAlign = "center";
      ctx.fillText(score, canvas.width / 2, 40);
      
      // Game over
      if (gameOver) {
        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ff0000";
        ctx.font = "bold 48px Arial";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER!", canvas.width / 2, canvas.height / 2 - 40);
        ctx.fillStyle = "#ffff00";
        ctx.font = "bold 32px Arial";
        ctx.fillText(`Score: ${score}`, canvas.width / 2, canvas.height / 2 + 40);
      } else {
        ctx.fillStyle = "#aaa";
        ctx.font = "14px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Click to Flap!", canvas.width / 2, canvas.height - 15);
      }
    }
    
    function handleClick(event) {
      if (!gameOver) {
        bird.vy = flapPower;
      }
    }
    
    function handleKeydown(event) {
      if (event.code === "Space" && !gameOver) {
        bird.vy = flapPower;
      }
    }
    
    renderer.domElement.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeydown);
    
    return {
      update() {
        update();
        draw();
        texture.needsUpdate = true;
      },
      end() {
        renderer.domElement.removeEventListener("click", handleClick);
        document.removeEventListener("keydown", handleKeydown);
      }
    };
  }
};
