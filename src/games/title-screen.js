// Title Screen - Initial game entry point with story setup
// Shows "PAVIN STATION" with lab/station background and menu options

export function titleScreenDefinition(onStart, onExit) {
  return {
    title: "Pavin Station - Main Menu",
    create(kit) {
      const { THREE, scene, camera, renderer, keys, hud } = kit;
      
      // Add a 3D background scene with lab equipment
      const bgScene = new THREE.Scene();
      bgScene.background = new THREE.Color(0x0a0e27);
      bgScene.fog = new THREE.Fog(0x0a0e27, 20, 100);
      
      // Add lab equipment to background
      const addBeaker = (x, y, z, color) => {
        const beaker = new THREE.Mesh(
          new THREE.ConeGeometry(0.3, 1.2, 12),
          new THREE.MeshStandardMaterial({ color, metalness: 0.1, roughness: 0.4 })
        );
        beaker.position.set(x, y, z);
        bgScene.add(beaker);
      };
      
      // Add beakers (potions flying)
      addBeaker(-3, 2, -5, 0xff6b9d);
      addBeaker(-1, 2.5, -6, 0x00d4ff);
      addBeaker(2, 2, -7, 0xffd700);
      addBeaker(4, 3, -8, 0x06d6a0);
      
      // Add floating spheres (energy orbs)
      for (let i = 0; i < 5; i++) {
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.15 + Math.random() * 0.1, 16, 16),
          new THREE.MeshStandardMaterial({ 
            color: [0x00d4ff, 0xff6b9d, 0xffd700][i % 3],
            emissive: [0x00d4ff, 0xff6b9d, 0xffd700][i % 3],
            emissiveIntensity: 0.5
          })
        );
        orb.position.set(-5 + i * 2.5, 1 + Math.sin(i) * 0.5, -10);
        bgScene.add(orb);
      }
      
      // Create title screen UI overlay
      const titleScreen = document.createElement('div');
      titleScreen.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, rgba(10, 14, 39, 0.9) 0%, rgba(26, 31, 58, 0.85) 50%, rgba(13, 27, 42, 0.95) 100%);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        font-family: 'Courier New', monospace;
        color: #00d4ff;
        text-shadow: 0 0 10px #00d4ff;
      `;

      // Title - "PAVIN STATION"
      const title = document.createElement('div');
      title.style.cssText = `
        font-size: 72px;
        font-weight: bold;
        margin-bottom: 10px;
        text-align: center;
        letter-spacing: 3px;
        animation: pulse 2s infinite;
        color: #00d4ff;
      `;
      title.textContent = '🚀 PAVIN STATION 🚀';

      // Subtitle
      const subtitle = document.createElement('div');
      subtitle.style.cssText = `
        font-size: 24px;
        margin-bottom: 60px;
        text-align: center;
        color: #ffd700;
        letter-spacing: 2px;
        font-style: italic;
      `;
      subtitle.textContent = '- Main Menu -';

      // Menu buttons container
      const menuContainer = document.createElement('div');
      menuContainer.style.cssText = `
        display: flex;
        flex-direction: column;
        gap: 15px;
        margin-bottom: 40px;
      `;

      // Create menu buttons
      const createButton = (text, onClick, style = {}) => {
        const btn = document.createElement('button');
        btn.style.cssText = `
          padding: 15px 60px;
          font-size: 20px;
          background: linear-gradient(135deg, #00ff00, #00d4ff);
          color: #000;
          border: 2px solid #00ff00;
          border-radius: 10px;
          cursor: pointer;
          font-weight: bold;
          letter-spacing: 2px;
          transition: all 0.3s;
          box-shadow: 0 0 20px #00ff00;
          text-transform: uppercase;
          font-family: 'Courier New', monospace;
          min-width: 300px;
          ${Object.keys(style).map(k => `${k}: ${style[k]};`).join('')}
        `;
        btn.textContent = text;
        
        btn.onmouseover = () => {
          btn.style.transform = 'scale(1.1)';
          btn.style.boxShadow = '0 0 40px #00ff00, 0 0 60px #00d4ff';
        };
        btn.onmouseout = () => {
          btn.style.transform = 'scale(1)';
          btn.style.boxShadow = '0 0 20px #00ff00';
        };
        
        btn.onclick = onClick;
        return btn;
      };

      // NEW GAME button
      const newGameBtn = createButton('▶ NEW ADVENTURE', () => {
        startGame();
      });

      // CONTINUE button (placeholder)
      const continueBtn = createButton('⏯ CONTINUE', () => {
        showMessage('No save game found. Start a new adventure!');
      }, {background: 'linear-gradient(135deg, #ffd700, #ffaa00)', borderColor: '#ffd700', boxShadow: '0 0 20px #ffd700'});

      // OPTIONS button
      const optionsBtn = createButton('⚙ OPTIONS', () => {
        showMessage('Options menu coming soon!');
      }, {background: 'linear-gradient(135deg, #ff6b9d, #ff4466)', borderColor: '#ff6b9d', boxShadow: '0 0 20px #ff6b9d'});

      menuContainer.appendChild(newGameBtn);
      menuContainer.appendChild(continueBtn);
      menuContainer.appendChild(optionsBtn);

      // Info text
      const infoText = document.createElement('div');
      infoText.style.cssText = `
        margin-top: 40px;
        font-size: 14px;
        color: #00ff00;
        max-width: 600px;
        text-align: center;
        line-height: 1.6;
      `;
      infoText.innerHTML = `
        <div>🎮 Use WASD to move • SPACE to jump • E to interact</div>
        <div>💡 Collect fuel • Complete lab tasks • Escape the station</div>
        <div>⚠️ An entity roams the halls... Stay alert!</div>
      `;

      // Show message function
      let messageTimeout;
      function showMessage(msg) {
        const messageBox = document.createElement('div');
        messageBox.style.cssText = `
          position: absolute;
          bottom: 50px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(0, 20, 40, 0.9);
          border: 2px solid #ff6b6b;
          padding: 15px 30px;
          border-radius: 8px;
          color: #ff6b6b;
          font-size: 14px;
        `;
        messageBox.textContent = msg;
        titleScreen.appendChild(messageBox);
        
        clearTimeout(messageTimeout);
        messageTimeout = setTimeout(() => messageBox.remove(), 3000);
      }

      function startGame() {
        // Fade out and start
        titleScreen.style.opacity = '1';
        titleScreen.style.transition = 'opacity 0.5s';
        setTimeout(() => {
          renderer.domElement.parentNode.removeChild(titleScreen);
          document.body.removeEventListener('keydown', keyHandler);
          onStart();
        }, 500);
        titleScreen.style.opacity = '0';
      }

      // Add CSS animations
      const style = document.createElement('style');
      style.textContent = `
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `;
      document.head.appendChild(style);

      // Assemble UI
      titleScreen.appendChild(title);
      titleScreen.appendChild(subtitle);
      titleScreen.appendChild(menuContainer);
      titleScreen.appendChild(infoText);
      renderer.domElement.parentNode.appendChild(titleScreen);

      // Handle keyboard
      const keyHandler = (e) => {
        if (e.key === 'Enter') {
          startGame();
        }
      };
      document.body.addEventListener('keydown', keyHandler);

      return {
        update() {},
        end() {
          try {
            if (titleScreen.parentNode) {
              titleScreen.parentNode.removeChild(titleScreen);
            }
            document.body.removeEventListener('keydown', keyHandler);
          } catch (e) {}
        }
      };
    }
  };
}
