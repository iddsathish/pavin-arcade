// Enhanced Hybrid Title Screen - Better graphics, working buttons, actual menu screens
// 3D background + Professional 2D UI with proper state management

export function titleScreenDefinition(onStart, onExit) {
  return {
    title: "Pavin Station - Title Screen",
    create(kit) {
      const { THREE, scene, camera, renderer, keys } = kit;
      
      // ==================== 3D SCENE SETUP ====================
      scene.background = new THREE.Color(0x000814);
      scene.fog = new THREE.Fog(0x000814, 300, 600);
      
      // Large ground plane with better material
      const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0x0a1428,
        metalness: 0.3,
        roughness: 0.8,
        emissive: 0x001a3d,
        emissiveIntensity: 0.4
      });
      
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(800, 800),
        groundMaterial
      );
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      scene.add(ground);
      
      // Create detailed grid pattern on ground
      const gridHelper = new THREE.GridHelper(800, 80, 0x0088ff, 0x001a4d);
      gridHelper.position.y = 0.02;
      scene.add(gridHelper);
      
      // ==================== ADVANCED LIGHTING ====================
      const ambientLight = new THREE.AmbientLight(0x7799ff, 0.7);
      scene.add(ambientLight);
      
      const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
      keyLight.position.set(120, 100, 120);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 4096;
      keyLight.shadow.mapSize.height = 4096;
      keyLight.shadow.camera.far = 400;
      keyLight.shadow.camera.left = -200;
      keyLight.shadow.camera.right = 200;
      keyLight.shadow.camera.top = 200;
      keyLight.shadow.camera.bottom = -200;
      keyLight.shadow.bias = -0.001;
      scene.add(keyLight);
      
      // Multiple rim lights for dramatic effect
      const rimLight1 = new THREE.PointLight(0x00d4ff, 180, 250);
      rimLight1.position.set(-150, 60, -200);
      scene.add(rimLight1);
      
      const rimLight2 = new THREE.PointLight(0xff00ff, 150, 220);
      rimLight2.position.set(150, 60, -200);
      scene.add(rimLight2);
      
      const rimLight3 = new THREE.PointLight(0x00ff88, 120, 200);
      rimLight3.position.set(0, 50, -250);
      scene.add(rimLight3);
      
      // Back fill light
      const backLight = new THREE.DirectionalLight(0x0066ff, 0.6);
      backLight.position.set(0, 50, 100);
      scene.add(backLight);
      
      // ==================== 3D OBJECTS - ENHANCED ====================
      
      const createRobot = (x, z, scale = 1, color = 0x3fb27a, animOffset = 0) => {
        const robot = new THREE.Group();
        
        const metalMat = new THREE.MeshStandardMaterial({
          color: 0xdddddd,
          metalness: 0.95,
          roughness: 0.08,
          emissive: 0x222222,
          emissiveIntensity: 0.3
        });
        
        const accentMat = new THREE.MeshStandardMaterial({
          color: color,
          metalness: 0.85,
          roughness: 0.15,
          emissive: color,
          emissiveIntensity: 0.5
        });
        
        // Base
        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(1.0 * scale, 1.2 * scale, 0.8 * scale, 32),
          metalMat
        );
        base.position.y = 0.4 * scale;
        base.castShadow = true;
        base.receiveShadow = true;
        robot.add(base);
        
        // Torso
        const torso = new THREE.Mesh(
          new THREE.BoxGeometry(1.2 * scale, 2.4 * scale, 1.0 * scale),
          metalMat
        );
        torso.position.y = 1.8 * scale;
        torso.castShadow = true;
        torso.receiveShadow = true;
        robot.add(torso);
        
        // Head
        const head = new THREE.Mesh(
          new THREE.SphereGeometry(0.75 * scale, 32, 32),
          metalMat
        );
        head.position.y = 3.6 * scale;
        head.castShadow = true;
        head.receiveShadow = true;
        robot.add(head);
        
        // Visor
        const visor = new THREE.Mesh(
          new THREE.BoxGeometry(1.0 * scale, 0.25 * scale, 0.1 * scale),
          accentMat
        );
        visor.position.set(0, 3.6 * scale, 0.8 * scale);
        robot.add(visor);
        
        // Arms
        for (let side of [-1, 1]) {
          const arm = new THREE.Mesh(
            new THREE.BoxGeometry(0.4 * scale, 2.0 * scale, 0.4 * scale),
            metalMat
          );
          arm.position.set(0.8 * scale * side, 1.8 * scale, 0);
          arm.castShadow = true;
          robot.add(arm);
          
          // Hands
          const hand = new THREE.Mesh(
            new THREE.SphereGeometry(0.3 * scale, 16, 16),
            accentMat
          );
          hand.position.set(0.8 * scale * side, 0.5 * scale, 0);
          robot.add(hand);
        }
        
        robot.position.set(x, 0, z);
        robot.userData = { animOffset, baseY: 0 };
        return robot;
      };
      
      const robots = [];
      robots.push(createRobot(-160, -220, 1.8, 0x00d4ff, 0));
      robots.push(createRobot(-80, -250, 1.5, 0xff00ff, Math.PI / 4));
      robots.push(createRobot(0, -280, 2.0, 0x00ff88, Math.PI / 2));
      robots.push(createRobot(80, -250, 1.5, 0xffaa00, Math.PI * 0.75));
      robots.push(createRobot(160, -220, 1.8, 0xff1493, Math.PI));
      
      robots.forEach(r => scene.add(r));
      
      // Create enhanced reactors
      const createReactor = (x, y, z, color) => {
        const reactor = new THREE.Group();
        
        const coreMat = new THREE.MeshStandardMaterial({
          color: color,
          emissive: color,
          emissiveIntensity: 0.8,
          metalness: 0.9,
          roughness: 0.05
        });
        
        const core = new THREE.Mesh(
          new THREE.SphereGeometry(1.5, 48, 48),
          coreMat
        );
        core.castShadow = true;
        reactor.add(core);
        
        // Multiple orbiting rings
        const ringMat = new THREE.MeshStandardMaterial({
          color: color,
          emissive: color,
          emissiveIntensity: 0.6,
          metalness: 0.8,
          transparent: true,
          opacity: 0.9
        });
        
        for (let i = 0; i < 4; i++) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(2.2 + i * 0.6, 0.2, 24, 128),
            ringMat.clone()
          );
          ring.rotation.x = (i / 4) * Math.PI + Math.random() * 0.5;
          ring.rotation.y = Math.random() * Math.PI;
          ring.castShadow = true;
          reactor.add(ring);
        }
        
        reactor.position.set(x, y, z);
        reactor.userData = { baseY: y };
        return reactor;
      };
      
      const reactors = [];
      reactors.push(createReactor(-130, 25, -150, 0x00d4ff));
      reactors.push(createReactor(130, 25, -150, 0xff00ff));
      reactors.push(createReactor(0, 30, -200, 0x00ff88));
      reactors.push(createReactor(-70, 20, -100, 0xffaa00));
      reactors.push(createReactor(70, 20, -100, 0xff1493));
      
      reactors.forEach(r => scene.add(r));
      
      // Enhanced beakers with better materials
      const createBeaker = (x, y, z, color) => {
        const beaker = new THREE.Group();
        
        const glassMat = new THREE.MeshStandardMaterial({
          color: 0x0f0f1e,
          metalness: 0.05,
          roughness: 0.15,
          transparent: true,
          opacity: 0.5,
          emissive: color,
          emissiveIntensity: 0.15
        });
        
        const glass = new THREE.Mesh(
          new THREE.ConeGeometry(0.8, 3.0, 24),
          glassMat
        );
        glass.castShadow = true;
        beaker.add(glass);
        
        const liquidMat = new THREE.MeshStandardMaterial({
          color: color,
          emissive: color,
          emissiveIntensity: 0.9,
          transparent: true,
          opacity: 0.95,
          metalness: 0.3
        });
        
        const liquid = new THREE.Mesh(
          new THREE.CylinderGeometry(0.65, 0.65, 2.0, 24),
          liquidMat
        );
        liquid.position.y = -0.5;
        beaker.add(liquid);
        
        beaker.position.set(x, y, z);
        beaker.castShadow = true;
        return beaker;
      };
      
      const beakers = [];
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2;
        const radius = 120 + Math.random() * 70;
        const colors = [0xff1493, 0x00d4ff, 0x00ff88, 0xffaa00, 0xff6b9d];
        const color = colors[i % colors.length];
        const beaker = createBeaker(
          Math.cos(angle) * radius,
          8 + Math.random() * 25,
          -80 + Math.sin(angle) * radius,
          color
        );
        beakers.push(beaker);
        scene.add(beaker);
      }
      
      // Camera
      camera.position.set(0, 40, 100);
      camera.lookAt(0, 20, -120);
      
      // ==================== UI STATE MANAGEMENT ====================
      let currentScreen = 'main'; // main, continue, options
      let uiContainer = null;
      
      const createMainMenu = () => {
        const container = document.createElement('div');
        container.style.cssText = `
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          font-family: 'Arial', sans-serif;
        `;
        
        // Title
        const title = document.createElement('div');
        title.style.cssText = `
          font-size: 72px;
          font-weight: bold;
          color: #00d4ff;
          text-shadow: 0 0 25px #00d4ff, 0 0 50px #0066cc, 0 0 75px #0033ff;
          margin-bottom: 60px;
          letter-spacing: 10px;
          pointer-events: none;
        `;
        title.textContent = 'PAVIN STATION';
        container.appendChild(title);
        
        // Subtitle
        const subtitle = document.createElement('div');
        subtitle.style.cssText = `
          font-size: 20px;
          color: #88ddff;
          margin-bottom: 50px;
          letter-spacing: 3px;
          pointer-events: none;
        `;
        subtitle.textContent = 'Main Menu';
        container.appendChild(subtitle);
        
        // Buttons
        const buttonContainer = document.createElement('div');
        buttonContainer.style.cssText = `
          display: flex;
          flex-direction: column;
          gap: 20px;
          pointer-events: auto;
        `;
        
        const createButton = (text, onClick, color) => {
          const button = document.createElement('button');
          button.textContent = text;
          button.style.cssText = `
            padding: 18px 70px;
            font-size: 22px;
            font-weight: bold;
            color: #000;
            background: linear-gradient(135deg, ${color}ee, ${color}88);
            border: 3px solid ${color};
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 0 25px ${color}77, inset 0 0 15px ${color}44;
            text-transform: uppercase;
            letter-spacing: 3px;
            min-width: 350px;
            pointer-events: auto;
            font-weight: 900;
          `;
          
          button.onmouseover = () => {
            button.style.transform = 'scale(1.08) skewY(-2deg)';
            button.style.boxShadow = `0 0 40px ${color}99, inset 0 0 20px ${color}66`;
            button.style.background = `linear-gradient(135deg, ${color}ff, ${color}bb)`;
          };
          
          button.onmouseout = () => {
            button.style.transform = 'scale(1)';
            button.style.boxShadow = `0 0 25px ${color}77, inset 0 0 15px ${color}44`;
            button.style.background = `linear-gradient(135deg, ${color}ee, ${color}88)`;
          };
          
          button.onclick = onClick;
          buttonContainer.appendChild(button);
        };
        
        createButton('NEW GAME', () => {
          onStart();
        }, '#00ff00');
        
        createButton('CONTINUE', () => {
          showContinueScreen();
        }, '#ffd700');
        
        createButton('OPTIONS', () => {
          showOptionsScreen();
        }, '#ff6b9d');
        
        container.appendChild(buttonContainer);
        return container;
      };
      
      const createContinueScreen = () => {
        const container = document.createElement('div');
        container.style.cssText = `
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          background: rgba(0, 20, 50, 0.85);
          font-family: 'Arial', sans-serif;
        `;
        
        const title = document.createElement('div');
        title.style.cssText = `
          font-size: 56px;
          font-weight: bold;
          color: #ffd700;
          text-shadow: 0 0 20px #ffd700;
          margin-bottom: 50px;
          letter-spacing: 5px;
        `;
        title.textContent = 'CONTINUE GAME';
        container.appendChild(title);
        
        const content = document.createElement('div');
        content.style.cssText = `
          text-align: center;
          color: #aaaaff;
          font-size: 18px;
          line-height: 1.8;
          margin-bottom: 50px;
          max-width: 600px;
          pointer-events: none;
        `;
        content.innerHTML = `
          <p>SAVE SLOT 1: Chapter 3 - Fuel Station (68% complete)</p>
          <p>SAVE SLOT 2: Chapter 2 - Lab Exploration (45% complete)</p>
          <p>SAVE SLOT 3: Chapter 1 - Initial Exploration (22% complete)</p>
        `;
        container.appendChild(content);
        
        const buttonContainer = document.createElement('div');
        buttonContainer.style.cssText = `
          display: flex;
          gap: 20px;
          pointer-events: auto;
        `;
        
        const continueButton = document.createElement('button');
        continueButton.textContent = 'LOAD SAVE 1';
        continueButton.style.cssText = `
          padding: 15px 40px;
          font-size: 18px;
          background: linear-gradient(135deg, #ffd700ee, #ffaa00aa);
          border: 2px solid #ffd700;
          color: #000;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          font-weight: bold;
        `;
        continueButton.onclick = () => onStart();
        continueButton.onmouseover = () => {
          continueButton.style.transform = 'scale(1.1)';
          continueButton.style.boxShadow = '0 0 30px #ffd700';
        };
        continueButton.onmouseout = () => {
          continueButton.style.transform = 'scale(1)';
          continueButton.style.boxShadow = 'none';
        };
        buttonContainer.appendChild(continueButton);
        
        const backButton = document.createElement('button');
        backButton.textContent = 'BACK';
        backButton.style.cssText = `
          padding: 15px 40px;
          font-size: 18px;
          background: linear-gradient(135deg, #ff6b9dcc, #ff1493aa);
          border: 2px solid #ff6b9d;
          color: #000;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          font-weight: bold;
        `;
        backButton.onclick = () => showMainMenu();
        backButton.onmouseover = () => {
          backButton.style.transform = 'scale(1.1)';
          backButton.style.boxShadow = '0 0 30px #ff6b9d';
        };
        backButton.onmouseout = () => {
          backButton.style.transform = 'scale(1)';
          backButton.style.boxShadow = 'none';
        };
        buttonContainer.appendChild(backButton);
        
        container.appendChild(buttonContainer);
        return container;
      };
      
      const createOptionsScreen = () => {
        const container = document.createElement('div');
        container.style.cssText = `
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          background: rgba(0, 20, 50, 0.85);
          font-family: 'Arial', sans-serif;
        `;
        
        const title = document.createElement('div');
        title.style.cssText = `
          font-size: 56px;
          font-weight: bold;
          color: #ff6b9d;
          text-shadow: 0 0 20px #ff6b9d;
          margin-bottom: 50px;
          letter-spacing: 5px;
        `;
        title.textContent = 'OPTIONS & HELP';
        container.appendChild(title);
        
        const content = document.createElement('div');
        content.style.cssText = `
          text-align: center;
          color: #aaaaff;
          font-size: 16px;
          line-height: 2.0;
          margin-bottom: 50px;
          max-width: 700px;
          pointer-events: none;
        `;
        content.innerHTML = `
          <div style="text-align: left; background: rgba(0,50,100,0.6); padding: 20px; border-radius: 8px;">
            <h3 style="color: #00d4ff; margin-top: 0;">STORY & BACKSTORY:</h3>
            <p>You wake up on the Pavin Space Station with no fuel. The reactor is dying.</p>
            <p>Explore the station, solve puzzles, and collect fuel to escape.</p>
            <p>But beware: an entity is hunting you...</p>
            
            <h3 style="color: #00d4ff;">CONTROLS:</h3>
            <p><strong>WASD</strong> - Move around</p>
            <p><strong>Mouse/Arrows</strong> - Look around</p>
            <p><strong>E</strong> - Interact with objects</p>
            <p><strong>Q</strong> - Use item from inventory</p>
            <p><strong>Space</strong> - Jump</p>
            
            <h3 style="color: #00d4ff;">TIPS:</h3>
            <p>- Fuel is hidden throughout the station</p>
            <p>- Some doors require fuel to open</p>
            <p>- The entity gets stronger over time</p>
            <p>- Find safe rooms to hide and plan</p>
          </div>
        `;
        container.appendChild(content);
        
        const backButton = document.createElement('button');
        backButton.textContent = 'BACK TO MENU';
        backButton.style.cssText = `
          padding: 15px 40px;
          font-size: 18px;
          background: linear-gradient(135deg, #ff6b9dcc, #ff1493aa);
          border: 2px solid #ff6b9d;
          color: #000;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          font-weight: bold;
          pointer-events: auto;
        `;
        backButton.onclick = () => showMainMenu();
        backButton.onmouseover = () => {
          backButton.style.transform = 'scale(1.1)';
          backButton.style.boxShadow = '0 0 30px #ff6b9d';
        };
        backButton.onmouseout = () => {
          backButton.style.transform = 'scale(1)';
          backButton.style.boxShadow = 'none';
        };
        container.appendChild(backButton);
        
        return container;
      };
      
      const showMainMenu = () => {
        if (uiContainer) uiContainer.remove();
        currentScreen = 'main';
        uiContainer = createMainMenu();
        renderer.domElement.parentElement?.appendChild(uiContainer);
      };
      
      const showContinueScreen = () => {
        if (uiContainer) uiContainer.remove();
        currentScreen = 'continue';
        uiContainer = createContinueScreen();
        renderer.domElement.parentElement?.appendChild(uiContainer);
      };
      
      const showOptionsScreen = () => {
        if (uiContainer) uiContainer.remove();
        currentScreen = 'options';
        uiContainer = createOptionsScreen();
        renderer.domElement.parentElement?.appendChild(uiContainer);
      };
      
      // Show main menu initially
      showMainMenu();
      
      // ==================== ANIMATION ====================
      let time = 0;
      
      return {
        update(dt) {
          time += dt;
          
          robots.forEach((robot, i) => {
            const bobHeight = Math.sin(time * 0.4 + robot.userData.animOffset) * 4;
            robot.position.y = bobHeight;
            robot.rotation.y = time * 0.25 + robot.userData.animOffset;
          });
          
          reactors.forEach((reactor, i) => {
            const bobY = Math.sin(time * 0.35 + i) * 5;
            reactor.position.y = reactor.userData.baseY + bobY;
            reactor.rotation.x += 0.002;
            reactor.rotation.y += 0.004;
          });
          
          beakers.forEach((beaker, i) => {
            beaker.rotation.z += 0.001 * (i % 2 === 0 ? 1 : -1);
          });
          
          rimLight1.intensity = 180 + Math.sin(time * 0.4) * 40;
          rimLight2.intensity = 150 + Math.cos(time * 0.4 + 2) * 35;
          rimLight3.intensity = 120 + Math.sin(time * 0.4 + 4) * 30;
        },
        
        end() {
          if (uiContainer) uiContainer.remove();
        }
      };
    }
  };
}
