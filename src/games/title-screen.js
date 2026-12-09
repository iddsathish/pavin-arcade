// Title Screen - Initial game entry point with story setup
// Shows narrative introduction before entering the 3D arcade

export function titleScreenDefinition(onStart, onExit) {
  return {
    title: "Pavin Arcade - Title Screen",
    create(kit) {
      const { THREE, scene, camera, renderer, keys, hud } = kit;
      
      // Create title screen UI
      const titleScreen = document.createElement('div');
      titleScreen.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0d1b2a 100%);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        font-family: 'Courier New', monospace;
        color: #00d4ff;
        text-shadow: 0 0 10px #00d4ff;
      `;

      // Title
      const title = document.createElement('div');
      title.style.cssText = `
        font-size: 72px;
        font-weight: bold;
        margin-bottom: 20px;
        text-align: center;
        letter-spacing: 3px;
        animation: pulse 2s infinite;
      `;
      title.textContent = '🎮 PAVIN ARCADE 🎮';

      // Subtitle
      const subtitle = document.createElement('div');
      subtitle.style.cssText = `
        font-size: 28px;
        margin-bottom: 60px;
        text-align: center;
        color: #ffd700;
        letter-spacing: 2px;
      `;
      subtitle.textContent = 'SPACE STATION ADVENTURE';

      // Story intro
      const storyBox = document.createElement('div');
      storyBox.style.cssText = `
        max-width: 800px;
        padding: 30px;
        background: rgba(0, 20, 40, 0.8);
        border: 3px solid #00d4ff;
        border-radius: 10px;
        margin-bottom: 40px;
        font-size: 18px;
        line-height: 1.8;
        text-align: left;
        box-shadow: 0 0 20px #00d4ff, inset 0 0 10px rgba(0, 212, 255, 0.1);
      `;
      
      const storyText = `
        <div style="color: #ff6b6b; font-size: 20px; font-weight: bold; margin-bottom: 15px;">
          🚀 MISSION BRIEFING
        </div>
        <div style="margin-bottom: 15px;">
          Your ship has drifted into an asteroid field with critical fuel reserves.
          The only hope is the abandoned space station ahead.
        </div>
        <div style="color: #ffd700; margin-bottom: 15px; font-weight: bold;">
          PRIMARY OBJECTIVE:
        </div>
        <div style="margin-bottom: 15px;">
          1. Explore the station and collect 50 fuel units
          <br>2. Complete lab tasks to unlock the staircase
          <br>3. Reach the racing platform to escape
        </div>
        <div style="color: #ff6b6b; font-size: 14px;">
          ⚠️ WARNING: An entity has been detected on the station.
          It becomes increasingly hostile the longer you take...
        </div>
      `;
      storyBox.innerHTML = storyText;

      // Controls info
      const controlsBox = document.createElement('div');
      controlsBox.style.cssText = `
        max-width: 600px;
        padding: 20px;
        background: rgba(0, 40, 80, 0.7);
        border: 2px solid #00ff00;
        border-radius: 8px;
        margin-bottom: 40px;
        font-size: 14px;
        text-align: left;
      `;
      
      const controlsText = `
        <div style="color: #00ff00; font-weight: bold; margin-bottom: 10px;">CONTROLS:</div>
        <div>WASD - Walk around</div>
        <div>SPACE - Jump</div>
        <div>E - Interact with objects</div>
        <div>Mouse - Look around</div>
      `;
      controlsBox.innerHTML = controlsText;

      // Start button
      const startButton = document.createElement('button');
      startButton.style.cssText = `
        padding: 15px 50px;
        font-size: 24px;
        background: linear-gradient(135deg, #00ff00, #00d4ff);
        color: #000;
        border: none;
        border-radius: 10px;
        cursor: pointer;
        font-weight: bold;
        letter-spacing: 2px;
        transition: all 0.3s;
        box-shadow: 0 0 20px #00ff00;
        text-transform: uppercase;
      `;
      startButton.textContent = '▶ START ADVENTURE';
      
      startButton.onmouseover = () => {
        startButton.style.transform = 'scale(1.1)';
        startButton.style.boxShadow = '0 0 40px #00ff00, 0 0 60px #00d4ff';
      };
      startButton.onmouseout = () => {
        startButton.style.transform = 'scale(1)';
        startButton.style.boxShadow = '0 0 20px #00ff00';
      };
      
      startButton.onclick = () => {
        // Fade out and start game
        titleScreen.style.opacity = '1';
        titleScreen.style.transition = 'opacity 0.5s';
        setTimeout(() => {
          renderer.domElement.parentNode.removeChild(titleScreen);
          document.body.removeEventListener('keydown', keyHandler);
          onStart(); // Start the arcade game
        }, 500);
        titleScreen.style.opacity = '0';
      };

      // Add CSS animations
      const style = document.createElement('style');
      style.textContent = `
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px #00ff00; }
          50% { box-shadow: 0 0 40px #00ff00, 0 0 60px #00d4ff; }
        }
      `;
      document.head.appendChild(style);

      // Assemble UI
      titleScreen.appendChild(title);
      titleScreen.appendChild(subtitle);
      titleScreen.appendChild(storyBox);
      titleScreen.appendChild(controlsBox);
      titleScreen.appendChild(startButton);
      renderer.domElement.parentNode.appendChild(titleScreen);

      // Handle keyboard start
      const keyHandler = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          startButton.click();
        }
      };
      document.body.addEventListener('keydown', keyHandler);

      // Auto-hide and return control
      return {
        update() {
          // Title screen handles its own lifecycle
        },
        end() {
          try {
            if (titleScreen.parentNode) {
              titleScreen.parentNode.removeChild(titleScreen);
            }
            document.body.removeEventListener('keydown', keyHandler);
          } catch (e) {
            // Already removed
          }
        }
      };
    }
  };
}
