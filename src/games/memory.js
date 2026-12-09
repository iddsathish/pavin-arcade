// Memory/Matching game - flip cards to find matching pairs

export const memory = {
  name: "Memory",
  category: "Puzzle",
  tags: ["puzzle", "brain-teaser"],
  play(scene, kit) {
    const canvas = document.createElement("canvas");
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    
    // Game state
    const cardGrid = 4; // 4x4 grid = 16 cards
    const totalCards = cardGrid * cardGrid;
    const cardWidth = 150;
    const cardHeight = 150;
    const padding = 20;
    const startX = (canvas.width - (cardGrid * (cardWidth + padding))) / 2;
    const startY = (canvas.height - (cardGrid * (cardHeight + padding))) / 2 + 40;
    
    const symbols = ["🌟", "🎮", "🎯", "🎪", "🚀", "🎨", "💎", "🏆"];
    const cards = [];
    const revealed = new Array(totalCards).fill(false);
    const matched = new Array(totalCards).fill(false);
    
    // Create cards
    let idx = 0;
    for (let i = 0; i < totalCards / 2; i++) {
      cards.push(symbols[i], symbols[i]);
    }
    // Shuffle
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    
    let selectedIndices = [];
    let canClick = true;
    let matches = 0;
    let attempts = 0;
    const startTime = Date.now();
    
    function getCardPos(index) {
      const row = Math.floor(index / cardGrid);
      const col = index % cardGrid;
      return {
        x: startX + col * (cardWidth + padding),
        y: startY + row * (cardHeight + padding)
      };
    }
    
    function getCardAtMouse(mx, my) {
      for (let i = 0; i < totalCards; i++) {
        const pos = getCardPos(i);
        if (mx > pos.x && mx < pos.x + cardWidth &&
            my > pos.y && my < pos.y + cardHeight) {
          return i;
        }
      }
      return -1;
    }
    
    function draw() {
      // Background
      ctx.fillStyle = "#1a1a2e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Title
      ctx.fillStyle = "#00d4ff";
      ctx.font = "bold 32px Arial";
      ctx.textAlign = "center";
      ctx.fillText("MEMORY MATCH", canvas.width / 2, 40);
      
      // Stats
      ctx.font = "16px Arial";
      ctx.fillStyle = "#aaa";
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      ctx.fillText(`Matches: ${matches}/8 | Attempts: ${attempts} | Time: ${elapsed}s`, canvas.width / 2, canvas.height - 20);
      
      // Draw cards
      for (let i = 0; i < totalCards; i++) {
        const pos = getCardPos(i);
        
        // Card background
        if (matched[i]) {
          ctx.fillStyle = "#00ff00";
          ctx.globalAlpha = 0.2;
          ctx.fillRect(pos.x, pos.y, cardWidth, cardHeight);
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = revealed[i] ? "#0066ff" : "#00aa00";
          ctx.fillRect(pos.x, pos.y, cardWidth, cardHeight);
        }
        
        // Card border
        ctx.strokeStyle = "#00ff00";
        ctx.lineWidth = 2;
        ctx.strokeRect(pos.x, pos.y, cardWidth, cardHeight);
        
        // Show symbol if revealed or matched
        if (revealed[i] || matched[i]) {
          ctx.font = "bold 60px Arial";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fff";
          ctx.fillText(cards[i], pos.x + cardWidth / 2, pos.y + cardHeight / 2);
        } else {
          // Show "?" when hidden
          ctx.font = "bold 50px Arial";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "#fff";
          ctx.fillText("?", pos.x + cardWidth / 2, pos.y + cardHeight / 2);
        }
      }
    }
    
    function update() {
      draw();
      
      if (matches === 8) {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        ctx.fillStyle = "rgba(0,0,0,0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#00ff00";
        ctx.font = "bold 48px Arial";
        ctx.textAlign = "center";
        ctx.fillText("YOU WON!", canvas.width / 2, canvas.height / 2 - 40);
        ctx.font = "24px Arial";
        ctx.fillStyle = "#00ff00";
        ctx.fillText(`Time: ${elapsed}s | Attempts: ${attempts}`, canvas.width / 2, canvas.height / 2 + 40);
      }
      
      requestAnimationFrame(update);
    }
    
    canvas.addEventListener("click", (e) => {
      if (matches === 8 || !canClick) return;
      
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
      const my = (e.clientY - rect.top) * (canvas.height / rect.height);
      
      const cardIndex = getCardAtMouse(mx, my);
      if (cardIndex === -1 || revealed[cardIndex] || matched[cardIndex]) return;
      
      revealed[cardIndex] = true;
      selectedIndices.push(cardIndex);
      
      if (selectedIndices.length === 2) {
        canClick = false;
        attempts++;
        
        const idx1 = selectedIndices[0];
        const idx2 = selectedIndices[1];
        
        if (cards[idx1] === cards[idx2]) {
          matched[idx1] = true;
          matched[idx2] = true;
          matches++;
          selectedIndices = [];
          canClick = true;
        } else {
          setTimeout(() => {
            revealed[idx1] = false;
            revealed[idx2] = false;
            selectedIndices = [];
            canClick = true;
          }, 1000);
        }
      }
    });
    
    update();
    return canvas;
  }
};
