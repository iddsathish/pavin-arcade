// Pong - Classic two-player paddle game

export const pong = {
  id: "pong",
  title: "Pong",
  category: "Classic",
  tag: "W/S to move paddle. First to 11 wins! You play left, AI plays right.",
  
  create(kit) {
    const { THREE, scene, camera, renderer, keys } = kit;
    
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 400;
    const ctx = canvas.getContext("2d");
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 8, 1, 1),
      new THREE.MeshBasicMaterial({ map: texture })
    );
    plane.position.z = 5;
    scene.add(plane);
    
    // Game objects
    const ball = { x: canvas.width / 2, y: canvas.height / 2, radius: 6, vx: 4, vy: 4 };
    const paddleHeight = 80;
    const paddleWidth = 10;
    const left = { x: 20, y: canvas.height / 2 - paddleHeight / 2, width: paddleWidth, height: paddleHeight, vy: 0 };
    const right = { x: canvas.width - 20 - paddleWidth, y: canvas.height / 2 - paddleHeight / 2, width: paddleWidth, height: paddleHeight, vy: 0 };
    
    let leftScore = 0;
    let rightScore = 0;
    let gameOver = false;
    let winnerText = "";
    
    const PADDLE_SPEED = 6;
    const MAX_BALL_SPEED = 8;
    
    function resetBall() {
      ball.x = canvas.width / 2;
      ball.y = canvas.height / 2;
      ball.vx = (Math.random() > 0.5 ? 1 : -1) * 4;
      ball.vy = (Math.random() - 0.5) * 4;
    }
    
    function update() {
      if (gameOver) return;
      
      // AI for right paddle
      const rightCenter = right.y + right.height / 2;
      if (ball.x > canvas.width / 2) {
        if (rightCenter < ball.y) {
          right.y = Math.min(right.y + PADDLE_SPEED, canvas.height - right.height);
        } else {
          right.y = Math.max(right.y - PADDLE_SPEED, 0);
        }
      }
      
      // Left paddle controlled by player
      if (keys.has("KeyW")) left.y = Math.max(left.y - PADDLE_SPEED, 0);
      if (keys.has("KeyS")) left.y = Math.min(left.y + PADDLE_SPEED, canvas.height - left.height);
      
      // Update ball
      ball.x += ball.vx;
      ball.y += ball.vy;
      
      // Ball collisions with top/bottom
      if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
        ball.vy *= -1;
        ball.y = Math.max(ball.radius, Math.min(canvas.height - ball.radius, ball.y));
      }
      
      // Ball collisions with paddles
      if (ball.x - ball.radius < left.x + left.width &&
          ball.y > left.y && ball.y < left.y + left.height) {
        ball.vx = Math.abs(ball.vx);
        const deltaY = ball.y - (left.y + left.height / 2);
        ball.vy += deltaY * 0.1;
        ball.vx = Math.min(MAX_BALL_SPEED, ball.vx + 0.5);
      }
      
      if (ball.x + ball.radius > right.x &&
          ball.y > right.y && ball.y < right.y + right.height) {
        ball.vx = -Math.abs(ball.vx);
        const deltaY = ball.y - (right.y + right.height / 2);
        ball.vy += deltaY * 0.1;
        ball.vx = Math.min(MAX_BALL_SPEED, Math.abs(ball.vx) + 0.5) * -1;
      }
      
      // Ball out of bounds
      if (ball.x < 0) {
        rightScore++;
        if (rightScore >= 11) {
          gameOver = true;
          winnerText = "AI WINS!";
        } else {
          resetBall();
        }
      } else if (ball.x > canvas.width) {
        leftScore++;
        if (leftScore >= 11) {
          gameOver = true;
          winnerText = "YOU WIN!";
        } else {
          resetBall();
        }
      }
    }
    
    function draw() {
      // Background
      ctx.fillStyle = "#1a1a2e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Center line
      ctx.strokeStyle = "#00ff00";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 0);
      ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Paddles
      ctx.fillStyle = "#00ff00";
      ctx.fillRect(left.x, left.y, left.width, left.height);
      ctx.fillStyle = "#ff00ff";
      ctx.fillRect(right.x, right.y, right.width, right.height);
      
      // Ball
      ctx.fillStyle = "#ffff00";
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fill();
      
      // Scores
      ctx.fillStyle = "#00ff00";
      ctx.font = "bold 48px Arial";
      ctx.textAlign = "right";
      ctx.fillText(leftScore, canvas.width / 2 - 40, 50);
      ctx.fillStyle = "#ff00ff";
      ctx.textAlign = "left";
      ctx.fillText(rightScore, canvas.width / 2 + 40, 50);
      
      // Instructions
      ctx.fillStyle = "#aaa";
      ctx.font = "14px Arial";
      ctx.textAlign = "center";
      ctx.fillText("W/S to move paddle | First to 11 wins!", canvas.width / 2, canvas.height - 10);
      
      // Game over
      if (gameOver) {
        ctx.fillStyle = "rgba(0,0,0,0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ffff00";
        ctx.font = "bold 48px Arial";
        ctx.textAlign = "center";
        ctx.fillText(winnerText, canvas.width / 2, canvas.height / 2);
      }
    }
    
    function handleClick(event) {
      // No special click handling needed
    }
    
    renderer.domElement.addEventListener("click", handleClick);
    
    return {
      update() {
        update();
        draw();
        texture.needsUpdate = true;
      },
      end() {
        renderer.domElement.removeEventListener("click", handleClick);
      }
    };
  }
};
