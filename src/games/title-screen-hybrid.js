// Hybrid Title Screen - 3D background with professional 2D UI overlay
// Beautiful immersive 3D scene with crisp 2D buttons on top

export function titleScreenDefinition(onStart, onExit) {
  return {
    title: "Pavin Station - Title Screen",
    create(kit) {
      const { THREE, scene, camera, renderer, keys } = kit;
      
      // ==================== 3D SCENE SETUP ====================
      scene.background = new THREE.Color(0x000814);
      scene.fog = new THREE.Fog(0x000814, 200, 500);
      
      // Large ground plane
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(600, 600),
        new THREE.MeshStandardMaterial({
          color: 0x0a1428,
          metalness: 0.2,
          roughness: 0.9,
          emissive: 0x001a3d,
          emissiveIntensity: 0.3
        })
      );
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      scene.add(ground);
      
      // Create detailed grid pattern on ground
      const gridHelper = new THREE.GridHelper(600, 60, 0x0066cc, 0x001a4d);
      gridHelper.position.y = 0.01;
      scene.add(gridHelper);
      
      // ==================== ADVANCED LIGHTING ====================
      // Fill light
      const ambientLight = new THREE.AmbientLight(0x6699ff, 0.6);
      scene.add(ambientLight);
      
      // Key light from top-right
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
      keyLight.position.set(100, 80, 100);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 4096;
      keyLight.shadow.mapSize.height = 4096;
      keyLight.shadow.camera.far = 300;
      keyLight.shadow.camera.left = -150;
      keyLight.shadow.camera.right = 150;
      keyLight.shadow.camera.top = 150;
      keyLight.shadow.camera.bottom = -150;
      keyLight.shadow.bias = -0.001;
      scene.add(keyLight);
      
      // Rim lights - create neon glow
      const rimLight1 = new THREE.PointLight(0x00d4ff, 150, 200);
      rimLight1.position.set(-120, 50, -150);
      scene.add(rimLight1);
      
      const rimLight2 = new THREE.PointLight(0xff00ff, 120, 180);
      rimLight2.position.set(120, 50, -150);
      scene.add(rimLight2);
      
      const rimLight3 = new THREE.PointLight(0x00ff88, 100, 160);
      rimLight3.position.set(0, 40, -180);
      scene.add(rimLight3);
      
      // ==================== 3D OBJECTS ====================
      
      // Create impressive robot army
      const createRobot = (x, z, scale = 1, color = 0x3fb27a, animOffset = 0) => {
        const robot = new THREE.Group();
        
        // Metal material
        const metalMat = new THREE.MeshStandardMaterial({
          color: 0xcccccc,
          metalness: 0.95,
          roughness: 0.1,
          emissive: 0x111111,
          emissiveIntensity: 0.2
        });
        
        // Accent color material
        const accentMat = new THREE.MeshStandardMaterial({
          color: color,
          metalness: 0.8,
          roughness: 0.2,
          emissive: color,
          emissiveIntensity: 0.4
        });
        
        // Base/legs
        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(0.8 * scale, 1.0 * scale, 0.6 * scale, 32),
          metalMat
        );
        base.position.y = 0.3 * scale;
        base.castShadow = true;
        base.receiveShadow = true;
        robot.add(base);
        
        // Torso
        const torso = new THREE.Mesh(
          new THREE.BoxGeometry(1.0 * scale, 2.0 * scale, 0.8 * scale),
          metalMat
        );
        torso.position.y = 1.5 * scale;
        torso.castShadow = true;
        torso.receiveShadow = true;
        robot.add(torso);
        
        // Head
        const head = new THREE.Mesh(
          new THREE.SphereGeometry(0.6 * scale, 32, 32),
          metalMat
        );
        head.position.y = 3.1 * scale;
        head.castShadow = true;
        head.receiveShadow = true;
        robot.add(head);
        
        // Visor/eye with glow
        const visorMat = accentMat.clone();
        const visor = new THREE.Mesh(
          new THREE.BoxGeometry(0.8 * scale, 0.2 * scale, 0.1 * scale),
          visorMat
        );
        visor.position.set(0, 3.1 * scale, 0.65 * scale);
        robot.add(visor);
        
        // Arms
        for (let side of [-1, 1]) {
          const arm = new THREE.Mesh(
            new THREE.BoxGeometry(0.3 * scale, 1.6 * scale, 0.3 * scale),
            metalMat
          );
          arm.position.set(0.65 * scale * side, 1.5 * scale, 0);
          arm.castShadow = true;
          robot.add(arm);
        }
        
        robot.position.set(x, 0, z);
        robot.userData = { animOffset, baseY: 0 };
        return robot;
      };
      
      // Place robots in a dramatic formation
      const robots = [];
      robots.push(createRobot(-140, -180, 1.5, 0x00d4ff, 0));
      robots.push(createRobot(-80, -200, 1.3, 0xff00ff, Math.PI / 4));
      robots.push(createRobot(0, -220, 1.6, 0x00ff88, Math.PI / 2));
      robots.push(createRobot(80, -200, 1.3, 0xffaa00, Math.PI * 0.75));
      robots.push(createRobot(140, -180, 1.5, 0xff1493, Math.PI));
      
      robots.forEach(r => scene.add(r));
      
      // Create floating lab equipment/reactors
      const createReactor = (x, y, z, color) => {
        const reactor = new THREE.Group();
        
        // Central core
        const core = new THREE.Mesh(
          new THREE.SphereGeometry(1.2, 32, 32),
          new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.6,
            metalness: 0.9,
            roughness: 0.1
          })
        );
        core.castShadow = true;
        reactor.add(core);
        
        // Orbiting rings
        for (let i = 0; i < 3; i++) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(1.8 + i * 0.4, 0.15, 16, 100),
            new THREE.MeshStandardMaterial({
              color: color,
              emissive: color,
              emissiveIntensity: 0.4,
              metalness: 0.7,
              transparent: true,
              opacity: 0.8
            })
          );
          ring.rotation.x = Math.random() * Math.PI;
          ring.rotation.y = Math.random() * Math.PI;
          ring.castShadow = true;
          reactor.add(ring);
        }
        
        reactor.position.set(x, y, z);
        reactor.userData = { baseY: y };
        return reactor;
      };
      
      const reactors = [];
      reactors.push(createReactor(-100, 20, -120, 0x00d4ff));
      reactors.push(createReactor(100, 20, -120, 0xff00ff));
      reactors.push(createReactor(0, 25, -150, 0x00ff88));
      
      reactors.forEach(r => scene.add(r));
      
      // Add beakers/containers with glowing liquid
      const createBeaker = (x, y, z, color) => {
        const beaker = new THREE.Group();
        
        // Outer glass
        const glass = new THREE.Mesh(
          new THREE.ConeGeometry(0.6, 2.4, 16),
          new THREE.MeshStandardMaterial({
            color: 0x1a1a2e,
            metalness: 0.1,
            roughness: 0.3,
            transparent: true,
            opacity: 0.4,
            emissive: color,
            emissiveIntensity: 0.1
          })
        );
        glass.castShadow = true;
        beaker.add(glass);
        
        // Glowing liquid inside
        const liquid = new THREE.Mesh(
          new THREE.CylinderGeometry(0.5, 0.5, 1.6, 16),
          new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.7,
            transparent: true,
            opacity: 0.9
          })
        );
        liquid.position.y = -0.4;
        beaker.add(liquid);
        
        beaker.position.set(x, y, z);
        beaker.castShadow = true;
        return beaker;
      };
      
      // Scatter beakers around
      const beakers = [];
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 100 + Math.random() * 50;
        const colors = [0xff1493, 0x00d4ff, 0x00ff88, 0xffaa00];
        const color = colors[i % colors.length];
        const beaker = createBeaker(
          Math.cos(angle) * radius,
          5 + Math.random() * 20,
          -60 + Math.sin(angle) * radius,
          color
        );
        beakers.push(beaker);
        scene.add(beaker);
      }
      
      // ==================== CAMERA & POSITIONING ====================
      camera.position.set(0, 35, 80);
      camera.lookAt(0, 20, -100);
      
      // ==================== 2D UI OVERLAY ====================
      const uiContainer = document.createElement('div');
      uiContainer.style.cssText = `
        position: absolute;
        inset: 0;
        pointer-events: none;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-family: 'Arial', sans-serif;
      `;
      renderer.domElement.parentElement?.appendChild(uiContainer);
      
      // Title
      const title = document.createElement('div');
      title.style.cssText = `
        font-size: 72px;
        font-weight: bold;
        color: #00d4ff;
        text-shadow: 0 0 20px #00d4ff, 0 0 40px #0066cc;
        margin-bottom: 60px;
        letter-spacing: 8px;
        pointer-events: none;
      `;
      title.textContent = 'PAVIN STATION';
      uiContainer.appendChild(title);
      
      // Subtitle
      const subtitle = document.createElement('div');
      subtitle.style.cssText = `
        font-size: 18px;
        color: #aaaaaa;
        margin-bottom: 50px;
        letter-spacing: 2px;
        pointer-events: none;
      `;
      subtitle.textContent = 'Main Menu';
      uiContainer.appendChild(subtitle);
      
      // Button container
      const buttonContainer = document.createElement('div');
      buttonContainer.style.cssText = `
        display: flex;
        flex-direction: column;
        gap: 20px;
        pointer-events: auto;
      `;
      uiContainer.appendChild(buttonContainer);
      
      // Create button
      const createButton = (text, onClick, color) => {
        const button = document.createElement('button');
        button.textContent = text;
        button.style.cssText = `
          padding: 16px 60px;
          font-size: 20px;
          font-weight: bold;
          color: #000;
          background: linear-gradient(135deg, ${color}dd, ${color}99);
          border: 2px solid ${color};
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 0 20px ${color}66;
          text-transform: uppercase;
          letter-spacing: 2px;
          min-width: 300px;
          pointer-events: auto;
        `;
        
        button.onmouseover = () => {
          button.style.transform = 'scale(1.1)';
          button.style.boxShadow = `0 0 40px ${color}99`;
          button.style.background = `linear-gradient(135deg, ${color}ff, ${color}cc)`;
        };
        
        button.onmouseout = () => {
          button.style.transform = 'scale(1)';
          button.style.boxShadow = `0 0 20px ${color}66`;
          button.style.background = `linear-gradient(135deg, ${color}dd, ${color}99)`;
        };
        
        button.onclick = onClick;
        buttonContainer.appendChild(button);
        return button;
      };
      
      // Create buttons
      createButton('NEW GAME', () => onStart(), '#00ff00');
      createButton('CONTINUE', () => onStart(), '#ffd700');
      createButton('OPTIONS', () => onStart(), '#ff6b9d');
      
      // ==================== ANIMATION LOOP ====================
      let time = 0;
      
      return {
        update(dt) {
          time += dt;
          
          // Animate robots
          robots.forEach((robot, i) => {
            const bobHeight = Math.sin(time * 0.5 + robot.userData.animOffset) * 3;
            robot.position.y = bobHeight;
            robot.rotation.y = time * 0.3 + robot.userData.animOffset;
          });
          
          // Animate reactors - float and rotate
          reactors.forEach((reactor, i) => {
            const bobY = Math.sin(time * 0.4 + i) * 4;
            reactor.position.y = reactor.userData.baseY + bobY;
            reactor.rotation.x += 0.003;
            reactor.rotation.y += 0.005;
          });
          
          // Animate beakers - gentle bob
          beakers.forEach((beaker, i) => {
            const bobY = Math.sin(time * 0.6 + i * 0.3) * 2;
            beaker.position.y = beaker.position.y + bobY * 0.01;
          });
          
          // Animate lights for pulsing effect
          rimLight1.intensity = 150 + Math.sin(time * 0.5) * 30;
          rimLight2.intensity = 120 + Math.cos(time * 0.5 + 2) * 25;
          rimLight3.intensity = 100 + Math.sin(time * 0.5 + 4) * 20;
          
          // Pulsing title
          const scale = 1 + Math.sin(time * 0.5) * 0.05;
          title.style.transform = `scale(${scale})`;
        },
        
        end() {
          uiContainer.remove();
        }
      };
    }
  };
}
